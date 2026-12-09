# Bikin Kebun Seledri Pengabut Embun di Halaman

## Brief

- **Slug:** `kebun-seledri-pengabut-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Selected Recommended Candidate #1: **Kebun Seledri Bertingkat Pengabut Embun di Halaman** (*Related backyard builds* pillar, Shopee affiliate topic-first mode).
- **Pillar rotation & insights alignment:** Checked all 59 `budidaya-di-halaman` productions (107 total workspace entries) via `topic_inventory.py`, local folders, `origin/main`, and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple, `44.94%` retention, and `77.2%` 3 s hold; top kitchen-crop performer `menara-cabai-poros-kompos` reached `197,828` views / `48.89×` IG / `81.0%` 3 s hold / `91.51%` YT retention). Directly answers an organic Facebook audience comment request (*"Mau dibikinin kebun seledri dong ... disekitar halaman ruma saja"*) while rotating into lush edible greenery + sleek evaporative-misting hardware after consecutive bird/poultry enclosures (`kandang-ayam-petelur-mini`, `kandang-koloni-lovebird-halaman`).
- **Overlap check:** Zero overlap (`Matches for 'seledri' (0)`) across all 107 tracker DB entries (59 under `budidaya-di-halaman`) and 2 untracked local folders. No prior episode covers backyard lowland celery (*Apium graveolens* L.), stepped 3-tier slatted polybag cooling racks, or 1/2-inch radial vortex misting nozzles.
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [Thumbnail D studies](../../boards/budidaya-di-halaman/assets/studies-v7.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Purely editorial inside the video: zero store/brand names, zero logos, zero spoken affiliate CTA, zero product purchase prices mixed into the harvest valuation. Conservative gross local collector estimate only (`3 kg × Rp15.000 ≈ Rp45.000`, `estimasi harga pengepul / Des 2026`, lower end of verified `Rp15.000–Rp25.000/kg` farmgate/collector pricing) with natural spoken gross-estimate caveat (`belum potong biaya dan beda tiap daerah`); no profit, payback, or guaranteed-sale promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **Thumbnail D (X-Ray Secret Spotlight)** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6/v7 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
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
  - id: nozel-spuyer-kabut-setengah-inci
    name: Sprayer Spuyer Taman Fountain Nozel 1/2 Inch Misting Sprinkler Irigasi Tanaman
    shopee_url: https://s.shopee.co.id/3VmTIz5sty
    origin_url: https://shopee.co.id/product/698437479/24919293545
    sub_ids: [budidayaDiHalaman, kebunSeledriPengabutHalaman]
    portal_evidence: Sido Panen (Shopee Star+), rating 4.90, 6,000 sales, 14.5% Xtra Commission (verified via authenticated affiliate.shopee.co.id CDP portal on 2026-12-09)
    functional_specs: 1/2-inch male-threaded radial garden misting sprinkler nozzle with finger-grip side wings, cupped orange vortex-vane diffuser head, and central silver jet-deflector pin; twists directly into standard 1/2-inch PVC pipe fittings off ordinary tap pressure to disperse a fine 360-degree cooling mist without electricity or a booster pump
    visual_notes: Matte charcoal-black 1/2-inch threaded plastic body with two opposite flat side wing-grip tabs, topped by a bright tangerine-orange/golden-yellow cupped circular spinner bowl with molded slanted internal swirl vanes and a gleaming silver central metal jet pin mounted on white 1/2-inch PVC pipe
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
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy transient production artifacts after completion (user override: proceed without affiliate if affiliate blocked — not triggered because Shopee CDP portal verified live)
```

## Topic discovery shortlist (10 zero-overlap affiliate candidates)

Evaluated internally under `--topic=auto --affiliate --automation` after inspecting `insights.py brief --board budidaya-di-halaman`, audience comment signals, and all 107 tracker DB entries (`topic_inventory.py`). Each candidate pairs 1 unexpectedly useful hero product with its visual cutaway payoff and Shopee Indonesia search keywords:

1. **Kebun Seledri Bertingkat Pengabut Embun di Halaman (`kebun-seledri-pengabut-halaman`) — [RECOMMENDED & SELECTED]** (*Related backyard builds*)
   - *Brief:* Build a compact 3-tier stepped bamboo slatted backyard rack for 30 lowland celery (*Apium graveolens*) polybags, solving clay root rot with burnt-husk compost, midday heat wilting and hose-flattened stems with overhead 1/2-inch radial misting nozzles off tap pressure, afternoon sun scorch with 50% paranet, tropical rain leaf spot with an arched clear UV rain roof, aphids with yellow sticky traps + garlic spray, nutrient depletion with liquid organic compost, and uprooting loss with cut-and-come-again outer-stalk snipping to a conservative weighed 3 kg monthly harvest.
   - *Hero product:* **Nozel Spuyer Kabut 1/2 Inch Pipa PVC** (verified live on Shopee Affiliate Portal: `Sprayer Spuyer Taman Fountain Nozel 1/2 Inch Misting Sprinkler Irigasi Tanaman`, `https://s.shopee.co.id/3VmTIz5sty`).
   - *Visual "aha!" payoff:* Tap water jets up through the charcoal 1/2" PVC nozzle, strikes the silver center pin and bright orange vortex vanes, and breaks into a silky 360° cooling mist halo without flattening tender celery stalks.
   - *Shopee keywords:* `nozzle misting`, `spuyer kabut 1/2 inch`, `nozzle sprinkler embun taman`
2. **Kolam Pembesaran Ikan Bawal Air Tawar Pakan Hijauan di Halaman** (*Backyard ponds*)
   - *Brief:* Build a circular tarp pond for backyard *ikan bawal* (*Colossoma macropomum*) pairing commercial pellets with a floating taro-leaf/azolla feeding ring to cut feed bills.
   - *Hero product:* **Auto Fish Feeder Timer Digital** — timed measured feed drops prevent overfeeding ammonia spikes. *Shopee keywords:* `auto fish feeder timer`, `alat pemberi pakan ikan otomatis`
3. **Kandang Pembesaran Entok Semi-Kering Pakan Gedebog di Halaman** (*Related backyard builds*)
   - *Brief:* Build a dry-bed Muscovy duck (*entok*) corner pen integrating chopped banana-stem + azolla mash to slash commercial feed cost.
   - *Hero product:* **Mangkuk Minum Unggas Pelampung Otomatis** — splash-free deep drinking cup with internal float shutoff. *Shopee keywords:* `tempat minum unggas otomatis pelampung`, `nipple minum bebek mangkok`
4. **Sungkup Pembibitan Stek Tanaman Buah Mini di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a backyard humid propagation chamber for grafting/rooting fruit cuttings with passive moisture retention and anti-fungal airflow.
   - *Hero product:* **Termometer & Hygrometer Digital Probe Kabel** — external display reads internal chamber humidity without breaking the seal. *Shopee keywords:* `hygrometer digital probe kabel`, `termometer kelembapan ruang tanam`
5. **Rak Perkecambahan Tauge Organik Siram Terjadwal di Halaman** (*Feed and harvest*)
   - *Brief:* Build a dark stacked perforated-crate mung-bean sprout rack harvesting crisp chemical-free bean sprouts every 4 days.
   - *Hero product:* **Nozel Misting Embun Halus Slip-Lock 0.2 mm** — gentle mist rinses heat from germinating sprouts without bruising roots. *Shopee keywords:* `mist nozzle 0.2mm slip lock`, `nozzle embun halus`
6. **Kumbung Mini Jamur Merang Media Jerami di Halaman** (*Feed and harvest*)
   - *Brief:* Build an insulated tiered bamboo straw-mushroom (*Volvariella volvacea*) mini house harnessing warm lowland yard temperatures (`30–35 °C`).
   - *Hero product:* **Termometer Hygrometer Digital Probe** — monitors internal straw-compost warmth and humidity accurately. *Shopee keywords:* `termometer hygrometer digital probe`, `alat ukur kelembapan kumbung jamur`
7. **Tabulampot Jeruk Nipis Berbuah Sepanjang Tahun di Halaman** (*Related backyard builds*)
   - *Brief:* Establish fruiting backyard key-lime planter bags overcoming waterlogged root stress, citrus leaf miner, and flower drop.
   - *Hero product:* **Alat Ukur Kelembapan & pH Tanah Analog Tanpa Baterai** — battery-free dual-prong needle probe shows exact root-zone moisture before watering stress. *Shopee keywords:* `soil moisture meter analog`, `alat ukur kelembapan tanah tanpa baterai`
8. **Kebun Bawang Daun Sirkulasi Air Pipa Datar di Halaman** (*Related backyard builds*)
   - *Brief:* Grow dense backyard scallions (*Allium fistulosum*) in tiered slotted PVC gutters with continuous harvest trimming.
   - *Hero product:* **TDS & EC Meter Digital Nutrisi** — instant ppm check stops nutrient burn and pale leaves. *Shopee keywords:* `tds ec meter digital`, `alat ukur nutrisi hidroponik`
9. **Kolam Ternak Keong Sawah (Tutut) Air Mengalir di Halaman** (*Backyard ponds*)
   - *Brief:* Build a shallow shaded mud-and-gravel backyard pond for edible freshwater snails (*Pila ampullacea*) fed vegetable scraps and fermented rice bran.
   - *Hero product:* **Venturi Aerator PVC Tanpa Listrik Tambahan** — inline pipe constriction injects air bubbles directly into return flow. *Shopee keywords:* `venturi aerator pvc`, `injektor oksigen kolam ikan`
10. **Kebun Daun Mint & Kemangi Kapiler Keramik di Teras** (*Related backyard builds*)
    - *Brief:* Build a shaded balcony herb box feeding daily culinary mint and lemon basil without midday drying.
    - *Hero product:* **Paku Irigasi Keramik Terakota Kapiler Botol** — porous clay spike draws water from an inverted bottle solely by soil suction. *Shopee keywords:* `terracotta watering spike`, `alat siram tanaman otomatis keramik`

**Why Candidate #1 wins:** Zero overlap across all 107 tracker rows, directly fulfills a real Facebook viewer comment request for a backyard celery garden, rides the proven high-retention Indonesian kitchen-crop lane (`menara-cabai-poros-kompos` `48.89×` IG / `91.51%` YT), visually refreshes the board after consecutive bird enclosures, and pairs with an unmistakable live-verified Shopee Star+ Xtra Commission hero gadget (`4.90` rating, `6,000` sales, `14.5%` commission) whose bright orange radial vortex spinner cap creates a show-stopping 2.5D cutaway and Thumbnail D focal spotlight.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Fill 30 polybags with backyard soil on bare ground and plant celery seedlings (`C1`) → two days later, leaves droop wilted and limp.
2. **Round 1 (`s02`):** Compact garden clay traps stagnant water and rots shallow roots (`C2`) → switch to porous burnt-husk + compost mix on an elevated 3-tier slatted bamboo rack → roots drain cleanly and perk up.
3. **Round 2 (`s03` — Hero Affiliate Mechanism):** Scorching midday heat wilts tender foliage, while a heavy hose jet flattens hollow stalks (`C1`, `C3`) → mount a white `1/2"` PVC overhead header off the yard faucet and twist in orange-headed **1/2-inch radial misting nozzles** (verified `24919293545`, zero electricity) → silky 360° mist halo cools the canopy gently without bending stems.
4. **Round 3 (`s04`):** Week 1 direct afternoon sun still scorches leaf tips yellow (`C4`) → stretch `50%` woven paranet overhead on bamboo posts → dappled shade restores deep emerald green leaves.
5. **Round 4 (`s05`):** Heavy tropical rain splashes spores onto leaves triggering brown leaf spots (`Septoria`/`Cercospora`, `C5`) → add an arched clear UV plastic rain roof (*plastik bening melengkung*) with open ventilated sides → rain sheets off while foliage stays dry.
6. **Round 5 (`s06`):** Week 3 green aphids (*kutu daun*) curl young center shoots (`C6`) → hang bright yellow sticky traps (*perangkap lem kuning*) at canopy level and spray dilute organic garlic extract (*ekstrak bawang putih*) → shoots unfold clean without synthetic residue.
7. **Round 6 (`s07`):** Month 2 limited polybag media depletes, producing thin pale stalks (`C7`) → drench roots weekly with liquid organic compost (*pupuk organik cair*) and prune weak yellow lower shoots → clumps thicken back lush and tall.
8. **Round 7 (`s08`):** Pulling whole clumps out at first harvest empties the rack immediately (`C8`) → snip only mature outer stalks with clean shears while leaving the young center heart (*pucuk tengah*) intact → stalks keep regrowing every 1–2 weeks.
9. **Stable system (`s09`):** Continuous lateral wide tracking shot across passing sun and tropical rain confirming all 7 upgrades working together on the same yard corner.
10. **Monetization (`s10`):** Bundle and weigh conservative 1-month cumulative outer-stalk harvest (`3 kg` across 30 polybags from 3 weekly snips, `C8`) beside the rack with world-anchored price tag `3 kg × Rp15.000 ≈ Rp45.000` (`estimasi harga pengepul / Des 2026`, conservative lower end of verified `Rp15k–25k/kg` collector rates, `C9`) + natural spoken gross-estimate caveat.
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate Thumbnail D `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v12's 4-slot pattern (`premature-build-turn`), rotating opening verb and temporal connector away from recent episodes (`rangkai`/`habis itu`, `pancang`/`habis itu`, `paku`/`lalu`), and linted via `script_lint.py` + `episode_qa.py --stage script`. Top 3 distinct options surfaced:

1. **Option 1 — Thirty Polybags Concrete Scale & Day-2 Wilted Leaves (`isi` / `lalu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`77 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `CURIOSITY 84`, `STAKES 72`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare yard soil, flat stacked polybags, clay mound, and seedling tray (`0.25 s` filling action), Sentence 1 ends at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`), and the clay-drainage cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: `NOZEL ORANYE INI BIKIN SELEDRI HALAMAN ANTI LAYU!` · Opening cover (4 words, zero spoken duplication): `DAUN SOP` / `PANEN 3 KG!` · Thumbnail D: `KEBUN SELEDRI` / `ANTI LAYU!` + `NOZEL INI!`.
   - **Spoken opening (26 words; S1 = 18 words):**
     `"Kalo kamu isi tiga puluh polibag tanah halaman, lalu kamu tanam bibit seledri, kamu sudah punya kebun seledri. Tapi baru dua hari, daunnya malah layu terkulai."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw stacked black polybags, garden clay pile, and tender celery seedlings; at `t = 0.25 s`, the 2-bone IK keeper fills polybags on flat ground, plants seedlings, and watches them wilt limp two days later.
   - **On-screen line:** `DAUN SOP` / `PANEN 3 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 3 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Terrace Corner Clay Polybags (`isi` / `kemudian`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `62 WORKABLE`, S1 = 20 words / `8.33 s`).
   - **Spoken opening:** `"Kalo kamu isi polibag pakai tanah halaman, kemudian kamu tanam bibit seledri di pojok teras, kamu sudah punya kebun seledri. Tapi baru dua hari, daunnya malah layu terkulai."`
   - **Assessment:** Good phrasing, slightly longer Sentence 1 (`20` words) and lacks the concrete `tiga puluh polibag` scale anchor.

3. **Option 3 — Yard Polybags & Week-1 Limp Stems (`tata` / `terus`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `60 WORKABLE`, S1 = 17 words / `7.08 s`).
   - **Spoken opening:** `"Kalo kamu tata polibag berisi tanah pekarangan, terus kamu tanam bibit seledri, kamu sudah punya kebun seledri. Tapi belum seminggu, batangnya loyo dan daunnya layu."`
   - **Assessment:** Slightly softer stakes (`belum seminggu` vs rapid Day-2 shock) and pairs two symptoms (`batangnya loyo` + `daunnya layu`).

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`isi` / `lalu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.50 s`), concrete 30-polybag scale cue, fresh verb rotation, `77 STRONG` contract gate verdict with zero warnings, and clean zero-overlap Frame 0 cover pairing (`DAUN SOP` / `PANEN 3 KG!`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 77 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `CURIOSITY: 84`, `STAKES: 72`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `rehook_count: 3` [`s06`, `s07`, `s08`], `head_fake_scenes: ["s07"]`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **239 spoken words** (`244` tokens including scene punctuation/splits in `episode_qa.py`) across 11 scenes (`26 + 22 + 23 + 21 + 21 + 22 + 20 + 20 + 16 + 27 + 21`). `episode_qa.py --budget 240 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` noted no local `.media` baseline in this fresh worktree (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.28–2.38 words/s` pace on this board, `239` spoken words predicts `~100.4–104.8 s` raw speech + `~3.8 s` inter-scene pauses = **`~104.2–108.6 s` at 1×** (`~83.4–86.9 s` delivered at `1.25×` — safely inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Cold-read & POV continuity check:** Read all 239 spoken words straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard gardener; every pronoun (`daunnya`, `Akarnya`, `batangnya`, `Embunnya`, `puncaknya`, `Pucuknya`, `Rumpunnya`, `hasilnya`, `kotornya`) resolves directly from its preceding noun; all build/fix opening verbs rotate cleanly (`isi`/`tanam`, `ganti`, `pasang`, `bentangkan`, `tutup`, `gantung`/`semprot`, `kocor`/`pangkas`, `gunting`); every spoken number/abbreviation is spelled naturally in Indonesian (`tiga puluh`, `tiga`, `setengah inci`, `lima puluh persen`, `plastik bening melengkung`, `lima belas ribu`, `empat puluh lima ribu`); zero brand/store names, zero spoken affiliate CTAs, zero banned phrases or profit/payback/guaranteed-sale claims; brief natural gross-estimate caveat included cleanly in `s10`.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare yard soil, stacked black polybags & seedling tray (`0.25 s` fill/plant) under complementary 4-word cover `DAUN SOP` / `PANEN 3 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` clearly show soil compaction & root rot, 3-tier bamboo rack + burnt husk, 1/2" orange vortex misting nozzle cutaway, 50% paranet dappled light, arched clear UV rain roof, yellow sticky traps + garlic mist, organic liquid compost + shoot pruning, outer-stalk snipping regrowth, stable proof, 3 kg scale & price tag, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct visible actions/state transitions.
  - `[pass]` `motion-variety`: Shot scales alternate cleanly across every boundary (`max_same_shot_run <= 2`).
  - `[pass]` `subject-scale`: 3-tier rack, macro root cutaway, macro orange misting nozzle, leaf crown, scale & tag fill `>= 40%` (`65–85%` in macro cutaways) clear of `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken narration alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`isi` / `lalu` / `kebun seledri` / `Tapi baru dua hari, daunnya malah layu terkulai.`) starting on flat polybags and yard earth.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`20–23` words / `~8.6–9.8 s` each at 1×) tackling real lowland celery bottlenecks (waterlogged clay root rot, scorching midday heat & hose damage, afternoon UV leaf burn, tropical rain fungal leaf spot, aphids curling shoots, polybag nutrient exhaustion, uprooting vs continuous outer-stalk harvest), with `"Tapi"` strictly once in `s01` and varied natural Indonesian transitions.
  - `[pass]` `same-system`: Same sunlit yard corner accumulates all 7 visible upgrades cleanly through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete 3-tier misted rack coping across passing tropical rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative 1-month `3 kg` harvest beside the finished rack with world-anchored price tag `3 kg × Rp15.000 ≈ Rp45.000` (`estimasi harga pengepul / Des 2026`) and natural spoken gross-estimate caveat.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished celery misting garden + next-build question containing consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate Thumbnail D `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-09`) — slug claimed (`kebun-seledri-pengabut-halaman`), hero affiliate product verified & tracked URL generated (`https://s.shopee.co.id/3VmTIz5sty`), contract snapshotted & validated (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides).
- `research`: complete (`2026-12-09`) — [SOURCES.md](SOURCES.md) verified `C1–C9` + affiliate portal metadata cleanly separated.
- `script`: complete (`2026-12-09`, `episode_qa.py --stage script` **passed**, `verdict: 77 / STRONG`, `rehook_count: 3`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`239` spoken words / `244` aligned tokens, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-09`, `storyboard_lint.py --strict` `0` errors / `0` warnings, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [video/STORYBOARD.md](video/STORYBOARD.md), [video/boards/storyboard.png](video/boards/storyboard.png) (11 stills + 25 poses verified), and standalone Visual v7 Thumbnail D [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`).
- `audio`: complete (`2026-12-09`) — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`) synthesized across 3 chapters (`ch01–ch03`), natively auditioned, Wav2Vec2 CTC forced-aligned on Colab GPU (`similarity: 1.0` across all 3 chapters), placed onto `10/10` quiet `30 fps` acoustic boundaries (`110.000 s` 1× master → `88.000 s` delivered at `1.25×`), paired with `46/46` frame-aligned organic SFX cues (`bgm: none`, `audio_boundaries.py` `10/10` passed, `sound_design.py` `46/46` passed, median vocal-band SNR `34.74 dB`, `0.0 s` severe masking).
- `verification`: complete (`2026-12-09`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`, `hyperframes check` `0` errors / `0` warnings, `dom_lint.py` `11/11` scenes `0` fails/warnings) — two fresh-context independent jury passes recorded in [video/REVIEW.md](video/REVIEW.md) (`composition_sha256: b6fd84b70f74506b465a4446f8fcdff3a84a2a3d3ba91650e17cbd48b1aaccef`): Pass 1 returned `HOLD FOR REVISION`, all 5 P0s + P1 fixes implemented (word-locked beat timestamps, fixed `Camera2D` `{ t }` + tactile shakes, `s07` shear pruning, UV roof rain clipping, serrated celery leaves + high-contrast aphids, grounded 2-bone IK arms), Pass 2 returned **`PASS FOR DELIVERY`** (`19/19` judged rules `[pass]`, 7-dimension rubric mean **`8.50 / 10`**, floor `7.9`, affiliate editorial purity 100% clean).
- `export`: complete (`2026-12-09`, `episode_qa.py --stage export` **passed**, `disclose: []`) — `delivery` quality `1×` master (`24 fps`, `110.000 s`, `2,640` frames) rendered on Colab CPU (`1m 56.4s`), all Colab sessions immediately terminated (`Active assignments: 0`, `0.00/hr`), retimed 1:1 to `1.25×` / `30 fps` (`88.000 s`, `41,508,645 B`, H.264 High `3,579 kbps`, AAC LC `186 kbps` 48 kHz stereo, **`-14.02 LUFS` / `-3.12 dBTP`**) + 53-cue sidecar `.srt` (`3,417 B`), natively watched & listened end-to-end.
- `content_package`: complete (`2026-12-09`, `affiliate.py check-package` **`status: ok`**, `0` errors/warnings; `episode_qa.py --stage package` **passed**, `disclose: []`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) authored to Revision 14 T-1 CAPSLOCK + D-3 Relatable Pain + verified Shopee short URL (`https://s.shopee.co.id/3VmTIz5sty`).
- `drive_upload`: complete (`2026-12-09T20:03:10Z`) — all 4 verified deliverables synced via `gdrive.py sync kebun-seledri-pengabut-halaman`; heavy transient local build/export artifacts purged post-upload per user storage cleanup instruction.

## Google Drive Deliverables Receipt

- **Remote Path:** `budidaya-di-halaman/kebun-seledri-pengabut-halaman`
- **Folder ID:** `1-oneP3Y3tAGAyVkkMYhiPolnEu5nuJkE`
- **Folder URL:** <https://drive.google.com/drive/folders/1-oneP3Y3tAGAyVkkMYhiPolnEu5nuJkE>
- **Synced At:** `2026-12-09T20:03:10Z` (`4` uploaded, `0` updated, `0` skipped)

| Deliverable | Size | MD5 | Drive Link |
| --- | --- | --- | --- |
| `kebun-seledri-pengabut-halaman-1.25x.mp4` | `41,508,645 B` (`39.59 MiB`) | `b555703e623101ae906f1994538261aa` | <https://drive.google.com/file/d/1bBjPhJGcIwl7jaWj4D6K8nYrlEVvFj3D/view?usp=drivesdk> |
| `kebun-seledri-pengabut-halaman-1.25x.srt` | `3,417 B` | `6714694bb11a1bcf195e437b6bff46d7` | <https://drive.google.com/file/d/144glf9y7QgcJd-x4PAez7JKvgzJnkBrm/view?usp=drivesdk> |
| `thumbnail.png` | `991,013 B` (`967.8 KiB`) | `c2b7a7ac2d4a32c8fb7483b4c572e2f1` | <https://drive.google.com/file/d/1Sf_nWfIrvS05L-52TVlPv5hePhNnKhEf/view?usp=drivesdk> |
| `CONTENT_PACKAGE.md` | `6,148 B` | `33ba970f31d58ce14b6bf2af5b2b0c08` | <https://docs.google.com/document/d/1c9M4X2wAEbovYfFFBwGWLZhQ-XsnAqo_/edit?usp=drivesdk&ouid=105584617522021778164&rtpof=true&sd=true> |

## Next action

- Complete. Ready for manual upload from Google Drive to Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`) using the shared caption, pinned comment, and standalone Thumbnail D in [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).
