# Film Review & Delivery Verification — Bak Ternak Ikan Guppy di Halaman

- **Production:** `bak-ternak-guppy-halaman`
- **Board & contract:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Format & timing:** `1080 × 1920`, authored at `1×` (`106.500 s`, `2556` frames @ `24 fps`), delivered at `1.25×` (`85.20 s` @ `30 fps`, pitch kept, two-pass loudnorm)
- **Verification checks:**
  - `hyperframes check --json`: `ok: true`, `0` errors across all 6 categories (`lint: 0/0`, `runtime: 0/0`, `layout: 0/1`, `contrast: 0/0`, `craft: 0/0`, `audio: 0/0`).
  - `dom_lint.py`: `status: "passed"`, `scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`.
  - `audio_boundaries.py --export video/verification/proof.mp4`: `status: "passed"`, `boundaries: 10`.
  - `sound_design.py --export video/verification/proof.mp4`: `status: "passed"`, `cues: 50` (`50/50` matched at `offset_s ~0.000`), `vocal_masking.passed: true`, `median_vocal_band_snr_db: 27.62 dB`, `longest_severe_masking_s: 0.0 s`, `BGM: none`.
  - `episode_qa.py --fingerprint video/verification/proof.mp4` (caption region `[88, 1380, 904, 190]` masked): `first_motion_seconds: 0.2`, `longest_static_seconds: 0.0`, `held_share: 0.0`, `integrated_lufs: -13.46`, `true_peak_dbtp: -1.65`.
  - **Native listening (`listening: agent`):** Listened natively to the untouched Pribs `eleven_v4` take (`100.88 s`, `260` words), the Round 2 `1×` proof mix (`proof-mix.mp3`), and the `1.25×` retimed delivery mix (`delivered-mix.mp3`). Zero leaked delivery tags, crisp natural Indonesian pronunciation across all terms and numbers, smooth 2.6 s transition into closing dusk scene, frame-locked organic foley cleanly subordinate to speech, zero BGM.
  - **Independent review (`independent_review: subagent`):** Fresh-context `research` subagent (`0e860c64-f79d-45ad-a63b-289d4f89e72d`) conducted Round 1 audit (`7.26 / 10`, flagging 3 P0 blockers and 7 P1 polish items), followed by a full Round 2 overhaul and re-audit on `proof.mp4` (**PASSED**, `19/19` judged rules, `0` open P0s, mean **`8.06 / 10`** across all 7 dimensions).

---

## Gate record

composition_sha256: 5ee05e0f634bf27cfb70280e0eb95870d3c885a7dabc89627520ad3afdfa8308
independent_review: subagent
listening: agent
weakest_shot: s06, foreground 2-bone IK upper arm in S06-pour.png ends near the left margin rather than extending past the frame edge (alongside keeper feet overlapping the aging bucket rim on the far left of s11)
wow_upgrade: s09-s10, stripped all floating UI checkmark stickers across s02-s09, converted s09 into a closer 1.33x lateral tracking sweep across all three sunlit cutaway tubs, and restaged s10 as a properly scaled foreground harvest bench with articulated 2-bone IK hand-tying and a downward-growing cantilever paper price tag

- rubric.style_fidelity: 7.9/10 — lineless 2.5D cut-paper yard planes, continuous rim-routed sponge airline to mini pump, fine mosquito-mesh lid weave, zero floating UI checkmarks, and sculpted 2-bone IK foreground hands gripping real props (s02, s06, s10)
- rubric.concept_wow: 7.8/10 — 7-round livebearer engineering arc culminates in s09 closer 1.33x lateral tracking sweep across all 3 cutaway tubs, vivid enlarged predators in s07, cohesive foreground hand-tied harvest table in s10, and clean T1 Before/After thumbnail
- rubric.motion_craft: 8.1/10 — 0.2s first motion, 0.0s longest static hold, 74% s05 macro framing with ~155px caption clearance, rain clipped above turf seam with roof/grass splashes in s04/s09, and varied camera choreography across all 11 scenes
- rubric.design_typography: 8.1/10 — textbook closing signature in S11-late.png keeping all 3 consecutive words "bikin di halaman?" yellow directly above @bikindihalaman.id, zero 1-word caption orphans, downward-growing s10 price tag, and unobstructed 2-line Bricolage thumbnail headline
- rubric.finish_texture: 7.8/10 — consistent single lush raffia clump across s02-s11, crisp 3-layer split cutaway bevels and dappled paranet light, clean aerator plumbing, textured mosquito-mesh lids, and atmospheric golden-dusk glow with fireflies in s11
- rubric.sound_sync: 8.4/10 — 50/50 frame-locked organic CC0/Pixabay foley cues at offset_s ~0.000, 10/10 verified quiet boundaries, 27.62 dB median vocal-band SNR, 0.0s severe masking, -13.46 LUFS / -1.65 dBTP, strict BGM none
- rubric.technical: 8.3/10 — hyperframes check 0 errors across all 6 categories, dom_lint 11/11 passed (0 G5/readcheck fails), exact 1080x1920 106.50s 1x composition -> 85.20s 1.25x 30fps delivery with zero edge clipping

- [pass] hook-frame: S01-f0.png (0.05s) opens on bare yard planks and empty slate-blue tub already moving (first_motion 0.2s <= 1.0s) under legible 2-line title "Bak ternak guppy / di halaman sendiri"
- [pass] pictures-alone: sheet-1.png and sheet-2.png tell the complete 7-round backyard guppy nursery build from empty tub and fry chase through basket/raffia, paranet, screened overflow, sponge filter, siphon/aged water, mesh lid, 3-tub sorting rack, rain/sun check, bagged 20-pair harvest, and dusk closing without audio
- [pass] event-density: 17 distinct visible construction, failure, and test events across 106.50s 1x (85.20s delivered) with 0.0s static holds and 0.0 held share
- [pass] motion-variety: alternates wide, macro cutaway, medium-wide, medium, and close cutaway with push/pan/pull/hold (max same-shot run 1, max push run 1), upgraded by s09 closer lateral tracking sweep across the 3 tubs
- [pass] subject-scale: decisive tubs and harvest bench span >= 40% frame width across wide/medium scenes and ~74% in macro cutaways (S02-end.png, S05-spng.png) with yard landmarks retained
- [pass] ear-test: native listening of full 260-word Pribs take and proof mix confirmed clear Indonesian narration with zero leaked tags, 10/10 clean boundaries, 27.62 dB vocal SNR, and 0.0s masking
- [pass] build-first: exact 4-slot hook in SCRIPT.md ("Kalo kamu tata bak plastik di halaman, kemudian kamu isi air dan trio guppy, kamu sudah punya bak guppy. Tapi begitu melahirkan, burayaknya langsung dimakan induknya."), Sentence 1 ends 6.24s (<= 10.0s), Tapi at 6.46s (<= 12.0s), visible fry predation at S01-tapi (8.60s)
- [pass] shortfall-before-fix: 7 distinct problem-improvement rounds (s02-s08), each ~8.8-11.2s at 1x, 1 cause and 1 tested fix per round, 7 distinct triggers, Tapi used only once in s01 with varied natural transitions
- [pass] same-system: backyard landmarks (banana tree, fence, hills, neighbor house) and all 7 upgrades persist coherently through s09-s11 with consistent 1 raffia clump from S02-end.png to S11-late.png
- [pass] final-job: s09 (S09-rain -> S09-sun.png) tests the completed 3-tub system against passing rain draining through screened overflows under mosquito-mesh lids before breaking into dappled morning sun
- [pass] income-scene: s10 (S10-bags.png, S10-tag.png) follows s09 and precedes s11, showing 20 pairs packed beside the 3-tub rack landmark with world-space hanging tag "20 pasang x Rp10.000 / ≈ Rp200.000 / estimasi pengepul hias Des 2026" held 3.456s at 1x with zero profit promise
- [pass] event-map: 17 events (inside 15-19 target); every finished component present in s09 and s11 is visibly installed on screen in prior scenes
- [pass] closing-lines: s11 ends with congratulation naming the built guppy rack followed by "Habis ini, apa lagi yang mau kamu bikin di halaman?" with zero channel intro or follow CTA
- [pass] closing-signature: S11-late.png (105.90s) locks yellow (#FFD44D) across all three consecutive words "bikin di halaman?" directly above @bikindihalaman.id; exports/thumbnail.png is delivered separately as a clean T1 Before/After diagonal split with unobstructed 2-line Bricolage headline and tilted yellow badge inside 1:1 crop and no in-video end card
- [pass] diorama-cutaway: lineless 2.5D cut-paper 4-value planes, soft cast/contact shadows, dappled light, specular sweeps, 3-layer split cutaway tubs, textured mosquito-mesh lids, and sculpted 2-bone IK foreground hands gripping props (S02-mid.png, S06-pour.png, S10-bags.png)
- [pass] reframing: caption-safe Camera2D logarithmic push-ins, lateral pans, spring settles, zero 3-push chains, zero static holds past 3s, and S05-spng.png clears y=1380 captions by ~155px (>= 60px floor)
- [pass] living-world: 5-plane 2.5D diorama parallax, drifting clouds, birds, butterfly/fireflies, swaying banana foliage, OKLCH day/heat/storm/dusk shifts, rain clipped above turf with splashes, and calm deep clay behind captions
- [pass] event-sfx: 50/50 board-library organic SFX cues aligned at offset_s ~0.000 across all build/weather/water/camera/tag beats with subordinate diegetic beds (0.055-0.095) and zero BGM
- [pass] vessel-scale: S02-end.png and S05-spng.png macro cutaways span ~74-78% frame width (inside 65-85% band) with right PVC overflow completely inside frame, and wide/medium vessels span >= 45% width

- P0 · t=104.0-107.8s · s11 · Closing caption split "bikin di halaman?" into orphan "halaman?" → unified final closing caption group keeping all 3 consecutive words yellow above @bikindihalaman.id · fixed
- P0 · t=37.4-48.7s · s05 · Macro cutaway overscaled to ~93.7% width clipping right overflow and leaving ~30px caption clearance → rescaled to ~74% width with ~155px clearance and unclipped overflow · fixed
- P0 · t=84.4-95.8s · s10 · Standing miniature keeper shorter than fish bags on bench → removed miniature keeper and restaged as foreground medium harvest table with proportional 2-bone IK hand tying Bag 2 and side cantilever post · fixed
- P1 · t=37.4-48.7s · s05 · Sponge airline terminated mid-water → routed continuous airline up and over left tub rim to external mini aerator pump · fixed
- P1 · t=10.2-19.5s, 48.7-58.2s · s02, s06 · Crude stick/L-bracket foreground arms → upgraded drawMacroArm to sculpted 2-bone IK cut-paper forearm, cuff, wrist, thumb, and gripping fingers · fixed
- P1 · t=10.2-84.4s · s02-s09 · Floating yellow checkmark UI stickers inside water → removed all floating checkmark circles so diegetic visual changes prove every fix · fixed
- P1 · t=87.7-90.2s · s10 · Initial price tag drop showed empty whitespace before unit price/total → switched to display:none downward-growing progressive reveal · fixed
- P1 · t=58.2-84.4s · s07, s09 · Small predators in s07 and repeated wide framing + soil-overlapping rain in s09 → pushed s07 ~22% closer with larger dragonfly/gecko, transformed s09 into 1.33x lateral tracking sweep, and clipped rain above turf seam with roof/grass splashes · fixed
- P1 · t=thumbnail · exports/thumbnail.png · Diagonal split line passed between BAK and KOSONG → started diagonal seam cleanly below the 2-line headline · fixed
- P1 · t=19.5-106.5s · s03-s11 · Two raffia clumps in s02 vs one in s03-s11 → unified to 1 lush combed raffia clump consistently across s02-s11 · fixed
- P1 · t=95.8-106.5s · s11 · Keeper shoes on far left overlap the open rim of the blue aging bucket in S11-late.png → lower keeper ground anchor behind/left of bucket in any future revision · open
- P1 · t=54.0-56.5s · s06 · Sculpted 2-bone IK upper arm shoulder in S06-pour.png ends just inside left frame edge → push shoulder anchor ~80px off-screen left in any future revision · open
- P1 · t=12.5-15.0s · s02 · Far-right foreground grass blade overlaps upper arm edge in S02-mid.png → draw macro arm after foreground grass plane in any future revision · open
