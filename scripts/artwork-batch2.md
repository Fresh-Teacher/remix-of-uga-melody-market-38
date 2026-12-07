# Artwork Batch 2 — 2026-12-06

## Results

| Measure | Observed result |
| --- | --- |
| Selection | 250 new URLs: 125 Howwe and 125 DJ Erycom, excluding the fixed pilot selection |
| Successful images | 250/250, all on the first attempt |
| Download, conversion and upload time | 99 seconds with four workers and 0.5-second delays |
| Original size | 5,821,633 bytes (5.82 MB) |
| Optimized size | 1,636,236 bytes (1.64 MB), 71.89% smaller |
| Largest optimized image | 14,392 bytes |
| Added image-pointer bytes | 123,275 bytes; no image binaries in git |
| Complete manifest size | 38,786 bytes for 282 entries |
| Repeat run | All 250 reused in 0.13 seconds, without downloading or uploading |
| Total protected images | 282, including the pilot |

Full per-image measurements are in `music-artwork-batch2-report.json`. Original catalog IDs, image source fields and audio links are unchanged.

## Verification

- Validated all 250 local optimized files as WebP, no dimension above 512px, and no upscaling relative to source dimensions.
- Visually inspected a mixed-provider contact sheet; aspect ratios and existing source watermarks were preserved.
- With original Howwe and DJ Erycom image requests blocked, visited `a128lugaboy-df4204cef66be0fd` and `djerycom-abdu-mulaasi` artist pages at 1280×1800 and 360×575. Their new saved portraits loaded successfully.
- Clicked Play all on the DJ Erycom page; now-playing artwork loaded from its saved asset on both sizes. This verifies artwork, not sustained audio playback.
- No browser page errors in these checks. All 129 app tests and three baker selection tests pass; preview build reports OK.

## Repeat command

```bash
python3 scripts/bake_music_artwork.py --scope mixed --limit 250 --workers 4 --delay 0.5 --report /tmp/music-artwork-batch2-repeat.json
```

Mixed selection stays deterministic regardless of manifest growth, so this command reuses the same 250 images rather than selecting another batch.

## Interpretation

Both source providers worked in this limited test. The observed rate is approximately 2.53 images per second, but this batch consists largely of small artist portraits. It does not establish speed, storage costs, sustained rate limits or success rates for every remaining cover.

Proceed only with separately approved bounded batches; measure larger/older cover samples before extrapolating a whole-catalog duration. Existing retries use short exponential delays, not a provider-wide rate-limit circuit breaker. Later batches and recurring jobs have not been started. Broken source images cannot be guaranteed recoverable.