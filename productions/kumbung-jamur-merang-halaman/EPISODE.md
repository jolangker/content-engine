# Bikin Kumbung Mini Jamur Merang di Halaman

## Brief

- **Slug:** `kumbung-jamur-merang-halaman`
- **Topic & angle:** Backyard insulated rice-straw mushroom chamber (*kumbung mini jamur merang*, *Volvariella volvacea*, `2 m × 1,5 m × 1,8 m`, 3 slatted bamboo tiers ≈ `4,5 m²` effective bed area, Pillar: *Feed and harvest*, opt-in Shopee affiliate hero: **Hygrometer & Thermometer Digital LCD Panel Mini**): building a compact bamboo-framed insulated plastic kumbung from a bare sunlit yard corner and stocking raw wet rice straw + spawn, fixing fast-growing grey wild ink-cap (*Coprinus*) contamination by composting soaked straw with `3%` agricultural lime (`kapur pertanian`) and `8%` rice bran (`bekatul`) under a tarp, eliminating lingering mold spores and mites via `60–70 °C` hot steam pasteurization (`pasteurisasi uap`) from a `200 L` boiler drum & iron pipe before cooling to `34 °C`, ending heat-and-humidity loss from opening the door via a flush wall-mounted **mini digital LCD thermo-hygrometer** (reading exact `34.2 °C / 88%` from outside without breaking the seal), triggering dense pinheads (*primordia*) on Day 7 via gauze-screened upper/lower vent flaps & dim indirect light, saving shriveling primordia via indirect fine-mist spraying onto chamber walls and earthen floor, shielding tropical midday overheat (`> 40 °C`) and rain chill via an overhanging `65%` bamboo-paranet shade roof with wide rain eaves and perimeter drainage trench, blocking *sciarid* mushroom flies with hanging yellow sticky traps (`perangkap lem kuning`) while twist-picking closed egg-stage buttons (`stadia kancing`) via the front aisle, and weighing a conservative single-cycle cumulative harvest (`10 kg × Rp18.000/kg ≈ Rp180.000`, `estimasi harga pengepul / Des 2026`, with explicit spoken gross-estimate caveat before spawn, straw, fuel costs and regional variation).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Evaluated a 10-topic zero-overlap bare-`--affiliate` shortlist (each paired with 1 unexpectedly useful hero gadget, its visual "aha!" payoff, and concrete Shopee Indonesia search keywords). Selected **Candidate #1 — Kumbung Mini Jamur Merang di Halaman + Hygrometer & Thermometer Digital LCD Panel Mini** (*Feed and harvest* pillar rotation).
- **Insights alignment & pillar rotation:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` achieves `3.15×` median multiple, `44.94%` median retention, and `77.2%` 3 s hold; iconic household structures with sharp mechanical/microclimate cutaways such as `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, and `menara-cabai-poros-kompos` `48.9×` IG dominate engagement). Rotates cleanly into ***Feed and harvest*** after recent runs in *Backyard ponds* (`kolam-ikan-mas-venturi`), *Hatchery and stock* (`bak-pemijahan-gurame-halaman`), and *Related backyard builds* (`kebun-timun-dutch-bucket-halaman`). Distinct completely in species, substrate, construction, climate (`32–35 °C` insulated steam-pasteurized straw sauna), harvest speed (`~14 days` to first flush), and visual silhouette from historical `kumbung-jamur-tiram-di-halaman` (cool open-air baglog rack).
- **Overlap check:** Ran `topic_inventory.py --board budidaya-di-halaman --check "merang"` across all 65 Turso DB rows, 2 unrelated local untracked fiction folders, `origin/main`, and `gh pr list --state open` (`0` open PRs). Confirmed **`0` matches** for *jamur merang* (*Volvariella volvacea*), rice-straw composting/steam pasteurization, or panel-mounted digital thermo-hygrometers. Claimed `kumbung-jamur-merang-halaman` atomically in Turso (`owner: auto-budidaya-di-halaman-run-29-20261211T1800`).
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [studies-v7.js](../../boards/budidaya-di-halaman/assets/studies-v7.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides), validated via `episode_qa.py --contract productions/kumbung-jamur-merang-halaman`.
- **Audience & POV:** Indonesian-speaking general viewers interested in practical backyard cultivation, addressed warmly as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Inside the video, narration remains 100% editorial (zero store/brand names, zero logos, zero spoken affiliate CTAs, zero product purchase prices mixed into the harvest scene).
- **Format & duration target:** Vertical 9:16 (`1080 × 1920`), Visual v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, articulated 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped 1:1 to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Standalone **Thumbnail D — X-Ray Secret Spotlight** (`exports/thumbnail.png`) delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight verified (`status: ok`, `tts_provider: fish_audio`, `tts_transport: fish_audio_api`), aligned via `align_narration.py` on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/steam beds.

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
affiliate_fallback_instruction: "jika affiliate blocker, lanjut tanpa affiliate program" (not triggered — live tracked Shopee link verified cleanly)
```

## Destination accounts snapshot

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):

- `instagram`: `@bikindihalaman.id`
- `youtube`: `@bikindihalaman_id`
- `facebook`: `Bangun Di Halaman`

## Affiliate snapshot (Shopee — opt-in, 1 verified hero item)

```yaml
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
portal_query_status: ok (Chrome CDP http://127.0.0.1:9222, logged_in: true; search + shorten succeeded; shop_id=2646277, item_id=2838557067, Alive Go Gadget & Home Store, star_plus, rating 4.82, sales 843, Xtra Commission 13.5%; product photo inspected directly via read_file)
affiliate_products:
  - id: hygrometer-thermometer-digital-lcd-mini
    name: Hygrometer & Thermometer Digital LCD Panel Mini (Sensor Suhu & Kelembaban)
    shopee_url: https://s.shopee.co.id/30qFtqdOVv
    origin_url: https://shopee.co.id/product/2646277/2838557067
    sub_ids: [budidayaDiHalaman, kumbungJamurMerangHalaman]
    functional_specs: Compact panel-mount digital LCD thermometer and hygrometer with rear snap-in tabs, built-in side air-sensing vents, dual humidity (% RH) and Celsius temperature readout, powered by 2x LR44 button cells; mounts flush in an insulated kumbung wall so internal chamber air is read from outside without opening the door
    visual_notes: Matte-black rectangular beveled snap-in panel bezel with recessed pale sage-green monochrome LCD showing large bold 2-digit humidity percent on the left ("88%") and smaller Celsius temperature readout top-right ("34.2°C"), rear black snap tabs and air-sensing slots facing inside the warm chamber (no brand text or logo drawn on screen)
    role: hero
```

## Topic discovery shortlist (10 zero-overlap bare-`--affiliate` candidates)

Evaluated internally under `--topic=auto --affiliate --automation` after inspecting `insights.py brief --board budidaya-di-halaman`, all 65 Turso rows, local folders, `origin/main`, and open PRs (`0`). Each candidate pairs 1 unexpectedly useful hero gadget, its visual cutaway payoff, and concrete Shopee Indonesia search keywords:

1. **Kumbung Mini Jamur Merang (*Volvariella volvacea*) Rak Jerami Hangat di Halaman (`kumbung-jamur-merang-halaman`) — [RECOMMENDED & SELECTED]** (*Feed and harvest*) — Build an insulated `2 × 1,5 m` 3-tier backyard rice-straw mushroom chamber solving raw-straw *Coprinus* weed mold (composting with agricultural lime & rice bran), spore contamination (`60–70 °C` drum steam pasteurization), door-opening heat/humidity drops, Day-7 CO₂ pinning stalls, fragile pinhead desiccation (indirect wall misting), midday `> 40 °C` overheat / rain chill, and *sciarid* fly attacks through to a conservative `10 kg` single-cycle harvest (`~14 days` to first flush).
   - *Hero product:* **Hygrometer & Thermometer Digital LCD Panel Mini** (`https://s.shopee.co.id/30qFtqdOVv`) — *Aha payoff:* Snapped flush into the insulated wall cutout (rear sensor vents inside, LCD facing outside), letting the keeper monitor exact `34.2 °C / 88%` chamber microclimate at a glance without ever opening the door and dumping the warmth. *Shopee keywords:* `termometer higrometer digital mini lcd kumbung jamur`.
2. **Tabulampot Jeruk Lemon California & Pembibitan Bola Cangkok di Halaman** (*Related backyard builds*) — Build a sunlit backyard citrus planter-bag mother tree solving root waterlogging, leaf-miner curl, fruit drop, and cloning rooted saplings directly on fruiting branches.
   - *Hero product:* **Bola Cangkok Akar Transparan 8 cm (*Air Layering Pod*)** — *Aha payoff:* Reusable clear clamshell sphere snaps around a girdled branch filled with damp cocopeat so bright white roots visibly multiply inside in X-ray view. *Shopee keywords:* `bola cangkok tanaman transparan alat cangkok bening`.
3. **Tong Komposter Putar Panas & Pupuk Cair Dapur di Halaman** (*Feed and harvest*) — Raised backyard horizontal rotating tumbler barrel turning kitchen scraps and dry yard leaves into odorless hot compost and drained bottled *POC* without heavy shoveling.
   - *Hero product:* **Termometer Kompos Batang Panjang 50 cm Stainless** — *Aha payoff:* Long steel probe plunges into the drum core and swings into the `55–65 °C` active hot-compost pathogen-kill zone. *Shopee keywords:* `termometer kompos batang panjang 50cm stainless`.
4. **Kandang Panggung Marmut (*Cavia porcellus*) Pakan Hijauan di Halaman** (*Related backyard builds*) — Elevated slatted yard pen for grazing guinea pigs solving wet urine bedding, spoiled water dishes, vitamin-C forage balance, heat stress, and rat intrusion.
   - *Hero product:* **Botol Minum Gantung Ujung Bola Baja Ganda (*Stainless Roller-Ball*)** — *Aha payoff:* Vacuum-sealed hanging bottle seals dry until licked, sending crisp air bubbles up with zero soaked bedding. *Shopee keywords:* `botol minum gantung marmut kelinci bola stainless`.
5. **Kolam Ikan Nilem (*Osteochilus vittatus*) Pakan Hijauan & Skimmer di Halaman** (*Backyard ponds*) — Herbivorous Javanese *nilem* pond cutting commercial pellet costs with periphyton stakes and *azolla* while clearing floating leaf film cleanly.
   - *Hero product:* **Surface Skimmer Apung Pipa PVC Permukaan Kolam** — *Aha payoff:* Floating slotted collar rides water levels and draws surface oil film and stray leaf scraps directly into the filter. *Shopee keywords:* `surface skimmer kolam ikan apung pipa pvc`.
6. **Bak Pemijahan & Pendederan Ikan Molly & Platy Anti-Kanibal di Halaman** (*Hatchery and stock*) — Backyard livebearer breeding tub stopping adult females from eating newborn fry while buffering tropical rainwater pH.
   - *Hero product:* **Breeding Box Akrilik Sekat V-Slot Pemisah Burayak** — *Aha payoff:* Newborn fry slip automatically through the V-shaped clear acrylic slot into a protected lower nursery chamber. *Shopee keywords:* `breeding box akrilik sekat pemisah burayak ikan`.
7. **Kebun Terong Ungu Polybag Hemat Air di Halaman** (*Related backyard builds*) — Sunlit yard polybag eggplant patch exposing hidden subsoil dryness beneath mulch, blossom drop, shoot borers, and storm lodging.
   - *Hero product:* **Soil Moisture, Light & pH Meter 3-in-1 Analog Tanpa Baterai** — *Aha payoff:* Twin battery-free probes plunge into the polybag and immediately swing the dial into the dry red zone beneath moist-looking mulch. *Shopee keywords:* `soil moisture ph meter 3 in 1 analog tanpa baterai`.
8. **Rumah Semai Bibit Cabai & Sayur Siap Tanam di Halaman** (*Hatchery and stock*) — Elevated backyard plug-tray seedling nursery solving damping-off rot, heavy rain splatter, leggy etiolation, and uneven germination for per-tray seedling sales.
   - *Hero product:* **Nampan Semai Tray 105 Lubang + Tutup Dome Ventilasi Putar** — *Aha payoff:* Clear humidity dome with twist-open top vents holds germination warmth without flattening tiny cotyledons. *Shopee keywords:* `tray semai tutup dome ventilasi pembibitan sayur`.
9. **Kebun Bawang Daun Polibag Irigasi Kerucut Terakota di Halaman** (*Related backyard builds*) — Stepped yard bunching-onion (*Allium fistulosum*) rack solving daily watering fatigue, soggy root rot, and repeat clump-splitting harvests.
   - *Hero product:* **Kerucut Irigasi Tetes Terakota Botol Otomatis** — *Aha payoff:* Porous terracotta spike wedged onto a recycled bottle slowly seeps moisture to the roots only as surrounding soil dries—zero electricity. *Shopee keywords:* `kerucut irigasi tetes terakota penyiram tanaman otomatis`.
10. **Kolam Ikan Wader Pari (*Rasbora*) Arus Melingkar di Halaman** (*Backyard ponds*) — Compact backyard river-flow tarp pond for crispy fried *wader pari*, solving stagnant-water stress, micro-feed cost, rain overflow, and small-mesh harvest sorting.
    - *Hero product:* **Mini Wave Maker Pompa Pembuat Arus Kolam** — *Aha payoff:* Compact suction-mounted propeller drives a continuous looping river current along the pond wall. *Shopee keywords:* `wave maker mini pembuat arus kolam aquarium`.

- **Recommendation rationale:** Candidate #1 (**Kumbung Mini Jamur Merang di Halaman**) rotates cleanly into the freshest pillar (*Feed and harvest*), carries zero overlap across all 65 existing productions and open PRs, spotlights an iconic fast-cycle (`~14 days`) Indonesian food crop with vivid visual storytelling (golden fermented straw tiers, billowing 200 L drum steam pasteurization, glowing `34.2 °C / 88%` wall-mounted digital LCD cutaway, fine-mist wall spray, and plump cream egg-shaped buttons), and pairs with a verified live Star+ Shopee Affiliate product (`https://s.shopee.co.id/30qFtqdOVv`, `4.82` rating, `843` sales, `13.5%` Xtra Commission).

## Research status

- Complete and verified in [SOURCES.md](SOURCES.md) (`C1–C9` mapped to IPB University *Jurnal Sumberdaya HAYATI* Dec 2024, Trubus / Dr. Iwan Saskiawan BRIN, BBPP Lembang Kementan, UIJ Jember *KUBIS* 2024, Polije *NaCosVi* 2022, UNPAD/UNIGAL *Mimbar Agribisnis* Jul 2024, Neliti, and Tabloid Sinar Tani; Shopee product specs/photo verified separately via CDP portal).

## Hook options & delegated selection (`hook_selection: auto`)

Drafted 5 Editorial v12 4-slot candidates internally (`premature-build-turn`, rotating opening verb/connector away from recent runs `rakit`/`begitu`, `dirikan`/`begitu`, `tuang`/`kemudian`, and `susun`/`habis itu`), scored via `script_lint.py`, and surfaced the top 3 distinct options:

1. **Option 1 — 2 m Bamboo Rack + Day-4 Wild Weed Mushroom Takeover (`bungkus` / `lalu`) [Recommended & Selected under active `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer)
   - **`fails_when` check:** Passes — Frame 0 opens on bare sunlit yard corner with stacked bamboo poles, folded plastic tarp, golden rice straw bundle, and spawn pack (`0.25 s` framing action); Sentence 1 = `19` words (`7.92 s <= 10.0 s`); `"Tapi"` arrives at word `20` (`7.92 s <= 12.0 s`); raw-straw ammonia cause waits for Round 1 (`s02`).
   - **Working title + cover hypothesis:** Working title: `SENSOR SUHU MINI INI UBAH JERAMI JADI 10 KG JAMUR MERANG!` · Opening cover (`4` words, zero echo with spoken hook): `RAK JERAMI` / `PANEN 14 HARI!` · Thumbnail D (`5` words): `KUMBUNG JAMUR MERANG` (`#FFF9E8`) / `ANTI BUSUK!` (`#FFD44D`) + `SENSOR INI!` spotlight on the wall-mounted black digital LCD thermo-hygrometer (`88% / 34.2°C`).
   - **Spoken opening (`28` words; S1 = `19` words):**
     `“Kalo kamu bungkus rak bambu dua meter, lalu kamu tumpuk jerami dan bibit, kamu sudah punya kumbung jamur merang. Tapi empat hari jalan, bibitnya mati ditelan jamur liar.”`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with bamboo poles, folded plastic-tarp roll, raw rice straw, and spawn bag; at `t = 0.25 s` the 2-bone IK keeper assembles and wraps the 3-tier `2 m` bamboo frame, stacks raw straw and sows spawn, then Day 4 opens to tall grey *Coprinus* weed mushrooms overtaking the foul sour straw.
2. **Option 2 — Plastic-Wrapped Rack + Sour Ink-Cap Turn (`tutup` / `terus`):**
   - *Spoken opening (`28` words):* `“Kalo kamu tutup rak bambu berplastik, terus kamu tebar bibit di jerami, kamu sudah punya kumbung jamur merang. Tapi empat hari jalan, malah tumbuh jamur tinta liar bau asam.”`
   - *Assessment:* Strong stakes (`86`), but omits the concrete `dua meter` footprint in Slot 1 and feels slightly denser at the closing clause than Option 1.
3. **Option 3 — Tarp Rack + Cold Rotten Straw (`ikat` / `setelah itu`):**
   - *Spoken opening (`28` words):* `“Kalo kamu ikat rak bambu dua meter, setelah itu kamu isi jerami dan bibit, kamu sudah punya kumbung jamur merang. Tapi seminggu jalan, jeraminya malah dingin dan gagal tumbuh.”`
   - *Assessment:* Slower Day-7 trigger (`seminggu jalan`) and skips the immediately recognizable visual shock of wild grey mushrooms bursting out of raw uncomposted straw.

- **Selection rationale (`hook_selection: auto`, delegated under active `--automation`):** Selected **Option 1** (`Formula: premature-build-turn`) because it introduces the concrete `dua meter` scale on beat 1, uses fresh verb/connector (`bungkus` / `lalu`), scores **`75 / STRONG`** under `episode_qa.py --stage script` (`ADDRESS 100`, `BREVITY 100`, `STAKES 72`, `CURIOSITY 66`, `warnings: []`), and hands off seamlessly into raw-straw composting (`s02`), `60 °C` drum steam pasteurization (`s03`), and the hero wall-mounted digital LCD thermo-hygrometer cutaway (`s04`).

## Script check (`SCRIPT.md` v1 — agent-verified under active `--automation`)

- **Gate verdict ([verification/quality-gate-script.json](verification/quality-gate-script.json)):** **`passed`** (`disclose: []`, `warnings: []`, `verdict: 75 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 72`, `CURIOSITY: 66`, `SPECIFICITY: 66`, `weakest: SPECIFICITY`, `Formula: premature-build-turn`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `narrated_scene_count: 11`, `rehook_count: 3` (`s4`, `s5`, `s8`), `head_fake_scenes: ["s8"]`, `max_flat_interior_run: 2`, `novelty_signals: {contrast: true, concrete_proof: true}`.
- **Spoken word count & budget:** **248 words** counted by `episode_qa.py --stage script` across 11 narrated scenes. `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone; calibrated to Fish Audio Liam's observed `~2.35–2.40 wps` board pace, `248` words predicts `~103.3–105.5 s` raw speech + `~3.2 s` pauses = **`~106.5–108.7 s` at 1×** (`~85.2–87.0 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`). Reconcile exact measured timings after synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **19 words** (`7.92 s <= 10.0 s`); `"Tapi"` arrives at word `20` (`7.92 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Cold-read & POV continuity check:** Read all spoken lines standalone with no headings or visual cues. Repaired two draft slips before finalizing `SCRIPT.md`: eliminated a second `"tapi"` in `s05` (replaced with `"namun"`) and corrected `"bermekaran"` in `s09` to `"padat seragam"` because straw mushrooms are harvested as closed egg-buttons (`stadia kancing`) before caps open. Single `"kamu"` backyard keeper POV resolves cleanly across all 11 scenes; all numbers spelled out in spoken Indonesian for Fish Audio TTS; zero brand/store names, zero spoken affiliate CTAs, zero banned phrases or profit/payback/guaranteed-sale claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Bare sunlit yard corner with bamboo poles, folded plastic tarp, straw bundle, and spawn pack at Frame 0 (`0.25 s` assembly action) under 4-word cover `RAK JERAMI` / `PANEN 14 HARI!`.
  - `[pass]` `pictures-alone`: Every scene `s01–s11` specifies distinct visible physical constructions and biological/microclimate transitions.
  - `[pass]` `event-density`: 11 scenes / 17 mapped events carrying visible changes beyond captions.
  - `[pass]` `motion-variety`: Shot scales alternate cleanly across boundaries (`wide -> close cutaway -> medium-wide -> macro cutaway -> close cutaway -> macro cutaway -> wide -> close cutaway -> wide -> medium -> wide`, max same-shot run `1 <= 2`).
  - `[pass]` `subject-scale` & `vessel-scale`: 2 m insulated kumbung, compost cutaway, 200 L steam boiler drum, hero LCD wall macro cutaway, vent flaps, wall-misting macro, paranet canopy, sticky trap cutaway, and hanging harvest scale fill `>= 40%` (`65–85%` in macro cutaways) clear above `y = 1380`.
  - `[pass]` `ear-test`: Standalone cold read passes cleanly; every noun, pronoun, and action resolves from speech alone.
  - `[pass]` `build-first`: Exact Editorial v12 4-slot hook (`bungkus` / `lalu` / `kumbung jamur merang` / `Tapi empat hari jalan, bibitnya mati ditelan jamur liar.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, `20–23` words / `~8.6–9.8 s` each), 4 high-stakes practitioner bottlenecks (raw-straw ammonia/Coprinus composting, `60 °C` drum steam pasteurization, Day-7 CO₂ pinning trigger, and midday `> 40 °C` overheat + sciarid fly damage), specific named materials/dimensions/harvest access (`rak bambu dua meter`, `kapur pertanian dan bekatul`, `uap panas enam puluh derajat dari drum uap`, `termometer higrometer digital`, `jendela ventilasi berkasa`, `semprotan kabut halus ke dinding dan lantai`, `atap bambu paranet lebar dengan parit hujan`, `perangkap lem kuning`, `lewat lorong depan`), varied transitions (`Jerami mentah`, `Spora jamur hijau`, `Masalahnya`, `Hari ketujuh`, `Begitu udara masuk`, `Pas tengah hari terik`, `Ternyata`), `"Tapi"` strictly once in hook.
  - `[pass]` `same-system`: Same sunlit yard corner accumulates every visible upgrade on the `2 × 1,5 m` kumbung through `s11`.
  - `[pass]` `final-job`: `s09` demonstrates the complete kumbung coping steadily across sun and passing rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative single-cycle `10 kg` button-stage harvest (`10 kg × Rp18.000 ≈ Rp180.000`, `estimasi harga pengepul / Des 2026`, conservative lower-end collector baseline) with explicit spoken gross-estimate caveat (`belum potong bibit dan beda tiap daerah`) and zero profit/payback/guaranteed-sale claims.
  - `[pass]` `event-map`: 17 mapped events; every finished component visibly enters on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Zero channel intro; `s11` congratulates the built kumbung mini jamur merang and asks the next-build question ending with consecutive yellow `bikin di halaman` + `@bikindihalaman.id` fade-in; standalone Visual v7 Thumbnail D `exports/thumbnail.png` with zero in-video end card.

## Storyboard & Visual v7 Authoring

- **HyperFrames workspace:** Initialized `hyperframes@0.10.35` (`--skip-skills`) in `video/` with board Visual v7 kits (`mark-making.js`, `motion-kit.js`, `world-v6.js`), typography (`Bricolage Grotesque` Bold + `DM Sans` + OFL licenses), and 16 organic CC0/bundled SFX files.
- **Visual world (`video/assets/merang-world.js`):** Deterministic 5-plane Visual v7 2.5D diorama (`s01..s11`) + standalone Thumbnail D (`exports/thumbnail.png`, `1080×1920`, `KUMBUNG JAMUR MERANG / ANTI BUSUK!`, zero in-video end card). Hero product (`s04`) accurately models the photographed matte-black flush wall-mount digital LCD thermo-hygrometer (rear snap clips & side air-sensing vents inside chamber, pale sage-green LCD displaying `%` left and `°C` top-right outside).
- **Storyboard gates:**
  - `storyboard_lint.py --production productions/kumbung-jamur-merang-halaman --strict`: **PASSED** (`11` frames, `max_push_streak: 1`, `text_dominated_share: 0.0`, `0` errors, `0` warnings).
  - `episode_qa.py --stage storyboard`: **PASSED** (`disclose: []`, `36/36` storyboard images rendered, `0` broken).
  - `dom_lint.py`: **PASSED** (`11/11` scenes, `0` G5 fails/warnings, `0` read-time fails).

## Audio & Sound Design

- **Provider & Voice:** Fish Audio (`s3-pro-free`) — Board voice **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, resolved from `boards/budidaya-di-halaman/AUDIO.json`).
- **Take & Native Listening:** Single-take MP3 `video/.media/audio/voice/narration-09f2732a262444ad0254.mp3` (`103.654 s`, `128 kbps`, `248` words). Audited natively end-to-end via `read_file` (`listening: agent`): warm natural Indonesian delivery, zero leaked delivery tags, crystal-clear pronunciation of every term and figure (`2 meter`, `beramonia`, `kapur pertanian`, `bekatul`, `60 derajat`, `termometer higrometer digital`, `ventilasi berkasa`, `paranet`, `34 derajat`, `perangkap lem kuning`, `hari ke-14`, `10 kilo`, `18.000`, `180.000`, `bikin di halaman`).
- **Forced Alignment:** Colab GPU `align_narration.py` (`faster-whisper:large-v3-turbo` + `indonesian-nlp/wav2vec2-large-xlsr-indonesian` CTC forced alignment on all `248` words). ASR similarity `0.9791` (`tags_spoken: 0`, `clipped_edges: 0`); 3 flagged diffs were pure Indonesian number-tokenization artifacts (`keempat belas -> ke -14`, `delapan belas ribu -> 18 ribu`, `seratus delapan puluh ribu -> 180 ribu`), documented as audited override in `timings.json`.
- **Acoustic Boundary Placement & Loudness:** Placed all 10 inter-scene boundaries onto verified quiet regions via `audio_boundaries.py` (`pre_roll: 0.24 s`, editorial pauses `0.22–0.32 s`, breathing tail `0.90 s`) → single-pass 24-bit PCM normalization (`assets/audio/narration-placed.wav`, `-16 LUFS / -2 dBTP`). Total 1× runtime **`107.30 s`** (`85.84 s` delivered at `1.25×`). Preflight `audio_boundaries.verify()` **PASSED** (`10/10` boundaries, `max_cut_rms_dbfs: -200.0 dBFS`, `min_quiet_margin_ms: 200.0 ms`).
- **Organic Sound Design (`video/sound_design.json`):** `bgm: none`; `33` non-overlapping frame-locked organic CC0/bundled backyard foley cues clear of every scene boundary (`>= 150 ms` margin). `sound_design.py --apply` & `--check` **PASSED** (`33/33` cues).

## Verification & Independent Review

- **Proof v1 → v2 remediation:** Independent `research` subagent #1 returned `NEEDS_FIX` (6 P0 visual/continuity items, 7 P1 items, concrete `wow_upgrade` proposal). All 6 P0 items, all 7 P1 items, and the concrete `wow_upgrade` (`s04` 1.88× 3-layer X-ray wall sandwich + flexing rear snap clips + convective streamlines + LCD glass glint + fibrous white mycelium, plus directional `s03` steam plumes, roof-occluded `s09` rain + eave runoff, forward-right `s06` mist + pneumatic SFX, grounded `s07` trench digging + Plane-3 roof heat waves, persistent 200 L drum + full kumbung + open-sky tag arm in `s10`, foreground Plane-3 fireflies in `s11`, orphan-free sentence-balanced captions, clean Thumbnail D clearance, and trimmed SFX peak gains lifting `min_vocal_band_snr_db` to `+3.66 dB`) were implemented and re-rendered.
- **Proof v2 independent jury (`research` subagent #2, fresh context):** **`PASS`** (`0` open P0 findings, `19/19 [pass]` judged rules, all 7 rubric dimensions `7.8–8.6/10` >= `7.5/10` floor, avg `8.26/10`; `weakest_shot`: `s10` compact right-edge harvest scale framing traded off to preserve full steam drum + kumbung continuity).
- **Verification gate (`video/verification/quality-gate-verification.json`):** `episode_qa.py --stage verification --dom-lint` **PASSED** (`status: passed`, `disclose: []`, `composition_sha256: caded6d79459d596cbebf135180b76bca82c9447ed0769866b38d73f063a8815`, `dom-lint`: `0` fails/warnings/readcheck fails, `hyperframes check`: `ok: true`). Full gate record archived in `video/REVIEW.md`.

## Delivery Master, 1.25× Export & Content Package

- **1× Delivery Master (`24 fps`, `high`):** Rendered on Colab (`ce-cpu`), immediately followed by verified session teardown (`colab_runner.py down` → `Active assignments: 0`, `Usage rate: 0.00/hr`, remaining balance `682.52` CCU). Master audio verified via `audio_boundaries.py --export` (`10/10` passed) and `sound_design.py --export` (`32/32` cues passed within `<= 0.40 ms`, `median_vocal_band_snr_db: 36.34 dB`, `min_vocal_band_snr_db: 3.66 dB`, `0.0 s` severe masking).
- **1.25× Retimed Delivery (`exports/kumbung-jamur-merang-halaman-1.25x.mp4`):** Exact 1:1 `24 → 30 fps` video restamp + pitch-kept `atempo=1.25` + two-pass EBU R128 loudnorm (`33,714,677 B` / `32.15 MB`, `1080×1920`, `30 fps`, `85.850 s`, H.264 High `yuv420p` `bt709`, AAC `192k` `48 kHz` stereo, `-14.02 LUFS`, `-2.44 dBTP`, `LRA 2.8 LU`, SHA-256 `60553bc978dc6f700afe17199384f56a69793d50edaa7b0cdc335c98a0805d83`). Audited visually (`export-sheet.png`) and via native listening (`export-1.25x-mix.mp3`).
- **Captions (`exports/kumbung-jamur-merang-halaman-1.25x.srt`):** `43` scaled `1.25×` UTF-8 cues (`3,096 B`, `00:00:00,212`–`00:01:25,070`, SHA-256 `f1324956dda97c67eaf5cc641ee6f550c9fe5cf12cb8774ea4b9ba0b7c6c127c`).
- **Standalone Thumbnail D (`exports/thumbnail.png`):** `1080×1920` PNG (`930,636 B`, SHA-256 `4b2610e5a0c51f1e96bf87e1ca2e7b8e4c27ec9d38e399dbeefaad85c297b5e9`), zero in-video thumbnail end card.
- **Export gate (`video/verification/quality-gate-export.json`):** `episode_qa.py --stage export` **PASSED** (`status: passed`, `disclose: []`).
- **Content Package (`CONTENT_PACKAGE.md`):** Editorial v12 shared cross-platform package (`instagram`, `youtube_shorts`, `facebook`), Recommended Title `SENSOR DINDING INI BIKIN RAK JERAMI 2 METER PANEN 10 KG!`, verified Shopee shortlink `https://s.shopee.co.id/30qFtqdOVv` with plain affiliate disclosure and no rupiah prices.
  - `episode_qa.py --stage package`: **PASSED** (`status: passed`, `disclose: []`).
  - `affiliate.py check-package`: **PASSED** (`status: ok`, `errors: []`, `warnings: []`, `caption_chars: 986`, `hashtag_count: 5`).

## Google Drive Deliverables (`drive_upload`)

- **Folder URL:** https://drive.google.com/drive/folders/1VctNtpY_3luIyKxCLkgdDpUcjrNcMvz7
- **Folder ID:** `1VctNtpY_3luIyKxCLkgdDpUcjrNcMvz7`
- **Remote path:** `budidaya-di-halaman/kumbung-jamur-merang-halaman`
- **Synced at:** `2026-12-11T19:22:48Z` (`4` uploaded, `0` skipped, MD5-verified)
  - `kumbung-jamur-merang-halaman-1.25x.mp4` (`33,714,677 B`, MD5 `eea93fa06c9c7360efb18e8cdd315907`)
  - `kumbung-jamur-merang-halaman-1.25x.srt` (`3,096 B`, MD5 `12cca61f50aa850b6f55a9b595f2fe80`)
  - `thumbnail.png` (`930,636 B`, MD5 `e434d5f1ab28e0457bd0df7e1f00de74`)
  - `CONTENT_PACKAGE.md` (`5,431 B`, MD5 `3b45e99f33c5af90d0566fdce1b45a21`)

## Next action

- Manual social upload to Instagram Reels (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Page Reels (`Bangun Di Halaman`) from the synced Google Drive folder (`exports/kumbung-jamur-merang-halaman-1.25x.mp4`, `exports/thumbnail.png`, `exports/kumbung-jamur-merang-halaman-1.25x.srt`, and `CONTENT_PACKAGE.md`). Heavy local production artifacts cleaned up post-PR per user instruction while keeping all 9 Git-archive files intact.
