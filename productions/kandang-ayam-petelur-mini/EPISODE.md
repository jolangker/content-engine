# Bikin Kandang Ayam Petelur Mini 6 Ekor di Halaman

## Brief

- **Slug:** `kandang-ayam-petelur-mini`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Selected Recommended Candidate #1: **Kandang Baterai Ayam Petelur Mini 6 Ekor di Halaman** (*Related backyard builds* pillar, Shopee affiliate topic-first mode).
- **Pillar rotation & insights alignment:** Checked all 55 `budidaya-di-halaman` productions in Turso (`topic_inventory.py --board budidaya-di-halaman`), local folders, `origin/main`, all 10 open GitHub PRs, and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple, `44.94%` retention, and `77.2%` 3 s hold; top outliers are iconic, practical household livestock/yard structures like `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly into ***Related backyard builds*** after recent *Feed and harvest* (`kolam-rak-azolla-halaman`), *Backyard ponds* (`kolam-udang-galah-halaman`), and *Hatchery and stock* (`boks-brooding-doc-halaman`) runs.
- **Overlap check:** Zero overlap across all 55 board episodes, 2 local untracked folders, `origin/main`, and 10 open PRs. Distinct from `kandang-panggung-ayam-kampung` (20-bird bamboo-stilt meat kampung flock), `boks-brooding-doc-halaman` (3-week chick brooder box), and `kandang-puyuh-petelur-halaman` (Japanese quail): no episode covers a 6-hen backyard laying-hen (*Gallus gallus domesticus* layer) battery coop with `8–10°` rubber-cushioned front roll-out egg gutter and gravity-weight automatic red poultry drinking cups.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Purely editorial inside the video: zero store/brand names, zero logos, zero spoken affiliate CTA, zero product purchase prices mixed into the harvest valuation. Gross local warung/neighborhood estimate only (`estimasi harga warung / Des 2026`, conservative `Rp25.000/kg` below Bapanas Dec 2026 national retail `Rp28.149–Rp28.309/kg` and farmer HAP `Rp26.500/kg`); no profit, payback, or monthly income promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Affiliate snapshot (Shopee — opt-in, 1 hero item)

```text
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
affiliate_products:
  - id: mangkuk-minum-ayam-otomatis-katup-pegas
    name: 10 pcs Nipple Otomatis Ayam / Mangkuk Minum Unggas Otomatis
    shopee_url: https://s.shopee.co.id/60Tn1RqkFf
    origin_url: https://shopee.co.id/product/141669281/28531435287
    sub_ids: [budidayaDiHalaman, kandangAyamPetelurMini]
    portal_evidence: QIJI (Shopee Star), rating 4.86, 1,000 sales, 12.5% Xtra Commission (verified via authenticated affiliate.shopee.co.id CDP portal on 2026-12-08)
    functional_specs: 10-piece gravity-fed automatic poultry drinking cup set with spring-pivoted bowl valve, threaded rear inlet, silicone washer seal, and black wingnut for mounting on a 3/4" PVC pipe or bucket header; auto-refills as cup lightens and seals shut under water weight without electricity
    visual_notes: Bright red rigid plastic half-round drinking bowl (~6-7 cm wide) pivoted on a red rectangular rear valve housing with top red inlet cylinder, translucent white silicone gasket washer, and black plastic wingnut clamp mounted on a white horizontal PVC header pipe outside wire cage bars
    role: hero
```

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
```

## Topic discovery shortlist (10 zero-overlap affiliate candidates)

Evaluated internally under `--topic=auto --affiliate --automation` after inspecting `insights.py brief --board budidaya-di-halaman`, all 55 board rows in Turso, local folders, `origin/main`, and 10 open PRs. Each candidate pairs 1 unexpectedly useful hero product with its visual cutaway payoff and Shopee Indonesia search keywords:

1. **Kandang Baterai Ayam Petelur Mini 6 Ekor di Halaman (`kandang-ayam-petelur-mini`) — [RECOMMENDED & SELECTED]** (*Related backyard builds*)
   - *Brief:* Build an elevated 6-bay backyard laying-hen battery coop from raw timber and wire mesh, upgrading flat floors to `8–10°` rubber-cushioned egg roll-out gutters, open bowls to automatic gravity-weight red poultry drinking cups, damp droppings to dry rice-husk/lime slide-out trays, inside dishes to an external curved-lip PVC feed trough, plus sloped shade roof/paranet, anti-rat perimeter wire mesh, and soft warm dawn/dusk light to a weighed 4 kg 2-week harvest.
   - *Hero product:* **Mangkuk Minum Ayam Otomatis Katup Pegas** (verified live on Shopee Affiliate Portal: `10 pcs Nipple Otomatis Ayam / Mangkuk Minum Unggas Otomatis`, `https://s.shopee.co.id/60Tn1RqkFf`).
   - *Shopee keywords:* `nipple drinker ayam mangkok`, `tempat minum ayam otomatis mangkok`, `nipple minum ayam 360 derajat`
2. **Kandang Ternak Entok Pedaging di Sudut Halaman** (*Related backyard builds*) — Hero: Mangkok Minum Unggas Otomatis Katup Pelampung (`tempat minum otomatis mangkok pelampung unggas`).
3. **Kolam Pembesaran Ikan Bawal Air Tawar di Halaman** (*Backyard ponds*) — Hero: Katup Pelampung Air Otomatis Mini ½ Inch (`pelampung air otomatis mini 1/2 inch`).
4. **Kumbung Mini Jamur Merang Media Jerami di Halaman** (*Feed and harvest*) — Hero: Nozzle Misting Pengabut Halus (`nozzle misting kabut halus`).
5. **Sungkup Propagasi Pembibitan Stek Buah di Halaman** (*Hatchery and stock*) — Hero: Termometer & Hygrometer Digital Probe Kabel (`hygrometer digital probe kabel`).
6. **Kebun Vertikal Daun Mint & Kemangi Kapiler Terakota di Halaman** (*Related backyard builds*) — Hero: Paku Irigasi Keramik Terakota Kapiler Botol (`terracotta watering spike`).
7. **Kandang Penangkaran Burung Kenari Sistem Sekat Jodoh di Teras** (*Hatchery and stock*) — Hero: Dispenser Pakan Burung Anti Tumpah Pemisah Kulit Biji (`tempat makan burung anti tumpah pemisah kulit`).
8. **Bak Pemijahan & Pembesaran Ikan Wader Pari di Halaman** (*Hatchery and stock*) — Hero: Filter Spons Biologis Tenaga Aerator (`bio sponge filter aerator`).
9. **Tabulampot Jeruk Nipis Mini di Sudut Halaman** (*Related backyard builds*) — Hero: Alat Ukur Kelembapan Tanah Analog Tanpa Baterai (`alat ukur kelembapan tanah tanpa baterai`).
10. **Kebun Seledri Pipa Datar Sirkulasi Nutrisi di Halaman** (*Related backyard builds*) — Hero: TDS & EC Meter Digital (`tds ec meter digital hidroponik`).

**Why Candidate #1 wins:** Zero overlap across all 55 board episodes, aligns closely with top-performing practical backyard housing hits (`kandang-kelinci-pisah-urin` `55.9×` FB, `kandang-panggung-ayam-kampung` `29.8×` FB), delivers an unmistakable silhouette, and pairs cleanly with a live-verified Shopee Star Xtra Commission hero item (`4.86` rating, `1,000` sales, `12.5%` commission) featuring a crystal-clear zero-electricity spring-weight cutaway valve mechanism never shown before on this board.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Assemble 6 wire battery bays in a bare yard corner and place laying hens inside (`C1`) → once they start laying on the flat wire floor, eggs crack underfoot.
2. **Round 1 (`s02`):** Flat floor traps fresh eggs under hens' claws (`C1`) → slope wire floor `8–10°` forward into a rubber-cushioned front roll-out egg gutter → eggs glide smoothly out spotless and intact.
3. **Round 2 (`s03` — Hero Affiliate Mechanism):** Next morning, open water bowl inside gets stepped on and spills onto droppings below (`C2`) → mount white `3/4"` gravity PVC header from upper water gallon fitted with bright red **automatic gravity-weight spring-valve drinking cups** (`mangkuk minum otomatis katup pegas`, verified `28531435287`) → cup lightens and auto-refills as hens sip, water weight seals valve tight with zero drips.
4. **Round 3 (`s04`):** Day 3 under-coop droppings pile emits sharp ammonia smell and draws flies (`C3`) → slide galvanized removable dropping trays lined with dry rice husk (*sekam kering*) and thin agricultural lime (*kapur*) underneath → droppings dry cleanly and odor clears.
5. **Round 4 (`s05`):** Week 1 open inside feed dishes get scratched down through the slats (`C4`) → hang an external split-PVC curved-lip feed trough outside the front vertical wire bars → hens peck cleanly through neck slots with zero spilled feed.
6. **Round 5 (`s06`):** Midday glare triggers heat stress panting (*megap-megap*) and thin fragile eggshells (`C5`) → install wide-eave sloped shade roof with vented ridge and roll down a paranet side curtain → cool dappled shade restores calm hens and firm shells.
7. **Round 6 (`s07`):** Nighttime yard rat climbs bare coop legs targeting eggs in the front gutter (`C6`) → enclose the lower perimeter with tight galvanized wire mesh (*kawat ram rapat*) and lock access gate with a metal slide latch → rat rebounds and leaves eggs untouched.
8. **Round 7 (`s08`):** Cloudy rainy season shortens dim days and drops laying rate (`C7`) → hang a hooded soft warm low-glare LED bulb under the eaves extending calm light to ~16 hours/day → hens resume steady daily laying.
9. **Stable system (`s09`):** Continuous lateral wide tracking shot across passing sun and drizzle verifying all 7 improvements working in concert on the same backyard corner.
10. **Monetization (`s10`):** Gather and weigh conservative 2-week harvest (`4 kg` ≈ 64–67 eggs from 6 hens, `C8`) beside the coop with world-anchored price tag `4 kg × Rp25.000 ≈ Rp100.000` (`estimasi harga warung / Des 2026`, conservative below Bapanas Dec 2026 retail `Rp28.1k–Rp28.3k/kg` and farmer HAP `Rp26.5k/kg`, `C9`; gross estimate only).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-puyuh-petelur-halaman`: `paku`/`lalu`), and scored via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Six Wire Bays & Cracked Eggs Underfoot (`rangkai` / `habis itu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare yard soil, stacked timber posts, and rolled wire mesh (`0.25 s` assembly), Sentence 1 ends at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the flat-floor cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *7 Perbaikan Kandang Ayam Petelur Mini 6 Ekor di Halaman* · Opening cover (`<= 4` words): `KANDANG TELUR MINI` / `PANEN 4 KG!` · T1 thumbnail: `POJOK SEMPIT` / `PANEN TELUR!`.
   - **Spoken opening (26 words; S1 = 18 words):**
     `"Kalo kamu rangkai enam sekat kawat, habis itu kamu masukkan ayam petelur, kamu sudah punya kandang ayam petelur. Tapi pas bertelur, banyak telur malah pecah terinjak."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw timber beams and galvanized wire mesh rolls; at `t = 0.25 s`, the 2-bone IK keeper assembles the 6-bay battery cage, introduces six laying hens, and first eggs crack underfoot on the flat wire floor.
   - **On-screen line:** `KANDANG TELUR MINI` / `PANEN 4 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 4 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Battery Wire Rack & Next-Morning Pecked First Egg (`pasang` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `70 WORKABLE`, `STAKES 86`, `CURIOSITY 84`).
   - **Spoken opening (26 words; S1 = 18 words):**
     `"Kalo kamu pasang rak kawat baterai, setelah itu kamu isi ayam petelur, kamu sudah punya kandang ayam petelur. Tapi besok paginya, telur pertama malah pecah dipatuk ayam."`
   - **Assessment:** Crisp stakes, but narrows the failure to a single pecked egg and introduces `"besok paginya"` which we reserve for `s03` water-spill transition.

3. **Option 3 — Six-Compartment Wire Box & Week-1 Soiled Cracked Eggs (`bentuk` / `begitu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `69 WORKABLE`, `STAKES 72`, `CURIOSITY 84`).
   - **Spoken opening (26 words; S1 = 18 words):**
     `"Kalo kamu bentuk enam petak kawat, begitu kamu masukkan enam ayam petelur, kamu sudah punya kandang ayam petelur. Tapi baru seminggu, telurnya malah kotor retak terinjak."`
   - **Assessment:** Mixes two failure modes (`kotor` + `retak terinjak`) inside the opening turn instead of isolating one physical problem per round.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`rangkai` / `habis itu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.50 s`), fresh verb/connector rotation, `79 STRONG` contract gate verdict with zero warnings, and clean single-cause setup leading immediately into the sloped-floor cutaway (`s02`) and hero automatic drinking-cup cutaway (`s03`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `rehook_count: 2` [`s05`, `s07`], `head_fake_scenes: ["s07"]`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **240 words** counted by `episode_qa.py --stage script` (`239` space-separated tokens, `240` with hyphen-split `"megap-megap"`) across 11 scenes (`26 + 21 + 24 + 21 + 22 + 21 + 21 + 21 + 16 + 23 + 23`). `episode_qa.py --budget 237 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` noted no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.28–2.38 words/s` pace on this board, `240` words predicts `~100.8–105.3 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~104.6–109.1 s` at 1×** (`~83.7–87.3 s` delivered at `1.25×` — safely inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 26-word 4-slot run, Frame 0 raw timber beams & wire rolls + `0.25 s` frame build, complementary 4-word cover `KANDANG TELUR MINI` / `PANEN 4 KG!`).
- **Cold-read & POV continuity check:** Read all 240 spoken words straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard builder; every pronoun (`lantainya`, `Kolongnya`, `atasnya`, `kelilingnya`, `beratnya`) resolves immediately from its preceding noun; all 8 build/upgrade opening verbs rotate cleanly (`rangkai`, `miringkan`, `pasang`, `selipkan`, `gantung`, `tutup`, `pagari`, `nyalakan`); every spoken number (`enam`, `tiga`, `dua`, `empat`, `dua puluh lima ribu`, `seratus ribu`) is spelled out naturally for Indonesian TTS; zero brand/store names, zero spoken affiliate CTAs, zero banned phrases or profit/payback/monthly income claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard earth, raw timber legs & rolled wire mesh (`0.25 s` build) under `78 px` cover `KANDANG TELUR MINI` / `PANEN 4 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` depict frame assembly, sloped rubber-cushioned floor, red automatic gravity-weight drinking cups, dry husk/lime trays, external PVC trough, sloped roof & paranet, anti-rat wire mesh & latch, warm eave light, stable proof, 4 kg egg weighing, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct visible actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate cleanly across boundaries (`max_same_shot_run <= 2`).
  - `[pass]` `subject-scale`: Coop structure, macro sloped gutter, macro red spring-valve cup, trays, trough, scale & price tag fill `>= 40%` (`65–85%` in macro cutaways) clear of `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`rangkai` / `habis itu` / `kandang ayam petelur` / `Tapi pas bertelur, banyak telur malah pecah terinjak.`) starting on raw timber and wire rolls.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`21–24` words / `~8.8–10.2 s` each at 1×) across 7 distinct failure types (flat-floor breakage, spilled open water, ammonia odor, scratched feed waste, midday heat stress & thin shells, nighttime rat raid, cloudy-season laying drop), with `"Tapi"` strictly once in `s01` and varied natural Indonesian cues (`Lantai datar`, `Besok paginya`, `Tiga hari jalan`, `Masalahnya, seminggu jalan`, `Pas tengah hari`, `Ternyata pas malam`, `Masuk musim mendung`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete battery coop coping across passing rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative 2-week `4 kg` egg harvest beside the finished coop with world-anchored price tag `4 kg × Rp25.000 ≈ Rp100.000` (`estimasi harga warung / Des 2026`, zero profit/payback/monthly claim).
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished coop + next-build question containing consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`kandang-ayam-petelur-mini`), hero affiliate product verified & tracked URL generated (`https://s.shopee.co.id/60Tn1RqkFf`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9` + affiliate portal metadata cleanly separated.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `rehook_count: 2`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`240` words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08/09`, `storyboard_lint.py --strict` **0 errors/warnings**, `episode_qa.py --stage storyboard` **passed**, `dom_lint.py` **0 G5 fails/warnings, 0 readcheck fails**, `hyperframes check` **0 errors, 0 warnings across all 7 checks**) — [video/STORYBOARD.md](video/STORYBOARD.md), [video/boards/storyboard.png](video/boards/storyboard.png), and standalone T1 diagonal-split [exports/thumbnail.png](exports/thumbnail.png).
- `audio`: complete (`2026-12-08/09`) — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`) synthesized via 3-chapter mode (`ch01` 92w / `38.90 s`, `ch02` 87w / `36.44 s`, `ch03` 61w / `22.28 s`, `chapter_pause_s: 0.45`), stitched to `98.52 s` (`240` words), forced-aligned on Colab GPU (`faster-whisper large-v3-turbo` + Wav2Vec2 CTC, **`similarity: 1.0`** across all 3 chapters), placed into quiet boundaries (`10/10` `-200 dBFS` cuts; asymmetric `s10->s11` cut `outgoing=2502ms`, `incoming=453ms` preserving `3.18 s` price-tag hold at 1×), paired with 42 board-library organic SFX & diegetic yard/rain beds (`bgm: none`), and natively listened (`listening: agent`).
- `verification`: complete (`2026-12-09`) — Pass 1 fresh-context Independent Film Jury Reviewer (`6b8c1d49-4090-44fd-9cd4-c2a379d3a9cd`) held for revision (`8 P0`, `5 P1`); all visual, caption, timing, thumbnail, and SFX findings were fixed and re-verified (`composition_sha256: a76cf9eef883b17e5be9663ea2b093f9c2ecbf747236b050f32ccfca49cbc7ff`, `audio_boundaries` `10/10` pass, `sound_design` `42/42` pass, `34.25 dB` median vocal SNR, `0.0 s` severe masking). Pass 2 fresh-context Independent Film Jury Reviewer (`9acc7fef-4dca-42e1-aa52-dbdff0838b23`) returned **`PASS FOR DELIVERY`** (`19/19` judged rules `[pass]`, `0` open P0/P1, all 7 rubric scores `8.0–8.8/10`: `style_fidelity: 8.5`, `concept_wow: 8.4`, `motion_craft: 8.0`, `design_typography: 8.6`, `finish_texture: 8.1`, `sound_sync: 8.8`, `technical: 8.7`; `weakest_shot: s08`; `wow_upgrade`: `s03` 3-beat spill -> gallon/PVC install -> macro cutaway landed; 100% affiliate purity confirmed). Recorded in [video/REVIEW.md](video/REVIEW.md); `episode_qa.py --stage verification --dom-lint` **passed** (`disclose: []`).
- `export`: complete (`2026-12-09`) — rendered `delivery` quality `1×` master (`24 fps`, `2,548` frames, `106.167 s`) on Google Colab (`ce-cpu`), immediately shut down all Colab sessions (`Active assignments: 0`, `Usage rate: 0.00/hr`), verified `audio_boundaries` (`10/10`) and `sound_design` (`42/42`), then retimed 1:1 frame-exact to **`exports/kandang-ayam-petelur-mini-1.25x.mp4`** (`1080×1920`, `30.0 fps`, `2,548` frames, `84.933 s`, `37,777,054` bytes / `36.03 MB`, SHA-256 `f9c13ca50e5fffb4679f10e336d845890a463e9f4ec92d8ff4541453ef9ed031`, two-pass linear EBU R128 **`-14.03 LUFS` / `-3.25 dBTP`**) + `exports/kandang-ayam-petelur-mini-1.25x.srt` (`48` cues, `3,196` bytes, SHA-256 `8dfb025cc6301ca9daafcb2bee4e77dbcc8f88ec996eefb5a367906a0011ef9b`). Verified delivered `1.25×` frames and audio by native inspection (`read_file`); `episode_qa.py --stage export` **passed** (`disclose: []`).
- `content_package`: complete (`2026-12-09`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) authored with varied `100/100` title (`Kandang Ayam Petelur Mini 6 Ekor Tanpa Bau di Halaman`), shared 1,452-char caption across IG/YT/FB, 5 hashtags (`#bikindihalaman` included, zero `#ad`/`#affiliate`), verified Shopee affiliate shortlink (`https://s.shopee.co.id/60Tn1RqkFf`, zero rupiah prices on affiliate lines), plain Indonesian affiliate disclosure, `### Pinned Comment`, and 3 `### Target Search Queries`. Passed both `affiliate.py check-package` (`status: ok`, `0` errors/warnings) and `episode_qa.py --stage package` (`status: passed`, `disclose: []`).
- `drive_upload`: complete (`2026-12-09T00:48:26Z`) — blocking upload via `gdrive.py sync kandang-ayam-petelur-mini` (`status: ok`, `uploaded: 4, updated: 0, skipped: 0`, `env_source: doppler`).

## Google Drive Deliverables Receipt

- **Remote folder:** `budidaya-di-halaman/kandang-ayam-petelur-mini`
- **Folder ID:** `12mEH-RuR9QLQfRJ6JUG6-QzDvhVupkbh`
- **Folder URL:** https://drive.google.com/drive/folders/12mEH-RuR9QLQfRJ6JUG6-QzDvhVupkbh
- **Synced at:** `2026-12-09T00:48:26Z`
- **Uploaded deliverables (4 files):**
  - `kandang-ayam-petelur-mini-1.25x.mp4` (`37,777,054` bytes, MD5 `6619d8caf67021a5e2acb9897bd35f27`, [Drive link](https://drive.google.com/file/d/1N0me2JZSXs2Cr9LWPTGm8YpTptrPMJ91/view?usp=drivesdk))
  - `kandang-ayam-petelur-mini-1.25x.srt` (`3,196` bytes, MD5 `bfc7063c90717570aca4c3f3f5f4fa4f`, [Drive link](https://drive.google.com/file/d/1GBG43h00dXVDu5xo8z-w7eXfff1T8pKp/view?usp=drivesdk))
  - `thumbnail.png` (`483,731` bytes, MD5 `abec09cae87cf2a950dc118faa988823`, [Drive link](https://drive.google.com/file/d/19scWVVcw3r744Hm27hFlhW7KMzNAMS8j/view?usp=drivesdk))
  - `CONTENT_PACKAGE.md` (`8,959` bytes, MD5 `5087a3fecd6cdf4a4641eaefe848f18e`, [Drive link](https://docs.google.com/document/d/1cY-WzRWVW1jPzdjAcyTashKLioGXEfS2/edit?usp=drivesdk&ouid=105584617522021778164&rtpof=true&sd=true))

## Hygiene & Post-Completion Storage Cleanup

- **Google Colab offload:** Terminated all sessions immediately after final delivery render pull (`colab_runner.py down --session all` -> `Active assignments: 0`, `Usage rate: 0.00/hr`, `2454.40 CCU` remaining).
- **Preview servers:** Zero temporary or preview HTTP servers left running.
- **Git archive hygiene:** Strictly the 9 archival production files (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`) committed to branch `jolangker/auto-budidaya-di-halaman-run-22-20261208T2200` with PR targeting `main`.
- **Local storage cleanup (requested by user):** All heavy untracked local production artifacts (`exports/*.mp4`, `exports/*.srt`, `verification/`, `video/verification/`, `video/.media/`, `video/.hyperframes/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, `video/boards/storyboard.html`, helper scripts, JSON receipts, and `/tmp` scratch files) are purged after verified Google Drive upload and Git commit/PR so local VM storage remains free.

## Next action

- Manual publishing from the uploaded Google Drive deliverables (`https://drive.google.com/drive/folders/12mEH-RuR9QLQfRJ6JUG6-QzDvhVupkbh`) to Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`) using the shared copy, `### Pinned Comment`, and standalone `thumbnail.png` in [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).

## Revision 14 Packaging & Thumbnail Refresh (`2026-12-09`)

- **Scope:** Updated standalone thumbnail (`exports/thumbnail.png`), `CONTENT_PACKAGE.md`, and packaging/thumbnail rules in `CONTRACT.json` to board `budidaya-di-halaman` Revision 14 (`editorial v12 / visual v7`); existing delivered `v1` video `.mp4` and `.srt` remain untouched.
- **Thumbnail D (Visual v7 — X-Ray Secret Spotlight):** Full-width bright sunlit 2.5D battery coop cutaway inside `1:1` safe crop, headline **`KANDANG PETELUR` / `PANEN TELUR!`** (`#FFF9E8` / `#FFD44D`), dashed yellow spotlight ring + curved arrow + `ALAT INI!` pill locking onto the bright red automatic spring-valve drinking cup mounted on the PVC gravity header (`1080 × 1920`, `855,228` B, MD5 `37d7b86b0ceb1c8e3f68ed188b7b8949`, SHA-256 `4e493983f28c59b5b0ea79fbe1040fd52e60813291ab4e80a1b392dd60facc0c`).
- **Content package (T-1 CAPSLOCK + D-3 Relatable Pain):** Recommended title `MANGKUK MERAH INI BIKIN 6 AYAM HALAMAN ANTI BECEK & BAU!` (`56` chars, `100/100`, `0%` cover overlap, `3/3` Search Test queries passed), D-3 caption with verified Shopee affiliate link (`https://s.shopee.co.id/60Tn1RqkFf`), and quick-spec + affiliate `Pinned Comment`.
- **Verification:** `episode_qa.py --stage package` **`passed`** (`disclose: []`, `warnings: []`) and `affiliate.py check-package` **`ok`** (`0` errors, `0` warnings).
- **Google Drive in-place re-sync (`2026-12-09T02:32:29Z`, `status: ok`, `updated: 2`):**
  - Folder: https://drive.google.com/drive/folders/12mEH-RuR9QLQfRJ6JUG6-QzDvhVupkbh (`remote_path: budidaya-di-halaman/kandang-ayam-petelur-mini`)
  - `thumbnail.png` (`855,228` B, MD5 `37d7b86b0ceb1c8e3f68ed188b7b8949`, `file_id: 19scWVVcw3r744Hm27hFlhW7KMzNAMS8j`, `updated`)
  - `CONTENT_PACKAGE.md` (`9,294` B, MD5 `03252bca105c63f804b4ed100563641a`, `file_id: 1cY-WzRWVW1jPzdjAcyTashKLioGXEfS2`, `updated`)
