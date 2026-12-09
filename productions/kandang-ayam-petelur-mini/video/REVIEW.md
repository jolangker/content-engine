# Film Review — `kandang-ayam-petelur-mini`

Board: `budidaya-di-halaman` (Revision 12: editorial v10 / visual v6)
Reviewed proof: `video/verification/proof.mp4` (`1080×1920`, `24 fps`, `106.17 s` 1× master / `2548` frames -> `84.93 s` at `1.25×` / `30 fps`)

## Gate record

- `composition_sha256`: `a76cf9eef883b17e5be9663ea2b093f9c2ecbf747236b050f32ccfca49cbc7ff`
- `independent_review`: subagent (fresh-context Pass 2 Independent Film Jury Reviewer `9acc7fef-4dca-42e1-aa52-dbdff0838b23`; Pass 1 reviewer `6b8c1d49-4090-44fd-9cd4-c2a379d3a9cd` held for revision and all P0/P1 findings were fixed and re-audited)
- `listening`: agent (natively listened end-to-end to all 3 Fish Audio Liam chapter takes and the Pass 1 + Pass 2 mixed `proof-audio.mp3`; independent subagent also listened end-to-end to Pass 2 `proof-audio.mp3`)
- `verdict`: PASS FOR DELIVERY
- `weakest_shot`: s08 (70.03-79.00s) — stepladder and keeper briefly alpha-fade over the middle-right red drinking cups ~1.5 s ahead of "Kamu nyalakan" (non-blocking P2 polish; bulb reach and warm amber lighting payoff read clearly)
- `wow_upgrade`: s03 rebuilt into a continuous 3-beat hero sequence — close spilled open bowl (1.44x) -> wide coop with 2-bone IK keeper on stool installing overhead aqua water gallon, PVC header, and 6 red cups (1.04x) -> 78%-width grounded 3-layer macro cutaway of the red automatic spring-valve drinking cup with clipped shading, visible silicone gasket + wingnut, clean aqua refill stream, sipping hen, and yellow seal-shut indicator

### 7-Dimension Independent Jury Rubric (Pass 2, floor >= 7.5/10)

- `rubric.style_fidelity`: 8.5/10 — Authentic Visual v6 lineless 2.5D cut-paper diorama across all 11 scenes with coherent OKLCH morning/midday/night/overcast/dusk lighting, 3-layer cutaways, and crisp T1 diagonal Before/After `exports/thumbnail.png`.
- `rubric.concept_wow`: 8.4/10 — Strong premature-coop hook escalating through 7 genuinely distinct upgrades; rebuilt `s03` 3-beat spill -> gallon/PVC install -> macro spring-valve cutaway lands cleanly as the visual centerpiece.
- `rubric.motion_craft`: 8.0/10 — Multi-scale Camera2D choreography (`0.96x-1.62x` across `s01-s11`), grounded IK/macro keeper actions, damped price-tag swing, and zero dead freezes (minor P2 ladder alpha-entry in `s08`).
- `rubric.design_typography`: 8.6/10 — Dead-center progressive 46 px DM Sans 800 captions with zero 1-word orphans, calm deep-clay caption bed (`>= 128 px` clearance), unobstructed open-sky 400 px price tag with visible hanging string and zero blank-card frames, locked yellow `"bikin di halaman?"` + post-`"bikin"` handle fade, and 1:1-safe Bricolage Grotesque T1 thumbnail.
- `rubric.finish_texture`: 8.1/10 — Crisp 4-value directional planes, clipped cup shading with zero stray artifacts, rain strictly clipped above turf, sunset/firefly dusk atmosphere, and detailed woven egg basket.
- `rubric.sound_sync`: 8.8/10 — 42/42 organic cues verified in `sound-design-export-v2.json` (`0.0-0.02 ms` offset), 34.25 dB median vocal-band SNR, 0.0 s severe masking, 10/10 silent scene cuts (`-200 dBFS`, `>= 261.7 ms`), zero BGM, natural asymmetric `s10->s11` gap (`2.50 s` tag hold + `0.45 s` lead-in), and clear warm Liam narration.
- `rubric.technical`: 8.7/10 — Exact 1080x1920@24fps 1x master (`106.167 s` / 2548 frames -> `84.93 s` at `1.25x`), 0 HyperFrames lint/runtime/layout/contrast/craft/audio errors or warnings (587 craft samples), 0 DOM-lint G5/readcheck fails on current digest, and synchronized `STORYBOARD.md`.

### Judged Board + Standing Rules (19/19 Pass)

- [pass] `hook-frame` — `boards/poses/hook-0.0s.png` opens at t=0.00s on bare backyard timber + rolled wire + keeper with legible 78 px `KANDANG TELUR MINI / PANEN 4 KG!` cover on top scrim.
- [pass] `pictures-alone` — All 24 frames of `proof-sheet.png` and `stills/01-11.png` communicate every problem, physical fix, test, weather proof, 4 kg weighing/price tag, and dusk finale cleanly without captions.
- [pass] `event-density` — All 11 scenes execute distinct physical actions and state changes (`hyperframes-check.json` craft 0 errors across 587 samples) with zero stagnant beats.
- [pass] `motion-variety` — Camera scale and movement alternate across every cut (`1.0-1.15x` wide push, `1.05x` macro pan, `1.44-1.04-1.10x` 3-beat, `1.56-1.36x` lower pull, `1.62x` lateral track, `1.16-0.99x` wide pull, `1.62-1.46x` night corner pan, `1.42-1.52x` eave push, `1.04x` wide track, `1.00x` medium hold, `1.10-0.96x` dusk pull; longest run 1 <= 2).
- [pass] `subject-scale` — Macro cutaways (`s02` ~76%, `s03` Beat 3 ~78%) and tight close-ups (`s04-s05`, `s07-s08` 1.42-1.62x) fill the usable portrait stage cleanly at phone size.
- [pass] `ear-test` — Direct native listening to `proof-audio.mp3` confirms clear, natural Indonesian Fish Audio Liam narration where every actor, pronoun, instruction, and outcome resolves cleanly without visuals.
- [pass] `build-first` — `s01` (0.25-9.87s) follows the exact slot pattern (`Kalo kamu rangkai enam sekat kawat...`), starts on bare materials, shows the 6-hen cage in use, with `"Tapi"` at 6.93 s and ordinary punctuation.
- [pass] `shortfall-before-fix` — 7 distinct problem-improvement rounds (`s02-s08`, 8.97-11.30 s each at 1x), each answering the immediately prior failure and visibly tested on screen, with naturally varied transitions and zero repeated `"Tapi"`.
- [pass] `same-system` — Neighbor house, fence, hills, banana tree, and 6-bay battery coop persist from `s01` to `s11` with all 7 added upgrades remaining visibly mounted through `s09-s11`.
- [pass] `final-job` — `s09` (79.00-87.00s) proves the finished coop under a passing rain shower clearing into dappled sun with dry trays, drip-free red cups, neat feed trough, wire skirt, and full egg gutter.
- [pass] `income-scene` — `s10` (87.00-97.17s) weighs the 2-week 4 kg egg basket beside the unobstructed finished coop with a world-anchored open-sky price tag (`4 kg x Rp25.000`, `~ Rp100.000`, `estimasi harga warung / Des 2026`, held 3.18 s at 1x) and zero profit/payback claims.
- [pass] `event-map` — 17+ visible build, failure, upgrade, test, and harvest events carry the 106.17 s 1x runtime, and every component present in `s11` is explicitly installed on screen in `s01-s08`.
- [pass] `closing-lines` — `s11` (97.62-104.55s) ends with congratulation + next-build question containing consecutive `"bikin di halaman"` (`"Selamat, kamu sudah punya kandang ayam petelur mini yang rapi dan bebas bau. Habis ini, apa lagi yang mau kamu bikin di halaman?"`), with zero channel intro and zero follow CTA.
- [pass] `closing-signature` — `11.png` and `s11-b.png` lock `"bikin di halaman?"` yellow through 106.17 s with `@bikindihalaman.id` fading in at 103.87 s (+60 ms post-`"bikin"`); standalone T1 `exports/thumbnail.png` is delivered cleanly with no in-video end card.
- [pass] `diorama-cutaway` — Lineless 2.5D cut-paper planes, 4-value directional shading, AO contact shadows, dappled paranet light/specular glints, 3-layer split cutaways (`s02`, `s03`, `s04`), and articulated 2-bone IK keeper interactions hold across all 11 scenes.
- [pass] `reframing` — All scenes route through caption-safe `Camera2D` (`focusBottomY: 626`, `>= 128 px` clearance above `y=1380` captions), with varied scales, < 3 consecutive pushes, 0 DOM-lint/layout errors, and no dead-freeze holds past 3 s.
- [pass] `living-world` — 5-plane parallax, drifting clouds, gliding birds, swaying fronds/edge grass, water glints, dusk fireflies, coherent OKLCH weather/lighting transitions, clipped rain above turf, and calm deep clay behind captions throughout.
- [pass] `event-sfx` — `sound-design-export-v2.json` passes 42/42 organic board-library cues (34.25 dB vocal SNR, 0.0 s severe masking, zero BGM) and `audio-boundaries-export-v2.json` passes 10/10 silent cuts (-200 dBFS), verified by native listening.
- [pass] `vessel-scale` — Active coop/weighing setup fills 52-82% width in wide/medium shots and 76-78% in `s02`/`s03` macro cutaways while retaining yard/coop landmarks across every reframe.

## Findings Log (Pass 1 -> Pass 2 Resolution)

- P0-1 (`sfx-s09-rain` similarity 0.2451): raised rain gain (`0.098`, `2.95 s`), delayed `sfx-s09-whoosh` to `3.45 s`; Pass 2 `sound-design-export-v2.json` passes 42/42 cues (`sfx-s09-rain` similarity 0.7120) — fixed.
- P0-2 (off-center captions from `.later` + 1-word orphan `"ribu."` in `s10`): removed `.later` ghost spacing in `captions.html` and merged mid-sentence trailing orphans in `build_compositions.py`; 48/48 groups centered with zero 1-word chunks — fixed.
- P0-3 (`s10` tag occluding coop, invisible string, blank card frames, keeper behind post): shifted compact coop left (`scale: 0.66`), raised wooden weighing beam (`beamY: 206`), rendered crisp 5 px hanging cord into grommet hole above `4 kg`, synced `4 kg` with tag drop, moved keeper inside right post steadying basket — fixed.
- P0-4 (`4.96 s` dead-air gap across `s10 -> s11`): placed asymmetric quiet boundary (`outgoing=2502ms`, `incoming=453ms`), retaining `3.18 s` completed tag hold while starting `"Selamat..."` promptly at `0.45 s` — fixed.
- P0-5 (`s03` hero macro artifacts + missing 3-beat sequence): rebuilt `s03` into 3-beat spill -> gallon/PVC install -> grounded 3-layer macro valve cutaway with clipped cup shading, silicone gasket/wingnut, active sipping hen, and clean seal-shut indicator — fixed.
- P0-6 (rain crossing underground soil/captions in `s08`/`s09`): replaced global rain with `drawClippedRain(..., 616)` strictly above turf — fixed.
- P0-7 (uniform `1.0-1.18x` framing across `s04-s08`): rebuilt camera scale choreography to genuine multi-scale close/medium/wide variety (`0.96x-1.62x`) — fixed.
- P0-8 (`s02` floating post/cavity/arm, `s08` bulb reach, `s07` bright coop & night box): grounded `s02` front post with brick + rear wires + macro forearm, placed `s08` keeper on stepladder touching bulb, applied seamless full-frame OKLCH night wash + fireflies in `s07` — fixed.
- P1-1 (`@bikindihalaman.id` handle timing): moved `HANDLE_START` to `103.87 s` (+60 ms after `"bikin"` turns yellow) — fixed.
- P1-2 (`STORYBOARD.md` duration regex): fixed summary line regex; frontmatter, summary, and frame durations synchronized to `106.17 s` — fixed.
- P1-3 (T1 thumbnail AWAL materials + mid-yard pills & arrow): added recognizable timber + wire + keeper on `AWAL` half and moved pills + yellow arrow into central `1:1` safe crop — fixed.
- P1-4 (`s11` low setting sun + fireflies + woven basket): raised warm setting sun above horizon ridge, added dusk fireflies and detailed woven egg basket — fixed.
- P1-5 (`tag-click` over-reuse): reduced from 9x to 3x across 42 cues, diversified with `scale-chain`, `tarp-rustle`, and `pvc-snap` — fixed.
- P2 (non-blocking polish notes for future episodes): `s08` stepladder fade-in briefly overlaps middle-right cups (`t=72.19 s`); `s10` `4 kg` sits slightly left before `x Rp25.000` pops; `s03` Beat 3 hen feet sit near upper right rim of red cup.

## Affiliate Editorial Purity Check

- Confirmed 100% clean inside video (`SCRIPT.md`, `proof-audio.mp3`, captions, compositions, `exports/thumbnail.png`): zero store names, zero brand names, zero logos, zero purchase prices, zero spoken or on-screen affiliate CTAs. Hero item is described strictly functionally (`mangkuk minum otomatis katup pegas dari pipa galon`).
