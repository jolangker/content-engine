# Drum Budidaya Tauge Otomatis di Halaman

## Brief

- **Slug:** `drum-tauge-otomatis-halaman`
- **Topic & angle:** Backyard automatic mung-bean sprout barrel (*drum tauge otomatis halaman*, *Vigna radiata*, 60 L food-grade barrel, Pillar: *Feed and harvest*, opt-in Shopee affiliate hero: **TIMER SWITCH DIGITAL Stop Kontak Listrik Otomatis Programmable**): building an automated backyard sprout drum from bare materials in one yard corner, solving stagnant-water slimy root rot with an elevated 10 cm perforated false bottom and bottom drain valve, eliminating missed 3-hour rinses and fermentation heat with an overhead PVC spray ring driven by a dry-sheltered programmable digital timer socket, preventing green bitter sprouts with opaque black wrap and baffled PVC light-trap air elbows, producing stout crunchy stalks using a clean weighted perforated press plate, shielding midday tropical heat with a wide-eave 75% paranet roof, blocking ants and fruit flies via 4-leg water ant moats and fine-mesh pipe screens, and separating stubborn green seed hulls via a flowing-water strainer wash trough through to a weighed Day-4 `10 kg` harvest (`≈ Rp80.000` conservative traditional market gross estimate, `Des 2026`).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Evaluated 10 zero-overlap affiliate candidates across all four board pillars and selected **Candidate #1 — Drum Budidaya Tauge Otomatis di Halaman + Stop Kontak Timer Digital Otomatis** (*Feed and harvest* pillar rotation — freshest pillar after five runs covering *Backyard ponds*, *Related backyard builds*, and *Hatchery and stock*).
- **Insights alignment:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts): `Premature Build -> Turn` achieves `3.15×` median multiple, `44.94%` median retention, and `77.2%` 3 s hold; top outliers combine iconic, immediately recognizable Indonesian household setups with sharp mechanical cutaways (`rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG). Everyday kitchen-staple tauge sprouting in 4 days inside a 60 L barrel directly matches that high-curiosity household utility while addressing real practitioner bottlenecks (sour root rot, 3-hour midnight rinsing, green bitterness, weighted thickening, and hull washing) and anchoring conservatively to dated local market pricing (`Rp8.000/kg`).
- **Overlap check:** Inspected all 61 `budidaya-di-halaman` rows in Turso (`topic_inventory.py --board budidaya-di-halaman`), 2 unrelated local untracked folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, and both open GitHub PRs (`#115 kebun-seledri-pengabut-halaman`, `#116 kolam-ikan-bawal-halaman`). Zero overlap on mung bean sprouts (*tauge/kecambah*), plug-in AC digital timer switches, weighted sprout press plates, or flowing-water hull separation. (Distinct from `rak-talang-stroberi-halaman` which used a faucet hose micro-drip timer for soil-gutter strawberries.)
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard cultivation, addressed conversationally as `"kamu"` (sole builder/keeper at one sunlit backyard corner). Strictly editorial inside the video: zero brand/store names, zero logos, zero spoken affiliate CTA, zero product purchase prices mixed into the harvest valuation. Gross market-reference estimate only (`10 kg × Rp8.000 ≈ Rp80.000`, `estimasi pasar / Des 2026`, anchored to the lowest active Bogor market panel price at Pasar Jambu Dua `Rp8.000/kg` and bulk traditional market baseline `Rp7.000–Rp8.000/kg`, with explicit spoken gross-estimate caveat).
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6/v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Standalone **Thumbnail D — X-Ray Secret Spotlight** (`exports/thumbnail.png`) delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with frame-aligned foley and low-gain diegetic yard/water beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy transient production artifacts after completion
affiliate_fallback_policy: user authorized continuing without affiliate only if affiliate hits a blocker (not triggered — verified Shopee Affiliate link resolved cleanly)
```

## Destination accounts snapshot

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):

- `instagram`: `@bikindihalaman.id`
- `youtube`: `@bikindihalaman_id`
- `facebook`: `Bangun Di Halaman`

## Affiliate snapshot (Shopee — opt-in, 1 hero item)

Resolved via authenticated Shopee Affiliate portal (`affiliate.shopee.co.id`, Chrome CDP `http://127.0.0.1:9222`, `affiliate.py search` + `affiliate.py shorten`, zero public scraping) with product thumbnail inspected directly via `read_file`:

```yaml
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
affiliate_products:
  - id: stop-kontak-timer-digital-otomatis
    name: TIMER SWITCH DIGITAL Stop Kontak Listrik Timer Otomatis Programmable
    shopee_url: https://s.shopee.co.id/7VIcKzO8O1
    origin_url: https://shopee.co.id/product/34640423/21584849255
    sub_ids: [budidayaDiHalaman, drumTaugeOtomatisHalaman]
    portal_evidence: Minigarden Indonesia ( MGI ) (Star+), rating 4.94, 140 sales, 8.5% Xtra Commission (verified via authenticated affiliate.shopee.co.id CDP portal on 2026-12-09)
    functional_specs: Programmable 220-240V AC 50Hz digital plug-in timer switch (max load 10A / 2300W) with built-in rechargeable Ni-MH 1.2V 40mAh memory backup battery for automated multi-cycle daily ON/OFF pump scheduling
    visual_notes: Clean matte-white vertical rounded-rectangle plug-in timer unit with an upper monochrome green-grey LCD time display ("AUTO"), two tidy rows of rectangular white programming buttons, a small glowing red indicator LED on the left, and a circular recessed Indonesian Type-F 2-pin grounded socket at the bottom (no brand logo drawn on screen)
    role: hero
```

## Topic discovery shortlist (10 zero-overlap affiliate candidates)

Evaluated internally under `--topic=auto --affiliate --automation` after inspecting `insights.py brief --board budidaya-di-halaman`, all 61 Turso rows, local folders, `origin/main`, and open PRs (`#115`, `#116`). Each candidate pairs 1 unexpectedly useful hero gadget, its visual cutaway payoff, and Shopee Indonesia search keywords:

1. **Drum Budidaya Tauge Otomatis di Halaman (`drum-tauge-otomatis-halaman`) — [RECOMMENDED & SELECTED]** (*Feed and harvest*)
   - *Brief:* Turn a `60 L` backyard plastic drum into an automated 4-day mung-bean sprout producer with false-bottom drainage, timed 3-hour rinsing, lightproof black wrap + baffled PVC air elbows, a weighted press plate for plump stalks, paranet roof, 4-leg ant moats, and a flowing-water hull wash trough (`2 kg` → `10 kg` harvest).
   - *Hero product:* **Stop Kontak Timer Digital Otomatis Programmable** (`https://s.shopee.co.id/7VIcKzO8O1`) — *Aha payoff:* switches the overhead spray ring pump on/off every 3 hours day and night so sprouts never overheat or sour while you sleep.
   - *Shopee keywords:* `stop kontak timer otomatis`, `timer digital stop kontak listrik`, `digital timer switch pompa`
2. **Boks Komposter Panas Bokashi & POC Sisa Dapur di Halaman** (*Feed and harvest*)
   - *Brief:* Build a dual-chamber backyard hot-composter & liquid-fertilizer bin converting kitchen waste into dark crumbly compost and drained POC without maggot odor.
   - *Hero product:* **Termometer Kompos Batang Panjang Stainless (0–120°C)** — *Aha payoff:* dial needle proves the core hit `55–65°C` thermophilic kill zone in cutaway.
   - *Shopee keywords:* `termometer kompos batang panjang`, `thermometer tanah stainless kompos`
3. **Kebun Pembibitan Cangkok Tabulampot Jeruk Nipis di Halaman** (*Hatchery and stock*)
   - *Brief:* Establish a backyard mother-tree citrus propagation bench rooting multiple disease-free air-layered saplings without tearing messy plastic wraps.
   - *Hero product:* **Bola Cangkok Akar Transparan (Air Layering Propagation Ball)** — *Aha payoff:* snap-lock clear sphere reveals white root mass forming around the scored branch in X-ray cutaway.
   - *Shopee keywords:* `bola cangkok akar transparan`, `alat cangkok tanaman rooting ball`
4. **Kumbung Mini Jamur Merang Media Jerami di Halaman** (*Feed and harvest*)
   - *Brief:* Construct a compact warm-fermentation straw-bed volvariella mushroom house solving temperature-humidity swings, straw drying, and ink-cap contamination.
   - *Hero product:* **Termometer & Higrometer Digital Probe Kabel** — *Aha payoff:* remote external LCD shows internal bed warmth (`32–36°C`) and humidity (`85–90%`) without opening the warm door.
   - *Shopee keywords:* `hygrometer digital probe kabel`, `termometer kelembaban jamur probe`
5. **Bak Pemijahan & Pendederan Ikan Molly / Platy di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a sunlit backyard livebearer breeding tub protecting newborn fry from cannibalistic adults through clean filtration and sorting to juvenile harvest.
   - *Hero product:* **Breeding Box Akrilik Sekat V-Slot Pemisah Burayak Otomatis** — *Aha payoff:* newborn fry slip instantly through the narrow V-slot into the safe bottom nursery away from hungry adults.
   - *Shopee keywords:* `breeding box akrilik ikan`, `kotak pemisah burayak v slot`
6. **Kolam Ternak Tutut / Keong Sawah Bersih di Halaman** (*Backyard ponds*)
   - *Brief:* Build a lined backyard freshwater apple-snail (*Pila ampullacea*) rearing & clean-water purging pond using cheap wilted kitchen greens and crushed-eggshell calcium.
   - *Hero product:* **Filter Spons Biologis Tenaga Aerator (Bio Sponge Filter)** — *Aha payoff:* gentle air-lift sponge clears murky snail water without sucking tiny baby snails.
   - *Shopee keywords:* `bio sponge filter aerator`, `filter spons akuarium kolam mini`
7. **Rak Microgreens Lobak & Bunga Matahari Bertingkat di Teras** (*Feed and harvest*)
   - *Brief:* Build a shaded 3-tier shaded patio microgreens rack preventing damping-off mold, leggy stretching, and uneven canopy light through to 10-day tray harvest.
   - *Hero product:* **Lampu Grow Light LED Full Spectrum Strip** — *Aha payoff:* uniform under-shelf spectrum turns stretched pale stems into thick emerald microgreens.
   - *Shopee keywords:* `lampu grow light led strip`, `lampu tumbuh tanaman rak hidroponik`
8. **Tabulampot Buah Tin (Ara / *Ficus carica*) Anti Busuk Akar di Halaman** (*Related backyard builds*)
   - *Brief:* Grow backyard potted figs solving tropical rain root rot, leaf rust, fig-fruit splitting, and ants/birds through to ripe harvest.
   - *Hero product:* **Alat Ukur Kelembapan Tanah 3-in-1 Analog Tanpa Baterai** — *Aha payoff:* battery-free metal probe needle shows deep pot wetness before overwatering rots roots.
   - *Shopee keywords:* `soil moisture meter analog 3 in 1`, `alat ukur kelembapan tanah tanpa baterai`
9. **Kandang Ternak Marmut Pedaging/Hias Anti Bau di Halaman** (*Related backyard builds*)
   - *Brief:* Build an elevated easy-clean guinea pig hutch with hay-saving feeder, cool ceramic tile, and spill-proof hydration for backyard breeding.
   - *Hero product:* **Botol Minum Gantung Ujung Bola Baja Ganda** — *Aha payoff:* stainless ball-bearing nozzle dispenses clean drops on tongue contact with zero wet bedding.
   - *Shopee keywords:* `botol minum marmut bola baja`, `botol minum kelinci marmut anti bocor`
10. **Kolam Pembesaran Ikan Wader Pari Arus Mengalir di Halaman** (*Backyard ponds*)
    - *Brief:* Build a circular current-driven backyard rasbora (*Rasbora argyrotaenia*) pond using low-cost green-water + fine-pellet feeding and anti-jump mesh.
    - *Hero product:* **Mini Wave Maker Pompa Pembuat Arus Mini** — *Aha payoff:* compact propeller pump creates steady circular river flow keeping active river fish healthy.
    - *Shopee keywords:* `mini wave maker aquarium`, `pompa pembuat arus kolam mini`

**Why Candidate #1 wins:** Zero overlap across all 61 board productions and both open PRs; rotates cleanly back into the neglected *Feed and harvest* pillar; stars an everyday Indonesian kitchen staple with a dramatic 4-day transformation (`2 kg` → `10 kg` tauge); unlocks 7 genuinely distinct practitioner bottlenecks; and pairs seamlessly with a live-verified Shopee Star+ Xtra Commission (`4.94` rating, `8.5%` commission) digital timer switch from `Minigarden Indonesia ( MGI )` with an unmistakable visual cutaway and Thumbnail D spotlight!

## Hook options & delegated selection

Drafted 5 Editorial v12 4-slot candidates (`premature-build-turn`) rotating opening verbs/connectors away from recent episodes (`kandang-ayam-petelur-mini`: `rangkai`/`habis itu`; `kandang-koloni-lovebird-halaman`: `pasang`/`lalu`; `kolam-ikan-betok-halaman`: `pancang`/`habis itu`) and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Soaked Mung Beans Poured into Drum & Next-Morning Slimy Sour Bottom (`tuang` / `kemudian`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; standalone `script_lint.py` **`74 STRONG`** / contract `--stage script` check below).
   - **`fails_when` check:** Passes — Frame 0 shows bare yard corner, empty blue `60 L` drum, bowl of soaked mung beans, and water pitcher (`0.25 s` pour motion), Sentence 1 = `17` words (`7.08 s <= 10.0 s`), `"Tapi"` hits at word `18` (`7.08 s <= 12.0 s`), and the stagnant-water cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: `COLOKAN TIMER INI BIKIN DRUM TAUGE PANEN 10 KG TANPA BEGADANG!` · Opening cover (`4` words): `DRUM TAUGE` / `PANEN 4 HARI!` · Thumbnail D: `DRUM TAUGE` (`#FFF9E8`) / `PANEN 4 HARI!` (`#FFD44D`) + spotlight `TIMER INI!`.
   - **Spoken opening (27 words; S1 = 17 words):**
     `"Kalo kamu tuang kacang hijau rendaman ke drum, kemudian kamu siram air, kamu sudah punya drum tauge. Tapi besok paginya, lapisan bawah malah bau asam berlendir."`
   - **Frame 0 & `<1.0 s` motion:** Bare sunlit yard corner with empty blue barrel, bowl of soaked green mung beans, and pitcher; at `t = 0.25 s` 2-bone IK keeper pours soaked beans into the drum, pours rinse water, then next-morning cutaway exposes pooled bottom water and slimy sour lower layer.
   - **On-screen line:** `DRUM TAUGE` / `PANEN 4 HARI!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 4 HARI!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Wet Beans Sealed in Backyard Drum & Half-Spoiled Mass (`masukkan` / `terus`)**
   - **Formula:** `premature-build-turn` (standalone `script_lint.py` `70 WORKABLE`, `STAKES 86`, `CURIOSITY 84`).
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu masukkan kacang hijau basah ke drum halaman, terus kamu tutup rapat, kamu sudah punya drum tauge. Tapi besoknya, setengah tumpukannya malah membusuk bau asam."`
   - **Assessment:** Good stakes, but skipping the visible water pour hides the exact drainage cause shown in Round 1 (`s02`).

3. **Option 3 — Soaked Beans Watered & Closed, Sour Slimy Base (`taruh` / `begitu`)**
   - **Formula:** `premature-build-turn` (standalone `script_lint.py` `67 WORKABLE`, `STAKES 72`).
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu taruh kacang hijau rendaman di drum, begitu kamu siram dan tutup, kamu sudah punya drum tauge. Tapi besok pagi, dasar drumnya langsung bau asam berlendir."`
   - **Assessment:** Packs two actions (`siram dan tutup`) into slot 2 and scores lower on stakes/curiosity than Option 1's tactile `tuang` + `lapisan bawah malah bau asam berlendir`.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`tuang` / `kemudian`, `Formula: premature-build-turn`) for its crisp 17-word S1 (`7.08 s`), fresh verb/connector rotation, kinetic pouring Frame 0, highest linter score, and immediate visual handoff into `s02`'s elevated false-bottom drainage cutaway and `s03`'s hero digital timer switch cutaway.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `rehook_count: 3` (`s05`, `s07`, `s08`), `head_fake_scenes: ["s07"]`, `max_flat_interior_run: 3`, `novelty_signals: {contrast: true, urgency_clock: true, concrete_proof: true}`. Opening loop (`s01` slimy bottom rot) chains through 7 distinct single-cause rounds (`s02–s08`) with mid-script tension turns (`Masalahnya, hari ketiga…`, `Ternyata aromanya…`, `Hari keempat siap panen, giliran…`) and explicit payoff closure (`s09–s11`).
- **Spoken word count & budget:** **236 words** counted by `episode_qa.py --stage script` (`240` whitespace tokens across 11 scenes: `27 + 21 + 23 + 22 + 22 + 21 + 20 + 21 + 15 + 28 + 20`). `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this clone; at `2.30–2.40 wps` (Fish Audio Liam's observed board rate), `236–240` words predicts `~100.0–104.3 s` raw speech + `~4.0 s` clean inter-scene pauses = **`~104.0–108.3 s` at 1×** (`~83.2–86.6 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`). Reconcile exact measured timings after synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **17 words** (`7.08 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 18 (`7.08 s <= 12.0 s`) and appears **strictly once** in the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 27-word 4-slot run, Frame 0 bare yard corner + empty blue 60 L drum & soaked mung beans with `0.25 s` pouring motion, complementary 4-word cover `DRUM TAUGE` / `PANEN 4 HARI!`).
- **Cold-read & POV continuity check:** Read all spoken lines standalone without headings or visual cues. Caught and repaired one unintroduced pronoun (`"kakinya"` in `s07` replaced with explicit `"dudukan bermangkuk air"` before finalizing `SCRIPT.md`). Every `"kamu"`, noun, and referent now resolves cleanly from prior speech; all 8 build/upgrade verbs are unique (`tuang`/`siram`, `pasang`, `colokkan`, `bungkus`, `tindih`, `dirikan`, `pasang dudukan`, `bilas`); all numbers (`sepuluh senti`, `tiga jam`, `dua kilo`, `sepuluh kilo`, `empat hari`, `delapan ribu`, `delapan puluh ribu`) are spelled out for Indonesian TTS; zero brand/store names, zero spoken affiliate CTAs, zero banned phrases or profit/payback/guaranteed-sale claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare yard corner, empty blue 60 L drum, soaked mung beans & pitcher (`0.25 s` pouring motion) under `78 px` cover `DRUM TAUGE` / `PANEN 4 HARI!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` depict bean pouring/sour rot, 10 cm false-bottom + drain valve, digital timer socket + overhead PVC spray ring, black wrap + baffled elbows, weighted press plate, paranet roof, 4-leg ant moats + mesh, flowing-water hull separator, stable proof, 10 kg weighing, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct visible actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate cleanly across boundaries (`max_same_shot_run <= 2`).
  - `[pass]` `subject-scale`: Drum, macro false-bottom/timer/press cutaways, wash trough, scale & price tag span `>= 40%` (`65–85%` in macro cutaways) clear above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`tuang` / `kemudian` / `drum tauge` / `Tapi besok paginya, lapisan bawah malah bau asam berlendir.`).
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause practitioner rounds (`s02–s08`, `20–23` words / `~8.5–10.0 s` each) covering stagnant root rot, 3-hour midnight rinsing/fermentation heat, light greening/bitterness, unweighted skinny stalks, midday tropical heat, ant/fruit-fly contamination, and harvest seed-hull separation; concrete dimensions (`10 cm`, `3 jam`) and varied transitions with zero repeated `"Tapi"`.
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete automated sprout station operating steadily day and night before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative Day-4 `10 kg` harvest (`10 kg × Rp8.000 ≈ Rp80.000`, `estimasi pasar / Des 2026`, lowest active Bogor market panel rate at Pasar Jambu Dua) with spoken gross-estimate caveat (`belum potong bibit dan beda daerah`), zero profit/payback/guaranteed-sale claims, zero product purchase prices.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component visibly enters on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Congratulation + next-build question ending with consecutive yellow `"bikin di halaman"` + `@bikindihalaman.id` fade-in; separate Thumbnail D (`exports/thumbnail.png`) with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-09`) — slug claimed (`drum-tauge-otomatis-halaman`), hero affiliate product verified & tracked URL generated (`https://s.shopee.co.id/7VIcKzO8O1`), contract snapshotted & validated (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides).
- `research`: complete (`2026-12-09`) — [SOURCES.md](SOURCES.md) verified `C1–C9` (Kementan/PanganNews, Polije, UNESA INAJET, PoliUPG SNP2M, ISHS Acta Horticulturae, Iowa State, CN103416287A, Perumda Pasar Pakuan Jaya Bogor live panel, Trubus.id) + separated Shopee Affiliate portal evidence.
- `script`: complete (`2026-12-09`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `rehook_count: 3`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`236` counted words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-09`, `storyboard_lint.py --strict` **0 errors/warnings**, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [video/STORYBOARD.md](video/STORYBOARD.md) (`11` frames, `max_same_shot_run: 1`, `max_push_streak: 1`), `11` stills (`video/boards/stills/`), `25` progression poses (`video/boards/poses/`: `hook-0.00s.png`, `hook-0.80s.png`, `hook-3.00s.png`, `01-a-start.png`..`11-b-end.png`), [video/boards/storyboard.html](video/boards/storyboard.html), [video/boards/storyboard.png](video/boards/storyboard.png) (`1440 × 7872`, `36/36` images verified loaded), and standalone Thumbnail D [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`). Direct visual inspection caught and fixed: GSAP `seek(t, false)` / reactive property setter so every pose advances deterministically, elevated ground terrace (`SEAM = 586`) so the 60 L barrel stands naturally on backyard grass rather than buried in soil, bare Frame 0 empty barrel + mung bean bowl + pitcher, grounded cantilever wooden gantry arm for `s10`'s price tag, `MotionKit.springAt(t, t0, opts)` 3-arg fix for `s10`'s scale needle, separated `s03` black power cord vs white PVC pipe, and `s10` tag hole top padding.
- `audio`: complete (`2026-12-09`, `audio_boundaries.py` **passed** with `min_quiet_margin_ms: 276.7 ms`, `sound_design.py --apply/--check` **passed** with `32` matched organic SFX cues after Pass 2 mix tightening, `dom_lint.py` **passed** with `0` G5 fails/warnings & `0` readcheck fails, `hyperframes check --json --no-cache` **`ok: true`** with `0` errors & `0` warnings) — Single-take Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`) synthesized (`101.329 s`, `236` spoken words), natively listened to (`listening: agent`, zero leaked tags, crisp Indonesian pronunciation), forced-aligned via Wav2Vec2 CTC + Whisper `large-v3-turbo` on Colab GPU (`similarity: 0.9786`, `tags_spoken: 0`, `clipped: []`; verified formatting override for `kilo->kg` and `8 ribu/80 ribu`), placed on verified quiet scene boundaries and loudness-normalized once (`-17.2 LUFS` pre-mix so HyperFrames renders at `-14.22 LUFS / -2.38 dBTP`) to `107.333 s` at 1× (`85.867 s` delivered at `1.25×`; `hook_s1_end: 5.870 s <= 10.0 s`, `hook_tapi_start: 6.559 s <= 12.0 s`, `s10` price tag hold `3.719 s >= 3.0 s`, `48` balanced 2-line caption groups `<= 27` chars/line with zero 1-word orphans and consecutive yellow `"bikin di halaman?"`). Reconciled [video/STORYBOARD.md](video/STORYBOARD.md) (`status: animated`) and refreshed [video/boards/storyboard.png](video/boards/storyboard.png) (`episode_qa.py --stage storyboard` **passed**).
- `verification`: complete (`2026-12-09`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`) — 3 fresh-context adversarial independent jury passes (`fd582162` REVISE_FIRST -> `be1c4d79` REVISE_FIRST -> `17cce9c4` **READY**). Pass 1–3 fixes upgraded `tauge-world.js` and `build_project.py` with: left-bottom drain separation, flush lineless 3-value PVC supply riser routed left of timer box, rooted 3-layer cut-paper sprouts with lower rootlets, cloth/press disc/stones seated cleanly below overhead spray bar, hinged attached drum lids, unified backyard station continuity (`s08`–`s11`), enlarged suspended `s10` weighing rig (`>= 45%` width, `38 logical px` ground clearance) with speech-locked tag drop, exact zero-detachment 2-bone IK prop lock (`solveKeeperHandWorld` + grounded 2-step timber ladder/workshop stool in `s01` and `s03`), smooth Day-1 rinsed bean tips (`s02`), dry-dirt ant path (`s07`), unobstructed `"06:00 AUTO"` timer LCD (`s08`), grounded 4-post paranet roof in Thumbnail D, and `-14.22 LUFS / -2.38 dBTP` (`min_vocal_band_snr_db = 3.90 dB`, `median = 35.41 dB`) mix. Pass 3 jury cleared `0` open P0s, `19/19 [pass]`, all 7 dimensions `8.5–9.2 / 10` (avg `8.81/10`). Recorded in [video/REVIEW.md](video/REVIEW.md) (`composition_sha256: 6f4aef60f718fea35de37d3ed71a5b6b6669200c0ef715f496f104c6943075e4`).
- `export`: complete (`2026-12-09`, `episode_qa.py --stage export` **passed**, `disclose: []`, `colab_runner.py down` verified `Active assignments: 0`, `Usage rate: 0.00/hr`, zero preview servers) — Rendered `1× @ 24 fps` delivery master on Colab (`audio_boundaries` `10/10` passed, `sound_design` `32/32` passed), retimed via exact 1:1 `24->30 fps` restamp + pitch-preserved `atempo=1.25` + two-pass linear EBU R128 loudnorm to `exports/drum-tauge-otomatis-halaman-1.25x.mp4` (`34,130,857 B`, `1080×1920`, `30 fps`, `85.867 s`, `-14.02 LUFS`, `-2.05 dBTP`, `LRA 3.1 LU`, SHA-256 `3b4996c0de753d0c483e9e9836dcad98a3c39364b6d3fd0c096721edef4883b6`), `exports/drum-tauge-otomatis-halaman-1.25x.srt` (`3,150 B`, `48` cues, SHA-256 `07a54d2a62bf6af8f99ace00a2a049bc280715446ac5b4587b4bf040d372fc30`), and [exports/thumbnail.png](exports/thumbnail.png) (`871,730 B`, `1080×1920`, SHA-256 `f22291e7de749cfaadef01b544c939d5db6f53e97c99fe366151c7765c8a6e6f`). Directly verified `1.25×` contact sheet and natively listened to `1.25×` audio mix.
- `content_package`: complete (`2026-12-09`, `affiliate.py check-package` **`status: ok`**, `0` errors/warnings; `episode_qa.py --stage package` **passed**, `disclose: []`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) with Editorial v12 T-1 title (`COLOKAN TIMER INI UBAH 2 KG KACANG HIJAU JADI 10 KG TAUGE!`), D-3 relatable pain + teaser shared caption (`930` chars, `5` hashtags including `#bikindihalaman`, zero numbered 1–7 list, verified Shopee link `https://s.shopee.co.id/7VIcKzO8O1` with no purchase price and explicit affiliate + gross-estimate disclosure), copy-ready pinned comment, and 3 Indonesian search queries.
- `drive_upload`: complete (`2026-12-10T00:00:02Z`) — Synced all 4 verified deliverables via `gdrive.py sync drum-tauge-otomatis-halaman` (`env_source: doppler`) to Google Drive:
  - **Folder URL:** `https://drive.google.com/drive/folders/1SmrxH-3hGd2HHbNOJ82KA83G6tJdUsR6`
  - **Folder ID:** `1SmrxH-3hGd2HHbNOJ82KA83G6tJdUsR6`
  - **Remote Path:** `budidaya-di-halaman/drum-tauge-otomatis-halaman`
  - **Synced files (`4 uploaded, 0 skipped`):**
    - `drum-tauge-otomatis-halaman-1.25x.mp4` (`34,130,857 B`, MD5 `89ee653a345e80038a57d4be57f968bd`)
    - `drum-tauge-otomatis-halaman-1.25x.srt` (`3,150 B`, MD5 `6b57c3bd073fe3be307209b2d3383024`)
    - `thumbnail.png` (`871,730 B`, MD5 `c41b1cb1b5997856c0f94a565ea7637e`)
    - `CONTENT_PACKAGE.md` (`4,952 B`, MD5 `6998c4d49bb40112c81c62abb799967c`)
- `cleanup`: scheduled post-PR — heavy local transient/untracked artifacts (`exports/*.mp4`, `exports/*.srt`, `video/.media/`, `video/verification/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, `video/boards/storyboard.html`, helper scripts, `/tmp` staging) removed per user request while keeping all 9 Git-tracked archive files intact.
