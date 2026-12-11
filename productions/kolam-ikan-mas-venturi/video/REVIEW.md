# Film Review & Delivery Note — `kolam-ikan-mas-venturi`

- **Production:** `productions/kolam-ikan-mas-venturi`
- **Board:** `budidaya-di-halaman` Revision 14 (`editorial v12 / visual v7`, approved)
- **Format:** `1080×1920` (9:16 portrait), `106.17 s` 1× master (`2548` frames @ 24 fps) → `84.93 s` delivered at `1.25×` (30 fps)
- **Audio:** Single-take Indonesian narration in Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`), zero BGM, 47 frame-locked organic board SFX cues (`10/10` quiet boundaries `<= -45 dBFS`, `47/47` cues matched, `32.04 dB` median vocal-band SNR, `0.0 s` severe masking)
- **Independent Review Passes:**
  - **Pass 1 (`REVISE`):** Fresh-context `research` subagent caught 7 P0 blockers (`sfx-s10-tot` 1.85 s early bigram bug, `#s10-tag` 4.07 s hollow reveal chasm, stale `exports/thumbnail.png`, Venturi-vs-overflow/lid plumbing overlap, `s07` omitted `barrelX` & early dolomite pour, `s02` clipped keeper + carp-behind-Venturi overlap, `#s11-handle` 1.40 s sub-floor hold) and 6 P1 polish notes plus concrete `s02` `wow_upgrade`.
  - **Pass 2 (`PASS`):** Fresh-context `research` subagent re-audited the rebuilt proof (`bf20fce1f4f94850d9c7045267a71f3fd55ad40a6dc1e6f0df5b462892246741`), all 18 full-res decoded Pass 2 frames (`video/verification/frames-p2/f01..f15`), `video/verification/review-sheet-p2.png`, refreshed `exports/thumbnail.png`, and `video/verification/proof-mix-p2.mp3`: **0 open P0**, **19/19 judged rules `[pass]`**, and **all 7 agency jury dimensions `8.0–9.0/10`** (above `7.5/10` floor).

## Gate record

composition_sha256: bf20fce1f4f94850d9c7045267a71f3fd55ad40a6dc1e6f0df5b462892246741
independent_review: subagent
listening: agent
weakest_shot: s07, dolomite dipper pour stream and surface splash oval are drawn before drawTimberCarpPond so the top timber rail clips the bottom tip of the milky stream in f09_s07_dolomit.png instead of breaking visibly on the water surface inside the cutaway
wow_upgrade: s02, rebuilt Venturi hero cutaway in f04a_s02_valve.png and f04b_s02_jet.png — full 2-bone IK keeper inside right edge, 3-layer X-Ray Venturi throat cutaway with glowing cyan streamline, descending golden air-suction column, twin yellow intake chevrons, red ball-valve rotation, and dense volumetric micro-bubble plume with all 5 carp clamped clear of hardware

- rubric.style_fidelity: 8.6/10 — Disciplined Visual v7 / Editorial v12 execution: lineless 2.5D cut-paper diorama, persistent 5-plane landmarks, consistent barrelX=94 and clean 2-elevation plumbing from f05 to f15, faithful Thumbnail D exports/thumbnail.png, and strict zero-BGM organic soundscape
- rubric.concept_wow: 8.4/10 — Affiliate-neutral engineering arc centered on the red-valve PVC Venturi injector elevated by s02 X-Ray throat cutaway (f04a/f04b) plus authentic 7-round practitioner fixes including BSF maggot + fermented Azolla feed-cost savings (f07), 70 cm rain overflow (f08), dolomite pH buffering (f09), and hinged waring lid (f10a/f10b)
- rubric.motion_craft: 8.0/10 — Tactile spring settles, varied shot scales across all 11 scenes (zero 3-push streaks), tight word-locked beats (tebar benih splash f02, dolomite pour f09, cat tap + hinge lift f10a/f10b, serok scoop + scale dip f12a-f12b), and smooth twilight 5-plane pull-out (f15)
- rubric.design_typography: 8.7/10 — Crisp phone-size hierarchy: 78 px Bricolage Grotesque 800 cover (f01), 46 px DM Sans 800 progressive captions with >=80-130 px clearance, consecutive yellow bikin di halaman? + @bikindihalaman.id visible 3.31 s at 1x (f15), and clean centered progressive #s10-tag (f12b/f12c/f13) with grommet-aligned cord
- rubric.finish_texture: 8.1/10 — Clean 4-value directional planes, cast/contact shadows, dappled paranet light (f06/f07/f10a), water specular shafts (f03/f15), dense rain clipped strictly above soil/captions (f08/f11), and uncluttered dusk harvest silhouette (f15)
- rubric.sound_sync: 8.6/10 — Native listening on proof-mix-p2.mp3 confirms crisp Fish Audio Liam narration (32.04 dB median vocal-band SNR, 0.0 s severe masking), zero BGM, 10/10 quiet cuts (-200 dBFS), continuous s06 storm bed (sfx-s06-rain1+2), and 47/47 frame-locked SFX cues including sfx-s10-tot hitting dead-on 94.131 s
- rubric.technical: 9.0/10 — 1080x1920@30fps, 106.17 s 1x (84.93 s delivered at 1.25x), dom_lint 0 G5 fails / 0 warnings / 0 readcheck fails across 11/11 scenes, hyperframes check 0 craft errors / 0 craft warnings, 30/30 contrast passed, audio_boundaries 10/10 passed, sound_design 47/47 matched

- [pass] hook-frame: f01_s01_hook00.png (0.05s) opens directly on bare stacked timber slats, folded blue tarp, and active keeper assembly (0.25s) under readable 78 px Bricolage Grotesque 800 cover "Rangka kayu / panen 15 kg"
- [pass] pictures-alone: review-sheet-p2.png (f01-f15) tells the complete build-to-harvest arc silently in order from bare timber through stocking, gasping, Venturi X-Ray oxygenation, biofilter, paranet, BSF/Azolla feed, storm overflow, dolomite pour, cat-proof hinged lid, rain proof, harvest weighing, and dusk payoff
- [pass] event-density: Every scene (s01-s11, f01-f15) delivers new physical construction steps, failures, fixes, and operating tests beyond captions
- [pass] motion-variety: Neighbouring scenes alternate framing scale and camera motion across all 11 scenes with max same-shot run 1 (<=2) and zero 3-push-in streaks
- [pass] subject-scale: Active pond, cutaway mechanisms, and harvest weighing rig fill ~65-95% of usable width at phone size across f01-f15
- [pass] ear-test: Direct listening to proof-mix-p2.mp3 (0:00-1:46) confirms single "kamu" POV where every actor, upgrade, dimension, and harvest caveat resolves cleanly without pictures
- [pass] build-first: SCRIPT.md L43 and proof-mix-p2.mp3 (0.19s-10.19s) deliver the exact 4-slot premature-build-turn hook starting on bare materials (f01), pond in use (f02), and morning gasping turn at 7.02 s (<=12 s, f03)
- [pass] shortfall-before-fix: Runs 7 distinct single-cause rounds (s02-s08, 9.03-10.77 s each at 1x) including mandatory aquaculture feed-cost savings (s05 BSF maggot + fermented Azolla), concrete specs/access, and varied non-repetitive transitions
- [pass] same-system: Same backyard landmarks and cumulative pond upgrades persist coherently from f02 through f15 with consistent barrelX=94 and clean 2-elevation plumbing
- [pass] final-job: s09 (79.73s-87.90s, f11_s09_grow.png) precedes s10 and proves the completed pond handling sun and passing tropical rain via Venturi, biofilter, paranet, 70 cm overflow, and latched lid
- [pass] income-scene: s10 (87.90s-98.53s, f12a-f13) weighs 15 kg harvested carp beside the intact completed pond with world-anchored sky tag reading "15 kg × Rp23.000 ≈ Rp345.000 / estimasi harga pengepul / Des 2026" and spoken gross caveat without profit/guarantee claims
- [pass] event-map: 17 visible construction, failure, improvement, stability, and harvest events carry the runtime and every finished component in f15 is shown being installed
- [pass] closing-lines: SCRIPT.md L191 and proof-mix-p2.mp3 (98.86s-105.40s) end with congratulation naming the built result plus next-build question containing consecutive "bikin di halaman", with zero intro and zero follow CTA
- [pass] closing-signature: f15_s11_end.png (105.62s) holds consecutive yellow "bikin di halaman?" with @bikindihalaman.id visible 3.31 s at 1x (2.65 s delivered) and no end card; standalone exports/thumbnail.png delivers compliant sunlit Thumbnail D
- [pass] diorama-cutaway: Lineless 2.5D cut-paper craft across f01-f15 and exports/thumbnail.png with 4-value planes, layered shadows, dappled/specular lighting, 3-layer split pond/barrel/Venturi cutaways, and 2-bone IK keeper actions
- [pass] reframing: Caption-safe Camera2D maintains >=80-130 px clearance above y=1392 captions across all 18 frames (including storm drain puddles in f08/f11), mixes shot scales/moves, and avoids >3 s dead freezes
- [pass] living-world: 5-plane parallax, drifting clouds, swaying banana/grass, birds/butterfly/fireflies, water glints, and OKLCH weather shifts keep the yard alive while deep clay behind captions stays calm
- [pass] event-sfx: Verified on proof-mix-p2.mp3 and sound-design-export-v2.json — 47/47 organic SFX cues matched at 0.0 s offset, 10/10 quiet boundaries (-200 dBFS), zero BGM, 32.04 dB median vocal-band SNR
- [pass] vessel-scale: Decisive vessels/interactions exceed >=40% frame width (~65-84% wide, ~74-95% macro cutaways, ~74% harvest interaction in s10) while keeping persistent landmarks on every reframe

### Findings Log (Pass 1 Fixed + Pass 2 Non-Blocking Notes)
- P0 · t=92.28s · s10 sfx-s10-tot · first-match "tiga" fired tag-pop 1.85 s early on "dua puluh tiga ribu" → matched exact bigram ["tiga", "ratus"] locking sfx-s10-tot to 94.131 s (TOTAL_IN) · fixed
- P0 · t=91.62s · s10 #s10-tag reveal · hidden spans stranded "15 kg" left above a 70 px white void with premature "estimasi" → progressive display reveal centers "15 kg" (f12b), "15 kg × Rp23.000" (f12c), and full card + grommet cord (f13) · fixed
- P0 · t=0.00s · exports/thumbnail.png · stale pre-fix mid-water plumbing and lid cluttering yellow arrow → refreshed from Pass 2 carp-world.js with closed lid, X-Ray Venturi throat, and clean spotlight ring clear of overflow elbow · fixed
- P0 · t=55.58s · s06-s11 Venturi/overflow/lid clearance · cleanReturn crossed kasa mesh and intake riser touched closed lid → moved Venturi left/lower with compact riser cleanly below lid and return drop 14 world px left of kasa mesh · fixed
- P0 · t=66.30s · s07 barrelX and dolomite timing · omitted barrelX detached return pipe and dipper ended before "tebar" → locked barrelX=94 and shifted pourP to 5.45-8.35 s so dipper & stream peak directly on "dolomit" (f09) · fixed
- P0 · t=16.73s · s02 keeper clip and carp overlap · keeper amputated at right edge and carp impaled Venturi body → framed full keeper inside right edge, added X-Ray Venturi cutaway (wow_upgrade), and clamped all carp clear of hardware · fixed
- P0 · t=104.50s · s11 #s11-handle duration · handle faded in only 1.40 s before end → moved HANDLE_IN to 4.326 s ("Habis ini") holding @bikindihalaman.id 3.31 s at 1x (0 craft warnings) · fixed
- P1 · t=4.20s · s01 water/stocking lag · pond filling lagged 2.0 s behind "tebar benih" → synced pWater/pStock and sfx-s01-pour/stock cleanly to 3.05-4.75 s (f02) · fixed
- P1 · t=91.62s · s10 scale width and barrel clipping · left barrel clipped off-edge and scale rig was small → zoomed to 1.00-1.02 with full barrel inside margin, enlarged hanging scale/basket, and animated bamboo serok scoop (f12a-f13) · fixed
- P1 · t=55.58s · s06 rain density, SFX, and clearance · sparse rain streaks, early rain SFX cutoff, and low drain puddle → layered 54 diagonal streaks + bounce ripples, chained sfx-s06-rain1+2, raised focusBottomY=648, and lifted keeper arm · fixed
- P1 · t=76.06s · s08 hinge demo and cat height · hinge closed before "dibuka" and cat pawed air → perched cat on timber corner rim (y=441, f10a) and synced hinge lift + keeper grip directly to "gampang dibuka" (f10b) · fixed
- P1 · t=101.97s · s11 basket clutter · green bucket poked behind woven carp basket → removed bucket prop and rested keeper hand cleanly on basket rim (f15) · fixed
- P1 · t=26.49s · s03/s04/s05 keeper and sack framing · early barrel entry, off-post hand, clipped left sacks → synced s03 barrel to 4.65 s, planted s04 hand on bamboo post, framed sacks inside left edge, and arced feed from keeper hand · fixed
- P1 · t=66.10s · s07 dolomite pour (f09_s07_dolomit.png) · white dipper stream and splash oval drawn before drawTimberCarpPond slightly clip at top wooden rail → draw pour stream above pond rim or inside drawActive in future revision · open
- P1 · t=89.35s · s10 scoop arc (f12a_s10_scoop.png) · mid-arc tossed golden carp briefly crosses keeper cap top during 0.35 s throw → raise arc peak slightly in future revision · open
- P1 · t=16.83s · s02 keeper reach (f04a_s02_valve.png) · above-ground keeper gestures down-left toward subterranean cutaway red valve and tag-click confirms 5 rounds → non-blocking cutaway convention; acceptable for delivery · open
