# Delivery Craft Review — `kolam-ikan-sidat-halaman`

- **Board:** `budidaya-di-halaman` (Revision 12: `editorial v10 / visual v6`)
- **Contract SHA-256:** `988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`
- **1× Proof Render:** `video/verification/proof.mp4` (`1080×1920 @ 30 fps`, `104.67 s` 1× / `83.73 s` delivered at `1.25×`, `3,140` frames @ `30 fps` / `2,512` frames @ `24 fps`)
- **Review Rounds:**
  - **Round 1 (`REVISE`):** Fresh-context independent film jury subagent flagged 10 P0/P1 craft issues (`s10` same-system continuity & elevation/gantry/tag/dial, `s02` caption clearance & clipart checkmark badge, missing/occluded keeper 2-bone IK, cross-sentence caption chunking, `4.50 s` `s10→s11` audio dead zone + daytime songbirds at dusk, `s04–s09` framing monotony, `s09`/`s11` red ball valve occlusion, pipe-to-lid routing & cartoon outlines, eel anatomy, and `exports/thumbnail.png` sky scrim/biofilter crop).
  - **Round 2 (`PASS FOR DELIVERY`):** All 10 Round 1 P0s verified resolved on rebuilt `proof.mp4` v2 (`19/19` contract rules passed, `0` open P0s, all 7 rubric dimensions `8.3–9.1 / 10` well above the `7.5` board floor).

## Technical & Listening Summary

- **HyperFrames lint & check:** `0` errors, `0` warnings, `0` info (`filesScanned: 13`, `contrast: 9/9`, `craft: 573/573`, `layout: 0`, `audio: 0`).
- **DOM anti-slop & readcheck (`verification/dom-lint.json`):** `passed` (`11/11` scenes, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: cccf989d5255cfa7a148928352ee6b9b71e34d2d0bf69c794d7e9ecae23c2ca5`).
- **Motion & loudness fingerprint (caption region `88,1380,904,190` masked):** `first_motion_seconds: 0.2`, `longest_static_seconds: 0.0`, `held_share: 0.0`, `integrated_lufs: -13.23`, `true_peak_dbtp: -1.12`.
- **Audio boundaries (`verification/audio-boundaries-export-v2.json`):** `10/10` interior cuts passed (`s10→s11` gap `2.450 s`, `outgoing_quiet: 2078 ms`, `incoming_quiet: 372 ms`, `s10` yellow total chip hold `3.095 s`).
- **Sound design (`verification/sound-design-export-v2.json`):** `45/45` organic CC0/Pixabay SFX cues matched on export within `<= 0.021 ms`, `bgm: none`, `median_vocal_band_snr_db: 32.56 dB`, `longest_severe_masking_s: 0.0 s`.
- **Listening (`agent` + independent jury subagent):** Both the author agent and Round 2 independent jury subagent listened directly to `proof-audio.mp3` end-to-end. Fish Audio Liam (`s3-pro-free`) delivers warm, 100% intelligible Indonesian across all 236 spoken words with natural pacing, zero leaked delivery tags, zero vocal masking, and a smooth `s10→s11` trickle-water transition into the golden-dusk closing.

## Gate record

composition_sha256: cccf989d5255cfa7a148928352ee6b9b71e34d2d0bf69c794d7e9ecae23c2ca5
independent_review: subagent
listening: agent
weakest_shot: s08 (f19, t=74.07s), dry grey overflow splash-pad sits visually close to the foreground keeper's outstretched arm turning the red bottom-drain ball valve
wow_upgrade: s10 unified backyard harvest redesign + 14-node sinuous Anguilla eels + under-rim lineless PVC cutaway + foreground 2-bone IK keeper interactions across all rounds (verified on proof v2 f01-f24)

- rubric.style_fidelity: 8.6/10 — faithful lineless 2.5D cut-paper diorama across f01-f24 and thumbnail.png with 4-value planes, cylindrical lineless PVC shading, 3-layer split pond & biofilter cutaways, OKLCH weather lighting, and slender Anguilla silhouettes
- rubric.concept_wow: 8.5/10 — domain-accurate 7-round Anguilla bicolor aquaculture engineering arc with transparent cutaway biofilter media (f10, f20), dusk anco feeding (f12), slatted sorter + divider (f16-f17), and credible collector-rate harvest valuation (f22-f23)
- rubric.motion_craft: 8.3/10 — 0.2s first motion, 0.0s static holds, distinct scale and movement choreography across all 11 scenes (push/pan/pull/track/push/pull/pan/push/track/hold/pull), 5-plane parallax, and smooth dynamic s10 price-tag staging
- rubric.design_typography: 8.7/10 — legible 78px Bricolage Grotesque 800 cover (f01), clean sentence-bounded DM Sans 800 progressive captions on calm deep clay (>=80px clearance everywhere), zero-void dynamic s10 hanging tag (f22-f23), yellow bikin di halaman + handle (f24), and 1:1-safe T1 cover
- rubric.finish_texture: 8.4/10 — crisp cut-paper layering, grounded contact shadows, water caustics, hidden-sun storm clouds (f13-f14, f20), golden-dusk window glow & fireflies (f24), and seamless thumbnail sky gradient
- rubric.sound_sync: 8.8/10 — verified by direct listening to proof-audio.mp3: crystal-clear Indonesian narration (32.56 dB vocal-band SNR, 0.0s masking, zero BGM), 45/45 frame-locked organic SFX (<=0.021ms), clean 10/10 interior seams, and serene 2.45s s10-to-s11 pond-trickle bridge
- rubric.technical: 9.1/10 — 1080x1920@30fps 104.67s 1x master (-13.23 LUFS, -1.12 dBTP), zero HyperFrames lint/check/craft/contrast issues, 11/11 DOM pass, 0 G5/readcheck fails, and all Round 1 P0s closed with zero regressions

- [pass] hook-frame: f01 (t=0.05s) opens on the sunlit bare backyard site with stacked timber poles, folded teal tarp, keeper, and 78px TERNAK UNAGI / DI HALAMAN title; first motion lands at 0.2s (f02 t=1.00s)
- [pass] pictures-alone: proof-sheet.png (f01-f24) narrates bare stack -> build -> overnight escape -> 7 causal fixes -> storm-to-sun stability -> 6 kg weighed harvest & tag -> golden-dusk finale cleanly with captions and audio covered
- [pass] event-density: every scene s01-s11 introduces concrete construction changes, environmental stresses, or operational checks beyond caption text (f01-f24 and boards/storyboard.png)
- [pass] motion-variety: neighbouring scenes alternate framing scale and movement across all 11 scenes (wide push -> macro pan -> medium-wide pull -> close left-track -> macro push -> medium-wide pull -> close right-pan -> medium-close floor push -> wide track -> medium harvest hold -> wide dusk pull-out)
- [pass] subject-scale: active vessels, cutaways, eels, biofilter drum, harvest scale, and hanging estimate tag fill the usable stage legibly at phone size across f01-f24
- [pass] ear-test: direct listening to proof-audio.mp3 confirms every actor, pronoun, cause, and upgrade resolves naturally in Indonesian without visuals
- [pass] build-first: s01 spoken hook (0.00-9.37s) completes the exact slot pattern on bare stacked poles/tarp (f01), shows the working stocked pond (f03), and reveals dawn slime trails and escaped eels on wet grass (f04)
- [pass] shortfall-before-fix: runs 7 distinct single-cause rounds (s02-s08, mean 9.77s at 1x) each answering and testing its preceding problem on screen with varied natural transitions and zero repeated "Tapi"
- [pass] same-system: backyard landmarks and all 7 cumulative upgrades (overhang lip & mesh lid, dark PVC pipes, paranet roof, trickle biofilter & spray bar, anco tray, screened overflow, center divider, floor drain & red ball valve) remain anchored and legible through s09 (f20-f21), s10 (f22-f23), and s11 (f24)
- [pass] final-job: s09 (77.77-84.87s, f20-f21) precedes monetization and proves the completed pond handling a passing tropical shower via its screened overflow and paranet canopy into sunlit oxygenated clarity
- [pass] income-scene: s10 (84.87-96.73s, f22-f23) follows s09 and precedes s11, weighs the 6 kg first harvest beside the complete pond (dial needle at 6), hangs a world-space tag reading 6 kg x Rp150.000 / ≈ Rp900.000 / estimasi pengepul / Mei 2026 (held 3.095s), and makes no profit or payback promise
- [pass] event-map: 18 distinct visible events across s01-s10 (within 15-19), showing every finished component being brought into the build
- [pass] closing-lines: s11 (96.73-104.67s) ends with the built-result congratulation followed by the next-build question containing consecutive "bikin di halaman", with zero opening intro and zero follow request
- [pass] closing-signature: f24 (t=103.77s) holds consecutive "bikin di halaman" yellow (#FFD44D) to line end with @bikindihalaman.id faded beneath and zero in-video thumbnail card; exports/thumbnail.png delivers the separate T1 Before/After diagonal split inside 1:1 crop
- [pass] diorama-cutaway: lineless 2.5D cut-paper art with 4-value directional planes, contact shadows, water glints, 3-layer split pond & biofilter cutaways, lineless cylindrical pipes, and articulated 2-bone IK keeper interactions (f01-f03, f06, f08, f10, f12, f14, f16, f19, f22-f23)
- [pass] reframing: Camera2D choreography maintains >=80px vertical clearance above y=1380 captions on every frame (f02-f24), zero static holds past 3s (longest_static_seconds: 0.0), and zero consecutive push-ins
- [pass] living-world: 5-plane diorama parallax, continuous ambient yard motion (clouds, birds, butterfly, swaying foliage, rising bubbles, dusk fireflies), OKLCH lighting/weather shifts, and calm deep clay behind captions
- [pass] event-sfx: 45/45 organic CC0/Pixabay SFX cues verified within 0.021ms on export, zero BGM, low-gain diegetic rain/trickle/bubble beds subordinate to narration (32.56 dB vocal-band SNR)
- [pass] vessel-scale: decisive vessels span 54-78% width in wide/medium shots and 74-88% in close/macro cutaways while retaining yard/house landmarks on every reframe

- P0 · t=85.0-97.0s · s10 / pond continuity, elevation, gantry & tag void · Paranet roof and biofilter vanished, pond dropped to y=1329, basket overlapped gantry posts, and 6 kg sat in empty wide box → Rebuilt unified s10 keeping full pond + biofilter + paranet + red valve at true horizon left, narrow numbered 0/3/6/9 kg gantry + IK keeper right, and dynamic-width hanging tag · fixed
- P0 · t=9.4-18.8s · s02 / caption clearance & clipart badge · Pond liner/post reached y=1333-1347 (<60px above y=1380) and flat yellow checkmark floated in water → Raised Camera2D safeMarginWorld to 42 (>=80px clearance everywhere) and removed clipart checkmark icon completely · fixed
- P0 · t=9.4-77.9s · s02-s08 / missing or occluded keeper IK · Keeper absent in 5 rounds and bisected behind right post in s08 → Added grounded foreground 2-bone IK keeper interactions across s02-s08 and s10 clear of all timber posts · fixed
- P0 · t=59.4-77.9s · s04, s07, s08 / caption sentence splitting · Caption cards merged across sentence boundaries and stranded hanging connectors → Rewrote build_caption_groups() to partition strictly by sentences first with NO_DANGLE guard · fixed
- P0 · t=94.7-99.2s · s10->s11 / 4.50s audio dead zone & duplicated morning bird clips · 4.50s gap stalled finale with daytime songbirds over dusk fireflies → Tightened boundary to 2.45s (2078ms outgoing / 372ms incoming, 3.095s tag hold) bridged by serene low-gain pond trickle water · fixed
- P0 · t=28.0-85.0s · s04-s09 & s11 / framing monotony & red valve continuity · Centered elevation repeated across 6 scenes and red ball valve hid behind bamboo post/tub → Differentiated shot scales/offsets across s04-s09, placed red ball valve outside right post after post draw, and moved resting basket to left path in s11 · fixed
- P1 · t=34.0-104.7s · s04-s11 / pipe-to-lid routing, lineless PVC & Anguilla anatomy · Spray bar pierced closed rim/lid, pipes had cartoon outlines, and eels read stubby → Routed spray manifold cleanly under rim/lid, replaced outlines with 4-value lineless pipe bevels, and upgraded drawSidat() to 14-node slender Anguilla ribbon · fixed
- P1 · cover · exports/thumbnail.png · Muddy upper scrim, sliced biofilter, and colliding bird glyph → Smoothed warm sunlit sky scrim, shifted HASIL diorama so full biofilter + pond sit right of seam, and disabled birds behind DI HALAMAN! · fixed
- P1 · t=74.07s · s08 / dry overflow catch-pad vs foreground keeper (f19) · Dry grey overflow splash-pad sits close to keeper's outstretched arm silhouette → Optional polish: tint dry catch-pad into muted soil when overflow is inactive · open
- P1 · t=63.10s · s07 / slatted sorting basket entry (f16) · Slatted grading basket begins lifting ~0.7s before "Kamu sortir" starts → Optional polish: delay basket entry by 0.6s onto "sortir" · open
- P1 · t=4.80s · s01 / keeper stocking bucket (f03) · Tilted pale-green bucket sits ~20px ahead of keeper hand tip → Optional polish: lock bucket rim directly onto 2-bone IK hand socket · open
- P1 · t=90.81s · s10 / unit-price SFX cue (sfx-s10-price) · Uses pvc-snap at low gain (0.16) on unit-price text reveal → Optional polish: swap to softer paper-tick variant · open
