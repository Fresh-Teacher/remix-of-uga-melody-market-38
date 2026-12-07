# Artwork baking pilot — 2026-12-06

| Measure | Observed result |
| --- | --- |
| Scope | Fresh Teacher artwork, homepage featured tracks, first four covers in each original homepage collection |
| Unique images | 32: one Fresh Teacher logo and 31 Howwe images |
| Successful copies | 32/32, all on the first attempt |
| Download/conversion/upload time | 14.09 seconds with four workers |
| Original bytes | 3,666,332 (3.67 MB) |
| Optimized bytes | 776,778 (0.78 MB), 78.81% smaller |
| Largest optimized image | 52,848 bytes |
| Repository image-pointer bytes | 15,799; no image binaries added |
| Repeat run | All 32 reused in 0.02 seconds without downloading/uploading again |
| Tests | 128 passed |

Fresh Teacher's 91 songs and 13 artists share one source logo, so protecting that single image protects their artwork throughout browsing and playback.

## Verification

- Inspected all 32 optimized images in a contact sheet; aspect ratios were preserved, no upscaling, and the logo stayed readable.
- At 1280×1800 and 360×575, homepage, School Music and player covers rendered from saved asset URLs with original image hosts blocked; no browser page errors.
- When saved artwork requests were deliberately blocked, School Music automatically loaded the original logo. This exposed a pre-hydration image error case, now handled by checking already-failed images as they attach.
- Original catalog records, identifiers and audio URLs remain unchanged. Unbaked images still use their original source; failed source images retain the existing placeholder.

## Implementation and reruns

The pipeline follows FreshFlix's deterministic naming, deduplication, WebP optimization, resumability and manifest resolver pattern. The deliberate hosting difference is that optimized binaries are stored as immutable Lovable assets, not git binaries. Downloaded/optimized files remain under `/tmp` and the returned `.asset.json` pointers are committed.

```bash
# Repeat the pilot without overwriting the original measurements
python scripts/bake_music_artwork.py --scope pilot --limit 100 --workers 4 --report /tmp/pilot-repeat.json

# Example future catalog batch — NOT run during this pilot
python scripts/bake_music_artwork.py --scope catalog --offset 0 --limit 250 --workers 4 --report /tmp/catalog-batch-1.json
```

Dependencies: `requests`, `Pillow`, and configured `lovable-assets`. The baker checkpoints every successful image with atomic manifest writes, limits each download to 12 MiB, uses bounded timeouts and retries, and preserves source fallback on failures. It reports failures and exits nonzero when any selected image fails.

## Recommendation

Keep this approach, but test a second mixed-provider batch of about 250 images before committing to the full catalog. This pilot proves the mechanism for Howwe and GitHub, not DJ Erycom or the long tail of old/broken links. It cannot establish future rate limits, full-catalog cost, or sustained large-batch reliability; do not extrapolate the 14-second timing as a promise. The remaining catalog has deliberately not been baked, and no recurring job has been scheduled.