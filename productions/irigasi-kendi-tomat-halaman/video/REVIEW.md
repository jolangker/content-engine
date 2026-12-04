# Delivery Review — `irigasi-kendi-tomat-halaman`

- **Production:** `productions/irigasi-kendi-tomat-halaman`
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Format:** `1080×1920`, `30 fps`, 1× `104.5 s` → delivered at `1.25×` (`83.58 s`, `-14.03 LUFS`, `-0.93 dBTP`)
- **HyperFrames Check:** `ok: true` (0 lint/runtime/layout/contrast/craft/audio errors; 28/28 contrast pass; 599/599 craft samples pass)
- **DOM Lint (`verification/dom-lint.json`):** `passed` (`g5_fails: 0`, `readcheck_fails: 0`)
- **Audio Listening (`describe_audio`):** Single-take ElevenLabs `eleven_v4` Pribs (`5g0yKK2JwTRka0IG61Hh`), `102.191 s`, zero leaked delivery tags, clean pacing, zero glitches, zero BGM.
- **Independent Jury Review (fresh-context session `e315a871ab6742218107badd18b32bcf`):**
  - **Round 1:** Flagged 4 P1 defects (rain passing through underground clay in `s06`/`thumbnail.png`, unannounced second pot at Frame 4, undersized macro cutaways in `s02`/`s08` + missing pouring jug, floating sky price-tag string & thumbnail badge clipping keeper's head).
  - **Author rebuild:** Clipped rain strictly above soil (`y <= OLLA_SEAM + 4`), rendered both pots consistently from Scene 1 onward, pushed `Camera2D` to 2.38× (`s02`) & 2.46× (`s08`) macro cutaways with tilted watering jug pouring onto taut cloth strainer, added cantilevered wooden signpost + nail anchoring the sky price tag (`s10`), and adjusted `thumbnail.png` headline & sunny right half.
  - **Round 2:** **APPROVED — 19/19 judged rules PASS, 0 P0, 0 P1, mean 8.64 / 10 (all >= 8.3).**

## Gate record

composition_sha256: e795a2a99ada1751ad5bd296a008bab24b6a3b33cc23c7c8e3bcc35499eab488
independent_review: subagent
listening: agent
weakest_shot: s08 initial build had wide framing and small filter cloth (resolved in Round 2 with 2.46× macro cutaway and pouring jug)
wow_upgrade: s02/s08/s10, pushed Camera2D to 2.38×/2.46× single-pot macro cutaways with pouring jug + taut cloth strainer, clipped rain strictly above soil surface, anchored s10 sky price tag to a cantilevered wooden signpost nail, and ensured 2-pot continuity from Scene 1 onward

- rubric.style_fidelity: 8.8/10 — consistent 2-pot continuity from 0.5s to 104.25s, rain clipped cleanly above soil in 55s and thumbnail.png, crisp lineless 2.5D cut-paper diorama
- rubric.concept_wow: 8.4/10 — macro cutaways in 17.5s (active seepage halo) and 74.5s (pouring jug + taut cloth strainer trapping sediment) give the 7 physical fixes strong visual payoff
- rubric.motion_craft: 8.3/10 — true 2.38× (17.5s) and 2.46× (74.5s) macro push-ins create clear shot-scale contrast against wide shots while preserving yard landmarks
- rubric.design_typography: 9.0/10 — 92.5s price tag hangs cleanly from cantilevered wooden signpost nail with zero occlusion of 10 kg scale/basket; thumbnail.png yellow badge clears keeper head cleanly
- rubric.finish_texture: 8.6/10 — zero underground rain streaks in 55s and thumbnail.png; porous terracotta rim, moisture halos, and sediment particles read cleanly at macro scale
- rubric.sound_sync: 8.5/10 — verified single-take eleven_v4 Pribs (102.191s), 36 organic board SFX cues, zero BGM, -14.03 LUFS, -0.93 dBTP
- rubric.technical: 8.9/10 — 1080×1920@30fps, 104.5s 1× / 83.58s 1.25×, zero hyperframes check errors, dom_lint passed (0 G5 / 0 readcheck fails)

- [pass] hook-frame: `contact-sheet.jpg` `0.5s` opens on bare soil with keeper burying both glazed pots (`<=1.0s`), crisp 2-line cover title, first sentence `8.081s`, `"Tapi"` `8.161s`
- [pass] pictures-alone: `storyboard.png` and `contact-sheet.jpg` read cleanly on mute across all 7 fixes, macro strainer pour (`74.5s`), harvest scale (`92.5s`), and dusk wide closing (`102.5s`)
- [pass] event-density: 17+ distinct construction, failure, repair, stability, and harvest events span `104.5s` 1× across 11 scenes with 599/599 craft samples passing
- [pass] motion-variety: distinct wide → 2.38× macro → medium → close pan → pull → wide → push → 2.46× macro → wide pull → medium-wide harvest → dusk pull-out cadence (max push streak 1)
- [pass] subject-scale: macro cutaways (`17.5s`, `74.5s`) fill 65–75% width with active terracotta pot/strainer interaction; wide shots keep yard landmarks and clear captions
- [pass] ear-test: `describe_audio` listening on `narration.mp3` confirms clear Indonesian `kamu` narration, zero leaked tags/glitches, `-14.03 LUFS`, `-0.93 dBTP`
- [pass] build-first: `SCRIPT.md` matches 4-slot hook on bare soil (`0.5s`), first sentence `8.081s` (`<=10s`), `"Tapi"` `8.161s` (`<=12s`), wilting leaves visible
- [pass] shortfall-before-fix: 7 distinct problem-improvement rounds (`s02`–`s08`, 8.5–10.1 s each) with varied Indonesian transitions and on-screen tests
- [pass] same-system: banana palm, fence, hills, tiled house, and both buried pots persist from `0.5s` through `104.25s` with all 7 upgrades retained
- [pass] final-job: `s09` (`79.201s`–`86.401s`) demonstrates completed capped, mulched, drained, staked, filtered system thriving through sun and rain before harvest
- [pass] income-scene: `s10` (`92.5s`) weighs `10 kg` ripe tomatoes beside completed bed with wooden-signpost-anchored tag `10 kg × Rp9.800 / ≈ Rp98.000 / estimasi harga pasar Jatim Des 2026`
- [pass] event-map: both glazed pots are introduced from Scene 1 (`0.5s`) onward with every finished component brought in on screen
- [pass] closing-lines: `s11` congratulates the built garden and closes with `"Habis ini, apa lagi yang mau kamu bikin di halaman?"` without intro or follow CTA
- [pass] closing-signature: `"bikin di halaman?"` stays yellow (`#FFD44D`) through `104.25s`, `@bikindihalaman.id` fades in beneath caption, standalone T1 `exports/thumbnail.png` delivered separately with no end card
- [pass] diorama-cutaway: lineless 2.5D cut-paper planes, 4-value soil strata, layered shadows, 3-layer split cutaway pots, and 2-bone IK keeper across all scenes
- [pass] reframing: `>=60 px` clearance above `y=1380` captions, zero static holds `>3s`, varied shot scales, never 3 consecutive push-ins
- [pass] living-world: 5-plane parallax, clouds, swaying foliage, OKLCH weather/dusk transitions, rain clipped strictly above soil surface (`55s`), calm deep clay behind captions
- [pass] event-sfx: 36 frame-aligned organic board SFX cues with zero BGM, clearly audible and subordinate to narration
- [pass] vessel-scale: `contact-sheet.jpg` `17.5s` (2.38×) and `74.5s` (2.46×) deliver true 65–75% macro cutaways while keeping backyard landmarks visible
- P1 · t=55s · s06 rain · underground rain streaks → clipped rain strictly to `y <= OLLA_SEAM + 4` and sunlit `thumbnail.png` · fixed
- P1 · t=0.5s · s01–s04 pots · unannounced second pot at Frame 4 → introduced both pots from Scene 1 onward · fixed
- P1 · t=17.5s/74.5s · s02/s08 macro · undersized macro cutaways & strainer → pushed to 2.38×/2.46× macro with pouring jug & cloth strainer · fixed
- P1 · t=92.5s · s10/thumbnail · floating tag string & badge clip → added cantilevered wooden signpost nail and raised thumbnail headline · fixed
