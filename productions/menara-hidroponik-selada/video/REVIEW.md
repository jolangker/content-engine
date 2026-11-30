# Verification Review — `menara-hidroponik-selada`

- **Production:** `productions/menara-hidroponik-selada`
- **Board:** `boards/budidaya-di-halaman` (Revision 11 — Editorial v10 / Visual v5)
- **Proof artifact:** [verification/proof.mp4](verification/proof.mp4) (`1080×1920`, `24 fps`, `100.000 s` at `1×` -> `80.000 s` at `1.25×`, `2,400` frames, `46.3 MB`)
- **Review sheets:** [verification/review-sheet-1.jpg](verification/review-sheet-1.jpg), [verification/review-sheet-2.jpg](verification/review-sheet-2.jpg)
- **Independent reviewer:** Fresh-context `research` subagent (`59ea9f28-5c4d-4814-99ce-953aeda692b6`) — Pass 1 `REVISE` -> Pass 2 `APPROVE`
- **Audio verification:**
  - `audio_boundaries.py --export`: `passed` (`10/10` quiet boundaries)
  - `sound_design.py --export`: `passed` (`40/40` organic SFX cues matched within `0.02 ms`, `median_vocal_band_snr_db: 34.26 dB`, `min_vocal_band_snr_db: 1.99 dB`, `longest_severe_masking_s: 0.0 s`, `bgm: none`)
  - Native listening (`listening: agent`): Author listened to raw narration (`narration-76f0159842085fb810e3.mp3`) and full mixed proof audio (`verification/proof-audio.mp3`) — zero leaked delivery tags, clean Indonesian cadence, tactile non-masking foley, and silent end card.

## Pass 1 -> Pass 2 Summary

Pass 1 surfaced 5 P0 issues (caption-over-bucket collisions on zoomed frames, `s11` end-card pill overlapping paranet/cap/sun, small `s08` caterpillars, subtle `s01` seepage / `s02` collar lips, small `s09` clogged pump & mesh filter) and 6 P1 polish items. Pass 2 resolved all 11 findings via `clampCamForCaption` + screen-space `drawMacroSoilFloor(668)` across macro cutaways, dedicated `2.12×–2.52×` cutaways (`s02`, `s08`, `s09`), elevated & tightened `s11` end card above `y=724` paranet roof, direct RGB water blending (fixing `v5MixHex` double-chaining in `s05`/`s07`), week-1 seedling restraint in `s03`, harvest push-in in `s10`, bench/bowl continuity into `s11`, and synced `STORYBOARD.md` metadata. Pass 2 jury verdict: **APPROVE** (`18/18` rules passing, `7/7` rubric scores `7.8–8.4`).

## Gate record

composition_sha256: 977f78010f5d70a58a5993d95311b621de1a64a4c6788ba0ecd0044499032a54
independent_review: subagent
listening: agent
weakest_shot: s07, midday downward leaf wilt at 54.8s vs paranet shade recovery at 60.4s is subtler than the punchy macro reveals in s02, s08, and s09
wow_upgrade: s07, add subtle dappled paranet shadow bands across shaded leaves at 60.4s and +40px headroom on s09-71.4s so the top cap stays uncropped during weak-flow onset

- rubric.style_fidelity: 8.4/10 — faithful budidaya-di-halaman Visual v5 palette, 4-plane living yard parallax, calm warm-clay soil caption bed across 24/24 panels, and unobstructed twilight end card
- rubric.concept_wow: 8.0/10 — tight 8-round engineering arc with tactile visual reveals (s02 collar lips, s08 caterpillar macro, s09 mesh-pouch bucket close-up) and warm fresh-harvest payoff in s10
- rubric.motion_craft: 7.8/10 — multi-scale reframing (wide establishing, left-offset s06, macro cutaways s02/s08/s09, right-pan harvest push-in s10, dusk pull-out s11) with zero caption intrusion
- rubric.design_typography: 8.3/10 — crisp DM Sans captions with yellow highlights on uninterrupted soil across 24/24 frames, clean cover title (s01-0.0s), closing signature (s11-98.6s), and balanced end card (s11-end-99.7s)
- rubric.finish_texture: 8.2/10 — consistent AB Mix cyan-teal nutrient water through s07, believable leaf growth from s03 week-1 seedlings to s04 mature rosettes, bench/salad-bowl continuity from s10 to s11
- rubric.sound_sync: 8.2/10 — 40/40 organic SFX cues within 0.02 ms, 34.26 dB median vocal-band SNR, 0.0 s severe masking, 10/10 quiet scene cuts, BGM none, silent end card
- rubric.technical: 8.1/10 — 1080x1920@24fps exact 100.000 s (80.000 s @ 1.25x), zero DOM anti-slop or readcheck errors, 1080x1080 end-card clearance, strict storyboard lint pass

- [pass] build-first: hook opens on bare white 4-inch pipe and 8L bucket (s01-0.0s), seats pipe and fills netpots (s01-5.5s), then reveals arching side-hole seepage jets and puddle (s01-10.6s)
- [pass] shortfall-before-fix: 8 single-cause engineering rounds (s02-s09, 7.47-9.03 s each) show every shortfall on screen before its fix with varied natural transitions
- [pass] same-system: persistent living backyard landmarks and cumulative upgrades (collar lips, spray ring, AB Mix, 4-inch grey cap, paranet, pump filter pouch, harvest basket + bench) stay consistent through s11-end-99.7s
- [pass] final-job: s10-80.2s proves the finished 8-upgrade system holding steady through heavy rain (Round 4 failure mode) before sunny harvest into woven basket and home salad bowl (s10-90.0s)
- [pass] income-scene: explicitly omitted per user override recorded in CONTRACT.json (authority: user, 2026-11-29); replaced by Round 8 pump filter (s09) and warm non-monetized harvest payoff (s10-90.0s)
- [pass] event-map: 19 distinct concrete events mapped across 11 scenes within the 15-19 target; every component introduced visibly on screen
- [pass] closing-lines: congratulates completed backyard lettuce tower and ends with next-build question naming bikin di halaman (s11-98.6s); zero opening intro or follow CTA
- [pass] closing-signature: yellow bikin di halaman? and @bikindihalaman.id sit cleanly on calm soil (s11-98.6s), hard-cutting at 99.375 s to the unobstructed 0.625 s exact-match thumbnail end card (s11-end-99.7s)
- [pass] reframing: event-reactive multi-scale camera moves across s01-s11 (macro cutaways in s02/s08/s09, left-offset s06, harvest push-in right-pan s10, wide pull-out s11) with locked caption clearance
- [pass] living-world: 4-plane depth parallax, drifting clouds, butterfly, rain/heat/dusk lighting, and uninterrupted calm warm-clay soil bed behind captions across 24/24 sampled panels
- [pass] event-sfx: 40/40 organic foley and diegetic condition cues verified within 0.02 ms on proof.mp4 with 34.26 dB median vocal SNR and BGM none
- [pass] vessel-scale: decisive interactions and hero vessels occupy 45%-85% width in focal shots and macro cutaways (s02, s04, s05, s06, s08, s09-74.4s, s10-90.0s) while preserving yard landmarks in wide shots
- [pass] hook-frame: s01-0.0s shows crisp cover title, immediate active hands lowering the pipe onto the bare bucket, and unobstructed premise
- [pass] pictures-alone: all rounds s01-s10 read clearly muted at 360px width (seepage jets, inner collar dams, radial spray, cyan AB Mix, rain cap, uneven sun, paranet shade, macro caterpillars, mesh pump pouch, fresh harvest)
- [pass] event-density: 19 purposeful events across 100.000 s 1x (80.000 s @ 1.25x) with zero dead holds or filler
- [pass] motion-variety: spans wide establishing, directional left-offset medium, vertical pipe cutaway, 2.5x leaf macro, bucket cutaway dive, harvest right-pan push-in, and golden-dusk wide pull-out
- [pass] subject-scale: key small details (collar lips in s02-17.8s, yellow-striped caterpillars and chew holes in s08-62.8s, dark woven mesh pouch over clogged pump in s09-74.4s/78.0s, harvest bowl in s10-90.0s) are legible at 360px
- [pass] ear-test: single continuous Pribs eleven_v4 take verified natively and objectively (10/10 quiet cuts, 40/40 synced cues, 34.26 dB SNR, 0.0 s severe masking, natural Indonesian cadence)

- P0 · t=10.6s,12.5s,26.6s,37.5s,62.8s · captions · zoomed camera dropped bucket/grass into y=1380-1570 caption band → added clampCamForCaption and drawMacroSoilFloor(668) across macro scenes · fixed
- P0 · t=99.7s · s11 end card · dark title pill overlapped paranet roof, grey cap, and sun → raised tightened title pill (top 422px, 96px font) and lowered end-card tower seam (740, scale 0.78) cleanly below pill · fixed
- P0 · t=62.8s · s08 caterpillars · caterpillars and bite holes too small at yard scale → rebuilt s08 as 2.25x-2.52x leaf macro with high-contrast striped caterpillars and emerald mist · fixed
- P0 · t=10.6s,12.5s,17.8s · s01/s02 water & collar · seepage jets and inner collar lips too faint → bolded arching seepage jets in s01 and built 2.12x cross-section in s02 showing inner collar lips and return arrows · fixed
- P0 · t=71.4s,74.4s,78.0s · s09 pump filter · weak spray, clog, and mesh pouch barely legible → built 3-part camera arc showing sparse top spray, 1.68x bucket cutaway with root/rockwool clog and dark woven mesh pouch, and surging return flow · fixed
- P1 · t=90.0s · s10 harvest payoff · basket and salad bowl too small in wide frame → added warm 1.50x harvest push-in and right-pan framing enlarged basket and bench · fixed
- P1 · t=0-100s · composition · dead-center symmetry across rounds → boosted hero pipe scale and introduced directional left/right offsets (s06, s10) plus multi-scale macros · fixed
- P1 · t=54.8s · s07 bucket water & wilt · chained v5MixHex desaturated water to grey and wilt looked mild → switched to direct RGB blending preserving AB Mix cyan-teal and strengthened midday leaf droop · fixed
- P1 · t=26.6s · s03 seedling growth · leaves already looked mature before AB Mix in s04 → kept s03 at young week-1 bud scale so mature rosette burst lands exclusively in s04 · fixed
- P1 · t=98.6s,99.7s · s11 continuity · wooden bench and ceramic salad bowl disappeared after s10 → persisted drawSaladBench across s10 and s11 including end card · fixed
- P1 · STORYBOARD.md · metadata · Frames 2-8 listed seven rounds and Frame 11 poster/reads drifted from 8.40s → synced Act 2 labels to Delapan ronde perbaikan and aligned Frame 11 poster (7.50s) and reads · fixed
