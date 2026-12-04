# Review — Bikin Kandang Puyuh Petelur Bertingkat di Halaman (`kandang-puyuh-petelur-halaman`)

- **Board & contract:** `budidaya-di-halaman` Revision 12 (`editorial v10 / visual v6`, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Duration:** `102.333 s` 1× (`2,456` frames @ `24 fps`) → **`81.867 s`** delivered @ `1.25×` / `30 fps` (`setpts=PTS/1.25,fps=30`, `atempo=1.25`, two-pass loudnorm targeting `-14.0 LUFS` / `-1.5 dBTP`).
- **Automated checks (Pass 3 composition `1fda9718b9858643abe50e7a3fe7caeb3deb29834c3fe7f2dbcd413e74db2b3f`):**
  - `hyperframes check`: `ok: true`, `0` lint errors (`13` files scanned, `0` warnings), `0` runtime errors/warnings, `layout.ok: true` (`0` errors).
  - `dom_lint.py --production productions/kandang-puyuh-petelur-halaman`: `status: passed`, `scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`.
  - `episode_qa.py --stage storyboard`: `status: passed`, `disclose: []`.
  - `audio_boundaries.py --export verification/proof.mp4`: `status: passed`, `10/10` boundaries clean (`<= -45 dBFS`, measured `-200.0 dBFS` margins).
  - `sound_design.py --export verification/proof.mp4`: `status: passed`, `44/44` matched organic SFX cues at `0.0 s` offset, `38.24 dB` median vocal-band SNR, `0.0 s` severe masking, `bgm: none`.
  - Proof loudness (`verification/proof.mp4` loudnorm probe): `-13.40 LUFS`, `-1.55 dBTP`, `3.50 LU`.
- **Listening evidence (`listening: agent`):**
  - Raw single-take ElevenLabs `eleven_v4` (`Pribs`, `5g0yKK2JwTRka0IG61Hh`) narration (`narration-c2f0a53bc35ecfcae1c7.mp3`, `96.0 s`, `253` aligned word tokens) listened to natively end-to-end before assembly: natural Bahasa Indonesia inflection and accurate pronunciation across all husbandry/construction terms (`rangka kayu tiga tingkat`, `lantai miring`, `talang telur`, `baki seng`, `sekam kering`, `pipa nipel`, `botol air`, `tirai paranet`, `selot kunci`, `sepuluh kilo`, `dua puluh delapan ribu`, `dua ratus delapan puluh ribu`, `bikin di halaman?`), zero leaked bracket tags, zero clipped syllables.
  - Placed 1× Pass 3 proof audio mix (`verification/proof-mix.mp3` extracted from `verification/proof.mp4`) listened to natively end-to-end: voice remains clearly foregrounded above tactile wood-hammering, PVC snaps, mesh rustling, feeding scatters, water drops, rat scurry, eave-switch click, scale chain clink, tag click/pop, and subtle `0.06–0.08` `yard-ambience`, with zero BGM and silent scene cuts.

## Gate record

composition_sha256: 1fda9718b9858643abe50e7a3fe7caeb3deb29834c3fe7f2dbcd413e74db2b3f
independent_review: subagent
listening: agent
weakest_shot: s04 (28.53-37.60s, 33.067s mid) — clothed IK arm hooks middle external trough cleanly and rightmost quails poke heads out to peck, though 3-tier vertical cutaway framing keeps the right-edge troughs compact (~7% width) while the left two birds per tier stay passive
wow_upgrade: Pass 3 studio revision upgrading qwDrawMacroIKHand to a terracotta-sleeved 2-bone IK arm (#B85D2E sleeve, folded #8F3F1A/#E6A67C cuff, #ECC398 forearm, downward bendDir=1 elbow flex, pliers/bulb grip) contacting the exact s07 rat-skirt wire corner opposite the climbing rat and matching ~78% cutaway scale + eave-bulb mount across the s07->s08 cut (review-seam-07.jpg)

- rubric.style_fidelity: 8.1/10 — lineless 2.5D cut-paper diorama craft with 4-value directional timber/soil shading, grounded contact shadows, reactive OKLCH diurnal/weather shifts, and strict board restraint (no intro, no follow CTA, zero BGM)
- rubric.concept_wow: 8.0/10 — seven distinct single-cause backyard quail rounds accumulate coherently onto the same 3-tier cage (sloped 15 deg floors, slide-out zinc/husk trays, external curved feeders, gravity nipple line, overhang roof + paranet, tight rat-mesh + latches, dim warm eave bulb) before verified 10 kg weigh-in
- rubric.motion_craft: 7.7/10 — alternating cutaway/wide framing (s02/s04/s07/s08 ~78-82% width matching across s07->s08 vs ~60% wide/medium shots), downward bendDir=1 2-bone IK arm contact in cutaways, forward-pecking quails in s04, climbing/retreating backyard rat in s07, and zero consecutive push-ins
- rubric.design_typography: 8.4/10 — 78 px Bricolage Grotesque opening cover over scrim, 0 DOM/readcheck fails across 46 px karaoke captions strictly clear of cage feet and elbows, world-space 400 px paper price tag (10 kg x Rp28.000 ≈ Rp280.000 / estimasi harga pengepul Jul 2026) held >=3.0s, and verified yellow bikin di halaman? + @bikindihalaman.id handle
- rubric.finish_texture: 7.8/10 — rolled terracotta sleeve cuffs clearly separating shirt from forearm, dappled afternoon paranet light, glowing house window + fireflies at dusk, and crisp 1-egg pre-lamp vs full-gutter post-lamp state transition in s08
- rubric.sound_sync: 8.2/10 — 44/44 matched organic SFX cues at 0.0s offset (sound-design-export-v3.json), 38.24 dB median vocal-band SNR, 0.0s severe masking, 10/10 silent boundaries (audio-boundaries-export-v3.json), subtle yard-ambience in s01/s06/s09/s11, and verified native listening
- rubric.technical: 8.1/10 — 102.333s 1x -> 81.867s @ 1.25x within 90-112.5s contract band, proof -13.40 LUFS / -1.55 dBTP, 0 hyperframes lint/runtime/layout errors, 0 dom_lint errors, and full 7-upgrade state persistence through s11

- [pass] hook-frame: Frame 0 / 0.3s (review-beats-1.jpg #1, review-phone-1.jpg #1) opens on bare yard soil, stacked timber planks, wire roll, and hammering keeper beneath readable 78 px cover headline before progressive frame, wire, and quail build by 5.534s
- [pass] pictures-alone: review-beats-1.jpg, review-beats-2.jpg, and storyboard.png communicate the 11-scene causal build, all 7 single-cause problem-fix rounds, stable storm test, 10 kg scale weigh-in, and golden dusk close without captions
- [pass] event-density: 17 concrete physical state changes drive s01-s11 with visible progress across every scene and zero dead-freeze holds past 3s
- [pass] motion-variety: push -> pan -> push -> pull -> pan -> pull -> push -> pan -> pull -> hold -> pull across s01-s11 with alternating ~78-82% macro/close cutaways (s02, s04, s07, s08) and ~60% wide/medium views (s01, s03, s05, s06, s09, s11)
- [pass] subject-scale: cage assembly, cutaway mechanisms, sleeved IK interactions, and s10 weigh-station + price tag occupy ~59-82% horizontal stage width cleanly above captions across phone sheets
- [pass] ear-test: all 253 aligned spoken tokens resolve every cause, upgrade, 10 kg harvest count, and Rp280.000 estimate cleanly by ear alone
- [pass] build-first: Scene 1 executes bare timber hammering -> wire -> quails stocked -> cracked eggs on flat floor in one continuous run ending at the Tapi turn (<12s)
- [pass] shortfall-before-fix: seven distinct single-cause rounds (eggs cracking on flat floors, falling droppings/ammonia, kicked feed inside trays, spilled open water bowls, heat panting, night rats, dim overcast slump) test each fix visually with natural transition variety
- [pass] same-system: shared backyard hills, banana tree, fence, house, and all seven cumulative cage upgrades remain legible and persistent through s11
- [pass] final-job: s09 proves the finished cage running smoothly across bright midday sun into overcast drizzle with intact gutters, dry trays, and calm hens before s10
- [pass] income-scene: s10 weighs harvested baskets at 10 kg beside the finished cage with world-space paper tag reading 10 kg x Rp28.000 ≈ Rp280.000 / estimasi harga pengepul / Jul 2026 and zero profit promise
- [pass] event-map: 17 visible construction and consequence events within the 15-19 target carry runtime cleanly
- [pass] closing-lines: zero channel intro, zero follow CTA, congratulation naming kandang puyuh bertingkat bersih dan aman, and closing question ending with consecutive bikin di halaman
- [pass] closing-signature: closing-check/contact-sheet.jpg (99.0-102.2s) verifies consecutive yellow #FFD44D bikin di halaman? and centered @bikindihalaman.id fade-in beneath the caption without an in-video end card; exports/thumbnail.png provides separate T1 diagonal-split cover art
- [pass] diorama-cutaway: lineless 2.5D cut-paper forms, 4-value directional planes, 3-layer split cage cutaway, dappled shade, night fireflies, and clothed 2-bone IK forearm interactions verified across Pass 3 sheets
- [pass] reframing: caption-safe Camera2D preserves >=60 px calm soil clearance above captions across all 11 scenes, holding consistent ~78% cutaway continuity across s07->s08 (review-seam-07.jpg)
- [pass] living-world: 5-plane parallax, drifting clouds, swaying banana fronds, fluttering butterfly, backyard rat scurry, light drizzle, fireflies, and OKLCH diurnal lighting operate throughout over calm terracotta clay
- [pass] event-sfx: 44/44 organic library SFX cues verified at 0.0s offset (38.24 dB median SNR, 0.0s severe masking, >=200 ms silent scene boundaries, bgm none)
- [pass] vessel-scale: active cutaway bays and s10 weigh-station + price tag fill ~75-82% horizontal stage width with preserved backyard landmarks

## Review findings & resolution log

- P0 · t=0.0-11.07s · s01 / Premature cage at 0.3s · Pass 1 showed the finished cage almost immediately at 0.3s before timber hammering → added frameBuild, wireIn, and birdsIn progressive staging starting from bare planks/wire roll/hammer · fixed
- P0 · t=11.07-73.23s · s02, s04, s07, s08 / Cutaway scale, floating/plank IK arm & s07 grip target · Pass 1 & 2 showed wide un-zoomed cutaways (notably s08), floating/straight un-sleeved brown arms, and high hovering target in s07 → zoomed s02/s04/s07/s08 cleanly to ~78-82% width, upgraded qwDrawMacroIKHand with #281D18 contour, #B85D2E sleeve, folded cuff, #ECC398 forearm, downward bendDir=1 elbow flex clear of captions, and anchored s07 grip directly onto the lower-right anti-rat wire skirt opposite the rat · fixed
- P0 · t=28.53-37.60s · s04 / External feed trough clarity & bird posture · Pass 1 showed compact feeders without visible external pecking → enlarged external curved green troughs and added pokeFeed forward-pecking stance at front bars · fixed
- P0 · t=11.07-102.33s · s02-s09, s11 / Keeper action variety · Pass 1 reused static poses → authored scene-distinct keeper action poses and dedicated sleeved macro hand interactions · fixed
- P0 · t=64.93-73.23s · s08 / Dim overcast pre-lamp egg emptiness · Pass 1 showed full gutters before the lamp turned on → added singleEggOnly pre-lamp state (1 lone egg) transitioning smoothly to full gutters after bulb switch-on · fixed
- P1 · t=91.30s · captions.html / Scene 10 caption bleed into s11 · Pass 1 leaked tail word into s11 start → added GROUP_SCENE_END strict mask in captions.html (verified clean in review-seam-10.jpg) · fixed
- P1 · t=0.0-102.33s · sound_design.json / Yard ambience coverage & LUFS metrics · Added subtle 0.06 yard-ambience in s01 and s06 (44/44 verified) and measured proof -13.40 LUFS / -1.55 dBTP prior to -14.0 LUFS delivery retime · fixed
- P1 · t=28.53-37.60s · s04 / 3-tier vertical cutaway width · 3-tier framing keeps right-side troughs at ~7% width with left two birds idle while right birds peck · open (deferred; non-blocking polish)
