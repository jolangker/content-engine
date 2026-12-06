# Verification Review — `kolam-koi-filter-samping`

- **composition_sha256:** e5d4b8504e2b42998d4bcab284bbaf66aafb130b5f4847b72a59c10232dbf9a2
- **independent_review:** subagent (Independent Film Jury Pass 1 + Pass 2 via fresh-context read-only subagent `c09a9ec3-435c-40ee-b454-e562a14bff3e` — Pass 2 verdict: **APPROVE FOR DELIVERY RENDER**)
- **listening:** agent (native playback verified by both author and Independent Film Jury on `video/.media/audio/voice/narration-dd930f7d40e02c43b67e.mp3` and Round 2 `video/verification/proof-mix.mp3` — clear Indonesian pronunciation across all 231 words, zero BGM, click-free `-200 dBFS` cuts, balanced organic foley, natural `2.53 s` `s10 → s11` price-tag read breath, `-13.87 LUFS` / `-1.44 dBTP`)
- **weakest_shot:** `s09` (`76.67–84.73s`) — cleanly crafted and passing every contract rule, but naturally quieter kinetically as a stable-system weather showcase compared to the surrounding hands-on build rounds (`s01`–`s08`) and harvest payoff (`s10`). (Round 1 weakest shot `s08` was upgraded into a showpiece in Round 2.)
- **wow_upgrade:** Fixed and verified in Round 2 — locked every visual beat, splash, IK gesture, and camera impulse in `koi-world.js` to explicit aligned speech & SFX seconds (`s01`–`s10`), rebuilt `s08` so the startled *Kohaku* launches out of the pond on `"meloncat"` (`2.34–3.72 s`) with multi-droplet spray before the turf-grounded 2-bone IK keeper lowers a spring-settled (`18° → 0°`, `zeta=0.76`) `18–20 px` sculpted 2.5D arched translucent diamond-mesh safety net (`5.14 s`) that flexes elastically on the second koi bounce (`7.85 s`), wired `koiGillRed` + live gill-locked `#FFD44D` focus ring in `s02`, decoupled waterfall (`x=262`) & skimmer (`x=318`) with reactive Ch1–Ch3 water clearing in `s03`/`s06`, and grounded the `s10` keeper on turf with a koi scoop net beneath a bamboo sorting pergola holding the centered auto-sizing price tag.

---

## 7-Dimension Independent Jury Rubric (Board Floor: `>= 7.5/10`)

- `rubric.style_fidelity`: 8.5/10 — Cohesive Visual v6 cut-paper 2.5D diorama across all 11 scenes with hollow raw-brick Frame 0 basin, smooth 3-stop vertical water depth gradient, OKLCH weather/dusk lighting, task-accurate 2-bone IK keeper craft (`drawKoiKeeper`), seamless bamboo sorting pergola in `s10`, and continuous-seam T1 diagonal-split `exports/thumbnail.png`.
- `rubric.concept_wow`: 8.5/10 — Compelling 7-upgrade koi pond build with distinct visual payoff beats: gill-locked alkali focus ring (`s02`), staged chamber-by-chamber murky-to-clear filtration (`s03`), vertical red T-valve actuator rod (`s04`), rim-kissing storm surge (`s07`), speech-synced mid-air *Kohaku* leap + arched spring-hinged net (`s08`), and 10-fish blue measuring bowl (`s10`).
- `rubric.motion_craft`: 8.5/10 — Tight speech- and SFX-locked local-second timing throughout `s01`–`s10`, varied shot scales and camera trajectories (`max_same_shot_run = 1 <= 2`), spring-settled hinges and micro-shakes, turf-grounded IK tool choreography across all 11 scenes, zero spatial/plumbing collisions, and verified `>= 68 px` caption clearance.
- `rubric.design_typography`: 8.5/10 — Legible `78 px` Bricolage Grotesque 800 cover & continuous-seam T1 thumbnail (`BATA MENTAH / KOLAM KOI!`), crisp outlined `46 px` `DM Sans 800` progressive captions with clean `GROUP_ENDS` scene-cut clearing (zero stale bleed into `s11`), compact centered auto-sizing `s10` price tag (`display: none -> inline-block`) clear above the keeper's cap, and locked `#FFD44D` `"bikin di halaman?"` + `@bikindihalaman.id` closing.
- `rubric.finish_texture`: 8.0/10 — Smooth 3-stop water depth gradient, specular sweeps, animated dappled paranet light, reactive Ch1–Ch3 turbidity/algae tinting, crisp `18–20 px` arched translucent diamond-mesh safety net, layered cast/contact shadows, and clean spacing between waterfall (`x=262`), skimmer (`x=318`), left pergola post (`x=26`), overflow (`x=44`), and `s11` blue bowl (`510, 616`).
- `rubric.sound_sync`: 8.5/10 — `54/54` organic SFX cues passing `sound_design.py --export` at `0.000 s` offset (`min_sim: 0.34`), frame-aligned to visual events and camera shakes, natural `2.53 s` price-tag read breath across `s10 → s11` (`0.293 s` post-cut lead before `"Selamat,"`), `10/10` `-200 dBFS` quiet cuts, `0.0 s` severe masking (`34.61 dB` median vocal SNR), strictly zero BGM, and `-13.87 LUFS` / `-1.44 dBTP`.
- `rubric.technical`: 9.0/10 — Clean `1080×1920` `24 fps` 1× draft master (`105.500 s` / `2532` frames → `84.400 s` @ `1.25×` / `30 fps`), bit-matched hashes across `dom-lint.json` (`e5d4b850...`, `0` G5 / `0` readcheck fails), `sound-design-export-v2.json` (`passed`, `54/54`), `audio-boundaries-export-v2.json` (`passed`, `10/10`), `npx hyperframes check --json` (`ok: true`, `0` errors), reconciled `SCRIPT.md`, and zero dead code.

---

## Judged Contract Rules (19/19 Pass)

### Standing 6 Rules
- [pass] `hook-frame`: Frame 0 (`poses/hook-0.0s.png`) opens on a recessed hollow raw-brick basin with the keeper holding a masonry plaster trowel under the legible `78 px` Bricolage Grotesque 800 cover `"Air jernih / filter tiga ruang"`, with active troweling motion beginning at `t=0.20 s`.
- [pass] `pictures-alone`: Covering audio and captions across `proof-sheet-1.jpg`, `proof-sheet-2.jpg`, and `storyboard.png` cleanly communicates every problem-to-fix beat from raw brick pit to 10-fish blue measuring bowl and golden-dusk reveal.
- [pass] `event-density`: All 11 scenes carry concrete visual construction, hydraulic, weather, or sorting state changes beyond captions (`17` mapped events across `105.500 s`).
- [pass] `motion-variety`: Adjacent scenes vary framing scale and camera trajectories (`wide push` → `macro pan` → `med-wide pull` → `close track` → `close push` → `med-wide pull` → `med track` → `close push` → `wide track` → `med hold` → `wide pull-out`; max same-shot run `1 <= 2`).
- [pass] `subject-scale`: Active vessels command phone width throughout (`50.7%` bare pond, `74.4%` pond+filter, `68–88%` macro cutaways, `49.6%` blue measuring bowl in `s10`).
- [pass] `ear-test`: Native playback of `proof-mix.mp3` confirms clear, natural Indonesian narration by Fish Audio Liam where every actor, pronoun, cause, and solution resolves cleanly by ear alone.

### Board 13 Rules
- [pass] `build-first`: Opening hook (`0.15–9.59 s`; sentence 1 ends at `6.132 s <= 10.0 s`; `"Tapi"` at `6.929 s <= 12.0 s`) completes all 4 slots cleanly starting on a bare hollow brick pit before showing next-morning gasping koi.
- [pass] `shortfall-before-fix`: Seven distinct, single-cause problem–improvement rounds (`s02`–`s08`, `"Tapi"` reserved solely for the hook) complete every problem visually before its speech/SFX-locked fix enters.
- [pass] `same-system`: All 7 cumulative upgrades persist cleanly in the same yard site and landmarks through `s09`–`s11` with zero overlaps.
- [pass] `final-job`: `s09` (`76.67–84.73 s`) shows the finished system operating smoothly across sun and passing rain draining through the screened overflow before `s10`.
- [pass] `income-scene`: `s10` (`84.73–95.87 s`) counts 10 ~20 cm koi in a wide blue measuring bowl beside the finished pond landmark with a pergola-hung world-anchored warm-paper price tag (`10 ekor × Rp50.000 ≈ Rp500.000`, `estimasi pedagang koi · Mei 2026`, held `3.188 s >= 3.0 s` at 1×) and zero profit/payback claims.
- [pass] `event-map`: 17 mapped construction, operating-check, and consequence events pace the `105.500 s` 1× cut (`84.400 s` @ `1.25×`), with hands-on keeper actions introducing each upgrade.
- [pass] `closing-lines`: Zero channel intro, zero ask for a follow, closing in `s11` with `"Selamat, kamu sudah punya kolam koi jernih sendiri, lengkap dengan filter tiga ruang."` followed by `"Habis ini, apa lagi yang mau kamu bikin di halaman?"`.
- [pass] `closing-signature`: `"bikin di halaman?"` stays locked `#FFD44D` yellow through the final frame while `@bikindihalaman.id` fades in cleanly beneath; standalone `exports/thumbnail.png` delivers the T1 Before/After diagonal split (`BATA MENTAH / KOLAM KOI!`) with no in-video end card.
- [pass] `diorama-cutaway`: Lineless 2.5D cut-paper planes, 3-layer split cutaway housings, smooth vertical water depth gradient, reactive Ch1–Ch3 water color, and turf-grounded 2-bone IK keeper craft (`drawKoiKeeper`) with task-accurate tools across all 11 scenes.
- [pass] `reframing`: `safeMarginWorld = 34` (`68 px >= 60 px`) and `focusBottomY = 656..674` keep all pond walls and under-slab plumbing cleanly above `y = 1380` across every scene and camera zoom.
- [pass] `living-world`: Continuous 5-plane 2.5D parallax (`0.18×–1.14×`), drifting clouds/birds/butterflies/fireflies, water specular sweeps, dappled paranet light, OKLCH weather/dusk transitions, right-only edge grass in `s10`, and calm deep clay behind captions.
- [pass] `event-sfx`: `sound-design-export-v2.json` passes `54/54` organic SFX cues at `0.000 s` offset (`min_sim: 0.34`, `0.0 s` severe masking, `34.61 dB` median vocal SNR), frame-synced to visuals and camera shakes with strictly zero BGM.
- [pass] `vessel-scale`: Decisive vessels span `>= 40%` width in every view while preserving recognizable yard/pond landmarks across reframes.

---

## Round 1 Findings Resolution Log (All Verified Fixed in Pass 2)

- `P0 · s10->s11 silence & stale caption bleed` — **fixed**: shortened `pauses[9]` to `2.15 s` and placed cut at `95.867 s` (`3.188 s` `s10` chip hold, `0.293 s` `s11` entry before `"Selamat,"`); `captions.html` clears `#cap-text` via `GROUP_ENDS` across scene cuts (`poses/11-a-start.png`, `proof-sheet-2.jpg` R3C3).
- `P0 · s02-s08 visual-to-speech/SFX timing desync` — **fixed**: replaced fractional `p` spans in `koi-world.js` with explicit local-second triggers locked to aligned `WORDS` and `sound_design.json` cues (`proof-sheet-1.jpg`, `proof-sheet-2.jpg`).
- `P0 · sound-design-export-v2.json failure, hot proof loudness & stale dom-lint.json` — **fixed**: repositioned `sfx-s01-amb` & `sfx-s03-bio` (`54/54` cues passed, `min_sim: 0.34`), calibrated narration to `-16.8 LUFS` mono yielding `-13.87 LUFS / -1.44 dBTP` stereo `proof.mp4`, and refreshed `dom-lint.json` (`e5d4b850...`).
- `P0 · s08 & s02/s04/s05 caption clearance` — **fixed**: raised `safeMarginWorld = 34` (`68 px`) across all 11 scenes and `focusBottomY = 656..674` on under-slab plumbing scenes (`poses/08-b-end.png`).
- `P0 · s01-s10 keeper IK craft & turf grounding` — **fixed**: built `drawKoiKeeper` with masonry trowel, banana stem, filter brush, PVC wrench, bamboo mallet, koi scoop net, and bucket; grounded keeper cleanly on yard turf clear of posts and underground clay across all 11 scenes.
- `P0 · s02 gillRed & yellow focus ring` — **fixed**: wired `koiGillRed` on hero *Kohaku* and locked the pulsing `#FFD44D` ring dynamically onto its live gill arch (`poses/02-a-start.png`).
- `P1 · s10 price tag pre-pop gap, gallows post & foreground grass` — **fixed**: switched to centered auto-sizing `display: none -> inline-block` tag rows, replaced T-pole with seamless bamboo sorting pergola (`NAIL_WY = 248` clear above keeper's cap), and drew right-only edge grass in `s10` (`poses/10-b-end.png`).
- `P1 · s05-s11 plumbing/prop overlaps` — **fixed**: separated waterfall (`x=262`) and skimmer (`x=318`), separated left pergola post (`x=26`) from overflow (`x=44`), and moved `s11` compact blue bowl to `(510, 616)` clear of Chamber 3 (`poses/11-b-end.png`).
- `P1 · s07 rain rim surge` — **fixed**: raised rain surge peak to `waterLevel = 1.14` kissing the top coping lip with animated rim ripples before overflow lowers it (`proof-sheet-2.jpg` R1C3).
- `P1 · s08-s11 safety net legibility` — **fixed**: upgraded to sculpted `18–20 px` arched 2.5D hinged translucent diamond-mesh frame with damped spring settle (`zeta=0.76`) and elastic bounce flex (`poses/08-b-end.png`).
- `P1 · s01 Frame 0 brick pit & water gradient/reactive chambers` — **fixed**: added recessed hollow red-brick pit walls/floor on Frame 0 (`poses/hook-0.0s.png`), replaced flat `midY` water cut with smooth 3-stop vertical gradient, and coupled Ch1–Ch3 water tint to pond `murkyFactor`/`algaeGreen`.
- `P1 · exports/thumbnail.png seam & arrow` — **fixed**: ran full continuous `y=0..1920` diagonal seam behind headline/badge and raised curved yellow arrow cleanly above right koi faces (`exports/thumbnail.png`).
- `P1 · SCRIPT.md on-screen copy drift & dead code` — **fixed**: reconciled `SCRIPT.md` `s02`–`s08` on-screen copy lines with `STORYBOARD.md` and removed unused `drawPergolaTagNail`.

---

## Automated Verification Evidence
- `episode_qa.py --stage storyboard`: `passed` (`disclose: []`)
- `npx hyperframes check --json`: `ok: true` (`0` lint / runtime / layout / contrast / craft / audio errors; `14/14` contrast; `582` craft samples)
- `dom_lint.py`: `passed` (`11` scenes, `0` G5 fails, `0` readcheck fails, `composition_sha256: e5d4b8504e2b42998d4bcab284bbaf66aafb130b5f4847b72a59c10232dbf9a2`)
- `audio_boundaries.py --export proof.mp4`: `passed` (`10/10` quiet boundaries at `-200 dBFS`)
- `sound_design.py --export proof.mp4`: `passed` (`54/54` cues at `0.000 s` offset, `min_sim: 0.34`, `vocal_masking: passed`, `34.61 dB` median vocal SNR, `0.0 s` severe masking)
- `ffmpeg loudnorm` on `proof.mp4`: `-13.87 LUFS` integrated, `-1.44 dBTP` true peak, `3.90 LU` LRA
