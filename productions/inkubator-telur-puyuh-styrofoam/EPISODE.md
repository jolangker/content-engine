# Bikin Inkubator Telur Puyuh Otomatis dari Boks Styrofoam

## Brief

- **Slug:** `inkubator-telur-puyuh-styrofoam`
- **Topic & source material:** Product-first backyard hatchery episode (`budidaya-di-halaman`, Pillar: *Hatchery and stock*) anchored on a user-supplied 220V digital thermostat (`Thermostat Digital STC-1000 220V` with waterproof NTC 10K sensor probe) turning an empty fruit styrofoam box into an automatic 50-egg Japanese quail (*Coturnix coturnix japonica*) incubator through **8 single-cause problem–improvement rounds** to a stable Day-17 hatch, counted 40-chick (DOQ) gross local estimate, and wide closing.
- **Topic selection provenance:** `topic_selection: user` (user selected Topik 1 from the 10-topic discovery shortlist on `2026-11-30` and supplied the verified Shopee affiliate link, product specs, and 3 product photos; this human topic acceptance activated `--automation=after-topic`).
- **Board:** `budidaya-di-halaman`, revision 11 (`editorial v10 / visual v5`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v5](../../boards/budidaya-di-halaman/frame.md), [organic SFX kit](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v5`, SHA-256 `f6681ea34e24f8601a41a5dd4543cb166b70ab8fd6bd79b0ef050188400b997d`, zero overrides), validated via `episode_qa.py --contract productions/inkubator-telur-puyuh-styrofoam`.
- **Overlap check:** Checked all 20 existing `budidaya-di-halaman` entries in `TRACKER.json` (including unfinished `jejak-kotoran-kolam-nila`) and all `productions/*` folders on disk. Existing bird/poultry builds cover laying ducks (`kandang-bebek-petelur-kering`), kampung chickens (`kandang-panggung-ayam-kampung`), and a swiftlet house (`rumah-walet-mini-halaman`); zero episodes cover quail (*Coturnix coturnix japonica*), egg incubation, a styrofoam box incubator, or a digital thermostat (`STC-1000`).
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed in warm conversational Indonesian as `"kamu"` (the sole builder/keeper at one backyard terrace table). Purely editorial inside the video: zero store/brand names, zero spoken affiliate CTA, zero product purchase prices mixed into the harvest estimate.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), 4-plane 2.5D illustrated living backyard cutaway, authored at **90.0–112.5 s at 1x** (24 fps master restamped to 30 fps at **1.25x** = **72.0–90.0 s delivered**, pitch kept), closing with an exact-match thumbnail end card (`0.625 s` 1x / `0.5 s` delivered).
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `narration.py`, resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` for the entire episode (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v5 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard air beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user selected Topik 1 (Inkubator Tetas Telur Puyuh dari Boks Styrofoam) and supplied verified STC-1000 affiliate link, specs, and 3 photos on 2026-11-30
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic selection
endpoint: content_package
until: none
delivery: package
git_pr_handoff: enabled (uncapped active automation run after all gates and independent review pass)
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

## Affiliate snapshot (Shopee — opt-in, 1 hero item)

```yaml
affiliate_mode: active (product-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
affiliate_products:
  - id: thermostat-digital-stc-1000-220v
    name: Thermostat Digital STC-1000 220V
    shopee_url: https://s.shopee.co.id/1W19okXJp6
    functional_specs: Pengatur suhu digital listrik 220V AC langsung tanpa adaptor (konsumsi 3 W, relay maks 5 A, rentang ukur -50 s/d 110 °C, presisi ukur & kontrol 0,1 °C, 2 relay pemanas/pendingin, ukuran 8,5 x 7,5 x 3 cm) lengkap dengan probe sensor suhu NTC 10K B3435 kedap air berpanjang kabel ~1 m; memutus dan menyambung arus bohlam pemanas otomatis saat suhu mencapai target.
    visual_notes: Bodi kotak panel abu-abu gelap/hitam kompak (8,5 x 7,5 x 3 cm) dengan dua klip pengunci samping berwarna merah-oranye mencolok, layar LED 7-segmen merah terang menampilkan angka suhu 1 desimal (mis. 37.8°C), indikator titik merah Cool/Heat/Set di kiri layar, 4 tombol kotak abu-abu di kanan (power, S, panah atas, panah bawah), stiker diagram wiring putih di atas bodi, serta kabel hitam ±1 m berujung kapsul probe sensor logam perak silindris yang digantung setinggi telur. Tanpa logo atau nama toko.
    role: hero
```

> **Note:** Strictly 1 hero product per user preference ("cuma bisa affiliate 1 produk per episode"). `boards/budidaya-di-halaman/AFFILIATE.json` currently has 0 entries; this item is snapshotted ad-hoc per `references/affiliate.md`. Inside the video it is referred to purely functionally (`termostat digital otomatis` + `sensornya`) with zero brand/store names, zero purchase price, and zero spoken affiliate CTA.

## Verified event chain (`SOURCES.md` C1–C10)

1. **Premature first system (Hook, C1):** Empty fruit styrofoam box on a backyard terrace table + incandescent bulb + 50 speckled fertile quail eggs → within two hours, the box overheats (`>42 °C`).
2. **Round 1 — Uncontrolled overheating → Digital thermostat STC-1000 + egg-level NTC probe (C1, C2):** Continuous bulb power pushes temperature past 40 °C → mount the 220V digital thermostat in the box side wall and suspend the silver waterproof NTC probe at egg height → relay switches the bulb off/on automatically at ~37.8 °C.
3. **Round 2 — Center hot spot / cold corners → Indirect small circulation fan (C3):** Radiant bulb heat pools in the middle while corner eggs stay cold → mount a small fan aimed at the upper wall → warm air circulates evenly across the box.
4. **Round 3 — Embryo adhesion → Sliding mesh rack & 3× daily egg turning (C4):** Stationary eggs on Day 2 risk embryos sticking to the shell membrane → install a sliding mesh rack and turn eggs 3× daily with pencil marks → embryos develop safely centered.
5. **Round 4 — Dry warm air → Shallow water tray beneath rack (C5):** By Day 5, dry heat evaporates egg moisture too fast → place a shallow water tray on the box floor under the rack → relative humidity stabilizes around ~55% RH.
6. **Round 5 — Infertile eggs rotting → Dark-room flashlight candling at Day 7 (C6):** Clear unfertilized eggs start spoiling in the warm box → candle with a flashlight in the dark and remove clear eggs → only healthy developing embryos remain.
7. **Round 6 — CO₂ buildup in Week 2 → Staggered lower intake & upper exhaust vent holes (C7):** Growing embryos need oxygen, making the sealed box stuffy → punch small lower intake and upper exhaust vent holes → fresh air circulates while temperature holds steady.
8. **Round 7 — Dry hard shells at Day 15 lockdown → Stop turning + wet sponge humidity boost (C8):** Three days before hatch, dry shells trap emerging chicks → stop egg turning and add a damp sponge to the water tray → humidity climbs (~70% RH) and shells soften.
9. **Round 8 — Slippery floor causing splay leg → Fine textured non-slip hatch mesh (C9):** As eggs pip, slick rack surfaces cause newborn quail chicks' legs to slip outward → line the hatch rack with fine textured mesh before sealing → chicks grip firmly and stand upright.
10. **Stable system (C1, C10):** Day 17 — red LED thermostat reads a calm `37.8°C`, humidity and ventilation work seamlessly, and dozens of eggs hatch together into lively chicks.
11. **Monetization (C10):** Count ~40 lively Day-Old Quail (DOQ) chicks in a warm starter basket beside the finished styrofoam incubator; world-anchored paper price tag reads **`40 ekor × Rp2.500`** → **`≈ Rp100.000`** (`estimasi harga peternak / Nov 2026`, conservative unsexed/campuran local DOQ benchmark; gross estimate only).
12. **Closing:** Golden-dusk wide pull-out of the working automatic styrofoam incubator and 40 chicks; congratulation + next-build question with consecutive **`bikin di halaman`** staying yellow + `@bikindihalaman.id` fade-in → hard cut to exact-match `0.625 s` 1x (`0.5 s` delivered) thumbnail end card.

## Hook selection (delegated under active `--automation=after-topic`)

Board performance analysis check: no `boards/budidaya-di-halaman/insights/*/ANALYSIS.md` exists yet. Recent episodes' opening verbs/connectors checked to prevent repetition (`menara-hidroponik-selada`: `tegakkan` / `setelah itu`; `stup-lebah-klanceng-halaman`: `tancapkan` / `lalu`; `menara-cabai-poros-kompos`: `lubangi` / `terus`).

1. **Option 1 (Selected — agent choice under `--automation=after-topic`):** *Immediate overheating shock* (`pasang` / `kemudian`)
   - **Spoken:** `"Kalo kamu pasang bohlam di boks styrofoam bekas, kemudian kamu tata lima puluh telur puyuh, kamu sudah punya inkubator. Tapi dua jam jalan, dalamnya kepanasan."` (25 words; first sentence 19 words ≈ `7.1 s`; `"Tapi"` ≈ `7.5 s`)
   - **Frame 0:** Bare backyard terrace table with open empty fruit styrofoam box, 5 W incandescent bulb socket, and tray of 50 speckled quail eggs; hand mounts the bulb within 0.25 s.
   - **On-screen line:** Cover `Inkubator puyuh / dari boks bekas` (`76 px` DM Sans 900, `puyuh` in `#FFD44D`) + progressive 46 px captions.
   - **Mechanism & rationale:** Fastest concrete causal bridge directly into Round 1's hero mechanism (`Thermostat Digital STC-1000` cutting bulb power automatically), shortest first sentence (`7.1 s < 10.0 s`), fresh verb/connector (`pasang` / `kemudian`), and unmistakable heat-glow visual contrast.
2. **Option 2:** *First-day overheating failure* (`taruh` / `begitu`)
   - **Spoken:** `"Kalo kamu taruh bohlam hangat di boks styrofoam, begitu kamu susun lima puluh telur puyuh, kamu sudah punya mesin tetas. Tapi belum sehari, boksnya terlalu panas."` (26 words)
   - **Frame 0:** Hands positioning bulb over empty styrofoam box and egg tray.
   - **On-screen line:** `Mesin tetas puyuh / boks styrofoam`.
   - **Mechanism:** Slightly less specific time beat ("belum sehari") than Option 1's sharp "dua jam jalan".
3. **Option 3:** *Unstable temperature swing* (`ikat` / `habis itu`)
   - **Spoken:** `"Kalo kamu ikat bohlam pijar di tutup styrofoam, habis itu kamu isi telur puyuh, kamu sudah punya mesin tetas. Tapi suhunya naik turun nggak karuan."` (25 words)
   - **Frame 0:** Tying bulb wire to styrofoam lid above egg tray.
   - **On-screen line:** `Inkubator puyuh / dari boks bekas`.
   - **Mechanism:** Temperature oscillation is harder to read instantaneously at 9 s than an immediate unmistakable red overheating glow.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Word count & voice budget (`episode_qa.py --budget 249 --voice 5g0yKK2JwTRka0IG61Hh`):**
  - Spoken words: **249 words** (within `words_for_range: [224, 280]`).
  - Measured Pribs pace: `2.66 words/sec` → predicted narration `93.6 s`, predicted film `99.9 s` (`fits: true` for `90.0–112.5 s` 1x; `~79.9 s` delivered at 1.25x).
- **First sentence & `"Tapi"` timing:** First sentence = 19 words (`~7.1 s <= 10.0 s`); `"Tapi"` = word 20 (`~7.5 s <= 12.0 s`).
- **Selected hook three parts:** Spoken 4-slot run + Frame 0 bare terrace table with empty styrofoam box/bulb/egg tray + `76 px` cover & `46 px` captions — all verified and matching `SCRIPT.md`.
- **Cold-read check:** Complete 249-word spoken text read standalone without visual cues — every `"kamu"` resolves cleanly to the same backyard builder; every round's cause, action, and result makes sense by ear alone; `"Tapi"` appears only once (hook turn); zero brand/store/CTA language. (Draft repair performed before finalizing: removed an accidental second `"tapi"` from Round 6 and trimmed ~22 excess words from 271 → 249 words so both 2.40 and 2.66 w/s paces fit cleanly inside 90–112.5 s.)
- **Contract judged rules (script scope):**
  - `build-first`: **pass** — 4-slot hook completed with fresh verb `pasang` and connector `kemudian`, starting from empty fruit styrofoam box and 50 eggs, turning at `"Tapi dua jam jalan, dalamnya kepanasan."`
  - `shortfall-before-fix`: **pass** — 8 single-cause rounds (18–23 words / ~7–9 s each), distinct triggers (overheat, uneven heat, embryo sticking, dry air, infertile rot, CO₂ buildup, lockdown hard shell, slippery hatch floor), smooth varied transitions (`Masalahnya`, `Hari kedua`, `Hari kelima`, `Masuk hari ketujuh`, `Masuk minggu kedua`, `Hari kelima belas`, `Giliran ...`), zero repeated `Tapi`.
  - `same-system`: **pass** — one styrofoam box on one backyard terrace table accumulates thermostat+probe, fan, sliding rack, water tray, vent holes, wet sponge, and textured mesh mat through to Day-17 hatch.
  - `final-job`: **pass** — Scene 10 shows the completed incubator holding steady at 37.8 °C on Day 17 as dozens of eggs hatch together.
  - `income-scene`: **pass** — Scene 11 counts ~40 DOQ beside the finished incubator with world-anchored price tag `40 ekor × Rp2.500 ≈ Rp100.000` (`estimasi harga peternak / Nov 2026`), zero profit/payback claim or equipment-cost mixing.
  - `event-map`: **pass** — 19 mapped events (1 hook + 16 problem/fix events + 1 stable hatch + 1 counted harvest/price tag).
  - `closing-lines`: **pass** — congratulation naming built result + `"Habis ini, apa lagi yang mau kamu bikin di halaman?"` with zero intro and zero follow CTA.
  - `ear-test`: **pass** — standalone narration is clear, concrete, and unambiguous.

## Storyboard, audio, review & quality gates

- **Visual storyboard:** [video/STORYBOARD.md](video/STORYBOARD.md), [video/boards/storyboard.html](video/boards/storyboard.html), and [video/boards/storyboard.png](video/boards/storyboard.png) (`1680 × 9336`, `12` frames, `0` broken images). `storyboard_lint.py --strict` passed (`0` errors, `0` warnings) and `episode_qa.py --stage storyboard` passed (`video/verification/quality-gate-storyboard.json`, `disclose: []`).
- **Audio & sound design:**
  - Transport: `elevenlabs_api` (`narration.py`, single take, `eleven_v4`, Pribs `5g0yKK2JwTRka0IG61Hh`), native duration `98.24 s` (`249` words). Agent listened natively to both the raw narration take and the rendered 1× and 1.25× mixes (`listening: agent`).
  - Acoustic boundaries: `audio_boundaries.py` placed `11` integer-frame quiet cuts (`106.333 s` 1× total duration, `3.21 s` Scene 11 price-tag hold, `0.625 s` silent end card); both preflight and `--export` passed (`11/11` quiet seams).
  - Sound design: `38` exact-word-locked organic CC0/Pixabay cues from `boards/budidaya-di-halaman/assets/sfx/` (`BGM: none`); `sound_design.py --export` passed (`38/38` cues matched at `0.0 ms` offset, `median_vocal_band_snr_db: 39.85 dB`, `min_vocal_band_snr_db: 4.17 dB`, `longest_severe_masking_s: 0.0`).
- **Independent review & verification gate:**
  - Independent fresh-context subagent reviewed v1 (flagging 6 P0 + 7 P1 items), all 6 P0 and 7 P1 items were fixed in v2 (clamped per-scene captions, exact whole-word SFX triggers, event-driven 2.5D camera & 4-plane parallax across `s01–s12`, unmistakable `s05`/`s08` dry-air/RH shortfalls & rod detach, unified 7-hole vented basket & continuous sun arc across `s11–s12`, verified closing signature & end-card frames), and the independent re-review passed **18/18 judged rules** and **7/7 jury rubric dimensions (`7–8/10`)** in [video/REVIEW.md](video/REVIEW.md).
  - `npx hyperframes check --json` passed (`0` errors); `dom_lint.py` passed (`12` scenes, `0` Gate G5 fails, `0` readcheck fails).
  - `episode_qa.py --stage verification --dom-lint` passed (`video/verification/quality-gate-verification.json`, `disclose: []`).
- **Delivery export & export gate:**
  - Rendered 1× `24 fps` delivery master (`video/verification/master-24fps.mp4`, `106.333 s`, `2552` frames), retimed cleanly to `1.25×` / `30 fps` with pitch-kept two-pass loudnorm audio:
    - Video: [exports/inkubator-telur-puyuh-styrofoam.mp4](exports/inkubator-telur-puyuh-styrofoam.mp4) (`1080 × 1920`, `30.0 fps`, `85.05 s`, `25.1 MB`, `first_motion_seconds: 0.2`, `longest_static_seconds: 0.0`, `held_share: 0.0`, `-14.02 LUFS`, `-2.86 dBTP`)
    - Sidecar SRT: [exports/inkubator-telur-puyuh-styrofoam.srt](exports/inkubator-telur-puyuh-styrofoam.srt) (`1.25×` synchronized)
    - Thumbnail / end card: [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`, exact match to final `0.50 s` end card; Instagram `cover_offset_ms: 84800`)
  - `episode_qa.py --stage export` passed (`video/verification/quality-gate-export.json`, `disclose: []`).
- **Content package & affiliate check:**
  - [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) completed for all 3 inherited accounts (shared copy, 1 hero Shopee affiliate link `https://s.shopee.co.id/1W19okXJp6`, plain disclosure, copy-ready Pinned Comment, zero rupiah price on affiliate line).
  - `affiliate.py check-package` passed (`status: ok`, `caption_chars: 1421`, `hashtag_count: 5`, `0` errors, `0` warnings).

## Google Drive archive

- **Status:** `ok` (`synced_at: 2026-11-30T07:58:37Z`, `env_source: doppler+dotenv`)
- **Folder URL:** https://drive.google.com/drive/folders/1oC5jcwMexzquN7xh5E7NuZBfXHf9NhTe
- **Folder ID:** `1oC5jcwMexzquN7xh5E7NuZBfXHf9NhTe`
- **Remote path:** `budidaya-di-halaman/inkubator-telur-puyuh-styrofoam`
- **Synced files (4 uploaded, 0 updated, 0 skipped):**
  - `inkubator-telur-puyuh-styrofoam.mp4` (`25,127,996` B, MD5 `160e3d8f55df269ba5a0a29265f9c238`)
  - `inkubator-telur-puyuh-styrofoam.srt` (`2,830` B, MD5 `8c1c89ddf6d92f4c139eb6a44e9473ec`)
  - `thumbnail.png` (`224,825` B, MD5 `b6be1d5b8a8ebd1cb1fd9925f74f8d9e`)
  - `CONTENT_PACKAGE.md` (`4,811` B, MD5 `63b03c67440f6cacb98c9c91eae54923`)

## Stage status & next action

- **Current stage:** `content_package: complete` (delivered under active `--automation=after-topic` with all gates and independent review passed; no external Trypost delivery requested).
- **Next action:** Ready for manual upload from [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) / Google Drive archive, or run `--delivery=draft|queue|publish` if Trypost delivery is later desired.

