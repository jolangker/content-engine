# Film Verification & Independent Creative Jury Review — `tiang-panjat-vanili-halaman`

- **Board:** `budidaya-di-halaman` (`editorial v10 / visual v6`)
- **Contract Snapshot:** [CONTRACT.json](../CONTRACT.json) (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Authored Timeline (1×):** `110.750 s` (`2658` frames at `24 fps` master; `88.600 s` delivered at `1.25×` / `30 fps`)
- **Draft Proof Verified:** `video/verification/proof.mp4` (`1080×1920`, `30 fps`, `110.767 s`, `49.1 MB`)
- **Technical Preflights:**
  - `storyboard_lint.py --strict`: `passed` (`11` frames, `max_push_streak: 1`, `0` errors, `0` warnings)
  - `audio_boundaries.py --video --export verification/proof.mp4`: `passed` (`10` quiet boundaries, `0` leaks)
  - `sound_design.py --video --export verification/proof.mp4`: `passed` (`48` organic cues at `0.000 s` offset, `median_vocal_band_snr_db = 32.04 dB`, `bgm: none`)
  - `dom_lint.py --production productions/tiang-panjat-vanili-halaman`: `passed` (`11` scenes, `0` G5 fails, `0` readcheck fails)
  - `npx hyperframes check --json`: `ok: true` (`0` errors across lint, runtime, layout, contrast `28/28`, craft `584` samples, audio)
  - `npx hyperframes preview --status --json`: `not-running`
- **Review Rounds:**
  - **Round 1 (Independent Fresh-Context Jury `f4da45cc`):** `HOLD FOR REVISION` (mean `6.0/10`, 7 P0 blockers + 6 P1 notes, `weakest_shot: s06`, concrete `wow_upgrade` proposed for `s06`). Every P0 blocker, P1 polish, and the `s06` `wow_upgrade` were resolved in full.
  - **Round 2 (Independent Fresh-Context Jury `4f825f6b`):** `PASS FOR DELIVERY` (`19/19` judged rules pass, mean **`8.5/10`**, minimum dimension **`8.1/10`** clearing the `7.5/10` contract floor, `0` open P0 blockers).

## Gate record

composition_sha256: 914ea3f9282bc468289777195c89fb9346eb581ad20ad2a6ec98cd4d824bbef9
independent_review: subagent
listening: agent
weakest_shot: s02, floating cropped column hovers over un-blurred 1x yard fence and house with tight right-edge IK elbow bend
wow_upgrade: s06, rebuilt floating teal medallion into an 80%-width 3-layer lineless cut-paper botanical Vanilla planifolia orchid cutaway with articulated 2-bone IK hand and golden bamboo splinter lifting the translucent rostellum membrane, pressing waxy golden pollinia onto the dewy stigma, and morphing the attached green ovary seamlessly into glossy hanging vanilla pods

- rubric.style_fidelity: 8.4/10 — faithful lineless 2.5D cut-paper backyard diorama across all 11 scenes with consistent 5-plane landmarks, accurate OKLCH weather shifts, world-anchored price tag, and T1 diagonal-split thumbnail
- rubric.concept_wow: 8.6/10 — sharp grounded backyard agronomy across 7 distinct Vanilla planifolia upgrades crowned by the standout 80%-width rostellum hand-pollination macro cutaway in s06
- rubric.motion_craft: 8.2/10 — disciplined shot-scale and camera-move variety across all 11 cuts, 0.4s hook impact, sweeping 1.46x to 0.94x 5-plane parallax pull-out in s11, lively dial-scale swing, and expressive snail recoil in s07
- rubric.design_typography: 8.7/10 — clutter-free restraint without floating sky pills in s02-s09, punchy 86px s01 cover and T1 thumbnail display typography, centered 2-line captions >80px clear in deep clay, and crisp fixed-height s10 price tag
- rubric.finish_texture: 8.1/10 — tactile material contrast across fibrous coconut coir, galvanized diamond wire mesh, nodal bamboo, dappled paranet shafts, terracotta brick mortar, root/drainage cutaway, ash-eggshell ring, and curved yellow-tipped pods
- rubric.sound_sync: 8.8/10 — natural single-take Fish Audio Liam Indonesian narration, zero BGM, and 48 organic frame-aligned SFX including dry bamboo ticks (s06), bird-free nocturnal crickets (s07), terracotta bricks (s04), steel shears (s05/s08), and warm continuous dusk air (s10-s11)
- rubric.technical: 8.7/10 — clean 1080x1920 30fps render within bounds (110.75s 1x / 88.6s 1.25x), zero caption/audio defects, tight cumulative continuity across 7 upgrades, accurate storm sun occlusion, and standalone exports/thumbnail.png

- [pass] hook-frame: storyboard hook-0s/0.5s/1s and proof-key-beats s01-0.4s-hook open on bare yard corner under bold Tiang vanili / di halaman headline with PVC pipe mid-drop at 0.0s impacting soil by 0.4s and Tapi turn at 7.56s
- [pass] pictures-alone: storyboard.png, contact-sheet-1/2.jpg, proof-sheet.jpg, and proof-key-beats.jpg tell the complete 7-upgrade visual build arc cleanly on mute without explanatory sky badges
- [pass] event-density: 110.75s 1x runtime packs 11 tight scenes (8.70-10.72s each) with 18 discrete construction, failure, fix, test, and harvest events and zero dead-air static holds >3.0s
- [pass] motion-variety: consecutive cuts vary shot scale and camera move throughout (wide push -> macro pan -> medium-wide pull -> close cutaway track -> medium pan -> macro push -> close pull -> medium-close pan -> wide track -> medium hold -> 1.46x-to-0.94x wide pull-out)
- [pass] subject-scale: decisive focal interactions span 52-85% frame width across every scene (s01 55%, s02 75-80%, s04 75-80%, s06 80-85%, s07 65-75%, s08 85%, s10 62%, s11 80%-to-56%)
- [pass] ear-test: native listen of proof-audio.mp3 confirms natural single-take Indonesian Fish Audio Liam narration, crisp botanical pronunciation, clean cut breaths, zero clipping, zero BGM, and subordinate organic SFX
- [pass] build-first: s01 completes the exact single-run hook formula with ordinary punctuation on bare yard + bare gray PVC pipe, showing the starter tiang vanili in use before vines visibly slip onto dirt at 7.56s
- [pass] shortfall-before-fix: runs 7 distinct problem-improvement rounds (9.73-10.63s each at 1x) across grip, solar scorch, rain/rot, non-flowering growth, floral rostellum anatomy, nocturnal snails, and overripe splitting with varied transitions and zero repeated Tapi
- [pass] same-system: banana tree, fence, hills, neighbor house, and all 7 cumulative upgrades (coir/mesh, bamboo/paranet, brick humus bed/trench, crown hoop/looped vines, pods, ash-eggshell ring, woven basket) stay visible together through s09-s11
- [pass] final-job: s09 immediately before s10 tests the completed pillar through dappled midday sun and a passing occluded-sun rain shower draining cleanly via the brick perimeter trench while pods and ash guard hold intact
- [pass] income-scene: s10 between s09 and s11 weighs the woven green-pod harvest beside the finished pillar on a 0-5 kg dial pointing to 3 kg with world-anchored tag 3 kg x Rp100.000 ≈ Rp300.000 (estimasi pengepul Nov 2026) and zero profit or payback promise
- [pass] event-map: 18 discrete visual build/failure/fix/test/weighing events drive the runtime (within 15-19 map) and every finished component on the s11 diorama is shown being added
- [pass] closing-lines: s11 closes with congratulation naming tiang panjat vanili sendiri followed by next-build question containing consecutive bikin di halaman; zero channel intro and zero follow CTA
- [pass] closing-signature: proof-key-beats s11-109.5s-closing and proof-s11-pullout confirm bikin di halaman? stays yellow #FFD44D with @bikindihalaman.id fading in beneath captions, no in-video end card, and standalone T1 Before/After exports/thumbnail.png
- [pass] diorama-cutaway: lineless 2.5D cut-paper craft with 4-value directional planes, contact shadows, dappled paranet light, 3-layer split cutaways (s02 column, s04 soil/drainage, s06 orchid rostellum), and 2-bone IK keeper interactions
- [pass] reframing: varied Caption-safe Camera2D push/pan/track/pull choreography with zero 3-push streaks, zero >3s dead freezes, and >80px calm clay clearance above y=1380 captions on every frame
- [pass] living-world: active 5-plane parallax proven in proof-s11-pullout.jpg, continuous clouds/birds/rain/dappled light/lit windows, OKLCH weather shifts, and calm legible clay band behind captions
- [pass] event-sfx: verified on proof-audio.mp3 with 48 frame-locked organic cues (wood-stake, dig-soil, wire-fasten, terracotta-brick, shear-snip, bamboo-tick, pod-crack, pellet-scatter, scale-chain, night-crickets, dusk-air), zero BGM, subordinate to speech
- [pass] vessel-scale: focal vessels span 52-85% width (75-85% in s02/s06 macro cutaways) while preserving recognizable yard landmarks across reframes

- P0 · t=51.0-61.7s · s06 rostellum cutaway · floating dark-stroked teal medallion unrecognizable on mute and clipped pods -> rebuilt as 80%-width 3-layer lineless cut-paper Vanilla planifolia orchid cutaway with 2-bone IK bamboo splinter lifting translucent rostellum and ovary-to-pod morph · fixed
- P0 · t=61.7-71.4s · s07 night close-up & audio · sky pill collided with crescent moon, lacked close-up zoom, snails stacked/oversized, daytime birds played at night -> removed sky pill, moved moon to (468,104), reframed 1.66x-1.82x-1.52x close-up on brick/ash/eggshell barrier with staggered palm-sized snails, replaced bird bed with nocturnal night-crickets.mp3 · fixed
- P0 · t=31.2-41.1s · s04 storm cutaway · unclipped rain crossed underground captions and black-stroked cutaway box -> clipped rain strictly above horizon with drawClippedVaniliRain + splashes, rebuilt lineless 3-layer soil/root cutaway >=110px clear of captions, replaced wood-stake with terracotta-brick.mp3 · fixed
- P0 · t=90.2-100.0s · s10 weighing & tag · eyelet collided with Rp100, card reflowed height, overlapped timber post, blank dial, sterile 3s silence tail -> pre-sized fixed-height tag with centered hole well above text, extended beam overhang 74px clear of post, added 0-5 kg dial markings pointing to 3, staged keeper beside basket, added continuous warm dusk-air.mp3 bed · fixed
- P0 · t=71.4-81.5s · s08 harvest · disembodied orange arm, pill collided with roof beam/sun, small pods, pencil-spike basket, missing wire mesh/crown hoop -> added diamond wire mesh & crown hoop continuity, enlarged curved pods, articulated 2-bone IK arm with steel shears, rewrote drawVanillaBasket with natural horizontal curved pod bundles, cleared sun below high eave · fixed
- P0 · t=10.7-20.6s · s02 macro cutaway · disembodied peach rod, flat brown box, stem dipped across grass line -> rebuilt 74%-width curved cylindrical 3-layer cutaway strictly above turf with 2-bone IK arm & rolled ochre sleeve · fixed
- P0 · t=0.0-110.8s · camera variety & s11 pull-out · locked dead-center framing across 7 scenes, raw yellow oval on s01, flat s11 pull-out -> removed raw yellow oval on s01, varied all 11 camera moves (lateral s04/s09 tracks, vertical crane s05, true close-up s07, sweeping 1.46x-to-0.94x 5-plane parallax pull-out in s11) · fixed
- P1 · t=0.0-110.8s · captions & thumbnail · left-hanging partial line 2, generic dark sky pills s02-s08, diagonal split bleed behind thumbnail title -> switched captions to centered full-group soft-cream reveal with yellow active word, removed redundant sky pills, masked thumbnail diagonal seam below yellow badge and nudged AWAL keeper left · fixed
- P1 · t=10.7-20.6s · s02 macro grounding · cropped cylinder sits above un-blurred 1x yard fence/house with tight right-edge IK elbow bend (non-blocking minor polish noted in Round 2) · open
- P1 · t=61.1s · s06 late pod morph · 5 radiating pods at final second read slightly simpler than the sculpted rostellum cutaway preceding them (non-blocking minor polish noted in Round 2) · open
- P1 · t=93.5-95.5s · s10 mid-reveal tag · 3 kg sits left-aligned briefly inside pre-sized card before x Rp100.000 and ≈ Rp300.000 reveal cleanly at 95.5-98.8s (non-blocking minor polish noted in Round 2) · open
- P1 · t=61.7-71.4s · s07 snail scale · individual palm-sized snails occupy ~7-8% frame width near lower-right ash edge while brick/ash barrier dominates 65-75% (non-blocking minor polish noted in Round 2) · open
