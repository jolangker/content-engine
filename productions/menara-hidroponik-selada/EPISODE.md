# Bikin Menara Hidroponik Selada Pipa 4 Inci di Halaman

## Brief

- **Slug:** `menara-hidroponik-selada`
- **Topic & source material:** Product-first backyard cultivation episode anchored on a user-supplied vertical circulating hydroponic tower (`Paket Instalasi Hidroponik Eco Tower 100 - Pipa Hidroponik 4 inc`, 36-hole configuration, 100 cm 4-inch white PVC pipe on an 8-liter food-grade bucket with a 5-watt DC submersible pump, flannel-wick netpots, top internal radial spray ring, anti-seep pocket collar lips, and 4-inch top cap) growing green & red curly lettuce (*Lactuca sativa L.*) from a bare yard corner through **8 single-cause problem–improvement rounds** to a stable tower and fresh home harvest (no monetization scene per user revision on `2026-11-29`).
- **Board:** `budidaya-di-halaman`, revision 11 (`editorial v10 / visual v5`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v5](../../boards/budidaya-di-halaman/frame.md), [organic SFX kit](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v5`) with explicit `user` override on `income-scene` (SHA-256 `1724b79571c8c0a7e6e7b828dbb582457e1240da066cbbe0e3a20bd722e04f7a`), validated via `episode_qa.py --contract productions/menara-hidroponik-selada`.
- **Overlap check:** Inspected `TRACKER.json` (all 19 existing `budidaya-di-halaman` entries, including unfinished `jejak-kotoran-kolam-nila`) and all `productions/*` folders on disk. Existing plant builds cover a single static lettuce wick planter (`pot-sumbu-selada`, pre-v7, no pump/tower/AB Mix/harvest), container potatoes (`kentang-dalam-pot`), aquaponics beds (`akuaponik-lele-dan-kangkung`, `aquaponik-pasang-surut`), mushroom house (`kumbung-jamur-tiram-di-halaman`), and an upright soil/vermicompost chili drum (`menara-cabai-poros-kompos`). Zero episodes cover a **vertical circulating 4-inch PVC hydroponic tower** with a 5 W submersible pump, internal radial spray ring, flanged anti-seep planting pockets, AB Mix circulation, top cap rain/algae shield, periodic sun-rotation, overhead paranet cooling, and chemical-free botanical leaf-pest care.
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed in warm conversational Indonesian as `"kamu"` (the sole builder/keeper at one consistent yard corner). Gross harvest estimate only; no profit, net-income, or payback promise, and no spoken affiliate/brand CTA inside the video.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), 4-plane 2.5D illustrated living backyard cutaway, authored at **90–112.5 s at 1x** (24 fps master restamped to 30 fps at **1.25x** = **72–90 s delivered**, pitch kept), closing with an exact-match thumbnail end card (`0.625 s` 1x / `0.5 s` delivered).
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `narration.py`, resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` for the entire episode (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v5 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic condition beds.

## Execution, review & delivery policy

```text
execution_policy: default
automation_after: none
automation_state: off
human_review: defaults (hook selection, script, visual storyboard, final preview)
pre_render_authorization: pending human final-preview approval
endpoint: content_package
delivery: package
```

## Publishing targets

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (package-only snapshot; no external upload or publication requested):

```yaml
publishing_targets:
  source: board
  board_accounts_file: boards/budidaya-di-halaman/ACCOUNTS.json
  board_accounts_sha256: 1a909556b9081ab0a43a037baba6888e03306d539bd13e8b891a32ea336b7f30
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

## Affiliate snapshot (Shopee — opt-in)

```yaml
affiliate_mode: active (product-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: 362ea96381a7c368a61b3de8bbf093995fb8dab3f4eaea816527ef7b558fe38b
affiliate_products:
  - id: eco-tower-100-pipa-4-inch
    name: Paket Instalasi Hidroponik Eco Tower 100 (Pipa 4 Inch)
    shopee_url: https://s.shopee.co.id/8KrSvzvMEK
    functional_specs: Pipa PVC 4 inci tinggi 100 cm dengan lubang tanam miring anti-rembes (revisi bibir penahan pipa 1,5 inci x 2 cm, pilihan 24/28/30/33/36/42 lubang; episode memakai 36 lubang), ember bekas makanan (food-grade) 8 liter, pompa celup DC 5 watt, netpot dengan sumbu kain flanel, dan tutup pipa 4 inci; terpasang ~80% (rockwool dan benih terpisah).
    visual_notes: Silinder pipa PVC putih 4 inci setinggi 100 cm berdiri tegak di atas ember putih food-grade 8 liter bertutup rapat dengan kabel tipis pompa celup 5W keluar dari tutup; lubang tanam miring zig-zag berbibir penahan putih rapi dengan netpot hitam dan sumbu kain flanel; cincin semprot/pancuran radial melingkar di dalam bibir puncak pipa; tutup pipa 4 inci abu-abu di puncak; ditanami selada keriting hijau dan merah berselang-seling. Tanpa logo/watermark toko.
    role: hero
```

> **Note on board catalog:** `boards/budidaya-di-halaman/AFFILIATE.json` currently holds `0` active entries; this item is snapshotted ad-hoc per `references/affiliate.md` and can be added to `AFFILIATE.json` via `affiliate.py add` if the user wishes to reuse it across future episodes. Inside the video, all references stay purely functional with zero brand/store names, zero spoken affiliate CTA, and zero product purchase price.

## Verified event chain (`SOURCES.md` C1–C9)

1. **Premature first system (Hook):** Bare yard corner with empty white 8-liter food-grade bucket, 5 W submersible pump, 100 cm 4-inch perforated white PVC pipe, and tray of black flannel-wick netpots holding rockwool-started curly green & red lettuce seedlings (`C1`, `C3`). Assemble and turn on the pump → first observable failure (`Tapi ...`).
2. **Round 1 — Seepage at planting pockets (`C2`):** Cascading water runs down the inner pipe wall and seeps out of the open side holes, draining the 8-liter bucket fast → fit raised 1.5-inch × 2 cm inner collar lips (`bibir penahan`) inside the planting pocket mouths → outer wall stays dry and water recycles cleanly to the bucket.
3. **Round 2 — Uneven central stream (`C2`):** A single vertical stream from the 5 W pump drops straight down the middle, missing side netpots and leaving flannel wicks dry → mount a perforated circular radial spray ring inside the top rim of the pipe → water fans radially onto every flannel wick from top to bottom.
4. **Round 3 — Plain-water nutrient deficiency (`C3`):** After a week on plain water, lettuce leaves turn pale yellow and stall → dissolve leafy-vegetable AB Mix nutrient into the 8-liter bucket to target strength (~560–840 ppm, checked with a TDS meter) → new curly green and red leaves sprout lush and bright.
5. **Round 4 — Rainwater dilution & sunlit algae (`C4`):** Heavy rain pours into the uncapped pipe top while sunlight enters the water, diluting AB Mix and turning the reservoir green with algae → cap the top tightly with the 4-inch PVC pipe cap (`tutup pipa empat inci`) and keep the opaque bucket lid closed tight → rainwater sheds outside and the solution stays clean inside.
6. **Round 5 — One-sided sun / etiolation (`C5`):** Two weeks in, lettuce on the sunny side grows full while the shaded back side stretches thin and pale (*etiolasi*) → rotate the tower pipe a quarter-turn every few days on the bucket lid → all 36 heads fill out evenly around the column.
7. **Round 6 — Midday heat & wilting (`C6`):** At scorching midday, the compact 8-liter bucket warms up, dropping dissolved oxygen and wilting upper leaves → stretch a 50% paranet shade net overhead → microclimate cools and crisp leaves perk back up.
8. **Round 7 — Leaf caterpillars & aphids (`C7`):** Entering week four as heads mature, chewing caterpillars (*ulat daun*) and aphids (*kutu daun*) appear under curly leaves → hand-check and spray late-afternoon botanical neem-leaf extract (*pestisida nabati*) with zero synthetic residue → foliage stays crisp and hole-free.
9. **Stable system:** Sun or heavy rain, zero pocket seepage, even radial spray onto every flannel wick, capped top & clean nutrient, evenly rotated lush green-and-red lettuce across all 36 holes.
10. **Monetization (`C8`, `C9`):** At ~35 HST, harvest the 36 heads onto a hanging scale beside the working tower: **`3 kg × Rp25.000 ≈ Rp75.000`** (`estimasi harga kebun / Nov 2026`, conservative lower bound of Cirebon Smart Farm's live `Rp25.000–Rp40.000/kg` direct hydroponic lettuce range; destination: home kitchen, neighbors, or local salad/burger stall). Zero profit/payback promise and zero equipment-cost mixing.
11. **Closing:** Golden-dusk wide pull-out of the complete working vertical lettuce tower; spoken congratulation naming the built result + next-build question containing consecutive **`bikin di halaman`** staying yellow (`#FFD44D`) + `@bikindihalaman.id` handle fade-in → hard cut to exact-match `0.625 s` 1x (`0.5 s` delivered) end card / thumbnail.

## Research & hook selection (pending user choice)

Research verified all 9 claims (`C1–C9`) in [SOURCES.md](SOURCES.md) against Polije (2025), UNRAM, UGM ETD, Farmee.id, Penguin Indonesia, Hidroponikpedia, Neliti, Universitas Brawijaya (`PROTAN`), UIKA Bogor (`JUTEKS`), Distankan Kab. Buleleng, DGW Fertilizer, Kementan (`epublikasi.pertanian.go.id`), Nusantara Hasana Journal, Universitas Udayana (`BETA`), Cirebon Smart Farm (live 2026 catalog), Radar Jember / Jawa Pos (Nov 2025), and Jagad Tani, plus the user's supplied Eco Tower 100 specs and 4 product photos (zero scraping).

**Board performance analysis check:** No `boards/budidaya-di-halaman/insights/*/ANALYSIS.md` exists yet (checked `boards/budidaya-di-halaman/insights/2026-11-28`, empty), so hook options follow Editorial v10 craft rules and avoid recent episodes' opening verbs and connectors (`stup-lebah-klanceng-halaman`: `tancapkan` / `lalu`; `menara-cabai-poros-kompos`: `lubangi` / `terus`; `kumbung-jamur-tiram-di-halaman`: `susun` / `habis itu`).

### Hook options (Editorial v10 four-slot pattern)

1. **Option 1 (Recommended) — Rembesan lubang tanam di nyala pompa pertama (*Immediate hydraulic failure shock*):**
   - *First verb / connector:* `tegakkan` / `setelah itu`
   - *Spoken line (26 words; Sentence 1 = 19 words ≈ `7.5–7.9 s ≤ 10.0 s`; `"Tapi"` at word 20 ≈ `7.9–8.3 s ≤ 12.0 s`):*
     > “Kalo kamu tegakkan pipa empat inci di atas ember, setelah itu kamu isi netpot bibit selada, kamu sudah punya menara hidroponik. Tapi begitu pompa nyala, airnya rembes keluar lubang.”
   - *Frame 0 & `< 1.0 s` motion:* Bare warm-clay yard corner with empty white 8-liter food-grade bucket, 5 W submersible pump, 100 cm white 4-inch perforated PVC pipe, and tray of black flannel-wick netpots with green & red lettuce seedlings; at `0.25 s`, hands stand the pipe on the bucket lid, slip netpots into the holes, and turn on the pump—water immediately seeps out the side pockets onto the ground.
   - *On-screen line:* 46 px DM Sans 800 progressive captions (max 2 lines) + cover/thumbnail headline **Menara selada / di sudut halaman** (yellow `#FFD44D` on **selada**).
   - *Angle & promise:* Opens with an instantly visible, concrete failure that directly matches real-world vertical-tower pain points and organically showcases the product's defining anti-seep pocket lip (`Round 1`) and top radial spray ring (`Round 2`), carrying through all 7 upgrades to a ~3 kg harvest.

2. **Option 2 — Aliran pompa tak merata / separuh bibit layu (*Puzzling internal flow mystery & space contrast*):**
   - *First verb / connector:* `dudukkan` / `kemudian`
   - *Spoken line (25 words; Sentence 1 = 18 words ≈ `7.2–7.5 s ≤ 10.0 s`; `"Tapi"` at word 19 ≈ `7.6–7.9 s ≤ 12.0 s`):*
     > “Kalo kamu dudukkan pipa berlubang di ember berpompa, kemudian kamu selipkan tiga puluh enam bibit selada, kamu sudah punya menara hidroponik. Tapi separuh bibitnya malah layu kering.”
   - *Frame 0 & `< 1.0 s` motion:* Bare yard corner with 8-liter bucket, pump, and white 4-inch pipe; at `0.25 s`, hands seat the pipe on the bucket and slip in 36 black netpots, then a quick cutaway reveals a single central water jet missing half the side flannel wicks so half the seedlings droop.
   - *On-screen line:* 46 px DM Sans 800 progressive captions + cover/thumbnail headline **Tiga puluh enam selada / di satu pipa** (yellow `#FFD44D` on **Tiga puluh enam selada**).
   - *Angle & promise:* Hooks with the surprising 36-plant vertical density and the mystery of wilting plants despite a running pump, leading with the top radial spray ring (`Round 1`) and then tackling side-hole seepage (`Round 2`) once water fans out toward the pipe walls.

3. **Option 3 — Daun pucat kerdil karena baru air biasa (*Relatable beginner biology surprise*):**
   - *First verb / connector:* `sambungkan` / `begitu`
   - *Spoken line (26 words; Sentence 1 = 19 words ≈ `7.5–7.9 s ≤ 10.0 s`; `"Tapi"` at word 20 ≈ `7.9–8.3 s ≤ 12.0 s`):*
     > “Kalo kamu sambungkan pompa ember ke pipa tegak, begitu kamu tanam bibit selada di tiap lubang, kamu sudah punya menara hidroponik. Tapi seminggu jalan, daunnya pucat tak mau besar.”
   - *Frame 0 & `< 1.0 s` motion:* Bare yard corner with bucket, pump, 4-inch pipe, and lettuce tray; at `0.25 s`, hands connect the pump tube to the upright pipe and insert netpots, then a 7-day jump reveals pale, stunted yellow-green leaves.
   - *On-screen line:* 46 px DM Sans 800 progressive captions + cover/thumbnail headline **Bikin menara selada / tanpa tanah** (yellow `#FFD44D` on **menara selada**).
   - *Angle & promise:* Hooks beginners who assume flowing water alone grows lettuce, introducing AB Mix nutrition first and then resolving pocket seepage, top spray distribution, top cap rain/algae shield, rotation, midday paranet shade, and leaf pests.

- **Recommendation:** **Option 1** — immediate, unmistakable visual tension inside the first second of pump operation; naturally spotlights the product's signature anti-seep pocket collar and radial top spray ring in Rounds 1–2 before moving cleanly through nutrition, weather, light, heat, and pests.
- **Selected hook:** **Option 1** (`hook_selection: user`, chosen on `2026-11-29` via user reply `"opsi 1"`).

## Script check (`SCRIPT.md` v1 — ready for human review)

- **Spoken word count & budget:** **243 spoken words** across 11 scenes (`s01–s11`). Ran `episode_qa.py --budget 242 --voice 5g0yKK2JwTRka0IG61Hh --production productions/menara-hidroponik-selada` → `No measured narration for voice 5g0yKK2JwTRka0IG61Hh: budget again after its first take` (fresh clone without cached `.media` voice files). Planning at the `script-craft.md` `2.40 words/s` default gives `~101.3 s` raw speech / **`~106.8 s`** 1x composition (with quiet boundaries, `≥3.0 s` tag hold, and `0.625 s` end card), and at Pribs's recorded empirical `~2.62 words/s` pace (`stup-lebah-klanceng-halaman`, also 243 words) gives **`~97.5–99.0 s`** 1x (`~78.0–85.4 s` delivered at `1.25x`) — squarely inside `90.0–112.5 s` 1x.
- **First sentence & `"Tapi"` turn check:** Sentence 1 (`"Kalo kamu tegakkan pipa empat inci di atas ember, setelah itu kamu isi netpot bibit selada, kamu sudah punya menara hidroponik."`) = **21 words** (`~8.0–8.75 s ≤ 10.0 s`); `"Tapi"` arrives at word 22 (`~8.4–9.17 s ≤ 12.0 s`). `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:**
  - *Spoken:* “Kalo kamu tegakkan pipa empat inci di atas ember, setelah itu kamu isi netpot bibit selada, kamu sudah punya menara hidroponik. Tapi begitu pompa nyala, airnya rembes keluar lubang.”
  - *Frame 0 & `<1.0 s` motion:* Bare yard corner with empty white 8 L food-grade bucket, 5 W pump, 100 cm white 4-inch perforated PVC pipe, and tray of black flannel-wick netpots with green/red lettuce seedlings; hands stand pipe and insert netpots from `0.25 s`, then pump turns on and water seeps out the side holes.
  - *On-screen:* 46 px DM Sans 800 progressive captions (max 2 lines) + 76 px cover / 104 px thumbnail **Menara selada / di sudut halaman** (yellow `#FFD44D` on **selada**).
- **Cold-read & POV continuity check:** Read complete standalone narration without headings or visual cues. Every `"kamu"` resolves unambiguously to the single backyard builder/keeper; every cause, physical intervention, and visible result resolves by ear alone. Pre-lock repairs applied: replaced undefined `"sumbu samping"` with `"netpot samping"` in `s03`, changed `s04` result line from `"Tunasnya cepat rimbun"` to `"Daunnya kembali hijau"` (direct visual answer to `"pucat"` and avoids repeating `"rimbun"`), changed `s08` ending from `"Daunnya mulus lagi"` to `"Seladanya mulus utuh"` (avoids repeating `"lagi"` after `s07`), and varied `"sekitar"` in `s10` to `"kira-kira … sekitar … kurang lebih"`.
- **Editorial affiliate purity check:** Zero store names, zero brand hype (`Eco Tower 100` / `BRUNOMAS` omitted), zero product purchase price, and zero spoken affiliate/link CTA inside `SCRIPT.md`.
- **Script-relevant judged rules:**
  - `[pass] ear-test`: Single `"kamu"` keeper POV resolves across all 11 scenes; numbers and units spelled naturally as spoken.
  - `[pass] build-first`: Hook completes all four Editorial v10 slots with ordinary punctuation from bare materials (`ember`, `pipa empat inci`, `netpot bibit selada`) to visible side-hole seepage on pump start.
  - `[pass] shortfall-before-fix`: 7 distinct single-cause problem–improvement rounds (`s02–s08`, 20–21 words / `~8.0–8.8 s` each) with varied natural transitions (`Masalahnya`, `Seminggu jalan`, `Begitu hujan deras turun`, `Masuk minggu kedua`, `Pas tengah hari`, `Minggu keempat`) and immediate on-screen tests; `"Tapi"` used only in the hook.
  - `[pass] same-system`: Same upright white 4-inch PVC tower on an 8-liter white food-grade bucket in one yard corner retains all 7 upgrades (inner collar lips, top radial spray ring, AB Mix circulation, grey 4-inch top cap, quarter-turn rotation balance, overhead 50% paranet shade, clean botanical-protected foliage) through `s11`.
  - `[pass] final-job`: `s09` shows the completed 7-upgrade tower handling rain and sun without seepage before the income scene.
  - `[pass] income-scene`: `s10` weighs the first 35-day harvest (`3 kg × Rp25.000 ≈ Rp75.000`, `estimasi harga kebun / Nov 2026`, kitchen or neighborhood warung) with zero profit promise and zero product-cost mixing.
  - `[pass] event-map`: 18 mapped events (hook + 7 problems + 7 fixes + stable check + income scene + closing/end card); every finished component enters visibly in `s01–s08`.
  - `[pass] closing-lines`: Zero channel intro; `s11` congratulates the viewer on the built lettuce tower and asks the next-build question containing consecutive `"bikin di halaman"`, with no follow prompt.

## Storyboard verification (v2 — ready for human review)

- **User revision (`2026-11-29`):** *"gausa ada ada scene monetisasi deh. jadi tambah 1 loop aja"* → removed monetization/price-tag scene (`income-scene` overridden with `authority: user` in `CONTRACT.json`), added **Round 8 (`s09`)**: root/rockwool debris clogging the 5 W submersible pump intake → wrap pump in a fine woven mesh filter pouch (`kantong jaring halus`) restoring full top spray pressure (`SOURCES.md` C8), and expanded **`s10`** into the 8-upgrade stable system + fresh 36-head harvest into a woven basket and home ceramic salad bowl.
- **Script v2 check (`SCRIPT.md` v2):** **243 spoken words** (`s01–s11`, 19 events, `1` `"Tapi"` in hook only, `~98–106 s` est. 1×). Cold-read passes cleanly (`Jelang panen` transition on Round 8, zero repetition of `"lagi"`).
- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames (`101.500 s` estimated 1× = `81.200 s` at `1.25×`), 19 mapped events, differentiated adjacent shot scales (`wide`, `close cutaway`, `medium`, `close cutaway`, `medium-wide`, `medium`, `wide`, `close cutaway`, `medium`, `medium-wide`, `wide`; longest run `1`) and camera moves (`push`, `pan`, `push`, `pan`, `pull`, `pan`, `pull`, `push`, `pan`, `push`, `pull`; max push streak `1`). `storyboard_lint.py --strict` **passed** (`0` errors, `0` warnings).
- **Styled stills, poses & combined board:**
  - [video/boards/stills/](video/boards/stills/) — 11 styled `1080 × 1920` scene stills (`s09` & `s10` refreshed for Round 8 & fresh harvest).
  - [video/boards/poses/](video/boards/poses/) — 25 progression poses (`hook-0.00s.png`, `hook-0.80s.png`, `hook-3.20s.png`, plus `01-a-start.png`..`11-b-end.png`).
  - [video/boards/storyboard.html](video/boards/storyboard.html) & [video/boards/storyboard.png](video/boards/storyboard.png) (`36/36` images loaded, `DM Sans` loaded, `0` broken images). Visually inspected `s09`/`s10` captures and updated `storyboard.png` directly.
- **Gate verdict:** `episode_qa.py --stage storyboard` **passed** (`disclose: []`, [video/verification/quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json)).

## Audio, animation & verification (Pass 2 — ready for human final preview)

- **Narration (`eleven_v4`, board voice Pribs):** Single continuous take via `elevenlabs_api` (`narration.py`, `voice_id: 5g0yKK2JwTRka0IG61Hh`, `request_sha256: 76f0159842085fb810e358564e2a656fff8f1e7be664cb94af295ce6dc58735c`, cached at `video/.media/audio/voice/narration-76f0159842085fb810e3.mp3`, `96.24 s`, `242` tokens). Natively listened: zero delivery tags read aloud, crisp Indonesian pronunciation, zero clipped edges.
- **Placed timeline & audio boundaries:** Placed on exact integer 30-fps boundaries totaling **`100.000 s` at `1×`** (`2,400` frames @ `24 fps` → **`80.000 s` delivered at `1.25×` / `30 fps`**, `end_card_start_s: 99.375`, `end_card_duration_s: 0.625`), two-pass loudnorm to `-15 LUFS / -2 dBTP` at [video/assets/audio/narration-placed.mp3](video/assets/audio/narration-placed.mp3). `audio_boundaries.py --export` **passed** (`10/10` quiet scene seams).
- **Organic SFX & condition beds:** `40` word-locked organic cues from `boards/budidaya-di-halaman/assets/sfx/` in [video/sound_design.json](video/sound_design.json) (`bgm: none`). `sound_design.py --export` **passed** (`40/40` cues matched within `0.02 ms`, `median_vocal_band_snr_db: 34.26 dB`, `0.0 s` severe masking). Natively listened to full mixed `verification/proof-audio.mp3` (`listening: agent`).
- **Draft proof & independent jury review:**
  - Proof artifact: [video/verification/proof.mp4](video/verification/proof.mp4) (`1080×1920`, `24 fps`, `100.000 s`, `46.3 MB`, `sha256: f4b35f943e85112ac9580e8c393c0006449692de8694d298cfc11e4f1704c462`)
  - Review sheets: [video/verification/review-sheet-1.jpg](video/verification/review-sheet-1.jpg), [video/verification/review-sheet-2.jpg](video/verification/review-sheet-2.jpg)
  - Independent reviewer (`research` subagent `59ea9f28-5c4d-4814-99ce-953aeda692b6`): Pass 1 `REVISE` (5 P0, 6 P1) → Pass 2 **`APPROVE`** (all 5 P0 & 6 P1 fixed; `18/18` judged rules passing including `authority: user` override on `income-scene`; all 7 rubric dimensions `7.8–8.4 / 10`). Recorded in [video/REVIEW.md](video/REVIEW.md).
- **Verification quality gate:** `episode_qa.py --stage verification --dom-lint` **passed** (`status: passed`, `disclose: []`, `composition_sha256: 977f78010f5d70a58a5993d95311b621de1a64a4c6788ba0ecd0044499032a54`, [video/verification/quality-gate-verification.json](video/verification/quality-gate-verification.json)).

## Export, Content Package & Google Drive Archive (complete)

- **User approval (`2026-11-30`):** User approved final preview (`"approve"`).
- **1× Delivery master (`24 fps`):** [video/verification/master-24fps.mp4](video/verification/master-24fps.mp4) (`70.6 MB`, `100.000 s`, `2,400` frames, `sha256: facf57499db3579d9b64521cd057847d16a3c033c55257a73ef5b5c88774ea58`). Verified `audio_boundaries.py --export` (`passed`, `10/10`) and `sound_design.py --export` (`passed`, `40/40` cues `<= 0.02 ms`, `34.26 dB` median vocal-band SNR, `0.0 s` severe masking).
- **1.25× Delivered film (`30 fps`, pitch-kept):** [exports/menara-hidroponik-selada.mp4](exports/menara-hidroponik-selada.mp4) (`1080×1920`, `30.0 fps`, `2,400` frames, exact **`80.000 s`**, `42,105,032` bytes / `40.15 MB`, `sha256: cff5bf4b74112612a71dc2952de08f9727980159fb8437e90de4b4074f06112d`). Two-pass EBU R128 loudnorm measured at **`-14.03 LUFS`**, **`-2.78 dBTP`**, `LRA 2.30 LU`. Natively listened (`verification/delivered-audio.mp3`, `listening: agent`).
- **Thumbnail & sidecar SRT:**
  - [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, `561,832` bytes, `sha256: 13e3d19f232cec7d30c09b28ce5190741e0d3185cf1d165c0bf76b20a5d548f5`, exact-match end card frame at `79.750 s`, `cover_offset_ms: 79750`)
  - [exports/menara-hidroponik-selada.srt](exports/menara-hidroponik-selada.srt) (`51` cues, `3,508` bytes, `sha256: 5abdf90d7d0645d69ce29e7db4c6b2ee8763bc3445a806298e3e4d5d8a8dc083`)
- **Export quality gate:** `episode_qa.py --stage export --film exports/menara-hidroponik-selada.mp4` **passed** (`status: passed`, `disclose: []`, [video/verification/quality-gate-export.json](video/verification/quality-gate-export.json)).
- **Content package & affiliate verification:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (shared Indonesian copy for Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman`; `1,331` chars, `5` hashtags, `Perlengkapan yang dipakai:` + plain Shopee disclosure + copy-ready `### Pinned Comment`). Verified via `affiliate.py check-package` (`status: ok`, `0` errors, `0` warnings).
- **Google Drive archive (`gdrive.py sync`):**
  - `drive_archive`: `ok` (`synced_at: 2026-11-30T01:48:31Z`, `env_source: doppler`)
  - `remote_path`: `budidaya-di-halaman/menara-hidroponik-selada`
  - `folder_id`: `1l8fGhF21-9GW3g07rHpNPDlJVa-qZnG1`
  - `folder_url`: `https://drive.google.com/drive/folders/1l8fGhF21-9GW3g07rHpNPDlJVa-qZnG1`
  - Synced files (`4` uploaded, `0` updated, `0` skipped):
    - `menara-hidroponik-selada.mp4` (`uploaded`, `42,105,032` B, MD5 `20a63d164149c1ccd2f326f6f9364884`)
    - `menara-hidroponik-selada.srt` (`uploaded`, `3,508` B, MD5 `d96350b6d5a6b0ae6437f22823a8b79d`)
    - `thumbnail.png` (`uploaded`, `561,832` B, MD5 `eca36e9d9f7b5c8dffcb377780dd2c1f`)
    - `CONTENT_PACKAGE.md` (`uploaded`, `7,934` B, MD5 `e03c0f189d070c4a0914b36c199ab7c6`)

## Current state

- `stage`: content_package
- `status`: complete
- `user_approval`: Hook Option 1 approved (`2026-11-29`); `SCRIPT.md` v1 approved (`"cocok"`, `2026-11-29`); revised to 8 rounds / no monetization (`2026-11-29`); `SCRIPT.md` v2 & visual storyboard v2 approved (`"approve"`, `2026-11-29`); final preview approved (`"approve"`, `2026-11-30`)
- `next_action`: ready for manual upload or optional Trypost draft/schedule/publish on user request (package-only endpoint; no external Trypost upload executed)
