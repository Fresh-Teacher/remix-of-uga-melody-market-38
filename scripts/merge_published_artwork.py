"""Import already-baked covers from another published Lovable project.
Downloads each WebP once from the source project's preview host, re-uploads it
with lovable-assets, and checkpoints the manifest after every image."""
import hashlib, json, re, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'src/data/baked-artwork.json'
ASSETS = ROOT / 'src/assets/music-artwork'
CACHE = Path('/tmp/merge/webp'); CACHE.mkdir(parents=True, exist_ok=True)
bundle, host = sys.argv[1], sys.argv[2]
text = Path(bundle).read_text(errors='ignore')
mapping = dict(re.findall(r'["\'`](https?://[^"\'`]+)["\'`]\s*:\s*[`"\']([0-9a-f]{24}\.webp\.asset\.json)', text))
urls = dict(re.findall(r'url:`(/__l5e/assets-v1/[0-9a-f-]+/([0-9a-f]{24}\.webp))`', text))
urls = {v: k for k, v in urls.items()}
manifest = json.loads(MANIFEST.read_text())
todo = [(u, n) for u, n in sorted(mapping.items()) if u not in manifest and n.removesuffix('.asset.json') in urls]
print(f'source {len(mapping)}, to import {len(todo)}', flush=True)
def one(item):
    src, name = item
    assert name == hashlib.sha256(src.encode()).hexdigest()[:24] + '.webp.asset.json'
    dest = CACHE / name.removesuffix('.asset.json')
    for attempt in range(4):
        try:
            req = urllib.request.Request(host + urls[dest.name], headers={'User-Agent': 'Mozilla/5.0'})
            data = urllib.request.urlopen(req, timeout=30).read()
            if data[:4] != b'RIFF' or data[8:12] != b'WEBP': raise ValueError('not webp')
            dest.write_bytes(data)
            up = subprocess.run(['lovable-assets', 'create', '--file', str(dest), '--filename', dest.name], capture_output=True, text=True, timeout=90)
            ptr = json.loads(up.stdout)
            if not ptr.get('url') or not ptr.get('asset_id'): raise ValueError(up.stderr[:200])
            (ASSETS / name).write_text(json.dumps(ptr, indent=2) + '\n')
            dest.unlink(missing_ok=True)
            return src, name, None
        except Exception as e:
            err = repr(e); time.sleep(2 ** attempt)
    return src, name, err
ok = fail = 0
with ThreadPoolExecutor(6) as pool:
    for i, f in enumerate(as_completed([pool.submit(one, t) for t in todo]), 1):
        src, name, err = f.result()
        if err: fail += 1; print('FAIL', src, err, flush=True); continue
        ok += 1; manifest[src] = name
        if ok % 50 == 0:
            tmp = MANIFEST.with_suffix('.tmp'); tmp.write_text(json.dumps(dict(sorted(manifest.items())), indent=2) + '\n'); tmp.replace(MANIFEST)
            print(f'{i}/{len(todo)} ok={ok} fail={fail}', flush=True)
            if ok % 250 == 0:
                subprocess.run(['git','add','src/data/baked-artwork.json','src/assets/music-artwork'],cwd=ROOT)
                subprocess.run(['git','commit','-q','-m',f'Import covers from published site ({len(manifest)} saved)'],cwd=ROOT)
tmp = MANIFEST.with_suffix('.tmp'); tmp.write_text(json.dumps(dict(sorted(manifest.items())), indent=2) + '\n'); tmp.replace(MANIFEST)
print(f'DONE ok={ok} fail={fail} manifest={len(manifest)}', flush=True)
sys.exit(1 if fail else 0)
