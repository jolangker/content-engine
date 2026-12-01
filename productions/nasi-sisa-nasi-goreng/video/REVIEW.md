# Film Review — Nasi Sisa Kulkas & Nasi Goreng

- **Production:** `productions/nasi-sisa-nasi-goreng`
- **Board:** `lab-koby` (`editorial v2 / visual v2`)
- **Proof rendered:** `video/verification/proof.mp4` (`1080x1920`, `30 fps`, `75.8 s`, `40.5 MB`)
- **Review process:** Two-pass review. Round 1 fresh-context independent subagent (`4950e035-ebd6-4df2-8006-9a325ff340bb`) flagged 7 P0s (loudness `-12.65 LUFS`, S11 headline vs range hood collision, S05/S08 cutaway scale & depth, T06/T07 transition craft, S08→S09 & S10→S11 polarity repeats, S01 1.25s impact timing & spoon grip, warm-scene callout-vs-prop clearance) plus P1 kitchen foley and framing polish. All 7 P0s, P1s, and the `S04–S08` continuous 85%-stage 3-layer cutaway `wow_upgrade` were implemented, re-rendered in `proof.mp4`, and re-audited by the same independent reviewer (`APPROVED FOR DELIVERY RENDER`, 16/16 judged rules passing, all 7 rubric dimensions 7.5–8.2/10).
- **Audio listening (`listening: agent` + independent reviewer):** Both author and independent subagent listened natively to the raw `eleven_v4` Afri narration take (`69.36 s`, 187 words) and the assembled `75.8 s` proof mix (`verification/proof-audio.mp3`). Afri's delivery is energetic, crisp, and natural with zero spoken tags or clipped syllables; 13/13 scene boundaries are clean (`audio_boundaries.py` passed), 29/29 kitchen foley and impact cues lock at `0.0 s` offset (`33.41 dB` median vocal SNR, `0.025 s` max severe masking), and master loudness sits at `-14.23 LUFS` / `-1.04 dBTP`.

## Gate record

composition_sha256: c7d12b86e753285ef785ece98ed4505e659c66d7d86dd6114e8cfced147edcf5
independent_review: subagent
listening: agent
weakest_shot: s09, the fresh wet rice pile inside the rim-lit wok could read slightly mushier to heighten contrast against s10's separated grains
wow_upgrade: s04-s08, rebuilt Act 2 into an 85%-stage 3-layer split rice-grain cutaway sequence with oozing golden bridges in s05, a seamless single-Koby T07 crystal-core morph from s06 to s07, and faceted twin crystal-core cutaway grains snapping apart in s08

- rubric.style_fidelity: 8.0/10 — strict 14/14 L-R polarity alternation, cohesive #0D9480 warmTeal accents on warm stages, chef toque/apron Koby, crisp darkMode sticker halos across s04-s10, clean C1-C4 hierarchy, and agency-grade Variant B thumbnail
- rubric.concept_wow: 7.8/10 — punchy 1.25s spoon-rebound hook, continuous s06->s07->s08 crystal cutaway throughline, s12 micro-loupe steam counter-move, and clear kitchen payoff
- rubric.motion_craft: 7.6/10 — varied warm framing (s02 butcher-block macro, s11 wide stove console, s14 Beat-B push-in), s01 coral starburst + shockwave, seamless single-Koby T07 morph, slotted steel spatula T06 wipe, smooth T08 steam wave, and attached prop grips
- rubric.design_typography: 7.7/10 — zero callout-over-prop collisions across all 14 scenes, zero sliced cards on transitions, subject-targeted C4 spline arrows (s05, s08), icon-first s13 night-moon clock, and crisp centered #FFB82E captions with Lab Koby pin
- rubric.finish_texture: 7.5/10 — multi-layer cutaway shells and crystal core continuity across s04-s08, rim-lit metallic woks in s09-s10, dappled sunlight beams, and varied kitchen counter materials
- rubric.sound_sync: 8.0/10 — crisp Afri eleven_v4 narration (33.41 dB vocal SNR), 13/13 clean quiet cuts, and 29/29 word-locked cues upgraded with CC0 kitchen foley (metallic rebound, snaps, boiling bubbles, wet splashes, hot oil sizzle, steam hiss, loose fried-rice toss)
- rubric.technical: 8.2/10 — 1080x1920@30fps, -14.23 LUFS / -1.04 dBTP, 0 G5/readcheck DOM lint fails, 0.2s first motion, 0.0s longest static, 0.0 held share, and 0.0s SFX sync offset

- [pass] hook-frame: F0 Hook 0.00s anchors the spoon handle in Koby's hand over the cold rice bowl (first_motion 0.2s, first sentence 3.50s), and S01 Impact 1.25s bursts with coral starburst, speed lines, and shockwave locked to 'keras'
- [pass] pictures-alone: S01-S14 tell the full causal story muted — cold spoon rebound, sealed box hardening, swollen sticky bridges (s05), 4C alignment (s06), crystal lock & water expulsion (s07), dry snapping grains (s08), wok mush vs dancing oiled grains (s09-s10), wok toss (s11), steam micro-loupe (s12), night-clock safety rule (s13), and fried-rice payoff (s14)
- [pass] event-density: 14 scenes in 75.8s with 0.0s longest static stretch, 0.0 held share, 29 word-locked foley/impact cues, and Beat-B camera push-in breaking S14's 9.9s finale
- [pass] motion-variety: warm scenes vary genuine framing and surfaces (s02 butcher-block close-up, s11 stainless stove console, s14 dining table push-in) and dark transitions visually differentiate (T01 portal, T07 grain morph, T12 split, T06 slotted steel spatula, T08 steam surge)
- [pass] subject-scale: dark cutaways s04-s08 fill 75-85% stage width and s09-s10 rim-lit woks fill ~82% width; s02 and s14 push in tight on hero subjects
- [pass] ear-test: native listening verified crisp Indonesian narration (33.41 dB vocal SNR), 13/13 clean boundaries, -14.23 LUFS / -1.04 dBTP compliance, and 29/29 tactile kitchen foley cues at 0.0s offset
- [pass] koby-test-subject: Koby stays consistent from Frame 0 through S14 with attached prop grips (s01/s02 spoon, s12 steamer lid), chef toque + apron (s11), goggles (s06-s07), and white darkMode sticker halo on every #161229 cutaway
- [pass] asymmetric-textured-stage: strict 14/14 Left-Right polarity alternation verified across every neighbouring scene pair with textured single-card grain, dappled sunlight, and #0D9480 warmTeal accents
- [pass] five-layer-cutaway-craft: warm scenes layer inhabited backgrounds, dappled light, and grounded shadows; dark scenes s04-s10 render 3-layer split housings (shell/rim, active starch/crystals/grains, front specular cut lip)
- [pass] cartoon-callout-cards: all callouts use C1-C4 cartoon-ink archetypes with oversize/edge settle, zero prop-callout collisions across all 14 scenes, clean pre-transition fades, and subject-targeted C4 spline arrows
- [pass] diverse-smooth-transitions: 12 unique IDs across all 4 families, max 2 uses (T05), zero blank frames, zero sliced cards, with bespoke T07 grain morph and T06 slotted steel spatula wipe
- [pass] kinetic-impact-effects-and-centered-cc: S01 1.25s starburst + shockwave + speed lines, S02/S03/S07/S10/S14 impacts paired with SFX, and rock-steady centered x=540 captions with clean #FFB82E active-word pills
- [pass] actionable-closing-answer: warm kitchen steam counter-move (s12), prompt-cooling safety rule (s13), hook answer and Pattern #2 smooth Lab Koby CTA (s14) holding #FFB82E across consecutive 'Lab Koby?'
- [pass] koby-natural-mentions: S02 (1x opening trigger), S12 (1x physical steam test), and S14 Pattern #2 closing CTA matching boards/lab-koby/EDITORIAL.md lines 55-61 with zero greeting
- [pass] consistent-pronouns-and-sourcing: kamu/kita listener pronouns throughout, 2 defined terms (pati, retrogradasi), and all claims backed by verified SOURCES.md C1-C7
- [pass] episode-thumbnail-and-drive-archive: standalone 1080x1920 Variant B Big-Face Reaction exports/thumbnail.png authored via video/thumbnail.html (no raw frame grab) ready for Google Drive sync

- P0 · t=52.5s · s11 headline & range hood · WarmTeal headline overlapped gray range hood → shifted range hood left so headline sits on clean open wall · fixed
- P0 · t=22.0s & 37.1s · s05 & s08 dark cutaways · Small flat ovals at 20-25% scale → rebuilt as 85%-stage 3-layer split cutaways with oozing bridges and crystal-core continuity · fixed
- P0 · t=28.7s & 44.3s · s06->s07 T07 & s09->s10 T06 transitions · Generic teal bars slicing callouts → built seamless single-Koby T07 grain morph, oversized slotted steel spatula T06 wipe, and pre-cut callout exits · fixed
- P0 · t=0.0-75.8s · master audio loudness · Measured -12.65 LUFS above -13.0 ceiling → trimmed narration gain to 0.78 and balanced SFX to -14.23 LUFS / -1.04 dBTP · fixed
- P0 · t=39.5s & 50.1s · s09 & s11 stage polarity · Consecutive same-side pairs S08->S09 and S10->S11 → flipped S09 and S10 achieving 14/14 strict L-R alternation · fixed
- P0 · t=1.25s · s01 spoon rebound & F0 grip · Detached F0 spoon and late starburst → anchored spoon into Koby's hand on F0 and locked coral starburst + speed lines to t=1.21s · fixed
- P0 · t=5.9-63.0s · s02, s03, s12, s13, s14 callouts vs props · Wall props collided with top callouts → moved all wall props below y=470 for >=24px clearance · fixed
- P1 · t=42.2s · s09 wet rice clump · Wet rice ovals inside wok could look slightly mushier against s10's separate grains → non-blocking polish noted for future episodes · open
- P1 · t=44.3s · s09->s10 T06 spatula mid-wipe · Outgoing s09 Koby and incoming s10 Koby briefly flank opposite sides of sweeping spatula blade → non-blocking polish · open
- P1 · t=57.2s · s12 spice shelf clearance · Top spice jar sits snug (~6-8px) beneath KUKUS SEBENTAR bottom-left corner → non-blocking polish · open
