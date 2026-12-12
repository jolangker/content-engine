# Bikin Kandang Entok Kering Minum Otomatis di Halaman

## Brief

- **Slug:** `kandang-entok-kering-halaman`
- **Topic & angle:** Backyard dry-litter Muscovy duck (*kandang entok kering minum otomatis*, *Cairina moschata*, Pillar: *Related backyard builds*): fencing a bare `3 × 2 m` (`6 m²`, `~1.67 ekor/m²`) yard corner with split bamboo and releasing `10` local *entok*, fixing muddy open-basin water splashing via a **closed white gravity bucket fitted with bright red automatic gravity-valve drinking cups (`mangkuk minum otomatis merah`) over a gravel strip**, eliminating ammonia odor and flies with **`10 cm` dry rice-husk bedding (`sekam padi`), dolomite lime (`kapur dolomit`), and livestock `EM4` probiotic**, shielding litter from tropical downpours with a **sloped corrugated shelter roof with wide rain eaves (`atap miring berteritis lebar`)**, slashing commercial pellet expenses via **chopped banana stem (`cacahan gedebog pisang`), fresh *Azolla*, and fermented rice bran (`dedak fermentasi`)**, stopping birds from trampling mash via a **raised split-bamboo feed trough with overhead guard bar (`palung bambu tinggi berpalang atas`)**, preventing agile young *entok* from flying over the fence via an **overhead black waring net canopy + side access door (`jaring waring hitam` + `pintu samping`)**, blocking burrowing night rats via a **`25 cm` buried galvanized wire-mesh skirt (`kawat ram tanam`) and bolted gate latch**, and weighing a conservative Month-4 harvest (`18 kg × Rp35.000/kg ≈ Rp630.000`, `estimasi harga pengepul · Des 2026`, with explicit spoken gross-estimate caveat before feed/operating costs and regional price variation).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Evaluated a 10-topic zero-overlap bare-`--affiliate` shortlist (each paired with 1 unexpectedly useful hero product, its visual "aha!" payoff, and concrete Shopee Indonesia search keywords). Selected **Candidate #1 — Kandang Entok Kering Minum Otomatis di Halaman** (*Related backyard builds* pillar rotation).
- **Insights alignment & pillar rotation:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` achieves `3.15×` median multiple, `44.94%` retention, and `77.2%` 3 s hook hold; practical backyard livestock/poultry builds like `kandang-kelinci-pisah-urin` [365k views / `55.86×` FB] and `kandang-panggung-ayam-kampung` [195k views / `29.84×` FB] consistently outperform niche aquarium builds). Rotates cleanly back into *Related backyard builds* after *Feed and harvest* (`kumbung-jamur-merang-halaman`), *Backyard ponds* (`kolam-ikan-mas-venturi`), and *Hatchery and stock* (`bak-pemijahan-gurame-halaman`). Distinct from `kandang-bebek-petelur-kering` (#9, noisy laying ducks *Anas platyrhynchos* for weekly eggs): *Cairina moschata* is a silent backyard meat waterfowl with distinct flight behavior, banana-stem/*Azolla* fiber digestion, red gravity-valve drinking cups on a closed bucket, and a weighed Month-4 live-weight meat harvest.
- **Overlap check:** Ran `topic_inventory.py --board budidaya-di-halaman` across all 66 Turso DB entries, local folders, `origin/main`, and open PR `#121` (`kumbung-jamur-merang-halaman`). Confirmed **`0` matches** for `entok` / *Cairina moschata* / Muscovy duck pens. Claimed `kandang-entok-kering-halaman` atomically in Turso (`owner: auto-budidaya-di-halaman-run-30-20261211T2000`).
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [studies-v7.js](../../boards/budidaya-di-halaman/assets/studies-v7.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides), verified via `episode_qa.py --contract productions/kandang-entok-kering-halaman`.
- **Audience & POV:** Indonesian-speaking general viewers interested in practical backyard cultivation, addressed warmly as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Purely editorial inside the video and package (zero store/brand names, zero affiliate links/disclosures following fallback).
- **Format & duration target:** Vertical 9:16 (`1080 × 1920`), Visual v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway bucket/valve & soil housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Standalone **Thumbnail D — X-Ray Secret Spotlight** (`exports/thumbnail.png`) delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight verified (`status: ok`, `tts_provider: fish_audio`, `tts_transport: fish_audio_api`), aligned via `align_narration.py` on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy gitignored production artifacts after completion
affiliate_fallback_instruction: "jika affiliate blocker, lanjut tanpa affiliate program"
```

## Destination accounts snapshot

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):

- `instagram`: `@bikindihalaman.id`
- `youtube`: `@bikindihalaman_id`
- `facebook`: `Bangun Di Halaman`

## Affiliate status (fallback triggered per user instruction)

```text
affiliate_mode: off (fallback triggered)
requested_option: --affiliate
user_fallback_rule: "jika affiliate blocker, lanjut tanpa affiliate program"
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e (0 catalog entries)
portal_check: browser-status ok (CDP http://127.0.0.1:9222, logged_in: true); search returned verified hardware reference TITIPETS item 48054215254 (Mangkuk Minum Unggas Otomatis, rating 4.91, 10,000 sales, 8.5% Xtra); shorten blocked twice by leftover unclosed Ant Design result modal (div.ant-modal-wrap.ant-modal-centered from previous run kumbungJamurMerangHalaman) intercepting pointer events on /offer/custom_link textarea.
resolution: Cleanly deactivated affiliate links/disclosures per user fallback rule and proceeded purely editorially. Because the video depicts the red automatic gravity-valve drinking cup accurately with zero spoken affiliate CTA, a package-only affiliate retrofit remains possible later once the Chrome modal on /offer/custom_link is closed.
```

## Topic discovery shortlist (10 zero-overlap bare-`--affiliate` candidates)

1. **Kandang Entok Kering Minum Otomatis di Halaman (`kandang-entok-kering-halaman`) — [RECOMMENDED & SELECTED]** (*Related backyard builds*) — Build a `3 × 2 m` dry-litter backyard pen for `10` silent meat Muscovy ducks (*Cairina moschata*) solving muddy water splashing, ammonia odor, rain-soaked litter, commercial pellet costs (chopped banana stem + *Azolla* + fermented bran), trampled feed trays, fence-clearing flights, and burrowing night rats through a conservative `18 kg` Month-4 harvest.
   - *Hero product:* Mangkuk Minum Unggas Otomatis Merah Katup Pemberat (terpasang di ember putih tertutup) — *Aha payoff:* Water weight tilts the red cup slightly down to seal the inlet valve shut automatically and refills on demand with zero electricity and zero muddy spills. *Shopee keywords:* `tempat minum ayam otomatis mangkok`, `mangkuk minum unggas otomatis bebek entok`.
2. **Kebun Terong Ungu Polybag Pengukur Tanah 3-in-1 di Halaman** (*Related backyard builds*) — Sunlit backyard polybag eggplant patch resolving hidden root-zone drought, acidic soil lockout, shoot borers, and heavy-fruit lodging.
   - *Hero product:* Soil Moisture & pH Meter 3-in-1 Analog Tanpa Baterai — *Aha payoff:* Battery-free twin metal probes instantly expose bone-dry subsoil beneath moist-looking surface mulch. *Shopee keywords:* `soil moisture ph meter 3 in 1 analog tanpa baterai`.
3. **Kandang Penangkaran Burung Kenari Sekat Geser di Halaman** (*Hatchery and stock*) — Modular stacked backyard canary breeding rack solving mate aggression, scattered seed hulls, mites, and nest-chilling drafts.
   - *Hero product:* Dispenser Pakan Burung Akrilik Pemisah Kulit Biji — *Aha payoff:* Gravity hopper funnels empty seed shells cleanly into a bottom catch drawer so fresh seed stays accessible. *Shopee keywords:* `tempat makan burung akrilik anti tumpah pemisah kulit`.
4. **Kandang Panggung Marmut Pakan Sayur Sisa di Halaman** (*Related backyard builds*) — Silent elevated wooden-slat guinea-pig hutch solving soggy urine bedding, tipped bowls, vitamin-C forage gaps, and night rats.
   - *Hero product:* Botol Minum Gantung Bola Baja Anti Tetes — *Aha payoff:* Dual stainless ball-bearing nozzle dispenses clean sips only when licked without soaking bedding. *Shopee keywords:* `botol minum kelinci marmut bola stainless anti bocor`.
5. **Tabulampot Jeruk Nipis & Cangkok Bibit Transparan di Halaman** (*Related backyard builds*) — Sunlit potted key-lime build resolving waterlogged clay roots, leaf-miner curl, fruit drop, and simultaneous rooted-sapling cloning.
   - *Hero product:* Bola Cangkok Akar Transparan (*Air Layering Pod*) — *Aha payoff:* Clear clamshell sphere holds damp cocopeat around a girdled branch so new white roots visibly multiply inside. *Shopee keywords:* `bola cangkok tanaman transparan air layering pod`.
6. **Tong Komposter Putar & Pupuk Cair Dapur di Halaman** (*Feed and harvest*) — Raised backyard rotating thermal drum composter converting kitchen scraps and dry leaves into odorless hot compost and liquid *POC*.
   - *Hero product:* Termometer Kompos Batang Panjang 50 cm Stainless — *Aha payoff:* Long steel probe plunges into the drum core showing the dial climb cleanly into the `55–65 °C` hot-compost zone. *Shopee keywords:* `termometer kompos batang panjang 50cm stainless`.
7. **Bak Pendederan Ikan Molly & Platy Sekat V-Slot di Halaman** (*Hatchery and stock*) — Backyard livebearer nursery tub solving maternal fry cannibalism, rainwater pH swings, and cloudy overfeeding.
   - *Hero product:* Breeding Box Akrilik Sekat V-Slot Pemisah Burayak — *Aha payoff:* Newborn fry slip down through the clear V-shaped bottom slot into a protected lower nursery chamber. *Shopee keywords:* `breeding box akrilik sekat pemisah burayak ikan`.
8. **Kolam Ikan Nilem Pakan Hijauan & Skimmer Permukaan di Halaman** (*Backyard ponds*) — Herbivorous Javanese *nilem* pond fed periphyton and greens while tackling floating leaf scum, low oxygen, and rain overflow.
   - *Hero product:* Surface Skimmer Apung Pipa PVC Kolam — *Aha payoff:* Floating slotted collar rides water levels and pulls surface oil film and stray leaf debris smoothly into the filter. *Shopee keywords:* `surface skimmer kolam ikan apung pipa pvc`.
9. **Kolam Ikan Wader Pari Arus Melingkar di Halaman** (*Backyard ponds*) — Compact yard tarp pond for crispy river *wader* solving stagnant-water stress, micro-feed cost, rain overflow, and fine-mesh harvesting.
   - *Hero product:* Mini Wave Maker Pembuat Arus Kolam — *Aha payoff:* Compact directional impeller spins a continuous gentle river loop around the pond perimeter. *Shopee keywords:* `wave maker mini pembuat arus kolam aquarium`.
10. **Kebun Bawang Daun Polibag Kerucut Irigasi Terakota di Halaman** (*Related backyard builds*) — Stepped yard bunching-onion rack solving daily watering fatigue, soggy bulb rot, leaf blotch, and repeat clump harvests.
    - *Hero product:* Kerucut Irigasi Tetes Terakota Botol Otomatis — *Aha payoff:* Porous clay spike wedged onto an inverted bottle seeps moisture directly to roots only as surrounding soil dries. *Shopee keywords:* `kerucut irigasi tetes terakota penyiram tanaman otomatis`.

- **Recommendation rationale:** Candidate #1 (**Kandang Entok Kering Minum Otomatis di Halaman**) rotates cleanly back into the board's highest-performing pillar (*Related backyard builds* / practical backyard small-livestock housing, mirroring top outliers `kandang-kelinci-pisah-urin` `55.86×` and `kandang-panggung-ayam-kampung` `29.84×`), carries `0` overlap across all 66 board productions, highlights a universally beloved silent Indonesian meat waterfowl (*entok* / *Cairina moschata*), showcases an unmistakably clear red counterweight drinking-cup X-ray cutaway in Round 1 + Thumbnail D (`KANDANG ENTOK` / `ANTI BECEK!`), includes 4 major practitioner bottlenecks plus the mandatory poultry alternative-feed round (*gedebog pisang* + *Azolla* + *dedak fermentasi*), and anchors strictly to conservative lower-end Javanese live-weight collector pricing (`Rp35.000/kg`).

## Research status

- Completed and documented in [SOURCES.md](SOURCES.md) (`C1–C7` mapped to Dinas Peternakan dan Kesehatan Hewan Kab. Lebak, Berita Magelang / Pemkab Magelang 2025, Universitas Brawijaya Fakultas Peternakan repository, UMPWR *Subadrana*, Universitas Mercu Buana Yogyakarta, JIPVET Vol. 12 No. 2, GDM Agri, and Putra Perkasa Genetika).

## Hook options & delegated selection (`hook_selection: auto`)

Drafted 5 Editorial v12 4-slot candidates internally (`premature-build-turn`, rotating opening verb & connector away from recent runs `rakit`/`begitu`, `jejerkan`/`habis itu`, and `tumpuk`/`lalu`), linted via `script_lint.py`, and surfaced the top 3 distinct options:

1. **Option 1 — Bamboo Fence + Same-Afternoon Muddy Water Basin (`tancapkan` / `terus`) [Recommended & Selected under active `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer)
   - **`fails_when` check:** Passes — Frame 0 shows bare sunlit terracotta yard corner with stacked split-bamboo stakes, open blue water basin, and young pied entok crate (`0.25 s` staking motion); S1 = `17` words (`7.08 s <= 10.0 s`); `"Tapi"` lands at word `18` (`7.08 s <= 12.0 s`); automatic red cup cutaway waits for Round 1 (`s02`).
   - **Working title + cover hypothesis:** Working title: `MANGKUK MERAH TANPA LISTRIK INI BIKIN 10 ENTOK HALAMAN KERING!` · Opening cover (`4` words, zero word echo): `PAGAR 3 METER` / `PANEN 18 KG!` · Thumbnail D: `KANDANG ENTOK` / `ANTI BECEK!` + `KATUP INI!` spotlight on the red automatic gravity-valve drinking cup mounted on the white bucket.
   - **Spoken opening (`26` words; S1 = `17` words):**
     `“Kalo kamu tancapkan pagar bambu tiga meter, terus kamu lepas sepuluh entok, kamu sudah punya kandang entok. Tapi sorenya, wadah minumnya malah jadi kubangan lumpur bau.”`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with bamboo fence bundles, empty water basin, and entok crate; at `t = 0.25 s` the 2-bone IK keeper drives bamboo fence stakes (`3 × 2 m`), sets the open water pan, and releases 10 pied Muscovy ducks; by late afternoon splashing turns the ground around the pan into smelly brown mud.
2. **Option 2 — Yard Corner Fence + Next-Morning Muddy Floor (`pagari` / `setelah itu`):**
   - *Spoken opening (`26` words; S1 = `18` words):* `“Kalo kamu pagari sudut halaman tiga meter, setelah itu kamu lepas sepuluh entok, kamu sudah punya kandang entok. Tapi besok paginya, lantainya malah becek bau lumpur.”`
   - *Assessment:* Strong practical pain (`STAKES: 86`, `CURIOSITY: 84`), slightly longer S1 (`18` vs `17` words) and less explicit tie to the drinking-basin cause answered in `s02`.
3. **Option 3 — Wire Fence + Day-3 Neighbor Ammonia Complaint (`dirikan` / `kemudian`):**
   - *Spoken opening (`27` words; S1 = `17` words):* `“Kalo kamu dirikan pagar kawat tiga meter, kemudian kamu masukkan sepuluh entok, kamu sudah punya kandang entok. Tapi tiga hari jalan, bau pesingnya bikin tetangga melirik.”`
   - *Assessment:* Relatable residential tension, strongest as Round 2 (`s03`, rice-husk + dolomite + EM4) right after solving the splashing water source in Round 1 (`s02`).

- **Selection rationale (`hook_selection: auto`, delegated under active `--automation`):** Selected **Option 1** (`Formula: premature-build-turn`) because it scored highest in `script_lint.py` (`79 / STRONG` under contract timing), completes S1 in just `17` words (`7.08 s`), rotates both verb (`tancapkan`) and connector (`terus`) cleanly away from recent runs, and locks seamlessly onto `s02`'s centerpiece red counterweight drinking-cup X-ray cutaway and Thumbnail D (`ANTI BECEK!`).

## Script check (`SCRIPT.md` v1 — agent-verified under active `--automation`)

- **Gate receipt ([verification/quality-gate-script.json](verification/quality-gate-script.json)):** **`passed`** (`disclose: []`, `warnings: []`, `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, `Formula: premature-build-turn`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `narrated_scene_count: 11`, `interior_scene_count: 9`, `rehook_count: 4` (`s5`, `s6`, `s7`, `s8`), `head_fake_scenes: ["s5"]`, `max_flat_interior_run: 3`, `novelty_signals: {contrast: true, urgency_clock: false, concrete_proof: true}`.
- **Spoken word count & budget:** **244 spoken words** (`26 + 22 + 22 + 21 + 22 + 21 + 22 + 22 + 17 + 28 + 21`). `episode_qa.py --budget 242 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone; at Fish Audio Liam's observed `~2.35–2.40 wps`, `244` words predicts `~101.7–103.8 s` raw speech + `~3.6 s` clean inter-scene pauses = **`~105–107 s` at 1×** (`~84–86 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`). Will reconcile exact timestamps after synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **17 words** (`7.08 s <= 10.0 s`); `"Tapi"` lands at word 18 (`7.08 s <= 12.0 s`) and appears **strictly once** in the entire script.
- **Cold-read & POV continuity check:** Read all 244 spoken words standalone without headings or visual cues. Every pronoun (`wadah minumnya`, `Katupnya`, `di atasnya`, `pintunya`) resolves cleanly from speech (`pintunya` in `s08` directly references `pintu samping` introduced in `s07`). Single `"kamu"` backyard keeper POV holds across all 11 scenes; zero store/brand names, zero spoken affiliate CTAs, zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Bare sunlit yard corner + bamboo stakes at Frame 0 (`0.25 s` staking action) under 4-word cover `PAGAR 3 METER` / `PANEN 18 KG!`.
  - `[pass]` `pictures-alone`: Every scene `s01–s11` depicts concrete visible construction/state transitions.
  - `[pass]` `event-density`: 11 scenes / 17 mapped events beyond captions.
  - `[pass]` `motion-variety`: Shot scales alternate every scene (`wide -> macro cutaway -> close cutaway -> wide -> medium cutaway -> close cutaway -> medium-wide -> close cutaway -> wide -> medium -> wide`, max consecutive same shot `1 <= 2`).
  - `[pass]` `subject-scale` & `vessel-scale`: `3 × 2 m` yard pen, bucket + red cup macro cutaway, soil-litter cutaway, rain shelter, feed-mix station, raised bamboo trough, overhead waring net, buried wire skirt, and hanging scale fill `>= 40%` (`65–85%` macro) clear above `y=1380`.
  - `[pass]` `ear-test`: Standalone 244-word cold read passed with zero unresolved pronouns or jumps.
  - `[pass]` `build-first`: Exact Editorial v12 4-slot hook (`tancapkan` / `terus` / `kandang entok` / `Tapi sorenya, wadah minumnya malah jadi kubangan lumpur bau.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, `21–22` words / `~8.8–9.4 s` each), 4 high-stakes practitioner bottlenecks (muddy open-basin splashes, ammonia odor/flies, mandatory poultry commercial-feed cost squeeze via *gedebog pisang* + *Azolla* + *dedak fermentasi*, and flying escapes + digging night rats), concrete materials/dimensions/access (`pagar bambu tiga meter`, `mangkuk minum otomatis merah di atas kerikil`, `sekam sepuluh senti, kapur dolomit, probiotik EM4`, `atap miring berteritis lebar`, `cacahan gedebog pisang, azolla, dedak fermentasi`, `palung bambu tinggi berpalang atas`, `jaring waring hitam` + `pintu samping`, `kawat ram dua puluh lima senti keliling` + `gerendel pintunya`), varied natural transitions (`Entok hobi`, `Seminggu jalan`, `Begitu hujan deras turun`, `Masuk bulan kedua`, `Masalahnya`, `Suatu pagi`, `Giliran malam tiba`), `"Tapi"` only in hook.
  - `[pass]` `same-system`: Same `3 × 2 m` yard pen accumulates all 7 upgrades visibly through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete coop thriving through brief rain and returning sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative Month-4 `18 kg` harvest (`18 kg × Rp35.000 ≈ Rp630.000`, `estimasi harga pengepul / Des 2026`, conservative lower end of verified collector range) with natural spoken gross-estimate caveat (`belum potong pakan dan beda tiap daerah`) and zero profit/payback/guaranteed-sale claims.
  - `[pass]` `event-map`: 17 events; every finished component enters visibly on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Zero channel intro; `s11` congratulates the finished coop and asks the next-build question ending with consecutive yellow `bikin di halaman` + `@bikindihalaman.id` fade-in; standalone Thumbnail D `exports/thumbnail.png` with zero in-video end card.

## Storyboard, Audio & Visual Production

- **Storyboard ([video/STORYBOARD.md](video/STORYBOARD.md), [video/boards/storyboard.png](video/boards/storyboard.png)):**
  - Deterministic Visual v7 lineless 2.5D cut-paper diorama authored in `video/assets/entok-world.js`, `video/assets/world-v6.js`, `video/assets/motion-kit.js`, `video/assets/mark-making.js`, and modular `video/compositions/s01.html..s11.html` + `captions.html`.
  - Captured 11 styled poster stills, 25 change-over-time poses, `video/boards/storyboard.png` (`36/36` images loaded, `0` broken), and standalone Visual v7 **Thumbnail D** (`exports/thumbnail.png`, `1080×1920`, `KANDANG ENTOK / ANTI BECEK!` + `KATUP INI!` X-Ray spotlight inside central `1:1` safe crop, zero in-video thumbnail end card).
  - **Storyboard gate:** `storyboard_lint.py --strict` passed (`0` errors, `0` warnings); `episode_qa.py --stage storyboard` passed (`disclose: []`).
- **Voiceover Synthesis, Forced Alignment & Organic Sound Design:**
  - Single-take Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`): `101.329 s` raw speech (`244` words), natively listened (`listening: agent`): crisp Indonesian pronunciation across all terms and figures, zero leaked delivery tags, zero clipped syllables.
  - Forced-aligned via Colab T4 GPU (`align_narration.py --whisper-model large-v3-turbo`, `ctc_wav2vec2_forced`, `similarity: 0.9787`, `tags_spoken: 0`, `clipped: []`), placed cleanly across 10 quiet inter-scene boundaries (`<= -45 dBFS`, `106.000 s` exact 1× composition duration -> `84.800 s` at `1.25×`), normalized once post-placement (`-14.2 LUFS` / `-1.8 dBTP`).
  - **SFX (`bgm: none`):** 43 frame-locked organic board SFX cues (`video/sound_design.json`), passing `audio_boundaries.py` (`10/10`) and `sound_design.py` (`43/43` cues matched on both 1× proof and 1× high-quality master, `vocal_masking` passed with `32.97 dB` median vocal SNR).

## Independent Review & Verification Gate

- **Review record:** [video/REVIEW.md](video/REVIEW.md) (`composition_sha256: a6c869b23b1c719217431627fa6b5f5f8e4aaa47a32257f6c047fb66625294a4`, `independent_review: subagent`, `listening: agent`).
- **Pass 1 → Pass 2 independent fresh-context jury (`eb8fd83a-72cf-4cb7-9fbd-b7bf24c7d1eb`):**
  - Pass 1 returned `REVISE` (7 P0 blockers + 5 P1 polish notes). All 7 P0s and 5 P1s were resolved in one consolidated pass plus the required **`wow_upgrade`** (rebuilt right-to-left animated 3-layer `s02` mechanical counterweight valve cutaway + unified top-right sun & house shading + 4% warm cut-paper grain + sharp `s04` dry-vs-wet monsoon husk contrast + `s11` amber-gold dusk logarithmic pull-out `1.15 → 0.89` with glowing bokeh fireflies).
  - Pass 2 returned **`PASS`**: **19/19 judged rules `[pass]`**, **0 open P0s**, **7/7 Agency Jury Rubric dimensions `>= 7.8/10`** (`style_fidelity: 8.1`, `concept_wow: 8.3`, `motion_craft: 7.9`, `design_typography: 8.4`, `finish_texture: 7.8`, `sound_sync: 8.6`, `technical: 8.1`; avg `8.17/10`).
  - **Weakest shot:** `s08` (`t=70.13–79.43 s`, `f14_s08_wire.png`) — simplest remaining visual cutaway (minor background coop-roof to neighbor-house silhouette adjacency), though night lighting, rat-blocking wire clarity, and audio (`sfx-s08-net` `0.9243`) pass cleanly.
- **Automated verification checks:**
  - `dom_lint.py`: passed (`0` Gate G5 anti-slop fails/warnings, `0` readcheck fails).
  - `hyperframes check --json`: `"ok": true`, `0` errors, `0` warnings, `0` info (`10/10` contrast passed, `581` craft samples passed).
  - `episode_qa.py --stage verification --dom-lint`: **`passed` (`disclose: []`)** (`video/verification/quality-gate-verification.json`).

## Delivery Export & Content Package

- **1× Master Render & Colab Cleanup:** Rendered `video/out/master-24fps.mp4` (`164.3 MB`, `106.000 s`, `24 fps`, `high`) on Colab T4 GPU (`ce-gpu`), verified `audio_boundaries.py` (`10/10`) and `sound_design.py` (`43/43`), then immediately terminated Colab via `colab_runner.py down` (`unassigned_orphans: []`).
- **Delivered `1.25×` Export (`exports/kandang-entok-kering-halaman-1.25x.mp4`):**
  - Retimed `24 fps → 30 fps` (`setpts=PTS/1.25,fps=30`, every frame kept) with pitch-kept two-pass linear `atempo=1.25,loudnorm=I=-14.0:TP=-1.5:LRA=11`.
  - **Verified metrics (`episode_qa.py --fingerprint` + `ffprobe`):** `1080×1920 @ 30.0 fps`, `84.800 s`, `35,926,823 B` (`34.26 MB`), H.264 High `yuv420p` (`3.19 Mbps`) + AAC LC `189 kbps` `48 kHz` stereo, `first_motion_seconds: 0.2 s`, `longest_static_seconds: 0.0 s`, `held_share: 0.0`, **`-14.02 LUFS`**, **`-3.21 dBTP`**, SHA-256 `19495fcb09cf2b26568b655ecab88277c9b5e80dbe97461307d425418695fd5e`.
  - Natively listened to `delivered-mix.mp3` (`listening: agent`): crisp pitch-kept Indonesian narration and unmasked organic foley.
- **Sidecar Subtitles (`exports/kandang-entok-kering-halaman-1.25x.srt`):** `47` scaled `1.25×` UTF-8 cues (`3,202 B`, SHA-256 `0a8e1785b3a590054b15564f47821fc4af9a6f73357eb9cc5325f5bb8ae1aad8`).
- **Standalone Thumbnail D (`exports/thumbnail.png`):** `1080×1920` PNG (`1,116,914 B`, SHA-256 `505cb3b673bcc5f69185327d21c86683cbefc148d9e08d2f64d49bc388b917ae`).
- **Export gate:** `episode_qa.py --stage export`: **`passed` (`disclose: []`)** (`video/verification/quality-gate-export.json`).
- **Shared Content Package ([CONTENT_PACKAGE.md](CONTENT_PACKAGE.md)):**
  - Recommended Title (T-1 Full CAPSLOCK, 46 chars, `100/100`): `TERNAK ENTOK 3 METER TANPA LUMPUR & BAU AMONIA`
  - D-3 Relatable Pain + Teaser shared caption across Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`), zero `"7 perbaikan"`, zero numbered recap, purely editorial (`affiliate_mode: off`), plus practical Pinned Comment, 3-Query Search Test queries, and 12 tags.
  - **Package gate:** `episode_qa.py --stage package`: **`passed` (`disclose: []`)** (`video/verification/quality-gate-package.json`).

## Google Drive Deliverables Upload (`drive_upload: complete`)

- **Synced at:** `2026-12-12T00:09:46Z` (`gdrive.py sync kandang-entok-kering-halaman`, `env_source: doppler`)
- **Remote path:** `budidaya-di-halaman/kandang-entok-kering-halaman`
- **Folder ID:** `12IbcLmRmDGZClk_nPgCR461PPWceUUCP`
- **Folder URL:** https://drive.google.com/drive/folders/12IbcLmRmDGZClk_nPgCR461PPWceUUCP

| File | Action | Size (B) | MD5 | Drive File ID | Link |
| --- | --- | ---: | --- | --- | --- |
| `kandang-entok-kering-halaman-1.25x.mp4` | `uploaded` | `35,926,823` | `ed562582673bcc09bd526421a65ebec8` | `19OVrYsEw3_uQV8iY4eJi_Gje5bcAqSKL` | https://drive.google.com/file/d/19OVrYsEw3_uQV8iY4eJi_Gje5bcAqSKL/view?usp=drivesdk |
| `kandang-entok-kering-halaman-1.25x.srt` | `uploaded` | `3,202` | `ec63736267f9912843147829f2674b98` | `1Him-xI4z0HQKbo4BKZ4I0QmZFL4x6gg-` | https://drive.google.com/file/d/1Him-xI4z0HQKbo4BKZ4I0QmZFL4x6gg-/view?usp=drivesdk |
| `thumbnail.png` | `uploaded` | `1,116,914` | `6202edd3f7fa8cca4c02e0dd3688e7d7` | `1l84jXznNNW8AhGnEz1laxgUbCk6wIkED` | https://drive.google.com/file/d/1l84jXznNNW8AhGnEz1laxgUbCk6wIkED/view?usp=drivesdk |
| `CONTENT_PACKAGE.md` | `uploaded` | `5,078` | `256403359e6868161a74ff06485b6954` | `1QS0XkDGiTZuCEum-tXoLm8CbRl6ub9wp` | https://docs.google.com/document/d/1QS0XkDGiTZuCEum-tXoLm8CbRl6ub9wp/edit?usp=drivesdk |

## Status & Storage Cleanup

- **Terminal stage:** `drive_upload: complete` (manual social publishing from the Google Drive deliverables above).
- **Post-PR cleanup:** Per the user's request (*"cleanup artifak produksi agar storage tetap lega setelah selesai"*), all heavy gitignored local production intermediates (`exports/*.mp4`, `exports/*.srt`, `video/out/`, `video/verification/`, `video/.media/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, `video/.hyperframes/`, temp files) are removed after commit & PR creation while preserving all 9 Git-tracked archive documents (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`).
