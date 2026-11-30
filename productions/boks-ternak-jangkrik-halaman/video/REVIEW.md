# Review — Bikin Boks Ternak Jangkrik di Halaman (`boks-ternak-jangkrik-halaman`)

- **Board & contract:** `budidaya-di-halaman` Revision 12 (`editorial v10 / visual v6`, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Duration:** `101.958 s` 1× (`2447` frames @ `24 fps` master) → **`81.57 s`** delivered @ `1.25×` / `30 fps` (pitch-kept `atempo=1.25`, loudnorm `-15` to `-13 LUFS`, `<= -0.5 dBTP`).
- **Automated checks:**
  - `npx hyperframes lint`: `0 errors, 0 warnings`.
  - `npx hyperframes check --json`: `ok: true` across all 600 craft frames and 23 overlap passes.
  - `dom_lint.py --production productions/boks-ternak-jangkrik-halaman`: `status: passed`, `scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`.
  - `episode_qa.py --stage storyboard`: `status: passed`, `disclose: []`.
- **Listening evidence (`listening: agent`):**
  - Raw ElevenLabs `eleven_v4` Pribs narration take (`.media/audio/voice/narration-8eee1cc20eecd59b8abf.mp3`, `98.72 s`, `250` words) listened to natively end-to-end before assembly: zero leaked bracket delivery tags, natural Indonesian pronunciation across all cultivation terms (`tripleks`, `lakban bening licin`, `gedebog pisang`, `tritisan lebar`, `pur halus`, `ketok rak telur`, `satu ons`, `tiga ratus ribu`, `bikin di halaman?`), zero clipped edge syllables.
  - Digital silence splice (`2.000 s` inserted at verified `-119.3 dBFS` silence gap at `90.625 s` between Scene 10 `"ribu."` and Scene 11 `"Selamat,"`) verified click-free, giving the completed `≈ Rp300.000` price tag a full `3.27 s` 1× hold while preserving exact word-to-SFX alignment.
  - Delivered 1.25× mix verified natively via `read_file` audio playback after export (crisp intelligibility at 1.25×, event-locked organic foley subordinate to speech, zero BGM, clean scene seams).

## Gate record

composition_sha256: a403994526e5bdb63e9c2ac555bd61e6a664a502d68e593ce2bdb94c63a4e6e6
independent_review: subagent
listening: agent
weakest_shot: s08 opening beat (65.54s-68.50s), where initial wide front-on staging overlapped the keeper's cap with the left banana stem and the opened mesh lid clipped the left roof post (repaired in v4 by folding the open lid neatly inside the roof-post span and shifting the keeper clear at x=256)
wow_upgrade: s10 (82.54s-92.75s), animated real 0.45s IK hoist onto the scale hook synced to sfx-s10-chain with volume-conserving gravity sag bounce (1.0->1.065->0.98) and damped pendulum settle while relaxing the keeper's arm clear of the left gallows post

- rubric.style_fidelity: 8.5/10 — disciplined Visual v6 lineless cut-paper diorama, 4-value planes, accurate #281D18 outline boundaries, glossy tape/water glints, warm amber-apricot golden-dusk horizon glow in s11
- rubric.concept_wow: 8.0/10 — seven distinct, authentic Indonesian cricket-farming upgrades building cumulative payoff without needing narration (tape collar, ant moats, gedebog pisang, mesh lid, wide-eave roof, vertical egg-tray condos, ketok-corong funnel)
- rubric.motion_craft: 8.1/10 — alternating shot-scale rhythm with true 1.8x-2.05x cutaways, clean s01->s02 punch-in, folded open mesh lid clear of roof posts, keeper clear of banana stem and gallows post, and weighted s10 IK hoist + gravity sag bounce
- rubric.design_typography: 8.5/10 — Bricolage Grotesque 800 cover/thumbnail and DM Sans 800 outlined progressive captions with >=130 px calm terracotta clearance, balanced non-orphan lines, and centered progressive price-tag reveal holding 3.27s at 1x
- rubric.finish_texture: 8.1/10 — tactile plywood grain, specular clear packing tape, fibrous concentric banana-stem wedges, darkened slumped wet cardboard trays in rain, corrugated terracotta roof, and warm dusk sunset glow
- rubric.sound_sync: 7.8/10 — strict bgm none, 46 frame-aligned organic board-library SFX cues, ducked rain-shower bed (0.13->0.06 once roof seats), and exact s10 word-to-SFX-to-visual lock (85.12s, 87.20s, 89.48s)
- rubric.technical: 8.4/10 — 1080x1920@30fps delivered at 1.25x from 24fps 1x master (101.958s -> 81.57s), 0 lint/DOM-slop/readcheck errors, zero lid/post clipping, and standalone T1 Before/After exports/thumbnail.png

- [pass] hook-frame: hook-0.0s.png and 0.3s beat open directly on bare backyard earth with raw plywood panels, loose leg, egg trays, keeper actively hammering at 0.35s (<1.0s), and crisp 2-line Bricolage Grotesque 800 cover headline clear of the sun
- [pass] pictures-alone: review-beats-1.jpg, review-beats-2.jpg, and key-proofs tell all 7 failure-to-fix beats cleanly without narration or captions (climbing escape 9.84s -> glossy tape 14.75s -> ant trail & water bowls 19.76s-23.75s -> drowning dish & banana stem 28.34s-32.40s -> night gecko & mesh lid 37.05s-41.52s -> storm rain & sloped roof 46.59s-51s -> dense trays & pur 60.63s -> funnel harvest 70.06s & 82.34s -> weighed 10 kg scale 90.2s)
- [pass] event-density: 17 distinct build/problem/fix/harvest events across 101.958s 1x (81.57s delivered), all 7 rounds 8.58s-9.83s (<=10s), 3-4 sub-beats per scene
- [pass] motion-variety: shot scales and camera moves alternate every scene (max consecutive same shot scale = 1, max consecutive same camera move = 2, zero consecutive push-ins)
- [pass] subject-scale: decisive vessel/interaction spans 58-75% width in wide shots, 55-85% in medium shots, and 90-100% in macro/close cutaways (s02, s04, s07)
- [pass] ear-test: 250-word conversational Indonesian script with consistent "kamu" POV, varied non-repetitive transitions, zero intro/follow prompt, verified by native listening
- [pass] build-first: SCRIPT.md Scene 1 completes all 4 Editorial v10 slots on bare materials (Sentence 1 ends 6.81s <= 10.0s, "Tapi" at 6.87s <= 12.0s) with active nymphs climbing and hopping over the rim through 9.94s
- [pass] shortfall-before-fix: 7 distinct single-cause rounds (s02-s08, 8.58s-9.83s each) spanning climbing physics, crawling ants, drowning hydration, nocturnal geckos, rain weather, Week-3 crowding cannibalism, and Day-30 harvest scatter with varied natural transitions
- [pass] same-system: backyard landmarks (banana plant, fence, hills, neighbor house) and all 7 cumulative upgrades remain legible from s01 through s09, s10 landmark, and s11 dusk closing
- [pass] final-job: s09 (74.58s-82.54s) proves the complete shaded pen holding ants outside the moats, keeping trays dry/healthy, and completing a clean egg-tray knock funnel harvest before monetization
- [pass] income-scene: s10 (82.54s-92.75s) weighs the 10 kg harvest sack beside the finished box with world-anchored paper price tag reading 10 kg × Rp30.000, ≈ Rp300.000 (holding 3.27s at 1x), estimasi harga pengepul / Nov 2026, with zero profit/payback promise
- [pass] event-map: 17 mapped events (within 15-19) and every component of the finished pen in s11 is introduced on screen in s01-s08
- [pass] closing-lines: zero opening intro, closing congratulates naming the built cricket box + harvest funnel then asks "Habis ini, apa lagi yang mau kamu bikin di halaman?" with zero follow ask
- [pass] closing-signature: 100.6s proof locks "bikin di halaman?" yellow #FFD44D with @bikindihalaman.id faded cleanly beneath and no in-video end card; exports/thumbnail.png delivers standalone T1 Before/After diagonal split with curved yellow arrow, AWAL/HASIL pills, and 1:1-safe Bricolage 800 headline
- [pass] diorama-cutaway: lineless 2.5D cut-paper world with 4-value directional planes, cast/contact shadows, dappled light, specular sweeps, 3-layer split cutaway box, and edge-anchored / foreground 2-bone IK interactions
- [pass] reframing: caption-safe Camera2D choreography across all 11 scenes with >=130 px uninterrupted terracotta clearance above y=1380 captions, varied shot scales, and zero frozen holds >3.0s
- [pass] living-world: 5-plane diorama parallax, drifting clouds, gliding birds, swaying foliage/grass, fireflies/stars at night and dusk, OKLCH weather/lighting shifts, and calm deep clay behind captions
- [pass] event-sfx: 46 frame-aligned organic board-library SFX cues + low-gain diegetic yard/rain beds, strictly bgm none, verified subordinate to speech
- [pass] vessel-scale: decisive vessel/interaction fills >=40% width in wide/medium shots and 65-100% in macro/close cutaways while keeping backyard landmarks visible

## Review findings & resolution log

- P0 · t=65.84s & 82.34s · s08 & s09 / framed mesh lid · Slid-open mesh lid clipped left roof post and floated unsupported → folded open half-lid neatly propped strictly inside box rim span [xL, xR] below roof (verified at 65.84s and 82.34s in key-proofs) · fixed
- P0 · t=14.75s & 32.40s · s02 & s04 / keeper hand interaction · Disembodied straight peach rods floated inside cutaway → replaced with edge-anchored 2-bone IK arms (ochre sleeve + bent elbow + sculpted palm) gripping tape roll and banana-stem slice · fixed
- P0 · t=9.84s-65.54s · s01-s07 / Camera2D Y-offset & caption band · Zoomed scenes pushed grass/fence/bowls behind captions → clamped all 11 scenes to focusBottomY=634 with safeMargin=34 restoring >=130 px uninterrupted terracotta clay above y=1380 · fixed
- P0 · t=9.84s · s01 end & s01->s02 seam · Missing nymphs at 9.84s and wood-grain pop → continuous interior wall climbing + rim-hop stream through 10.04s with matching warm plywood grain across s01->s02 · fixed
- P0 · t=86.69s-90.83s · s10 / price tag alignment & hold · Left-aligned 10 kg and 1.19s total chip hold → progressive display-centered reveal + 2.0s clean digital silence splice at verified -119.3 dBFS gap (90.625s) yielding 3.27s 1x hold locked to spoken words · fixed
- P0 · t=70.06s & 74.88s · s08 & s09 / harvest egg tray · Tilted tray hovered detached from keeper hand → parented tray directly to clamped 2-bone IK hand end coordinates and sized funnel cleanly to IK reach · fixed
- P1 · t=82.54s-92.20s · s10 / keeper hoist & sack bounce · Abrupt sack pop-in and outstretched arm over left post → 0.45s IK hoist synced to sfx-s10-chain, tactile gravity sag bounce + pendulum settle, and relaxed keeper step-back clear of post · fixed
- P1 · t=65.84s · s08 / keeper silhouette · Keeper cap overlapped left banana stem → shifted keeper right to x=256 cleanly separated from left banana stem · fixed
- P1 · t=9.84s & 87.65s · s01 & s10 / caption line breaks · Single-word "dinding." orphan and split "tiga / puluh" → added orphan-merge and compound-number break guard in caption chunker · fixed
- P1 · t=92.75s-101.96s · s11 / dusk sky glow · Muted taupe twilight horizon → added warm amber-apricot OKLCH sunset horizon radiance behind distant hills · fixed
- P1 · t=37.05s · s05 / night crescent moon · Dark occluder dot looked like eyeball → replaced with true cut-paper crescent arc over soft radial glow · fixed
- P1 · t=50.49s-55.71s · s06 / rain-shower bed tail · Rain SFX ended early → added softened 0.06-gain sheltered-roof rain bed through 55.55s · fixed
