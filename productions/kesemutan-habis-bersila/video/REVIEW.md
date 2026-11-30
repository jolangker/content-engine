# Review — Kesemutan Habis Bersila (draft proof v8)

- **Version reviewed:** `verification/proof.mp4` (draft render of the current composition), `1080×1920 @ 30 fps`, `85.37 s`, 14 canvas scenes + captions, 36 SFX cues, one Afri `eleven_v4` narration take (`78.16 s` source, `85.37 s` placed with 13 editorial pauses).
- **Author pass (Devin, the authoring agent):** `hyperframes check` ok (0 errors; only info-level canvas notes), `dom_lint` passed (14 scenes, g5 0, readcheck 0), local frame sheets at every word cue and transition midpoint, plus 1 fps proof sheets ([proof-sheet-1..4](verification/sheets/)), [transition midpoints](verification/sheets/transition-midpoints.png), [word-cue frames](verification/sheets/word-cue-frames.png) and 34 review frames in `verification/review-frames/`.
- **Independent pass:** `subagent` — a fresh-context host sub-agent (vision-capable, read-only) given only the judged rules, `SCRIPT.md`, `STORYBOARD.md` and the review sheets/frames. It reviewed proofs v2, v3, v4, v5, v6, v7 and v8; the author fixed its notes between rounds. On v8 it cleared the delivery render ("Clear for the delivery render: YES"), all 16 judged rules passing, no P0. An earlier non-vision sub-agent pass that could not open images was discarded.
- **Post-review change (metadata only):** after the v8 review, `timing.json` scenes gained an explicit `end` key (= start + duration) required by the gate; the bundled `assets/episode.js` changed only by that key, so the composition hash moved from `d4cfc6d8…b184` to `adc4c7c3…5145` with identical frames, audio placement and cue times (audio_boundaries 13/13 and sound_design checks re-passed).
- **Listening:** `unavailable` — neither this session nor the sub-agent can take audio input natively. Objective substitutes: faster-whisper `medium` ASR of the raw take matched the script word for word with no spoken delivery tags (heard "Koby" as "Kobi", "macet" as "macek", "peraba" as "praba" — phonetic near-misses, unconfirmed by ear); `audio_boundaries --export` 13/13 quiet cuts; `sound_design --export` 36/36 cues at 0.0 s offset, median vocal-band SNR 37.41 dB, longest severe masking 0.075 s; proof −14.66 LUFS, −0.95 dBTP.

## Creative calls

- Storyline: symptom (rising from bersila) → false guess (kehabisan darah, stamped X) → X-ray dive → squeeze (weight block with Koby on it) → oxygen/energy power-down → signal stall → "disconnected phone line" numbness → release + BZZZT → random skin-fibre firing → needle swarm = parestesia → calm wave → counter-move on the tikar → answer + Lab Koby CTA. Alternatives not built: a pure myth-flip opening ("bukan kehabisan darah") and a result-first opening (see EPISODE.md hook options).
- Captions are a single canvas sub-composition on the global clock; the final caption group is held to the last frame so "Lab Koby" stays pinned in `#FFB82E`.
- Episode-local kit tweaks (board kit copy in `src/kit.js`, board files unchanged): caption word gap 18 → 30 px, grain alpha +33 %, callout body copy 24/25 → 28/29 px, final caption hold, warm rim on antenna stalks over dark stages.

## Gate record

composition_sha256: adc4c7c375c70e400f4e44c1f94f3a1aba0c64b9f3892a3c516672bb9d175145
independent_review: subagent
listening: unavailable
weakest_shot: T02 pull-back midpoint (~54.3s), the translucent S10 skin card over an oversized S11 Koby reads as a double exposure rather than a literal pull-back
wow_upgrade: T02, shrink the S10 skin card into a small screen held by the S11 brain while S11 starts at its final framing (0.7s expo.out), making the pull-back literal

- rubric.style_fidelity: 7/10 — Koby on-model in every scene, warm lesehan room strong at 74–85s, S08 sneaker matches his shoe language; dark cross-sections still mostly uniform-weight bands (46.5s)
- rubric.concept_wow: 7.5/10 — S08 phone-line gag (C-handset, coiled nerve cord snipped at a red X, "tuuut..") lands at 39.8–41.6s, plus BZZZT (49s), the S06 power-down (28–32s) and the TAHAP 01/02 pair
- rubric.motion_craft: 7/10 — impacts land on the words, single-Koby transitions, S14 starts on the left third; T02 midpoint (54.3s) is a messy double exposure
- rubric.design_typography: 7/10 — clear C1–C4 hierarchy, body copy ~32–35 px ("berat & susah digerakin" 39.8s), rope no longer crosses TAHAP 01 (46.5s); no standout type moment beyond BZZZT!
- rubric.finish_texture: 7/10 — stone wash + halftone + crack on the sneaker (39.8s), consistent hatch and grain on dark stages; dry-brush streaks faint at 46.5s
- rubric.sound_sync: 7.5/10 — −14.66 LUFS / −0.95 dBTP, 36/36 cues on their words, zap now has a low-end thump (8.16s); no dial-tone SFX for the "tuuut" gag
- rubric.technical: 7.5/10 — 1080×1920@30fps, no clipping, doubled characters or rig errors; only the T02 double exposure remains

- [pass] hook-frame: frame 0.0 shows Koby rising from the cushion in a starburst with speed lines under the legible "Kaki Mati, / Lalu Nyetrum?" headline
- [pass] pictures-alone: with captions covered the beats read in order — numb leg/zap (1–9s), X on the blood drop and X-ray (13–14s), squeeze (23–27s), power-down (28–32s), cut phone line (39–41s), BZZZT (49s), needle leg (54–59s), calm wave (60–63s), counter-move (64–73s)
- [pass] event-density: every scene has its own state change, e.g. S08 "tuuut.." grimace (39.8s) → drop on "berat" with spiral eyes (41.6s); S09 grey → amber pulses → cyan (46–48s)
- [pass] motion-variety: neighbours alternate framing/movement — S06 macro hold, S07 medium, S08 wide hold, S09 close lift, S10 macro pan, S11 medium, S12 wide, S13 warm wide, S14 medium
- [pass] subject-scale: S08 leg + sneaker span the width (39.8s), S09 cross-section spans y≈590–1400 (46.5s), S12 monitor full width (60–63s)
- [pass] ear-test: "dia" resolves to Koby (S02) and to the nerve (S05), kamu/kita pronouns consistent, S13 steps fully spoken
- [pass] koby-test-subject: Koby physically rises from bersila at 0.0s and stays on-model in every cutaway (grimace 39.8s, dizzy 41.6s, strain 46.5s, grin 74–85s), antenna rims visible on dark stages
- [pass] asymmetric-textured-stage: polarity alternates (Koby left/sneaker right 39.8s; Koby left/clock right 61.5s; Koby left third/table right 77.5s); grain, hatch and halftone on every card
- [pass] five-layer-topic-detail: warm scenes carry window, curtain, picture, shelf, cabinet, tikar, low table with teh/gorengan/kerupuk; dark scenes are multi-part cutaways with active flows (S05/S12 ~80–90 %, others ~70–75 %, reviewer tolerance noted)
- [pass] cartoon-callout-cards: only C1–C4 cards (SARAF, KEGENCET, OKSIGEN SERET, SINYAL MACET, MATI RASA, TAHAP 01/02, PARESTESIA, BEBERAPA MENIT, CARA KOBY, BUKAN MATI, LAB KOBY); no UI boxes, monospace or counters
- [pass] diverse-smooth-transitions: midpoints confirm T05, T09, T03, T04, T01, T07, T06, T10, T08, T02, T12, T11, T05 — all 4 families, T05 ×2 never back-to-back
- [pass] kinetic-impact-effects-and-centered-cc: hits on buckle (0.36s), "nyetrum" (8.16s), "Ternyata" (13s), "ketindih" (23.4s), "berat" (41.3s), "bzzzt" (49s), "mati" (76s) with matched SFX; captions centred at x=540 with the amber pop
- [pass] actionable-closing-answer: counter-move on the tikar 64–73s (ghost X at 70–72s), BUKAN MATI answers the hook (77–79s), "tes di Lab Koby?" held in amber through 85.37s with the LAB KOBY ribbon; ACCOUNTS.json empty so no handle
- [pass] koby-natural-mentions: Koby named in S02 (~5s), S13 (~66s) and the S14 "Lab Koby" CTA; no greeting
- [pass] consistent-pronouns-and-sourcing: kamu/kita only; saraf (SARAF card 18s) and parestesia (PARESTESIA card 56s) explained; claims map to SOURCES.md C1–C8
- [pass] episode-thumbnail-and-drive-archive: exports/thumbnail.png is a freshly authored 1080×1920 Variant B big-face cover (teal starburst, shocked Koby, grey numb leg, BZZZT! stamp, 2-line headline in the 1:1 crop); Drive sync runs at content_package

### Findings history (independent reviewer notes, author fixes)

- P0 · t=83.7–85.4s · s14 closing caption expired before the end → final caption group held to the last frame · fixed (v3)
- P0 · t=36.9/61.0s · s07/s12 trace boxes read as banned dark UI boxes → cartoon-ink heart-monitor prop · fixed (v3)
- P1 · t=58.0s · s11 needle target unreadable → whole Koby + giant leg in his ink style + 44 needles · fixed (v4–v6)
- P1 · t=41.3s · s08 numb foot read as stone pillar → leg along the floor, Koby sneaker, phone-line gag · fixed (v6–v8)
- P1 · t=30.0/36.9s · bare micro-labels → removed · fixed (v3)
- P1 · t=49.0s · BZZZT! undersized, then clipped → resized inside frame · fixed (v4)
- P1 · t=0–4.4s · hook headline too small → 80 px with impact pop · fixed (v3)
- P1 · t=28.4–33.6s · s06 static (event-density fail) → power-down gag (pump stall, + charges leave, bubbles 6→1, canister flip, pfft) · fixed (v5)
- P1 · t=43.1s / 21.4s · T10 / T04 double Koby → rig Kobys hidden during the push/track · fixed (v4/v5)
- P1 · t=39.8/56.0s · three-legged Koby → stick leg hidden on the giant-leg side · fixed (v6)
- P1 · t=46–48s · s09 empty top / Koby crop / rope through head / rope over card → larger cross-section, TAHAP 01 card, rerouted rope · fixed (v6–v8)
- P1 · all dark stages · flat finish → halftone band, hatch, inked brains, dry-brush + halftone on cross-sections, bokeh removed · fixed (v4–v7)
- P1 · export · loudness −12.89 LUFS → narration 0.78, SFX ×0.82 · fixed (v5: −14.82 → v8: −14.66 LUFS)
- P1 · t≈54.3s · T02 pull-back reads as a double exposure · open (polish; reviewer cleared delivery)
- P1 · t=39–42.5s · s08 C-handset half-reads as a horseshoe magnet · open
- P1 · t=39.2–42.5s · s08 "tuuut" bubble has no dial-tone SFX · open
- P1 · t=46–48s · s09 cross-section bands still flat at phone size · open
- P1 · t≈80.0s · s14 BUKAN MATI ribbon shrinks out next to the window · open

## Kept warnings and limits

- `hyperframes check` info notes `canvas_covered` / `canvas_content_at_edge` are expected for full-frame canvas scenes.
- True peak −0.95 dBTP is inside the contract ceiling (−0.5 dBTP); the reviewer suggested −1.5 dBTP for transcode headroom (not required by the contract).
- Sound was measured, not heard (`listening: unavailable`).
