# Review — Popcorn dan Biji Bandel (draft proof v1)

- **Version reviewed:** `verification/proof.mp4` (draft render of the current composition), `1080×1920 @ 30 fps`, `77.5 s`, 14 scenes, 74 SFX cues, single Afri `eleven_v4` narration take (`76.08 s` placed).
- **Author pass:** Devin, the authoring agent, inspected the frames, transitions and captions in the review sheets [review-beats-1.jpg](verification/review-sheets/review-beats-1.jpg) and [review-beats-2.jpg](verification/review-sheets/review-beats-2.jpg), plus 13 seam strips `verification/review-sheets/review-seam-01..13.jpg`.
- **Independent pass:** `human` — the user approved this exact version at the final-preview checkpoint on 2026-11-29 ("approve"), covering `verification/proof.mp4` and composition `4990beac…0597`. No sub-agent or worker reviewed it.
- **Listening:** **unavailable.** This session cannot take audio input natively, so nobody has heard the take or the mix yet. Objective substitutes recorded below: faster-whisper ASR content check, boundary quietness, cue matching and vocal-band masking.

## Gate record

composition_sha256: 4990beac685222e7bddf021b3f176e27a3f8567be4a56ecfecd644694c450597
independent_review: human
listening: unavailable
weakest_shot: s07, the water-molecule macro relies on molecule speed and a single bulging wall; it reads as "busy" rather than as rising pressure until the gauge moves at ~32.5s
wow_upgrade: s07, let the hull wall visibly flex inward/outward on each molecule hit (0.12s spring per hit) and tint the field from cyan to hot amber as the gauge climbs, so the pressure build reads without the dial

- [pass] hook-frame: frame 0 already shows Koby in goggles holding the lid over a pan erupting with popcorn; the first picture change is at 0.2s, the lid-slam starburst lands at 0.25s, and the first sentence "Kenapa selalu ada biji jagung bandel yang nggak mau meletus?" ends at 3.05s under `SI BANDEL NGGAK MELETUS?`
- [pass] pictures-alone: the frames alone tell the causal chain: lone kernel (s01) → others pop (s02) → timer guess crossed out (s03) → hull ring (s04) → starch + 14% water (s05) → steam trapped by flames (s06) → >100°C + rising gauge (s07) → jelly (s08) → 180°/9× rupture (s09) → foam sets white (s10) → 2× ruler (s11) → cracked hull leaking (s12) → pricked kernel doesn't pop (s13) → answer card (s14)
- [pass] event-density: every scene has 3–4 visible beats locked to spoken words (cues in timing.json), e.g. s03 timer tick 0.8–2.3s → X stamp on "Ternyata" 10.9s → magnifier on "rahasianya" 11.8s; longest_static_seconds 0.0
- [pass] motion-variety: 13 seams use T05, T09, T01, T07, T04, T03, T08, T10, T06, T02, T12, T11, T05; shot labels never repeat back-to-back (storyboard_lint max_push_streak 2)
- [pass] subject-scale: dark cutaways fill 80–90% of the usable stage (s04 kernel 820×1160, s05 1100×1500 macro, s06 760×1060, s09 700×980, s12 700×980); warm scenes keep Koby and the pan at ≥ 1/3 of the frame width
- [pass] ear-test: script cold read passed (EPISODE.md); medium-model ASR of the take matches the script (e.g. "Kenapa selalu ada biji jagung bandel…", "Di sekitar 180 derajat… duar") with no spoken delivery tags
- [pass] koby-test-subject: Koby is physically in frame 0 lifting the lid (0.0s), stays in every cutaway (knocks the hull at 17.3s, pokes the jelly at 37.1s, shoves the frame at 37.9s) with the same rig and dark-mode rim
- [pass] asymmetric-textured-stage: polarity alternates scene to scene (s01 Koby left/pan right → s02 Koby right/pan left → s03 kernel left/Koby right …); grain, halftone and vignette come from finishTexturedCardFrame on every frame; nothing is centred except captions
- [pass] five-layer-topic-detail: warm scenes carry tiles, utensil rail, kernel jar shelf, counter halftone and cabinets; dark scenes show multi-part kernel cutaways (hull ring, starch granules, germ, water droplets, steam puffs) with 30 fps particle flows
- [pass] cartoon-callout-cards: only C1 (PERIKARP s04, BUSA PATI s10, 2× LEBIH GEDE s11), C2 (s05, s09), C3 (s03, s13) and C4 (s07, s14) plus accent-bar headlines; no neon UI boxes, monospace or counters (dom_lint g5_fails 0)
- [pass] diverse-smooth-transitions: all four families are used (A: T01/T02/T03; B: T04/T05/T06; C: T07/T08/T09; D: T10/T11/T12); T05 is used twice and no ID repeats back-to-back; seam strips show zero blank frames
- [pass] kinetic-impact-effects-and-centered-cc: starburst + shake on the lid slam (0.25s), the kernel pops (s02, s13), the X stamp (10.9s), the knock (17.3s) and the rupture on "duar" (45.26s, 30 px shake + shards + speed-lines), each with impact SFX; captions sit centred at x=540, y=1610 with the amber active word
- [pass] actionable-closing-answer: s13 returns to the kitchen for the pin test (the pricked kernel only hisses while the others pop, 66.1–68.5s) and s14 answers "kulit rapat dan airnya cukup… si bandel udah bocor duluan" with no CTA
- [pass] consistent-pronouns-and-sourcing: listener is `kamu`, joint test is `kita`; 2 terms (perikarp, pati) are defined at first use; every number (14%, 100°, 180°, 9×, 2×, seperdelapan) maps to SOURCES.md C1–C6

## Technical evidence

- `npx hyperframes check --json`: `ok: true`, 0 errors, 0 warnings ([verification/hyperframes-check.json](verification/hyperframes-check.json)).
- `dom_lint.py`: passed, 14 scenes, `g5_fails: 0`, `readcheck_fails: 0`.
- Proof fingerprint: `first_motion_seconds 0.2`, `longest_static_seconds 0.0`, `held_share 0.0`, `integrated_lufs -14.36`, `true_peak_dbtp -1.08`.
- `audio_boundaries.py --export proof.mp4`: 13/13 quiet cuts; loudest export cut −153.5 dBFS ([verification/audio-boundaries-export-v2.json](verification/audio-boundaries-export-v2.json)).
- `sound_design.py --export proof.mp4`: 74/74 cues matched at 0.0 s offset; vocal masking passed (median vocal-band SNR 33.88 dB, longest severe masking 0.025 s) ([verification/sound-design-export-v2.json](verification/sound-design-export-v2.json)).
- ASR content check of the raw take: faster-whisper `small` dropped the first 14.5 s and hallucinated one clause; `medium` on three slices (0–16 s, 26–33.5 s, 53–73 s) matched the script. No spoken delivery tags. ASR heard "bandel" as "Bundle" (a phonetic near-miss, not confirmed as a mispronunciation without listening).

## Findings

- P1 · t=2.9s · s01 · the lid was still covering the lone kernel after the eruption → Koby now lifts the lid up and away to reveal the kernel · fixed
- P1 · t=62.0s · s12 · `NGGAK CUKUP` was clipped at the right safe edge → split onto two lines at 40 px · fixed
- P1 · t=50.9s · s10 · the foam finished setting after the cut, so the crisp-white state never showed → set ramp shortened to 0.7 s, starting on "mengeras" · fixed
- P1 · t=12.6s · s03 · the X stamp covered the C3 title → moved and scaled to the note's right edge · fixed
- P1 · s01/s02/s09/s14 · layered pops sat exactly under louder cues and could not be verified in the export → redundant layers removed and the bucket pops moved after the sparkle · fixed
- P2 · t=29.6–31.5s · s07 · the pressure build reads mostly from the gauge (see wow_upgrade) · open
- P2 · whole film · nobody has listened to the take or the mix; ASR heard "bandel" as "Bundle" · open (disclosed)
