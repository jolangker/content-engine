# Delivery & Verification Review — Kandang Jangkrik Kalung di Halaman

- **Production:** `productions/kandang-jangkrik-kalung-halaman`
- **Board:** `budidaya-di-halaman` (Revision 12, `editorial v10 / visual v6`, approved)
- **Pillar:** `Feed and harvest` (pillar rotation)
- **Composition duration:** `101.500 s` at 1× (`81.20 s` delivered at `1.25×` / `30 fps`, `1080 × 1920`)
- **Review iterations:**
  - **Rev 1 (initial independent review, `6.80 / 10`):** Flagged 4 P0s (hinged lid clipping roof in `s07–s08`, floating props without IK hand contact in `s02`/`s08`, under-cropped macros in `s02`/`s05`/`s07`, missing late-`s11` verification stills) + 6 P1s + `s02` `wow_upgrade`.
  - **Rev 2b (`7.63 / 10`, 18/19 `[pass]`):** Resolved all 4 Rev 1 P0s, all 6 P1s, and implemented the `s02` `wow_upgrade`; caught 1 new P0 (`reframing` vertical caption clearance on zoomed `s02`/`s04`/`s05`/`s07`).
  - **Rev 2c (final, `8.13 / 10`, 19/19 `[pass]`, 0 open P0/P1):** Shifted `Camera2D` vertical framing (`y = 526..544`, `focusBottomY = 632`, `safeMarginWorld = 30`) restoring `75–90 px` of calm deep clay above `y=1380` captions across all macro scenes, thickened foreground IK arms `1.3×`, and widened open-sky margin on the `s10` price tag.

## Technical & Listening Summary

- **HyperFrames check (`ab597f7c…`):** `ok: true` — `0` errors, `0` warnings across all 6 categories (`lint: 0/0`, `runtime: 0/0`, `layout: 0/0`, `contrast: 10/10`, `craft: 0/0`, `audio: 0/0`).
- **DOM anti-slop & readcheck (`dom_lint.py`):** `status: passed` (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`, bound to `composition_sha256: 6a55d794de727e68bdfc6395f3d8adb64e8b89d60b168e969bc156be2230f6ea`).
- **Native audio listening (`listening: agent`):** Auditioned both the untouched ElevenLabs `eleven_v4` Pribs narration take (`92.96 s`, 255 words) and the rendered 1× mix (`verification/proof-audio.mp3`). Zero leaked delivery tags, clear Indonesian pronunciation (`tripleks`, `lakban licin`, `kawat kasa`, `batang pisang`, `sepuluh kilo`, `empat ratus ribu`, `bikin di halaman?`), frame-locked organic foley cleanly subordinate to voice (`median_vocal_band_snr_db: 36.93 dB`, zero BGM), quiet scene cuts, and clean silence across the `0.625 s` T1 end card.

## Gate record

composition_sha256: 6a55d794de727e68bdfc6395f3d8adb64e8b89d60b168e969bc156be2230f6ea
independent_review: subagent
listening: agent
weakest_shot: s06 (45.2s-49.3s, review-beats-1.jpg tiles 11-12), clear storm darkening and egg-tray mold progression but visually quieter in its opening half than the foreground IK-hand macro cutaways (s02, s04, s05, s07) and bucket harvest (s08)
wow_upgrade: s02 (10.30-18.80s), implemented caption-safe 1.92x macro cutaway with coarse inner wood-grain notches (10.3s-10.6s), weighty foreground 2-bone IK cut-paper arm pressing the glossy tape roll with live diagonal specular sweep (14.55s), and 3-stage nymph slip physics tumbling cleanly back onto the corrugated egg trays

- rubric.style_fidelity: 8.2/10 — cohesive lineless 4-value cut-paper craft end-to-end (lineless s10 spring scale dial, weighty articulated IK hands in s02/s04/s05/s07, solid s01 boards, roof-clearing lidSlide in s07-s08, OKLCH night/storm/sun/dusk transitions, exact-match exports/thumbnail.png and 101.2s T1 end card)
- rubric.concept_wow: 8.1/10 — authentic 7-round backyard cricket build where every failure class (wall traction, ants, night geckos, water-dish drowning, storm mold, molting cannibalism, harvest leaping) is solved tangibly by hand on screen, paying off in a grounded 10 kg x Rp40.000 ≈ Rp400.000 gross estimate (90.7s) and Before/After T1 card (101.2s)
- rubric.motion_craft: 8.0/10 — weighty foreground 2-bone IK hands (14.55s, 32.25s, 40.7s, 58.034s), varied physically grounded keeper poses across all 11 scenes (including bucket-side tray tapping in s08 at 67.117s), genuine macro-to-wide shot-scale contrast with caption-safe clearance, roof-clear lidSlide, and crisp s02 specular tape sweep plus nymph slip reaction
- rubric.design_typography: 8.4/10 — rock-solid 75-90 px caption clearance above y=1380 over calm deep clay across all 11 scenes, crisp Bricolage cover (0.3s), open-sky s10 price tag (90.7s), verified persistent yellow "bikin di halaman?" + @bikindihalaman.id closing lock (99.3s-100.3s), and clean T1 end card (101.2s)
- rubric.finish_texture: 7.9/10 — coarse inner wood-grain notches (10.3s-10.6s), corrugated egg trays with convincing storm darkening/mold (49.3s), yellow-collared crickets, soft contact shadows, unified right-sky sun (s01-s10), lineless cut-paper scale dial (90.7s), and clean navy thumbnail scrim
- rubric.sound_sync: 8.0/10 — natural conversational Indonesian script with zero repeated "Tapi", 45 word-anchored organic SFX cues (including soft tarp-rustle on sfx-s05-banana-set), zero BGM, intentional cut/end-card silence, and author-auditioned 36.93 dB vocal SNR with zero leaked delivery tags
- rubric.technical: 8.3/10 — zero open P0/P1 defects, caption-safe macro framing across s02/s04/s05/s07, zero roof-lid collision (s07-s08), clean s01->s02 damp cloth continuity (review-seam-01.jpg), clean s10->s11 cut (review-seam-10.jpg), verified late-s11 closing sequence (review-s11-closing.jpg), and exact 101.500s 1x runtime

- [pass] hook-frame: review-beats-1.jpg tile 1 (0.3s s01) opens on solid cut-paper timber boards, tilted egg tray, keeper hammering, and crisp Bricolage cover "Kandang jangkrik / di sudut halaman", with "Tapi" at 7.006s
- [pass] pictures-alone: muted visual progression across review-beats-1.jpg, review-beats-2.jpg, and review-s11-closing.jpg tells the complete 7-round build, harvest, weigh-in, and T1 Before/After payoff in order
- [pass] event-density: 101.500s 1x runtime carries 7 distinct problem-improvement rounds (8.40-9.50s each) plus build, stable check, and Day-30 weigh-in (18 visible events, zero filler)
- [pass] motion-variety: clear scale and staging contrast spans wide establishing/weather/dusk shots (s01, s06, s09, s11), tight macro cutaways (s02, s05, s07), right-side bucket harvest (s08), left-shifted scale gantry (s10), foreground IK action hands, and varied keeper poses
- [pass] subject-scale: tighter macro crops in s02 (10.6s, 14.55s), s05 (36.8s, 40.7s), and s07 (58.034s) keep wood-grain notches, glossy tape roll, water saucer nymphs, banana stem, and molting cricket pocket clearly legible at phone width
- [pass] ear-test: SCRIPT.md reads cleanly in conversational Indonesian ("kamu" POV), zero repeated "Tapi", and native audition confirmed crisp pronunciation and zero leaked tags
- [pass] build-first: SCRIPT.md completes all 4 Editorial v10 slots with ordinary punctuation from bare yard boards (0.3s) through working box (5.15s) to wall-climbing hatchlings (10.1s)
- [pass] shortfall-before-fix: 7 distinct single-cause rounds (s02-s08, 8.40-9.50s each) answer 7 different problem triggers with on-screen tests and varied natural non-"Tapi" transitions
- [pass] same-system: all 7 upgrades and site landmarks persist legibly through s11 with damp cloth continuity on s01->s02 (review-seam-01.jpg) and unified right-sky sun across s01-s10
- [pass] final-job: s09 (72.167s-75.534s, review-beats-2.jpg tiles 1-2) demonstrates the finished 7-upgrade box coping with passing rain clearing to sun immediately before s10
- [pass] income-scene: s10 (79.5s-90.8s, review-seam-10.jpg tiles 1-2) weighs the 10 kg harvest sack beside the finished box on a lineless spring scale with open-sky world-anchored price tag "10 kg x Rp40.000 ≈ Rp400.000 (estimasi harga pengepul / Nov 2026)" held 3.18s and zero profit promise
- [pass] event-map: 18 visible construction/check/consequence events carry the runtime and every finished component enters visibly via keeper or articulated IK hand
- [pass] closing-lines: SCRIPT.md closes with a congratulation naming the built cricket box followed by a next-build question containing exact consecutive "bikin di halaman", with zero channel intro or follow prompt
- [pass] closing-signature: review-s11-closing.jpg verifies persistent yellow "bikin di halaman?" + @bikindihalaman.id beneath at 99.3s-100.3s and exact-match 0.625s T1 Before/After end card at 101.2s with captions cleared
- [pass] diorama-cutaway: cohesive lineless 2.5D cut-paper art (including lineless s10 scale dial), zero lid-roof clipping via horizontal lidSlide (s07-s08), weighty foreground 2-bone IK hands (s02/s04/s05/s07), and physically grounded keeper gripping/tapping tray in s08 (67.117s)
- [pass] reframing: Rev 2c Camera2D vertical framing keeps every box leg and blue moat bowl 75-90 px clear above y=1380 captions across s02 (10.6s, 14.55s), s04 (32.25s), s05 (36.8s, 40.7s), and s07 (54.0s, 58.034s) with varied shot scales and zero static holds past 3s
- [pass] living-world: 5-plane parallax, drifting clouds, swaying banana fronds, birds/butterflies/fireflies, and OKLCH morning/night/storm/dusk lighting with uninterrupted calm deep clay behind captions
- [pass] event-sfx: 45 word-locked organic SFX cues from the board library (including soft tarp-rustle on sfx-s05-banana-set), zero BGM, intentional cut/end-card silence, and 36.93 dB vocal-band SNR
- [pass] vessel-scale: decisive cricket box / harvest interaction fills 60-95% frame width in cutaways and >= 40% across all wide and weigh-in shots while preserving site landmarks

- P0 · t=58.0s-67.1s · s07-s08 · Hinged wire-mesh lid clipped upward through sloped terracotta overhang roof → Replaced with clean horizontal lidSlide below the roof beam · fixed
- P0 · t=14.5s, 67.1s · s02, s08 · Props animated without visible hand contact (tape roll in s02, tilted egg tray in s08) → Added off-edge articulated 2-bone IK action hands in s02/s04/s05/s07 and moved keeper beside bucket in s08 gripping and tapping the egg tray · fixed
- P0 · t=10.6s, 36.8s, 58.0s · s02, s05, s07 · Macro cutaways under-zoomed leaving micro-subjects tiny on phone → Executed true 1.80x-1.92x Camera2D macro crops focused on wood grain/tape, water saucer/banana stem, and molting cricket · fixed
- P0 · t=96.2s-101.5s · s11 · Late-s11 closing signature and T1 end card unverified in default beats sheet → Captured and verified review-s11-closing.jpg at 99.3s, 100.3s, and 101.2s · fixed
- P0 · t=10.6s-58.0s · s02, s04, s05, s07 · Rev 2b macro zoom dropped box legs and blue moat bowls into y=1380 caption band → Shifted Camera2D vertical framing (y=526..544, focusBottomY=632, safeMarginWorld=30) restoring 75-90 px clearance above captions · fixed
- P1 · t=10.2s-10.3s · s01->s02 · Damp egg cloth vanished abruptly on scene cut → Retained flattened egg cloth in s02 for seam continuity · fixed
- P1 · t=19.1s-96.2s · s01-s11 · Keeper repeated identical stiff arm-raised pose → Authored scene-specific keeper poses across s01, s03, s04, s06, s08, s09, s10, s11 · fixed
- P1 · t=19.1s · s03 · Sun disk flipped to left sky → Unified sun on right sky arc across s01-s10 · fixed
- P1 · t=41.3s · s05 · sfx-s05-banana-set used wood-stake timbre → Swapped to soft tarp-rustle at 0.14 gain · fixed
- P1 · t=85.0s-90.8s · s10 · Scale dial used dark outline and price tag touched roof tip → Restyled scale dial lineless and shifted gantry/tag left into open sky · fixed
- P1 · t=0.3s · s01 · Box faded in semi-transparently over loose planks → Replaced with solid staggered cut-paper board assembly locked to nail SFX · fixed
- P1 · t=14.55s, 40.7s · s02, s05 · Off-edge IK arms read slightly slender → Thickened sleeve/forearm proportions 1.3x for weighty cut-paper presence · fixed
