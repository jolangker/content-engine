# Bikin Kandang Penangkaran Murai Batu Mini di Halaman

## Brief

- **Slug:** `kandang-murai-batu-halaman`
- **Topic selection:** `topic_selection: user`. On 2026-12-06, under `--board=budidaya-di-halaman --automation=after-topic`, after reviewing 10 zero-overlap discovery candidates backed by `insights.py brief --board budidaya-di-halaman` and `topic_inventory.py`, the user replied `"setuju"` to Recommended Candidate #1: **Kandang Penangkaran Burung Murai Batu Mini di Halaman** (*Hatchery and stock* pillar).
- **Overlap check:** Inspected all 44 `budidaya-di-halaman` productions in Turso (`topic_inventory.py --board budidaya-di-halaman`, zero warnings), local folders, `origin/main`, and open PRs. Existing bird/livestock builds cover swiftlets (`rumah-walet-mini-halaman`), chickens (`kandang-panggung-ayam-kampung`), ducks (`kandang-bebek-petelur-kering`), quail (`kandang-puyuh-petelur-halaman`, `inkubator-telur-puyuh-styrofoam`), rabbits (`kandang-kelinci-pisah-urin`), and bees (`stup-lebah-klanceng-halaman`). Zero episodes cover Murai Batu (*Copsychus malabaricus* / *Kittacincla malabarica*), territorial pairing partitions (*sekat kawat geser*), cavity *glodok* pine-needle nesting, water ant-moat insect feeders, brooding privacy curtains, or 30-day juvenile weaning cages (*sangkar sapih*).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Uses captive-bred ringed adult breeders (*indukan penangkaran ber-ring*) rather than wild-caught birds. Gross local hobbyist estimate only (`estimasi sepasang ring / Des 2026`); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH lighting/weather, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, from `boards/budidaya-di-halaman/AUDIO.json`), paired with `align_narration.py` forced alignment (`--auto-align`). Natural subtle delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user replied "setuju" accepting Candidate #1 (Kandang Penangkaran Burung Murai Batu Mini di Halaman) on 2026-12-06
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff
```

## Topic discovery summary (human selection)

10 distinct zero-overlap candidates across all 4 board pillars were presented in conversation informed by `insights.py brief --board budidaya-di-halaman` (31 episodes, 88 posts; top outliers `rumah-walet-mini-halaman` 145.5× FB, `kandang-kelinci-pisah-urin` 55.9× FB, `menara-cabai-poros-kompos` 48.9× IG, `kandang-panggung-ayam-kampung` 29.8× FB). The user selected Recommended Candidate #1 (`Kandang Penangkaran Burung Murai Batu Mini di Halaman`) for its proven high-curiosity Indonesian bird/livestock build appeal, strong mechanical cutaway upgrades, and tangible ringed *trotolan* harvest.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C10`):

1. **Hook (`s01`):** Assemble wire mesh onto bare wooden frame in backyard corner and release a captive-bred ringed Murai Batu pair (`C1`, `C2`) → within a minute the territorial male attacks the female (`C3`).
2. **Round 1 (`s02`):** Unbonded territorial aggression (`C3`) → slide removable center wire partition (`sekat kawat geser`) until both sing and bond calmly, then pull out divider.
3. **Round 2 (`s03`):** Bonded female restless with no cavity or fiber (`C4`) → hang elevated wooden *glodok* nest box and place dry pine needles (`daun cemara kering`) → female weaves neat cup nest.
4. **Round 3 (`s04`):** Midday tropical sun overheats open wire pen (`C5`) → stretch sloped *paranet* shade roof overhead → dappled shade cools interior and restores normal activity.
5. **Round 4 (`s05`):** Yard ants swarm cricket & *kroto* insect feeder (`C6`) → seat feed stand foot inside a water-filled ant-moat saucer (`mangkuk air`) → ants stop cleanly without chemicals.
6. **Round 5 (`s06`):** Nighttime rat prowls loose lower wire, startling incubating female off blue-green speckled eggs (`C7`, `C8`) → wrap lower perimeter with tight `1/2-inch` galvanized welded wire skirt (`kawat ram rapat`) → incubation resumes calmly.
7. **Round 6 (`s07`):** Sideways rain drafts and passersby peeking stress parents after hatching (`C8`) → hang front breathable privacy & rain curtain (`tirai penenang berlubang intip`) → both parents feed hatchlings reliably.
8. **Round 7 (`s08`):** At Day 30, parents begin pecking weaned spotted juveniles (*trotolan*) before starting next clutch (`C9`) → transfer both juveniles into adjacent weaning cage (*sangkar sapih*).
9. **Stable system (`s09`):** Continuous wide proof across sun and rain showing all 7 upgrades protecting parents and juveniles.
10. **Monetization (`s10`):** Count 2 weaned ringed *trotolan* (1 pair) beside the finished aviary with world-anchored tag `2 ekor × Rp700.000 ≈ Rp1.400.000` (`estimasi sepasang ring / Des 2026`, Tokopedia Dec 2026 market range `C10`, gross estimate only).
11. **Closing (`s11`):** Golden-dusk wide 5-plane pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id`.

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating away from previous episode `corong-tetas-bibit-nila` (`bentangkan` / `kemudian`), and scored via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Bare Wooden-Frame Wire Aviary & Instant Mate Attack (`pasang` / `lalu`) [Recommended & Selected under active `--automation=after-topic`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn` [retention])
   - **`fails_when` check:** Passes — Frame 0 opens on bare yard corner & unassembled frame/wire (`0.25 s` wire fastening), Sentence 1 is 18 words (`7.5 s <= 10.0 s`), `"Tapi"` lands at word 19 (`7.5 s <= 12.0 s`), and cause waits for `s02`.
   - **Working title + cover hypothesis:** Title `"Bikin Kandang Penangkaran Murai Batu di Halaman"` | Cover `"TERNAK MURAI"` / `"DI HALAMAN"` (`4 words <= max_cover_words: 4`, minimal spoken overlap).
   - **Spoken opening (26 words; S1 = 18 words):**
     `"Kalo kamu pasang kawat di rangka kayu, lalu kamu lepas sepasang murai batu, kamu sudah punya kandang penangkaran. Tapi belum semenit, jantannya malah menyerang betina."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with upright wooden frame and wire roll; at `t = 0.25 s` articulated 2-bone IK keeper wraps and fastens the wire mesh onto the frame, releases the pair, and the male immediately darts at the female.
   - **On-screen line:** `TERNAK MURAI` / `DI HALAMAN` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"DI HALAMAN"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.
   - **Linter panel (`script_lint.py`):** Strongest of all 5 candidates (`71 WORKABLE` standalone before contract window; re-scored under `CONTRACT.json` in `quality-gate-script.json` below).

2. **Option 2 — Nailed Frame & Scorching Midday Heat (`paku` / `habis itu`)**
   - **Formula:** `premature-build-turn`
   - **Spoken opening (25 words; S1 = 18 words):**
     `"Kalo kamu paku bilah kayu berkawat, habis itu kamu masukkan sepasang murai batu, kamu sudah punya kandang penangkaran. Tapi pas siang terik, keduanya megap-megap lemas."`
   - **Assessment:** Solid stakes (`86`), but opens with a generic midday-heat problem seen across multiple yard episodes rather than Murai Batu's signature territorial-pairing drama.

3. **Option 3 — Corner Aviary & Month-Long Failure to Lay (`dirikan` / `setelah itu`)**
   - **Formula:** `premature-build-turn`
   - **Spoken opening (27 words; S1 = 20 words):**
     `"Kalo kamu dirikan rangka kawat di sudut tanah, setelah itu kamu lepas sepasang murai batu, kamu sudah punya penangkaran murai. Tapi sebulan jalan, betinanya gagal bertelur."`
   - **Assessment:** Longer 20-word Sentence 1 weakens brevity and skips the immediate Round 1 pairing-aggression risk.

**Selection (`hook_selection: auto`, agent choice under active `--automation=after-topic`):** Selected **Option 1** (`pasang` / `lalu`, `Formula: premature-build-turn`) because territorial mate aggression within seconds is Murai Batu's most visceral, species-authentic conflict, keeps Sentence 1 crisp at 18 words (`7.5 s`), and launches naturally into the sliding pairing partition cutaway in `s02`.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **232 spoken words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`: `26 + 21 + 20 + 19 + 21 + 22 + 21 + 21 + 15 + 23 + 21`, hyphenated word alignment = `232`). `episode_qa.py --budget 235 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local baseline (`budget again after its first take`); at the `2.40 words/s` planning pace (`2.27–2.40 words/s` observed on Fish Audio Liam), `232` words predicts `96.7–102.2 s` raw speech + `~3.8 s` pauses = **`~100.5–106.0 s` at 1×** (`~80.4–84.8 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`premature-build-turn`, 25/26-word spoken opening, bare-yard `t = 0.25 s` wire-fastening Frame 0, complementary 4-word `TERNAK MURAI` / `DI HALAMAN` cover).
- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `CURIOSITY: 100`, `BREVITY: 100`, `STAKES: 72`, `SPECIFICITY: 66`; weakest: `SPECIFICITY`; `warnings: []`; `disclose: []`; `throat-clearing: 0`; `voice-guardrails: clean`).
- **Cold-read & POV continuity check:** Read all 232 spoken words straight through without headings or cues. `"kamu"` resolves cleanly to the sole backyard builder/keeper across all 11 scenes; every pronoun (`jantannya`, `keduanya`, `betinanya`, `Sarangnya`, `Semut`, `Induknya`, `Keduanya`) resolves directly to its preceding noun; all 8 opening/upgrade action verbs rotate cleanly (`pasang`, `selipkan`, `gantung`, `bentangkan`, `taruh`, `lapisi`, `tutup`, `pisahkan`); all spoken numbers (`dua minggu`, `ketiga puluh`, `dua anakan`, `tujuh ratus ribu`, `satu koma empat juta`) are spelled out naturally for Indonesian TTS.
- **Contract judged rules (script scope):**
  - `[pass]` `build-first`: Completes all 4 slots (`Kalo kamu pasang kawat di rangka kayu, lalu kamu lepas sepasang murai batu, kamu sudah punya kandang penangkaran. Tapi belum semenit, jantannya malah menyerang betina.`) starting on bare materials, first version in use, immediate observable clash, ordinary punctuation.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (territorial pairing aggression, missing nesting cavity/fiber, midday sun heat, yard ants on insect feed, nighttime rat prowling, brooding rain/peeking stress, Day-30 parental pecking before re-clutch), each `~8.4–9.6 s` at 1×, natural varied transitions (`Tapi` strictly once in hook).
  - `[pass]` `same-system`: All 7 upgrades accumulate on the exact same backyard aviary corner.
  - `[pass]` `final-job`: `s09` proves the finished aviary holds steady across sun and rain before monetization.
  - `[pass]` `income-scene`: `s10` counts 2 weaned ringed *trotolan* (1 pair) beside the finished aviary with `2 ekor × Rp700.000 ≈ Rp1.400.000` (`estimasi sepasang ring / Des 2026`, Tokopedia Dec 2026 range `C10`), no profit promise.
  - `[pass]` `event-map`: 17+ visible construction/operating events; every finished component is added on screen.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero channel intro or follow prompt.
  - `[pass]` `ear-test`: Completely followable from spoken audio alone.

## Storyboard, audio, verification & delivery record

### Visual storyboard (`video/STORYBOARD.md` & `video/boards/storyboard.png`)

- **Art engine & modular composition:** Built deterministic Visual v6 Canvas 2D diorama engine (`video/assets/murai-diorama.js`, `video/assets/scenes.js`) with modular sub-compositions `compositions/s01.html`–`s11.html` + `captions.html`, `video/index.html`, and standalone T1 Before/After diagonal-split `video/thumbnail.html` → `exports/thumbnail.png` (`TERNAK MURAI` / `DI HALAMAN`, 4 words, inside 1:1 crop).
- **Storyboard artifacts:** Captured 11 hero stills, 36 change-over-time poses, `video/boards/storyboard.html`, and `video/boards/storyboard.png` (`1680 × 4470`, regenerated cleanly after Round 2 revisions).
- **Storyboard lint & gate:** `storyboard_lint.py --strict` passed (`0` errors, `0` warnings, `max_same_shot_run: 1`); `episode_qa.py --stage storyboard` **`passed`** (`disclose: []`, `video/verification/quality-gate-storyboard.json`).

### Narration, alignment & sound design

- **Narration take:** Single continuous take synthesized via Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `narration-8d7131f4c026dc87a517.mp3`, `97.2016 s`, `232` words), verified natively by ear (`listening: agent`: natural Indonesian pronunciation, zero leaked delivery tags, zero clipped syllables).
- **Forced alignment:** Aligned on Google Colab T4 GPU (`faster-whisper large-v3-turbo` `0.9848` similarity + `indonesian-nlp/wav2vec2-large-xlsr-indonesian` CTC forced alignment → `video/verification/aligned_timings.json`). Documented transparent `asr_verification.overridden: true` for 2 numeric Whisper orthography normalizations (`'ke-30'` vs `'ketiga puluh'`, `'700 ribu'` vs `'tujuh ratus ribu'`) after native listening confirmed exact verbatim Indonesian delivery.
- **Acoustic placement:** Placed via `audio_boundaries.place()` (`pre_roll: 0.15 s`, interior pauses `[0.22, 0.25, 0.25, 0.25, 0.42, 0.25, 0.25, 0.28, 0.30, 2.00]`, normalized once post-splice to `video/.media/audio/voice/narration-placed.wav`). Exact 1× duration = **`103.000 s`** (`2,472` frames @ `24 fps`) → **`82.400 s`** delivered at `1.25×` (`30 fps`), with `s10` total chip hold **`>= 3.24 s`** at 1×.
- **Sound design (`bgm: none`):** 45 non-overlapping frame-aligned organic CC0/Pixabay SFX & diegetic yard/rain beds verified on both `proof.mp4` and the 1× `master-24fps.mp4` (`audio_boundaries.py`: `10/10` interior boundaries `-200.0 dBFS`, `min_quiet_ms: 281.7 ms`; `sound_design.py`: `45/45` cues matched within `0.021 ms`, `median_vocal_band_snr_db: 31.18 dB`, `longest_severe_masking_s: 0.025 s`).

### Independent film jury & quality gates

- **Independent Film Jury (2 fresh-context subagent rounds):**
  - **Round 1 (`2241cd012550b6d0259dea1e4d8cad7f`):** `HOLD FOR REVISION` — caught 6 P0 blockers & 4 P1 notes (caption left-shift orphans & `s10` blank void, interior rain streaks & sun shining during storm, hidden ant-moat behind lower baseboard, unclipped bird tails & edge-clipped keeper, wide `s05`/`s07` framing, subtle `s04` heat distress, phantom `s10` roof bracket, proxy SFX). Fixed all 6 P0s, all 4 P1s, and both dual-showpiece `wow_upgrade` items (75%-width `s05` optical macro ant-moat pour persisting flush through `s11` + `s07`/`s09` even-odd architectural rain exclusion with storm clouds, eave splashes, and redesigned 3-layer woven canvas privacy curtain with upper-right peek eyelet).
  - **Round 2 (`2cbba16da839ad9f56b4af3841833461`):** **`PASS FOR DELIVERY`** — `19/19` judged rules passed, `0` P0 blockers, all `7/7` harsh rubric dimensions `7.5–8.5/10` (`style_fidelity: 8.5`, `concept_wow: 8.0`, `motion_craft: 7.5`, `design_typography: 8.0`, `finish_texture: 8.0`, `sound_sync: 8.0`, `technical: 8.5`; mean **`8.07/10`**, floor `>= 7.5`), native listening verified ([video/REVIEW.md](video/REVIEW.md)).
- **HyperFrames & DOM checks:** `npx hyperframes lint` and `npx hyperframes check --json` passed with `0` errors, `0` warnings, `0` info across all 6 categories (`contrast: 8/8`, `craft: 588 samples`); `dom_lint.py` passed (`11` scenes, `g5_fails: 0`, `readcheck_fails: 0`, full-tree `composition_sha256: de440c0cee98e596cddc48a25416e2561904b09a84dc55d58c658480772582ac`).
- **Quality gate receipts (all `passed`, `disclose: []`):**
  - `script`: `passed` (`verification/quality-gate-script.json`, `79 / STRONG`)
  - `storyboard`: `passed` (`video/verification/quality-gate-storyboard.json`)
  - `verification` (`30 fps` 1× `proof.mp4`, `21/21` checks, `composition_sha256: de440c0cee98e596cddc48a25416e2561904b09a84dc55d58c658480772582ac`): `passed` (`video/verification/quality-gate-verification.json`)
  - `export` (`exports/kandang-murai-batu-halaman-1.25x.mp4`, `1080×1920 @ 30.0 fps`, `2,472` frames, `82.400 s`, `-14.04 LUFS / -1.82 dBTP`, `sha256: 1c995c06866a5b61339bb62589c093dca8967bbbc049d1980c367fcd5b5f8afc`, `md5: 27cae1b971e5630c9ab26337759e5cbf`): `passed` (`video/verification/quality-gate-export.json`)
  - `package` ([CONTENT_PACKAGE.md](CONTENT_PACKAGE.md), recommended title `"7 Perbaikan Kandang Penangkaran Murai Batu di Sudut Rumah"` `100/100`, 3/3 Search Queries passed, 4-word non-duplicate cover `TERNAK MURAI DI HALAMAN`, voice guardrails clean): `passed` (`video/verification/quality-gate-package.json`)
- **Colab compute hygiene:** `colab_runner.py down` + `status` verified `0` active assignments (`Usage rate: 0.00/hr`, `live_sessions: {}`) immediately after the 1× `master-24fps.mp4` delivery render.

### Google Drive upload (`drive_upload`)

- **Status:** `complete` (`status: ok`, synced via `gdrive.py sync kandang-murai-batu-halaman`, Doppler auth)
- **Folder URL:** https://drive.google.com/drive/folders/1qxl34C13sFaaSX9EybxZwKwYkdFg-g0S
- **Folder ID:** `1qxl34C13sFaaSX9EybxZwKwYkdFg-g0S`
- **Remote path:** `budidaya-di-halaman/kandang-murai-batu-halaman`
- **Synced at:** `2026-12-07T09:16:35Z`
- **Synced files (4/4 uploaded, MD5 verified):**
  - `kandang-murai-batu-halaman-1.25x.mp4` (`35,384,556 bytes`, MD5 `27cae1b971e5630c9ab26337759e5cbf`, `uploaded`)
  - `kandang-murai-batu-halaman-1.25x.srt` (`2,938 bytes`, MD5 `b458796f5625578d4127146bf461dec5`, `uploaded`)
  - `thumbnail.png` (`387,727 bytes`, MD5 `72641c5a7775099d05e1492ac4b6812d`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`6,951 bytes`, MD5 `83e4c426eb224f7913b0c37da00dc441`, `uploaded`)
- **Tracker DB:** `kandang-murai-batu-halaman` updated to `stage: drive_upload`, `status: complete` (claim auto-released).
- **Next action:** Complete Git archive commit on `feat/kandang-murai-batu-halaman` and open PR to `main`; manual publishing to Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`) from the Google Drive deliverables folder.

