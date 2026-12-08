# Bikin Kandang Pagupon Merpati Bertingkat di Halaman

## Brief

- **Slug:** `kandang-pagupon-merpati-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Kandang Pagupon Merpati Bertingkat di Halaman** (*Hatchery and stock* pillar rotation).
- **Pillar rotation & insights alignment:** Checked all 49 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), local folders, `origin/main`, open GitHub PRs (`gh pr list --state open`: #99 `kolam-ikan-sidat-halaman`, #101 `tabulampot-jambu-kristal-halaman`, plus #100 on `lines-of-power`), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers are iconic elevated architectural bird/animal builds like `rumah-walet-mini-halaman` `145.5×` FB / `946k` views, `kandang-kelinci-pisah-urin` `55.9×` FB / `365k` views, `menara-cabai-poros-kompos` `48.9×` IG / `197k` views, `kandang-panggung-ayam-kampung` `29.8×` FB / `195k` views, and `stup-lebah-klanceng-halaman` `6.98×` FB / `81.8%` 3 s IG hold). Rotates cleanly back into ***Hatchery and stock*** after four consecutive runs outside it (`para-para-anggur-halaman`, `kolam-ikan-sidat-halaman`, `tabulampot-jambu-kristal-halaman`, and active claim `rak-toples-kroto-halaman`).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "merpati"` and `--check "pagupon"` returned **0** matches (`warnings: []`) across all 49 Turso DB entries, 2 untracked non-board local folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, and open PRs. Completely distinct in structure, species, and mechanics from `kandang-murai-batu-halaman` (ground walk-in wire songbird aviary) and `rumah-walet-mini-halaman` (masonry swiftlet tower): zero episodes cover domestic pigeons (*Columba livia domestica*), stilted multi-tier wooden *pagupon* lofts, front wire settling cages for homing orientation, conical sheet-metal stilt rat guards, hinged one-way bob-wire trap doors, pigeon mineral grit cups, or slatted sand-tray + outdoor bath hygiene.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Gross local market harvest estimate only (`estimasi pasar lokal / Agt 2026`, conservative lower bound of `Rp35.000–Rp50.000/ekor` for local *piyik merpati*); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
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

Evaluated internally under `--topic=auto` after inspecting `insights.py brief --board budidaya-di-halaman`, all 49 board rows in Turso, local folders, `origin/main`, and open PRs (`#99`, `#101`):

1. **Kandang Pagupon Merpati Bertingkat di Halaman (`kandang-pagupon-merpati-halaman`) — [RECOMMENDED & SELECTED]** (*Hatchery and stock*)
   - *Brief:* Build an elevated stilted two-tier wooden pigeon breeding loft (*kandang pagupon merpati bertingkat*, *Columba livia domestica*) from raw timber stilts and planks—solving unsettled homing escape with a removable front wire settling cage, territorial pecking with divided pair cubbies and clay nest bowls, climbing night rats with flared conical galvanized sheet-metal rat guards on all four stilts, dusk wandering and cat ambush with a hinged one-way bob-wire entrance door, driving rain and humid respiratory stress with a wide-eave pitched roof and top ridge vent, fragile eggshells with a hanging crushed-shell mineral grit cup, and wet ammonia droppings/mites with slatted floors over slide-out sand trays plus an outdoor shallow bath pan, through to the first counted batch of 6 weaned *piyik merpati*.
2. **Rak Talang Stroberi Bertingkat di Halaman** (*Related backyard builds*)
   - *Brief:* Build a terraced A-frame PVC gutter rack for backyard strawberries (*Fragaria × ananassa*) solving wet root rot, soil-bruised berries, runner drain, midday heat stress, rain splash fungus, and pest pecking to a weighed punnet harvest.
3. **Kolam Ikan Betok (Papuyu) Anti-Panjat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a framed yard pond for climbing perch (*Anabas testudineus*) using smooth inward rain-night overland escape baffles, floating shade, screened overflow, and bottom sludge drain.
4. **Kolam Udang Galah Shelter Bertingkat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a framed backyard giant freshwater prawn (*Macrobrachium rosenbergii*) pond using suspended vertical net hides curbing molting cannibalism, aeration, calcium buffer, and selective bull-male grading.
5. **Kandang Panggung Kambing Mini Dua Ekor di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact elevated slatted two-stall yard goat pen with external slotted feed bunk (*palungan*), angled manure-urine separation chute, wide rain eaves, and mineral lick block.
6. **Kolam Bak Azolla Microphylla Bertingkat di Halaman** (*Feed and harvest*)
   - *Brief:* Build shallow framed tarpaulin trays growing high-protein floating *Azolla microphylla* for backyard poultry/fish feed, solving sun scorch, nutrient crash, rain washout, and webworm pests.
7. **Kolam Ikan Bawal Air Tawar di Halaman** (*Backyard ponds*)
   - *Brief:* Build a backyard framed pond for freshwater pomfret (*Colossoma macropomum*) addressing netting-bite escapes, water quality, aeration, rain overflow, and feeding rings.
8. **Tiang Panjat Buah Naga Merah di Halaman** (*Related backyard builds*)
   - *Brief:* Build a concrete pillar + recycled tire crown support for backyard red dragon fruit (*Hylocereus polyrhizus*) solving root waterlogging, stem sunburn, fruit-fly stings, and canopy crowding.
9. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*)
   - *Brief:* Build a deep raised sandy-drainage trench bed for perennial green asparagus spears with hilling mulch, wind-staking ferns, and staggered spear harvest.
10. **Kolam Keong Sawah (Tutut) Air Mengalir di Halaman** (*Backyard ponds*)
    - *Brief:* Build a stepped shallow recirculating mud-sand backyard basin for edible pond snails (*Pila ampullacea*) solving stagnant water odor, escape rims, sun heat, and clean purge harvest.

**Why Candidate #1 wins:** Rotates cleanly back into ***Hatchery and stock*** after four non-hatchery runs (`para-para-anggur`, `kolam-ikan-sidat`, `tabulampot-jambu-kristal`, and active `rak-toples-kroto`), has **0** overlap across all 49 board episodes and open PRs, aligns directly with the board's #1 and #3 all-time high-retention elevated wooden animal/bird structure archetypes (`rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `kandang-panggung-ayam-kampung` `29.8×` FB), delivers an instantly recognizable tall stilted wooden *pagupon* silhouette with gleaming conical metal rat guards and swinging one-way bob wires in 2.5D cut-paper diorama, and grounds every single mechanical/biological step in primary avian extension & ornithology sources (`SOURCES.md` `C1–C9`).

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Nail a bare wooden *pagupon* box onto four timber posts in a bare yard corner and release 3 pairs of young pigeons (*merpati muda*) (`C1`) → next morning, all six unsettled young pigeons fly off and scatter away.
2. **Round 1 (`s02`):** Unsettled young birds do not recognize their new home yet (`C1`) → clip a removable front wire settling cage (*kandang kawat adaptasi*) onto the landing deck for two weeks with inside feeding → once opened, they circle the yard and glide straight back home.
3. **Round 2 (`s03`):** Week 2 territorial pecking inside the undivided box (`C2`) → divide the loft with wooden pair cubbies (*sekat kamar*) + front lip and terracotta clay nest bowls (*mangkuk sarang*) with dry straw → all three pairs settle calmly and incubate 2 eggs each.
4. **Round 3 (`s04`):** Nighttime yard rat climbs bare wooden stilts targeting eggs (`C3`) → wrap flared conical galvanized sheet-metal rat guards (*corong seng licin*) midway up all four stilts → climbing rats slide straight back down.
5. **Round 4 (`s05`):** Afternoon returning pigeons wander back out at dusk into cat ambush (`C4`) → mount hinged one-way bob-wire trap rods (*pintu kawat ayun satu arah*) seated in bottom stop grooves → returning birds push cleanly inward while staying safely secured inside.
6. **Round 5 (`s06`):** Driving tropical rain wets cubbies and traps damp air risking respiratory stress (`C5`) → add wide-eave pitched terracotta roof (*atap miring lebar*) with screened top ridge ventilation → rain sheds off eaves while warm humid air vents out the top.
7. **Round 6 (`s07`):** Grain-only diet produces thin fragile eggshells cracking in the nest (`C6`) → hang a covered mineral grit cup (*wadah grit*) filled with crushed marine oyster shell and red brick crumbs → firm thick-shelled eggs hatch cleanly into yellow-down squabs.
8. **Round 7 (`s08`):** Week 3 caked damp droppings release ammonia and feather dust/mites irritate birds (`C7`) → retrofit removable slatted floor grates over slide-out dry-sand trays (*laci pasir kering*) plus a shallow outdoor bath pan (*bak mandi luar*) → loft stays bone-dry, clean, and odor-free.
9. **Stable system (`s09`):** Continuous wide tracking shot across passing rain and sun showing all 7 improvements working in concert on the same stilted backyard *pagupon*.
10. **Monetization (`s10`):** Count first synchronized weaned batch of `6 ekor` plump 4-week *piyik merpati* (`C8`, 3 pairs × 2 squabs) beside the finished *pagupon* with world-anchored price tag `6 ekor × Rp35.000 ≈ Rp210.000` (`estimasi pasar lokal / Agt 2026`, conservative lower bound of `Rp35.000–Rp50.000/ekor` range `C9`, gross estimate only).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-murai-batu-halaman`: `pasang`/`lalu`; `corong-tetas-bibit-nila`: `bentangkan`/`kemudian`; `kolam-koi-filter-samping`: `plester`/`kemudian`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Bare Timber Posts, Pagupon Box & Next-Morning Escape (`paku` / `begitu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare yard soil, stacked raw timber stilts and planks (`0.25 s` stilt/box nailing), Sentence 1 ends crisply at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the homing/settling cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Bikin Kandang Pagupon Merpati Bertingkat di Halaman* · Opening cover (`<= 4` words): `PAGUPON MERPATI` / `PANEN 6 EKOR!` · T1 thumbnail: `TIANG KOSONG` / `PAGUPON MERPATI!`.
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu paku kotak papan di tiang, begitu kamu lepas tiga pasang merpati, kamu sudah punya pagupon merpati. Tapi besok paginya, enam merpati muda malah terbang kabur."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw timber posts and planks; at `t = 0.25 s`, articulated 2-bone IK keeper drives four stilts and nails the open *pagupon* box on top, releases three pairs of young pigeons, then next morning all six burst off the ledge and vanish into the sky.
   - **On-screen line:** `PAGUPON MERPATI` / `PANEN 6 EKOR!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 6 EKOR!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Erect Four Stilts & Same-Day Scatter (`dirikan` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `63 WORKABLE`, 20-word Sentence 1).
   - **Spoken opening (28 words; S1 = 20 words):**
     `"Kalo kamu dirikan empat tiang kotak papan, setelah itu kamu isi tiga pasang merpati muda, kamu sudah punya pagupon merpati. Tapi besok paginya, semuanya malah terbang pergi hilang."`
   - **Assessment:** Clean verb/connector rotation, but 20-word Sentence 1 is 2 words longer than Option 1 and `"terbang pergi hilang"` feels slightly redundant compared to `"enam merpati muda malah terbang kabur"`.

3. **Option 3 — Timber Box & First-Night Rat Raid (`sambung` / `habis itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `54 WEAK`, 20-word Sentence 1).
   - **Spoken opening (28 words; S1 = 20 words):**
     `"Kalo kamu sambung kotak papan di empat tiang, habis itu kamu masukkan tiga pasang merpati, kamu sudah punya pagupon merpati. Tapi malam pertama, tikus naik merusak sarang telur."`
   - **Assessment:** Skips the instantly universal Indonesian pigeon-homing escape mistake on Day 1 and prematurely mentions eggs on Night 1 before pairs have even bonded or nested.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`paku` / `begitu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.5 s`), clean verb/connector rotation, `79 STRONG` contract gate score (`warnings: []`), biological accuracy (explicitly specifying `enam merpati muda` for homing orientation), and tight chronological flow from settling cage → cubbies → stilt rat guards → one-way bob-wire trap → ventilated rain roof → mineral grit → slatted sand trays & bath pan → 6 weaned *piyik*.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `story_loop: 11 narrated scenes / 9 interior / contrast=true / urgency_clock=true / concrete_proof=true`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **231 words** (`episode_qa.py --stage script`) across 11 scenes (`s01–s11`: `27 + 20 + 21 + 19 + 20 + 20 + 21 + 21 + 15 + 25 + 22`). `episode_qa.py --budget 234 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across `para-para-anggur-halaman`, `corong-tetas-bibit-nila`, and `kandang-murai-batu-halaman`, `231` words predicts `~96.7–101.8 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~100.5–105.6 s` at 1×** (`~80.4–84.5 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 27-word 4-slot run, Frame 0 raw timber stilts & planks + `0.25 s` post/box nailing, complementary 4-word cover `PAGUPON MERPATI` / `PANEN 6 EKOR!`).
- **Cold-read & POV continuity check:** Read all 231 spoken words straight through without headings or visual cues. `"kamu"` resolves consistently to the sole backyard builder/keeper; every pronoun (`mereka`, `Tikusnya`, `cangkangnya`, `Telurnya`) resolves directly from its preceding noun; all 8 build/upgrade verbs rotate cleanly (`paku`, `pasang`, `bagi`, `lilitkan`, `tambah`, `tutup`, `gantung`, `ganti`); all spoken numbers (`tiga`, `enam`, `dua`, `empat`, `tiga puluh lima ribu`, `dua ratus sepuluh ribu`) are spelled out naturally for Indonesian TTS; zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard soil & raw timber posts/planks (`0.25 s` assembly) under `78 px` cover `PAGUPON MERPATI` / `PANEN 6 EKOR!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show post/box nailing, wire settling cage, cubby partitions + clay nest bowls, conical metal stilt rat guards, one-way bob-wire trap, wide-eave ventilated roof, hanging mineral grit cup, slatted sand-tray + outdoor bath, stable proof, 6-squab counting, and dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate cleanly across boundaries (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: Stilted *pagupon*, macro cubby/bob-wire/grit cutaways, stilt baffles, counting basket, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`paku` / `begitu` / `pagupon merpati` / `Tapi besok paginya, enam merpati muda malah terbang kabur.`) starting on raw posts and planks.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`19–21` words / `~8.4–9.2 s` each at 1×) across 7 distinct triggers (homing escape, territorial pecking, climbing night rats, dusk cat ambush, driving rain/humidity, mineral-deficient thin eggshells, wet ammonia droppings/mites), with `"Tapi"` only in `s01` and smooth varied transitions (`Merpati baru`, `Dua minggu jalan`, `Suatu malam`, `Pas sore pulang`, `Begitu hujan deras turun`, `Giliran induk bertelur`, `Masuk minggu ketiga`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete stilted *pagupon* coping across passing rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` counts `6 ekor` weaned *piyik* beside the finished *pagupon* with world-anchored price tag `6 ekor × Rp35.000 ≈ Rp210.000` (`estimasi pasar lokal / Agt 2026`, conservative lower bound of `C9`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished *pagupon* + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`kandang-pagupon-merpati-halaman`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`231` words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08`, `storyboard_lint.py --strict` **passed** `0 errors / 0 warnings`, `episode_qa.py --stage storyboard` **passed** `disclose: []`) — HyperFrames initialized in [video/](video/), Visual v6 renderer [pagupon-world.js](video/assets/js/pagupon-world.js) (including 84%-width `s07` macro grit/egg/squab cubby cutaway, rain turf clipping, staggered `s01` posts, caption-safe deep clay clearance across all 11 scenes), [STORYBOARD.md](video/STORYBOARD.md), [storyboard.png](video/boards/storyboard.png) (`47` verified stills & poses, `0` broken), and standalone T1 Before/After [thumbnail.png](exports/thumbnail.png) (`TIANG KOSONG` / `PAGUPON MERPATI!`).
- `audio`: complete (`2026-12-08`, `narration.py` **ready**, `audio_boundaries.py` **passed** `10/10` boundaries, `sound_design.py --check` **passed** `56/56` cues, `storyboard_lint.py --strict` **passed** `0 errors / 0 warnings`) — `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`), single-take `96.39 s` raw speech natively listened (zero leaked delivery tags, clean Indonesian pronunciation), aligned via `align_narration.py` (`ctc_wav2vec2_forced`, `231` words, `similarity: 0.918`, `tags_spoken: 0`, `clipped_edges: 0`, 3 Whisper formatting quirks `ke-3`/`35 ribu`/`210 ribu` verified verbatim by native listening), placed on measured quiet 30 fps boundaries (`102.167 s` at 1× → `81.733 s` delivered at `1.25×`, normalized once to `-14.2 LUFS / -1.5 dBTP`), reconciled into [STORYBOARD.md](video/STORYBOARD.md), and dressed with `56` organic backyard SFX cues (`bgm: none`).
- `verification`: complete (`2026-12-08`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`) — `composition_sha256: 7497d310275c07d8715aaba68b59c5dc668a68545ad6f74ddcdc0d88ccd02112`; `hyperframes check video --json` `ok: true`; `dom_lint.py` `passed` (`0` G5/readcheck fails); `audio_boundaries.py --export proof.mp4` `passed` (`10/10`); `sound_design.py --export proof.mp4` `passed` (`56/56`, `30.89 dB` median vocal SNR, `0.0 s` severe masking); `fingerprint` (`102.17 s`, `0.2 s` first motion, `0.0 s` max static); author + 4 fresh-context Independent Film Jury subagent passes (`Pass 4: PASS FOR DELIVERY`, all 7 rubric dimensions `7.9–8.6/10`, `19/19` rules passed, `0` P0 blockers) recorded in [REVIEW.md](video/REVIEW.md).
- `export`: complete (`2026-12-08`, `episode_qa.py --stage export` **passed**, `disclose: []`) — `24 fps` 1× high-quality master (`video/verification/master-24fps.mp4`, `52.1 MB`, `2,452` frames) rendered on Colab CPU (`ce-cpu` torn down immediately afterward: `Active assignments: 0`), verified (`audio_boundaries: passed`, `sound_design: passed` `30.89 dB` SNR), retimed 1:1 to `30 fps` `1.25×` with two-pass linear loudnorm via `video/retime_delivery.py deliver` → `exports/kandang-pagupon-merpati-halaman-1.25x.mp4` (`1080×1920`, H.264 High `yuv420p bt709`, `30 fps`, `2,452` frames, `81.733 s`, AAC `188 kbps` 48 kHz stereo, **`-14.01 LUFS` / `-2.97 dBTP`**, `26,381,599 B`, MD5 `605a1f8a657993b7c29ae96edd759afe`), `exports/kandang-pagupon-merpati-halaman-1.25x.srt` (`42` cues, `2,909 B`, MD5 `5c96f2024c4a6476b907bf170f6f8734`), and standalone T1 Before/After [thumbnail.png](exports/thumbnail.png) (`396,713 B`, MD5 `3e1f5d5385d969ec93d64efa95a6f52e`); delivered contact sheets (`d-sheet-1.jpg`, `d-sheet-2.jpg`) inspected visually and `delivered-audio.mp3` listened natively.
- `content_package`: complete (`2026-12-08`, `package_lint.py` **passed** `100/100` title & `3/3` search queries, `episode_qa.py --stage package` **passed**, `disclose: []`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (shared Indonesian copy for Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman`, recommended title `7 Perbaikan Kandang Merpati Bertingkat di Halaman Anti Tikus`, `1,580`-char caption with `110`-char opening line & `5` hashtags, `estimasi pasar lokal Agt 2026`, zero profit/payback claims).
- `drive_upload`: complete (`2026-12-08T16:34:42Z`, `gdrive.py sync kandang-pagupon-merpati-halaman` **ok**, `4/4` uploaded) — synced to Google Drive `budidaya-di-halaman/kandang-pagupon-merpati-halaman` (`folder_id: 1TD5H9TBwinQkoZUxFtdD57LKHixyhBz4`, [Google Drive folder](https://drive.google.com/drive/folders/1TD5H9TBwinQkoZUxFtdD57LKHixyhBz4)):
  - `kandang-pagupon-merpati-halaman-1.25x.mp4` (`26,381,599 B`, MD5 `605a1f8a657993b7c29ae96edd759afe`, Drive ID `1H9GwiHxr05y--CB3CDB32I3GFIMAruov`)
  - `kandang-pagupon-merpati-halaman-1.25x.srt` (`2,909 B`, MD5 `5c96f2024c4a6476b907bf170f6f8734`, Drive ID `1v3S2it2nkKUd5YO-69qDWEX1V8sFjWa6`)
  - `thumbnail.png` (`396,713 B`, MD5 `3e1f5d5385d969ec93d64efa95a6f52e`, Drive ID `1jGLi1X2NqhRb502hQ4lMCuhoQKzdQOjN`)
  - `CONTENT_PACKAGE.md` (`5,804 B`, MD5 `9b242165169ecd1926a5980301239f0e`, Drive ID `1Rjx2aTzhXyEuRcfXC1ug8kB-SlhHdxRO`)

## Next action

- Manual social platform upload (Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman`) from the synced Google Drive deliverables folder using [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) and [thumbnail.png](exports/thumbnail.png).

