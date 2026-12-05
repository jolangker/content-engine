# Bikin Rak Cacing Tanah & Pemisah Kascing di Halaman

## Brief

- **Slug:** `rak-cacing-tanah-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation` with explicit pillar rotation requirement checking both tracker DB and open PRs). Selected Recommended Candidate #1: **Rak Vermikompos Cacing Tanah (*Lumbricus rubellus*) & Pemisah Kascing di Halaman** (*Feed and harvest* pillar rotation).
- **Pillar rotation check:** Inspected Turso tracker DB (`tracker_db.py productions list --board budidaya-di-halaman`), `origin/main` (`topic_inventory.py`), and open GitHub PRs (`gh pr list --state open`):
  - Open PR #75 (`apartemen-kepiting-bakau-halaman`): *Backyard ponds*
  - Open PR #76 (`bak-udang-red-cherry-halaman`): *Hatchery and stock*
  - Recent merged PRs: #72 `kandang-puyuh-petelur-halaman` (*Related backyard builds*), #71 `bedengan-bawang-merah-halaman` (*Related backyard builds*), #70 `rak-ulat-hongkong-halaman` (*Feed and harvest*).
  - **Rotated pillar for this run:** ***Feed and harvest*** (longest overdue pillar across the board sequence and open PRs).
- **Overlap check:** Inspected all 40 `budidaya-di-halaman` entries in Turso DB, 2 untracked workspace folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), and open PRs #75–#76. Existing *Feed and harvest* episodes cover BSF prepupal ramp (`maggot-jalan-ke-wadah`), crickets (`kandang-jangkrik-kalung-halaman`, `boks-ternak-jangkrik-halaman`), underground PVC biopore holes (`lubang-kompos-biopori-halaman`), aquatic *Tubifex* thin-flow water rack (`rak-cacing-sutra-halaman`), green-water *Moina* live feed (`bak-kultur-kutu-air-halaman`), and dry wheat-bran yellow mealworms (`rak-ulat-hongkong-halaman`). **Zero** episodes cover **terrestrial *Lumbricus rubellus* earthworm vermicomposting** in tiered wooden crates with cool fermented bedding & damp burlap cover, four-leg water-and-oil ant moats, sloped leachate drainage into a jerrycan, crushed eggshell pH buffering, wire-mesh rodent/gecko guarding, and an angled rotary/sieve mesh separating live worms from fine *kascing*.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about backyard cultivation and waste-to-feed setups, addressed conversationally as `"kamu"` (sole builder/keeper at one yard corner). Gross collector estimate only; no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-05` via `narration.py --provider elevenlabs --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + storage cleanup of gitignored build artifacts
```

## Topic discovery shortlist (10 rotated *Feed and harvest* candidates)

Evaluated internally under `--topic=auto` after checking `insights.py brief --board budidaya-di-halaman`, Turso DB (`40` board episodes), and open PRs (#75 *Backyard ponds*, #76 *Hatchery and stock*):

1. **Rak Vermikompos Cacing Tanah (*Lumbricus rubellus*) & Pemisah Kascing di Halaman** (`rak-cacing-tanah-halaman`) — **[RECOMMENDED & SELECTED]**
   - *Brief:* Turn a bare yard corner into a tiered wooden crate vermicompost station producing high-protein live earthworms (fish/bird feed & fishing bait) plus dark *kascing*, moving from overnight escape on hot raw compost through cool fermented bedding + damp burlap, ant moats, paranet shade + misting, leachate gutter drainage, buried thin-pocket feeding + crushed eggshell calcium, wire-mesh rat/gecko door, and angled mesh-sifter separation to a weighed `4 kg` live-worm harvest.
2. **Kolam Terpal *Azolla microphylla* Sekat Apung di Halaman** — Shallow framed tarp bed growing fast-multiplying floating bio-feed for poultry/fish, solving scorching sun, wind-piling rot, algae choke, apple snails, rain washout, crowding, and drip-drain collection.
3. **Kandang & Biopond Maggot BSF Terpadu dari Telur ke Panen Mandiri** — Complete yard BSF setup from egg-trap cage and sawdust anti-crawl rim to leachate drain and pupation ramp (partial overlap risk with archived `maggot-jalan-ke-wadah`).
4. **Kolam Kultur *Wolffia* (Mata Lele) Aliran Pelan di Halaman** — Micro-duckweed protein trough for fry and poultry (tiny fronds read less vividly at 2.5D diorama scale than earthworms).
5. **Rak Corong Botol Penetas *Artemia* di Halaman** — Inverted-bottle brine shrimp hatchery with bottom aeration and flashlight phototaxis drain (24-hour cyst hatch feels more like tool prep than multi-week cultivation).
6. **Kolam Budidaya Keong Sawah / Tutut (*Pila ampullacea*) di Halaman** — Mud-and-tarp pond with inward escape lip, calcium supplement, aquatic shade, and trap-basket harvest.
7. **Bak Kultur *Duckweed* (*Lemna minor*) Dua Kolam di Halaman** — Twin-tub floating green-feed bank fed by pond nutrient water.
8. **Komposter Putar Drum Bekas & Panen Pupuk Cair (POC) di Halaman** — Horizontal rotating 200 L drum composter with aeration fins and screened sifter (overlaps waste-compost space of `lubang-kompos-biopori-halaman` and `menara-cabai-poros-kompos`).
9. **Bak Budidaya Cacing Darah (*Chironomus*) Berkelambu di Halaman** — Shallow mud-tray midge-larva setup (too visually close to `rak-cacing-sutra-halaman`).
10. **Kolam Terpal Pakan Hijauan Kangkung Air Terkendali di Halaman** — Aquatic green-feed trough for herbivorous fish and ducks with cut-and-regrow harvesting.

**Why Candidate #1 wins:** Best alignment with top-performing `insights.py` mechanics (`kolam-belut-dalam-drum` overnight escape drama + `kandang-kelinci-pisah-urin` clean separation payoff), rich 3-layer cutaway mechanics across 7 genuinely distinct failure triggers, zero overlap across all 40 DB productions and open PRs #75–#76, and tangible dual utility (live worms + *kascing*).

## Hook options & delegated selection

Three distinct hook options were developed following Editorial v10's 4-slot pattern (`"Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}."`) and `script-craft.md` three-part craft:

1. **Option 1 — Mass Night Escape Drama (Selected under `--automation`)**
   - *Spoken line (27 words; Sentence 1 = 20 words ≈ `8.0 s <= 10.0 s`, `"Tapi"` at word 21 ≈ `8.4 s <= 12.0 s`):*
     `"Kalo kamu susun kotak kayu, terus kamu isi kompos dan tebar bibit cacing, kamu sudah punya rak cacing tanah. Tapi besok paginya cacingnya merayap kabur keluar kotak."`
   - *Frame 0 & first 1 s:* Bare terracotta yard corner; keeper's 2-bone IK arms carry and stack the first wooden slat crate at `t = 0.25 s`, fill dark compost, release wriggling red worms, then next morning worms crawl up and over the rim!
   - *On-screen line:* `RAK CACING TANAH DI HALAMAN` (`#FFF9E8` / `#FFD44D` top cover over subtle scrim).
   - *Mechanism:* High-stakes escape reversal (proven #1 performer pattern from `kolam-belut-dalam-drum`: immediate visual motion + visceral fear of losing stock overnight).

2. **Option 2 — Odor & Pest Swarm Opening**
   - *Spoken line:* `"Kalo kamu paku kotak kayu di sudut teras, lalu kamu timbun sisa dapur dan cacing tanah, kamu sudah punya kotak vermikompos. Tapi tiga hari jalan, semut dan lalat mengerubung bau."`
   - *Frame 0 & on-screen:* Hammering wooden box -> kitchen scrap pile -> ant/fly swarm.
   - *Mechanism:* Nuisance/hygiene shock. Less visually iconic than worms visibly crawling up the exterior wall, and delays the substrate-cooling root cause.

3. **Option 3 — Sifter Separation Tease**
   - *Spoken line:* `"Kalo kamu isi peti plastik dengan tanah lembap, kemudian kamu lepas bibit cacing merah, kamu sudah punya ternak cacing. Tapi pas dicek siang, medianya kering dan cacingnya lemas."`
   - *Frame 0 & on-screen:* Plastic crate + soil -> cracked dry crust under midday glare.
   - *Mechanism:* Environmental desiccation shock. Strong, though Option 1's active crawling movement creates higher 3-second visual hook retention.

**Selection:** **Option 1** selected under active `--automation` (`topic_selection: auto`) because it starts on visibly bare crate stacking within `0.25 s`, keeps Sentence 1 under `8.5 s`, lands the escape twist by `~8.4 s`, and mirrors the board's highest-performing 3-second escape hook mechanic.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **248 spoken words** across 11 scenes (`s01–s11`: `27 + 23 + 21 + 22 + 23 + 22 + 21 + 23 + 17 + 27 + 22`). `episode_qa.py --budget` reported no cached `.media` baseline in this fresh workspace (`budget again after its first take`); at the `2.40–2.50 words/s` Pribs empirical range, `248` words predicts `99.2–103.3 s` speech + `~3.8 s` clean inter-scene breath gaps = **`~103–107 s` at 1×** (**`~82.4–85.6 s` delivered at `1.25×`**), centered cleanly inside `[90.0, 112.5] s`. Will verify and reconcile exact measured timestamps immediately after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 (`"Kalo kamu susun kotak kayu, terus kamu isi kompos dan tebar bibit cacing, kamu sudah punya rak cacing tanah."`) = **20 words** (`~8.0 s <= 10.0 s`); `"Tapi"` arrives at word 21 (`~8.4 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Cold-read & POV continuity check:** Read all 248 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the sole backyard builder/keeper; every pronoun/noun (`cacingnya`, `medianya`, `kaki rak`, `lapisan atas media`, `dasar`, `air lindinya`, `pakannya`, `hamanya`, `ayakan kawat miring`, `kascingnya`) resolves directly from the preceding clause; all quantities and prices (`empat kilo`, `lima puluh ribu per kilo`, `dua ratus ribu`) are spelled naturally in spoken Indonesian. Zero repairs needed.
- **Contract judged rules check (script-applicable):**
  - `[pass]` `build-first`: Four-slot hook opens on bare yard crate stacking, completes both actions before `"kamu sudah punya rak cacing tanah."`, and turns on `"Tapi besok paginya cacingnya merayap kabur keluar kotak."`
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`21–23` words / `~8.4–9.2 s` each at 1×) across 7 distinct triggers (hot fresh compost/light, red ants, midday drying, heavy rain flooding, acidic kitchen scraps, nocturnal rats/geckos, harvest separation), using `"Tapi"` only in `s01` and natural varied transitions (`Media barunya...`, `Dua hari jalan...`, `Pas siang terik...`, `Begitu hujan deras bertampias...`, `Masuk minggu ketiga...`, `Suatu malam...`, `Giliran panen di bulan kedua...`).
  - `[pass]` `same-system`: All 7 modifications accumulate on the same wooden crate rack at the same backyard corner through `s11`.
  - `[pass]` `final-job`: `s09` explicitly tests the completed enclosed, shaded, moated, drained rack under sun and rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs `4 kg` live worms beside the finished rack (`Rp50.000/kg` collector estimate ≈ `Rp200.000`, marked `estimasi`), with *kascing* noted for home pots and zero profit/payback promises.
  - `[pass]` `event-map`: 17 events mapped (`hook` + 14 round problems/fixes + `stable check` + `income`).
  - `[pass]` `closing-lines`: Congratulation naming `"rak cacing tanah sendiri, lengkap dengan panen kascing di rumah"` followed by `"Habis ini, apa lagi yang mau kamu bikin di halaman?"` with consecutive `bikin di halaman`, zero intro and zero follow CTA.


## Storyboard, Audio, Verification & Delivery Log

- **Storyboard ([`video/STORYBOARD.md`](video/STORYBOARD.md) & [`video/boards/storyboard.png`](video/boards/storyboard.png)):**
  - 11-scene, 17-event storyboard in Visual v6 2.5D cut-paper diorama style stored in [`video/STORYBOARD.md`](video/STORYBOARD.md) and captured cleanly after v3 composition fixes into [`video/boards/storyboard.png`](video/boards/storyboard.png).
  - `episode_qa.py --stage storyboard`: **passed** (`disclose: []`).
- **Narration & boundary timing:**
  - Provider: ElevenLabs `eleven_v4` (`Pribs – Friendly Casual Narration`, `5g0yKK2JwTRka0IG61Hh`) via single continuous take (`103.04 s`, `261` aligned word tokens); listened to natively end-to-end with natural Indonesian inflection and zero leaked bracket tags.
  - Placed via `audio_boundaries.py` with `0.40 s` inter-scene silence (`10` clean boundaries) and normalized once to `-14.2 LUFS` / `-2.0 dBTP` into `107.090 s` WAV (`107.600 s` `1×` video clock across `s01–s11`), reconciled across `timing.json`, `STORYBOARD.md`, and `compositions/captions.html`.
- **Independent Jury Review & Verification ([`video/REVIEW.md`](video/REVIEW.md)):**
  - **v1 (`FAIL`, mean `5.93`):** Caught un-zoomed `s02`/`s03` scale, missing night sky/crescent moon in `s07`, daytime sun during `s05`/`s09` storm rain, prop persistence breaks in `s08–s11`, wrapped `s10` price tag, and cropped keeper in `s06`.
  - **v2 (`FAIL`, mean `7.50`):** Confirmed major v2 upgrades (`s02` thermometer cutaway, `s06` keeper-in-frame, `s07` indigo night/crescent/rat, `s09` rain, `s11` dusk, `thumbnail.png`), flagging `s10` `proof-sheet` / `contact-sheet-2` desync + right margin, clipped keeper in `s03`, missing keeper drill/gutter install in `s05`, `s02` `SUHU >30°C` rim overlap, and early `s08` sifter reveal.
  - **v3 (`APPROVE FOR DELIVERY RENDER`):** Fresh-context subagent audited synchronized v3 stills, poses, `storyboard.png`, `proof-sheet.jpg`, `proof-audio.mp3` (`-13.0 LUFS` / `-1.6 dBFS` true peak on draft proof), and `exports/thumbnail.png`: **`19/19` contract rules `[pass]`**, **`0` P0 findings**, **`7/7` rubric dimensions `8.5–9.2/10`** (`style_fidelity 9.2`, `concept_wow 8.8`, `motion_craft 8.5`, `design_typography 8.7`, `finish_texture 8.9`, `sound_sync 8.8`, `technical 8.6`).
  - `episode_qa.py --stage verification --dom-lint` (`composition_sha256: 2817dc1213ddc3bc07faca2857ae9d19dc4d9980dcb356a4058c90b8c1fbd8a1`, `proof.mp4` conformed to `30 fps -c:a copy`): **passed** (`disclose: []`, `g5_fails: 0`, `readcheck_fails: 0`).
  - `npx hyperframes check --json` (final check after last source edit): `ok: true`, `0` errors across `lint`, `runtime`, `layout`, `contrast` (`11/11`), `craft` (`585` samples), and `audio`.
- **Delivery Render, Retime & Export QA:**
  - Rendered `1×` `24 fps` delivery master (`verification/master-24fps.mp4`, `2,583` frames, `55.2 MB`) on Google Colab warm session `ce-cpu`, passed `audio_boundaries.py --export` (`10/10` boundaries) and `sound_design.py --export` (`44/44` cues at `<= 0.02 ms` offset, `35.36 dB` median vocal-band SNR, `0.0 s` severe masking, `bgm: none`), then closed Colab cleanly via `colab_runner.py down` (`ce-gpu: not found`, `ce-cpu: terminated`, `unassigned_orphans: []`).
  - Retimed via FFmpeg two-pass EBU R128 `loudnorm` (`I=-14.0:TP=-1.5:LRA=7`, `measured_I=-12.63`, `measured_TP=-1.23`, `linear=true`) + `setpts=PTS/1.25,fps=30` (`atempo=1.25`) into:
    - [`exports/rak-cacing-tanah-halaman-1.25x.mp4`](exports/rak-cacing-tanah-halaman-1.25x.mp4): `1080 × 1920`, `30.0 fps` (`2,583` frames 1:1), **`86.100 s`**, `26,744,683` bytes (`25.51 MB`), SHA-256 `9ad451d7f01f53b3031432b0e4b0361530a6c269b969fc816070b4ae9a0a7711`, measured **`-14.02 LUFS` / `-2.67 dBTP` / `2.20 LU`**.
    - [`exports/rak-cacing-tanah-halaman-1.25x.srt`](exports/rak-cacing-tanah-halaman-1.25x.srt): `44` cues aligned to `1.25×` word timestamps, `3,151` bytes, SHA-256 `83a4dd7cd3b0e09c40585d4da6128e9aaa573a9d82d822b80542801d8054b99b`.
    - [`exports/thumbnail.png`](exports/thumbnail.png): `1080 × 1920` T1 Before/After Diagonal Split cover PNG, `325,015` bytes (`0.31 MB`), SHA-256 `94e06d056772711837985a55cce160906fb9c87b4bbbfe696ab096b21d70b121`.
  - Inspected `delivered-sheet.jpg` (`5x2` decoded frames) visually and listened natively end-to-end to `delivered-mix.mp3`.
  - `episode_qa.py --stage export --film exports/rak-cacing-tanah-halaman-1.25x.mp4`: **passed** (`disclose: []`).
- **Content Package:** [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) authored with shared Indonesian copy across all three inherited `ACCOUNTS.json` destinations.
- **Google Drive Delivery (`drive_upload`):**
  - **Synced at:** `2026-12-05T21:14:21Z` via `gdrive.py sync rak-cacing-tanah-halaman` (`status: ok`, `env_source: doppler`)
  - **Remote folder:** `budidaya-di-halaman/rak-cacing-tanah-halaman` ([Drive Folder `1qvg9iek99XQLhz7l9jYxb5az5RSemcxT`](https://drive.google.com/drive/folders/1qvg9iek99XQLhz7l9jYxb5az5RSemcxT))
  - **Synced deliverables (`uploaded: 4, updated: 0, skipped: 0`):**
    - `rak-cacing-tanah-halaman-1.25x.mp4`: `26,744,683` bytes, MD5 `550fb303f3df23be46501af555a0eba5`, [Drive link](https://drive.google.com/file/d/1nt0gY2EByEdAJCfzm7K61vfm7Jbzyhsg/view?usp=drivesdk)
    - `rak-cacing-tanah-halaman-1.25x.srt`: `3,151` bytes, MD5 `e9d992c704c4d851b27206e94341eab4`, [Drive link](https://drive.google.com/file/d/1ZlbkzBu8gRUF3t0JTdJru-CXslJmwJcv/view?usp=drivesdk)
    - `thumbnail.png`: `325,015` bytes, MD5 `f4a7c590ef6db58d10a6149f7e8436d2`, [Drive link](https://drive.google.com/file/d/1l03tcImXEQfzyqMop3Iu9Xgw0MWPFHeu/view?usp=drivesdk)
    - `CONTENT_PACKAGE.md`: `8,048` bytes, MD5 `f6fbef454a9c35acc2dd88dd76368f98`, [Drive link](https://docs.google.com/document/d/1PfuitfAH65fZaedFl9A4Ey17hyAx0UES/edit?usp=drivesdk&ouid=105584617522021778164&rtpof=true&sd=true)
- **Storage cleanup:** Per user instruction (`"cleanup artifak produksi agar storage tetap lega setelah selesai"`) and `storage.md#git-archive`, heavy gitignored build/render/media caches removed after successful Drive sync; only the 9 Git-tracked durable archive files (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`) remain locally and in Git.
