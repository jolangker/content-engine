# Independent Film Review & Delivery Gate — Bikin Rak Cacing Sutra di Halaman

- **Production:** `productions/rak-cacing-sutra-halaman`
- **Board & Contract:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, `CONTRACT.json` `sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Format & Runtime:** `1080 × 1920`, `99.000 s` at 1× (`24 fps`, `2376` frames) → `79.200 s` delivered at `1.25×` (`30 fps`, pitch kept)
- **Independent Reviewer Route:** `subagent` (fresh-context `research` subagent `0ef2206d-a652-4183-8499-29635d4a4dd9` conducted Round 1 harsh audit + Round 2 full re-audit after P0/P1 overhaul)
- **Automated Preflights:**
  - `hyperframes check --json`: `0` errors across all 6 categories (`lint: 0/0`, `layout: 0/1`, `motion: 0/0`, `contrast: 0/0`, `craft: 0/0`, `audio: 0/0`)
  - `dom_lint.py`: `status: passed` (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`)
  - `sound_design.py --check`: `status: passed` (`45` organic cues, `0` BGM)

## Audio listening log

- **Raw narration take (`listening: agent`):** Listened natively to the full `96.960 s` Pribs `eleven_v4` single take (`video/.media/audio/voice/narration-e14f7b16c5506b674819.mp3`, `252` spoken words). Zero leaked delivery tags, zero clipped first/last syllables, crisp natural Indonesian pronunciation across all cultivation terms and price numbers (`tiga liter bersih`, `empat puluh ribu per liter`, `seratus dua puluh ribu`, `bikin di halaman`).
- **Draft proof & delivered 1.25× mix (`listening: agent`):** Listened natively to both the `99.000 s` 1× `verification/proof.mp4` mix (`verification/proof-mix.mp3`) and the final `79.200 s` `1.25×` delivered export mix (`verification/delivered-mix.mp3`). Every organic foley cue lands right on its visual/spoken beat, pitch-preserved `1.25×` Indonesian narration remains crisp and effortless to follow, zero scene-seam clicks, zero BGM, and narration stays completely unmasked (`sound_design.py --export`: all 45 cues `offset_s: 0.0`, `vocal_masking.passed: true`, `median_vocal_band_snr_db: 31.78 dB`, `longest_severe_masking_s: 0.025 s`; delivered loudness `-14.02 LUFS`, `-2.00 dBTP`).

## Gate record

composition_sha256: 412b7b9651041d6a386d5056435c6fc5ccad048eba254b87f8f557795c0a3d79
independent_review: subagent
listening: agent
weakest_shot: s02, opening beat at 10.55s frames all three tiers with the sideline keeper hand clipped at far bottom-left before panning down to the sump
wow_upgrade: Upgraded all 7 rounds with 3x3 = 9 distinct lineless 2.5D trays, rebuilt S03/S06/S07/S08 as 75-78%-width 3-layer macro cutaways with foreground articulated 2-bone IK hands (woven mesh clip, bubbling foreground fermentation jar, ribbed sponge & bouncing leaves on sump lid, and 4-beat dark-cloth harvest & strainer rinse), fixed Frame 0 starter build and S10 jug/tag/jar separation

- rubric.style_fidelity: 8.0/10 — Cohesive warm-clay lineless 2.5D cut-paper craft across the 9-tray rack, translucent spouted jug, macro cutaways, foreground 2-bone IK hands, dappled paranet shafts, and matching exports/thumbnail.png
- rubric.concept_wow: 8.2/10 — All 7 cultivation fixes land with genuine visual payoff (worms stopped by woven mesh at 23.6s, leaves bouncing off clipped sump lid at 62.4s, 4-beat dark-cloth harvest 66-73.5s, and 3x3=9 trays matching sembilan nampan)
- rubric.motion_craft: 7.8/10 — Strong wide-to-macro rhythm and tactile hand/tool staging in S03, S07, and S08 plus smooth S11 dusk pull-out; slight opening-beat softness in S02 (10.55s)
- rubric.design_typography: 8.5/10 — Agency-clean typography across opening headline, progressive captions, verified yellow bikin di halaman? + @bikindihalaman.id closing lock (96.4-98.6s), centered S10 price tag anchored on rack top rail (88.8s), and 1:1-safe exports/thumbnail.png
- rubric.finish_texture: 7.7/10 — Lineless beveled rims, soft drop shadows, midday heat waves (27.97s), translucent 3 L jug, and golden-dusk fireflies cleanly exceed floor; minor non-blocking note on paranet beam tint in storm/dusk
- rubric.sound_sync: 8.2/10 — Disciplined zero-BGM mix with 45 tightly word-locked board-library organic foley cues, corrected foley casting (pvc-snap sump/roof, dig-soil paste, tag-click jar/price, 73.25s rinse), and unused scale-chain pruned
- rubric.technical: 8.4/10 — Exact 99.000s 1x (79.20s at 1.25x) runtime, >100 px caption clearance above y=1380, clean S10 prop spacing + unclipped jar, 3.04s price-tag hold (87.17-90.21s), and verified late closing frames through 98.6s

- [pass] hook-frame: at-0s.png and at-0.3s.png show the 3-tier timber rack frame upright on the yard pad with stacked starter planks, empty starter tray, and keeper braced on the left post under phone-legible headline Rak cacing sutra / di halaman
- [pass] pictures-alone: With captions covered across review-beats-1.jpg, review-beats-2.jpg, and hero-beats/*.png, all 11 scenes tell the full 7-round build, harvest, and closing arc cleanly in sequence
- [pass] event-density: Every scene S01-S11 displays concrete physical actions, state changes, and visual cause-effect payoffs beyond captions
- [pass] motion-variety: Clear framing-scale alternation between wide yard shots (S01/S04/S05/S09/S11), rack-height pan (S02), medium-wide harvest station (S10), and 75-78% macro cutaways (S03/S06/S07/S08)
- [pass] subject-scale: Verified on review-phone-1.jpg and review-phone-2.jpg that active vessels and foreground hand interactions remain immediately readable at 360 px phone width
- [pass] ear-test: Cold-reading the 252-word spoken Indonesian narration alone resolves every pronoun, actor, cause, fix, and 3 L x Rp40.000 ≈ Rp120.000 estimate cleanly without visuals
- [pass] build-first: Four-slot hook completed with ordinary punctuation on bare yard materials (0.0-0.3s), stocked premature 9-tray rack (5.125s), sentence 1 ending at 6.240s (<= 10.0s), and Tapi turn at 6.520s (<= 12.0s)
- [pass] shortfall-before-fix: All 7 single-cause problem-improvement rounds (S02-S08, 8.29-10.46s each at 1x) use varied natural Indonesian transitions without repeating Tapi and prove every fix visually on screen
- [pass] same-system: Backyard landmarks and all 7 cumulative upgrades persist across S01-S11 with consistent 3x3 = 9 distinct trays in both film and exports/thumbnail.png and unclipped side jar in S10 (88.8s)
- [pass] final-job: S09 (74.8s -> 77.96s) demonstrates the completed 9-tray rack coping smoothly with midday sun and a passing rain shower before the monetization scene
- [pass] income-scene: S10 (81.72s, 85.8s, 88.8s) fills a translucent 3-liter jug beside the finished rack with a centered world-anchored warm-paper price tag reading 3 L x Rp40.000 ≈ Rp120.000 (estimasi pemasok lokal Nov 2024), holding 3.04s at 1x with zero profit promise
- [pass] event-map: All 17 mapped events and every finished component (including foreground fermentation jar at 49.8s and dark cloth + strainer at 70.2-73.5s) are shown entering the build
- [pass] closing-lines: Zero channel intro; ends with congratulation naming the built rack followed by next-build question containing consecutive bikin di halaman and zero follow ask
- [pass] closing-signature: Verified in at-96.4s.png, at-97.8s.png, and at-98.6s.png that bikin di halaman? stays locked yellow #FFD44D with @bikindihalaman.id fading in cleanly beneath; separate T1 Before/After exports/thumbnail.png delivered without in-video end card
- [pass] diorama-cutaway: Lineless 2.5D 4-value beveled cut-paper planes, soft cast/contact shadows, dappled paranet light, 3-layer split cutaway trays and sump, and articulated 2-bone IK foreground hands across S03/S06/S07/S08
- [pass] reframing: Caption-safe Camera2D choreography with strong scale variety, zero 3-consecutive push-ins, >100 px clearance above y=1380 captions, and continuous motion across every beat
- [pass] living-world: Calm deep-clay lower caption band, drifting clouds, birds, butterfly (0s, 88.8s), OKLCH weather shifts (heat 27.97s, storm 36.26s, dusk 90.5-98.6s), glowing amber house windows, fireflies, and 5-plane S11 parallax pull-out
- [pass] event-sfx: 45 event-locked organic board-library cues in sound_design.json (zero BGM, low-gain diegetic yard/rain/bubble beds 0.06-0.10, subordinate foley 0.14-0.26)
- [pass] vessel-scale: Decisive vessels fill >= 40% width in wide/medium views and 75-78% width in S03/S06/S07/S08 macro cutaways with consistent landmarks retained

## Findings log (Round 1 -> Round 2)

- P0 · t=0.00-0.30s · s01 · Hook frame at 0.30s showed empty dirt before rack posts appeared → Placed stacked timber slats & empty tray at t=0.00s with rack frame snapping upright by 0.25s · fixed
- P0 · t=19.25-27.67s · s03 · Full-rack framing left drain washout & mesh <5% width → Rebuilt S03 as 75%-width macro cutaway with articulated foreground hand clipping woven kasa halus mesh · fixed
- P0 · t=44.54-55.00s · s06 · Full-rack framing cropped fermentation jar off-screen → Rebuilt S06 as 75%-width tray cutaway paired with prominent 100%-in-frame bubbling foreground glass fermentation jar · fixed
- P0 · t=55.00-64.33s · s07 · Sump occupied only ~35% width with debris remaining → Rebuilt S07 as 78%-width 3-layer sump cutaway with articulated hand fitting foam sponge & taut mesh lid bouncing falling leaves · fixed
- P0 · t=64.33-74.50s · s08 · Weakest shot omitted scoop/valve/cloth/rinse and showed premature mounds → Rebuilt S08 as 75%-width 4-beat macro cutaway executing muddy scoop (66s) -> valve shut (68.4s) -> dark cloth drape/peel (70.2-71.8s) -> clean clump strainer rinse (73.5s) · fixed
- P0 · t=10.25-99.00s · s01-s11 · Flat 2D outlined schematics and passive sideline keeper → Converted trays/sump/jug to lineless 2.5D cut-paper with 3x3=9 distinct trays, soft cast shadows, foreground 2-bone IK hands, and strong scale contrast · fixed
- P0 · t=94.60-99.00s · s11 · Closing yellow lock & handle fade-in unverified → Captured explicit late-beat frames at 96.4s, 97.8s, and 98.6s confirming yellow bikin di halaman? and crisp @bikindihalaman.id · fixed
- P1 · t=5.12-99.00s · s01-s11 · Rack showed 3 continuous troughs instead of sembilan nampan → Divided each tier into 3 visibly distinct side-by-side lineless trays (3x3 = 9 trays) in film and thumbnail · fixed
- P1 · t=27.67-35.96s · s04 · Subtle midday glare and paranet dappled light → Boosted OKLCH midday heat shimmer waves and prominent animated paranet dappled light shafts · fixed
- P1 · t=81.42-90.21s · s10 · Jug/rack overlap, clipped jar, floating nail, lopsided 3 L card → Built lineless spouted 3 L pitcher cleanly separated from 0.80x rack, unclipped right-side jar, solid top-rail nail mount, and flex-centered tag rows · fixed
- P1 · t=13.40-86.60s · s02/s05/s06/s08/s10 · Minor SFX casting/sync rough edges and unused scale-chain → Aligned sfx-s08-rinse to 73.25s, refined foley casting, and pruned unused scale-chain · fixed
- P1 · t=36.26-44.54s · s05/s09/s11 · Paranet sunbeam shafts stay visible during storm/dusk (non-blocking polish note from Round 2) · open
- P1 · t=10.25-13.40s · s02 · Opening beat clips keeper hand slightly at far bottom-left before sump pan (non-blocking polish note from Round 2) · open
- P1 · t=52.24-53.40s · s06 · Fermented paste specks settle cleanly without brief spoon overlay at 52.8s (non-blocking polish note from Round 2) · open
- P1 · t=73.25-74.50s · s08 · Rinse stream descends cleanly from top edge without dipper lip (non-blocking polish note from Round 2) · open
