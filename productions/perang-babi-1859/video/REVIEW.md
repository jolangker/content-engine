# Delivery Review — Perang Babi 1859 (`perang-babi-1859`)

- **Board:** `sejarah-nyeleneh` (`editorial v1 / visual v1`)
- **Contract:** `productions/perang-babi-1859/CONTRACT.json` (`1080×1920`, `30 fps`, `55–75 s`, `14–38` scenes, `0%` burned-in text, `-15.5` to `-13.0 LUFS`, `<= -0.5 dBTP`)
- **Proof artifact reviewed:** `productions/perang-babi-1859/video/verification/proof.mp4` (v3, `71.00 s`, `1080×1920`, `30.0 fps`, `-13.87 LUFS`, `-1.31 dBTP`)
- **Independent reviewer:** Fresh-context subagent (`research`, role: `Independent Film Reviewer`, conversation `728162ff53ba1450cca64e775afea032`)
- **Release verdict:** **`APPROVE FOR DELIVERY RENDER`** (Composite Jury Average: **`8.34 / 10.0`**, **16/16** judged rules `[pass]`, **0** open P0 blockers)

## Gate record

composition_sha256: 3f622610a94e3db1540b0e1d86d7759b48c42d5e77916008deeb024ee2143354
independent_review: subagent
listening: agent
weakest_shot: s18 (62.7s), blue border flag on island peg partially crosses Kaiser Wilhelm I's chin/mouth while waist tucks behind the table map mound
wow_upgrade: s09 (27.9s) and s16 (55.4s), upgraded flat bay/army cuts with 3 colossal inked protruding 3D warship cannon barrels looming over Pickett's tent plus all 5 British warships, massed 461-scale troops, 14 cannons, and a deadpan foreground pink pig

- rubric.style_fidelity: 8.4/10 — uniform #130016 ink outlines across cabins, plank crate, legged wooden tables, tent, boats, warships, cannon, and map; restored #C6BA77 straw-meadow vs #BC6626 curving road palette, white waterline foam, and deep #424A83 indigo sunset cast shadows in s12-s13
- rubric.concept_wow: 8.5/10 — overhanging 3D warship cannon muzzle over Pickett's tent (s09 27.9s), furious broom-waving neighbor mob across crooked fence (s15 50.6s), all 5 warships + massed troops + 14 cannons vs 1 deadpan foreground pig (s16 55.4s), sunset potato/feather sight gag (s13 42.3s), and Union Jack monument ironic button (s19 66.5s-70.2s)
- rubric.motion_craft: 7.9/10 — varied shot scales and camera angles across s01-s09 (diagonal road drift, over-fence straw close-up, hillside establishing, rifle line, plank crate two-shot, tight handcuffs CU, diagonal beach landing, wide bay, low-angle cannon reveal), macro s13, top-down s14 map, and crane pull-back s19
- rubric.design_typography: 8.8/10 — strict 0% burned-in captions, titles, badges, or HUD chrome across all 24 frames (dom-lint.json 0 fails); clean top-30% sky clearance including s19 Union Jack finial below the platform UI zone
- rubric.finish_texture: 8.1/10 — cel-shaded toon dioramas with braced plank crate & landing dust puffs (s05), legged wooden tables (s11/s17/s18), picnic platter & bunting (s17), grass tufts (s07), crisp hull wakes/shoreline foam, and inked cannon/plinth silhouettes
- rubric.sound_sync: 8.2/10 — compliant -13.87 LUFS / -1.31 dBTP, natural deadpan Indonesian narration (22.17 dB median vocal-band SNR, 0.025s momentary masking), and 23/23 matched SFX cues at 0.0s offset across 11 unique assets including bespoke cork-pop, mug-clink, wood-gavel, and whoosh-soft
- rubric.technical: 8.5/10 — 1080x1920@30fps, hyperframes lint 0 errors/0 warnings, dom_lint 0 fails, threejs-audit passed (0 seek-identity pixel diff at 24.8s & 68.5s, max 148 <= 150 draw calls, 16,466 <= 500k tris, 0 page errors), and zero leg/sack/sprite clipping

- [pass] hook-frame: Frames 01 (0.1s) & 02 (1.8s) establish opposing troops on a diagonal curving terracotta road and straw meadow with the pink pig trotting across leaving dust puffs, clean top sky margin, and 0% text
- [pass] pictures-alone: All 19 scenes read cleanly muted including s05 grounded gold sack slam (08), s06 giant handcuffs (09), s09 overhanging cannon muzzle (12), s11 cliff smoke puff + clinking mugs (14-15), s14 bank puppets extending claim bars (18), s15 broom-waving mob (19), and s16 5 warships + army + cannons + lone pig (20)
- [pass] event-density: 19 brisk scenes across 71.0s with active intra-scene kinetic beats and 23 frame-synced SFX hits including the overhauled s15 neighbor mob escalation
- [pass] motion-variety: Varied camera angles and shot scales across consecutive scenes (diagonal road s01-s02, over-fence CU s02, hillside s03, rifle medium s04, crate two-shot s05, tight handcuffs s06, elevated beach s07, wide bay s08, low cannon reveal s09, macro s13, top-down map s14, crane pull-back s19)
- [pass] subject-scale: Strong vertical-phone readability across all 19 scenes, including enlarged s06 handcuffs (09) and s14 river-bank puppets (18)
- [pass] ear-test: Compliant -13.87 LUFS / -1.31 dBTP, crisp deadpan narration, 23/23 frame-synced SFX across 11 unique assets (cork-pop, mug-clink, wood-gavel, whoosh-soft), stop-time hook dip, sunset bridge, and F6/9 cadence resolve
- [pass] cold-open-absurdity-hook: s01-s02 (01-04) opens on kinetic motion at frame 0 and lands the 12-word deadpan reversal at 4.981s (<= 5.5s) with instant shocked O-face snap and potato-chomping pig
- [pass] clause-to-action-visual-translation: Every spoken clause maps 1-to-1 to concrete physical action (s05 sack slam, s09 overhanging cannon, s11 cliff puff & mug clink, s15 broom mob, s16 461 troops + 5 ships + 14 cannons + pig, s18 gavel + border flag)
- [pass] rapid-visual-inventory: Beat 3 (s05-s08, Frames 08-11) executes 4 crisp 1.85-2.74s escalating inventory cuts with outlined props and clear physical silhouettes
- [pass] escalating-comedic-failures: Beat 4 (s09-s11, Frames 12-15) lands Pickett camping under warship cannons, frantic uphill trench digging, and British cliff shelling while officers clink mugs together
- [pass] sunset-pivot-and-sight-gag: s12-s13 (Frames 16-17) smoothly cross-dissolves via whoosh-soft into warm apricot sunset + deep #424A83 indigo cast shadows paired with the rolling potato and drifting feather landing on the silent bronze cannon
- [pass] modern-analogy-and-physical-stat: s15 (Frame 19) visualizes the backyard fence-post neighbor mob waving brooms, and s16 (Frame 20) physicalizes 5 British warships, 461-scale troops, and 14 cannons contrasted against 1 deadpan foreground pig
- [pass] clean-cinema-frame: Verified 0% burned-in captions, titles, badges, or HUD chrome across all 24 inspected frames and dom-lint.json (g5_fails: 0, readcheck_fails: 0)
- [pass] tier-b-25d-in-3d-look: Consistent Three.js cel-shaded toon stage with #130016 BackSide/EdgesGeometry ink outlines, THREE.NoToneMapping, #C6BA77 straw-meadow vs #BC6626 road contrast, waterline foam, #424A83 sunset shadows, articulated 2D cutout puppets, and InstancedMesh crowds
- [pass] verified-history-deadpan-id: Every historical date, figure, troop count, and quote (1859, Lyman Cutlar, George Pickett, 64/461 troops, 5 warships, Rear Admiral Robert Baynes, 12-year joint occupation, Kaiser Wilhelm I 1872) is verified in SOURCES.md and narrated in conversational deadpan Indonesian
- [pass] ironic-button-no-hard-cta: s17-s19 (Frames 21-24) resolves pragmatically and closes on the Union Jack monument symmetrical crane pull-back and clean musical cadence resolve with zero like/follow/subscribe CTA

- P0 · t=0.0-71.0s · audio loudness · v1 proof measured -12.35 LUFS exceeding contract max -13.0 LUFS → calibrated #narration data-volume to 0.78 and #bgm to 0.28 in video/index.html yielding -13.87 LUFS / -1.31 dBTP · fixed
- P0 · t=0.0-71.0s · 3D toon style · v1 architecture/tables/ships lacked bold #130016 ink outlines, meadow grass contrast, and angled daylight shadows → added BackSide ink shells in addBoxEdges, portrait curving road over #C6BA77 straw meadow, waterline foam, legged tables, and angled daylight sun (15, 11.5, -5.5) · fixed
- P0 · t=14.6-17.2s · s05 sack & s02/s04 legs · v1 gold sack floated mid-air and Cutlar feet clipped near frame edge → grounded gold sack onto braced wooden plank crate with dust puffs at p=0.40 and adjusted s02/s04 camera margins · fixed
- P0 · t=26.6-29.4s · s09 warship cannons · v1 lacked looming cannon threat over Pickett's tent → added 3 colossal inked 3D protruding warship cannon barrels overhanging Pickett's camp (`heroCannons` mode) · fixed
- P0 · t=32.4-36.3s · s11 cliff blast & toast · v1 missed visible cliff explosion puff and physical mug clink → added expanding cliff smoke cloud + 3D foamy clinking mugs and bespoke `mug-clink.wav` SFX · fixed
- P0 · t=49.0-52.3s · s15 modern analogy · v1 backyard fence lacked the spoken "pasukan sekampung" broom mob → rebuilt s15 with crooked backyard plank fence and 48 instanced broom-waving neighbors swarming from both sides · fixed
- P0 · t=52.3-56.9s · s16 physical stat · v1 showed only 2 warships and unaligned ranks → framed all 5 British warships in bay, massed U.S. troops, 8 bold cannons + dropping artillery, and foreground deadpan pig within 148 draw calls · fixed
- P0 · t=60.7-64.5s · s18 Kaiser staging · v1 Kaiser waist clipped through plain box → replaced with legged wooden table, map tray, gold/cobalt border flag peg, and bespoke `wood-gavel.wav` knock · fixed
- P1 · t=0.0-71.0s · SFX authenticity · v1 reused generic/duplicate SFX assets → synthesized 4 bespoke diegetic cues (`cork-pop.wav`, `mug-clink.wav`, `wood-gavel.wav`, `whoosh-soft.wav`), removed duplicate `whoosh.mp3`, and verified 23/23 cues at 0.0s offset across 11 unique SHA-256 hashes · fixed
- P1 · t=62.7s · s18 border flag · blue border flag on island peg crosses Kaiser's chin/mouth slightly while Pickelhaube, gavel, map, and joke remain cleanly readable → minor non-blocking framing note recorded as weakest_shot · open

## Automated Verification Receipts (v3 `proof.mp4`)

| Check | Command / Receipt | Result |
| --- | --- | --- |
| HyperFrames Lint | `npx hyperframes lint productions/perang-babi-1859/video` | **Pass** (`0 errors, 0 warnings`) |
| DOM Anti-Slop & Readcheck | `video/verification/dom-lint.json` (`dom_lint.py`) | **Pass** (`g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: 3f622610a94e3db1540b0e1d86d7759b48c42d5e77916008deeb024ee2143354`) |
| Three.js Deterministic & WebGL Budget | `video/verification/threejs-audit.json` (`threejs.md#6`) | **Pass** (`seek_identity max_pixel_diff: 0` at `24.8s` & `68.5s`, `max_calls: 148 <= 150`, `max_triangles: 16,466 <= 500,000`, `page_errors: []`) |
| Sound Design Export Verification | `video/verification/sound-design-export.json` (`sound_design.py --export`) | **Pass** (`23/23` cues at `0.0s` offset, `0.55–0.99` similarity, median vocal-band SNR `22.17 dB`, severe masking `0.025 s`, `11` unique asset hashes) |
| Broadcast Loudness (FFmpeg `loudnorm`) | Measured on `video/verification/proof.mp4` | **Pass** (`-13.87 LUFS`, true peak `-1.31 dBTP`, target `-15.5..-13.0 LUFS`, `<= -0.5 dBTP`) |
| Visual Contact Sheets | `video/verification/proof-sheet-1.jpg`, `proof-sheet-2.jpg` (`24` frames) | **Pass** (Author + independent fresh-context subagent verified all 24 frames) |
| Native Mix Listening | `video/verification/proof-mix.mp3` (`71.0 s`) | **Pass** (Listened natively end-to-end by both author and independent reviewer) |
