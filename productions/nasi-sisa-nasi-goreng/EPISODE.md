# Nasi Sisa Kulkas & Nasi Goreng

## Brief and execution

- **slug:** `nasi-sisa-nasi-goreng`
- **topic:** Why leftover cooked rice turns hard and loose (*pera*) overnight in the fridge—and why that exact texture makes better fried rice (*nasi goreng*): fresh gelatinized starch and leached surface amylopectin make hot rice soft and sticky; refrigeration (~4 °C) drives starch **retrogradation** (chains realign into ordered crystals and expel/migrate water), making grains firm and less sticky so they stay separate and coat evenly with oil/seasoning in a hot wok; reheating with steam melts retrograded amylopectin bonds to soften it again, plus prompt refrigeration and single thorough reheating for food safety.
- **topic_selection:** `user` — user selected Topic #5 from the 10-topic shortlist on 2026-11-30, satisfying the `--automation=after-topic` human activation checkpoint.
- **pillar rotation:** Previous Lab Koby episode `kesemutan-habis-bersila` was Pillar A; this episode rotates to **Pillar B — Everyday Kitchen, Household & Micro-Science** (next rotation: Pillar A).
- **board:** `lab-koby` (`approved`, `editorial v2 / visual v2`)
  - Editorial direction: [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md)
  - Visual specification: [frame.md](../../boards/lab-koby/frame.md)
  - Board contract snapshot: [CONTRACT.json](CONTRACT.json) (`editorial v2 / visual v2`, SHA-256 `f7b9bcaf42a94a951a7f771e7718626e0d6b401aeadc1bc58c5a7957bd37e016`, validated via `episode_qa.py --contract productions/nasi-sisa-nasi-goreng`). No episode-specific overrides.
- **purpose:** Short-form Indonesian motion explainer (Pillar B) turning a classic Indonesian kitchen curiosity (*nasi kulkas keras → nasi goreng pera*) into clear molecular causality, with Koby as physical test subject across warm kitchen scenes and dark `#161229` 3-layer rice-grain/starch cutaways.
- **audience:** Curious general Indonesian short-form viewers; immediate household recognition + memorable *retrogradasi* visual mechanism + practical kitchen counter-move (steam to soften + safe cooling).
- **format:** Portrait `1080x1920`, `30 fps`, `1.0x`; Lab Koby v2 Bold TV-Toon Ink + Zine Risograph Halftone (`MarkKit` + `MotionKit`), `darkMode: true` Koby on `#161229` dark cutaways, 3-layer split housings, C1–C4 callouts (`27px+`, oversize/edge settle, zero `scale(0)`), T01–T12 cross-composited transitions, cartoon impact effects, centered kinetic captions (`[64, 1585, 952, 155]`), plus fresh Variant B `exports/thumbnail.png`.
- **duration_target:** `55–90 s`, `12–16 scenes`.
- **language:** Conversational lively Indonesian, `kamu`/`kita` only; `Koby` in 3rd person (`3×`: S02, S12, S14 `Lab Koby`); 2 terms (`pati`, `retrogradasi`) immediately explained.
- **audio:**
  - Narration: `use` — ElevenLabs `eleven_v4`, board voice Afri (`6jwMWfN6lKRW2Q3BIOsz`, [AUDIO.json](../../boards/lab-koby/AUDIO.json)).
  - SFX: `use` — metallic spoon rebound, pops, crystal chimes, sizzles, steam whoosh, bass impacts locked to measured word/motion times.
  - BGM: `null` (board contract).
- **requested_endpoint:** `drive_upload` (full default run, no `--until`; includes post-completion Git commit and PR handoff to `main` once `drive_upload` completes and all quality gates + independent review pass).
- **publishing_targets:** `[]` — inherited full (empty) account list from [boards/lab-koby/ACCOUNTS.json](../../boards/lab-koby/ACCOUNTS.json) (`SHA-256: ed47631cd263ef00891c0b5efbd208032f972cc1fb520b34fcd284a75cb68090`) on 2026-11-30.
- **execution_policy:** `automation`
- **automation_after:** `topic`
- **automation_state:** `active` (activated on 2026-11-30 by user selecting Topic #5: *"Kenapa nasi sisa semalam di kulkas jadi keras dan pera — tapi justru pas buat nasi goreng?"*)
- **human_review:** `none for subsequent work`
- **pre_render_authorization:** `delegated by the user's --automation=after-topic instruction`
- **independent_review route:** host fresh-context subagent (`subagent`) before delivery render.
- **unresolved_inputs:** None.

## Topic selection & overlap check

- **Overlap check:** Checked against every production in `TRACKER.json` and all folders in `productions/`, including the 4 completed `lab-koby` episodes (`pedas-dan-air-putih` capsaicin/TRPV1, `kopi-dan-utang-kantuk` caffeine/adenosine, `popcorn-biji-bandel` kernel steam pressure vessel, `kesemutan-habis-bersila` nerve compression paresthesia) and the board pilot (onion enzyme/sulfur tears). None covers cooked rice starch retrogradation, cooling-driven recrystallization, or fried-rice wok physics. Distinct mechanism (molecular chain realignment & water expulsion at 4 °C) and fresh kitchen-fridge-to-wok visual journey.
- **Shortlist & decision:** Presented 10 lightweight candidates (7 Pillar B + 3 Pillar A); recommended #1 (*kerupuk melempem*), user selected **#5 (*nasi sisa kulkas & nasi goreng*)**.
- **Research:** Complete — [SOURCES.md](SOURCES.md) (S1–S10 verified via NCBI PubMed E-utilities & UK FSA GOV.UK; claim map C1–C7; editorial boundaries recorded).

## Hook options (2026-11-30, delegated under active `--automation=after-topic`)

### Option 1 — Question inside a moment *(RECOMMENDED · SELECTED)*
- **Mechanism:** Everyday puzzling contrast inside a live physical moment.
- **Spoken (10 words, ~3.88 s):** *"Kenapa nasi kulkas jadi keras, tapi pas buat nasi goreng?"*
- **Frame 0:** Warm sunlit kitchen with open fridge glow on the right; Koby (left third) already mid-scoop stabbing a metal spoon into a bowl of overnight chilled rice. At `0.3 s` the spoon *TING!* rebounds off the stiff mound with comic starburst + damped camera shake; by `2.5 s` Koby stares baffled as a fried-rice thought puff hints at the culinary twist.
- **On-screen:** `KERAS, TAPI JUARA?` (top-right, coral accent bar) + centered captions.
- **Appeal / promise:** Instant Indonesian kitchen recognition ("nasi kulkas keras" + "nasi goreng juara"), names both halves of the paradox cleanly within 4 s; fulfilled by gelatinization/leaching (C1–C2), 4 °C retrogradation (C3–C4), wok oil-coating & texture payoff (C5), steam counter-move (C6), and safety rule (C7).

### Option 2 — Myth flip first
- **Mechanism:** Counter-intuitive myth correction.
- **Spoken (10 words, ~3.88 s):** *"Nasi kulkas keras bukan cuma kering, tapi patinya jadi kristal."*
- **Frame 0:** Sealed rice container on counter with a coral X over a drying fan icon while crystal sparks glint inside a rice grain.
- **On-screen:** `BUKAN CUMA KERING!`
- **Appeal / promise:** Punchy myth correction, but gives away the crystal answer before the viewer wonders why and leaves the fried-rice payoff implicit until later.

### Option 3 — Result / kitchen spectacle first
- **Mechanism:** Outcome-first culinary contrast.
- **Spoken (10 words, ~3.88 s):** *"Rahasia nasi goreng pera ternyata ada di nasi sisa semalam."*
- **Frame 0:** Koby tossing golden loose fried rice in a smoking wok with a glowing fridge door behind him.
- **On-screen:** `RAHASIA NASI GORENG PERA`
- **Appeal / promise:** High food appeal, but frames it like a cooking tip rather than Koby's signature physical curiosity trigger (hard spoon-bouncing rice).

- **Selected:** **Option 1** — `agent` choice under delegated authorization (`--automation=after-topic`), not human approval. Reason: pairs Koby's strongest immediate physical slapstick beat (spoon bouncing off hard fridge rice at `0.3 s`) with the exact two-sided question the user selected, lands the turn (*"Padahal, ditutup rapat pun tetap kaku!"*) by ~13 s, and pays off directly in S11–S14.

## Script check (v1, [SCRIPT.md](SCRIPT.md), 2026-11-30)

- **Spoken words & budget:** `191 words`. `episode_qa.py --budget` for Afri (`6jwMWfN6lKRW2Q3BIOsz`, 3 measured productions, `2.58 wps`, `words_for_range: [135, 221]`): `191 / 2.58 = 74.0 s` speech, `~78.5 s` film — **fits** `55–90 s` cleanly with margin on both sides.
- **First sentence:** `10 words` → `~3.88 s` (`<= 5.0 s`) — **pass**.
- **Selected hook three parts:** Option 1 above (spoken line, Frame 0 spoon rebound at `0.3 s`, on-screen `KERAS, TAPI JUARA?`).
- **Cold read:** Read the pure-narration block alone without headings or visuals. Listener pronoun is `kamu`/`kita` only (S14); mascot `Koby` introduced naturally in S02, tested in S12, and closed with `Lab Koby` in S14. Repair made during drafting: explicitly named `nasi sisa` in S13 (*"cepat dinginkan nasi sisa ke kulkas"*) so the food-safety subject resolves cleanly after S12's steaming beat. **Result: pass.**
- **Contract judged rules (script-relevant):**
  - `[pass] koby-test-subject`: S01 Frame 0 Koby physically jamming spoon into hard fridge rice; Koby present across all warm and `#161229` dark cutaway scenes (`darkMode: true` on S04–S10).
  - `[pass] asymmetric-textured-stage`: alternating Left/Right polarity planned across all 14 scenes (S01 L → S02 R → S03 L → … → S14 R).
  - `[pass] five-layer-cutaway-craft`: warm inhabited kitchen/stove/fridge/dining scenes (S01–S03, S11–S14) + 3-layer split rice-grain/starch/wok cutaways at 80–90% occupancy (S04–S10).
  - `[pass] cartoon-callout-cards`: strictly C1–C4 cartoon-ink callouts (`27px+`, oversize/edge settle) + accent-bar headlines.
  - `[pass] diverse-smooth-transitions`: 13 seams planned across all 4 families (`T05, T09, T01, T04, T03, T07, T02, T12, T06, T08, T10, T11, T05` — 12 unique IDs, max 2 uses `T05 ×2`, zero back-to-back repeats, `max_push_streak <= 2`).
  - `[pass] kinetic-impact-effects-and-centered-cc`: impact starbursts + damped camera shake planned at S01 spoon rebound, S03 X stamp, S07 crystal lock, S10 oil coat burst, S14 eureka payoff; centered captions `[64, 1585, 952, 155]` throughout.
  - `[pass] actionable-closing-answer`: S11 wok payoff + S12 steam counter-move + S13 safe-handling rule + S14 hook answer & Pattern #2 smooth closing CTA weaving consecutive `Lab Koby` (no like/follow/subscribe).
  - `[pass] koby-natural-mentions`: `3×` natural mentions (S02, S12, S14 `Lab Koby`), zero channel greeting.
  - `[pass] consistent-pronouns-and-sourcing`: `kamu`/`kita` only; 2 defined terms (`pati`, `retrogradasi`); all factual claims mapped to verified `SOURCES.md` C1–C7.

## Visual storyboard (v2, 2026-12-01 — verified)

- **Artifacts:** [video/STORYBOARD.md](video/STORYBOARD.md) (14 frames, measured `75.80 s`), [video/boards/storyboard.html](video/boards/storyboard.html), [video/boards/storyboard.png](video/boards/storyboard.png) (`6,739,393 bytes`, 45 images loaded, 0 broken, 0 console errors), 14 stills in `video/boards/stills/`, 31 change-over-time poses in `video/boards/poses/`.
- **Checks:** `storyboard_lint.py --strict` **passed** (`14` frames, `max_push_streak: 2`, `text_dominated_share: 0.0`, 0 errors/warnings). `episode_qa.py --stage storyboard` **passed** (`video/verification/quality-gate-storyboard.json`, `disclose: []`).
- **Visual inspection (agent-verified under `--automation=after-topic`):** Caught and fixed spoon specular clip outline, rice-bowl shadow hatching, wok cutaway scale, then upgraded `S04–S08` to 85%-stage 3-layer split cutaways, shifted all kitchen wall props below `y=470` for zero callout collisions, and verified 14/14 L↔R polarity alternation.

## Audio (v1, 2026-12-01)

- **Transport & take (one):** `elevenlabs_api`, model `eleven_v4`, board voice Afri (`6jwMWfN6lKRW2Q3BIOsz`, `board_config`), raw take `video/.media/audio/voice/narration-b0b107315248a8cd95fa.mp3` (`request_sha256: b0b107315248a8cd95fa849c23d2e2be06fa97233c9966045b5a803b9a727c54`, `69.36 s`, `187` aligned words, `2.70 wps`).
- **Boundary placement:** `video/tools/place_narration.py` via maintained `audio_boundaries.place` + `normalize_after_placement` → `video/assets/audio/narration-placed.wav` (`75.800 s`, `2274` frames at 30 fps, `0.15 s` pre-roll, 13 quiet editorial pauses `0.32–0.45 s`, `1.45 s` tail). `audio_boundaries.py` passed **13/13** on both preflight and final export.
- **BGM:** `none` (board contract `bgm: null`).
- **SFX:** `use` — **29** word-and-motion-locked cues in `video/sound_design.json` across 9 bundled `media-use` SFX + 6 workspace CC0 kitchen foley files (`scale-chain`, `pvc-snap`, `water-bubbles`, `water-splash`, `pellet-scatter`, `rain-shower`). Verified on final export via `sound_design.py --export`: **29/29** cues at `0.0 s` offset, `median_vocal_band_snr_db: 33.41 dB`, `longest_severe_masking_s: 0.025 s`.
- **Listening (`listening: agent`):** Both the raw Afri take and the final proof mix (`verification/proof-audio.mp3`) were listened to natively by both author and independent reviewer: lively Indonesian delivery, zero spoken tags or clipped syllables, crisp kitchen foley balance.

## Production, independent review & quality gates (v2, 2026-12-01)

- **Composition & checks:** `video/index.html` + `compositions/s01.html..s14.html` + `compositions/captions.html` + `assets/episode.js` (`composition_sha256: c7d12b86e753285ef785ece98ed4505e659c66d7d86dd6114e8cfced147edcf5`). `hyperframes check --json`: `0` errors, `0` warnings across `597` samples. `dom_lint.py`: **passed** (`14` scenes checked, `0` G5 anti-slop fails, `0` readcheck fails).
- **Independent review (`independent_review: subagent`):** Fresh-context subagent (`4950e035-ebd6-4df2-8006-9a325ff340bb`) ran two passes recorded in [video/REVIEW.md](video/REVIEW.md). Round 1 surfaced 7 P0s (loudness `-12.65 LUFS`, S11 range-hood collision, S05/S08 cutaway scale, T06/T07 transition craft, S08→S09 & S10→S11 polarity repeats, S01 1.25s starburst timing & F0 spoon grip, wall-prop clearance) plus kitchen foley upgrades. After full v2 polish + `S04–S08` 85%-stage 3-layer cutaway `wow_upgrade`, Round 2 returned **APPROVED FOR DELIVERY RENDER** (`16/16` judged rules `[pass]`, `0` open P0s, all 7 rubric dimensions `7.5–8.2/10`, avg `7.83/10`).
- **Quality gates:**
  - `storyboard`: **passed** (`video/verification/quality-gate-storyboard.json`, `disclose: []`)
  - `verification`: **passed** (`video/verification/quality-gate-verification.json`, `disclose: []`)
  - `export`: **passed** (`video/verification/quality-gate-export.json`, `disclose: []`)
- **Preview server lifecycle:** No HyperFrames preview server started; `build_storyboard.py`, `dom_lint.py`, and `export-thumbnail.py` shut down ephemeral in-process HTTP servers in `finally`.

## Export, content package & Google Drive upload (2026-12-01)

- **Delivered local artifacts:**
  - Master video: [exports/nasi-sisa-nasi-goreng.mp4](exports/nasi-sisa-nasi-goreng.mp4) (`87,750,355 bytes` / `83.7 MB`, `1080×1920`, `30 fps`, `75.8 s`, `-14.23 LUFS`, `-1.04 dBTP`, `first_motion_seconds: 0.2 s`, `longest_static_seconds: 0.0 s`, `held_share: 0.0`, SHA-256 `2b77b32205d7479a3b584c08af6f5a843b2546c7af1a92d7be31092011dfbef7`) — rendered under delegated authorization (`--automation=after-topic`).
  - Fresh Variant B thumbnail: [exports/thumbnail.png](exports/thumbnail.png) (`3,029,461 bytes`, `1080×1920`, authored via `video/thumbnail.html` + `boards/lab-koby/export-thumbnail.py`).
  - Content package: [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (platform-neutral Indonesian titles, copy-ready caption, hashtags, editorial keywords, cover reference, verified delivery metadata; `ACCOUNTS.json` empty `[]`).
- **Google Drive upload (`drive_upload: complete`):**
  - **Folder URL:** https://drive.google.com/drive/folders/1y-6gcTtE_jOfGCxBHiAAWgM09dod_wlq
  - **Folder ID:** `1y-6gcTtE_jOfGCxBHiAAWgM09dod_wlq`
  - **Remote path:** `lab-koby/nasi-sisa-nasi-goreng`
  - **Synced at:** `2026-11-30T17:53:04Z` (`env_source: doppler`, `uploaded: 3, updated: 0, skipped: 0`)
  - **Synced files & MD5:**
    - `nasi-sisa-nasi-goreng.mp4` (`87,750,355 B`, MD5 `3caa79c35de1998010502087cbcf8c40`, action `uploaded`)
    - `thumbnail.png` (`3,029,461 B`, MD5 `e34ba69c3bef6a8b7c4a0bc631ca02c5`, action `uploaded`)
    - `CONTENT_PACKAGE.md` (`3,932 B`, MD5 `6199b6eda6be987c427efd6f67a6a68a`, action `uploaded`)

## Next action

Complete! Deliverables are verified and uploaded to Google Drive for manual platform publishing; finish with Git archive commit and PR handoff to `main`.
