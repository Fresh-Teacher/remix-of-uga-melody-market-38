#!/usr/bin/env python3
"""FreshFlix-style resumable artwork baker; originals stay unchanged.

Run: python scripts/bake_music_artwork.py --scope pilot --limit 100 --workers 4
Requires requests, Pillow, and the project's configured lovable-assets CLI.
Binary downloads/optimized files stay in /tmp; only asset pointers are committed.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import subprocess
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from urllib.parse import urlparse

import requests
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / 'public/data/music-catalog'
ASSETS = ROOT / 'src/assets/music-artwork'
MANIFEST = ROOT / 'src/data/baked-artwork.json'
FIELDS = {'cover', 'image', 'imageUrl', 'image_url'}


def artwork_urls(value):
    if isinstance(value, dict):
        for key, item in value.items():
            if key in FIELDS and isinstance(item, str):
                if item.startswith(('https://', 'http://')) and 'no_cover' not in item:
                    yield item
            else:
                yield from artwork_urls(item)
    elif isinstance(value, list):
        for item in value:
            yield from artwork_urls(item)


def select_urls(scope):
    if scope == 'pilot':
        files = sorted((CATALOG / 'freshteacher').rglob('*.json'))
        values = [json.loads(p.read_text()) for p in files]
        home = json.loads((CATALOG / 'home.json').read_text())
        values.append(home['featured'])
        values.extend(c['tracks'][:4] for c in home['collections'])
    else:
        values = (json.loads(p.read_text()) for p in sorted(CATALOG.rglob('*.json')))
    urls = list(dict.fromkeys(url for value in values for url in artwork_urls(value)))
    if scope == 'mixed':
        # Exclude the fixed pilot, not the live manifest: retries keep the same batch.
        pilot = set(select_urls('pilot'))
        hosts = ('cdn.howwe.ug', 'www.djerycom.ug')
        groups = [[u for u in urls if u not in pilot and urlparse(u).hostname == host][:125] for host in hosts]
        return [url for pair in zip(*groups) for url in pair]
    if scope == 'priority':
        # Fixed earlier selections keep every offset stable across interrupted runs.
        excluded = set(select_urls('pilot')) | set(select_urls('mixed'))
        home = json.loads((CATALOG / 'home.json').read_text())
        values = [json.loads(p.read_text()) for p in sorted((CATALOG / 'freshteacher').rglob('*.json'))]
        values.extend(home[key] for key in ('featured', 'quick', 'countdown', 'artists', 'icons', 'collections', 'discovery'))
        artists = json.loads((CATALOG / 'artists-index.json').read_text())
        for provider in ('djerycom', 'freshteacher'):
            index = json.loads((CATALOG / provider / 'index.json').read_text())
            artists.extend(index['artists'])
        artists.sort(key=lambda artist: (-artist['trackCount'], artist['name'], artist['id']))
        values.extend(artists)
        prioritized = list(dict.fromkeys(url for value in values for url in artwork_urls(value)))
        return [url for url in prioritized if url not in excluded]
    return urls


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + '.tmp')
    temp.write_text(json.dumps(value, indent=2, sort_keys=True) + '\n')
    temp.replace(path)


def bake(url, args):
    started = time.monotonic()
    name = hashlib.sha256(url.encode()).hexdigest()[:24] + '.webp.asset.json'
    pointer = ASSETS / name
    if pointer.exists():
        data = json.loads(pointer.read_text())
        return {'url': url, 'pointer': name, 'status': 'reused', 'bakedBytes': data['size']}
    last_error = 'Unknown failure'
    for attempt in range(3):
        try:
            # Bounded responses prevent a mistaken media URL exhausting memory.
            time.sleep(args.delay)
            with requests.get(url, stream=True, timeout=(10, 20), headers={'User-Agent': 'MusicArtworkPilot/1.0'}) as response:
                response.raise_for_status()
                content = bytearray()
                for chunk in response.iter_content(65536):
                    content.extend(chunk)
                    if len(content) > 12 * 1024 * 1024:
                        raise ValueError('Image exceeds 12 MiB download limit')
            dest = args.cache / name.removesuffix('.asset.json')
            with Image.open(io.BytesIO(content)) as original:
                image = ImageOps.exif_transpose(original)
                original_size = image.size
                image = image.convert('RGBA' if 'A' in image.getbands() or 'transparency' in image.info else 'RGB')
                image.thumbnail((args.size, args.size), Image.Resampling.LANCZOS)
                image.save(dest, 'WEBP', quality=args.quality, method=6, exif=b'', icc_profile=b'')
                baked_size = image.size
            # The CLI returns the real immutable asset pointer; never invent CDN URLs.
            upload = subprocess.run(['lovable-assets', 'create', '--file', str(dest), '--filename', dest.name], capture_output=True, text=True, timeout=90)
            if upload.returncode:
                raise RuntimeError('Asset upload failed; optimized file retained for inspection')
            data = json.loads(upload.stdout)
            if not data.get('url') or not data.get('asset_id'):
                raise ValueError('Upload did not return an asset pointer')
            write_json(pointer, data)
            return {'url': url, 'pointer': name, 'status': 'baked', 'originalBytes': len(content), 'bakedBytes': data['size'], 'originalDimensions': original_size, 'bakedDimensions': baked_size, 'attempts': attempt + 1, 'seconds': round(time.monotonic() - started, 2)}
        except Exception as error:
            last_error = type(error).__name__
            if isinstance(error, requests.HTTPError) and error.response is not None:
                last_error += f' HTTP {error.response.status_code}'
            if isinstance(error, requests.HTTPError) and error.response is not None and error.response.status_code in (403, 404):
                break
            if attempt < 2:
                time.sleep(2 ** attempt)
    return {'url': url, 'status': 'failed', 'error': last_error, 'seconds': round(time.monotonic() - started, 2)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--scope', choices=['pilot', 'mixed', 'priority', 'catalog'], default='pilot')
    parser.add_argument('--url-file', type=Path, help='JSON array of exact URLs to bake; keeps queued batches deterministic')
    parser.add_argument('--limit', type=int, default=100)
    parser.add_argument('--offset', type=int, default=0)
    parser.add_argument('--workers', type=int, default=4)
    parser.add_argument('--size', type=int, default=512)
    parser.add_argument('--quality', type=int, default=80)
    parser.add_argument('--delay', type=float, default=.35)
    parser.add_argument('--cache', type=Path, default=Path('/tmp/music-artwork-bake'))
    parser.add_argument('--report', type=Path, default=ROOT / 'scripts/music-artwork-pilot-report.json')
    args = parser.parse_args()
    if not (1 <= args.workers <= 8 and args.limit > 0 and args.offset >= 0 and 64 <= args.size <= 1024 and 1 <= args.quality <= 100 and args.delay >= 0):
        parser.error('Invalid batch bounds, image settings or delay')
    args.cache.mkdir(parents=True, exist_ok=True)
    ASSETS.mkdir(parents=True, exist_ok=True)
    urls = select_urls(args.scope)
    if args.url_file:
        urls = json.loads(args.url_file.read_text())
        if not isinstance(urls, list) or not all(isinstance(url, str) and url.startswith(('https://', 'http://')) for url in urls):
            parser.error('--url-file must contain a JSON array of HTTP(S) URLs')
        if len(urls) != len(set(urls)):
            parser.error('--url-file contains duplicate URLs')
    selected = urls[args.offset:args.offset + args.limit]
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    results = []
    started = time.monotonic()
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = [pool.submit(bake, url, args) for url in selected]
        for future in as_completed(futures):
            row = future.result()
            results.append(row)
            if row.get('pointer'):
                manifest[row['url']] = row['pointer']
                write_json(MANIFEST, manifest)  # checkpoint every completed image
            print(f"{len(results)}/{len(selected)} {row['status']} {urlparse(row['url']).hostname}", flush=True)
    report = {'scope': args.scope, 'urlFile': str(args.url_file) if args.url_file else None, 'eligibleUniqueUrls': len(urls), 'selected': len(selected), 'offset': args.offset, 'limit': args.limit, 'workers': args.workers, 'maxDimension': args.size, 'quality': args.quality, 'seconds': round(time.monotonic() - started, 2), 'statuses': dict(Counter(r['status'] for r in results)), 'sourceHosts': dict(Counter(urlparse(u).hostname for u in selected)), 'originalBytes': sum(r.get('originalBytes', 0) for r in results), 'bakedBytes': sum(r.get('bakedBytes', 0) for r in results), 'results': sorted(results, key=lambda r: r['url'])}
    write_json(args.report, report)
    print(json.dumps({k: v for k, v in report.items() if k != 'results'}, indent=2))
    return 1 if any(r['status'] == 'failed' for r in results) else 0


if __name__ == '__main__':
    raise SystemExit(main())