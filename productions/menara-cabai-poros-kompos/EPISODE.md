# Bikin Menara Cabai Rawit Poros Kompos di Halaman

## Brief

- **Slug:** `menara-cabai-poros-kompos`
- **Topic selection:** `topic_selection: user`. On `2026-11-28`, after requesting a 10-topic discovery shortlist for `--board=budidaya-di-halaman` with `--automation=after-topic`, the user replied `"8"` to select Candidate #8: building a backyard vertical bird's eye chili planter with a central worm-composting column (**Menara Vertikal Cabai Rawit Poros Kompos / Compost Tower**) from a bare yard corner and an empty repurposed food-grade plastic drum through 7 single-cause problem–improvement rounds to a stable fruiting system and weighed multi-pick harvest.
- **Board:** `budidaya-di-halaman`, revision 10 (`editorial v9 / visual v5`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v9](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v5](../../boards/budidaya-di-halaman/frame.md), [organic SFX kit](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v9 / visual v5`, SHA-256 `6681a52a9464efab8b2c846a0b08b731e06fde1e9a947e9772b333d54eac9626`), validated via `episode_qa.py --contract`.
- **Overlap check:** Inspected `TRACKER.json` (all 14 existing `budidaya-di-halaman` entries, including unfinished `jejak-kotoran-kolam-nila`) and `productions/` (including untracked folders). Existing episodes cover aquaponics (`akuaponik-lele-dan-kangkung`, `aquaponik-pasang-surut`), Nile tilapia waste settling (`jejak-kotoran-kolam-nila`), BSF self-harvest ramp (`maggot-jalan-ke-wadah`), single leaf-lettuce wick pot (`pot-sumbu-selada`), container potato hilling (`kentang-dalam-pot`), crayfish/catfish/gourami/swamp-eel/betta/minapadi aquaculture, and laying-duck/stilt-chicken coops. Zero episodes cover **cabai rawit** (*Capsicum frutescens*), **vertical multi-pocket barrel planters**, **central perforated worm-composting tubes (*poros kompos cacing*)**, leachate catch basins under brick stands, curved rain canopies for chili blossoms, yellow sticky traps for *kutu kebul*, or circular bamboo branch-support hoops. *(Note: `kolam-belut-dalam-drum` cuts a drum horizontally on the ground as a mud pond; here the drum stands upright as a multi-tier terrestrial plant tower with a central PVC vermicompost core.)*
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed in warm conversational Indonesian as `"kamu"` (the sole builder/keeper at one consistent yard corner). Gross market-reference estimate only; no profit, net-income, or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), 4-plane 2.5D illustrated living backyard cutaway, authored at **90–112.5 s at 1x** (24 fps master restamped to 30 fps at **1.25x** = **72–90 s delivered**, pitch kept), closing with an exact-match thumbnail end card (`0.625 s` 1x / `0.5 s` delivered).
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, `28,709` chars remaining verified `2026-11-28`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json` first (with `ELEVENLABS_VOICE_ID` **Roger** `CwhRBWXzGAHq8TQ4Fs17` only if the API rejects the professional voice at synthesis).
  - BGM: `none` for the entire episode.
  - SFX: `use` — board Visual v5 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic condition beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user reply "8" on 2026-11-28 selecting candidate #8 (Menara Vertikal Cabai Rawit Poros Kompos)
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: content_package
delivery: package
```

## Publishing targets

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (package-only snapshot; no external upload or publication requested):

```yaml
publishing_targets:
  source: board
  board_accounts_file: boards/budidaya-di-halaman/ACCOUNTS.json
  board_accounts_sha256: 098943ff65eaf188fd7ea3a1b4e769e0729f78269e896a789af8e13c624e1d94
  accounts:
    - provider: trypost
      workspace_id: 01a1a6aa-c99c-70fb-b7ba-0cdeeb629c37
      workspace_name: Admin's Workspace
      social_account_id: 01a2022d-bc57-71d8-9217-6e0319cb6c03
      service: instagram
      handle: bikindihalaman.id
    - provider: trypost
      workspace_id: 01a1a6aa-c99c-70fb-b7ba-0cdeeb629c37
      workspace_name: Admin's Workspace
      social_account_id: 01a202dc-0e4a-72ae-bec8-589ab7f90045
      service: youtube
      handle: bikindihalaman_id
    - provider: trypost
      workspace_id: 01a1a6aa-c99c-70fb-b7ba-0cdeeb629c37
      workspace_name: Admin's Workspace
      social_account_id: 01a2036c-5179-70c6-b908-25118446326d
      service: facebook
      handle: Bangun Di Halaman
```

## Topic discovery shortlist & selection provenance

Presented 10 non-overlapping candidates on `2026-11-28` (`Kumbung Mini Jamur Tiram Putih` [recommended], `Kandang Burung Puyuh Petelur Roll-Out`, `Boks Ternak Jangkrik Egg Tray`, `Stup Lebah Klanceng Trigona`, `Kolam Bundar Nila Bioflok`, `Rak Hidroponik Talang DFT Pakcoy`, `Bak Pembenihan Lele Kakaban Ijuk`, `Menara Vertikal Cabai Rawit Poros Kompos`, `Kandang Kelinci Panggung Pemisah Urin`, `Rak Nampan Cacing Sutra Sirkulasi Tetes`). User explicitly selected **#8 — Menara Vertikal Cabai Rawit Poros Kompos (*Compost Tower*)**, locking the topic and activating `--automation=after-topic`.

## Research & hook selection (agent-selected under active automation)

Research verified all 9 claims (`C1–C9`) against Kementerian Pertanian RI (`epublikasi.pertanian.go.id`, `pustaka.bppsdmp.pertanian.go.id`, `ppid.pertanian.go.id`), Distankan Buleleng, IPB Digitani, Garden Tower / DIY Worm Tower documentation, and live **SISKAPERBAPO Provinsi Jawa Timur (`2026-11-28`: `Cabe Rawit Merah / kg = Rp56.717`)** in [SOURCES.md](SOURCES.md). No board performance analysis (`insights/*/ANALYSIS.md`) exists yet.

Three distinct hook options developed under Editorial v9's four-slot pattern (`Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}.`), rotating away from recent episodes' opening verbs and connectors (`minapadi-nila-di-halaman`: `hamparkan`/`kemudian`; `kandang-panggung-ayam-kampung`: `dirikan`/`begitu`):

1. **Option 1 (Recommended & Selected — agent choice under active automation) — Top-down watering shortfall (wilted lower pockets):**
   - *Mechanism:* Counter-intuitive vertical-container hydration failure — viewers expect top watering to soak the whole barrel, so watching water spill out the top while lower chili shoots stay wilted immediately motivates the central perforated worm-compost column in Round 1.
   - *First verb / connector:* `lubangi` / `terus`
   - *Spoken line (25 words; Sentence 1 = 19 words ≈ `7.8 s ≤ 10.0 s`; `"Tapi"` at word 20 ≈ `8.2 s ≤ 12.0 s`):*
     > “Kalo kamu lubangi drum bekas di halaman, terus kamu isi tanah dan tanam cabai, kamu sudah punya menara cabai. Tapi disiram atasnya, bawahnya tetap layu.”
   - *Frame 0 & `<1.0 s` motion:* Bare warm-clay yard corner with an empty upright blue-teal food-grade drum, soil sack, and tray of young green chili seedlings; at `0.25 s`, hands cut staggered planting pockets, fill dark potting mix, and plant chili shoots, then top watering runs off upper pockets leaving lower shoots drooping over pale dry soil.
   - *On-screen line:* 46 px DM Sans 800 progressive captions (max 2 lines); thumbnail/end-card promise **Menara cabai rawit / dari sisa dapur** (yellow `#FFD44D` on **cabai rawit**).
2. **Option 2 — Open kitchen-scrap fly swarm:**
   - *Mechanism:* Household waste nuisance — burying raw kitchen scraps straight into a pocketed drum immediately draws flies before introducing a capped central vermicompost tube.
   - *Spoken line:* “Kalo kamu potong kantong di dinding drum, setelah itu kamu timbun tanah dan sisa dapur, kamu sudah punya menara cabai. Tapi besoknya lalat mengerubung bau.”
   - *Frame 0:* Bare yard corner with upright drum and veggie-scrap bowl; hands cut pockets and dump soil + peels within `0.3 s`.
   - *On-screen line:* Progressive 46 px captions; cover promise **Menara cabai rawit / olah sisa dapur**.
3. **Option 3 — Sealed-bottom root rot:**
   - *Mechanism:* Hidden root-zone suffocation — standing a pocketed barrel without bottom drainage pools water and yellows roots within a week.
   - *Spoken line:* “Kalo kamu tegakkan tong plastik berlubang samping, habis itu kamu isi media dan bibit rawit, kamu sudah punya menara cabai. Tapi seminggu jalan, akarnya busuk tergenang.”
   - *Frame 0:* Bare yard corner with upright plastic drum; hands stand the drum and plant seedlings within `0.3 s`.
   - *On-screen line:* Progressive 46 px captions; cover promise **Bikin menara cabai / di sudut halaman**.

**Selection rationale:** Option 1 sets up the defining invention of a *Compost Tower*—the central perforated worm-compost core—as the very first engineering upgrade, while Options 2 and 3 naturally become Rounds 2 and 3.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **240 spoken words** across 11 scenes (`s01–s11`). No prior local `.media` voice take exists in this fresh clone (`episode_qa.py --budget` returns `budget again after its first take`); at the `script-craft.md` `2.40 words/s` planning pace (and empirical `2.42 words/s` on recent `budidaya-di-halaman` runs), predicted raw speech is `~99.0–100.0 s` and predicted 1x composition (with quiet boundaries, `≥3.0 s` price-tag hold, and `0.625 s` end card) is **`~104.5 s`**, fitting cleanly inside `90.0–112.5 s` (`~83.6 s` delivered at `1.25x`).
- **First sentence & turn check:** Sentence 1 (`"Kalo kamu lubangi drum bekas di halaman, terus kamu isi tanah dan tanam cabai, kamu sudah punya menara cabai."`) = **19 words** (`~7.8 s ≤ 10.0 s`); `"Tapi"` arrives at word 20 (`~8.2 s ≤ 12.0 s`), and `"Tapi"` is used **only once** in the entire script.
- **Selected hook's three parts:** Recorded above (spoken 25-word 4-slot run, Frame 0 bare yard + `<1.0 s` pocket cutting, 46 px phone-legible progressive captions + **Menara cabai rawit / dari sisa dapur** cover/end-card promise).
- **Cold-read & POV continuity check:** Read standalone spoken narration without headings or visual notes. Every `"kamu"` resolves unambiguously to the single backyard builder/keeper; every cause, physical intervention, and visible result makes complete sense by ear alone; zero repairs needed.
- **Script-relevant judged rules:**
  - `[pass] ear-test`: Single `"kamu"` builder POV resolves cleanly across all 11 scenes; numbers and units written naturally as spoken.
  - `[pass] build-first`: Hook completes all four Editorial v9 slots with ordinary punctuation starting from empty drum/materials to visible lower-pocket wilting.
  - `[pass] shortfall-before-fix`: 7 distinct single-cause problem–improvement rounds (`s02–s08`, 18–22 words / `~7.5–9.0 s` each) with varied transitions (`Tiga hari jalan`, `Seminggu kemudian`, `Pas tengah hari`, `Begitu hujan deras turun`, `Masuk bulan kedua`, `Giliran buahnya lebat memerah`) and immediate on-screen tests.
  - `[pass] same-system`: Same upright barrel tower in one backyard corner keeps all 7 upgrades (central PVC pipe, snug terracotta cap, brick stand + catch basin, coir pocket mulch, curved clear rain canopy, yellow sticky trap, circular bamboo support ring) through `s11`.
  - `[pass] final-job`: `s09` shows the completed 7-upgrade tower handling rain and sun steadily before the income scene.
  - `[pass] income-scene`: `s10` weighs cumulative ~5 kg red bird's eye chili harvest (`5 kg × Rp57.000 ≈ Rp285.000`, `estimasi harga pasar / Nov 2026`, citing kitchen + neighborhood *warung* destination) with zero profit promise.
  - `[pass] event-map`: 18 mapped events (hook + 7 problems + 7 fixes + stable check + income scene + closing/end card); every finished component enters visibly in `s01–s08`.
  - `[pass] closing-lines`: Zero channel intro; `s11` congratulates the viewer on the built chili compost tower and asks the next-build question containing consecutive `"bikin di halaman"`, with no follow prompt.

## Storyboard verification (agent-verified under active automation)

- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames (`97.500 s` measured 1x = `78.000 s` at `1.25x`), 18 events, differentiated adjacent shot scales and camera moves (`wide/push`, `close cutaway/pan`, `medium/push`, `close cutaway/pan`, `medium-wide/pan`, `medium/pull`, `close cutaway/push`, `medium/push`, `wide/pull`, `medium/push`, `wide/pull`), `storyboard_lint.py --strict` passed (`0` errors, `0` warnings).
- **Styled stills & poses:**
  - [video/boards/stills/](video/boards/stills/) — 11 styled `1080 × 1920` stills refreshed on the final Pass 2 composition.
  - [video/boards/poses/](video/boards/poses/) — 25 progression poses (`hook-0.00s.png`, `hook-0.80s.png`, `hook-3.20s.png`, plus `01-a-start.png`..`11-b-end.png`).
  - [video/boards/storyboard.html](video/boards/storyboard.html) & [video/boards/storyboard.png](video/boards/storyboard.png) (`36/36` images loaded, `DM Sans` loaded, `0` broken images). Inspected saved PNG directly.
- **Gate verdict:** `episode_qa.py --stage storyboard` **passed** (`video/verification/quality-gate-storyboard.json`, `disclose: []`).

## Preview server lifecycle (`references/preview.md`)

- **Project path:** `productions/menara-cabai-poros-kompos/video`
- **Created by this run:** `true` (`npx hyperframes preview --background --no-open --json` after `--status --json` reported `not-running`).
- **Server details:** `pid: 75901`, `port: 3002`, `studioUrl: http://127.0.0.1:3002/#project/video`, verified live via `npx hyperframes preview --context --json`.
- **Retention & verified cleanup:** Held during export render and verification, then stopped before `content_package` via `npx hyperframes preview --stop --json` (`state: "stopped"`), re-verified via `--status --json` (`state: "not-running"`), and confirmed `PID 75901` exited cleanly.

## Delivery summary & verification record (2026-11-28)

- **Audio (`eleven_v4` + quiet boundaries + 45 SFX):** Synthesized single 240-word continuous take in board voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `board_config`, `elevenlabs_api` Starter tier, `.media/audio/voice/narration-ddc6671c0f2633288d25.mp3`, `91.324 s`, `request_sha256: ddc6671c0f2633288d25cd223bd35e96c2ec2c04237a941074357239cbd9f25a`). Placed 10 quiet scene-cut boundaries via `audio_boundaries.py` (`10/10` boundaries passed on preflight, 1x proof, and 24 fps delivery master), applied 45 word-locked organic CC0/Pixabay foley and diegetic ambience cues (`bgm: none`) via `sound_design.py`, natively listened (`listening: agent`) to raw take, 1x proof mix, and 1.25x delivered mix, and passed `sound_design.py --export` (`45/45` cues passed, `33.68 dB` median vocal-band SNR, `0.0 s` severe masking, `< 0.5 ms` offset).
- **Verification & independent jury audit:** Rendered `video/verification/proof.mp4` (`1080 × 1920`, `24 fps`, `97.500 s`), passed `hyperframes check --json` (`ok: true`, `0` errors) and `dom_lint.py` (`11/11` scenes, `0` G5 anti-slop fails, `0` readcheck fails). Fresh-context `research` subagent (`6c46005214d8cdabb6707f51ba54c9bf`) audited Pass 1 (`FAIL`, 3 P0 + 4 P1); all 7 findings and the `wow_upgrade` were implemented (Frame 0 `76 px` cover headline + active box-cutter hand + `>=45%` barrel scale, true event-driven 2.5D `(x, y, zoom)` choreography up to `2.18x` macro on `s07`, unobstructed foreground PVC neck & terracotta cap, spoken-word keyframe lock across 45 organic SFX cues, `0 -> 5 kg` scale weigh-in + downward-growing sky price tag + `85.49 s` bench bowl/parcel, cuffed articulated hands + specific tools, 2-word progressive caption openers, and glowing `#FFD24C` dusk house window/porch lamp + spacious cloud-free `top: 430px` end card). Pass 2 returned **`APPROVE FOR DELIVERY RENDER`** (**`18/18` judged rules `[pass]`**, **`0` open P0s**, **all `7/7` jury rubric dimensions `8.0/10`**, recorded in [`video/REVIEW.md`](video/REVIEW.md)). Passed `episode_qa.py --stage verification --dom-lint` (`video/verification/quality-gate-verification.json`, `disclose: []`).
- **Export (`1.25x` pitch-kept, 30 fps):** Rendered 24 fps 1x delivery master (`video/verification/master-24fps.mp4`, `97.500 s`, `2,340` frames) and retimed to [`exports/menara-cabai-poros-kompos.mp4`](exports/menara-cabai-poros-kompos.mp4) (`37,313,458` bytes / `35.58 MB`, SHA-256 `823b0e4229c08c802b70ceffb42d5aa6aedffc5e7e3f1b017c1bbd06b9ca6e02`, `78.000 s`, `1080 × 1920`, `30.0 fps`, `2,340` frames, **`-14.04 LUFS`**, **`-2.23 dBTP`**), plus exact-match [`exports/thumbnail.png`](exports/thumbnail.png) (`587,158` bytes, SHA-256 `e7048e3ec79f2a4b87ee3ec4b625f3460c2ba386a9d050378057e0672c3b221f`, `cover_offset_ms: 77750`) and [`exports/menara-cabai-poros-kompos.srt`](exports/menara-cabai-poros-kompos.srt) (`42` cues, `2,966` bytes, SHA-256 `3c95dafaaed47fff64185d5ea4b9fdab3339a0ef91e6265622e49019abace1e7`). Visually inspected `thumbnail.png` and 12 decoded frames (`video/verification/export-proof-sheet.png`), natively listened to the 1.25x `delivered-mix.mp3`, and passed `episode_qa.py --stage export` (`video/verification/quality-gate-export.json`, `disclose: []`).
- **Content package:** Shared Indonesian publishable copy and verified metadata documented in [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) for all three inherited `budidaya-di-halaman` accounts (Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman`; package-only endpoint, no external Trypost upload/scheduling requested).

## Google Drive archive (synced)

- **Folder:** [`budidaya-di-halaman/menara-cabai-poros-kompos`](https://drive.google.com/drive/folders/12NbBZoFqsQiTcn2SkmNs9g9X06XFxMFP) (`folder_id: 12NbBZoFqsQiTcn2SkmNs9g9X06XFxMFP`, `remote_path: budidaya-di-halaman/menara-cabai-poros-kompos`, synced `2026-11-28T16:39:16Z` via `gdrive.py`, `env_source: dotenv`):
  - `menara-cabai-poros-kompos.mp4` (`37,313,458` bytes, MD5 `74f9ce18d48a1e531cad18414c07bdea`, `uploaded`, file `1bM3wM_6L1hVItaorygVKfDIqpL6XqjRr`)
  - `menara-cabai-poros-kompos.srt` (`2,966` bytes, MD5 `f689f792436e3f65c283a5925cedaea6`, `uploaded`, file `1sH7vne7F_C9A1I1_HNc50-kwWngyf9di`)
  - `thumbnail.png` (`587,158` bytes, MD5 `7464d1cd3d402b6b5e5ad7e4f3755c36`, `uploaded`, file `1dXNm4Go3hoWHL5bbIu-BfX4oWt8vjMnF`)
  - `CONTENT_PACKAGE.md` (`7,166` bytes, MD5 `866d6ba3cac4d60e0872247e04ff6683`, `uploaded`, file `16icw66ez0ztUgsJUitjJu8BI8tvwBDmC`)

## Current state

- `stage`: content_package
- `status`: complete
- `user_approval`: approved by user (`"approve dan buatkan pr"`) on `2026-11-28`
- `next_action`: none (requested package endpoint complete; ready for optional Trypost queue/scheduling when requested)
