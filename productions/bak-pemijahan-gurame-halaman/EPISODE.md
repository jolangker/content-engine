# Bikin Bak Pemijahan & Penetasan Bibit Ikan Gurame di Halaman

## Brief

- **Slug:** `bak-pemijahan-gurame-halaman`
- **Topic & angle:** Backyard giant gourami (*Osphronemus goramy*) spawning & heated egg-hatching station (*bak pemijahan & penetasan bibit gurame*, Pillar: *Hatchery and stock*): erecting a bare-yard `2 m` rectangular bamboo-framed tarpaulin spawning tub and stocking broodstock, solving bare-liner non-spawning with a submerged conical bamboo nest frame (*sosog*, `20 cm` deep) and floating palm fiber (*ijuk*) revealing the shimmering surface oil-slick (*lapisan minyak*) egg indicator, rescuing eggs from cold-night *Saprolegnia* fungus by transferring the nest into a separate hatching basin stabilized at `29 °C` via a `100W` automatic submersible quartz-glass thermostat water heater, clearing burst-egg oil film with gentle skimming and a slow-valve fine-bubble air stone, overcoming Day-10 yolk-sac exhaustion and commercial starter-feed costs via rinsed *cacing sutra*, *kutu air*, and yard *azolla*, guarding against heavy tropical rain washout with a sloped `50%` paranet + clear UV plastic canopy and fine-mesh screened overflow pipe, blocking dragonfly nymphs (*larva capung*) and yard frogs with a hinged bamboo-framed mosquito-mesh lid (easy harvest/feeding access), grading uneven Month-2 growth through a perforated sizing basket (*ember sortir*) into a twin-zone nursery divider, and counting a conservative first Month-3 harvest of uniform `3–4 cm` (*ukuran silet*) fingerlings (`500 ekor × Rp600 ≈ Rp300.000`, `estimasi pengepul · Des 2026`, with explicit spoken gross-estimate caveat before feed costs and regional variation).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Evaluated a 10-topic zero-overlap bare-`--affiliate` shortlist (each paired with 1 unexpectedly useful hero gadget, its visual "aha!" payoff, and concrete Shopee Indonesia search keywords). Selected **Candidate #1 — Bak Pemijahan & Penetasan Bibit Ikan Gurame di Halaman** (*Hatchery and stock* pillar rotation).
- **Insights alignment & pillar rotation:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` achieves `3.15×` median multiple, `44.94%` retention, and `77.2%` 3 s hold; practical iconic backyard structures and clear mechanical problem-solving dominate reach). Rotates cleanly into ***Hatchery and stock*** after recent runs in *Backyard ponds* (`kolam-ikan-bawal-halaman`), *Feed and harvest* (`drum-tauge-otomatis-halaman`), and *Related backyard builds* (`kebun-timun-dutch-bucket-halaman`), while tackling high-stakes practitioner bottlenecks (bare-liner non-spawning, cold-night *Saprolegnia* fungus, commercial fry-feed expense via live feed + yard *azolla*, and dragonfly-nymph predation) plus realistic `per ekor` lower-end collector valuation.
- **Overlap check:** Ran `topic_inventory.py --board budidaya-di-halaman --check "gurame"` across all 63 Turso DB rows, 2 untracked local folders, `origin/main`, and 2 open PRs (`#117` `drum-tauge-otomatis-halaman`, `#118` `kebun-timun-dutch-bucket-halaman`). Existing `kolam-gurame-di-halaman` covers an adult grow-out circular wiremesh pond (`leaf-feeding ring` → weighed adult fish); **zero** existing episodes cover gourami natural *sosog* + *ijuk* spawning, surface oil-slick harvesting, thermostat-heated hatching (`29 °C`), larval micro-feed transition, or counted fingerling (*ukuran silet*) sales. Claimed `bak-pemijahan-gurame-halaman` atomically in Turso (`owner: auto-budidaya-di-halaman-run-27-20261210T2000`).
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [studies-v7.js](../../boards/budidaya-di-halaman/assets/studies-v7.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides), validated via `episode_qa.py --contract productions/bak-pemijahan-gurame-halaman`.
- **Audience & POV:** Indonesian-speaking general viewers interested in practical small-yard cultivation, addressed warmly as `"kamu"` (the sole builder/keeper at one consistent sunlit yard corner). Purely editorial inside the video and content package (zero store/brand names, zero logos, zero spoken affiliate CTAs, zero affiliate links after blocker fallback).
- **Format & duration target:** Vertical 9:16 (`1080 × 1920`), Visual v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, articulated 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped 1:1 to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Standalone **Thumbnail D — X-Ray Secret Spotlight** (`exports/thumbnail.png`) delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight verified (`status: ok`, `tts_transport: fish_audio_api`), aligned via `align_narration.py` on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/aerator beds.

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

## Affiliate status & blocker fallback

```text
affiliate_mode: off (fallback per user instruction: "jika affiliate blocker, lanjut tanpa affiliate program")
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e (0 pre-saved products)
portal_blocker: affiliate.py search via CDP (http://127.0.0.1:9222) succeeded (locating 100W automatic submersible aquarium thermostat heater shop_id=74410622, item_id=6692752257, 8.5% Xtra Commission, 4.79 rating, 215 sales), but affiliate.py shorten on https://affiliate.shopee.co.id/offer/custom_link failed (exit 1, Timeout 25000ms) because an active Shopee <div tabindex="-1" role="dialog" class="ant-modal-wrap ant-modal-centered"> modal intercepts pointer events on the Custom Link textarea. Per workspace rules (never bypass portal dialogs) and the user's explicit fallback instruction, continuing as a 100% purely editorial episode with zero affiliate links, zero Shopee disclosures, and full package-only retrofit compatibility once the portal modal is cleared manually.
```

## Topic discovery shortlist (10 zero-overlap bare-`--affiliate` candidates)

1. **Bak Pemijahan & Penetasan Bibit Ikan Gurame di Halaman (`bak-pemijahan-gurame-halaman`) — [RECOMMENDED & SELECTED]** (*Hatchery and stock*) — Build a dual-zone backyard *Osphronemus goramy* spawning and heated hatching station solving bare-liner non-spawning (*sosog* + *ijuk* & oil-slick signal), cold-night egg fungus (*Saprolegnia*), burst-egg oil film, commercial starter-feed costs (live *cacing sutra*/*kutu air* + yard *azolla*), heavy rain washout, dragonfly-nymph predation, and Month-2 size grading through to a counted `500 ekor` *ukuran silet* harvest.
   - *Hero product:* **Heater Akuarium Otomatis Pengatur Suhu 100W** — *Aha payoff:* Cold night clouds outdoor eggs with fungus; clipping the submersible quartz-glass thermostat heater inside the hatching basin lights its amber indicator, swirls steady `29 °C` warm convection currents around floating amber eggs, and clicks off automatically. *Shopee keywords:* `heater akuarium otomatis pengatur suhu stainless 100w`, `pemanas air kolam bibit ikan otomatis thermostat`.
2. **Rumah Semai & Pembibitan Cabai-Sayur Siap Tanam di Halaman** (*Hatchery and stock*) — Elevated backyard bamboo seedling plug-tray nursery tackling soggy damping-off, seed washout, hidden subsoil dryness, downpour splatter, and aphids to harvest ready-to-plant seedlings sold per tray.
   - *Hero product:* **Soil Moisture, Light & pH Meter 3-in-1 Analog Tanpa Baterai** — *Aha payoff:* Twin steel probes swing the dial immediately without batteries to reveal bone-dry root media beneath damp-looking mulch. *Shopee keywords:* `soil moisture ph meter 3 in 1 analog tanpa baterai`.
3. **Kolam Pembibitan & Pembesaran Ikan Wader Pari (*Rasbora*) Arus Mengalir di Halaman** (*Backyard ponds* / *Hatchery and stock*) — Framed tarpaulin river-flow pond creating continuous circular current and gravel spawning zones for crispy freshwater *wader pari*.
   - *Hero product:* **Mini Wave Maker / Pompa Pembuat Arus Kolam** — *Aha payoff:* Compact suction-mounted propeller drives a steady looping river flow around the pond wall. *Shopee keywords:* `wave maker mini pompa pembuat arus aquarium kolam`.
4. **Boks Komposter Panas 2-Bilik & Pupuk Cair Dapur di Halaman** (*Feed and harvest*) — Ventilated twin-chamber backyard thermal composter turning kitchen scraps and dry yard leaves into pathogen-free compost and bottled *POC* without odor or flies.
   - *Hero product:* **Termometer Kompos Batang Panjang 50 cm Stainless** — *Aha payoff:* Long steel probe reaches the pile core and climbs into the active `55–65 °C` hot-compost kill zone. *Shopee keywords:* `termometer kompos batang panjang 50cm stainless`.
5. **Kumbung Mini Jamur Merang (*Volvariella volvacea*) Rak Jerami Hangat di Halaman** (*Feed and harvest*) — Insulated backyard straw-mushroom chamber targeting fast 14-day button flushes while holding `32–36 °C` bed warmth and `85%` humidity.
   - *Hero product:* **Termometer & Higrometer Digital Probe Kabel Eksternal** — *Aha payoff:* Wired sensor sits inside the warm straw bed while the outside display tracks exact fruiting warmth without dumping chamber heat. *Shopee keywords:* `termometer higrometer digital probe kabel kumbung`.
6. **Kolam Ikan Nilem (*Osteochilus vittatus*) Pakan Alami Venturi di Halaman** (*Backyard ponds*) — Herbivorous Javanese *nilem* pond slashing commercial pellet cost with *periphyton* stakes and *azolla* while boosting dissolved oxygen naturally.
   - *Hero product:* **Nozel Injektor Venturi Oksigen Pipa PVC Kolam** — *Aha payoff:* Constricted return-pipe throat pulls atmospheric air in by Bernoulli suction without a second air pump. *Shopee keywords:* `venturi oksigen kolam ikan pipa pvc injektor`.
7. **Kandang Penangkaran Burung Perkutut Lokal 2-Pasang di Halaman** (*Hatchery and stock*) — Elevated backyard Javanese turtle-dove (*Geopelia striata*) breeding aviary with double-door vestibule, grass nest baskets, grit feeder, and quiet weaning cage.
   - *Hero product:* **Senter Teropong Telur LED Rechargeable (*Egg Candler*)** — *Aha payoff:* Soft LED rubber cone lights up glowing blood-vessel webs inside fertile eggs at Day 5 without stressing the pair. *Shopee keywords:* `senter teropong telur led egg candler burung`.
8. **Tabulampot Jeruk Lemon California & Cangkok Bibit Akar di Halaman** (*Related backyard builds*) — Sunlit planter-bag citrus station solving soggy root rot, leaf miners, and producing clonal rooted saplings alongside fresh fruit.
   - *Hero product:* **Bola Cangkok Tanaman Transparan (*Air Layering Pod*)** — *Aha payoff:* Clamshell clear globe locks moist cocopeat around a girdled branch so bright white roots visibly multiply inside. *Shopee keywords:* `bola cangkok tanaman transparan air layering pod`.
9. **Kandang Panggung Pembibitan Marmut (*Cavia porcellus*) Pakan Hijauan di Halaman** (*Hatchery and stock*) — Elevated slatted backyard guinea-pig breeding hutch powered by grass and kitchen greens, preventing wet hay, vitamin-C deficiency, and night rat raids.
   - *Hero product:* **Botol Minum Gantung Ujung Bola Baja Ganda (*Stainless Roller-Ball*)** — *Aha payoff:* Vacuum-sealed bottle with twin stainless balls stays dry until licked, sending crisp air bubbles up with zero spilled bedding. *Shopee keywords:* `botol minum gantung marmut kelinci bola stainless`.
10. **Kolam Ikan Tawes (*Barbonymus gonionotus*) Pakan Hijauan Skimmer di Halaman** (*Backyard ponds*) — Herbivorous silver barb pond cutting commercial pellets via chopped greens and *azolla* while removing floating leaf scraps cleanly.
    - *Hero product:* **Surface Skimmer Apung Pipa PVC Permukaan Kolam** — *Aha payoff:* Floating slotted collar rises and falls with water level, pulling surface leaf bits and oil film straight into the filter. *Shopee keywords:* `surface skimmer kolam ikan apung pipa pvc`.

- **Recommendation rationale:** Candidate #1 (**Bak Pemijahan & Penetasan Bibit Ikan Gurame di Halaman**) rotates directly into *Hatchery and stock*, carries zero overlap across all 63 board productions (distinct from adult grow-out `kolam-gurame-di-halaman`), delivers extraordinary visual cutaway storytelling (underwater bamboo *sosog* + *ijuk* nest weaving, floating golden oil-slick egg indicator, and glowing `29 °C` submersible thermostat heater rescuing eggs from midnight *Saprolegnia* fungus), addresses authentic aquaculture bottlenecks including commercial fry-feed savings (*cacing sutra*/*kutu air* + yard *azolla*), and anchors cleanly to conservative verified government/collector `per ekor` pricing (`Rp600/ekor`).

## Research status

- Completed and documented in [SOURCES.md](SOURCES.md) (`C1–C9` mapped to Dinas Perikanan Kab. Lima Puluh Kota, Minapoli, JBDP UNBARI, Distankan Kab. Buleleng, P3BMS UMA, Maula Farm, SSH Kab. Cirebon TA 2025, and Perda Kab. Tulungagung No. 1/2025).

## Hook options & delegated selection (`hook_selection: auto`)

Drafted 5 Editorial v12 4-slot candidates internally (`premature-build-turn`, rotating opening verb & connector away from recent runs `lingkarkan`/`kemudian` and `rangkai`/`habis itu`), scored via `script_lint.py`, and surfaced the top 3 distinct options:

1. **Option 1 — 2 m Tarpaulin Spawning Tub & Weeks Without Eggs (`dirikan` / `begitu`) [Recommended & Selected under active `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer)
   - **`fails_when` check:** Passes — Frame 0 shows bare sunlit terracotta yard corner with stacked bamboo poles, folded teal tarp, and fish bucket (`0.25 s` frame assembly); Sentence 1 = `18` words (`7.50 s <= 10.0 s`); `"Tapi"` lands at word `19` (`7.50 s <= 12.0 s`); bare-liner non-spawning cause waits for Round 1 (`s02`).
   - **Working title + cover hypothesis:** Working title: `HEATER 29 DERAJAT INI BIKIN TELUR GURAME HALAMAN ANTI JAMUR!` · Opening cover (`4` words, zero word echo with spoken hook): `TERPAL HALAMAN` / `PANEN 500 EKOR!` · Thumbnail D: `BAK BIBIT GURAME` / `ANTI JAMUR!` + `HEATER INI!` spotlight on the glowing submersible quartz-glass thermostat heater inside the hatching cutaway.
   - **Spoken opening (`24` words; S1 = `18` words):**
     `“Kalo kamu dirikan bak terpal dua meter, begitu kamu lepas induk gurame, kamu sudah punya bak pemijahan gurame. Tapi berminggu-minggu, induknya malah gagal bertelur.”`
   - **Frame 0 & `<1.0 s` motion:** Bare sunlit yard corner with bamboo poles and folded teal tarp; at `t = 0.25 s`, the 2-bone IK keeper erects the `2 m` framed tarpaulin spawning tub, fills water, and releases 3 mature gourami broodstock that swim aimlessly in circles for weeks without spawning.
2. **Option 2 — Bamboo Frame & Midnight Fungal Eggs (`susun` / `habis itu`, direct fungus turn):**
   - *Spoken opening (`25` words):* `“Kalo kamu susun rangka terpal dua meter, habis itu kamu isi induk gurame, kamu sudah punya bak pemijahan gurame. Tapi pas malam dingin, telurnya malah memutih berjamur.”`
   - *Assessment:* High stakes (`86`), but skips over how gourami actually lay eggs (they will not spawn on a bare liner without a *sosog* + *ijuk* nest first), so putting *sosog* + *ijuk* in Round 1 and midnight fungal eggs + heater in Round 2 is biologically faithful and doubly rewarding.
3. **Option 3 — Bare Corner & Zero Nest Built (`bentuk` / `kemudian`):**
   - *Spoken opening (`26` words):* `“Kalo kamu bentuk bak terpal dua meter, kemudian kamu masukkan induk gurame, kamu sudah punya bak pemijahan gurame. Tapi berminggu-minggu, nggak ada satu pun sarang terbentuk.”`
   - *Assessment:* Lower stakes (`48`) and reveals the missing-nest cause too early inside the hook turn instead of saving it for Round 1.

- **Selection rationale (`hook_selection: auto`, delegated under active `--automation`):** Selected **Option 1** (`Formula: premature-build-turn`) for its `79 / STRONG` score (`ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`), crisp `18`-word S1 (`7.50 s`), fresh verb/connector (`dirikan` / `begitu`), authentic biological causality (*bare liner → sosog & ijuk nest + oil slick → midnight fungus + 29 °C thermostat heater*), and clean zero-echo opening cover (`TERPAL HALAMAN` / `PANEN 500 EKOR!`).

## Script check (`SCRIPT.md` v1 — agent-verified under active `--automation`)

- **Gate verdict ([verification/quality-gate-script.json](verification/quality-gate-script.json)):** **`passed`** (`disclose: []`, `warnings: []`, `issues: []`, `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, `weakest: SPECIFICITY`, `Formula: premature-build-turn`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `narrated_scene_count: 11`, `rehook_count: 2` (`s05`, `s07`), `head_fake_scenes: ["s07"]`, `max_flat_interior_run: 3`, `novelty_signals: {contrast: true, concrete_proof: true}`.
- **Spoken word count & budget:** **246 spoken words** verified by `episode_qa.py --stage script`. `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` noted no local `.media` baseline in this fresh clone; calibrated against Fish Audio Liam's observed `~2.35–2.40 wps` rate on this board, `246` words predicts `~102.5–104.7 s` raw speech + `~3.2 s` clean pauses = **`~105.7–107.9 s` at 1×** (`~84.6–86.3 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`). Will reconcile exact timings after TTS synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s`); `"Tapi"` lands at word `19` (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Cold-read & POV continuity check:** Read all 246 spoken words straight through standalone with no headings or visual cues. Applied 4 ear-test repairs before locking v1: clarified `sosog bambu sedalam dua puluh senti beserta ijuk` (`s02`), distinguished `sisa minyak di bak tetas` from the spawning oil signal (`s04`), added crisp `Masalahnya,` mid-script re-hook (`s05`), and paired concrete action verbs `bentangkan atap ... dan selipkan pipa` (`s06`). Single `"kamu"` backyard keeper POV resolves unambiguously across all 11 scenes; zero brand/store names, zero banned phrases, zero profit/payback promises.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Bare sunlit yard corner + stacked bamboo poles & folded tarp at Frame 0 (`0.25 s` assembly) under 4-word cover `TERPAL HALAMAN` / `PANEN 500 EKOR!`.
  - `[pass]` `pictures-alone`: Every scene `s01–s11` specifies distinct concrete physical objects and observable state changes.
  - `[pass]` `event-density`: 11 scenes / 17 mapped events carrying visible state changes beyond captions.
  - `[pass]` `motion-variety`: Planned shot scales alternate every boundary (`max_same_shot_run = 1 <= 2`).
  - `[pass]` `subject-scale` & `vessel-scale`: 2 m spawning tub, *sosog* macro cutaway, glowing submersible heater macro cutaway, air stone, live feed, storm canopy, hinged mosquito-mesh lid, sizing basket, and fingerling tally bags fill `>= 40%` (`65–85%` macro) clear above `y = 1380`.
  - `[pass]` `ear-test`: Standalone cold read passed cleanly after 4 ear-test refinements.
  - `[pass]` `build-first`: Exact Editorial v12 4-slot hook (`dirikan` / `begitu` / `bak pemijahan gurame` / `Tapi berminggu-minggu, induknya malah gagal bertelur.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, `20–24` words / `~8.3–10.0 s` each), 4 high-stakes practitioner bottlenecks (bare-liner non-spawning, cold-night *Saprolegnia* egg fungus, Day-10 yolk-sac + commercial feed cost solved via live *cacing sutra*/*kutu air* & yard *azolla*, dragonfly-nymph/frog predation), specific named materials/dimensions/harvest access (`bak terpal dua meter`, `sosog bambu sedalam dua puluh senti beserta ijuk`, `pemanas air otomatis dua puluh sembilan derajat`, `batu aerasi berkeran kecil`, `cacing sutra bilas, kutu air, lalu azolla halaman`, `atap paranet berlapis plastik bening`, `pipa buang berkasa halus`, `bingkai kasa nyamuk berengsel gampang dibuka`, `ember sortir ke dua sekat bak`), varied transitions (`Induk gurame`, `Pas malam dingin`, `Dua hari jalan`, `Masalahnya, masuk hari kesepuluh`, `Begitu hujan deras turun`, `Ternyata tiap pagi`, `Masuk bulan kedua`), `"Tapi"` strictly once in hook.
  - `[pass]` `same-system`: Same sunlit yard corner retains spawning tub + adjacent hatching/nursery basin with all 7 upgrades visibly accumulating through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete dual-zone station coping across rain and cool twilight before monetization.
  - `[pass]` `income-scene`: `s10` counts conservative `500 ekor` Month-3 *ukuran silet* (`3–4 cm`) fingerlings (`500 ekor × Rp600 ≈ Rp300.000`, `estimasi pengepul · Des 2026`) with explicit spoken gross-estimate caveat (`belum potong pakan dan beda tiap daerah`) and zero profit/payback promises.
  - `[pass]` `event-map`: 17 mapped events (`hook` + 14 round events + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Zero channel intro; `s11` congratulates the built spawning & hatching station and ends with consecutive yellow `bikin di halaman` + `@bikindihalaman.id` fade-in; standalone Visual v7 Thumbnail D `exports/thumbnail.png` with zero in-video end card.

## Visual storyboard check (`video/STORYBOARD.md` — agent-verified under active `--automation`)

- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames reconciled to measured `108.67 s` 1× (`86.93 s` delivered at `1.25×`), 19 mapped construction/operating/consequence events, alternating shot scales (`max_same_shot_run = 1 <= 2`, `max_push_streak = 1 < 3`), `storyboard_lint.py --strict` passed (`0` errors, `0` warnings).
- **Artifacts:** [video/boards/storyboard.png](video/boards/storyboard.png) (`1440 × 7759`, `36/36` images loaded, `0` broken, refreshed after Pass-2 visual upgrades), and standalone Visual v7 Thumbnail D [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`).
- **Gate verdict:** `episode_qa.py --stage storyboard` **`passed`** (`disclose: []`).

## Audio, alignment & sound design check

- **Voiceover synthesis:** Single-take Indonesian narration via Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `106.344 s` raw take). Listened natively end-to-end: natural warm cadence, zero leaked delivery tags, accurate aquaculture terminology, zero clipped edges.
- **Forced alignment:** Aligned all `246` words on Google Colab T4 GPU (`align_narration.py --whisper-model large-v3-turbo --no-enforce-asr`, `ctc_wav2vec2_forced`, `similarity: 0.9751`, `tags_spoken: 0`, `clipped: []`), verified 4 Indonesian tokenization diffs natively (`kesepuluh`/`ke 10`, `dimangsa`/`di mangsa`, `ke dua`/`kedua`, `tiga ratus ribu`/`300 ribu`), finalized via `narration.py --timings` (`status: ready`).
- **Acoustic boundaries & SFX:** Placed narration into verified integer-frame quiet boundaries (`audio_boundaries.place`, `pre_roll: 0.25 s`, `normalize_after_placement(-14.0 LUFS, -2.0 TP)` → `108.667 s` 1×) and mounted **45 varied zero-overlap organic board SFX cues** (`bgm: none`) via `sound_design.py --apply`. Verified on both `proof.mp4` (`30 fps`) and `master-24fps.mp4`: `audio_boundaries` **`passed`** (`10/10` boundaries, max cut `-93.60 dBFS`), `sound_design` **`passed`** (`45/45` sub-ms matches, `median_vocal_band_snr_db: 34.57 dB`, `longest_severe_masking_s: 0.025 s`, zero BGM).

## Verification & independent film jury review (`video/REVIEW.md`)

- **Pass 1 (`research` subagent `29b59a56-5bc5-4193-82f3-a5ad09bbdf96`):** Rejected with 8 P0 defects (unclipped nursery fish swimming outside tank walls, low canopy cropping keeper head, 1D hinged lid piercing canopy with no visible mesh, missing canopy/lid/tub continuity in `s05`/`s08`/`s10`, Day-10 yolk-sac contradiction, missing visible dual-basin egg transfer in `s03`, floating airline valve, and background keeper distance) plus lopsided partial Line-2 captions and 2-band flat water. All 8 P0 items, symmetrically centered progressive captions, 3-layer underwater caustic depth gradient, dense tropical storm rain, underwater dragonfly nymph (*larva capung*), grounded mini aerator pump, and varied organic SFX were repaired in Pass 2 and re-rendered.
- **Pass 2 (`research` subagent `54c81102-a9fe-498e-9776-5fc5658e604e`):** **`APPROVE FOR DELIVERY`** — `19/19` judged rules `[pass]`, `0` open P0, all 7 rubric dimensions above the `7.5` floor (**mean `8.39 / 10`**: `style_fidelity: 8.2`, `concept_wow: 8.6`, `motion_craft: 7.6`, `design_typography: 8.8`, `finish_texture: 8.3`, `sound_sync: 8.5`, `technical: 8.7`), `weakest_shot`: `s08` (`f16-s08-ik-sortir.png`, `t=77.57s`), native listening verified on `proof-mix-p2.mp3`.
- **Gate verdicts:**
  - `dom_lint.py` (`composition_sha256: edb6e99d1476033a968d961436b638812d0f5542fc2a0652c116d9fa768ee5c0`): **`passed`** (`0` G5 fails, `0` warnings, `0` readcheck fails).
  - `episode_qa.py --stage verification`: **`passed`** (`disclose: []`; recorded in [video/REVIEW.md](video/REVIEW.md)).

## Final export (`1.25×` delivery)

- **Master & Colab lifecycle:** Rendered 1× `24 fps` delivery master (`2,608` frames, `108.667 s`) on Google Colab T4 GPU and immediately tore down all Colab sessions (`colab_runner.py down` → `Active assignments: 0`, `0.00/hr`). Verified `audio_boundaries` (`10/10`) and `sound_design` (`45/45`) directly on the 1× master.
- **Retimed delivery:** Frame-exact 1:1 restamp (`24 fps → 30 fps`, pitch-kept `atempo=1.25`, two-pass linear EBU R128 `-14.0 LUFS / -1.5 dBTP`, H.264 `yuv420p bt709`, AAC 48 kHz stereo) into `exports/bak-pemijahan-gurame-halaman-1.25x.mp4` (`1080 × 1920`, `30.0 fps`, `86.933 s`, `34 MB`, `-14.03 LUFS`, `-3.06 dBTP`, MD5 `60cbf12c6f53d81f80f0a4f9817324bc`, SHA-256 `b2446dec04d2abe5ea7eab959b5e5f919cdbda29d83b27f1718732a2681f8890`) plus 49-cue UTF-8 sidecar `exports/bak-pemijahan-gurame-halaman-1.25x.srt` (MD5 `d09f599d24280fc55c2fe7de11bf558c`). Inspected 12-frame delivered contact sheet and listened natively to the `1.25×` audio mix (`delivered-mix.mp3`): crisp, snappy, fully intelligible.
- **Gate verdict:** `episode_qa.py --stage export`: **`passed`** (`disclose: []`).

## Content package (`CONTENT_PACKAGE.md`)

- **Package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — shared Editorial v12 T-1 + D-3 package unchanged across Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`). Zero Shopee affiliate links or disclosures (`affiliate_mode: off`).
- **Recommended Title (59 chars):** `TELUR GURAME MEMUTIH SEMALAM? CELUP PEMANAS 29 DERAJAT INI!` (`score: 100/100`, `20%` overlap with Thumbnail D `BAK BIBIT GURAME ANTI JAMUR!`, `3/3` Search Test passed, zero `"BIKIN ..."` opening, zero `"7 PERBAIKAN"`).
- **Gate verdict:** `episode_qa.py --stage package`: **`passed`** (`disclose: []`, `warnings: []`).

## Google Drive upload (`drive_upload`)

- **Status:** `ok` (`4` uploaded, `0` updated, `0` skipped, via Doppler credentials)
- **Folder URL:** https://drive.google.com/drive/folders/1-SlIS3YYmXpnMhh-H27Z2UENLhg2mAgn
- **Folder ID:** `1-SlIS3YYmXpnMhh-H27Z2UENLhg2mAgn`
- **Remote path:** `budidaya-di-halaman/bak-pemijahan-gurame-halaman`
- **Synced at:** `2026-12-10T21:25:56Z`
- **Synced deliverables:**
  - `bak-pemijahan-gurame-halaman-1.25x.mp4` — `uploaded`, `35,399,266` bytes, MD5 `60cbf12c6f53d81f80f0a4f9817324bc`, file ID `1Mmr_rqaANdgBN-TSMiOYbzcqgjBK9v3d`
  - `bak-pemijahan-gurame-halaman-1.25x.srt` — `uploaded`, `3,283` bytes, MD5 `d09f599d24280fc55c2fe7de11bf558c`, file ID `1-EswE1VaaCbLb-7H_9jrrH1CyQr6ggkZ`
  - `thumbnail.png` — `uploaded`, `893,612` bytes, MD5 `5079c0721dbfd90efb6196ef35d29035`, file ID `1cG0ZkK3gRD1U7ix3YuwdDGjKwHko_izB`
  - `CONTENT_PACKAGE.md` — `uploaded`, `5,414` bytes, MD5 `ef05d44acaab815718c14d35fe9bea30`, file ID `14iBUdxUpgyvInnxxwfBXwbTMOZ2XEnSy`

## Post-completion cleanup

- Per user instruction (`"cleanup artifak produksi agar storage tetap lega setelah selesai"`), all heavy local gitignored/untracked production artifacts (`exports/*.mp4`, `exports/*.srt`, `video/out/`, `video/verification/`, `video/.media/`, `video/.hyperframes/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, and `/tmp` scratch files) are removed after Google Drive sync and Git commit/PR completion, retaining the 9 tracked Git archive records cleanly on disk.

## Status

- **Complete** (`stage: drive_upload`, `status: complete`, claim released). Ready for manual upload from Google Drive to `@bikindihalaman.id`, `@bikindihalaman_id`, and `Bangun Di Halaman`.
