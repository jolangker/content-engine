# Kebun Karung Lipat Jahe Merah di Halaman

## Brief

- **Slug:** `karung-lipat-jahe-merah`
- **Topic selection:** `topic_selection: user`. On `2026-12-03`, after requesting a 10-topic discovery shortlist for `--board=budidaya-di-halaman --automation=after-topic`, the user replied `"8"` to select Candidate #8: **Kebun Karung Lipat Jahe Merah Bumbun Bertahap** (*Zingiber officinale* Rosc. var. *rubrum* grown in 5 folded 50 kg sacks on a paved/hard-soil backyard corner through 7 single-cause problem–improvement rounds to a stable multi-tier rhizome setup and weighed 15 kg Month-10 harvest).
- **Pillar:** *Related backyard builds* (above-ground folded-sack *bag culture* medicinal rhizome garden requiring zero yard excavation).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [deterministic Visual v6 kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX library](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v6`, SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides), validated via `episode_qa.py --contract`.
- **Overlap check:** Inspected all 23 existing `budidaya-di-halaman` entries in `TRACKER.json` (including unfinished `jejak-kotoran-kolam-nila`) and all `productions/*` directories. Existing container-plant episodes cover a single-pot potato build (`kentang-dalam-pot`, early Revision 5), a lettuce wick pot (`pot-sumbu-selada`), a PVC hydroponic lettuce tower (`menara-hidroponik-selada`), and a perforated-drum chili compost tower (`menara-cabai-poros-kompos`). Zero episodes cover **red ginger (*Zingiber officinale* var. *rubrum*)**, **folded 50 kg woven sacks (*karung lipat*) with progressive lip-unrolling hilling**, **brick-mounted sack drainage**, ***Trichoderma* biological root protection**, **bamboo-rail wind bracing for tall sacks**, or **split-sack Month-10 rhizome harvesting**.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical small-yard cultivation on paved or cramped home corners, addressed in warm conversational second-person Indonesian as `"kamu"` (the sole builder/keeper at one consistent yard corner). Gross local market reference + household *wedang* use only; no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split woven-sack cutaway housing, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card** per Revision 12 contract.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-04` via `narration.py --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user reply "8" on 2026-12-03 selecting Candidate #8 (Kebun Karung Lipat Jahe Merah Bumbun Bertahap)
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff
```

## Destination accounts snapshot

Inherited full default manual publishing destination list from `boards/budidaya-di-halaman/ACCOUNTS.json`:

```yaml
destination_accounts:
  source: board
  board_accounts_file: boards/budidaya-di-halaman/ACCOUNTS.json
  board_accounts_sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7
  accounts:
    - platform: instagram
      handle: bikindihalaman.id
    - platform: youtube
      handle: bikindihalaman_id
    - platform: facebook
      handle: Bangun Di Halaman
```

## Research & hook selection (agent-selected under active automation)

Verified all 11 substantive claims (`C1–C11`) against Cyber Extension Kementerian Pertanian RI (`cybext.id`), Dinas Pertanian Kab. Buleleng, Balittro / Badan Litbang Pertanian seed & harvest standards, KebunIndoor agronomy guides on sack drainage & *Trichoderma* biological protection, Jurnal Agroekoteknologi USU, Jurnal *Al Mu'azarah* (Mar 2026), KapanLagi (Oct 2026), and Nov–Dec 2026 Indonesian fresh red ginger market listings in [SOURCES.md](SOURCES.md).

Three distinct hook options developed under Editorial v10's four-slot pattern (`Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}.`), rotating opening verb and connector away from recent board episodes (`kolam-lobster-di-halaman`: `susun`/`lalu`; `lubang-kompos-biopori-halaman`: `gali`/`habis itu`; `boks-ternak-jangkrik-halaman`: `rakit`/`habis itu`):

1. **Option 1 (Recommended & Selected — agent choice under delegated authorization) — Folded sacks on bare yard → rainwater pooling & waterlogged sprout rot (`lipat` / `terus`):**
   - *Mechanism:* Tactile container-folding intrigue + immediate rainy-week failure — viewers see the keeper roll down 5 woven sacks to one-third height on a paved yard corner, plant red ginger buds, and watch rainwater pool inside the unperforated flat-bottomed sacks, rotting the young shoots (`C1`, `C2`).
   - *First verb / connector:* `lipat` / `terus`
   - *Spoken line (25 words; Sentence 1 = 19 words ≈ `7.5 s <= 10.0 s`; `"Tapi"` at word 20 ≈ `7.9 s <= 12.0 s`):*
     > “Kalo kamu lipat lima karung tanah di halaman, terus kamu tanam tunas jahe merah, kamu sudah punya kebun jahe. Tapi habis kehujanan, tunasnya lonyot tergenang.”
   - *Frame 0 & `<1.0 s` motion:* Paved backyard corner beside terracotta garden edge with empty white woven 50 kg sacks, soil bucket, and sprouted red ginger rhizomes; at `0.25 s`, the 2-bone IK keeper folds down the sack rims to 1/3 height, fills starter soil, plants sprouted rhizomes upright, and first rain pools darkly around the base of the shoots.
   - *On-screen line:* Opening `78 px` Bricolage Grotesque 800 cover (**Kebun jahe merah** / **di halaman sendiri** in `#FFD44D`) over soft top scrim + `46 px` DM Sans 800 progressive captions.
   - *Promise & appeal:* Immediately plants visual curiosity about why the sacks are folded low (paid off in Round 3 when the rims unroll upward for stepped hilling) while launching Round 1's drainage-and-brick fix.

2. **Option 2 — Exposed shallow rhizomes turning green (`jejerkan` / `kemudian`):**
   - *Mechanism:* Surprising biological reveal — planting ginger in shallow sacks quickly pushes new pink-red rhizome buds out into sunlight where they turn green and stop bulking (`C4`).
   - *Spoken line:* “Kalo kamu jejerkan karung pendek berisi tanah, kemudian kamu tancapkan bibit jahe merah, kamu sudah punya kebun jahe. Tapi sebulan jalan, rimpangnya menyembul hijau.”
   - *Frame 0:* Row of low sacks on yard corner; keeper presses sprouted ginger segments into soil within `0.3 s`.
   - *On-screen line:* Cover **Kebun jahe merah** / **di halaman sendiri** + progressive captions.
   - *Appeal:* Highlights hilling early, but skips the critical Day-1 container drainage failure that ruins most beginner sack builds.

3. **Option 3 — Midday sun scorching young ginger shoots (`taruh` / `setelah itu`):**
   - *Mechanism:* Weather contrast — placing newly sprouted ginger sacks in an unshaded hot yard corner curls and yellows tender shoots (`C3`).
   - *Spoken line:* “Kalo kamu taruh lima karung media di pojok halaman, setelah itu kamu tanam rimpang jahe merah, kamu sudah punya kebun jahe. Tapi pas siang terik, daun mudanya menguning terbakar.”
   - *Frame 0:* Sunny paved corner with sacks and soil; keeper fills and plants rhizomes within `0.3 s`.
   - *On-screen line:* Cover **Kebun jahe merah** / **di halaman sendiri** + progressive captions.
   - *Appeal:* Grounded in `C3`, though sun scorch is less distinctive at second 8 than waterlogged sack rot + folded-lip intrigue.

- **Hook selection:** `hook_selection: auto` (delegated under active `--automation=after-topic`, not human approval). Selected **Option 1** because `lipat` + `terus` is completely fresh across the board's archive, visually introduces the signature folded-sack mechanic on Frame 0, and sets up a seamless chronological 7-round build from Day-1 drainage to Month-10 split-sack harvest.

## Verified event chain (`SOURCES.md` C1–C11)

1. **Premature first system (Hook, C1–C2):** Paved/hard-soil backyard corner → fold 5 woven 50 kg sacks down to 1/3 height, fill dense soil, plant sprouted red ginger rhizomes (`3–5 cm` deep, buds upright) → after rain, trapped bottom water leaves young shoots soft and waterlogged.
2. **Round 1 — Trapped bottom water → Side/bottom drain holes, porous husk mix & brick stand (C2):** Unperforated sacks sitting flat on the floor hold water → punch lower-side & bottom drain holes, mix rice husk (*sekam*) for porosity, and set sacks onto red bricks (*batu bata*) → excess rainwater drips cleanly underneath.
3. **Round 2 — Midday sun scorching young leaves → Overhead paranet shade (C3):** At midday, harsh direct sun curls and yellows tender young ginger leaves → stretch 1.5 m *paranet* shade net overhead → dappled shade cools the canopy and leaves unfurl bright green.
4. **Round 3 — Month-2 rhizomes emerging & greening → Unroll sack fold + 10 cm compost-soil hilling (C4):** Entering Month 2, multiplying rhizome buds push above the shallow surface and turn green → unroll one fold of the sack lip upward and hill `10 cm` of loose soil-compost mix (*bumbun bertahap*, repeated as shoots rise) → rhizomes stay dark and stack upward in tiers.
5. **Round 4 — Rainy-season dampness & fungal rot risk → Prune sick lower leaves, roasted husk ash & *Trichoderma* drench (C5):** Persistent wet weather yellows lower leaves and threatens fungal root rot → prune yellowed lower leaves, sprinkle roasted husk ash (*abu sekam*), and drench beneficial *Trichoderma* solution → roots stay creamy white and healthy.
6. **Round 5 — Leaf-chewing caterpillars → Botanical garlic spray (C6):** One morning, upper leaves show chewed holes from caterpillars → mist homemade garlic botanical spray (*air bawang putih*) across the foliage → caterpillars retreat while medicinal rhizomes stay chemical-free.
7. **Round 6 — Full-height unrolled sacks & tall pseudostems leaning in wind → Perimeter bamboo-slat support rail (C7):** Over months, unrolled sacks stand tall with `60+ cm` pseudostems that lean in strong wind → stake a horizontal split-bamboo clamping rail (*pagar apit bilah bambu*) along the row → sacks and stems stand firm.
8. **Round 7 — Dry-spell moisture loss in tall raised sacks → Dry-leaf surface mulch (C8):** During a dry week, tall exposed sacks dry out and crust faster than ground beds → cover the top soil with dry-leaf mulch (*mulsa daun kering*) → soil moisture stays cool and steady.
9. **Stable system (C1–C8):** Wide 2.5D cutaway shows all 5 full-height sacks standing firm on bricks under dappled paranet shade within the bamboo rail, handling rain and sun steadily while 3 stacked tiers of plump red ginger rhizomes fill each sack.
10. **Harvest & gross estimate (C9–C11):** Entering Month 10 (natural yellowing leaf senescence), slit the sack side open and gently shake the stems so loose soil falls away without blade bruises; weigh the first 5-sack harvest (`~15 kg`) on a hanging scale beside the garden. World-anchored paper price tag reads **`15 kg × Rp20.000`** → **`≈ Rp300.000`** (`estimasi pasar lokal / Des 2026`, conservative lower bound of both yield and fresh retail price), with extra rhizomes set aside for home *wedang*.
11. **Golden-dusk wide closing:** Pull-out across the warm dusk yard showing the neat sack row, replanted folded starter sack, and brimming red ginger harvest basket; congratulation naming the built result + next-build question keeping **`bikin di halaman`** consecutive in yellow `#FFD44D` + `@bikindihalaman.id` fade-in.

## Script check (v1 — agent-verified under active automation)

Drafted [SCRIPT.md](SCRIPT.md) (v1, 11 scenes, 17 events, **250 spoken words**) and verified every item under [script-craft.md](../../.agents/skills/shortform-production/references/script-craft.md) and [CONTRACT.json](CONTRACT.json):

- **Word count & budget:** `250` spoken words across 11 scenes (`25 + 22 + 20 + 25 + 24 + 20 + 22 + 21 + 19 + 31 + 21`). `episode_qa.py --budget` notes no local cached `audio_meta.json` in a clean checkout (`plan at 2.4 wps and budget again after first take`); at `2.40–2.60 wps` (Pribs `5g0yKK2JwTRka0IG61Hh` historical pace across Revision 12 episodes), `250` words predicts `96.2–104.2 s` narration and `~101.0–107.0 s` 1× film duration (`fits: true` inside `[90.0, 112.5] s`, delivering `~80.8–85.6 s` at `1.25×`). Will be reconciled against exact measured single-take timestamps at `audio`.
- **First sentence & turn timing:** Sentence 1 (`"Kalo kamu lipat lima karung tanah di halaman, terus kamu tanam tunas jahe merah, kamu sudah punya kebun jahe."`) = `19 words` → predicted `7.3–7.9 s` (`<= 10.0 s` pass). Turn word `"Tapi"` at word 20 → predicted `7.7–8.3 s` (`<= 12.0 s` pass).
- **Hook three parts:** Recorded above under Option 1 (spoken 25-word 4-slot run, Frame 0 paved corner + `0.25 s` IK sack-folding action, `78 px` Bricolage Grotesque cover + `46 px` DM Sans captions).
- **Cold-read & POV continuity check (`ear-test`):** Read all 250 spoken words stripped of headings and visual notes. `"kamu"` refers solely to the backyard builder throughout; every `-nya`/`-mu` suffix resolves unambiguously to the immediately preceding noun (`karung`, `daun muda`, `rimpang baru`, `akar`, `tajuk`, `batang`). Zero speaker shifts, zero unexplained jargon (`trikoderma` introduced naturally as `"jamur baik"` / root drench context).
- **Script-relevant contract judged rules:**
  - `build-first`: **pass** — 4-slot hook (`Kalo kamu lipat..., terus kamu tanam..., kamu sudah punya kebun jahe. Tapi habis kehujanan, tunasnya lonyot tergenang.`) starts on empty sacks/raw materials and names an observable problem.
  - `shortfall-before-fix`: **pass** — 7 distinct single-cause rounds (`20–25` words each, `~7.8–9.8 s` at 1×), each testing its fix immediately; `"Tapi"` appears once in the entire script (hook only), while Rounds 2–7 use varied natural Indonesian transitions (`Pas tengah hari`, `Masuk bulan kedua`, `Begitu musim hujan lembap`, `Suatu pagi`, `Lama-lama`, `Giliran minggu kemarau`).
  - `same-system`: **pass** — Same 5-sack paved backyard corner; bricks, paranet, unrolled sack folds, husk ash, bamboo rail, and dry-leaf mulch accumulate visibly through Closing.
  - `final-job`: **pass** — Scene 9 shows the completed 5-sack system coping with both heavy rain and bright sun before Month-10 harvest.
  - `income-scene`: **pass** — Scene 10 slits the sack cleanly and weighs `15 kg` beside the finished setup with world-anchored tag `15 kg × Rp20.000 ≈ Rp300.000` (`estimasi pasar lokal / Des 2026`), zero profit promise.
  - `event-map`: **pass** — 17 distinct events (`1` hook build + `14` problem/fix events across 7 rounds + `1` stability proof + `1` harvest/weighing scene), every added component shown entering the build.
  - `closing-lines`: **pass** — Ends with `"Selamat, kamu sudah punya kebun karung jahe merah sendiri di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?"` (zero channel intro, zero follow prompt, exact consecutive `bikin di halaman`).

## Storyboard verification (2026-12-04)

Agent-verified and accepted under active `--automation=after-topic`.

- HyperFrames `0.10.14` initialized once in the empty `video/` folder with `--skip-skills`. [Brief](video/BRIEF.md) · inherited [frame](video/frame.md) (board Visual v6, `sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`).
- Plan: [video/STORYBOARD.md](video/STORYBOARD.md), 11 scenes (`s01–s11`), passed `storyboard_lint.py --strict` (`0` errors, `0` warnings, `max_push_streak: 1`, `text_dominated_share: 0.0`). Reconciled to measured `106.500 s` 1× timings (`status: animated`).
- Board: [HTML](video/boards/storyboard.html) and [PNG](video/boards/storyboard.png), 11 stills + 25 change-over-time poses (`36/36` images loaded, `0` broken).
- Gate: `passed` at `--stage storyboard`, `disclose: []`. [Verdict](video/verification/quality-gate-storyboard.json)

## Audio synthesis and sound design (2026-12-04)

- **Transport selected:** `elevenlabs_api` (`narration.py --check-api` succeeded via Doppler/root `.env`, starter tier).
- **Narration:** Single take via `narration.py` (`eleven_v4`, board default **Pribs – Friendly Casual Narration** `5g0yKK2JwTRka0IG61Hh` from `boards/budidaya-di-halaman/AUDIO.json`), `102.034 s`, `250` words, request `a9bb9fe3572133c6e69b853f495c1a2fe4921d3d4591e0e951cea4a94441f327`.
- **Acoustic placement:** Placed every untouched speech sample across 10 verified quiet scene cuts on integer 30 fps frames (`106.500 s` 1× = `85.200 s` delivered at `1.25×`), `first_sentence_end: 6.48 s <= 10.0 s`, `"Tapi"` turn `6.70 s <= 12.0 s`, S10 completed price-tag hold `>= 3.20 s >= 3.0 s`, verified by `audio_boundaries.py` (`passed`, `10` boundaries).
- **Sound design:** `narration: use`, `bgm: none` (board contract), `sfx: use` — 54 non-overlapping event-locked organic CC0/Pixabay cues from `boards/budidaya-di-halaman/assets/sfx/`, verified by `sound_design.py --apply` (`passed`, `54` cues).
- **Native listening (`listening: agent`):** Listened natively to the raw Pribs single take (`narration-a9bb9fe3572133c6e69b.mp3`), the rendered 1× proof mix (`proof-mix.mp3`), and the delivered `1.25×` mix (`delivered-mix-1.25x.mp3`): zero leaked delivery tags, crisp Indonesian pronunciation (`trikoderma`, `paranet`, `bumbun`, `lima belas kilo`, `tiga ratus ribu`, `wedang`, `bikin di halaman`), dead-silent scene seams, and balanced word-locked organic SFX subordinate to speech.

## Verification and independent review (2026-12-04)

- **Round 1 independent jury pass (`subagent`):** Identified 7 P0 defects (`s10` sky-piercing nail vector, sky-floating price card, left-jumping `"15 kg"`, missing `"belah karung"` slit action, and 4-sack count drop; `s01` pre-populated seed rhizomes on Frame 0 and shallow rain-rot zoom; `s02/s04/s05/s06/s08` unapplied `v6ApplyPlane` zoom scaling & omitted neighbor sacks; `s05/s06/s08` low-contrast phone-scale problem/fix silhouettes; `s02–s08` early `25%`-split visual/SFX repair triggers; exterior bamboo rails crossing subterranean cutaway windows; and flat tool silhouettes).
- **Author rebuild:** Fixed `v6ApplyPlane` and `v6WorldToScreen` scaling around `(tx, ty)` in `video/assets/world-v6.js`; preserved the persistent 5-sack row across all 11 scenes with genuine `1.95×–3.25×` caption-safe `Camera2D` macro/close/medium framing and zero static camera holds; locked every round's visual repair and all `54` `sound_design.json` cues to exact spoken `"Kamu {verb}"` timestamps in `timing.json`; replaced diamond foliage with arching cut-paper lanceolate ginger blades; capped exterior bamboo rails cleanly at cutaway side pillars; added sculpted bottle sprayer, watering can, raising pole, mallet, bold yellow sick leaf, plump caterpillars, and drought fissures; rebuilt `s10` with a vertical peeled-flap split on Sack 5, two-arm timber gallows holding the centered `400 px` price tag clear above the live `15 kg` dial and crimson harvest basket, and a cream-runner side table for the steaming *wedang* mug; and warmed the sunlit `HASIL` sky scrim on `exports/thumbnail.png`.
- **Round 2 independent jury pass (`subagent`):** **PASS — cleared for delivery render** (`0` open P0, `19/19` judged rules `[pass]`, mean **`8.80 / 10`** across all 7 dimensions: `style_fidelity 8.8`, `concept_wow 8.6`, `motion_craft 8.5`, `design_typography 9.0`, `finish_texture 8.4`, `sound_sync 9.1`, `technical 9.2`; 3 non-blocking P1 polish notes kept open in [REVIEW.md](video/REVIEW.md)).
- **Automated checks & gate:** `hyperframes check --json` (`0` errors, `0` warnings, `contrast: 23/23 passed`), `dom_lint.py` (`passed`, `11` scenes, `0` G5 anti-slop, `0` readcheck fails), `audio_boundaries.py --export proof.mp4` (`passed`, `10` cuts `<= -90.7 dBFS`), `sound_design.py --export proof.mp4` (`passed`, `54/54` cues, `median_vocal_band_snr_db: 34.77 dB`, `longest_severe_masking_s: 0.025 s`), and `episode_qa.py --stage verification --dom-lint`: **`passed`**, `disclose: []`. [Verdict](video/verification/quality-gate-verification.json)
- No preview server was started during this automated run.

## Export and content package (2026-12-04)

- **1× Delivery Master:** `video/verification/master-24fps.mp4` (`24 fps`, `106.500 s`, `2,556` exact frames, `82,035,520 bytes`).
- **Delivered `1.25×` Video:** [exports/karung-lipat-jahe-merah.mp4](exports/karung-lipat-jahe-merah.mp4) (`1080 × 1920`, `30.0 fps`, `85.200 s`, `2,556` restamped frames, `37,756,304 bytes`, `-14.04 LUFS`, `-2.09 dBTP`, full FFmpeg decode clean, `longest_static_seconds: 0.0` across all 11 scenes, `empty-frames: 0`, `end-hold: 0.0 s`, SHA-256 `6937fd09f816ba1a4099316e341d113ed1dbb9900e2caf6155287d03e5e06c68`). Inspected 10 decoded frames (`video/verification/delivered-sheet.jpg`) and listened natively to `delivered-mix-1.25x.mp3`.
- **Companion Deliverables:** [exports/thumbnail.png](exports/thumbnail.png) (T1 Before/After diagonal split, `1080 × 1920`, `506,725 bytes`, SHA-256 `efda25a919aa157cce953acca5252130fbe5081680ea14053ca75e2bef897bb0`), [exports/karung-lipat-jahe-merah.srt](exports/karung-lipat-jahe-merah.srt) (`35` cues, `2,846 bytes`, SHA-256 `4abb64390000a030d37b1789c001c18c1b0f2f0f512278b1981af96ea5be24bd`), and [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (shared package for Instagram, YouTube, and Facebook).
- **Export Quality Gate:** `episode_qa.py --stage export`: **`passed`**, `disclose: []`. [Verdict](video/verification/quality-gate-export.json)

## Google Drive upload (2026-12-04)

- **Status:** `ok` (`gdrive.py sync karung-lipat-jahe-merah`, `env_source: doppler`)
- **Remote path:** `budidaya-di-halaman/karung-lipat-jahe-merah`
- **Folder ID:** `1m0Pg3mcLqziA0iqI4KT6z83XP5AxDuEP`
- **Folder URL:** https://drive.google.com/drive/folders/1m0Pg3mcLqziA0iqI4KT6z83XP5AxDuEP
- **Synced at:** `2026-12-04T10:30:49Z`
- **Synced files (`4` uploaded, `0` updated, `0` skipped):**
  - `karung-lipat-jahe-merah.mp4` (`37,756,304 bytes`, MD5 `6944881fb44b27b77175653389851733`, action `uploaded`)
  - `karung-lipat-jahe-merah.srt` (`2,846 bytes`, MD5 `97840fe7aaf556a6fff474a9cdbf71a1`, action `uploaded`)
  - `thumbnail.png` (`506,725 bytes`, MD5 `f78c71f7f99c183f18a7d8666c9866ae`, action `uploaded`)
  - `CONTENT_PACKAGE.md` (`6,347 bytes`, MD5 `72006030bb322056a772f7cfcf5b660d`, action `uploaded`)

## Current state

- `stage: drive_upload`
- `status: complete`
- `next_action: none — deliverables are uploaded to Google Drive for manual publishing across Instagram, YouTube, and Facebook.`
