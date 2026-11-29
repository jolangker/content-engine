# Delivery Review — `stup-lebah-klanceng-halaman`

## Creative calls & storylines not built

- **Selected storyline (`topic_selection: auto`, Option 1 hook):** Built a complete 7-round backyard stingless-bee box hive (**Stup Lebah Madu Klanceng Tanpa Sengat**, *Heterotrigona itama*) on a single timber post in a warm-clay yard corner (`97.500 s` at `1x`, `24 fps` master → `78.000 s` at `1.25x` / `30 fps` delivered). Each round solves one distinct biological or physical shortfall on the same post-mounted meranti hive (`oil-cup ant moat` → `sloped terracotta shade roof` → `angled entrance rain hood` → `slick silver zinc guard + short propolis-rimmed funnel` → `blooming pink air mata pengantin forage vine` → `crystal-clear mica inner inspection cover` → `shallow honey-pot topping box + non-destructive suction harvest`), culminating in a `500 g` (`2 × 250 g` glass bottles) weighed harvest (`2 botol × Rp75.000 ≈ Rp150.000`, conservative lower end of `Jul–Sep 2026` Indonesian market prices) and a golden-dusk outro with an exact-match `0.625 s` (`0.50 s` delivered) thumbnail end card.
- **Unbuilt alternatives:** Hook Option 2 (opening directly on midday propolis melting) and Hook Option 3 (opening on a pried wooden lid tearing honey pots) were folded naturally into Rounds 2 (`s03`) and 6 (`s07`) so the episode could open chronologically from bare ground and confront the #1 real-world predator (>90% of natural stingless-bee enemies: ants) on morning two.

## What was measured, inspected & unheard

- **Measured:**
  - `npx hyperframes check --json`: `ok: true`, `0` errors across `lint`, `runtime`, `layout`, `contrast` (`16/16` passed), `craft`, and `audio`.
  - `dom_lint.py`: `11/11` scenes checked, `0` G5 anti-slop fails, `0` `readcheck` fails (`verification/dom-lint.json`).
  - `storyboard_lint.py --strict`: `passed` (`11` frames, `max_push_streak: 1`, `0` errors, `0` warnings).
  - `narration.py` + `faster-whisper` ASR check: single 243-word `eleven_v4` take in board voice **Pribs** (`5g0yKK2JwTRka0IG61Hh`, `91.36 s`), `0` delivery tags spoken, `0` clipped edges, exact spoken numbers (`dua`, `tujuh puluh lima ribu`, `seratus lima puluh ribu`), Sentence 1 ends at `6.52 s <= 10.0 s`, `"Tapi"` lands at `6.88 s <= 12.0 s`.
  - `audio_boundaries.py`: `10/10` scene boundaries placed inside measured quiet intervals (`295–390 ms` quiet margins) and verified `< -45 dBFS` in encoded output.
  - `sound_design.py`: `46/46` word-locked organic CC0/Pixabay foley and diegetic yard/rain cues verified (`BGM: none`, median vocal-band SNR `> 35 dB`, `0.0 s` severe masking).
- **Visually inspected:** Full `boards/storyboard.png` (`36/36` stills & poses), all 22 Pass 2 beat frames (`review-beats-1/2.jpg`), 360 px phone sheets (`review-phone-1/2.jpg`), 10 seam strips (`review-seam-01..10.jpg`), and key stills (`hook-0.00s.png`, `frame-06-at-58.31s.png`, `frame-07-at-67.53s.png`, `frame-09-at-86.26s.png`, `11-b-end.png`), audited across two passes by an independent fresh-context Orca worker (`ctx_508cd86ad76d` / `ctx_c075e5ebee37`).
- **Unheard (`listening: unavailable`):** Neither this session nor the Orca worker can natively ingest binary `.mp3`/`.mp4` streams via `read`, and `agy` CLI is not installed on this host; acoustic integrity is established via `faster-whisper` ASR transcription, sample-level quiet boundary checks, STFT vocal-band SNR measurements, and EBU R128 loudness verification, and `listening: unavailable` is disclosed.

## Intentional warnings kept

- `craft: line_unread` on `#s11-end > h2` (`0.626 s` vs generic `2.00 s` closing-line floor): kept intentionally because `boards/budidaya-di-halaman/frame.md` (`components.endCard`) explicitly specifies a `0.625 s` `1x` (`0.50 s` at `1.25x` delivered) thumbnail end card for social-platform `cover_offset_ms` selection.

## Gate record

composition_sha256: 00f71b214a249c67006e9386c3d1377354b176f2434040b56c65853a1a84c0f4
independent_review: worker
listening: unavailable
weakest_shot: s05, night gecko downward slip on the silver zinc plate stays at medium framing with a stylized tag-click cue rather than the tight macro cutaway treatment of s04, s07 and s08
wow_upgrade: s07-s08, grounded left-hinged prop-stay roof at 2.04x macro rim cutaway with elastic amber Bezier propolis tear strands and diagonal-specular clear mica sheet, flowing via camera-continuity into a draining golden honey meniscus inside an intact cerumen pot feeding clear suction tubing

- rubric.style_fidelity: 8.4/10 — Cohesive Visual v5 warm-terracotta 2.5D storybook aesthetic with grounded hinged roof hardware, persistent backyard trellis from Frame 0, decisive macro cutaways, and dusk porch-lamp warmth
- rubric.concept_wow: 8.5/10 — 7-round Heterotrigona itama build pays off biological mechanics visibly: elastic amber propolis strands at 52.4s, specular clear mica cover at 56.08s, and draining golden honey meniscus into clear suction tubing at 67.53s
- rubric.motion_craft: 8.2/10 — Anchored hinge-and-stay roof pivots in s07-s08, seamless camera-continuity across s01->s02 (9.6s) and s07->s08 (60.07s), and strong close-cutaway scale contrast
- rubric.design_typography: 8.3/10 — Clean headline tracking on cover and end card, deep top scrim contrast at t=0.00s, <=2-line 46px soil-backed captions, sky-anchored price tag, and explicit 0 to 0,5 dial markings
- rubric.finish_texture: 8.2/10 — Full off-screen sleeve extensions at x=0 and x=1080, diagonal specular highlights on clear mica, thick bowing cerumen pillars under noon heat, and warm neighbor porch-lamp cone at dusk
- rubric.sound_sync: 8.0/10 — 46 word-locked organic cues follow strict physical causality (s06 dig 47.62s before water 49.07s, s07 propolis tear 55.60s, s08 spoon clink 61.36s), BGM none, and clean seam/end-card silence
- rubric.technical: 8.5/10 — 11/11 headless DOM lint pass, 0 check errors, exact 97.500s 1x (78.000s delivered) 1080x1920 geometry, zero flash/jump frames across all 10 seams, and square-safe y=420-1500 end card

- [pass] hook-frame: hook-0.00s.png (t=0.00s) and review-phone-1.jpg #1 (t=0.30s) show cuffed hand swinging wooden mallet onto timber post beside starter box under crisp 76px headline Stup lebah madu tanpa sengat
- [pass] pictures-alone: review-beats-1/2.jpg and frame-06/07 stills tell all 11 beats without text, including s07 elastic propolis tear (52.4s), hinged-roof specular mica slide (56.08s-58.31s), and s08 honey meniscus suction (67.53s)
- [pass] event-density: every scene s01-s11 depicts concrete construction actions, weather/lighting shifts, and biological state changes beyond captions
- [pass] motion-variety: adjacent scenes alternate push/pan/pull directions and true scale contrast between 73-75% macro cutaways (s02, s04, s07) and medium/wide views
- [pass] subject-scale: review-phone-1/2.jpg confirm every active subject and micro-mechanism (sagging cerumen, torn propolis, mica glint, draining honey pot, scale dial) reads clearly at 360px phone width
- [pass] ear-test: standalone 243-word Indonesian narration resolves single keeper "kamu" POV and every causal actor and pronoun cleanly by ear alone
- [pass] build-first: s01 (0.00-9.60s) completes all four Editorial v9 hook slots in one breath from bare soil/post to flying klanceng bees, landing sentence 1 at 6.52s and "Tapi" at 6.88s as red ants raid
- [pass] shortfall-before-fix: s02-s08 run 7 distinct single-cause problem-improvement rounds (7.97-9.57s each <=10s at 1x) with immediate visual tests and 7 varied natural transitions without repeating "Tapi"
- [pass] same-system: persistent yard landmarks (banana palm, hills, house, 3-post wooden trellis from Frame 0) and all 7 cumulative stup upgrades remain legible through s09, s10 and s11
- [pass] final-job: s09 (69.63-77.50s) shows the completed 7-upgrade stup shedding passing rain into sunshine with dry entrance, active coral-vine bee shuttle, and brimming upper honey pots before s10
- [pass] income-scene: s10 (77.50-88.73s, frame-09-at-86.26s.png) weighs two 250g honey bottles to 0,5 on the dial beside the hive with world-anchored sky tag 2 botol x Rp75.000 ≈ Rp150.000 (estimasi harga pasar Jul-Sep 2026) held 3.46s at 1x
- [pass] event-map: 97.500s 1x runtime is carried by 18 concrete events within the 90.0-112.5s contract window with every finished part visibly installed in s01-s08
- [pass] closing-lines: s11 congratulates the viewer on stup lebah madu tanpa sengat followed by "Habis ini, apa lagi yang mau kamu bikin di halaman?" with zero channel intro or follow prompt
- [pass] closing-signature: frame-10-at-96.65s.png locks "bikin di halaman?" in #FFD44D yellow with @bikindihalaman.id below, then hard-cuts at 96.875-97.500s (0.625s 1x / 0.50s delivered) to 11-b-end.png
- [pass] reframing: camera pushes, pans, and pulls at the interaction level with damped physical impact impulses, seamless continuity across s01->s02 and s07->s08, and zero static holds >3.0s
- [pass] living-world: 4-plane 2.5D parallax animates clouds, birds, butterfly, banana fronds, bee traffic, dusk porch-lamp cone and fireflies while keeping y=1380-1570 soil calm
- [pass] event-sfx: 46/46 word-locked organic board SFX cues verified in sound_design.json (s06 dig 47.62s -> water 49.07s, s07 tear 55.60s, s08 spoon 61.36s, BGM none, subordinate gains 0.06-0.27)
- [pass] vessel-scale: decisive vessel or active rig spans 43.1%-92% of 1080px width across all 11 scenes (>=40% floor) while preserving site landmarks
- P0 · t=52.10-68.50s · s07 & s08 sloped roof and mica inspection · detached levitating roof and missing visible propolis tear/mica hand action → hinged roof on left wooden prop stay + 2.04x macro Bezier propolis tear + specular mica hand slide + draining honey-pot meniscus · fixed
- P0 · t=0.00s & 52.40s · s01 & s07 arm sleeves · forearm sleeve polygon ended inside viewport under camera transforms → extended sleeve geometry to 485 world units (970px) bleeding cleanly past x=0 and x=1080 · fixed
- P0 · t=46.88s & 60.07s · sound_design.json & s06/s07/s08 · water-pour matched first "bunga." before trowel dig and s07/s08 lacked failure-onset foley → anchored water-pour to "pengantin" (49.07s after dig 47.62s), aligned s06 visuals, and added s07 tear + s08 spoon onset cues · fixed
- P1 · t=9.50-9.70s · s01 -> s02 seam · camera-continuity jump and 1-pane vs 2-pane cutaway swap → matched s01 end camera/cutaway/ant column 1:1 to s02 start · fixed
- P1 · t=9.60-69.63s · s02, s03, s04, s07, s08 close cutaways · timid zoom depth and subtle noon propolis sag → increased close cutaways to 1.78x-2.04x (~73-78% width) and thickened bowing amber propolis pillars + drips · fixed
- P1 · t=0.00s & 96.88s · s01 cover & s11 end card · cloud behind "gat" and tight negative letter-spacing on "tanpa sengat" → deepened s01 top scrim, shifted sky clouds clear, and relaxed tracking to -0.022em + 0.06em word-spacing · fixed
- P1 · t=43.13s · s01-s06 yard trellis · 3-post wooden trellis popped in on s06 cut → grounded bare 3-post wooden trellis in yard from Frame 0 (s01-s05) before s06 planting, and added warm dusk porch-lamp cone in s11 · fixed
- P1 · t=80.37-88.73s · s10 hanging scale dial · unlabelled tick marks on scale face → enlarged dial and added bold "0" and red "0,5" numerals · fixed
