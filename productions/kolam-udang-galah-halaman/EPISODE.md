# Bikin Kolam Udang Galah Shelter Bertingkat di Halaman

## Brief

- **Slug:** `kolam-udang-galah-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Kolam Udang Galah Shelter Bertingkat di Halaman** (*Backyard ponds* pillar rotation).
- **Pillar rotation & insights alignment:** Checked all 51 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), local folders, `origin/main`, open GitHub PRs (`#99`, `#100`, `#101`, `#103`, `#104`), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 platform posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers are iconic, high-curiosity backyard builds like `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly back into ***Backyard ponds*** (the board's core aquaculture anchor) after four non-pond runs (`tabulampot-jambu-kristal-halaman`, `rak-toples-kroto-halaman`, `kandang-pagupon-merpati-halaman`, and active `rak-talang-stroberi-halaman`).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman` keyword scan for `udang galah` and `macrobrachium` returned **0** matches across all 51 Turso DB entries, local folders, `origin/main`, and open GitHub PRs. (The only `udang` match, `bak-udang-red-cherry-halaman`, covers tiny ornamental *Neocaridina* aquarium shrimp hatching rather than consumption giant freshwater prawn *Macrobrachium rosenbergii* circular pond grow-out with suspended vertical netting shelters, calcium molting management, and dominant blue-claw sorting.)
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard aquaculture builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Gross local collector harvest estimate only (`estimasi pengepul / Des 2026`, conservative `Rp120.000/kg` inside verified `Rp110.000–Rp150.000/kg` collector range); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/aerator beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff
```

## Topic discovery shortlist (10 zero-overlap candidates)

Evaluated internally under `--topic=auto` after inspecting `insights.py brief --board budidaya-di-halaman`, all 51 board rows in Turso, local folders, `origin/main`, and open GitHub PRs (`#99`, `#100`, `#101`, `#103`, `#104`):

1. **Kolam Udang Galah Shelter Bertingkat di Halaman (`kolam-udang-galah-halaman`) — [RECOMMENDED & SELECTED]** (*Backyard ponds*)
   - *Brief:* Build a backyard circular wiremesh-framed tarpaulin pond for giant freshwater prawns (*udang galah*, *Macrobrachium rosenbergii*)—solving territorial molting cannibalism with suspended vertical netting shelters (*jaring shelter bertingkat*), dawn low-oxygen stress with dual air-stone aeration, midday overheating with bamboo-paranet shade, soft-shell molting failure with dissolved dolomite lime calcium buffer, heavy rain rim overflow with a fine-screened overflow pipe, bottom feed/shell sludge with a central bottom drain valve, and dominant blue-claw male bullying with an *anco* feed tray and selective partial sorting to a weighed 3 kg first harvest.
2. **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a backyard climbing-perch (*Anabas testudineus*) pond solving rainy-night overland escapes with an inward lip baffle, bright-water stress with floating plants and paranet shade, rain overflow, bottom sludge drain, and size grading to a weighed harvest.
3. **Kolam Rak Azolla Microphylla Bertingkat di Halaman** (*Feed and harvest*)
   - *Brief:* Build tiered shallow framed tarpaulin trays growing high-protein floating *Azolla microphylla* as backyard poultry/fish feed—solving midday sun scorch, nutrient crash, rain washout, and leaf-webworm pests to a weighed weekly harvest/feed saving.
4. **Kandang Panggung Kambing Mini Dua Ekor di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact elevated slatted-floor backyard pen for two goats with an external slotted feed bunk (*palungan*), angled urine-manure separation chute, wide rain eaves, and mineral lick block.
5. **Kolam Ikan Bawal Air Tawar di Halaman** (*Backyard ponds*)
   - *Brief:* Build a framed yard tarpaulin pond for freshwater pacu (*Colossoma macropomum*) solving fin-nipping aggression, net-chewing, midday thermal stress, bottom sludge buildup, and rain overflow to a weighed harvest.
6. **Kumbung Jamur Merang Mini di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact insulated backyard *Volvariella volvacea* straw-mushroom shed solving bed pasteurization heat, rapid dry-out humidity loss, direct draft chilling, and pest-mite entry to a weighed button-stage harvest.
7. **Kandang Penangkaran Burung Kenari di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a sheltered backyard canary (*Serinus canaria*) breeding rack with visual pairing divider, woven nest cup, ant-moat stand legs, rain-draft curtain, cuttlebone calcium grit, and weaned fledgling harvest.
8. **Kolam Keong Tutut / Sawah di Halaman** (*Backyard ponds*)
   - *Brief:* Build a shallow terraced backyard pond for edible paddy snails (*Pila ampullacea*) solving climb-out escapes with perimeter mesh, forage balance, midday overheating, heavy rain washout, and clean purging before weighed harvest.
9. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*)
   - *Brief:* Build a deep raised trench bed for perennial green asparagus spears with sandy broken-brick drainage base, stepped hilling mulch, wind-staking ferns, and staggered weighed spear harvest.
10. **Kolam Selada Air Mengalir Bertingkat di Halaman** (*Related backyard builds*)
    - *Brief:* Build a gentle recirculating stepped-tray watercress (*Nasturtium officinale*) backyard bed solving stagnant-water yellowing, midday leaf wilt, nutrient drop, caterpillar damage, and rain dilution to a bundled fresh harvest.

**Why Candidate #1 wins:** Rotates cleanly back into ***Backyard ponds*** (the board's aquaculture core) after 4 consecutive non-pond productions, has **0** overlap across all 51 board entries and active claims, introduces a visually unmistakable circular wiremesh pond + suspended vertical multi-tier netting shelter cutaway + long royal-blue pincered *udang galah* silhouette, and anchors every round in verified FAO & Indonesian university aquaculture research.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Unroll a circular wiremesh steel ring and marine-teal tarpaulin liner in a bare sunlit yard corner, fill with water, and release 100 juvenile *udang galah* onto the flat bare floor (`C1`) → after 3 days, dozens of prawns vanish leaving severed blue pincers.
2. **Round 1 (`s02`):** Bare shelterless floor leaves freshly molted soft-shelled prawns exposed to cannibalism (`C1`) → hang 3-tier vertical dark-green netting shelters (*jaring shelter bertingkat*) across the water column → prawns spread across tiers and hide safely.
3. **Round 2 (`s03`):** Pre-dawn bottom dissolved oxygen drops, driving prawns to crawl sluggishly up the pond rim (`C2`) → switch on a dual air-stone aerator pumping fine bubble columns → prawns drop back down active.
4. **Round 3 (`s04`):** Direct midday sun overheats the shallow circular pond, stressing prawns (`C3`) → erect 4 bamboo posts and stretch `65%` *paranet* shade net overhead → dappled light cools the water back to comfort range.
5. **Round 4 (`s05`):** Month 2 prawns turn sluggish with soft rubbery shells from low dissolved calcium (`C4`) → dissolve measured agricultural dolomite lime (*kapur dolomit*) across the pond → new shells calcify glossy and firm.
6. **Round 5 (`s06`):** Heavy tropical rain lifts the waterline up to the wiremesh rim (`C5`) → install a fine-screened PVC overflow pipe below the rim → excess rainwater exits cleanly while all prawns stay safe.
7. **Round 6 (`s07`):** Sinking pellet remnants and shed molt shells decompose into murky bottom sludge and ammonia (`C6`) → connect a central bottom drain pipe with an external ball valve routed to the side garden bed → sludge flushes cleanly, water clears.
8. **Round 7 (`s08`):** Month 3 dominant **Blue-Claw** males (*jantan capit biru*) hog feed and suppress smaller prawns (`C7`) → lower a square mesh feeding tray (*jaring anco*) and selectively scoop out dominant blue-claw males (*sortir capit biru*) into a side holding tub → remaining prawns grow evenly.
9. **Stable system (`s09`):** Continuous wide tracking shot across passing rain and sun showing all 7 improvements working in concert on the same backyard circular prawn pond.
10. **Monetization (`s10`):** Weigh conservative `3 kg` first harvest (`C8`) beside the pond with world-anchored price tag `3 kg × Rp120.000 ≈ Rp360.000` (`estimasi pengepul / Des 2026`, conservative lower end of `Rp110.000–Rp150.000/kg` collector range `C9`, gross estimate only).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-murai-batu-halaman`: `pasang`/`lalu`; `corong-tetas-bibit-nila`: `bentangkan`/`kemudian`; `kolam-koi-filter-samping`: `plester`/`kemudian`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Circular Wiremesh Tarp Pond & Day-3 Severed Pincers (`lingkarkan` / `begitu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare yard soil, rolled wiremesh steel ring, and folded liner (`0.25 s` assembly), Sentence 1 ends cleanly at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the molting-cannibalism cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Bikin Kolam Udang Galah Shelter Bertingkat di Halaman* · Opening cover (`<= 4` words): `UDANG GALAH` / `PANEN 3 KG!` · T1 thumbnail: `LAHAN KOSONG` / `PANEN UDANG GALAH!`.
   - **Spoken opening (28 words; S1 = 18 words):**
     `"Kalo kamu lingkarkan terpal rangka besi, begitu kamu tebar seratus benih udang, kamu sudah punya kolam udang galah. Tapi tiga hari jalan, puluhan udangnya malah hilang tinggal capit."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with rolled wiremesh ring and folded liner; at `t = 0.25 s`, the 2-bone IK keeper unrolls and fastens the steel frame, drapes the marine-teal liner, fills water, and releases 100 juvenile prawns before Day-3 reveals sparse bottom and stray blue pincers.
   - **On-screen line:** `UDANG GALAH` / `PANEN 3 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 3 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Circular Tarpaulin Basin & Month-1 Soft Shells (`bentuk` / `besoknya`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `70 WORKABLE`).
   - **Spoken opening (28 words; S1 = 18 words):**
     `"Kalo kamu bentuk bak terpal bundar, besoknya kamu tebar seratus benih udang, kamu sudah punya kolam udang galah. Tapi seminggu jalan, banyak udang malah lemas cangkangnya lunak."`
   - **Assessment:** Strong standalone structure, but jumps past the immediate Day-3 territorial cannibalism bottleneck that visually motivates the episode's signature tiered vertical netting shelters.

3. **Option 3 — Wire Ring & Dawn Oxygen Crawl-Out (`gulung` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `59 WORKABLE`).
   - **Spoken opening (30 words; S1 = 20 words):**
     `"Kalo kamu gulung jaring kawat bundar, setelah itu kamu isi air dan benih udang, kamu sudah punya kolam udang galah. Tapi besok paginya, banyak udang malah naik merayap nyaris mati."`
   - **Assessment:** Longer 20-word Sentence 1 weakens opening brevity, and dawn low-oxygen crawl-out lands stronger in Round 2 immediately after the shelter structure is established.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`lingkarkan` / `begitu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.5 s`), completely fresh verb/connector rotation, `79 STRONG` contract gate score (`warnings: []`), and unmistakable curiosity hook (`"hilang tinggal capit"`) that flows directly into the signature multi-tier hanging shelter cutaway in `s02`.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `rehook_count: 2` at `s05` & `s07`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **238 words** counted by `episode_qa.py --stage script` (`236` space-separated tokens across 11 scenes `s01–s11`: `28 + 22 + 20 + 20 + 21 + 19 + 20 + 23 + 16 + 24 + 22`). `episode_qa.py --budget 230 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across prior `budidaya-di-halaman` episodes, `236–238` words predicts `~98.7–104.0 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~102.5–107.8 s` at 1×** (`~82.0–86.2 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 28-word 4-slot run, Frame 0 bare yard corner + rolled wiremesh steel ring & folded liner with `0.25 s` assembly, complementary 4-word cover `UDANG GALAH` / `PANEN 3 KG!`).
- **Story Loop telemetry:** Opening premature-build tension loop (`s01`) → 7 escalating single-cause rounds with explicit mid-script re-hooks (`s05` `Masuk bulan kedua, banyak udang malah lemas...`, `s07` `Masalahnya, sisa pakan...`) → weather-proof stability proof (`s09`) → weighed 3 kg gross harvest payoff (`s10`) → golden-dusk signature closing (`s11`).
- **Cold-read & POV continuity check:** Read all spoken narration straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`udangnya`, `Cangkang barunya`, `Airnya`, `Pertumbuhannya`, `shelter bertingkatnya`) resolves cleanly from its preceding noun; all 8 build/upgrade action verbs are unique (`lingkarkan`, `gantung`, `nyalakan`, `bangun`, `larutkan`, `pasang`, `sambungkan`, `turunkan`); every spoken number (`seratus`, `tiga`, `dua`, `kedua`, `ketiga`, `seratus dua puluh ribu`, `tiga ratus enam puluh ribu`) is spelled naturally for Indonesian TTS; zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard clay, rolled wiremesh steel ring & folded liner (`0.25 s` assembly) under `78 px` cover `UDANG GALAH` / `PANEN 3 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` depict wiremesh pond assembly, hanging 3-tier netting shelters, dawn air-stone bubbles, bamboo-paranet shade, dolomite calcium shell hardening, storm screened overflow, central bottom sludge drain to garden, *anco* tray + blue-claw male sorting, stable proof, 3 kg scale weighing, and dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate across boundaries (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: Circular wiremesh pond, hanging multi-tier shelters, macro molting prawn, blue-claw male sorting, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`lingkarkan` / `begitu` / `kolam udang galah` / `Tapi tiga hari jalan, puluhan udangnya malah hilang tinggal capit.`) starting on bare site & raw materials.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`19–23` words / `~8.2–9.2 s` each at 1×) across 7 distinct triggers (molting cannibalism, dawn low DO, midday heat, calcium deficiency soft-shell, heavy rain overflow, bottom feed/shell sludge, dominant blue-claw male bullying), with `"Tapi"` strictly in `s01` and varied natural transitions (`Dasar kolam polos`, `Besok subuhnya`, `Pas tengah hari`, `Masuk bulan kedua`, `Begitu hujan deras turun`, `Masalahnya`, `Masuk bulan ketiga`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete circular prawn pond coping across passing rain and midday sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs `3 kg` beside the finished pond with world-anchored price tag `3 kg × Rp120.000 ≈ Rp360.000` (`estimasi pengepul / Des 2026`, conservative lower bound of `C9`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished prawn pond + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`kolam-udang-galah-halaman`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`238` words counted / `236` tokens, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08`, `storyboard_lint.py --strict` **0 errors / 0 warnings**, `npx hyperframes lint` **0 errors / 0 warnings**, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [STORYBOARD.md](video/STORYBOARD.md) (11 frames, 11 stills, 36 change-over-time poses, [storyboard.png](video/boards/storyboard.png), separate T1 Before/After [thumbnail.png](exports/thumbnail.png)). Visual self-inspection caught and fixed six polish items before audio: anchored the *anco* lift cord overhead to the bamboo pergola beam, layered the pergola posts behind the keeper across `s04–s11`, drew crisp front braided scale ropes on `s10`, fixed CSS margin collapse on `#s10-tag` so the string hangs visibly from the overhang nail `(324, 241)`, dynamically scaled `s10` left-pond shelters/air-stones/overflow clear of the keeper, and detailed Frame 0's coiled wiremesh + folded tarp.
- `audio`: complete (`2026-12-08`) — Fish Audio **Liam** (`provider: fish_audio`, `tts_transport: fish_audio_api`, `voice_id: f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `tts_model: s3-pro-free`, `request_sha256: 2d813db2baee300e8fd674acea37f3433af2148f55799c392c06aebe3c7c46a6`). Raw recording `102.008 s` (`238` words) natively listened to by agent (`listening: agent`, `0` spoken tags, `0` mispronunciations, `0` clipped edges); aligned via Colab GPU `Wav2Vec2 CTC` (`indonesian-nlp/wav2vec2-large-xlsr-indonesian`, `similarity: 0.9528`; verified audit override recorded in `timings-aligned.json` for `align_narration._consume_id_number` parsing `"seratus dua puluh ribu"` as `#num:102000` and `"tiga ratus enam puluh ribu"` as `#num:306000` while raw Whisper transcript & native listening confirmed exact `"120 ribu"`, `"360 ribu"`, and `"ke 3"`). Acoustically placed via `audio_boundaries.py` onto 10 verified quiet seams (`>= 80 ms` margin each side at 30 fps) and normalized once post-splice to `-16 LUFS / -2 dBTP` (`assets/audio/narration-placed.wav`), quantized to **`108.667 s` at 1×** (`86.933 s` delivered at `1.25×`, `s10` tag `drop=2.120s`, `price=4.244s`, `total=7.055s`, hold `3.112s >= 3.0s`). `bgm: none`; `sfx: use` upgraded in Pass 2 to **67** frame-locked organic board cues across 15 assets (`sound_design.json`, `STORYBOARD.md` synced to measured timings with `storyboard_lint.py --strict` `0 errors / 0 warnings`).
- `production`: complete (`2026-12-08`) — Two review passes completed. Pass 1 Independent Film Jury (`research` subagent `91af1d7cfc5f84b01da12ed43400df4f`) returned `REVISE BEFORE DELIVERY`, flagging 5 P0 blockers (`s06`/`s09` invisible rain, `s10` omitted upgrades & blank paper tag gap, `s10`/`s11` tail dead-air + `s06` 330 ms rain gap, late-`s11` closing verification) and an `s10` `wow_upgrade`. Pass 2 implemented every fix in `udang-world.js`, `build_project.py`, `place_audio.py`, and `build_sound_design.py`, re-captured `boards/storyboard.png`, `exports/thumbnail.png` (`LAHAN KOSONG / PANEN 3KG!`), Pass-2 review sheets, and dedicated `s10` progression & late-`s11` closing strips (`review-s10-progression.jpg`, `review-closing.jpg`), and passed `npx hyperframes check` (`0` errors / `0` warnings across all 6 categories) and `dom_lint.py` (`0` G5 fails, `0` warnings, `0` readcheck fails).
- `verification`: complete (`2026-12-08`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`) — Rendered 30 fps 1× draft proof on Colab T4 (`video/verification/proof.mp4`, `68.7 MB`, `108.667 s`, `export_sha256: 4a42d2a71bb89ec16ff9dcf1769cfb2f22b0d9b8a7b69bcdb459f795ac38b827`), verified `audio_boundaries.py --export` (`10/10` boundaries at `-200.0 dBFS`) and `sound_design.py --export` (`67/67` cues at `0.0 s` offset, `median_vocal_band_snr_db: 28.38 dB`, `longest_severe_masking_s: 0.0 s`), listened natively to `proof-audio.mp3` (`listening: agent`), and obtained **`PASS FOR DELIVERY`** from fresh-context Independent Film Jury Pass 2 (`research` subagent `8e757b632e2e2ea35e57e7504b832f22`, `19/19` judged rules `[pass]`, `0` open P0s, mean **`8.21 / 10`**, all 7 rubric dimensions `7.6–8.6 / 10`, `weakest_shot: s03`, recorded in [REVIEW.md](video/REVIEW.md), `composition_sha256: 2defad776c42ca883d272b5dce5252e745b3cb9f7641961f6a473a29b36c15e4`).
- `export`: complete (`2026-12-08`, `episode_qa.py --stage export` **passed**, `disclose: []`) — Rendered `24 fps` CRF-16 `1×` master (`video/verification/master-24fps.mp4`, `71.15 MB`, `108.667 s`, `sha256: c069e9f89bb5e180ae363e6d122aac16dfab67a7742bd25e8b702e5fe4969027`, local 2D fallback after transient Colab 503 capacity window; confirmed `Active assignments: 0` via `colab_runner.py down` & `status`), verified `10/10` boundaries and `67/67` SFX cues on the 1× master, retimed 1:1 frame-exact (`setpts=0.8*PTS`, `30 fps`, `2,608` frames = **`86.933 s`**, H.264 High `yuv420p` BT.709 `+faststart`) with pitch-kept `atempo=1.25` + two-pass linear EBU R128 loudnorm into **`-14.03 LUFS`** / **`-2.28 dBTP`** (LRA `3.30 LU`, AAC `192k` `48 kHz` stereo) -> [kolam-udang-galah-halaman-1.25x.mp4](exports/kolam-udang-galah-halaman-1.25x.mp4) (`45,515,607` bytes / `43.41 MB`, `sha256: 54d8ee85d75f9765be194d2f8b1015b8e9b6cd36a3352ead45c7c4b6524c89ed`) + sidecar [kolam-udang-galah-halaman-1.25x.srt](exports/kolam-udang-galah-halaman-1.25x.srt) (`45` cues, `3,113` bytes, `sha256: 3192a54065935f9de49cae8de9c3423502aef159ab163b9f721f9bce3d1636d0`) + standalone T1 Before/After [thumbnail.png](exports/thumbnail.png) (`429,842` bytes / `0.41 MB`, `sha256: 5ce05b3bbee5decbefe93afb0dfc913d3d811ae97bbe17d423a5b18e62b46a7b`). Inspected decoded export frames (`export-decoded-strip.jpg`) and listened natively to final 1.25× audio (`export-1.25x-audio.mp3`).
- `content_package`: complete (`2026-12-08`, `episode_qa.py --stage package` **passed**, `disclose: []`, `warnings: []`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) shared across Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman`. Recommended title **`100 Benih Udang Galah di Halaman: Cara Cegah Saling Mangsa`** (`58 chars`, `100/100` score, `0%` overlap with 4-word cover `LAHAN KOSONG PANEN 3KG!`, `3/3` Search Test queries at `1.0` primary coverage, `voice-guardrails: clean`, `affiliate: off`).
- `drive_upload`: complete (`2026-12-08T19:35:31Z`, `gdrive.py sync kolam-udang-galah-halaman` exit `0`, `status: ok`, `env_source: doppler`, `4/4` files uploaded & MD5-verified):
  - **Google Drive folder:** <https://drive.google.com/drive/folders/1BAAopd_G3vO-JFV8dX7bE20aqe9vh6jV> (`folder_id: 1BAAopd_G3vO-JFV8dX7bE20aqe9vh6jV`, `remote_path: budidaya-di-halaman/kolam-udang-galah-halaman`)
  - `kolam-udang-galah-halaman-1.25x.mp4` (`45,515,607` bytes, MD5 `de3b187c865055876972692e6a582a20`, `file_id: 10o2LwfJwBxZtoguHS-VL0Nc8SHma0CKz`)
  - `kolam-udang-galah-halaman-1.25x.srt` (`3,113` bytes, MD5 `23732162f21042f3605a0f3173826bca`, `file_id: 1Dd5XR-KjXVXQYaMJiZdMEq09xZTrHibP`)
  - `thumbnail.png` (`429,842` bytes, MD5 `4942b9eb5ed9f25a6c286c64032e804d`, `file_id: 19x-TMd_77ZuGGXvrc7IHD9rPdKc5ofXl`)
  - `CONTENT_PACKAGE.md` (`9,008` bytes, MD5 `031f76efb340ac50ca7e4c0e92c0cda2`, `file_id: 1u3TcMwUuigJZj55_J0Sqogz8_-tVOARp`)

## Next action

- Complete — ready for manual publishing to Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`) from the verified Google Drive deliverables folder (<https://drive.google.com/drive/folders/1BAAopd_G3vO-JFV8dX7bE20aqe9vh6jV>), and review/merge the narrow Git archive PR (`feat/kolam-udang-galah-halaman` → `main`).

## Revision 14 Packaging & Thumbnail Refresh (`2026-12-09`)

- **Scope:** Updated standalone thumbnail (`exports/thumbnail.png`), `CONTENT_PACKAGE.md`, and packaging/thumbnail rules in `CONTRACT.json` to board `budidaya-di-halaman` Revision 14 (`editorial v12 / visual v7`); existing delivered `v1` video `.mp4` and `.srt` remain untouched.
- **Thumbnail D (Visual v7 — X-Ray Secret Spotlight):** Full-width bright sunlit 2.5D circular wiremesh *udang galah* pond cutaway inside `1:1` safe crop, headline **`KOLAM UDANG` / `PANEN 3 KG!`** (`#FFF9E8` / `#FFD44D`), dashed yellow spotlight ring + curved arrow + `JARING INI!` pill locking onto the right-center 3-tier vertical dark-green netting shelter with royal-blue-clawed prawns (`1080 × 1920`, `787,220` B, MD5 `1b2e6e481614e58edd17a825ac5787b0`, SHA-256 `063a03ca9849f737b4452f646e33668aa84bfad0dff3ff267688c76661e80276`).
- **Content package (T-1 CAPSLOCK + D-3 Relatable Pain):** Recommended title `100 BENIH UDANG GALAH TINGGAL CAPIT? PASANG SHELTER 3 LAPIS!` (`60` chars, `100/100`, `25%` cover overlap, `3/3` Search Test queries passed), D-3 caption (`affiliate: off`), and quick-spec `Pinned Comment`.
- **Verification:** `episode_qa.py --stage package` **`passed`** (`disclose: []`, `warnings: []`).
- **Google Drive in-place re-sync (`2026-12-09T02:32:58Z`, `status: ok`, `updated: 2`):**
  - Folder: https://drive.google.com/drive/folders/1BAAopd_G3vO-JFV8dX7bE20aqe9vh6jV (`remote_path: budidaya-di-halaman/kolam-udang-galah-halaman`)
  - `thumbnail.png` (`787,220` B, MD5 `1b2e6e481614e58edd17a825ac5787b0`, `file_id: 19x-TMd_77ZuGGXvrc7IHD9rPdKc5ofXl`, `updated`)
  - `CONTENT_PACKAGE.md` (`9,366` B, MD5 `88104afab1be3397e93a32fdbcc75e3d`, `file_id: 1u3TcMwUuigJZj55_J0Sqogz8_-tVOARp`, `updated`)
