# Delivery Review Note — `panen-cat-hijau-antah-barata`

Board: `sejarah-nyeleneh` (`editorial v2 / visual v2` — *Kronik Antah Barata*)
Format: `1080 × 1920` (`9:16`), `30 fps`, `74.933 s` (`2248` frames), `0%` burned-in on-screen text (clean cinema master + sidecar `.srt` + external Canonical Thumbnail Spec Opsi #1 `exports/thumbnail.png`).

## Verification Summary
- **Proof film:** `video/verification/proof.mp4` (`1080×1920`, `30/1 fps`, `yuv420p`, `h264`, `aac 48 kHz stereo`, `74.933333 s`, `-14.04 LUFS`, `-1.00 dBTP`).
- **Sound design verification (`sound_design.py --export`):** `passed` — all `23/23` SFX cues detected (`offset_s: 0.0` to `-0.00002 s`), `median_vocal_band_snr_db: 23.41 dB` (`>= 3.0 dB`), `longest_severe_masking_s: 0.025 s` (`< 0.30 s`).
- **DOM & HyperFrames lint:** `dom_lint.py` `passed` (`g5_fails: 0`, `readcheck_fails: 0`), `npx hyperframes lint` `0 errors, 0 warnings`, `storyboard_lint.py --strict` `passed` (`18` frames, `max_push_streak: 1`, `text_dominated_share: 0.0`).
- **Independent review cycle:** Round 1 fresh-context subagent review held delivery (`mean 5.57/10`, 7 P0 + 5 P1 findings + `wow_upgrade` unified painted-soil & 3D outlined emerald paint ground system). All 7 P0s, 5 P1s, and the `wow_upgrade` were implemented, re-rendered, and independently re-verified cold on `proof-sheet-1.jpg`, `proof-sheet-2.jpg`, and `proof-mix.mp3` with verdict **`PASS — READY FOR DELIVERY`** (`16/16` judged rules passed, `mean 7.71/10`, all 7 jury dimensions `>= 7`).

## Gate record

composition_sha256: 6a68b4b9139972d96e8a7054262d8abdcc97072746822a817886d26b6829d99e
independent_review: subagent
listening: agent
weakest_shot: s08 (21.30–25.93s), crimson-and-gold Kereta Kencana reads cleanly unobstructed but has a slightly boxy cabin and plain dark window rectangle compared to s06/s14/s16/s17
wow_upgrade: Implemented unified painted-soil + deterministic 3D #130016-outlined glossy emerald paint swath & melting paint river ground system across s01, s04, s09, s11, s12, s13, and s18 (elevating finish_texture from 4/10 to 7/10 and style_fidelity from 5/10 to 8/10)

- rubric.style_fidelity: 8/10 — painted ochre earth/paver ground textures, #130016-outlined barrels/bananas/swaths, sunset lighting continuity (s12-s18), and s17 stamp/paper burst closely honor boards/sejarah-nyeleneh/style-board.png v2
- rubric.concept_wow: 8/10 — sharp Indonesian governance satire where every visual punchline pays off cleanly on screen (s04 roller swath, s06 cardboard granary, s11 emerald paint river, s12 sunset puddle sight gag, s13 scroll over ruins, s14 backdrop reveal, s16 outlined ratio stacks, s18 repainting callback)
- rubric.motion_craft: 7/10 — varied opening framing (s01-s05), soaring golden crown (s09 30.20s), unobstructed s17 paper burst, and crisp snap/Dutch-tilt impacts clear the pro bar; minor stiffness remains on mirrored arm poses in s02/s10
- rubric.design_typography: 8/10 — spotless 0% burned-in text in the 1080x1920 video master, bold phone-readable cover typography in exports/thumbnail.png (PANEN PALSU / LUNTUR TOTAL!), and strong foreground hierarchy across all 18 scenes
- rubric.finish_texture: 7/10 — major leap via painted cracked ochre soil, glossy #130016-outlined emerald paint swaths/rivers, stave-textured wooden buckets (s16), warm sandstone paving (s14), and golden sunset lighting
- rubric.sound_sync: 8/10 — -14.04 LUFS / -1.00 dBTP mix with 23.41 dB median vocal-band SNR, 122 BPM pizzicato BGM + 40.6s sunset harmonic pivot, continuous tropical rain patter (s10-s11), broom sweep + rug pop (s15), and 3-beat staccato stat SFX (s16), all 23/23 cues verified within 0.02 ms
- rubric.technical: 8/10 — 1080x1920@30fps clean H.264/AAC master, max 141 draw calls (<= 150), bit-identical seek determinism (0 pixel diff), zero lint/DOM-slop/readcheck errors, all prior clipping/transform defects eliminated

- [pass] hook-frame: s01 0.03s (f1) opens immediately on kinetic emerald painting action (roller, barrels, guards, widening outlined emerald swath; starburst + droplets by 0.43s) paired with high-contrast phone-readable exports/thumbnail.png
- [pass] pictures-alone: with narration muted, all 18 beat frames across proof-sheet-1.jpg and proof-sheet-2.jpg clearly tell the complete chronicle in order from green paint staging through rain collapse, sunset sight gag, archive spin, carpet analogy, physical stat towers, stamp slam, and repainting finale
- [pass] event-density: every scene advances a distinct visual action or state change (widening emerald swath in s01, Pendopo decree in s02, Patih grin + sprinting guards in s03, 4 distinct rapid props in s04-s07, escalating failures in s09-s11, and distinct comedic visual payoffs in s12-s18)
- [pass] motion-variety: opening repetition eliminated (s01 foreground wide road -> s02 Pendopo medium -> s03 side snap-zoom -> s04 low ground-level close-up roller -> s05 angled macro trunk -> s06 3/4 orbit -> s07 high 3/4 crowd -> s08 tracking carriage -> s09 crash-zoom -> s10 tilt-up -> s11 Dutch-tilt -> s12 low puddle -> s13 medium dolly -> s14 elevated orbit -> s15 interior cutaway -> s16 low courtyard -> s17 Dutch-tilt tower -> s18 symmetrical crane pull-back)
- [pass] subject-scale: foreground subjects and props fill usable phone height across all 18 scenes (s01 roller/barrels/swath lower 55%, s02 Raja + scroll centered, s03 Patih >50%, s04 roller + swath filling frame, s08 carriage full width, s12 banana + boot + puddle foreground, s13 Patih + scroll centered, s16 ratio stacks lower 65%)
- [pass] ear-test: native listening of proof-mix.mp3 (0:00-1:14.9) confirms crystal-clear deadpan Indonesian delivery, zero spoken tags or mispronunciations, and unambiguous actor/pronoun resolution without visuals
- [pass] cold-open-antah-barata-hook: opens on kinetic motion at s01 0.03s with zero greeting/intro/title card; sentence 1 anchors Antah Barata inside 1.5s, finishes at 4.763s (<= 5.5s), and lands the ironic reversal immediately
- [pass] systemic-allegory-no-defamation: targets performative inspection bureaucracy strictly through fictional Antah Barata institutions (raja, Patih, arsip istana, jawatan cat tahan hujan), naming zero real officials, parties, or agencies and mocking zero victims
- [pass] clause-to-action-visual-translation: all 18 scenes translate every spoken clause 1-to-1 into concrete physical action (s01/s04 emerald paint over dry earth, s02 decree scroll, s07 raised uniform flags, s11 melting emerald paint river, s12 sunset puddle banana, s18 guards repainting mud green)
- [pass] rapid-visual-inventory: s04-s07 deliver 4 crisp 1-to-1 rapid inventory cuts (1.73s / 1.43s / 1.93s / 2.37s aligned to spoken rhythm) with distinct props and zero backdrop fatigue
- [pass] escalating-systemic-failures: Failure 1 (s09 28.97s-30.20s snapped wooden banana + starburst + soaring golden crown) escalates into Failure 2 (s10 34.40s tropical downpour + s11 37.40s/39.33s melting emerald paint river + cardboard granary slam) and absurd Waterproof Paint Bureau (s17)
- [pass] sunset-pivot-and-deadpan-sight-gag: smooth sunset cross-dissolve (s12 40.63s) into apricot sky + indigo cast shadows + warm BGM harmonic pivot paired with s12 42.60s deadpan floating yellow wooden banana in emerald puddle beside Raja's boot and s13 47.40s smug Patih archive scroll over ruins
- [pass] modern-analogy-and-physical-stat: s15 57.50s lands everyday living-room carpet-sweeping cutaway analogy (with broom sweep + pop SFX) and s16 63.10s physicalizes 100L paint & 200 wooden bananas as outlined 3D barrel/banana towers dwarfing 1 burlap seed sack with synced 3-beat drop SFX
- [pass] rich-nusantara-3d-and-volumetric-characters: painted-texture Nusantara 2.5D-in-3D toon diorama (THREE.NoToneMapping, #130016 outlines on architecture/props/buckets/bananas/swaths, tinted shadows, Z-buffer DoF), volumetric 2D cutout characters (zero stickmen), and 48-figure InstancedMesh crowd (s07)
- [pass] dynamic-motion-snap-camera-and-impact-fx: anticipation-action-overshoot rigs, whip-tilt crash-zoom (s09), whip-pan (s08), Dutch-tilt jolts (s11, s17), synchronized 3D particle + text-free 2D comic impact FX (s01, s09, s11, s15, s17)
- [pass] clean-frame-and-ironic-button: 0% burned-in captions, titles, badges, or HUD chrome across all 24 frames, clean open top sky on eye-level shots, closing on absurd official fix (s17) and ironic Antah Barata button with symmetrical sunset crane pull-back (s18 71.00s-74.50s), F6/9 musical resolve, zero hard CTA

- P0 · t=37.4s · s11 missing melting emerald paint river → replaced transparent decals with deterministic 3D #130016-outlined emerald paint swath & melting puddle river groups · fixed
- P0 · t=42.6s · s12 broken sunset pivot & unreadable foreground geometry → rebuilt hero sunset sight gag around centered shimmering emerald puddle, camera-facing yellow wooden banana cluster, and paint-splattered royal boot · fixed
- P0 · t=14.7s · s04 unreadable painted grass & Candi Bentar reuse → switched to low ground-level diagonal tracking close-up showing pushing guard, full oversized roller, emerald swath, and flying droplets over cracked ochre soil · fixed
- P0 · t=20.2s · s07 broken floor-mat flags behind empty-handed villagers → added 48 instanced upright wooden flagpoles and outlined crimson-gold waving pennants held above shoulder height at high 3/4 procession angle · fixed
- P0 · t=63.1s · s16 un-outlined raw primitives & missing drop SFX → textured wooden-stave emerald paint buckets + #130016 inverted-hull instanced outlines on buckets & bananas + synced bucket/banana/sack staccato SFX · fixed
- P0 · t=0.0-13.8s · s01-s03 opening repetition, tiny scale & missing props → tightened s01 foreground scale + roller/swath, moved s02 to unobstructed Pendopo terrace with oversized red-sealed decree scroll, tightened s03 side snap-zoom onto Patih + sprinting supply guards · fixed
- P0 · t=67.0s · s17 starburst covering Patih face & weak paper burst → offset starburst to desk stamp contact (x=0.62, y=0.72), elevated Patih behind desk, and enlarged outlined red-seal exploding 3D decree sheets across sunset sky · fixed
- P1 · t=30.2s · s09 crown trajectory clipped sideways & dry stage → clamped airborne crown arc cleanly inside sprite (-118) above Raja's head over glossy green puddles · fixed
- P1 · t=23.6s · s08 un-outlined occluded carriage & generic chime → built outlined crimson-gold Kereta Kencana unobstructed in foreground and swapped to crisp whip-pan whoosh · fixed
- P1 · t=34.1-40.6s · s10-s11 missing rain ambience → added continuous ducked procedural tropical rain-patter.wav bed fading cleanly into s12 sunset · fixed
- P1 · t=54.4s · s14 frame clipping, sterile grey grid floor & cold sky jump → moved guards cleanly outside frame (x=±3.85), replaced floor with warm painted sandstone courtyard, and warmed s14/s16 sky continuity · fixed
- P1 · t=47.4-74.5s · s13 small scroll, s15 missing broom SFX, s18 idle guards → enlarged s13 crimson-sealed scroll, added broom-sweep.wav in s15, and placed twin paint rollers in s18 guards' hands actively repainting green swath · fixed
