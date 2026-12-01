# Bikin Kolam Lobster Air Tawar di Halaman

## Brief

- **Slug:** `kolam-lobster-di-halaman`
- **Topic selection:** `topic_selection: user`. On 2026-12-01, after receiving a 10-topic lobster shortlist under `--board=budidaya-di-halaman --automation=after-topic`, the user replied `"reproduksi kolam-lobster-air-tawar aja"`, explicitly choosing to re-produce the backyard freshwater redclaw crayfish (*Cherax quadricarinatus*) lined pond episode under the current Revision 12 board (`editorial v10 / visual v6`). The archived Revision 5 episode (`productions/kolam-lobster-air-tawar`) is preserved untouched.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), and [contract](../../boards/budidaya-di-halaman/CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`) and validated with `episode_qa.py --contract`.
- **Audience and POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed as `"kamu"` in casual second-person Indonesian. The viewer is the sole builder/keeper across the episode. Framed strictly as a ~3 m² household backyard setup, never a commercial profit guarantee.
- **Format and runtime target:** Vertical 9:16 (`1080 × 1920`, `30 fps` delivered at `1.25×` from a `24 fps` 1× master). 1× composition window `90.0–112.5 s` (`72.0–90.0 s` delivered at `1.25×`). Separate `exports/thumbnail.png` (T1 Before/After Diagonal Split) delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan (inherited from board contract):**
  - Narration: `use` — board default ElevenLabs voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json) with `eleven_v4`.
  - BGM: `none` for the entire episode per board contract.
  - SFX: `use` — event-locked organic SFX from [board SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json) plus low-gain diegetic yard/rain/bubble beds subordinate to speech.
- **Affiliate mode:** `off` (not requested).
- **Execution and delivery policy:**

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user replied "reproduksi kolam-lobster-air-tawar aja" on 2026-12-01
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: drive_upload
delivery: drive_upload + git_pr_handoff
```

## Destination accounts

Inherited from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and the closing handle cue (`@bikindihalaman.id` from the first listed account); social publishing is manual from the uploaded Google Drive deliverables:

- `instagram`: `@bikindihalaman.id`
- `youtube`: `@bikindihalaman_id`
- `facebook`: `Bangun Di Halaman`

## Overlap check and reproduction rationale

- `productions/kolam-lobster-air-tawar` was produced under Revision 5 (`editorial v5 / visual v2`) with 3 rounds, no income scene, legacy flat 2D styling, and legacy publishing workflow.
- Per explicit user request (`"reproduksi kolam-lobster-air-tawar aja"`), this new production (`kolam-lobster-di-halaman`) rebuilds the topic from scratch to Revision 12 (`editorial v10 / visual v6`): 4-slot hook pattern, 7 distinct single-cause problem–improvement rounds with varied non-repetitive Indonesian transitions, lineless 2.5D cut-paper diorama with 3-layer split cutaways, 2-bone IK keeper, OKLCH weather/time lighting, event-locked organic SFX, sourced December 2025 gross harvest estimate (`3 kg × Rp120.000 ≈ Rp360.000`), T1 Before/After diagonal-split thumbnail, 1.25× export, `CONTENT_PACKAGE.md`, and `drive_upload`.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (claims C1–C9):

1. **Hook — Premature first system (`00:00–00:11`):** Build timber frame in bare yard corner, lay tarpaulin, fill shallow water, stock juvenile redclaw crayfish (`C1`) → next morning crayfish climbs out over folded corner (`C2`).
2. **Round 1 (`00:11–00:20`):** High waterline & corner fold act as ladder → lower waterline (freeboard) & fit smooth inward-angled rim lip → climbing crayfish deflects back into water (`C2`).
3. **Round 2 (`00:20–00:29`):** Midday sun heats shallow tarp pond, agitating crayfish → stretch overhead paranet shade → dappled shade cools water and calms stock (`C3`).
4. **Round 3 (`00:29–00:38.5`):** Week 1 molting crayfish is soft-shelled and attacked on bare liner → lay stacked open-ended PVC pipe shelters across the floor → molting crayfish hides safely (`C4`).
5. **Round 4 (`00:38.5–00:48`):** Heavy rain lifts waterline toward the rim → install mesh-screened overflow pipe below freeboard → excess rainwater drains out while crayfish stay in (`C5`).
6. **Round 5 (`00:48–00:57.5`):** Stagnant bottom water loses dissolved oxygen, pushing crayfish sluggishly to walls → suspend air stone straight from overhead crossbar (off walls so hose cannot be climbed) → fresh oxygen circulates to the floor (`C6`, respects `C2`).
7. **Round 6 (`00:57.5–01:06.5`):** Month 2 sunken pellet residue accumulates between pipes → install screened bottom drain valve at low corner → flush floor sludge cleanly and top up fresh water (`C7`).
8. **Round 7 (`01:06.5–01:15.5`):** Nighttime cat paw prints on open rim and missing stock → fit framed top mesh lid over pond → predators blocked cleanly while airflow stays open (`C8`).
9. **Stable system (`01:15.5–01:22.5`):** Wide proof of all 7 features working together (`C1–C8`).
10. **Harvest & gross estimate (`01:22.5–01:34.5`):** Month 6 drawdown via bottom valve, lift pipes, weigh `3 kg` harvest beside finished pond; world-anchored paper price tag shows `3 kg × Rp120.000 ≈ Rp360.000` (`estimasi harga pengepul / Des 2025`, conservative lower end of detikJatim Dec 2025 Sidoarjo range Rp120.000–Rp150.000/kg, `C9`).
11. **Golden-dusk wide closing (`01:34.5–01:44`):** Pull-out across sunlit-dusk yard with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in.

## Hook options (v1 — delegated selection under active automation)

All 3 options satisfy `EDITORIAL.md#hook-pattern`, `first_sentence_max_seconds <= 10.0 s`, `"tapi"` turn by `<= 12.0 s`, and vary first verb/connector from previous board episode `boks-ternak-jangkrik-halaman` (`rakit` + `habis itu`).

1. **Option 1 — Timber-frame assembly → overnight climbing escape (Recommended & Selected)**
   - **Mechanism:** Hands-on starter assembly immediately disrupted by the signature unexpected crustacean behavior (climbing out overnight via corner folds).
   - **Spoken opening:** `"Kalo kamu susun rangka kayu di sudut halaman, lalu kamu pasang terpal dan lepas bibit lobster, kamu sudah punya kolam lobster. Tapi besok paginya, lobsternya memanjat keluar."` *(First sentence: 21 words, ~8.08 s at 2.6 wps; `"Tapi"` at ~8.4 s.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare yard corner with raw timber posts and folded dark-teal liner; at `0.25 s`, articulated 2-bone IK keeper sets and snaps the corner posts into place.
   - **On-screen line:** Opening cover (`78 px` Bricolage Grotesque 800): **Kolam lobster** / **di halaman sendiri** (`#FFD44D` on line 2), plus progressive `46 px` DM Sans 800 captions from frame 0.
   - **Appeal & promise:** Immediately hooks curiosity with why crayfish escape an open tarp pond, naturally anchoring the viewer's eye on the rim, walls, and floor for all 7 upgrades.

2. **Option 2 — Shallow tarp fill → midday heat stress**
   - **Mechanism:** Thermal stress contrast in shallow backyard water.
   - **Spoken opening:** `"Kalo kamu bentangkan terpal di kotak halaman, kemudian kamu isi air dangkal dan tebar bibit lobster, kamu sudah punya kolam lobster. Tapi pas tengah hari, lobsternya langsung lemas."` *(First sentence: 21 words, ~8.08 s.)*
   - **Frame 0 & `< 1.0 s` motion:** Empty wooden box frame on sunny clay; keeper pulls tarpaulin across within `0.3 s`.
   - **On-screen line:** Cover **Kolam lobster** / **di halaman sendiri** + progressive captions.
   - **Appeal & promise:** Grounded in C3, though midday heat feels more generic to any pond than crustacean climbing.

3. **Option 3 — Bare liner pond → molting cannibalism**
   - **Mechanism:** Early biological conflict (soft-shell attack on bare liner).
   - **Spoken opening:** `"Kalo kamu dirikan bak terpal polos, setelah itu kamu isi air dan lepas bibit lobster, kamu sudah punya kolam lobster. Tapi seminggu kemudian, satu lobster diserang temannya."` *(First sentence: 19 words, ~7.31 s.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare ground with folded liner; keeper raises sides and pours starter water within `0.3 s`.
   - **On-screen line:** Cover **Kolam lobster** / **di halaman sendiri** + progressive captions.
   - **Appeal & promise:** Strong biological hook (C4), but bypasses the immediate Day-1 containment shock (C2).

- **Hook selection:** `hook_selection: auto` (agent choice under active `--automation=after-topic`, not human approval). Selected **Option 1** because overnight climbing is the most visually distinctive first-night crustacean behavior, connects directly to the inward rim lip in Round 1 and overhead-suspended aerator in Round 5, and respects fresh verb (`susun`) + connector (`lalu`) rotation.

## Script check (v1 — agent-verified under active automation)

Drafted [SCRIPT.md](SCRIPT.md) across 11 scenes (17 events) around Hook Option 1 and verified against [CONTRACT.json](CONTRACT.json) and [script-craft.md](../../.agents/skills/shortform-production/references/script-craft.md):

- **Word count & budget (`episode_qa.py --budget 255 --voice 5g0yKK2JwTRka0IG61Hh`):** `255` spoken words; measured Pribs pace `2.6 words/s` → predicted narration `98.2 s`, predicted film `105.5 s`, `fits: true` against `[90, 112.5]` (`words_for_range: [217, 272]`).
- **First sentence timing:** `"Kalo kamu susun rangka kayu di sudut halaman, lalu kamu pasang terpal dan lepas bibit lobster, kamu sudah punya kolam lobster."` — `21 words`, predicted `8.08 s` (`<= 10.0 s` limit); `"Tapi"` at `~8.4 s` (`<= 12.0 s` limit).
- **Selected hook's three parts:** Spoken opening (`27 words`), Frame 0 bare yard corner + `0.25 s` timber-frame assembly, and phone-readable `78 px` Bricolage Grotesque cover (`Kolam lobster / di halaman sendiri`) + `46 px` progressive captions.
- **Cold-read & POV continuity check:** Read all 255 spoken words continuously without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard builder throughout; `"-nya"` and `"mereka"` resolve cleanly to the crayfish or immediately named tank component. Repaired one adjacent connector echo between S2 (`Pas memanjat...`) and S3 (`Pas tengah hari...`) by revising S2 to `Saat memanjat, lobsternya melorot turun.` Confirmed `"Tapi"` appears only once (in S1 hook) while Rounds 2–7 use varied natural cues (`Pas tengah hari`, `Seminggu jalan`, `Begitu hujan deras turun`, `Lama-lama`, `Masuk bulan kedua`, `Suatu malam`).
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner & timber/tarp materials with `<1 s` assembly, `78 px` cover, and `46 px` captions.
  - `[pass]` `pictures-alone`: Ordered visual sub-beats across S1–S11 show the full build, all 7 shortfalls/fixes, harvest drawdown, weighing, and dusk wide view without relying on text.
  - `[pass]` `event-density`: All 11 scenes depict concrete physical actions/state changes with 2–3 sub-beats per scene.
  - `[pass]` `motion-variety`: Shot scale plan alternates across adjacent scenes (`wide -> macro cutaway -> medium-wide -> close cutaway -> wide -> macro cutaway -> medium -> medium-wide -> wide -> medium -> wide pull-out`, max same-shot run = 1 <= 2).
  - `[pass]` `ear-test`: Cold read passed with zero unresolved pronouns or off-screen leaps.
  - `[pass]` `build-first`: Four-slot hook starts on bare ground (`Kalo kamu susun..., lalu kamu pasang..., kamu sudah punya kolam lobster. Tapi besok paginya...`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (~22–23 words / ~8.5–9.0 s each) with varied transitions and 7 distinct triggers.
  - `[pass]` `same-system`: All 7 upgrades remain visible on the same framed tarpaulin pond in one backyard corner through S11.
  - `[pass]` `final-job`: S9 proves the completed system coping cleanly; S10 harvests via the installed bottom drain valve and PVC pipe stacks.
  - `[pass]` `income-scene`: S10 weighs `3 kg` beside the finished pond with world-anchored price tag (`3 kg × Rp120.000 ≈ Rp360.000`, `estimasi harga pengepul / Des 2025`, sourced S8).
  - `[pass]` `event-map`: 17 events carry ~105.5 s 1× runtime; every feature is explicitly installed by `"kamu"`.
  - `[pass]` `closing-lines`: Congratulation + `"Habis ini, apa lagi yang mau kamu bikin di halaman?"` (no intro, no follow prompt).
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` held in `#FFD44D` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png`, no in-video end card.

## Storyboard verification (2026-12-01)

Agent-verified and accepted under active `--automation=after-topic`.

- HyperFrames `0.9.103` initialized once in the empty `video/` folder with `--skip-skills`. [Brief](video/BRIEF.md) · [spec](video/SPEC.md) · inherited [frame](video/frame.md) (board Visual v6, `sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`).
- Plan: [video/STORYBOARD.md](video/STORYBOARD.md), 11 scenes (`s01–s11`), passed `storyboard_lint.py --strict` (`0` errors, `0` warnings, `max_push_streak: 1`, `text_dominated_share: 0.0`). Reconciled to measured `106.333 s` 1× timings (`status: animated`).
- Board: [HTML](video/boards/storyboard.html) and [PNG](video/boards/storyboard.png) (`1760 × 7126`), 11 stills + 36 change-over-time poses (`47/47` images loaded, `Bricolage Grotesque` & `DM Sans` loaded, `pageErrors: []`, `overflowX: false` at `1760 px` and `390 px`). [Browser evidence](video/verification/storyboard-browser.json)
- Gate: `passed` at `--stage storyboard`, `disclose: []`. [Verdict](video/verification/quality-gate-storyboard.json)

## Audio synthesis and sound design (2026-12-01)

- **Transport selected:** `elevenlabs_api` (`narration.py --check-api` succeeded via Doppler/root `.env`, starter tier).
- **Narration:** Single take via `narration.py` (`eleven_v4`, board default **Pribs – Friendly Casual Narration** `5g0yKK2JwTRka0IG61Hh` from `boards/budidaya-di-halaman/AUDIO.json`), `100.24 s`, `256` words, request `649bad8fd42614523d2eb65547feff72a9b19e3bfb99711003e8675be9e12cc7`.
- **Acoustic placement:** [place_audio.py](video/place_audio.py) placed every untouched speech sample across 10 verified quiet scene cuts on integer 30 fps frames (`106.333 s` 1× = `85.07 s` at `1.25×`), `first_sentence_end: 7.48 s <= 10.0 s`, `"Tapi"` turn `7.99 s <= 12.0 s`, S10 completed price-tag hold `3.035 s >= 3.0 s`. [Timing](video/timing.json) · [boundaries](video/audio_boundaries.json)
- **Sound design:** `narration: use`, `bgm: none` (board contract), `sfx: use` — 45 frame-aligned organic CC0/Pixabay cues from `boards/budidaya-di-halaman/assets/sfx/` (`median_vocal_band_snr_db: 35.47 dB`, `longest_severe_masking_s: 0.025 s`). [Sound design](video/sound_design.json)
- **Native listening (`listening: agent`):** Listened natively to the raw Pribs take, both 1× proof mixes, and the delivered `1.25×` mix (`delivered-mix-1.25x.mp3`): zero leaked delivery tags, clear Indonesian delivery, quiet scene seams, and balanced organic SFX subordinate to speech.

## Verification and independent review (2026-12-01)

- **Round 1 independent jury pass (`subagent`):** Identified 8 P0 defects (`s10` underground ground plane, duplicated harvest basket, missing drawdown, pond-blocking price tag; `s09→s10` caption cut bleed; progressive caption centering; `s11` basket covering bottom drain valve; `s04` early pipe drop/SFX & z-order; missing closing frames `101.1–106.3 s`; phone-scale lip/mesh/pellet legibility).
- **Author rebuild:** Rebuilt `s10` grounded on the green grass yard line with visible bottom-valve drawdown, single lifted basket, enlarged dial, and cantilevered open-sky expanding paper tag; fixed caption clamping & sentence-end centered layout; moved `s11` basket to left yard keeping right drain valve visible; resynced `s04` pipes & SFX to `"Kamu susun potongan pipa paralon"` with true tunnel z-order; added cutaway IK arms, bold inward lip, enlarged overflow strainer, clearer pellets & side garden plants, dry sunny `s09` overflow/drain, soft `s11` bubbles, closing audit frames (`102.8/104.6/105.9 s`), and T1 `exports/thumbnail.png`.
- **Round 2 independent jury pass (`subagent`):** **PASS — cleared for delivery render** (`0` P0, `19/19` judged rules `pass`, mean **`8.26 / 10`** across all 7 dimensions: `style_fidelity 8.4`, `concept_wow 8.3`, `motion_craft 7.8`, `design_typography 8.5`, `finish_texture 7.9`, `sound_sync 8.3`, `technical 8.6`; 4 non-blocking P1 polish notes kept open in [REVIEW.md](video/REVIEW.md)).
- **Automated checks & gate:** `hyperframes check --json` (`0` errors), `dom_lint.py` (`passed`, `0` G5 anti-slop, `0` readcheck fails), `audio_boundaries.py --export proof.mp4` (`passed`, `10` cuts), `sound_design.py --export proof.mp4` (`passed`, `45` cues), and `episode_qa.py --stage verification --dom-lint`: **`passed`**, `disclose: []`. [Verdict](video/verification/quality-gate-verification.json)
- No preview server was started during this automated run.

## Export and content package (2026-12-01)

- **1× Delivery Master:** `video/verification/master-24fps.mp4` (`24 fps`, `106.333 s`, `2,552` exact frames), verified with `audio_boundaries.py` (`passed`, `10` cuts) and `sound_design.py` (`passed`, `45` cues, `median_vocal_band_snr_db: 35.47 dB`).
- **Delivered `1.25×` Video:** [exports/kolam-lobster-di-halaman-1.25x.mp4](exports/kolam-lobster-di-halaman-1.25x.mp4) (`1080 × 1920`, `30.0 fps`, `85.067 s`, `26,271,062 bytes`, `-14.02 LUFS`, `-2.90 dBTP`, full decode clean, `longest_static_seconds: 0.0`, `end-hold: 0.0 s`, SHA-256 `5160dac9a2a230a4995e5bc29e43d509219820ea54e1824d97af123f4f83036c`). Inspected 10 decoded frames (`video/verification/delivered-sheet.png`) and listened natively to `delivered-mix-1.25x.mp3`.
- **Companion Deliverables:** [exports/thumbnail.png](exports/thumbnail.png) (T1 Before/After diagonal split, `1080 × 1920`, `353,390 bytes`, SHA-256 `8d8393c72d4bb6aa...`), [exports/kolam-lobster-di-halaman-1.25x.srt](exports/kolam-lobster-di-halaman-1.25x.srt) (`3,850 bytes`), and [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (shared package for Instagram, YouTube, Facebook).
- **Export Quality Gate:** `episode_qa.py --stage export`: **`passed`**, `disclose: []`. [Verdict](video/verification/quality-gate-export.json)

## Google Drive upload (2026-12-01)

- **Status:** `ok` (`gdrive.py sync kolam-lobster-di-halaman`, `env_source: doppler+dotenv`)
- **Remote path:** `budidaya-di-halaman/kolam-lobster-di-halaman`
- **Folder ID:** `1xH_PZyEyOv8AEOneUT0e7t55GBvcGPGj`
- **Folder URL:** https://drive.google.com/drive/folders/1xH_PZyEyOv8AEOneUT0e7t55GBvcGPGj
- **Synced at:** `2026-12-01T07:55:57Z`
- **Synced files (`4` uploaded, `0` updated, `0` skipped):**
  - `kolam-lobster-di-halaman-1.25x.mp4` (`26,271,062 bytes`, MD5 `ca3265b94e779b73f118d3e9810edd4d`, action `uploaded`)
  - `kolam-lobster-di-halaman-1.25x.srt` (`3,850 bytes`, MD5 `b815b76de7f939dc05f12347d2dac257`, action `uploaded`)
  - `thumbnail.png` (`353,390 bytes`, MD5 `7bb13534a5f3856ea646bd3ed13e5654`, action `uploaded`)
  - `CONTENT_PACKAGE.md` (`5,491 bytes`, MD5 `456145f30f1a8f5476b79aa760e2c80f`, action `uploaded`)

## Current state

- `stage: drive_upload`
- `status: complete`
- `next_action: none — deliverables are uploaded to Google Drive for manual publishing across Instagram, YouTube, and Facebook.`
