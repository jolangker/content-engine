# Bikin Kolam Ikan Bawal Air Tawar Anti Mati Lampu di Halaman

## Brief

- **Slug:** `kolam-ikan-bawal-halaman`
- **Topic & angle:** Backyard 2-meter circular wiremesh tarpaulin pond for freshwater bawal / pacu (*kolam ikan bawal air tawar*, *Colossoma macropomum*, Pillar: *Backyard ponds*): building a bare-yard wiremesh-and-tarp circular pond (`diameter 2 m × tinggi 1 m`), stopping bawal's sharp teeth from puncturing loose thin tarp folds via taut thick `A20` tarpaulin over padded `karpet talang`, surviving Indonesian nighttime power outages (`mati lampu`) via an automatic battery-backup AC/DC pond aerator with dual bottom air stones, cooling midday tropical glare with a `50%` bamboo-paranet roof, slashing commercial pellet expenses via a floating PVC forage ring loaded with *azolla*, chopped *kangkung*, and sun-wilted taro leaves (*daun talas layu*), handling tropical downpours with a `70 cm` fine-screened PVC overflow standpipe, flushing bottom sediment onto an adjacent vegetable bed through a central bottom drain valve (`central drain`), securing against cats and jumps with a hinged bamboo-framed waring lid (preserving easy harvest access), and weighing a conservative first 5-month harvest (`20 kg × Rp20.000/kg ≈ Rp400.000` gross collector estimate, `estimasi pengepul · 2026`, with explicit spoken caveat before feed/operating costs and regional price differences).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Evaluated a 10-topic zero-overlap bare-`--affiliate` shortlist (each paired with 1 unexpectedly useful hero gadget, its visual "aha!" payoff, and concrete Shopee Indonesia search keywords). Selected **Candidate #1 — Kolam Ikan Bawal Air Tawar di Halaman + Pompa Aerator AC/DC Cadangan Baterai** (*Backyard ponds* pillar rotation).
- **Insights alignment & pillar rotation:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` achieves `3.15×` median multiple and `77.2%` 3 s hold; practical everyday backyard builds with clear mechanical solutions dominate reach). Rotates cleanly into *Backyard ponds* after recent runs in *Related backyard builds* (`kebun-seledri-pengabut-halaman`, `kandang-ayam-petelur-mini`) and *Hatchery and stock* (`kandang-koloni-lovebird-halaman`), while fulfilling Editorial v12's mandatory high-stakes practitioner bottlenecks (liner-chewing teeth, PLN power outage, commercial pellet cost squeeze) and realistic gross-estimate caveat.
- **Overlap check:** Ran `topic_inventory.py --board budidaya-di-halaman --check "bawal"` across all 60 Turso DB rows, local folders, `origin/main`, and open PRs (`0` open PRs via `gh pr list`). Confirmed **`0` matches** for *ikan bawal*, *Colossoma macropomum*, sharp-tooth tarp-fold chewing, or battery-backup AC/DC pond aerators. Claimed `kolam-ikan-bawal-halaman` atomically in Turso (`owner: auto-budidaya-di-halaman-run-24-20261209T2000`).
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [studies-v7.js](../../boards/budidaya-di-halaman/assets/studies-v7.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides), verified via `episode_qa.py --contract productions/kolam-ikan-bawal-halaman`.
- **Audience & POV:** Indonesian-speaking general viewers interested in practical backyard cultivation, addressed warmly as `"kamu"` (the sole builder/keeper at one consistent sunlit yard corner). Strictly editorial inside the video and package (no brand/store names, no affiliate links after blocker fallback).
- **Format & duration target:** Vertical 9:16 (`1080 × 1920`), Visual v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway pond housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Standalone **Thumbnail D — X-Ray Secret Spotlight** (`exports/thumbnail.png`) delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight verified (`status: ok`, `tts_transport: fish_audio_api`), aligned via `align_narration.py` on Colab GPU (`--auto-align` / `colab_runner.py align`). Subtle natural delivery tags only.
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
portal_blocker: affiliate.py search via CDP (http://127.0.0.1:9222) succeeded (locating pond AC/DC aerator shop_id=1219131301, item_id=27401372518), but affiliate.py shorten on https://affiliate.shopee.co.id/offer/custom_link failed twice (exit 1, Timeout 25000ms) because an active Shopee <div role="dialog" class="ant-modal-wrap ant-modal-centered"> modal intercepts pointer events on the Custom Link textarea. Per workspace rules (never bypass portal dialogs) and the user's explicit fallback instruction, continuing as a 100% purely editorial episode with zero affiliate links, zero Shopee disclosures, and full package-only retrofit compatibility once the portal modal is cleared manually.
```

## Topic discovery shortlist (10 zero-overlap bare-`--affiliate` candidates)

1. **Kolam Ikan Bawal Air Tawar di Halaman (`kolam-ikan-bawal-halaman`) — [RECOMMENDED & SELECTED]** (*Backyard ponds*) — Build a 2 m circular wiremesh tarp pond for *Colossoma macropomum*, solving sharp-tooth tarp-fold chewing, nighttime PLN power outages, commercial pellet costs (via floating green-forage ring), rain overflow, and sludge buildup through to a 20 kg harvest.
   - *Hero product:* Pompa Aerator AC/DC Otomatis Cadangan Baterai Kolam (`28W/38W` multi-branch) — *Aha payoff:* House lights cut out at night yet the AC/DC pump seamlessly flips to internal battery and keeps dual oxygen plumes churning. *Shopee keywords:* `aerator ac dc kolam mati lampu cadangan baterai`.
2. **Boks Komposter Panas & Pupuk Cair Dapur di Halaman** (*Feed and harvest*) — Twin-chamber backyard thermal composter turning kitchen scraps and dry yard leaves into pathogen-free compost and bottled liquid fertilizer (*POC*) without foul odor or fly outbreaks.
   - *Hero product:* Termometer Kompos Batang Panjang 50 cm Stainless — *Aha payoff:* Long steel probe plunges into the core and the dial needle climbs into the active `55–65 °C` hot-compost kill zone. *Shopee keywords:* `termometer kompos batang panjang 50cm stainless`.
3. **Kolam Ikan Wader Pari (*Rasbora*) Arus Mengalir di Halaman** (*Backyard ponds*) — Compact backyard tarp pond tailored for crispy river fish (*wader goreng*) that refuse to thrive in stagnant water, combining artificial looping current, shade, and natural live-feed grazing.
   - *Hero product:* Mini Wave Maker / Pompa Pembuat Arus Kolam — *Aha payoff:* Compact directional propeller creates a steady looping river flow around the pond wall. *Shopee keywords:* `wave maker mini pompa pembuat arus aquarium kolam`.
4. **Tabulampot Jeruk Lemon California & Perbanyakan Cangkok di Halaman** (*Related backyard builds*) — Sunlit planter-bag citrus build solving root rot, leaf-miner curl, blossom drop, and producing both fresh lemons and rooted air-layered saplings.
   - *Hero product:* Bola Cangkok Akar Transparan (*Air Layering Pod*) — *Aha payoff:* Clamshell transparent globe locks wet cocopeat around a girdled branch so white roots visibly multiply inside. *Shopee keywords:* `bola cangkok tanaman transparan air layering pod`.
5. **Kolam Ikan Nilem (Melem) Air Jernih di Halaman** (*Backyard ponds*) — Herbivorous Javanese *nilem* pond feeding heavily on pond periphyton, azolla, and kitchen greens, tackling dissolved oxygen drops and floating surface scum.
   - *Hero product:* Nozel Injektor Venturi Oksigen Pipa PVC — *Aha payoff:* Return pump water shooting through a narrowed PVC throat sucks atmospheric air in without an extra electric air pump. *Shopee keywords:* `venturi oksigen kolam ikan pipa pvc injektor`.
6. **Kandang Marmut (*Cavia porcellus*) Panggung Bersih di Halaman** (*Hatchery and stock*) — Elevated slatted yard pen for grazing guinea pigs solving wet bedding, spoiled water bowls, vitamin-C forage shortages, and rat intrusion.
   - *Hero product:* Botol Minum Gantung Ujung Bola Baja Ganda (*Nipple Roller Ball*) — *Aha payoff:* Stainless ball valve seals dry until licked, keeping litter dry and water clean. *Shopee keywords:* `botol minum gantung marmut kelinci bola stainless`.
7. **Bak Pendederan Ikan Molly & Platy Anti-Kanibal di Halaman** (*Hatchery and stock*) — Backyard ornamental livebearer breeding tub preventing adult females from eating newborn fry while keeping rainwater pH stable.
   - *Hero product:* Breeding Box Akrilik Sekat V-Slot Pemisah Burayak — *Aha payoff:* Newborn fry automatically slip down through the V-shaped acrylic slot into a safe lower nursery away from adult jaws. *Shopee keywords:* `breeding box akrilik sekat pemisah burayak ikan`.
8. **Kebun Terong Ungu Polybag Hemat Air di Halaman** (*Related backyard builds*) — Backyard polybag eggplant patch resolving hidden root-zone dryness, blossom drop, stem borers, and heavy-rain lodging.
   - *Hero product:* Soil Moisture & pH Meter 3-in-1 Analog Tanpa Baterai — *Aha payoff:* Twin-probe meter swings instantly to reveal bone-dry subsoil beneath damp-looking mulch without batteries. *Shopee keywords:* `soil moisture ph meter 3 in 1 analog tanpa baterai`.
9. **Kumbung Mini Jamur Merang (*Volvariella volvacea*) Rak Jerami di Halaman** (*Feed and harvest*) — Compact insulated backyard straw-mushroom chamber solving temperature swings, dry compost beds, and fast 14-day button harvest.
   - *Hero product:* Termometer Higrometer Digital Probe Kabel — *Aha payoff:* Remote sensor probe inside the warm straw bed tracks the `32–36 °C` & `85% RH` fruiting window cleanly. *Shopee keywords:* `termometer higrometer digital probe kabel kandang kumbung`.
10. **Kolam Ikan Tawes Pakan Hijauan di Halaman** (*Backyard ponds*) — Low-cost backyard *Barbonymus gonionotus* pond cutting pellet cost sharply with leafy greens while tackling surface leaf debris and rain overflow.
    - *Hero product:* Surface Skimmer Apung Pipa PVC Permukaan Kolam — *Aha payoff:* Floating slotted collar rises and falls with water level, pulling surface oil and stray leaf scraps cleanly into the side filter. *Shopee keywords:* `surface skimmer kolam ikan apung pipa pvc`.

- **Recommendation rationale:** Candidate #1 (**Kolam Ikan Bawal Air Tawar di Halaman**) rotates cleanly into *Backyard ponds*, has `0` overlap across all 60 board productions, pairs an immediately recognizable high-demand Indonesian fish (*ikan bawal bakar/pemancingan*) with 3 dramatic practitioner bottlenecks (sharp teeth puncturing loose thin tarp, PLN nighttime blackout hypoxia solved by an AC/DC battery aerator, and high commercial pellet costs cut via a floating green-forage ring), and carries verified conservative lower-end collector pricing (`Rp20.000/kg`).

## Research status

- Completed and documented in [SOURCES.md](SOURCES.md) (`C1–C9` mapped to IPB Digitani, Perpustakaan KKP, Distankan Kab. Buleleng, P3BMS UMA, Trubus.id, DKP Kab. Bantul Apr & Jul 2026, and Databoks Katadata).

## Hook options & delegated selection (`hook_selection: auto`)

Drafted 5 Editorial v12 4-slot candidates internally (`premature-build-turn`, rotating opening verbs/connectors away from recent episodes `pasang`/`lalu` and `pancang`/`habis itu`), linted via `script_lint.py`, and surfaced the top 3 distinct options:

1. **Option 1 — Wiremesh Ring + Night Blackout Surface Gasping (`lingkarkan` / `kemudian`) [Recommended & Selected under active `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer)
   - **`fails_when` check:** Passes — Frame 0 shows bare yard corner with coiled galvanized wiremesh, folded blue tarp, and fingerling bucket (`0.25 s` wiremesh-unrolling motion); Sentence 1 = `18` words (`7.50 s <= 10.0 s`); `"Tapi"` lands at word `19` (`7.50 s <= 12.0 s`); exact AC/DC aerator cause waits for Round 1 (`s02`).
   - **Working title + cover hypothesis:** Working title: `LISTRIK PADAM BIKIN BAWAL MEGAP? PAKAI AERATOR AC DC INI!` · Opening cover (`4` words, zero word echo with spoken hook): `TERPAL BUNDAR` / `PANEN 20 KG!` · Thumbnail D: `KOLAM BAWAL` / `ANTI MATI LAMPU!` + `ALAT INI!` spotlight on the AC/DC battery-backup pond aerator.
   - **Spoken opening (`27` words; S1 = `18` words):**
     `“Kalo kamu lingkarkan wiremesh dua meter, kemudian kamu pasang terpal dan tebar bawal, kamu sudah punya kolam bawal. Tapi pas listrik padam, ikannya langsung megap-megap di atas.”`
   - **Frame 0 & `<1.0 s` motion:** Bare sunlit terracotta yard corner with coiled wiremesh, folded tarp, and bucket; at `t = 0.25 s` the 2-bone IK keeper encircles the 2 m wiremesh frame, lays liner, fills water, and stocks 100 red-bellied bawal; then night falls, house lights go dark, basic aerator stops, and fish gasp at the surface.
2. **Option 2 — Thin Tarp Leak from Bawal Teeth (`lingkarkan` / `kemudian`, sharp-tooth opening):**
   - *Spoken opening (`28` words):* `“Kalo kamu lingkarkan wiremesh dua meter, kemudian kamu pasang terpal tipis dan tebar bawal, kamu sudah punya kolam bawal. Tapi tiga hari jalan, airnya malah surut bocor.”`
   - *Assessment:* Strong mechanical surprise, retained directly as Round 2 (`s03`) mid-hook twist while Option 1 delivers immediate 0:03 click-to-hook alignment with the `ANTI MATI LAMPU!` thumbnail & title promise.
3. **Option 3 — Monthly Commercial Pellet Crunch (`dirikan` / `habis itu`, feed-cost opening):**
   - *Spoken opening (`28` words):* `“Kalo kamu dirikan rangka bulat dua meter, habis itu kamu tuang air dan seratus bawal, kamu sudah punya kolam bawal. Tapi masuk bulan kedua, biaya peletnya bikin boncos.”`
   - *Assessment:* High farmer pain point, works far better as Round 4's (`s05`) elapsed-time escalation than an immediate Day-1 opening turn.

- **Selection rationale (`hook_selection: auto`, delegated under active `--automation`):** Selected **Option 1** (`Formula: premature-build-turn`) because it locks click-to-hook continuity with the `ANTI MATI LAMPU!` thumbnail/title promise, keeps S1 crisp (`18` words / `7.5 s`), and launches straight into the showstopper AC/DC battery-backup pond aerator cutaway in Round 1 (`s02`), followed immediately by bawal's sharp-tooth tarp-chewing twist in Round 2 (`s03`).

## Script check (`SCRIPT.md` v1 — agent-verified under active `--automation`)

- **Gate verdict ([verification/quality-gate-script.json](verification/quality-gate-script.json)):** **`passed`** (`disclose: []`, `warnings: []`, `verdict: 75 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 72`, `CURIOSITY: 66`, `SPECIFICITY: 66`, `Formula: premature-build-turn`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `narrated_scene_count: 11`, `rehook_count: 2` (`s5`, `s7`), `head_fake_scenes: ["s5"]`, `max_flat_interior_run: 3`, `novelty_signals: {contrast: true, concrete_proof: true}`.
- **Spoken word count & budget:** **245 spoken words** (`27 + 23 + 23 + 21 + 22 + 22 + 22 + 22 + 17 + 25 + 21`). `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this clone; at Fish Audio Liam's observed `~2.35–2.40 wps` rate, `245` words predicts `~102.1–104.3 s` raw speech + `~3.0 s` clean pauses = **`~105–107 s` at 1×** (`~84–86 s` at `1.25×`, centered inside `[90.0, 112.5] s`). Will reconcile exact timestamps after synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s`); `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** in the entire script.
- **Cold-read & POV continuity check:** Read all 245 spoken words straight through standalone. Repaired 4 ear-test details before locking v1: added `"Tanpa listrik,"` context before `"aerator biasa mati"` in `s02`, clarified `"air surut karena lipatan terpal bolong digigit bawal"` in `s03`, specified `"setinggi tujuh puluh senti"` in `s06`, and smoothed `"bingkai bambu berengsel"` + `"gampang dibuka saat panen"` in `s08`. Single `"kamu"` backyard keeper POV holds cleanly across all 11 scenes; zero brand/store names, zero banned phrases or profit promises.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Bare sunlit yard corner + coiled wiremesh at Frame 0 (`0.25 s` assembly motion) under 4-word cover `TERPAL BUNDAR` / `PANEN 20 KG!`.
  - `[pass]` `pictures-alone`: Every scene `s01–s11` specifies concrete observable physical state changes.
  - `[pass]` `event-density`: 11 scenes / 17 mapped events beyond captions.
  - `[pass]` `motion-variety`: Shot scales alternate every scene (`wide -> macro cutaway -> close cutaway -> wide -> medium cutaway -> close cutaway -> macro cutaway -> medium-wide -> wide -> medium -> wide`, max consecutive same shot `1 <= 2`).
  - `[pass]` `subject-scale` & `vessel-scale`: Circular 2 m pond, AC/DC aerator macro cutaway, taut tarp wall, floating forage ring, overflow pipe, central drain, and hanging scale span `>= 40%` (`65–85%` macro) clear above `y=1380`.
  - `[pass]` `ear-test`: Standalone cold read passed after 4 ear-test repairs.
  - `[pass]` `build-first`: Exact Editorial v12 4-slot hook (`lingkarkan` / `kemudian` / `kolam bawal` / `Tapi pas listrik padam, ikannya langsung megap-megap di atas.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, `21–23` words / `~8.7–9.6 s` each), 3 high-stakes practitioner bottlenecks (night power outage, sharp-tooth tarp-fold puncture, commercial pellet cost squeeze with mandatory aquaculture feed-saving forage ring round `s05`), specific materials/dimensions/harvest access (`wiremesh dua meter`, `pompa aerator AC DC cadangan baterai`, `karpet talang dan terpal A dua puluh`, `paranet lima puluh persen`, `azolla, kangkung, dan daun talas layu`, `pipa overflow berkasa setinggi tujuh puluh senti`, `keran pembuangan tengah`, `tutup waring bingkai bambu berengsel` + `gampang dibuka saat panen`), varied transitions (`Tanpa listrik`, `Seminggu jalan`, `Pas tengah hari`, `Masuk bulan kedua`, `Begitu hujan deras turun`, `Masalahnya`, `Suatu pagi`), `"Tapi"` only in hook.
  - `[pass]` `same-system`: Same 2 m circular yard pond accumulates all 7 upgrades visibly through `s11`.
  - `[pass]` `final-job`: `s09` demonstrates the complete pond coping across sun, brief rain, and dusk power flicker before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative `20 kg` 5-month harvest (`20 kg × Rp20.000 ≈ Rp400.000`, `estimasi pengepul · 2026`) with explicit spoken gross-estimate caveat (`belum potong pakan dan beda tiap daerah`) and zero profit/payback promises.
  - `[pass]` `event-map`: 17 events; every component enters visibly on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Zero channel intro; `s11` congratulates the built pond and asks the next-build question ending with consecutive yellow `bikin di halaman` + `@bikindihalaman.id` fade-in; standalone Thumbnail D `exports/thumbnail.png` with zero in-video end card.

## Visual storyboard check (`video/STORYBOARD.md` — agent-verified under active `--automation`)

- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames (`103.00 s` pre-synthesis estimate), 17 mapped events, alternating shot scales (`max_same_shot_run = 1 <= 2`, `max_push_streak = 1 < 3`), `storyboard_lint.py --strict` passed (`0` errors, `0` warnings).
- **Artifacts:** `video/boards/stills/` (`11` styled Visual v7 stills), `video/boards/poses/` (`3` hook poses `hook-0.00s.png`, `hook-0.80s.png`, `hook-3.00s.png` + `22` start/end poses `01-a-start.png`..`11-b-end.png`), [video/boards/storyboard.html](video/boards/storyboard.html), [video/boards/storyboard.png](video/boards/storyboard.png) (`1440 × 4739`, `36/36` images loaded, `0` broken), and standalone Visual v7 Thumbnail D [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`).
- **Visual inspection & polish applied before gate pass:** Inspected `storyboard.png`, `exports/thumbnail.png`, `hook-0.00s.png`, `s02`, and `s10` directly; fixed `s05` small-radius ellipse clamp, replaced `s02`'s dusk sun with a true indigo midnight blackout sky + crescent moon so glowing AC/DC battery bars pop unmistakably, kept `"AC DC"` together on line 1 of `s02` captions, grounded `s10`'s completed pond landmark on the grass seam, moved `s10`'s raised beam nail into open sky with single-line `≈ Rp400.000` (`0%` overlap with harvest basket/dial/keeper), refined Thumbnail D headline clearance & clean cutaway edges, and split `reads` intervals `<= 3.0 s` across all 11 frames.
- **Gate verdict:** `episode_qa.py --stage storyboard` ([video/verification/quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json)) **`passed`** (`disclose: []`).


## Audio, alignment & sound design

- **Narration synthesis:** Single-take Indonesian voiceover generated via Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`) (`101.172 s` raw take). Listened natively end-to-end (`listening: agent`): warm natural Indonesian pacing, zero leaked delivery tags, zero clipped words.
- **Forced alignment & quiet scene boundaries:** Aligned all 243 spoken tokens on Google Colab T4 GPU (`ctc_wav2vec2_forced`), spliced into verified quiet inter-scene pauses via `audio_boundaries.place` + `normalize_after_placement` (`105.167 s` 1× master -> `84.133 s` delivered at `1.25×`), verified `10/10` boundaries (`-200.0 dBFS` cuts) across preflight, Pass 2 proof, and 1× delivery master.
- **Sound design:** `48/48` organic board SFX cues (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) locked to physical construction, weather, and price-tag beats with strictly zero BGM (`audio.bgm: none`). Verified `48/48` cue waveform correlation + `vocal_masking` (`passed`, `median_vocal_band_snr_db: 32.91 dB`, `min: 3.44 dB`, `longest_severe_masking_s: 0.0 s`) on both `verification/proof.mp4` and the 1× `out/master-24fps.mp4` delivery master.

## Verification & independent jury review (`video/REVIEW.md`)

- **Pass 1 (`REVISE`):** Fresh-context independent `research` subagent reviewed Pass 1 `review-sheet.png`, 13 full-res frames, `exports/thumbnail.png`, and `proof-mix.mp3` (listened natively), identifying 9 `P0` blockers (`sfx-s01-tarp` / `sfx-s03-a20` export verification failures, `s10` colliding undersized scale rack, `s02` clipped keeper behind pond, `s07` keeper inside water & pre-built drain, `s08` ground-clipping cat, `s06`/`s09` rain crossing soil/captions & storm sun, `s05` occluded pellet sacks, ghosted `globalAlpha` keepers & unreadable `s03` karpet talang, flat shot-scale monotony) and 6 `P1` polish items.
- **Pass 2 Craft Overhaul & Re-Audit (`PASS`):** Fixed all 9 `P0` blockers, all 6 Pass 1 `P1` items, and implemented the flagship `s02` `wow_upgrade` (`1.84–1.94×` midnight macro cutaway with volumetric amber-green DC battery LED wash, racing airline air-pressure pulses, and twin Venturi underwater caustic light cones pulling bawal down from surface gasping), rebuilt `s10` side-by-side (`~45%` scale width, zero overlap, smooth `54 px` `≈ Rp400.000` expansion, `estimasi pengepul · Des 2026`), grounded `exports/thumbnail.png` on the green grass seam, rebuilt `video/boards/storyboard.png`, and re-verified `episode_qa.py --stage storyboard` (`passed`, `disclose: []`). Fresh-context independent `research` subagent re-audited Pass 2 visuals + `proof-mix-p2.mp3` and issued **`PASS`** (`19/19` judged rules `[pass]`, `0` open `P0`s, 7-dimension jury rubric `8.0–8.6/10` across all 7 dimensions; recorded in [video/REVIEW.md](video/REVIEW.md) against `composition_sha256: ee1706841f215fe73368b71c38f283b46ca81b2a736484c1c0fefe098762ce1d`).
- **Verification gate (`episode_qa.py --stage verification --dom-lint`):** **`passed`** (`disclose: []`, `dom-lint`: `0` G5 fails/warnings, `0` readcheck fails; `longest_static_seconds: 0.0 s` across all 11 scenes; `hook-motion: 0.2 s`; `empty-frames: 0`; `end-hold: 0.0 s`).

## Final delivery export & content package

- **1× Delivery Master:** Rendered `video/out/master-24fps.mp4` (`24 fps`, `--quality delivery`, `61.2 MB`, `105.17 s`) on Google Colab (`ce-cpu`), verified `audio_boundaries` (`10/10`) and `sound_design` (`48/48`), then immediately terminated all Colab sessions (`colab_runner.py down` -> `0` active sessions, `0.00/hr` usage).
- **1.25× Retimed Delivery Export:** Restamped 1:1 (`2,524` frames @ `30 fps`, pitch-kept `atempo=1.25`, two-pass `loudnorm=I=-14.0:TP=-1.5:LRA=7`) to `exports/kolam-ikan-bawal-halaman.mp4` (`31.51 MB`, `84.133 s`, `1080 × 1920`, `30 fps`, H.264 `yuv420p` + AAC `48 kHz` stereo, `-14.00 LUFS`, `-3.33 dBTP`) + sidecar `exports/kolam-ikan-bawal-halaman.srt` (`34` cues). Visually inspected delivered frames (`delivered-sheet.png`) and listened natively to `1.25×` delivered audio (`delivered-mix.mp3`).
- **Export gate (`episode_qa.py --stage export`):** **`passed`** (`disclose: []`).
- **Content package ([CONTENT_PACKAGE.md](CONTENT_PACKAGE.md)):** Audited board title variety via `package_lint.py --audit-board budidaya-di-halaman`, linted 10 Full-CAPSLOCK T-1 candidates against Thumbnail D (`KOLAM BAWAL ANTI MATI LAMPU!` + `ALAT INI!`), selected top 3 (`Recommended`: `TERNAK IKAN BAWAL DI TERPAL 2 METER, PANEN 20 KG!`), drafted shared Editorial v12 D-3 caption + 5 hashtags + 15 keywords + 3 Target Search Queries + copy-ready Pinned Comment (zero affiliate links per `affiliate_mode: off`).
- **Package gate (`episode_qa.py --stage package`):** **`passed`** (`disclose: []`).

## Google Drive archive (`drive_upload`)

- **Command:** `gdrive.py sync kolam-ikan-bawal-halaman` (`status: ok`, `env_source: doppler`)
- **Synced at:** `2026-12-09T21:23:03Z`
- **Remote path:** `budidaya-di-halaman/kolam-ikan-bawal-halaman`
- **Folder ID:** `1B6nvy2qVbAfFPsffiTjJnjnvmMeAd6C4`
- **Folder URL:** `https://drive.google.com/drive/folders/1B6nvy2qVbAfFPsffiTjJnjnvmMeAd6C4`
- **Uploaded deliverables (4/4):**
  - `kolam-ikan-bawal-halaman.mp4` — `31,505,967` bytes, MD5 `2d454d753bcbc9fb8e6deaedb20d8067`, ID `1pA1vT89U5RubGw9YwaBpJzM3rXi768ip` (`https://drive.google.com/file/d/1pA1vT89U5RubGw9YwaBpJzM3rXi768ip/view?usp=drivesdk`)
  - `kolam-ikan-bawal-halaman.srt` — `2,692` bytes, MD5 `2a1a936d47c0eacf23b18c7fe8b9583c`, ID `1DWFk7gNS8G3Z3dHYuINdzBhvCJhdk-5k` (`https://drive.google.com/file/d/1DWFk7gNS8G3Z3dHYuINdzBhvCJhdk-5k/view?usp=drivesdk`)
  - `thumbnail.png` — `861,305` bytes, MD5 `56f8093e012be75e74075c3bce969e24`, ID `1qaTD4-c7ci1_LzHcD7-ihSiNQ1NHUL_q` (`https://drive.google.com/file/d/1qaTD4-c7ci1_LzHcD7-ihSiNQ1NHUL_q/view?usp=drivesdk`)
  - `CONTENT_PACKAGE.md` — `5,962` bytes, MD5 `dc8351f967ba5bc700d14af10694f1ba`, ID `17NEnZuRCYJ7QMofVAjBHmEYD06mVxIfH` (`https://docs.google.com/document/d/17NEnZuRCYJ7QMofVAjBHmEYD06mVxIfH/edit?usp=drivesdk&ouid=105584617522021778164&rtpof=true&sd=true`)

## Cleanup & handoff notes

- **Storage cleanup:** Per user instruction (`"cleanup artifak produksi agar storage tetap lega setelah selesai"`), heavy untracked/gitignored production artifacts (`exports/*.mp4`, `exports/*.srt`, `video/.media/`, `video/out/`, `video/verification/`, `video/boards/stills/`, `video/boards/poses/`, `video/assets/`, `video/compositions/`, `video/node_modules/`, `/tmp/shopee-bawal*`, etc.) are removed after Drive upload and Git PR handoff while preserving all 9 Git-tracked archive files intact (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`).
- **Next action:** Manual upload from Google Drive to Instagram Reels (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`) using `kolam-ikan-bawal-halaman.mp4`, `thumbnail.png`, and `CONTENT_PACKAGE.md`.
