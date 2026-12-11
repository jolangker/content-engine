# Bikin Kolam Ikan Mas Arus Venturi di Halaman

## Brief

- **Slug:** `kolam-ikan-mas-venturi`
- **Topic & angle:** Backyard rectangular timber-framed (`kayu kaso`) tarpaulin pond (`2 m × 1,5 m × 0,9 m`, `~2,1 m³` water at `70 cm` depth) for consumption common carp (*kolam ikan mas arus venturi*, *Cyprinus carpio*, Pillar: *Backyard ponds*): assembling a bare-yard `2 × 1,5 m` wooden frame + blue tarpaulin stocked with `75` fingerlings (`5–8 cm`), fixing stagnant low-oxygen morning gasping via a passive **PVC Venturi oxygen injector with red air-intake valve** on the circulation pump return pipe (Shopee affiliate hero), clearing bottom-rooting waste and toxic ammonia via a **side barrel filter layered with fishing-net media (`jaring nelayan`) and `bioball`**, cooling midday heat with a **`50%` bamboo-paranet shade roof**, trimming commercial pellet costs via scheduled **fresh BSF maggot and fermented *Azolla*** supplementation, preventing rain washout with a **`70 cm` screened PVC overflow standpipe**, buffering post-rain acidic pH drop with **dissolved dolomite lime (`kapur dolomit`)**, blocking leaping carp and backyard cats while preserving easy feeding/harvest access via a **hinged bamboo-framed waring lid**, and weighing a conservative Month-4 harvest (`15 kg × Rp23.000/kg ≈ Rp345.000`, `estimasi harga pengepul · Des 2026`, with explicit spoken gross-estimate caveat before feed/operating costs and regional price variation).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Evaluated a 10-topic zero-overlap bare-`--affiliate` shortlist (each paired with 1 unexpectedly useful hero gadget, its visual "aha!" payoff, and concrete Shopee Indonesia search keywords). Selected **Candidate #1 — Kolam Ikan Mas Arus Venturi di Halaman + Venturi Injector Oksigen Kolam Drat PVC Keran Udara Merah** (*Backyard ponds* pillar rotation).
- **Insights alignment & pillar rotation:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` achieves `3.15×` median multiple and `77.2%` 3 s hold; practical, familiar Indonesian household builds with clever mechanical upgrades outperform niche ornamental builds). Rotates cleanly back to the anchor *Backyard ponds* pillar after *Feed and harvest* (`drum-tauge-otomatis-halaman`), *Related backyard builds* (`kebun-timun-dutch-bucket-halaman`), and *Hatchery and stock* (`bak-pemijahan-gurame-halaman`), while using a rectangular timber frame (`kayu kaso`) distinct from `kolam-ikan-bawal-halaman`'s circular wiremesh pond.
- **Overlap check:** Ran `topic_inventory.py --board budidaya-di-halaman` across all 64 Turso DB entries, local folders, `origin/main`, and 3 open PRs (`#117`, `#118`, `#119`). Confirmed **`0` matches** for *ikan mas konsumsi* (*Cyprinus carpio* consumption pond) or PVC Venturi oxygen injectors (`bak-pemijahan-mas-koki` is ornamental goldfish *Carassius auratus* hatchery; `kolam-koi-filter-samping` is ornamental brick koi pond). Claimed `kolam-ikan-mas-venturi` atomically in Turso (`owner: auto-budidaya-di-halaman-run-28-20261210T2200`).
- **Board:** `budidaya-di-halaman`, Revision 14 (`editorial v12 / visual v7`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v12](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v7](../../boards/budidaya-di-halaman/frame.md) (`sha256: ddad2bb91ee3fb18e58e37c28282eb70fccc963f3397f5d6eabb8eb4c39c8dd1`), [Visual v6/v7 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [studies-v7.js](../../boards/budidaya-di-halaman/assets/studies-v7.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 4deac3c7b2c188e0828f21f20f88189dd161aceed08fab574d9ddf758a4508c0`, zero overrides), verified via `episode_qa.py --contract productions/kolam-ikan-mas-venturi`.
- **Audience & POV:** Indonesian-speaking general viewers interested in practical backyard cultivation, addressed warmly as `"kamu"` (the sole builder/keeper at one consistent sunlit yard corner). Video narration stays 100% editorial (zero store/brand names, zero spoken affiliate CTA, zero product prices in the harvest scene).
- **Format & duration target:** Vertical 9:16 (`1080 × 1920`), Visual v7 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway pond & filter housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Standalone **Thumbnail D — X-Ray Secret Spotlight** (`exports/thumbnail.png`) delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight verified (`status: ok`, `tts_provider: fish_audio`, `tts_transport: fish_audio_api`), aligned via `align_narration.py` on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/bubble beds.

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

## Affiliate snapshot (Shopee — verified via authenticated CDP portal)

```text
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
portal_query_status: ok (Chrome CDP http://127.0.0.1:9222, logged_in: true; search + shorten succeeded; shop_id=47491431, item_id=27817045888, star_plus, rating 4.89, sales 105, Xtra Commission 3.5%)
affiliate_products:
  - id: venturi-injektor-oksigen-pvc
    name: Venturi Injector Kolam Koi Hidroponik Aerasi Oksigen Otomatis 1/2 3/4 1 Inch Drat PVC
    shopee_url: https://s.shopee.co.id/8KrkvBuGzl
    functional_specs: Passive PVC Venturi pond oxygen injector (1/2 in 22 mm, 3/4 in 26 mm, or 1 in 32 mm PVC socket/thread fit) using return-pump flow through a constricted throat to draw atmospheric air down a vertical intake riser fitted with an inline mini ball valve, injecting fine micro-bubbles and circular flow with zero separate aerator motor
    visual_notes: Matte black horizontal T-body PVC Venturi pipe with wide rear socket inlet and stepped angled-bevel discharge snout, joined to a vertical matte-black air intake riser fitted with a compact slate-grey mini ball valve body and bright red turn-handle pointing sideways; blasts a dense sparkling white micro-bubble cone diagonally into pond water
    role: hero
```

## Topic discovery shortlist (10 zero-overlap bare-`--affiliate` candidates)

1. **Kolam Ikan Mas Arus Venturi di Halaman (`kolam-ikan-mas-venturi`) — [RECOMMENDED & SELECTED]** (*Backyard ponds*) — Build a `2 × 1,5 m` timber-framed tarp pond for everyday edible *Cyprinus carpio* solving stagnant low oxygen, bottom-rooting ammonia turbidity, midday heat, commercial pellet cost squeeze (maggot BSF + fermented azolla), rain overflow, post-rain acidic pH shock (`kapur dolomit`), and jumping/cats through to a conservative `15 kg` Month-4 harvest.
   - *Hero product:* Venturi Injector Oksigen Kolam Drat PVC Keran Udara Merah (`1/2–1 inch`) — *Aha payoff:* Pressurized return water shooting through the narrowed black PVC throat sucks outside air down the red-valve riser automatically and blasts a thick sparkling cone of fine micro-bubbles + looping current with zero extra aerator electricity. *Shopee keywords:* `venturi oksigen kolam ikan pipa pvc injektor`.
2. **Kolam Ikan Wader Pari (*Rasbora*) Arus Melingkar di Halaman** (*Backyard ponds*) — Compact backyard tarp pond for crispy river fish (*wader goreng*) solving stagnant-water stress, micro-feed cost, rain overflow, and small-mesh harvest sorting.
   - *Hero product:* Mini Wave Maker / Pompa Pembuat Arus Kolam — *Aha payoff:* Compact directional propeller spins a smooth continuous looping river current along the pond wall. *Shopee keywords:* `wave maker mini pembuat arus kolam aquarium`.
3. **Tong Komposter Putar & Pupuk Cair Dapur di Halaman** (*Feed and harvest*) — Raised backyard rotating thermal drum composter turning kitchen scraps and dry yard leaves into odorless hot compost and bottled liquid fertilizer (*POC*) without heavy shoveling.
   - *Hero product:* Termometer Kompos Batang Panjang 50 cm Stainless — *Aha payoff:* Long steel probe plunges into the drum core and the analog dial climbs cleanly into the `55–65 °C` active hot-compost kill zone. *Shopee keywords:* `termometer kompos batang panjang 50cm stainless`.
4. **Kumbung Mini Jamur Merang (*Volvariella volvacea*) Rak Jerami di Halaman** (*Feed and harvest*) — Compact insulated backyard straw-mushroom chamber solving temperature drops, dry straw beds, fly pests, and rapid 14-day button harvest.
   - *Hero product:* Termometer Higrometer Digital Probe Kabel — *Aha payoff:* Wired sensor tucked inside the warm straw bed tracks the `32–36 °C` & `85% RH` fruiting window cleanly from outside. *Shopee keywords:* `termometer higrometer digital probe kabel kandang kumbung`.
5. **Kolam Ikan Nilem (*Osteochilus vittatus*) Pakan Hijauan & Skimmer di Halaman** (*Backyard ponds*) — Herbivorous Javanese *nilem* pond fed heavily on periphyton, azolla, and kitchen leaves while tackling floating leaf scum and rain overflow.
   - *Hero product:* Surface Skimmer Apung Pipa PVC Permukaan Kolam — *Aha payoff:* Floating slotted collar rides water-level shifts and pulls surface film and stray leaf scraps cleanly into the side filter. *Shopee keywords:* `surface skimmer kolam ikan apung pipa pvc`.
6. **Kandang Marmut (*Cavia porcellus*) Panggung Bersih di Halaman** (*Related backyard builds*) — Elevated slatted yard pen for grazing guinea pigs solving wet bedding, spoiled water bowls, vitamin-C forage gaps, and rat intrusion.
   - *Hero product:* Botol Minum Gantung Bola Stainless Ganda — *Aha payoff:* Stainless ball valve seals dry until licked, eliminating soggy bedding and dirty water dishes. *Shopee keywords:* `botol minum gantung marmut kelinci bola stainless`.
7. **Bak Pendederan Ikan Molly & Platy Anti-Kanibal di Halaman** (*Hatchery and stock*) — Backyard livebearer breeding tub preventing adult females from eating newborn fry while keeping rainwater pH stable.
   - *Hero product:* Breeding Box Akrilik Sekat V-Slot Pemisah Burayak — *Aha payoff:* Newborn fry slip automatically through the V-shaped clear acrylic slot into a safe lower chamber away from adult jaws. *Shopee keywords:* `breeding box akrilik sekat pemisah burayak ikan`.
8. **Tabulampot Jeruk Lemon California & Cangkok Bibit di Halaman** (*Related backyard builds*) — Sunlit planter-bag citrus build solving root rot, leaf-miner curl, blossom drop, and cloning rooted saplings alongside fruit harvest.
   - *Hero product:* Bola Cangkok Akar Transparan (*Air Layering Pod*) — *Aha payoff:* Clamshell transparent globe locks damp cocopeat around a girdled branch so white roots visibly multiply inside. *Shopee keywords:* `bola cangkok tanaman transparan air layering pod`.
9. **Kebun Terong Ungu Polybag Hemat Air di Halaman** (*Related backyard builds*) — Backyard polybag eggplant patch resolving hidden root-zone dryness, blossom drop, shoot borers, and storm lodging.
   - *Hero product:* Soil Moisture & pH Meter 3-in-1 Analog Tanpa Baterai — *Aha payoff:* Battery-free twin probes plunge into the polybag and immediately expose bone-dry subsoil beneath moist-looking mulch. *Shopee keywords:* `soil moisture ph meter 3 in 1 analog tanpa baterai`.
10. **Kebun Bawang Daun Polibag Irigasi Kerucut Terakota di Halaman** (*Related backyard builds*) — Stepped yard bunching-onion (*Allium fistulosum*) rack solving daily watering fatigue, soggy roots, leaf blotch, and repeat clump-splitting harvests.
    - *Hero product:* Kerucut Irigasi Tetes Terakota Botol Otomatis — *Aha payoff:* Porous terracotta spike wedged into a recycled bottle slowly seeps moisture straight to the root zone only as surrounding soil dries. *Shopee keywords:* `kerucut irigasi tetes terakota penyiram tanaman otomatis`.

- **Recommendation rationale:** Candidate #1 (**Kolam Ikan Mas Arus Venturi di Halaman**) rotates cleanly back to the anchor *Backyard ponds* pillar, carries `0` overlap across all 64 board productions, spotlights one of Indonesia's most universally beloved consumption fish (*ikan mas* — *Cyprinus carpio*), pairs an iconic, visually unmistakable X-ray cutaway hero gadget (**matte-black PVC Venturi oxygen injector with red air-intake valve**, verified live tracked Shopee link `https://s.shopee.co.id/8KrkvBuGzl`, Star+, `4.89` rating, `105` sold), tackles 4 practitioner bottlenecks including feed-cost savings and post-rain `kapur dolomit` buffering, and anchors cleanly to official KKP conservative lower-end collector pricing (`Rp23.000/kg`).

## Research status

- Completed and documented in [SOURCES.md](SOURCES.md) (`C1–C7` mapped to Satu Data KKP `portaldata.kkp.go.id`, Dinas Perikanan Kab. Lima Puluh Kota PPID guideline PDF, QLOzone Venturi technical reference, JIPK Universitas Airlangga, Garuda Kemdiktisaintek 2025, and JAAS Universitas Teuku Umar).

## Hook options & delegated selection (`hook_selection: auto`)

Drafted 5 Editorial v12 4-slot candidates internally (`premature-build-turn`, rotating opening verb/connector away from recent runs `lingkarkan`/`kemudian` and `isi`/`lalu`), linted via `script_lint.py` (refining sentence 1 down to `19` words / `7.92 s <= 10.0 s` for crisp pacing margin), and surfaced the top 3 distinct options:

1. **Option 1 — Timber Frame + Next-Morning Surface Gasping (`rakit` / `begitu`) [Recommended & Selected under active `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer)
   - **`fails_when` check:** Passes — Frame 0 shows bare sunlit yard corner with stacked honey-brown timber slats (`kayu kaso`), folded blue tarp, and carp fingerling bucket (`0.25 s` framing action); Sentence 1 = `19` words (`7.92 s <= 10.0 s`); `"Tapi"` lands at word `20` (`7.92 s <= 12.0 s`); exact Venturi mechanism waits for Round 1 (`s02`).
   - **Working title + cover hypothesis:** Working title: `PIPA VENTURI KERAN MERAH INI BIKIN KOLAM IKAN MAS DERAS OKSIGEN!` · Opening cover (`4` words, zero word echo with spoken hook): `RANGKA KAYU` / `PANEN 15 KG!` · Thumbnail D: `KOLAM IKAN MAS` / `OKSIGEN DERAS!` + `PIPA INI!` spotlight on the matte-black PVC Venturi injector & red air valve.
   - **Spoken opening (`27` words; S1 = `19` words):**
     `“Kalo kamu rakit kayu dua meter, begitu kamu bentang terpal dan tebar benih, kamu sudah punya kolam ikan mas. Tapi besok paginya, ikannya langsung megap-megap di atas.”`
   - **Frame 0 & `<1.0 s` motion:** Bare sunlit terracotta yard corner with stacked timber slats, folded blue tarp, and golden carp bucket; at `t = 0.25 s` the 2-bone IK keeper assembles the rectangular `2 × 1,5 m` frame, lays blue tarp, pours water, and stocks 75 golden carp; next morning the stagnant water turns flat and carp gasp at the surface.
2. **Option 2 — Wooden Frame + Week-1 Murky Ammonia Water (`pasang` / `habis itu`, filtration opening):**
   - *Spoken opening (`28` words):* `“Kalo kamu pasang bingkai kayu dua meter, habis itu kamu isi air dan tebar benih, kamu sudah punya kolam ikan mas. Tapi seminggu jalan, airnya langsung keruh bau amonia.”`
   - *Assessment:* Strong practical pain, works far better as Round 2 (`s03`) directly after installing the Venturi circulation pump rather than delaying the hero Venturi payoff.
3. **Option 3 — Timber Frame + First Heavy Rain pH Shock (`bangun` / `kemudian`, weather crisis opening):**
   - *Spoken opening (`28` words):* `“Kalo kamu bangun rangka kayu dua meter, kemudian kamu isi air dan tebar benih, kamu sudah punya kolam ikan mas. Tapi pas hujan deras pertama, ikannya mabuk pH anjlok.”`
   - *Assessment:* High-stakes real crisis, strongest as the dramatic causal follow-on (`s06 -> s07`) once the pond is established.

- **Selection rationale (`hook_selection: auto`, delegated under active `--automation`):** Selected **Option 1** (`Formula: premature-build-turn`) because it guarantees immediate 0:03 click-to-hook continuity with the `OKSIGEN DERAS!` Thumbnail D & Venturi title promise, keeps S1 comfortably under the 10 s contract cap (`19` words / `7.92 s`), and launches straight into the showstopper Venturi X-ray cutaway in Round 1 (`s02`).

## Script check (`SCRIPT.md` v1 — agent-verified under active `--automation`)

- **Gate verdict ([verification/quality-gate-script.json](verification/quality-gate-script.json)):** **`passed`** (`disclose: []`, `warnings: []`, `verdict: 75 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 72`, `CURIOSITY: 66`, `SPECIFICITY: 66`, `Formula: premature-build-turn`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `narrated_scene_count: 11`, `rehook_count: 2` (`s5`, `s7`), `head_fake_scenes: ["s5"]`, `max_flat_interior_run: 3`, `novelty_signals: {contrast: true, urgency_clock: true, concrete_proof: true}`.
- **Spoken word count & budget:** **246 counted tokens / 245 spoken words** (`27 + 21 + 23 + 20 + 22 + 22 + 22 + 22 + 17 + 28 + 21`). `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone; at Fish Audio Liam's observed `~2.35–2.40 wps`, `245` words predicts `~102.1–104.3 s` raw speech + `~3.5 s` pauses = **`~105–108 s` at 1×** (`~84–86 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`). Will reconcile exact timestamps after synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **19 words** (`7.92 s <= 10.0 s`); `"Tapi"` lands at word 20 (`7.92 s <= 12.0 s`) and appears **strictly once** in the entire script.
- **Cold-read & POV continuity check:** Read all spoken lines standalone without visual cues. Repaired `s02` before locking v1 so `"pompa sirkulasi berujung injektor venturi keran merah"` introduces both the pump and Venturi injector explicitly (preventing any unintroduced-pump leap), and connected `s03` (`ke jalur pompa`) cleanly to that pump line. Single `"kamu"` backyard keeper POV holds across all 11 scenes; zero store/brand names, zero spoken affiliate CTAs, zero banned phrases or profit claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Bare sunlit yard corner + stacked timber slats at Frame 0 (`0.25 s` framing action) under 4-word cover `RANGKA KAYU` / `PANEN 15 KG!`.
  - `[pass]` `pictures-alone`: Every scene `s01–s11` depicts concrete visible construction/state transitions.
  - `[pass]` `event-density`: 11 scenes / 17 mapped events beyond captions.
  - `[pass]` `motion-variety`: Shot scales alternate every scene (`wide -> macro cutaway -> close cutaway -> wide -> medium cutaway -> close cutaway -> macro cutaway -> medium-wide -> wide -> medium -> wide`, max consecutive same shot `1 <= 2`).
  - `[pass]` `subject-scale` & `vessel-scale`: `2 × 1,5 m` timber pond, Venturi macro cutaway, side barrel filter cutaway, feeding deck, overflow pipe, dolomite buffer cutaway, hinged lid, and hanging scale fill `>= 40%` (`65–85%` macro) clear above `y=1380`.
  - `[pass]` `ear-test`: Standalone cold read passed after `s02`/`s03` pump-continuity repair.
  - `[pass]` `build-first`: Exact Editorial v12 4-slot hook (`rakit` / `begitu` / `kolam ikan mas` / `Tapi besok paginya, ikannya langsung megap-megap di atas.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, `20–23` words / `~8.6–9.4 s` each), 4 high-stakes practitioner bottlenecks (stagnant low DO, bottom-rooting ammonia turbidity, commercial pellet cost squeeze with mandatory aquaculture feed-saving round `s05`, and post-rain acidic pH shock + predator jump), concrete materials/dimensions/harvest access (`kayu dua meter`, `injektor venturi keran merah`, `tong filter jaring nelayan dan bioball`, `paranet lima puluh persen`, `maggot BSF segar dan azolla fermentasi`, `pipa overflow berkasa setinggi tujuh puluh senti`, `larutan kapur dolomit`, `tutup waring bingkai bambu berengsel` + `gampang dibuka saat panen`), varied transitions (`Air diam`, `Seminggu jalan`, `Pas tengah hari`, `Masuk bulan kedua`, `Begitu hujan deras turun`, `Masalahnya usai hujan`, `Suatu pagi`), `"Tapi"` only in hook.
  - `[pass]` `same-system`: Same `2 × 1,5 m` timber-framed yard pond accumulates all 7 upgrades visibly through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete pond thriving through sun and brief rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative Month-4 `15 kg` harvest (`15 kg × Rp23.000 ≈ Rp345.000`, `estimasi harga pengepul / Des 2026`) with explicit spoken gross-estimate caveat (`belum potong pakan dan beda tiap daerah`) and zero profit/payback promises.
  - `[pass]` `event-map`: 17 events; every finished component enters visibly on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Zero channel intro; `s11` congratulates the finished pond and asks the next-build question ending with consecutive yellow `bikin di halaman` + `@bikindihalaman.id` fade-in; standalone Thumbnail D `exports/thumbnail.png` with zero in-video end card.

## Storyboard & Visual Craft (`video/STORYBOARD.md`)

- **Engine & assets:** Authored 11-scene deterministic Visual v7 2.5D cut-paper diorama (`video/assets/carp-world.js`, `video/build_composition.py`, inheriting `world-v6.js`, `mark-making.js`, `motion-kit.js`, `Bricolage Grotesque`, `DM Sans`, and organic board SFX library).
- **Storyboard lint & gate:** `storyboard_lint.py --strict` → **`passed`** (`0` errors, `0` warnings). `episode_qa.py --stage storyboard` (`video/verification/quality-gate-storyboard.json`) → **`passed`**, `disclose: []`.
- **Refreshed board artifacts:** [video/STORYBOARD.md](video/STORYBOARD.md), [video/boards/storyboard.png](video/boards/storyboard.png), and standalone Visual v7 Thumbnail D [exports/thumbnail.png](exports/thumbnail.png) (`KOLAM IKAN MAS` / `OKSIGEN DERAS!` + `PIPA INI!` spotlight on matte-black X-Ray Venturi throat & red valve, closed flush waring lid, clear of overflow elbow).

## Audio, Alignment & Organic Sound Design

- **Narration synthesis:** Single-take Indonesian voiceover via Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `102.635 s` raw) — listened natively (`listening: agent`): warm natural delivery, zero leaked delivery tags, crystal-clear pronunciation of every Indonesian term and figure (`345.000`, `23.000`, `15 kilo`, `injektor venturi`, `kapur dolomit`, `bikin di halaman`).
- **Forced alignment:** Colab T4 GPU Wav2Vec2 CTC (`ctc_wav2vec2_forced`, `246` tokens aligned, `similarity: 0.9765`, `tags_spoken: 0`, `clipped: []`; ASR guard documented & verified natively after `align_narration.py`'s Indonesian number parser mapped `"tiga ratus empat puluh lima ribu"` to `309000` while Whisper correctly heard `345000`).
- **Acoustic placement & normalization:** Placed all `10` inter-scene boundaries onto measured quiet regions on integer `30 fps` / `48 kHz` clock (`-14.2 LUFS` / `-1.8 dBTP` single-pass post-placement normalization), yielding exact `106.166667 s` 1× master (`2548` frames @ 24 fps → `84.933 s` delivered at `1.25×`).
- **Sound design (`bgm: none`):** `47` frame-locked organic board SFX cues (`sound_design.json` + `audio_boundaries.json`), including continuous 2-part storm bed in `s06` and exact phrase-locked `sfx-s10-tot` (`tag-pop.mp3` at `94.131 s` = `TOTAL_IN`).
- **Proof & master audio gates:** `audio_boundaries.py --export` → **`passed` (`10/10` boundaries `<= -45 dBFS`)**; `sound_design.py --export` → **`passed` (`47/47` cues matched, `vocal_masking: passed`, `median_vocal_band_snr_db: 32.04 dB`, `longest_severe_masking_s: 0.0 s`)**.

## Independent Review & Verification Gate (`video/REVIEW.md`)

- **Pass 1 (`REVISE`):** Fresh-context `research` subagent identified 7 P0 blockers (`sfx-s10-tot` early match, `#s10-tag` hollow chasm, stale thumbnail, Venturi-vs-overflow/lid overlap, `s07` detached barrel & dolomite timing, `s02` clipped keeper & carp-hardware overlap, `#s11-handle` duration) and 6 P1 items + `s02` `wow_upgrade`.
- **Pass 2 (`PASS`):** All 7 P0 blockers, all 6 Pass 1 P1 notes, and the concrete `s02` `wow_upgrade` (3-layer X-Ray Venturi throat cutaway + full right-edge 2-bone IK keeper + volumetric micro-bubble plume + safe carp swim bounds) were implemented, re-rendered, and independently re-audited by a fresh-context `research` subagent across all 18 decoded full-res frames, `exports/thumbnail.png`, and `proof-mix-p2.mp3`:
  - **Verdict:** **`PASS`** (`0` open P0, `19/19` judged rules `[pass]`, `composition_sha256: bf20fce1f4f94850d9c7045267a71f3fd55ad40a6dc1e6f0df5b462892246741`).
  - **7-dimension Agency Jury Rubric (`>= 7.5/10` floor):** `style_fidelity: 8.6`, `concept_wow: 8.4`, `motion_craft: 8.0`, `design_typography: 8.7`, `finish_texture: 8.1`, `sound_sync: 8.6`, `technical: 9.0`.
  - **Weakest shot disclosed:** `s07`, dolomite dipper pour stream and splash oval drawn before `drawTimberCarpPond` clip slightly at the top wooden rail (`f09_s07_dolomit.png`, non-blocking P1).
- **Technical gates:** `dom_lint` (`11/11` scenes, `0` G5 fails/warnings, `0` readcheck fails), `hyperframes check` (`0` craft errors/warnings, `30/30` contrast passed), and `episode_qa.py --stage verification --dom-lint` (`video/verification/quality-gate-verification.json`) → **`passed`**, `disclose: []`. Full gate record saved in [video/REVIEW.md](video/REVIEW.md).

## Export (`1.25×` Delivery)

- **1× High-Quality Master:** Rendered on Google Colab T4 hardware GPU (`video/out/master-24fps.mp4`, `63.2 MB`, `106.167 s`, 24 fps, `1m 53.8s`), followed immediately by `colab_runner.py down` (`unassigned_orphans: []`). Verified `10/10` quiet boundaries and `47/47` SFX cues on the 1× master.
- **Delivered `1.25×` Video:** `exports/kolam-ikan-mas-venturi-1.25x.mp4` (`30,892,831` bytes / `29.46 MB`, `1080×1920`, `30 fps`, `84.933 s`, H.264 High `yuv420p`, AAC 192k 48kHz, `2909.8 kbps`, `-14.02 LUFS`, `-3.06 dBTP`, `MD5: 6a1368eb691e7395f3ea180a6d2adbac`, `SHA-256: 99cd6b9bde817105bbe1104c90510e980f863df58edab745720f172f164b19cd`). Listened natively to `delivered-mix.mp3` (`listening: agent`) — crisp pitch-kept pacing, easy to follow.
- **Scaled Sidecar Captions:** `exports/kolam-ikan-mas-venturi-1.25x.srt` (`2,637` bytes, `32` UTF-8 cues, `MD5: 35baf767fcba6620c6aba14ada5232ae`).
- **Export gate:** `episode_qa.py --stage export` (`video/verification/quality-gate-export.json`) → **`passed`**, `disclose: []`.

## Content Package ([CONTENT_PACKAGE.md](CONTENT_PACKAGE.md))

- **Recommended Title (T-1 ALL-CAPS):** `PANEN 15 KG IKAN MAS TERPAL 2 METER ARUS VENTURI!` (selected from 10 linted candidates; breaks `"Bikin..."` channel monotony; `< 50%` overlap with Thumbnail D `KOLAM IKAN MAS OKSIGEN DERAS!`).
- **Package & Affiliate gates:** `episode_qa.py --stage package` → **`passed`**, `disclose: []`. `affiliate.py check-package` → **`status: ok`** (`caption_chars: 1443`, `hashtag_count: 5`, verified URL `https://s.shopee.co.id/8KrkvBuGzl` in both Shared Caption and `### Pinned Comment`, `errors: []`, `warnings: []`).

## Google Drive Upload (`drive_upload: complete`)

- **Synced at:** `2026-12-11T01:53:29Z` (`gdrive.py sync kolam-ikan-mas-venturi`, `status: ok`, `env_source: doppler`)
- **Remote Path:** `budidaya-di-halaman/kolam-ikan-mas-venturi`
- **Google Drive Folder:** `https://drive.google.com/drive/folders/1Rga4BJrN7O52qoyPIcvvlaIGGMH73wj0` (`folder_id: 1Rga4BJrN7O52qoyPIcvvlaIGGMH73wj0`)
- **Uploaded Deliverables (`4/4`):**
  - `kolam-ikan-mas-venturi-1.25x.mp4` (`30,892,831` bytes, `MD5: 6a1368eb691e7395f3ea180a6d2adbac`, `file_id: 1GdR3Bx0KjdRCj_XStQVJznDwIkksDA1C`)
  - `kolam-ikan-mas-venturi-1.25x.srt` (`2,637` bytes, `MD5: 35baf767fcba6620c6aba14ada5232ae`, `file_id: 1SWc_V_YIKzmVZM1dj75OkUiFZrYovACU`)
  - `thumbnail.png` (`887,263` bytes, `MD5: b4ecaf16573b3f1f5ed94a02ce95f4e2`, `file_id: 16x0nnq_Wl5PrMIUvs5h9Tp6DwyUa3bgH`)
  - `CONTENT_PACKAGE.md` (`7,081` bytes, `MD5: c49b3f086f42fb67763469a381bd68e9`, `file_id: 1taIWUBxDkJS5I6lIWQ7-MzbVTYffDFA8`)

## Next action

- Manual publishing from the Google Drive deliverables folder (`https://drive.google.com/drive/folders/1Rga4BJrN7O52qoyPIcvvlaIGGMH73wj0`) to Instagram Reels (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`) using [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) and [exports/thumbnail.png](exports/thumbnail.png). Local heavy gitignored production artifacts are cleaned post-upload and post-PR per user instruction while preserving all 9 Git-tracked archive files.
