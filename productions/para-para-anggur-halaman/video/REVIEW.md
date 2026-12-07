# Production Review — `para-para-anggur-halaman`

- **Production:** `productions/para-para-anggur-halaman`
- **Board:** `budidaya-di-halaman` (Revision 12, `editorial v10 / visual v6`)
- **Proof evaluated:** `video/verification/proof.mp4` (`1080×1920 @ 30 fps`, `105.167 s` at 1× → `84.133 s` delivered at `1.25×`)
- **Thumbnail evaluated:** `exports/thumbnail.png` (`1080×1920`, T1 Before/After diagonal split)
- **Review route:** Author verification + Independent Film Jury fresh-context subagent (`Pass 1: HOLD FOR REVISION` → full revision of all 7 P0s, visual P1s, and `wow_upgrade` → `Pass 2: PASS FOR DELIVERY`)

## Pass Summary

1. **Pass 1 (Author + Independent Film Jury — `HOLD FOR REVISION`):**
   - Independent Film Jury audited `SCRIPT.md`, `video/STORYBOARD.md`, 24 decoded proof frames (`f01`–`f24`), `exports/thumbnail.png`, and `proof-audio.mp3` natively.
   - Identified 7 blocking `P0` defects (`focusBottomY: 626` downward camera clamping across canopy/harvest shots & sub-floor macro vessel scale in `s02`/`s06`/`s10`; lingering mildew + phantom pit drainage beneath closed UV roof in `s04`/`s09`; missing heavy bucket pour + black-outlined lens/UI checkmark + brick-rim watering in `s08`; tag/scale overlap over hanging clusters in `s10`; disconnected lower macro berries + yellow target rings + unshaded arm in `s06`; duplicate stacked clusters + badge/UV-arch collision + dirt-aimed arrow in `exports/thumbnail.png`; unbuilt `scaleBeamRight` timber stub + instant boolean build swaps) and visual `P1`s (`s01` staggered posts, `s03`/`s05`/`s07` premature tools & IK reach, `s07` fruit-fly silhouette, `s01`/`s02` lineless raw clay recess).
2. **Revision & Re-Verification (`Pass 1 → Pass 2`):**
   - Decoupled per-scene `focusBottomY` (`442–626`) and introduced above-ground 3-course brick planter mode (`showSubterranean: false` in `s03`/`s05`/`s07`/`s10`) to restore genuine multi-scale cinematography while keeping terracotta clay calm behind captions.
   - Punched `s02` cutaway to `~67%` width (`1.98–1.86×`, `>=96 px` above captions) and enlarged `s06` macro grape cluster to `~70–74%` width with full continuous rachis/lateral branches/pedicels, zero UI target rings, and a 4-value lineless shaded articulated hand/snips tracking each cut.
   - Added sturdy wooden A-frame step-ladder (`drawStepLadder`) so 2-bone IK hands physically reach overhead wire, pruning shears, and mesh bags; deferred tool draws to fix beats.
   - Cleared `s04` mildew as UV roof seals (`tRoof+0.55..tDry-0.10`) and stopped pit drainage under closed UV roof (`s04`, `s09`).
   - Overhauled `s08` with a tipped blue-grey garden bucket dumping a visible surge onto cracked dry soil, organic radial wet soak + capillary pulse, lineless cut-paper circular berry vignette with 4-point sunlight gleam (no black border or UI checkmark), and dead-center mulch watering.
   - Removed unbuilt `scaleBeamRight` overhang across `s08`–`s11`; reframed `s10` (`1.46–1.50×`) into an unobstructed side-by-side weighing bay (`NAIL_X=262`, `396 px` tag beside `SCALE_X=374` spring scale + 5 kg basket + keeper) with harvested right-bay clusters leaving left landmark cluster `[0]`.
   - Rebuilt `exports/thumbnail.png` with 3 clean non-overlapping hero purple clusters fully right of the diagonal seam, arched UV roof cleanly below `"PANEN ANGGUR!"`, and curved yellow arrow aimed straight at the sunlit grapes.
3. **Pass 2 Independent Film Jury Re-Audit (`PASS FOR DELIVERY`):**
   - Confirmed all 7 Pass 1 `P0`s, all visual `P1`s, and the full `wow_upgrade` fixed in rendered Pass 2 frames (`f01`–`f24`) and `exports/thumbnail.png`.
   - All 7 rubric dimensions scored **`8.1–8.6 / 10`** (above `7.5/10` floor), all 19 judged rules **passed**, and **zero `P0` findings** remain.

## Automated Gate Evidence (Pass 2 `proof.mp4`)

- `hyperframes check video --json`: `ok: true`, `0` errors, `0` warnings, `0` info across `lint` (13 files), `runtime`, `layout` (`0` issues), `contrast` (`21/21`), `craft` (`579` samples), and `audio`.
- `dom_lint.py --production productions/para-para-anggur-halaman`: `passed` (`11` scenes, `g5_fails: 0`, `readcheck_fails: 0`).
- `audio_boundaries.py --export video/verification/proof.mp4`: `passed` (`10/10` interior scene boundaries at `-200.0 dBFS`, `>=190 ms` quiet margins).
- `sound_design.py --export video/verification/proof.mp4`: `passed` (`47/47` organic SFX cues matched, `bgm: none`, `vocal_masking.passed: true`, `31.63 dB` median vocal-band SNR, `0.025 s` max severe masking).
- `loudnorm` measurement on `proof.mp4`: `input_i: -13.81 LUFS`, `input_tp: -1.76 dBTP`, `input_lra: 4.10 LU` (within `-15.0..-13.0 LUFS` and `<= -0.5 dBTP`).
- Native audio listening: Performed by both author and independent Film Jury subagent on `video/verification/proof-audio.mp3` (clean Fish Audio Liam Indonesian narration, zero leaked delivery tags, zero BGM, balanced foley cues, clean seams).

## Gate record

composition_sha256: 37c039dbd98e34058e5c2668bc02cf991263611d66d7b0de0e24fbc54b389a19
independent_review: subagent
listening: agent
weakest_shot: s07 (t=58.33-68.33s, f16-f17), all five translucent mesh bags rise simultaneously while the keeper holds a bag at cluster #4 and the fly swoop uses a generic cam-whoosh
wow_upgrade: s02+s05+s06+s07+s08+s10, decoupled per-scene focusBottomY multi-scale camera reframing with 67-74% macro vessel scale in s02/s06, unobstructed side-by-side weighing bay in s10, and bucket-pour plus lineless berry vignette overhaul in s08 (executed and verified in Pass 2; optional next polish: stagger s07 mesh-bag slips ~180 ms per cluster)

- rubric.style_fidelity: 8.4/10 — consistent lineless 4-value cut-paper craft across f01-f24, shaded articulated macro hand (f14), lineless circular berry vignette with 4-point gleam (f18-f19), slender amber fruit flies (f16), calm deep clay behind captions, and clean T1 Before/After thumbnail
- rubric.concept_wow: 8.5/10 — botanically grounded 7-round Indonesian backyard grape pergola progression with crisp cause-and-effect in every round (f01-f23) and conservative 5 kg x Rp80.000 ~= Rp400.000 payoff
- rubric.motion_craft: 8.2/10 — decoupled focusBottomY restores bold multi-scale cinematography across all 11 scenes (1.00x wide -> 1.98x pit macro -> 1.40x canopy pull -> 1.18x storm push -> 1.64x prune track -> 72% cluster macro -> 1.62x bag close-up -> 1.38x split -> 1.02x wide -> 1.50x weighing bay -> 0.96x dusk pull-out) with staggered post assembly, progressive shard/husk fills, and ladder IK contact
- rubric.design_typography: 8.5/10 — zero collisions across all 24 frames and exports/thumbnail.png; s10 396px paper tag sits cleanly beside hanging spring scale over open sky (f22-f23); thumbnail separates headline above intact UV roof and 3 unclipped clusters; DM Sans 800 progressive captions stay sharp
- rubric.finish_texture: 8.3/10 — spotless leaves and zero phantom drainage under closed UV roof (f10, f20, f21), connected macro rachis/pedicels (f13-f15), organic wet soak/capillary pulse (f18), center-aimed watering streams (f06, f19), warm dusk fireflies/window glow (f24), and zero stray props
- rubric.sound_sync: 8.1/10 — native listen confirms warm Fish Audio Liam Indonesian narration, zero leaked tags, zero BGM, -200 dBFS cuts, and 47/47 aligned organic foley cues at 31.63 dB median vocal SNR (-13.81 LUFS)
- rubric.technical: 8.6/10 — zero findings across hyperframes check, dom_lint (0 G5/readcheck fails), audio_boundaries (10/10), sound_design (47/47), and loudnorm, with deterministic progressive build rigs and pixel-locked v6WorldToScreen tag tracking

- [pass] hook-frame: f01.png (t=0.4s, s01.html) opens on bare yard corner, staggered timber post rising beside stacked raw logs and polybag sapling, and bold 78px Bricolage Grotesque 800 cover "ANGGUR IMPOR / PANEN 5 KG!"
- [pass] pictures-alone: f01-f24 across proof-sheet-1.jpg and proof-sheet-2.jpg tell all 7 problem-fix rounds in clear visual order without captions, including spotless UV-sheltered leaves (f10) and bucket-flood-to-mulch stabilization (f18-f19)
- [pass] event-density: every scene s01-s11 (f01-f24) introduces a distinct construction addition, botanical state shift, pest/weather test, or harvest weigh-in beyond captions
- [pass] motion-variety: neighbouring scenes alternate clearly in scale and camera move across s01-s11 (wide push -> pit macro -> canopy pull -> storm push -> canopy prune track -> cluster macro -> close canopy pull -> root+berry split -> wide storm track -> tight weighing bay -> dusk pull-out)
- [pass] subject-scale: active subjects fill the phone stage cleanly in every shot (s02 brick bed f04-f06, s05 shears/blooms f11-f12, s06 macro cluster/hand f13-f15, s07 clusters/flies/bags f16-f17, s08 bucket/mulch/vignette f18-f19, s10 weighing bay f22-f23)
- [pass] ear-test: native listen of proof-audio.mp3 (0.0-105.17s) resolves every actor, tool, pronoun, and cause-effect beat cleanly in natural Indonesian without visuals
- [pass] build-first: s01 (0.18-10.09s) opens with exact build-first hook ("Kalo kamu rakit empat tiang para-para, terus kamu tanam bibit anggur di tanah, kamu sudah punya kebun anggur. Tapi tiga hari hujan, daunnya malah layu nyaris mati.") starting on bare logs/polybag (f01), standing in use (f02), and turning on storm rain at t=6.87s (f03)
- [pass] shortfall-before-fix: s02-s08 run 7 distinct single-cause problem-fix rounds (9.23-10.43s each at 1x) visibly tested on screen (f04-f19) with varied transitions and zero repeated "Tapi"
- [pass] same-system: same backyard site (house, banana tree, fence, clay) preserves cumulative upgrades across s01-s11 (f01-f24), alternating seamlessly between full subterranean cutaway (s01/s02/s04/s08/s09/s11) and raised 3-course brick bed (s03/s05/s07/s10)
- [pass] final-job: s09 (77.63-85.47s, f20-f21) proves stability before monetization as a tropical rain shower runs off the arched UV roof with dry leaves and zero pit drips, then clears into sun as keeper unbags a ripe purple cluster
- [pass] income-scene: s10 (85.47-95.07s, f22-f23) weighs the first 5 kg harvest basket beside the completed pergola landmark with a world-anchored 396px paper tag reading "5 kg x Rp80.000 / ~= Rp400.000 / estimasi petik kebun / Des 2025" held 3.16s at 1x with zero profit or payback claim
- [pass] event-map: 18 narrative events carry the runtime, unbuilt right beam stub is removed across s08-s11 (f18-f24), and components arrive progressively (staggered s01 posts, s02 shard drop & rising burnt husk in f05, s03 wire/training, s04 arch ribs & UV sheet, s05 pruning & blooms, s06 thinning, s07 mesh bags, s08 mulch)
- [pass] closing-lines: zero channel intro and zero follow/subscribe ask; s11 (96.36-104.47s) closes with congratulation naming the built pergola plus UV roof followed by "Habis ini, apa lagi yang mau kamu bikin di halaman?"
- [pass] closing-signature: f24.png (@104.0s) holds consecutive "bikin di halaman?" in #FFD44D yellow with @bikindihalaman.id fading in beneath and no in-video end card; exports/thumbnail.png delivers a clean T1 Before/After split inside 1:1 crop with 3 unclipped purple clusters, intact UV roof below "POJOK KOSONG / PANEN ANGGUR!", AWAL/HASIL pills, and curved yellow arrow aimed at the grapes
- [pass] diorama-cutaway: consistent lineless 2.5D cut-paper 4-value craft, cast/contact shadows, dappled light, specular sweeps, 3-layer split brick cutaway (f04-f06), lineless circular berry vignette (f18-f19), shaded articulated macro hand (f14), and ladder-grounded 2-bone IK contact (f08, f10, f11, f17)
- [pass] reframing: caption-safe Camera2D rigs keep >=60 px clearance above y=1380 captions across all 24 frames with scene-specific focusBottomY (442-626), zero 3-push-in streaks, and zero static holds past 3s
- [pass] living-world: 5-plane parallax (0.18x-1.14x), drifting clouds, birds, butterflies, dusk fireflies, lit house window (f24), swaying fronds/grass, UV glints, and OKLCH storm/sun/dusk lighting keep the yard alive over calm deep clay behind captions
- [pass] event-sfx: 47/47 organic board-library foley cues and low-gain diegetic yard/rain beds align cleanly in proof-audio.mp3 with zero BGM and 31.63 dB median vocal SNR
- [pass] vessel-scale: macro cutaways fill 66-74% of frame width (s02 brick bed ~67% in f04-f06, s06 macro cluster ~70-74% in f13-f15), canopy close-ups fill the stage with landmarks (f11, f16-f17), and s10 weighing bay (scale+basket+keeper ~46%, ~76% with beam-anchored tag in f22-f23) exceeds the 40% floor

- P0 · t=10.4-95.1s · s02/s05/s06/s07/s10 Camera2D focusBottomY clamping & vessel scale · focusBottomY=626 pulled canopy/harvest shots onto the underground pit and shrank macro/weighing scale -> decoupled focusBottomY per scene, punched s02 to ~67% and s06 to ~72%, added above-ground brick mode for canopy/harvest close-ups · fixed
- P0 · t=37.9s · s04/s09 mildew fade & phantom pit drainage · white mildew remained at s04 7.6s and pit drainage ran beneath closed UV roof -> cleared mildew as UV roof seals (tRoof+0.55..tDry-0.10) and zeroed pit drainage once UV roof shelters bed · fixed
- P0 · t=70.5-76.6s · s08 bucket surge cause, cartoon lens & brick-rim watering · missing heavy water pour during "disiram deras", #281D18 black-outlined circle + UI checkmark, watering stream hitting brick rim -> added tipped blue-grey bucket pour + radial wet soak, lineless cut-paper circular vignette + 4-point sunlight gleam, and centered watering-can aim over mulch · fixed
- P0 · t=85.5-95.1s · s10 price tag & scale dial overlapping hanging grape clusters · tag and dial sat over hanging clusters -> reframed s10 (1.46-1.50x) into unobstructed side-by-side weighing bay with harvested right-bay clusters in basket and single left landmark cluster · fixed
- P0 · t=50.4-57.4s · s06 macro cluster & hand craft · disconnected lower berries, yellow target rings, unshaded flat rectangle arm -> connected full rachis/lateral branches/pedicels to all berries, removed UI rings, authored 4-value lineless shaded articulated hand/fingers tracking each cut · fixed
- P0 · cover · exports/thumbnail.png · duplicate stacked clusters, badge overlapping UV peak, arrow aimed at dirt pit -> suppressed default 5-cluster set so 3 unclipped hero clusters render cleanly, separated UV arch below headline badge, aimed yellow arrow straight at sunlit grapes · fixed
- P0 · t=13.7-77.6s · s02/s03/s05/s08 progressive arrival & unbuilt overhang · unused scaleBeamRight overhang spawned in s08 and boolean swaps snapped on 1 frame -> removed scaleBeamRight and animated shard pour, rising burnt husk, cane training, and bloom unfurling · fixed
- P1 · t=0.4s · s01 post stagger & raw log overlap · all 4 posts popped together while raw logs lingered -> staggered 4 posts + crossbeams across 0.25-1.63s while stacked logs shrink piece-by-piece · fixed
- P1 · t=21.4-63.5s · s03/s05/s07 premature tools, IK ladder reach & fruit-fly silhouette · tools appeared early, IK hands stopped short of overhead canes/clusters, chunky striped flies -> deferred tools to fix triggers, added wooden A-frame step-ladder for true IK contact, refined slender amber fruit flies · fixed
- P1 · t=63.5s · s07 (f17.png) mesh-bag stagger · all 5 mesh bags rise simultaneously while keeper holds a bag at cluster #4 -> optional future polish: stagger per-cluster bag slip ~180 ms along keeper travel · open
- P1 · t=71.8s · s08 (f18.png) top-right berry vignette margin · unclipped circular vignette sits ~14 px from top edge at peak 1.38x zoom -> optional future polish: lower center ~14 px for extra mobile chrome clearance · open
- P1 · t=93.8-96.4s · s10->s11 audio gap · 2.55 s quiet pause across s10 tag-hold tail and s11 dusk reveal -> optional future polish: tighten s11 pre-speech lead-in to ~0.55 s · open
- P1 · t=60.3s · s07 fruit-fly SFX · generic cam-whoosh stands in for fly swoop -> optional future polish: add dedicated light fly buzz to board SFX library · open
