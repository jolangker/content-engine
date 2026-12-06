# Review — Bikin Apartemen Kepiting Bakau Mini di Halaman (`apartemen-kepiting-bakau-halaman`)

- **Board & contract:** `budidaya-di-halaman` (`editorial v10 / visual v6`, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides)
- **Composition:** `106.833 s` at `1×` (`85.47 s` delivered at `1.25×` / `30 fps`, `1080 × 1920`), 11 scenes (`s01–s11`), 17 meaningful events
- **Automated checks:**
  - `hyperframes check --json`: `ok: true` (`0` errors across lint, runtime, layout, contrast `18/18`, craft `584` samples, audio)
  - `dom_lint.py`: `status: "passed"` (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: 4f625818df4fe4186f918dbec8ad588f080c00045d6600a6de5c73df12ae5b36`)
  - `audio_boundaries.py` (preflight + `verification/proof.mp4`): `status: "passed"`, `10` quiet integer-frame scene cuts
  - `sound_design.py` (preflight + `verification/proof.mp4`): `status: "passed"`, `48/48` organic cues verified (`<= 0.31 ms` offset), `vocal_masking.passed: true` (`median_vocal_band_snr_db: 33.38 dB`, `longest_severe_masking_s: 0.0 s`, `bgm: none`)
- **Native listening evidence (`listening: agent`):**
  1. Raw Pribs `eleven_v4` single take (`.media/audio/voice/narration-ca1ee14140dd0009084b.mp3`, `99.84 s`, `256` words): listened end-to-end natively — natural conversational Indonesian cadence, zero leaked delivery tags, zero mispronunciations (`payau`, `amonia`, `filter biologis`, `spons`, `paranet`, `ikan rucah`, `sembilan puluh ribu`, `empat ratus lima puluh ribu`), zero clipped syllables.
  2. Rendered draft proof mix (`verification/proof-mix.mp3`): listened end-to-end natively — all 48 organic SFX cues sit cleanly underneath speech with zero vocal masking, zero scene-seam clicks/jumps, zero BGM.
- **Independent review route (`independent_review: subagent`):** Fresh-context `research` subagent (`537cbe5e-ecb0-40c2-a71c-26f11c8c6e4c`) conducted two passes — Pass 1 flagged 3 P0 blockers (`exports/thumbnail.png` 1:1 crop & roof overlap, `s06` unclipped storm rain over soil/captions, `s07` weak wide monotony & faint lids/paranet) and 6 P1 polish items (`mean 7.29/10`). All 3 P0s and 6 P1s were fixed, re-captured, and re-reviewed in Pass 2: **19/19 judged rules `[pass]`**, **mean `8.14 / 10`** (lowest `7.8`, all clearing `7.5`), **0 P0 blockers remaining**.

## Gate record

composition_sha256: 4f625818df4fe4186f918dbec8ad588f080c00045d6600a6de5c73df12ae5b36
independent_review: subagent
listening: agent
weakest_shot: s03 (19.73-28.70s, Ronde 2), clean divider separation with foreground hand, though quieter than upgraded s05/s07/s08
wow_upgrade: s07 reframed into tight sunlit right-flank medium-close (zoom 1.46-1.54) with bold dark vented hoods dimming interiors ~40%, wide textured charcoal paranet curtain pulled by articulated foreground keeper hand casting dappled light, plus thumbnail.png full 1:1 crop rebuild and foreground 2-bone IK hands across s02/s03/s05/s08

- rubric.style_fidelity: 8.2/10 — cohesive cut-paper diorama with micro-grain and grounded contact shadows, textbook T1 thumbnail inside 1:1 crop, foreground keeper hands in close-ups (s02/s03/s05/s08), grounded s05 underground sump, and consistent dark hoods + wide paranet carried across s07-s11
- rubric.concept_wow: 8.1/10 — tight 7-round engineering escalation backed by unmistakable visual beats (slumped freshwater crabs in s01, amber clog & chunky sponge/mesh in s05, dramatic sunlit-to-shaded hood + paranet in s07, held dusk scoop in s08, synced 5 kg ≈ Rp450.000 payoff in s10)
- rubric.motion_craft: 7.8/10 — s07 tight medium-close breaks s06-s07 wide monotony, varied framing across wide scenes, Frame 0 opens on bare rails with immediate box stacking, and articulated foreground keeper hands execute close-up fixes
- rubric.design_typography: 8.3/10 — thumbnail.png headline (y=439..502), tilted yellow badge (y=532..623), and AWAL/HASIL (y=1431..1480) fit cleanly inside 1:1 crop with zero roof overlap; s01 cover is strictly 2 lines (68px); 46px captions and s10 hanging price tag read cleanly
- rubric.finish_texture: 7.8/10 — s06 storm rain clipped cleanly above ground (dry clay/captions); cut-paper fiber grain and grounded AO shadows add tactile depth; woven paranet grid, vented hood slots, sponge/mesh layers, and enlarged s08 fish scraps read crisply on mobile
- rubric.sound_sync: 8.4/10 — clean single-take Pribs voiceover, 10 quiet integer-frame cuts, 48 frame-aligned organic cues (<=0.31ms offset, 33.38 dB vocal-band SNR, 0s severe masking), bgm none, and sfx-s10-tag-total locked directly onto spoken "empat ratus lima puluh ribu"
- rubric.technical: 8.4/10 — hyperframes check, dom_lint, audio_boundaries, and sound_design all pass with 0 errors; 106.833s (85.47s @ 1.25x) inside bounds; thumbnail pixel bounds and s05/s06 visual continuity verified

- [pass] hook-frame: Frame 0 opens on truly bare timber rack rails (0 mounted boxes) and stacked empty blue boxes under crisp 2-line 68px cover headline ("Apartemen kepiting bakau / di halaman sendiri") with immediate stacking by 1.0s and "Tapi besok paginya" turn at 7.848s
- [pass] pictures-alone: all 11 scenes read clearly on mute from slumped freshwater crabs (s01 8.07s) through brackish shift (s02), dividers (s03), RAS biofilter (s04), sponge pre-filter (s05 45.63s), storm roof (s06 54.85s), dark vented hoods & paranet (s07 64.43s), dusk scoop (s08 74.42s), stability (s09), 5 kg weigh-in (s10 92.94s), and dusk closing (s11)
- [pass] event-density: 106.833s at 1x carries 17 meaningful build/problem/fix/test/harvest events across 11 scenes (8.43-11.27s) with zero static holds >3s
- [pass] motion-variety: shot scales alternate every cut (max same-shot run = 1), zero consecutive identical camera moves, with s07 tight sunlit medium-close and varied framing across wide scenes
- [pass] subject-scale: decisive vessel spans 46-86% of frame width across wide/medium and macro/close cutaways
- [pass] ear-test: verified Pribs eleven_v4 single-take narration (99.84s, 256 words, zero leaked tags or mispronunciations) with 10 quiet cuts and unambiguous single "kamu" POV
- [pass] build-first: exact 4-slot hook pattern ("Kalo kamu tumpuk boks plastik, habis itu kamu isi air keran dan lepas kepiting bakau, kamu sudah punya apartemen kepiting. Tapi besok paginya, kepitingnya lemas nggak bergerak.") starts on bare rails and turns on slumped crabs
- [pass] shortfall-before-fix: 7 single-cause problem-improvement rounds (s02-s08, 8.83-10.07s each) across 7 distinct triggers, tested on screen, using natural transitions with "Tapi" only in s01
- [pass] same-system: same backyard corner and landmarks persist across s01-s11; s05 anchors the bottom crab tier above ground over the underground sump; dark hoods and wide paranet carry through s07-s11 and thumbnail; STORYBOARD.md 12-room copy matches visuals 1:1
- [pass] final-job: s09 (77.03-85.47s) demonstrates 3-week rain-to-sun stability using all previously added upgrades before keeper lifts a plump crab
- [pass] income-scene: s10 (85.47-95.57s) weighs the bound harvest basket on a self-supporting scale stand clear of the rack, hanging a world-space paper tag (5 kg × Rp90.000, yellow ≈ Rp450.000, estimasi harga pengepul / Okt 2026) synced to spoken total with zero profit promise
- [pass] event-map: 17 visible events within 15-19 target; every component present in s11 is shown entering the build
- [pass] closing-lines: zero channel intro; closing congratulation names the built crab apartment followed by next-build question containing consecutive "bikin di halaman", zero follow prompt
- [pass] closing-signature: s11 locks "bikin di halaman" yellow and fades @bikindihalaman.id cleanly beneath caption with no in-video end card; separate exports/thumbnail.png T1 split places headline (y=439..502), tilted yellow badge (y=532..623) clear of roof, and AWAL/HASIL + arrow (y=1431..1480) 100% inside 1:1 safe crop with bare AWAL rails
- [pass] diorama-cutaway: lineless 2.5D cut-paper diorama with micro-grain, contact shadows, 3-layer split cutaway housings, and articulated 2-bone IK foreground keeper hands across s02/s03/s05/s08
- [pass] reframing: caption-safe Camera2D clears y=1380 captions by >180px everywhere, zero 3-push-in streaks, zero dead freezes >3s
- [pass] living-world: 5-plane 2.5D parallax, continuous ambient motion, OKLCH weather/time shifts, and s06 storm rain clipped cleanly above the ground horizon keeping clay and captions completely dry
- [pass] event-sfx: 48 frame-aligned organic CC0/Pixabay cues verified in proof.mp4 (<=0.31ms offset, 33.38 dB vocal SNR, bgm none)
- [pass] vessel-scale: decisive vessel occupies >=40% width in wide/medium shots and 65-86% in macro/close cutaways with landmarks preserved

- P0 · t=thumbnail · exports/thumbnail.png · headline cropped by 1:1 top edge, yellow badge occluded HASIL roof, AWAL showed mounted crab box and stray yellow butterfly → shifted diorama +248px, set headline y=439..502 & badge y=532..623 clear of roof, rendered bare t=0.0 AWAL with 0 boxes & butterfly off · fixed
- P0 · t=54.85s · s06 · storm rain streaked unclipped across underground terracotta clay and caption text → clipped v6DrawRain strictly above ground seam (y <= seam + 10) · fixed
- P0 · t=57.23-66.97s · s07 · repeated s06 wide framing back-to-back with barely visible dark lids and skinny paranet strip → reframed tight sunlit right-flank medium-close (zoom 1.46-1.54), added bold dark vented hoods visibly dimming interiors ~40%, draped wide 72px textured charcoal paranet sheet pulled by foreground keeper hand · fixed
- P1 · t=0.00-3.20s · s01 · cover headline wrapped to 3 lines and box 1 started mounted at Frame 0 → set 68px 2-line cover headline and started Frame 0 at tiersVisible=0 bare rails · fixed
- P1 · t=7.85-10.90s · s01 · limp crabs looked nearly upright → added tilted/compressed slumped posture, drooping claws, half-closed eyes, and distress slump arcs · fixed
- P1 · t=38.70-48.07s · s05 · sump sat above ground without rack above and clog/sponge looked subtle → anchored visible bottom crab tier above ground seam (seam=354) over underground sump, enlarged amber-ringed fish-scrap clog and chunky sponge/mesh tray · fixed
- P1 · t=13.37-75.62s · s02/s03/s05/s08 · close-up fixes lacked visible keeper hands and s08 fish scraps were tiny → added articulated 2-bone IK foreground keeper forearms/hands on all close-up fixes and scaled s08 fish chunks/bones ~2.15x · fixed
- P1 · t=28.70-105.83s · s04/s06/s07/s09/s11 · wide scenes shared similar framing/flatness and STORYBOARD.md said 16 rooms → varied camera scales, added cut-paper fiber micro-grain + grounded AO contact shadows, aligned STORYBOARD.md to 12 rooms (4x3) · fixed
- P1 · t=85.47-95.57s · s10 · scale beam touched apartment rack and total chip popped ahead of spoken total → shifted apartment right (0.72x) with self-supporting stand clear of rack, delayed tag total & pop SFX to spoken "empat ratus lima puluh ribu" · fixed
