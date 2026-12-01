# Review — Bikin Lubang Kompos Biopori di Halaman (`lubang-kompos-biopori-halaman`)

- **Board & contract:** `budidaya-di-halaman` Revision 12 (`editorial v10 / visual v6`, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Duration:** `101.800 s` 1× (`2,444` frames @ `24 fps` delivery-quality master) → **`81.44 s`** delivered @ `1.25×` / `30 fps` (video restamped `24→30 fps` keeping every authored frame, audio time-stretched via `atempo=1.25` pitch-kept and normalized to `-15..-13 LUFS`, `<= -0.5 dBTP`).
- **Automated checks:**
  - `hyperframes lint`: `0 errors, 0 warnings` across all 13 files.
  - `dom_lint.py --production productions/lubang-kompos-biopori-halaman`: `status: passed`, `scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`.
  - `episode_qa.py --stage storyboard`: `status: passed`, `disclose: []`.
  - `audio_boundaries.py --export verification/proof.mp4`: `status: passed`, `10/10` boundaries clean (`-200.0 dBFS` cuts).
  - `sound_design.py --export verification/proof.mp4`: `status: passed`, `48/48` organic cues verified, `35.21 dB` median vocal-band SNR, `0.025 s` longest severe masking, `bgm: none`.
- **Listening evidence (`listening: agent`):**
  - Raw ElevenLabs `eleven_v4` Pribs single-take narration (`.media/audio/voice/narration-c97054f060dae32ac3cd.mp3`, `97.44 s`, `250` words) listened to natively end-to-end before assembly: zero leaked bracket delivery tags, natural Indonesian pronunciation across all cultivation terms (`biopori`, `pipa paralon berlubang`, `dop berlubang`, `daun kering`, `cincin semen tipis`, `bor biopori`, `enam kilo`, `tiga puluh ribu`, `sumur kompos biopori`, `bikin di halaman?`), zero clipped syllables.
  - Placed 1× proof mix (`verification/proof-mix-p2.mp3`, identical audio mix verified on Pass 3 `verification/proof.mp4`) listened to natively end-to-end: crisp intelligibility, event-locked organic foley subordinate to speech, zero BGM, click-free scene seams, and balanced S10→S11 pause giving the `≈ Rp30.000` price tag a full `3.006 s` 1× hold.
  - Final delivered `1.25×` audio stream will also be natively listened to after export retiming.

## Gate record

composition_sha256: 11de700f6f9c02c9af0b97ef37db32c636549a890013d7afc4103c3a712bbf9f
independent_review: subagent
listening: agent
weakest_shot: s07 (55.07s-64.53s, review-beats-2.jpg row 1 cols 1-3 — expanding to four rotating holes), fully clear with active auger boring though wide 4-hole span makes the keeper slightly smaller (~8% frame height) than surrounding macro cutaways
wow_upgrade: Pass 2-3 overhaul adding living underground strata with dormant worms on Frame 0, dramatic inward clay wall collapse in s01, keeper-held watering can pouring squarely through the slotted cap with radial ripples in s03 (key-s03-cap.png), carved muddy erosion gully smoothed by a beveled cement collar in s05, upright auger + cross-hatched wire-mesh sifting climax in s08 (key-s08-sieve.png), and grass-grounded 6 kg red-needle timber scale in s10 (key-s10-scale.png)

- rubric.style_fidelity: 7.9/10 — cohesive lineless cut-paper diorama with tactile paper grain, 3-layer split cutaway sleeves, sculpted inner-shadow burrows, articulated fingered hands gripping tools directly (key-s03-cap.png, key-s05-collar.png, key-s06-water.png), and faithful T1 Before/After thumbnail
- rubric.concept_wow: 7.9/10 — living underground strata with dormant worms on Frame 0, dramatic clay wall collapse (key-hook-8.9s.png), bold carved mud gully solved by beveled collar (key-s05-mud.png, key-s05-collar.png), dry-crack to moist revival (key-s06-water.png), wire-mesh sifting (key-s08-sieve.png), readable 6 kg red-needle dial (key-s10-scale.png), and warm golden dusk
- rubric.motion_craft: 7.8/10 — keeper grips watering can pouring squarely through slotted cap (key-s03-cap.png) before stepping cleanly across it (key-s03-step.png), trowel rides directly on cement collar rim (key-s05-collar.png), upright auger over wire sieve (key-s08-sieve.png), and genuine wide/medium/macro scale variety across all 11 scenes
- rubric.design_typography: 8.2/10 — dead-center 1-2 line karaoke captions with crisp #FFD44D active highlight across all 33 beat frames, Frame 0 headline clears sun halo, S10 price tag string connects cleanly into eyelet, S11 locks "bikin di halaman?" yellow with centered @bikindihalaman.id, and crisp 1:1 thumbnail hierarchy
- rubric.finish_texture: 7.9/10 — unified paper grain, textured soil strata with pebbles/roots/clods, carved muddy erosion edges, woven compost sack with leaf mark, cross-hatched wire sieve, above-ground clipped rain, and warm golden-dusk lighting
- rubric.sound_sync: 8.2/10 — 48/48 organic board-library SFX cues passed (35.21 dB median vocal SNR, zero BGM), 10/10 quiet scene boundaries (-200.0 dBFS cuts), and native end-to-end listening verified clean Indonesian delivery
- rubric.technical: 8.1/10 — zero compositing, depth, clipping, or continuity defects across S01-S11; S03 watering aim fixed, S05 mud/trowel aligned, S08 auger upright above sieve, S10 timber post grounded cleanly on grass left of Hole 1, rain strictly clipped above turf, and rotating hole-fill & pot positions locked across S09-S11

- [pass] hook-frame: key-hook-0.0s.png opens on bare yard soil with active auger boring at <1.0s, clean cover headline separation from sun, centered karaoke caption, and living underground roots/pebbles/worms
- [pass] pictures-alone: review-beats-1.jpg, review-beats-2.jpg, and key-s03-cap.png..key-s10-scale.png communicate every problem and physical fix clearly muted without narration or captions
- [pass] event-density: 17 distinct build/problem/fix/harvest events across 101.800s 1x (81.44s delivered at 1.25x) with steady beat cadence and 3.006s price-tag hold
- [pass] motion-variety: genuine alternation across wide establishing (s01, s07, s09, s11), macro/close cutaways (s02, s04, s06, s08), and medium surface shots (s03, s05, s10)
- [pass] subject-scale: macro cutaways (s02, s04, s06) span 46-62% pipe/collar width (~90% active burrow cutaway span); medium and wide builds exceed 40%
- [pass] ear-test: 250-word conversational Indonesian script with consistent "kamu" builder POV, varied transitions, zero intro/follow prompt, verified by native listening and 48/48 SFX + 10/10 boundary receipts
- [pass] build-first: SCRIPT.md Scene 1 completes all 4 Editorial v10 slots on bare yard soil (Sentence 1 ends 6.24s <= 10.0s, "Tapi" at 6.52s <= 12.0s) with dramatic inward clay wall collapse in key-hook-8.9s.png
- [pass] shortfall-before-fix: 7 distinct single-cause rounds (s02-s08, <=10s each, varied non-repetitive transitions) each visually tested on screen including fixed s03 cap watering + step test
- [pass] same-system: same backyard landmarks throughout; rotating 4-hole fill states (Holes 1 & 4 fresh scraps, Holes 2 & 3 dark compost) and left/right chili pots stay locked across s09-s11
- [pass] final-job: s09 proves all 4 collared biopores absorbing heavy above-ground rain with zero puddling and active underground worm tunnels before monetization
- [pass] income-scene: key-s10-scale.png weighs 6 kg harvest sack cleanly above turf on grass-grounded timber scale clear of Hole 1, legible red 6 needle, world-space tag reading 6 kg × Rp5.000 ≈ Rp30.000 (estimasi kios tanaman / Des 2026) held 3.006s at 1x, zero income promise
- [pass] event-map: 17 mapped events (within 15-19) with every finished component shown entering the build including active multi-hole boring in s07
- [pass] closing-lines: zero channel intro; s11 congratulates naming the built biopore compost system and asks the next-build question containing consecutive "bikin di halaman" with no follow CTA
- [pass] closing-signature: s11 locks "bikin di halaman?" yellow #FFD44D with centered @bikindihalaman.id beneath and no in-video end card; exports/thumbnail.png delivers standalone T1 Before/After diagonal split with bare AWAL vs sunlit unclipped HASIL + overflowing black compost basket inside 1:1 safe crop
- [pass] diorama-cutaway: paper-textured lineless cut-paper diorama, 3-layer split cutaway sleeves, sculpted inner-shadow burrows, and direct articulated hand-tool contact across all upgrades
- [pass] reframing: caption-safe Camera2D choreography preserving >=60 px calm clay clearance above y=1380 captions with true macro/medium/wide shot variety and zero dead holds >3.0s
- [pass] living-world: 5-plane diorama parallax, above-ground clipped rain, calm terracotta caption band, living underground worms/roots, swaying foliage, drifting clouds/fireflies, and OKLCH weather/dusk transitions
- [pass] event-sfx: 48/48 frame-aligned organic board-library SFX cues passed in sound-design-export-v2.json with low-gain diegetic yard/rain beds and strictly bgm none
- [pass] vessel-scale: hero cutaway mechanisms and builds fill >=40% width (65-90% active span in macro cutaways) while preserving backyard landmarks

## Review findings & resolution log

- P0 · t=0.0-74.4s · S01-S06, S08 / Camera2D & vessel scale · Narrow 14-22% cylinder width & repetitive framing across S02-S06 → widened hero shaft to halfW=54-56 and tuned macro Camera2D presets to 2.1x-2.4x (46-62% pipe / ~90% active burrow span) with distinct wide/medium/macro alternation · fixed
- P0 · t=6.7s, 37.3s, 44.0s, 74.5s · S01, S05, S09 / Rain particle layer · Diagonal rain streaks rendered underground behind captions → clipped v6DrawRain strictly above ground seam (y <= groundY) · fixed
- P0 · t=9.7-55.1s · S02-S06 / Cutaway IK arm & S03 phantom leg · Disembodied excavator arm + duplicate 3x leg beside tiny keeper in S03 → replaced with off-screen anchored rolled-sleeve articulated fingered hands and removed duplicate S03 leg so single keeper walks across cap · fixed
- P0 · t=68.0-74.3s · S08 / Auger, sieve & harvest basket · Detached auger impaled solid plank/basket & cap hovered midair → rebuilt S08 with flat left-turf cap, upright auger gripped by keeper cleanly above cross-hatched wire-mesh sieve showering dark humus into woven basket with bouncing twigs · fixed
- P0 · t=0.0-101.8s · All scenes / Karaoke caption centering · Invisible unspoken spans shifted active captions left/right → rendered complete centered 1-2 line chunks with #FFD44D active word highlight · fixed
- P0 · t=83.4-93.4s · S10 / Scale sack, dial, post & price tag · Sack clipped underground into Pipes 1-2, unreadable dial, detached eyelet, post on Hole 1 rim → raised timber beam (beamY=176) so sack hangs 100% above turf, enlarged readable 0/5/6 red-needle dial, threaded tag string into eyelet, and shifted post onto solid grass at x=86 clear of Hole 1 · fixed
- P0 · t=0.16s & 92.2s · Audio mix / SFX verification & S10-S11 cut · sfx-s01-yard correlation 0.194 & 2.325s silence gap → repositioned sfx-s01-yard (0.761), sfx-s10-sack (0.941), trimmed pause to 1.65s (3.006s tag hold), passed 48/48 cues & 10/10 boundaries + native listening · fixed
- P0 · Thumbnail · exports/thumbnail.png · Pre-dug AWAL shaft, sliced pipe sliver, missing compost basket, HASIL pill overlap → rebuilt bespoke bare muddy AWAL vs sunlit unclipped HASIL with 2 intact collared biopores, overflowing 6 kg black compost basket, and clean sky HASIL pill · fixed
- P0 · t=25.5s · S03 (Pass 2 regression) / Floating mis-aimed watering can · Watering can floated over neighbor house pouring onto window → anchored green watering can directly in keeper's IK hand on left pouring squarely through center slotted cap (x=276) with radial splash ripples (verified in key-s03-cap.png) · fixed
- P1 · t=7.3-13.8s & 37.3-45.6s · S01-S02 & S05 / Problem clarity & trowel contact · Under-rendered clay collapse, subtle mud erosion, trowel hovering left of collar → exaggerated jagged clay cave-in clods, carved brown muddy erosion gully in key-s05-mud.png, and aligned trowel blade directly on cement collar rim in key-s05-collar.png · fixed
- P1 · t=0.0-101.8s · All scenes / Cut-paper texture & continuity · Flat vector finish & S09-S11 hole/pot continuity drift → added deterministic paper-grain overlay, sculpted tapered burrows, living Frame-0 soil strata/worms, sequential S07 hole boring, top-only S04 dry leaves, and locked rotating hole states + chili pot positions across S09-S11 · fixed
