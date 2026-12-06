# Review — Bikin Bak Ternak Udang Hias Red Cherry di Halaman (`bak-udang-red-cherry-halaman`)

- **Board & contract:** `budidaya-di-halaman` Revision 12 (`editorial v10 / visual v6`, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Duration:** `109.000 s` 1× (`3,270` frames @ `30 fps` proof / `2,616` frames @ `24 fps` delivery master) → **`87.200 s`** delivered @ `1.25×` / `30 fps` (`setpts=PTS/1.25,fps=30`, `atempo=1.25`, two-pass linear `loudnorm` targeting `-14.0 LUFS` / `-1.5 dBTP`).
- **Automated checks (Pass 2 composition `c5e406874b0eabcf93024d6b9c817f8a8dffa57d6941297aed3290f123d14dc1`):**
  - `hyperframes check`: `ok: true`, `0` errors (`13/13` contrast pass, `591` craft samples).
  - `dom_lint.py --production productions/bak-udang-red-cherry-halaman`: `status: passed`, `11` scenes checked, `0` G5 fails, `0` readcheck fails.
  - `episode_qa.py --stage storyboard`: `status: passed`, `disclose: []`.
  - `audio_boundaries.py --export verification/proof.mp4`: `status: passed`, `10/10` clean boundaries (`s10→s11` pause `2.45 s` with `342 ms` incoming quiet and `3.362 s` price-tag hold after `"seratus"`).
  - `sound_design.py --export verification/proof.mp4`: `status: passed`, `46/46` matched organic SFX cues at `0.0 s` offset, `33.18 dB` median vocal-band SNR, `0.0 s` severe masking, `bgm: none`.
- **Listening evidence (`listening: agent`):**
  - Raw single-take ElevenLabs `eleven_v4` (`Pribs`, `5g0yKK2JwTRka0IG61Hh`) narration (`narration-63c86047a1eaa9e6f051.mp3`, `101.52 s`, `240` aligned word tokens) listened to natively end-to-end: clean Indonesian inflection across *Neocaridina* husbandry terms (`udang red cherry`, `kaporit`, `air endapan`, `daun ketapang`, `filter spons`, `rangka bambu ber-atap paranet`, `pipa pelimpah berkasa halus`, `pecahan karang jahe`, `kalsium`, `larva capung`, `kasa nyamuk`, `lumut jawa`, `dua ratus ekor`, `lima ratus`, `seratus ribu`, `bikin di halaman?`), zero leaked bracket tags.
  - Placed 1× Pass 2 proof mix (`verification/proof-audio.mp3` extracted from `verification/proof.mp4`) listened to natively end-to-end by both author and independent jury subagent: voice stays dominant over tub thud, hose pour, sponge bubbles, paranet tension, PVC snap, rain drizzle, dragonfly nymph scurry, coral drop, mesh click, ox-bag tie, card pop, and crisp `s10→s11` pause with zero BGM.

## Gate record

composition_sha256: c5e406874b0eabcf93024d6b9c817f8a8dffa57d6941297aed3290f123d14dc1
independent_review: subagent
listening: agent
weakest_shot: s01 (0.00-0.40s, s01_f0.jpg) — because the keeper stands slightly behind the left edge of the dark tub while lowering it onto the brick stack in 0.00-0.80s, the initial settle reads subtly in a frame-0 still before the hose pour enters, while still clearing hook-frame (<1.0s motion + 0.35s tub-settle SFX)
wow_upgrade: Pass 2 upgrade pairing asymmetric corner macro crops in s03 (1.76x sponge filter & grazing shrimplets) and s06 (1.88x corner zoom) with a 2.32x hero white-ring molting red cherry shrimp emerging from its split translucent exuvia right beside the crushed coral mound (s06_molt.jpg)

- rubric.style_fidelity: 8.5/10 — Visual v6 lineless 2.5D cut-paper diorama, 3-layer split cutaway tubs, 5-plane OKLCH weather/dusk transitions, sleeved/cuffed s02 IK arm, full standing s05_keeper.jpg, and 2.5D diamond-weave mesh lids (s07_lid.jpg-s11_yellow.jpg)
- rubric.concept_wow: 8.4/10 — Hobby-accurate 7-round Neocaridina breeding arc elevated by asymmetric 1.76x s03_sponge.jpg and 1.88x s06_molt.jpg (2.32x hero white-ring molting shrimp beside crushed coral) mobile macro punches
- rubric.motion_craft: 8.1/10 — s10_tag.jpg string centered dead-on into the eyelet, s05 full keeper replacing the floating arm, varied keeper sides/postures across s01-s11, s01_f0.jpg 0.00-0.80s tub-lowering entry, and continuous living-world motion
- rubric.design_typography: 8.6/10 — Crisp Bricolage Grotesque 800 cover & T1 thumbnail, DM Sans 800 46 px captions maintaining >80 px calm terracotta clearance above y=1380 even in macro crops, sharp s10_tag.jpg hierarchy, and #FFD44D bikin di halaman? + @bikindihalaman.id in s11_yellow.jpg
- rubric.finish_texture: 8.3/10 — 4-value cut-paper planes, AO contact shadows, dappled paranet sunlight, water specular glints, atmospheric storm rain/dusk fireflies, textured s07_lid.jpg diamond-weave mesh, and refined s02 IK arm details
- rubric.sound_sync: 8.3/10 — Native listening of proof-audio.mp3 confirms tightened s10->s11 cut (342 ms incoming quiet after 2.35 s tag-hold tail), crisp Pribs eleven_v4 (1.25x pitch-kept), zero BGM, and 46/46 frame-aligned SFX (0.0s offset, 33.18 dB median vocal SNR)
- rubric.technical: 8.3/10 — Fixed s10 string/eyelet attachment, clean 1080x1920 rendering with zero caption overlap, and refreshed sound-design-export-v2.json + audio-boundaries-export-v2.json both passing on export_sha256: 8bca5a48

- [pass] hook-frame: s01 (0.00-0.80s, s01_f0.jpg) lowers the empty black breeding tub onto stacked red bricks beneath the crisp Bricolage cover heading before the hose fills tap water and stocks red cherry shrimp prior to the Tapi turn at 7.39s
- [pass] pictures-alone: proof-sheet.jpg and seam-sheet.jpg communicate all 7 single-cause problem-fix rounds, storm resilience, 200-shrimp bag harvest, and warm dusk outro visually without reading captions
- [pass] event-density: 17 physical state changes pace across s01-s11 with continuous aquarium/environment activity and no dead-freeze holds exceeding 3s (including 3.362s price-tag readable hold before s11 cut)
- [pass] motion-variety: alternating full/wide framing (s01, s04, s05, s07, s08, s09, s11) with asymmetric macro corner zoom cutaways in s03 (1.76x) and s06 (1.88x) plus s10 mid harvest bench pan/hold
- [pass] subject-scale: cutaway tubs, macro sponge/molting focal props, keeper, and s10 price card occupy dominant mobile width while preserving >80 px clear terracotta margin above captions
- [pass] ear-test: 240 aligned ElevenLabs spoken tokens deliver every technical step, quantity (200 ekor, Rp500, Rp100.000), and seasonal causal trigger cleanly by ear
- [pass] build-first: s01 completes tub placement, chlorine tap water fill, red cherry stocking, and Tapi pale-shrimp shock at bottom in 10.867s (< 12s)
- [pass] shortfall-before-fix: seven distinct single-cause problems (chlorine shock, suction loss, midday heat, rain overflow, soft rainwater failed molt, dragonfly nymph predation, second-month overcrowding) precede each targeted upgrade across s02-s08
- [pass] same-system: shared backyard house, hills, banana fronds, brick base, bamboo canopy, paranet shade, overflow pipe, and nursery tub accumulate faithfully through s11
- [pass] final-job: s09 tests the complete twin-tub station under passing storm rain returning to sun with steady water, minerals, intact lids, and dense red colonies before s10
- [pass] income-scene: s10 packs 200 shrimp into two clear oxygen bags on the yard bench beside world-space hanging tag 200 ekor x Rp500 ≈ Rp100.000 / estimasi pengepul hias Des 2026 held 3.362s after "seratus" without profit promises
- [pass] event-map: 17 scripted construction and biological events track 1:1 with visual beats across 109.00s
- [pass] closing-lines: zero channel intro, zero follow CTA; s11 congratulates bak ternak udang red cherry + bak pembesarannya and closes with bikin di halaman?
- [pass] closing-signature: s11_yellow.jpg verifies consecutive yellow #FFD44D bikin di halaman? and centered @bikindihalaman.id handle; exports/thumbnail.png provides separate T1 diagonal-split cover art
- [pass] diorama-cutaway: lineless 2.5D cut-paper forms, 4-value directional planes, 3-layer split tubs, tapered cuffed IK sleeve in s02, and 2.5D diamond mosquito-mesh lids verified across s07-s11
- [pass] reframing: asymmetric corner macro reframing in s03/s06 and consistent twin-tub framing keep captions safely over calm terracotta ground
- [pass] living-world: drifting clouds, swaying banana palm, backyard hills/fence, oxygen bubble streams, grazing shrimp, dragonfly nymph strike/block, rain/dusk OKLCH sky, and house window glow run throughout
- [pass] event-sfx: 46/46 organic SFX cues verified at 0.0s offset (sound-design-export-v2.json), 33.18 dB median SNR, 0.0s severe masking, 10/10 silent boundaries (audio-boundaries-export-v2.json), bgm none
- [pass] vessel-scale: dominant tubs, hero 2.32x molting shrimp, and readable bench harvest card preserve recognizable yard depth and landmarks

## Review findings & resolution log

- P0 · t=87.17-98.43s · s10 / Price-tag string & eyelet alignment + s10->s11 5.05s tail silence · Adjusted .string (left: 198.5px; height: 58px; z-index: 2), .body (box-sizing: border-box; z-index: 1), and .hole (box-sizing: border-box; left: 188px) in s10.html so string enters eyelet dead-center; tightened s10->s11 gap to 2.45s (3.362s hold after "seratus", 342ms incoming quiet into s11) · fixed
- P0 · t=40.43-49.63s · s05 / Disembodied floating arm on overflow pipe · Replaced floating capsule arm with full standing v6Keeper on the right side fitting the screened PVC overflow elbow in shrimp-v6.js · fixed
- P0 · t=0.00-0.80s · s01 / Static initial frame & stale export receipts · Added keeper lowering empty tub onto stacked bricks in 0.00-0.80s (s01_f0.jpg) and refreshed sound-design-export-v2.json + audio-boundaries-export-v2.json for current 109.00s proof · fixed
- P1 · t=10.87-59.10s · s02, s03, s06 / Crude pill-shaped macro arm & locked front elevation · Upgraded drawMacroIKArm with tapered shirt sleeve, folded cuff, and sculpted thumb/fingers in s02; added asymmetric corner macro zooms in s03 (1.76x) and s06 (1.88x) · fixed
- P1 · t=59.10-109.00s · s07-s11 / Mosquito-mesh lid depth & keeper pose variety · Upgraded drawMeshLid to angled 2.5D framed diamond-weave mesh and varied keeper sides/poses across s04, s05, s07, s08, s11 · fixed
- P1 · t=98.43-109.00s · s11 / Closing CTA keyword highlight · Highlighted consecutive yellow #FFD44D bikin di halaman? with centered @bikindihalaman.id cue (s11_yellow.jpg) · fixed
- wow_upgrade · t=49.63-59.10s · s06 / Hero molting shrimp beside crushed coral · Added 2.32x hero white-ring Red Cherry shrimp shedding from translucent exuvia next to crushed coral buffer (s06_molt.jpg) · fixed
