# Bikin Kandang Jangkrik Kalung di Halaman

## Brief

- **Slug:** `kandang-jangkrik-kalung-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto` on `2026-11-30`, with explicit user instruction to rotate content pillars and clean up heavy production artifacts after completion). Evaluated a 10-topic non-overlapping shortlist weighted toward the most overdue pillar (**Feed and harvest** — 0 episodes in the last 17 runs; last touched pre-v7 by `maggot-jalan-ke-wadah`) and selected Candidate #1: building a backyard collared cricket (*Gryllus bimaculatus*) elevated plywood rearing box with vertical *egg tray* racks through **7 single-cause problem–improvement rounds** (smooth inner glossy tape escape rim, water-and-oil leg ant moats, framed wire-mesh lid against geckos, sliced banana-stem hydration, overhanging sloped rain/shade roof, spaced vertical *egg tray* stacks against week-3 cannibalism, and gentle tap-out harvest into a smooth bucket & breathable mesh sack) to a stable system and conservative Day-30 `10 kg` weighed first harvest.
- **Board:** `budidaya-di-halaman`, revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md), Visual v6 kit (`world-v6.js`, `mark-making.js`, `motion-kit.js`), [organic SFX kit](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v6`, SHA-256 `f81222c81e4c09068e0d24253ea9acf3e0c34cc2fd6cde91f458bafe1c532265`), validated via `episode_qa.py --contract productions/kandang-jangkrik-kalung-halaman`.
- **Overlap & pillar-rotation check:** Inspected `TRACKER.json` (all 20 existing `budidaya-di-halaman` entries plus `feat/inkubator-telur-puyuh-styrofoam` on its feature branch) and all `productions/*` folders on disk. Recent episodes clustered heavily in *Related backyard builds* (`menara-hidroponik-selada`, `stup-lebah-klanceng-halaman`, `menara-cabai-poros-kompos`, `kumbung-jamur-tiram-di-halaman`, `rumah-walet-mini-halaman`) and *Hatchery and stock* (`bak-pemijahan-lele`, `inkubator-telur-puyuh-styrofoam`), while **Feed and harvest** had not been covered for 17 consecutive runs (only pre-v7 `maggot-jalan-ke-wadah`). Zero episodes cover **crickets (*Gryllus bimaculatus*)**, **elevated plywood *egg tray* rearing boxes**, **glossy inner packing-tape escape barriers**, **banana-stem hydration**, or **tap-out *egg tray* harvesting**.
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed in warm conversational Indonesian as `"kamu"` (one builder/keeper at one yard corner). Gross estimate only; no profit, net-income, or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, 3-layer split cutaway, OKLCH weather/lighting, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72–90 s delivered**, pitch kept), closing with an exact-match **T1 Before/After Diagonal Split** end card (`0.625 s` 1× / `0.5 s` delivered).
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified via `narration.py --check-api` on `2026-11-30`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` for the entire episode (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic condition beds.
- **Post-completion cleanup requirement:** User explicitly requested cleaning up heavy untracked production artifacts after export, Drive archive, and Git/PR handoff to keep disk storage free, while keeping all Git-tracked archive files intact (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`).

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: content_package
delivery: package
affiliate_mode: off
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

## Topic discovery shortlist & delegated selection (`--topic=auto`)

Prepared 10 distinct, non-overlapping backyard cultivation candidates on `2026-11-30` (no board `insights/*/ANALYSIS.md` exists yet), prioritizing pillar rotation into **Feed and harvest** (0 episodes in last 17 runs):

1. **Kandang Jangkrik Kalung (*Gryllus bimaculatus*) Rak Telur Bertingkat [Recommended & Selected]** — *Feed and harvest*. Merakit kotak tripleks berkaki dengan susunan vertikal *egg tray* di sudut halaman dari bibit telur hingga panen ~10 kg jangkrik hidup: memecahkan kaburnya anakan lewat dinding kayu, serbuan semut dan cicak, anakan tenggelam di mangkuk air, hujan menembus kasa, kanibalisme saat ganti kulit, hingga panen ketuk rak telur ke ember licin.
2. **Boks Ternak Ulat Hongkong (*Tenebrio molitor*) Rak Nampan Saringan** — *Feed and harvest*. Merakit nampan kayu berjaring pemisah kumbang dan telur dengan media dedak gandum dan potongan labu hingga panen ayak ulat pakan burung/ikan hias.
3. **Rak Nampan Bertingkat Cacing Sutra (*Tubifex*) Sirkulasi Tetes** — *Feed and harvest*. Merakit rak nampan aliran tipis tertutup teduh dengan media fermentasi untuk memanen gumpalan cacing sutra bersih bagi pembenih ikan.
4. **Petak Terpal Dangkal Pakis Air Azolla (*Azolla microphylla*) Pakan Mandiri** — *Feed and harvest*. Membangun kolam terpal dangkal bernutrisi kompos cair dan teduh paranet untuk memanen karpet *Azolla* berprotein tinggi setiap minggu sebagai penghemat pakan ayam/ikan.
5. **Bak Kultur Kutu Air (*Daphnia magna*) Air Hijau & Saringan Plankton** — *Feed and harvest*. Menyiapkan bak kultur air hijau dan panen saringan halus untuk pakan hidup burayak ikan hias dan lele di halaman sempit.
6. **Boks Vermikompos Cacing Tanah ANC (*Eudrilus eugeniae*) Panen Migrasi Cahaya** — *Feed and harvest*. Merakit kotak kayu beralas drainase untuk mengolah limbah dapur menjadi cacing pakan dan kascing yang dipisahkan lewat migrasi cahaya.
7. **Kolam Terpal Ikan Patin (*Pangasius hypophthalmus*) Kolom Dalam & Sifon Dasar** — *Backyard ponds*. Membangun kolam terpal rangka tinggi untuk ikan patin yang butuh kolom air dalam, keteduhan, dan kuras endapan dasar.
8. **Kolam Bundar Udang Galah (*Macrobrachium rosenbergii*) Shelter Pipa & Aerasi Dasar** — *Backyard ponds*. Membangun kolam terpal bundar dengan rumah pipa pelindung ganti kulit dan aerasi dasar hingga panen udang konsumsi.
9. **Bak Pembenihan Ikan Nila Corong Tetas Galon Terbalik** — *Hatchery and stock*. Merakit bak induk nila dan corong tetas galon berarus pelan agar telur menetas seragam bebas jamur.
10. **Karung Lipat Jahe Merah (*Zingiber officinale var. rubrum*) Bumbun Bertahap** — *Related backyard builds*. Menanam jahe merah dalam barisan karung lipat berdrainase bata dengan pembumbunan bertahap hingga panen rimpang.

**Selection rationale:** Candidate #1 rotates directly into the most overdue pillar (**Feed and harvest**), introduces a fresh organism class (live feeder crickets) and a distinct elevated-plywood-box + corrugated-*egg-tray* silhouette, showcases Visual v6's 3-layer cutaway and specular-glint/dappled-light craft naturally across 7 crisp physical engineering fixes, and has well-documented Indonesian husbandry & 2025–2026 collector-price sources (`C1–C9` in [SOURCES.md](SOURCES.md)).

## Research & hook selection (agent-selected under active automation)

Research verified all 9 claims (`C1–C9`) in [SOURCES.md](SOURCES.md) against Kementerian Pertanian RI, IPB University, UGM, Universitas Andalas, Universitas Pamulang, Universitas IBA, Universitas Narotama, STITI KP, ResearchGate, Kontan, Liputan6, and Indonesian cricket harvest & 2025–2026 market references.

Three distinct Editorial v10 four-slot hook options (rotating away from recent opening verbs/connectors: `menara-hidroponik-selada` `tegakkan`/`setelah itu`, `stup-lebah-klanceng-halaman` `tancapkan`/`lalu`, `menara-cabai-poros-kompos` `lubangi`/`terus`, `kumbung-jamur-tiram-di-halaman` `susun`/`habis itu`):

1. **Option 1 (Recommended & Selected — agent choice under active automation) — Hatchlings escaping up the rough plywood wall (*Immediate mechanical escape shock*):**
   - *First verb / connector:* `paku` / `kemudian`
   - *Spoken line (27 words; Sentence 1 = 19 words ≈ `7.3 s <= 10.0 s`; `"Tapi"` = word 20 ≈ `7.7 s <= 12.0 s`):*
     > “Kalo kamu paku kotak tripleks di halaman, kemudian kamu masukkan rak telur dan bibit, kamu sudah punya kandang jangkrik. Tapi begitu menetas, anak jangkrik langsung merayap kabur.”
   - *Frame 0 & `<1.0 s` motion:* Bare sunlit yard corner with plywood panels, legs, stacked paper egg trays, and cricket eggs under the 78 px Bricolage Grotesque 800 cover **Kandang jangkrik / di sudut halaman** (`jangkrik` in `#FFD44D`); at `0.25 s`, hands nail the box frame together, stack egg trays, spread eggs, and hatchlings immediately march up the rough wooden wall and over the rim.
   - *On-screen line:* 46 px DM Sans 800 progressive captions + cover/T1 thumbnail **Kandang jangkrik / panen 10 kilo**.
2. **Option 2 — Morning ant invasion up bare legs (*Predator raid shock*):**
   - *First verb / connector:* `dirikan` / `besoknya`
   - *Spoken line:* “Kalo kamu dirikan kotak tripleks berkaki di halaman, besoknya kamu taruh rak telur dan bibit, kamu sudah punya kandang jangkrik. Tapi pagi berikutnya, semut merayap naik makan telur.”
   - *Frame 0:* Bare yard corner with timber legs and plywood panels; assembly begins at `0.25 s`, then ants raid the eggs next morning.
   - *On-screen line:* Progressive 46 px captions + **Kandang jangkrik / di sudut halaman**.
3. **Option 3 — Rain turning paper egg trays to mush (*Weather vulnerability shock*):**
   - *First verb / connector:* `bikin` / `begitu`
   - *Spoken line:* “Kalo kamu bikin kotak tripleks di sudut halaman, begitu kamu tata rak telur dan bibit, kamu sudah punya kandang jangkrik. Tapi pas hujan turun, rak telurnya langsung hancur.”
   - *Frame 0:* Bare yard corner with boards and egg trays; box assembled at `0.25 s` before sudden rain soaks the open trays.
   - *On-screen line:* Progressive 46 px captions + **Kandang jangkrik / di sudut halaman**.

**Selection rationale:** Option 1 avoids repeating `stup-lebah-klanceng-halaman`'s ant-invasion hook, opens with an iconic cricket-specific failure (hatchlings climbing rough plywood) that motivates the gleaming glossy tape strip in Round 1, and lets ant moats (Round 2) and overhanging rain roof (Round 5) arrive in natural chronological progression.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **247 spoken words** across 11 scenes (`s01–s11`). `episode_qa.py --budget 247 --voice 5g0yKK2JwTRka0IG61Hh --production productions/kandang-jangkrik-kalung-halaman` reports `words_per_second: 2.6` (2 measured Pribs productions), `narration_seconds: 95.1`, `film_seconds: 102.2`, `fits: true` inside `90–112.5 s` (`words_for_range: [217, 272]`), delivering `~81.8 s` at `1.25×`.
- **First sentence & turn check:** Sentence 1 (`"Kalo kamu paku kotak tripleks di halaman, kemudian kamu masukkan rak telur dan bibit, kamu sudah punya kandang jangkrik."`) = **19 words** (`~7.3 s <= 10.0 s`); `"Tapi"` arrives at word 20 (`~7.7 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:** Recorded above (27-word 4-slot spoken run, Frame 0 bare yard + `<0.25 s` box assembly, 78 px Bricolage Grotesque cover + 46 px DM Sans 800 progressive captions).
- **Cold-read & POV continuity check:** Read standalone spoken narration without headings or visual cues. Single `"kamu"` backyard builder/keeper POV resolves cleanly across all 11 scenes; every cause, part, and visible test is clear by ear alone with zero awkward loanwords; zero repairs needed.
- **Script-relevant judged rules:**
  - `[pass] ear-test`: Single `"kamu"` POV resolves cleanly across `s01–s11`; numbers and terms spelled naturally as spoken (`sepuluh kilo`, `empat puluh ribu`, `empat ratus ribu`).
  - `[pass] build-first`: Hook completes all four Editorial v10 slots with ordinary punctuation from bare yard boards to escaping hatchlings.
  - `[pass] shortfall-before-fix`: 7 distinct single-cause rounds (`s02–s08`, 21–24 words / `~8.1–9.2 s` each) with varied transitions (`Dinding kayu…`, `Besok paginya`, `Suatu malam`, `Seminggu jalan`, `Begitu hujan deras turun`, `Masuk minggu ketiga`, `Giliran siap panen`) and immediate on-screen tests.
  - `[pass] same-system`: Same elevated plywood cricket box in one yard corner retains all 7 upgrades (tape rim, leg water-oil bowls, wire-mesh lid, banana stem, sloped overhang roof, expanded spaced egg trays, smooth-bucket harvest workflow) through `s11`.
  - `[pass] final-job`: `s09` shows the complete 7-upgrade box coping smoothly with sun and passing rain before the income scene.
  - `[pass] income-scene`: `s10` weighs Day-30 first harvest (`10 kg × Rp40.000 ≈ Rp400.000`, `estimasi harga pengepul / Nov 2026`, conservative mid-low of documented `Rp35.000–Rp55.000/kg` collector range) with zero profit or payback promise.
  - `[pass] event-map`: 18 mapped events (hook + 7 problems + 7 improvements + stable check + income scene + closing/end card); every component enters visibly.
  - `[pass] closing-lines`: Zero channel intro; `s11` congratulates the viewer on the dry harvest-ready cricket box and asks the next-build question containing consecutive `"bikin di halaman"`, with zero follow prompt.

## Visual storyboard (`video/STORYBOARD.md` & `video/boards/storyboard.png`)

- **Scaffold & Visual v6 kit:** Initialized HyperFrames inside `productions/kandang-jangkrik-kalung-halaman/video/` (`--skip-skills`) and synced the approved `budidaya-di-halaman` Visual v6 kit (`world-v6.js`, `mark-making.js`, `motion-kit.js`, `BricolageGrotesque-Bold.ttf`, `DM-Sans.ttf`, and 16 CC0/Pixabay organic SFX assets).
- **Storyboard artifacts:** Authored `video/BRIEF.md`, [video/STORYBOARD.md](video/STORYBOARD.md) (11 scenes `s01–s11`, 18 mapped visual events, 7 single-cause upgrades with continuous visual memory, caption-safe `Camera2D`, and T1 Before/After Diagonal Split thumbnail & end card), rendered 11 stills + 4 action pose frames, and compiled [video/boards/storyboard.png](video/boards/storyboard.png).
- **Verification:**
  - `storyboard_lint.py --strict`: **`0` errors, `0` warnings**.
  - `episode_qa.py --stage storyboard`: **`status: passed`**, `disclose: []`.
  - Visual inspection of `storyboard.png` and individual stills confirmed crisp 5-plane lineless 2.5D cut-paper silhouettes, clean caption clearance, and consistent upgrade persistence.

## Narration & sound design

- **Narration synthesis:** Single ElevenLabs `eleven_v4` take via `elevenlabs_api` (`voice_id: 5g0yKK2JwTRka0IG61Hh` — Pribs, board default from `boards/budidaya-di-halaman/AUDIO.json`), `92.96 s` raw duration, `255` measured words.
- **Acoustic boundary placement & mix:** Placed quiet acoustic splices (`audio_boundaries.place` at `30 fps`, `PAUSE_SECONDS = [0.34]*9 + [4.10]` to guarantee `3.18 s >= 3.0 s` reading hold on the `≈ Rp400.000` harvest tag), normalized to `-14.2 LUFS` into `narration-placed.wav`. Authored 1× composition duration: **`101.500 s`** (`endCardStart: 100.875 s`, `0.625 s` 1× = `0.500 s` delivered T1 end card).
- **SFX & BGM:** `BGM: none` per board contract. Placed **45 word-locked organic SFX cues** (`sound_design.json`), every cue kept `>= 0.16 s` clear of scene cuts and silent on the end card.
- **Native listening (`listening: agent`):** Auditioned the raw narration take, the 1× proof mix, and the final 1.25× delivered mix natively via `read_file`: zero leaked delivery tags, natural Indonesian pacing and pronunciation, clean pitch-kept 1.25× intelligibility, and zero SFX masking.

## Verification & independent film review

- **Delivered composition:** `Rev 2c` (`composition_sha256: 6a55d794de727e68bdfc6395f3d8adb64e8b89d60b168e969bc156be2230f6ea`).
- **Automated technical gates:**
  - `hyperframes check --json`: `ok: true`, **`0` errors, `0` warnings** across all 6 categories (`lint`, `runtime`, `layout`, `contrast: 10/10`, `craft`, `audio`).
  - `dom_lint.py`: `status: passed` (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`).
  - 1× proof render (`30 fps`): `audio_boundaries.py --export` **`10/10` passed**; `sound_design.py --export` **`45/45` passed** (`median_vocal_band_snr_db: 36.58 dB`, `longest_severe_masking_s: 0.025 s`).
  - `episode_qa.py --stage verification --dom-lint`: **`status: passed`**, `disclose: []`.
- **Independent review ([video/REVIEW.md](video/REVIEW.md)):** Fresh-context subagent reviewer iterated through three passes before delivery authorization:
  - *Rev 1 (`6.80 / 10`, 4 P0s, 6 P1s):* Identified lid-roof overlap during open-box action shots, missing weighty off-edge action hands in `s02`/`s04`/`s05`/`s07`, keeper placement in `s08`, tight macro framing above captions, sun position mismatch in `s03`, and `s10` dial stroke/tag placement.
  - *Rev 2b (`7.63 / 10`, 1 P0):* Resolved all structural fixes via horizontal `lidSlide`, 2-bone IK action hands, keeper relocation beside the harvest bucket, tuned `Camera2D` (`y=526..544`, `focusBottomY=632`, `75–90 px` caption clearance above `y=1380`), right-sky sun consistency, `tarp-rustle` banana-stem foley swap, and lineless `s10` scale dial; requested closing-signature inspection (`99.3–101.2 s`).
  - *Rev 2c (**`8.13 / 10` — APPROVED FOR DELIVERY RENDER**):* **`19/19` judged rules `[pass]`**, **`0` open P0/P1** (`style_fidelity: 8.2`, `concept_wow: 8.1`, `motion_craft: 8.0`, `design_typography: 8.4`, `finish_texture: 7.9`, `sound_sync: 8.0`, `technical: 8.3`; weakest shot `s06`).

## Final export & content package

- **Master & 1.25× delivery retime:** Rendered 1× `24 fps` standard-quality master (`audio_boundaries: 10/10`, `sound_design: 45/45`, `36.58 dB` vocal SNR), then restamped cleanly to **`30.000 fps`** (`1.25×`, pitch-kept `atempo=1.25`) with retimed captions and exact-match T1 thumbnail:
  - **Video:** `exports/kandang-jangkrik-kalung-halaman.mp4` (`23,838,800` bytes / `22.7 MB`, `1080 × 1920`, `81.200 s`, H.264 `yuv420p`/`bt709` `+faststart`, AAC `48 kHz` stereo, **`-14.02 LUFS`**, **`-3.37 dBTP`**, SHA-256 `7c7796951a73d70edd536f4c9c26b62bf606d6a8708681e862f583683c1a9939`).
  - **Sidecar SRT:** `exports/kandang-jangkrik-kalung-halaman.srt` (`46` retimed cue groups, SHA-256 `9f1f7f1e3f94851cbf538a6dfa915e6ebd0f7ecbc9341d78761910cd9c093498`).
  - **Thumbnail PNG:** [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`, T1 Before/After Diagonal Split, SHA-256 `10f43d9079958ace97affef1d8a9ffce15a754754bb295c557185f63506a050e`).
- **Export quality gate:** `episode_qa.py --stage export --film productions/kandang-jangkrik-kalung-halaman/exports/kandang-jangkrik-kalung-halaman.mp4` -> **`status: passed`**, `disclose: []` (all 11 scenes `longest_static_seconds: 0.0 s`, `first_motion_seconds: 0.2 s`, `empty_frames: 0`, `end_hold_seconds: 0.2 s`).
- **Content package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) complete for all three inherited accounts (`instagram:@bikindihalaman.id`, `youtube:@bikindihalaman_id`, `facebook:Bangun Di Halaman`), affiliate mode `off`, `--delivery=package`.

## Google Drive archive

- **Status:** `ok` (synced on `2026-11-30T19:38:20Z` via `gdrive.py sync kandang-jangkrik-kalung-halaman --graceful`)
- **Remote path:** `budidaya-di-halaman/kandang-jangkrik-kalung-halaman`
- **Folder ID:** `1doxuoFiJWngFtUikuJcJztEztehJlZn7`
- **Folder URL:** [https://drive.google.com/drive/folders/1doxuoFiJWngFtUikuJcJztEztehJlZn7](https://drive.google.com/drive/folders/1doxuoFiJWngFtUikuJcJztEztehJlZn7)
- **Synced files (`4` uploaded, `0` updated, `0` skipped):**
  - `kandang-jangkrik-kalung-halaman.mp4` (`23,838,800` bytes, MD5 `43f7a327360e928c916ce512cee1ba08`, `uploaded`, ID `1HQOclSDkX9aUV_z6lc8NZkCFjZfxi0Pf`)
  - `kandang-jangkrik-kalung-halaman.srt` (`3,216` bytes, MD5 `18cb4f18746563f30b39290f67a046be`, `uploaded`, ID `1ydIfWpqj3KNyswi505KkM3s3z_i2rE6b`)
  - `thumbnail.png` (`400,189` bytes, MD5 `018008d1b3afb39d38dfc11e71c40a90`, `uploaded`, ID `1GNv-ckkzgWEF4TOqp0XCOVucp0WhtcDy`)
  - `CONTENT_PACKAGE.md` (`5,491` bytes, MD5 `e5955cfe4ecb8d1c6881467c99ccaf48`, `uploaded`, ID `1whDXQw_YNXpCHEdlYgPC2c76NkT3rTV6`)

## Current state & next action

- **Current stage:** `content_package` (`complete`)
- **Post-completion cleanup:** Following user request (`cleanup artifak produksi agar storage tetap lega setelah selesai`), heavy untracked build/render artifacts and local `.mp4`/`.srt` copies (permanently archived to Google Drive above) are cleaned up after Git commit and PR handoff, retaining all Git-tracked archive files intact (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`).
- **Next action:** Ready for optional manual upload or Trypost delivery from the Google Drive archive whenever the user requests publishing.
