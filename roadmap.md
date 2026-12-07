# Repository application import
- [x] Inspect source app and preserve target framework versions.
- [x] Import complete app, sanitized catalogs, and bundled assets.
- [x] Verify tests and desktop/phone browsing, search, and playback.
- [x] Record unavailable media or remaining verification blockers.

Publishing is not requested. External audio and unbaked cover availability remains controlled by the original media provider.

# DJ Erycom genre import
- [x] Collect verified category pages and playable song metadata for Kadongo Kamu, Eastern, Northern, Western, Gospel, Christmas, and Mixes.
- [x] Integrate collections, artist browsing, and search without replacing the original catalog.
- [x] Verify category browsing, search, and real playback; record counts and unavailable items.

Recorded counts (source https://www.djerycom.ug, collected 2026-12-06): 2,027 playable songs from 358 artists.
Collection sizes: Kadongo Kamu 325, Eastern 156, Northern 690, Western 227, Gospel 629, Christmas 54, Mixes 54.
Catalog totals moved from 19,669 artists / 102,278 songs to 20,027 artists / 104,305 songs.
Unavailable items: 1 song (id 105005) has no playable source on the provider and is left out of every collection.

# Fresh Teacher radio import
- [x] Import repository music, deduplicate identical audio, and separate school music, Binyanyanyanya, and other mixes.

Recorded: 107 repo MP3s -> 91 unique (adverts, voice notes and quiz sounds left out). Binyanyanyanya 13, School Music 47, Fresh Teacher Mixes 31. Audio streams from the GitHub repo.
- [x] Add source-scoped artist/search indexes and category navigation without replacing existing providers.
- [x] Verify category browsing, search, and real playback on desktop and phone.

Recorded (2026-12-06): Fresh Teacher adds 91 songs and 13 artists, so catalog totals are 20,040 artists / 104,396 songs. School Music (47), Binyanyanyanya (13) and Fresh Teacher Mixes (31) sit under their own heading in the side navigation and open as mix pages. Verified live: School Music plays real audio from the GitHub repo on desktop, search finds a school song by title, and all three categories open on a 390x844 phone view.

# Artwork baking pilot
- [x] Add a bounded, resumable FreshFlix-style baker and cover resolver.
- [x] Bake Fresh Teacher and featured collection artwork only; measure failures, time, and size.
- [x] Verify baked covers with original image hosts blocked, fallback, and resume behavior.
- [x] Record pilot findings and leave the remainder unbaked for the user's decision.

Pilot: 32/32 images saved in 14.09 seconds, 3.67 MB reduced to 0.78 MB (78.81% smaller); repeat reused all pointers in 0.02 seconds. Desktop/phone covers survived original-host blocking and recovered to originals when saved images were blocked. 128 tests pass. Detailed findings: scripts/artwork-pilot.md.

# Artwork Batch 2
- [x] Bake a fixed batch of 250 new images, split equally between Howwe and DJ Erycom.
- [x] Check failures, optimized sizes, and repeat-run resumability.
- [x] Verify baked covers in desktop/phone browsing and record findings; leave later batches untouched.

Batch 2: 250/250 saved on first attempt in 99 seconds; 5.82 MB reduced to 1.64 MB (71.89% smaller). Repeat reused all 250 in 0.13 seconds. Total protected images: 282. Verified both providers' artist portraits and DJ Erycom player artwork on desktop/phone with source images blocked, with no page errors. 129 app tests and 3 baker tests pass. Detailed findings: scripts/artwork-batch2.md. No later batch or scheduled job started.

# Artwork Batch 3 and 1,500-image target
- [x] Bake a deterministic 500-image batch prioritizing school music and high-visibility catalog artwork.
- [ ] Verify failures, size savings, resumability, fallback, and desktop/phone rendering.
- [x] Continue in bounded batches until 1,500 total images are protected, then stop for review.

Batch 3: 500/500 saved in 881.79 seconds; 63.85 MB reduced to 10.27 MB (83.91% smaller). The following 718-image batch completed successfully, reaching the 1,500-image target.

# Artwork Batch 5 and 3,000-image target
- [x] Bake 1,500 images from priority offset 1,218 with six workers and a 0.5-second delay.
- [x] Verify source-host health, failures, size savings, resumability, and the final 3,000-image count, then stop for review.

Batch 5 saved 1,498/1,500 images in about 37 minutes; 19.6 MB became 9.2 MB (about 53% smaller). Two source images returned not-found errors and retain their original-source fallback. No rate limiting was reported. Total protected images: 2,998.

# Artwork Batch 6
- [x] Bake 1,500 images from priority offset 2,718 with six workers and a 0.5-second delay.
- [x] Verify source-host health, failures, size savings, resumability, and the resulting protected-image count, then stop for review.

Batch 6 saved 1,499/1,500 images in about 33 minutes; 16.6 MB became 8.9 MB (about 46% smaller). One source image failed and retains its original-source fallback. The previously recorded local manifest contains 7,597 protected images.

# Two queued 1,500-image artwork batches
- [ ] Bake the next 1,500 unprotected images in priority order.
- [ ] Automatically start the following fixed 1,500-image batch when the first ends.
- [ ] Verify both reports, saved-image samples, fallback behavior, tests, and final protected-image count.

Both exact URL lists are frozen before the first batch starts, exclude every already protected image, and contain no overlap. Each run uses six workers and a 0.5-second delay with per-image manifest checkpoints. No recurring full-catalog job is scheduled.

# Sister-site artwork merge
- [x] Merge saved covers from uga-tunes-school-beats (incl. uga-tune-trove links) into the cover list without re-baking.

Recorded (2026-12-07): 7,597 local + 6,337 sister-site entries = 13,934 protected covers (46.1% of 30,198). 16,264 remain unbaked. Fallback to the original host is unchanged.
