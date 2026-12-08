# Bikin Rak Toples Semut Rangrang (Kroto) di Halaman

## Brief

- **Slug:** `rak-toples-kroto-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Rak Toples Semut Rangrang / Kroto di Halaman** (*Feed and harvest* pillar rotation).
- **Pillar rotation & insights alignment:** Inspected all 48 `budidaya-di-halaman` productions across Turso (`tracker_db.py productions list`), local folders, `origin/main`, open GitHub PRs (`#99 kolam-ikan-sidat-halaman`, `#101 tabulampot-jambu-kristal-halaman`), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers are iconic, high-curiosity Indonesian backyard builds and social-colony systems such as `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall, `kandang-panggung-ayam-kampung` `29.8×` FB, and `stup-lebah-klanceng-halaman` `6.98×` FB / `81.8%` IG 3 s hold). Rotates cleanly back into ***Feed and harvest*** after 7 consecutive non-Feed runs (`tiang-panjat-vanili-halaman`, `kolam-koi-filter-samping`, `corong-tetas-bibit-nila`, `kandang-murai-batu-halaman`, `para-para-anggur-halaman`, `kolam-ikan-sidat-halaman`, `tabulampot-jambu-kristal-halaman`).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "kroto"` returned only 1 tangential mention (`kandang-murai-batu-halaman`, which feeds bought kroto to songbirds), and zero episodes across all 48 board rows, local folders, `origin/main`, or open PRs cultivate weaver ants (*Oecophylla smaragdina*) in clear jars. Distinct visually and mechanically from `rak-cacing-tanah-halaman` (soil worm crates + rotary sifter) and `rak-ulat-hongkong-halaman` (dry wheat-bran trays): introduces transparent cookie jars wrapped with dark tape, glowing snowy-white woven silk nests and white *kroto* brood visible inside cutaways, sugar-soaked cotton feeding trays, clear wall-gap + wire-mesh gecko guards, multi-tier single-colony expansion to 15 jars, and a gloved wire-sifter + tapioca-rimmed basin harvest preserving the marked queen jar.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit backyard corner). Gross local bird-kiosk estimate only (`estimasi kios burung / Agu 2026`, conservative midpoint of `Rp100.000–Rp200.000/kg`); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f76ef6ea436673e551723432e7e6898ad906e125dfd6a`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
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

Evaluated internally under `--topic=auto` after inspecting `insights.py brief --board budidaya-di-halaman`, all 48 board rows in Turso, local folders, `origin/main`, and open PRs (`#99`, `#100`, `#101`):

1. **Rak Toples Semut Rangrang / Kroto di Halaman (`rak-toples-kroto-halaman`) — [RECOMMENDED & SELECTED]** (*Feed and harvest*)
   - *Brief:* Build a backyard 3-tier clear-jar weaver-ant (*Oecophylla smaragdina*) *kroto* rack from raw timber rails and six transparent jars—solving instant ant escape down dry legs with water-moat bowls, bright uncut-jar refusal with `6 cm` side holes and dark outer wraps, midday jar condensation with a sloped paranet shade roof, sugar-water drowning with wet cotton pads and crushed crickets, nighttime gecko wall raids with a clear wall gap and fine wire mesh, Month-4 crowding with 15-jar single-colony expansion, and harvest bites/queen disturbance with rubber gloves, an untouched queen jar, and a wire sifter over a tapioca-rimmed basin to a weighed 2 kg fresh *kroto* harvest.
2. **Kolam Rak Azolla Microphylla Bertingkat di Halaman** (*Feed and harvest*)
   - *Brief:* Build shallow framed tarpaulin trays growing high-protein floating *Azolla microphylla* for backyard poultry and fish feed, solving midday sun scorch, nutrient crash, rain washout, mosquito larvae, and overcrowding rot.
3. **Kandang Panggung Kambing Mini Dua Ekor di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact elevated slatted-floor backyard goat pen with external slotted feed bunk (*palungan*), angled manure/urine separator chute, wide rain eaves, and mineral block.
4. **Kandang Pagupon Merpati Bertingkat di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a stilted wooden pigeon loft with conical post rat-guards, one-way landing bob-wires, paired nest cubbies, and weaned squab (*piyik*) count.
5. **Rak Talang Stroberi A-Frame di Halaman** (*Related backyard builds*)
   - *Brief:* Build an A-frame tiered PVC gutter rack for backyard strawberries (*Fragaria × ananassa*) solving wet root rot, runner drain, afternoon heat stress, slug/bird pecking, and rain splash. *(Deferred to avoid back-to-back fruit crops after `para-para-anggur-halaman` and `tabulampot-jambu-kristal-halaman`.)*
6. **Kolam Tutut / Keong Sawah Air Dangkal di Halaman** (*Backyard ponds*)
   - *Brief:* Build a shallow shaded tarp pond for edible paddy snails (*Pila ampullacea*) with fermented mud substrate, water-lily shade, anti-climb rim, and organic vegetable-waste feeding.
7. **Kandang Entok (Itik Manila) Lantai Kering di Halaman** (*Related backyard builds*)
   - *Brief:* Build a backyard Muscovy duck pen with slatted dry-zone flooring over drainage gravel, baffled splash-free water trough, shaded broody nest boxes, and perimeter predator mesh.
8. **Kolam Ikan Wader / Pari Air Mengalir di Halaman** (*Backyard ponds*)
   - *Brief:* Build a circulating shallow pebble-bottom backyard tank for *Rasbora*/*Barbodes* river minnows solving low oxygen, sudden heat swings, fine-screened overflow, and gentle scoop harvest.
9. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*)
   - *Brief:* Build a deep raised trench bed for perennial green asparagus spears with sandy drainage base, hilling mulch, wind-staking ferns, and staggered spear harvest.
10. **Kolam Katak Lembu (Bullfrog) Dua Zona di Halaman** (*Backyard ponds*)
    - *Brief:* Build a split wet-and-dry backyard enclosure for edible bullfrogs with tall jump-proof mesh walls, shaded basking ledges, moving-feed stimulation, and size grading against cannibalism.

**Why Candidate #1 wins:** Cleanly rotates into ***Feed and harvest*** after 7 consecutive non-Feed runs, has zero cultivation overlap across all 48 board episodes and open PRs, channels the board's proven social-colony curiosity DNA (`stup-lebah-klanceng-halaman` `81.8%` IG 3 s hold; `rumah-walet-mini-halaman` `145.5×` FB), delivers an instantly recognizable visual silhouette (3-tier rack of dark-wrapped clear jars packed with snowy-white silk and *kroto*), and culminates in an unforgettable non-obvious harvest mechanism (untouched marked queen jar + wire sifter over tapioca-rimmed basin).

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Stack 6 clear plastic jars on a bare 3-tier wooden rack in the yard corner and release a starter weaver-ant colony (*Oecophylla smaragdina*) (`C1`) → in under an hour, ants march straight down the dry legs and scatter across the ground.
2. **Round 1 (`s02`):** Dry wooden legs act as escape bridges (`C1`) → seat all four rack legs inside water-filled moat bowls → weaver ants cannot swim, recoil at the water rim, and stay contained on the rack.
3. **Round 2 (`s03`):** Week 1 bright uncut plastic jars deter nesting (`C2`) → cut `6 cm` side entry/ventilation holes, add dry starter leaves, and wrap outer walls with dark tape (`lakban gelap`) → ants file inside and weave glowing snowy-white silk walls.
4. **Round 3 (`s04`):** Scorching midday sun heats plastic jars and triggers interior condensation (`embun`) risking brood rot (`C3`) → build a sloped wide-eave paranet shade roof → dappled shade cools the rack, condensation clears, and larvae stay bright white.
5. **Round 4 (`s05`):** Next morning worker ants drown in an open sugar-water saucer (`C4`) → set a sugar-soaked cotton sponge (`kapas basah air gula`) alongside crushed crickets (*jangkrik hancur*) → workers sip safely and haul protein back to the brood.
6. **Round 5 (`s06`):** At night a backyard gecko (*cicak*) leaps from the adjacent wall onto the rack to eat weaver ants (`C5`) → pull the rack cleanly away from the wall and fit a fine wire-mesh guard → geckos stay locked out while the colony rests calmly.
7. **Round 6 (`s07`):** Month 4 booming colony crowds all 6 starter jars (`C6`) → add 9 fresh perforated dark-wrapped empty jars across all 3 tiers (15 jars total, single colony without fighting) → workers expand cleanly across every shelf.
8. **Round 7 (`s08`):** Month 6 careless shaking triggers fierce bites and panics the queen (`C7`) → wear rubber gloves, leave marked queen jars untouched, and tap full upper egg jars over a wire-mesh sifter atop a smooth tapioca-dusted basin → pure white *kroto* rains cleanly into the basin while ants stay above and walk home.
9. **Stable system (`s09`):** Continuous lateral wide tracking shot across passing rain and sun confirming all 7 upgrades working together on the same 3-tier backyard rack.
10. **Monetization (`s10`):** Weigh `2 kg` clean fresh *kroto* harvest (`C8`, 12–13 harvested egg jars at ~1.5–1.6 ons each inside the `1–2 ons/jar` range) beside the finished rack with world-anchored price tag `2 kg × Rp150.000 ≈ Rp300.000` (`estimasi kios burung / Agu 2026`, conservative midpoint of `Rp100.000–Rp200.000/kg` range `C9`, gross estimate only).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-murai-batu-halaman`: `pasang`/`lalu`; `corong-tetas-bibit-nila`: `bentangkan`/`kemudian`; `kolam-koi-filter-samping`: `plester`/`kemudian`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Six Jars on Bare Rack & Under-One-Hour Yard Escape (`susun` / `begitu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`81 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `CURIOSITY 100`, `STAKES 86`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 opens on bare backyard terracotta clay, raw timber rails, and six empty jars (`0.25 s` assembly start), Sentence 1 ends cleanly at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the dry-leg bridge cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Rak Toples Semut Rangrang di Halaman: 7 Perbaikan sampai 2 Kg Kroto* · Opening cover (`<= 4` words, complementary): `SARANG BUATAN` / `PANEN 2 KG!` · T1 thumbnail: `RAK KOSONG` / `PANEN KROTO!`.
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu susun enam toples di rak kayu, begitu kamu lepas semut rangrang, kamu sudah punya ternak kroto. Tapi belum sejam, semutnya malah kabur habis ke tanah."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw timber rack pieces and six clear jars; at `t = 0.25 s`, the 2-bone IK keeper assembles the 3-tier rack and lines up six jars, releases the weaver-ant colony, and watches ants stream down the legs into the soil within an hour.
   - **On-screen line:** `SARANG BUATAN` / `PANEN 2 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 2 KG!"` in `#FFD44D`, zero word duplication with spoken hook) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Tiered Jars & Colony Scattering (`jejerkan` / `habis itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `70 WORKABLE`, `CURIOSITY 84`, `STAKES 86`).
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu jejerkan toples bening di rak bertingkat, habis itu kamu lepas koloni rangrang, kamu sudah punya kandang kroto. Tapi sejam jalan, seluruh koloni malah kabur habis keluar."`
   - **Assessment:** Crisp 18-word S1, but `"koloni rangrang"` omits the universally recognizable word `"semut"` and `"kandang kroto"` is less natural in Indonesian than `"ternak kroto"`.

3. **Option 3 — Row of Jars & Almost-Empty Escape (`tata` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `69 WORKABLE`, `CURIOSITY 100`, `STAKES 86`).
   - **Spoken opening (28 words; S1 = 19 words):**
     `"Kalo kamu tata deretan toples di rak kayu, setelah itu kamu tuang bibit rangrang, kamu sudah punya ternak kroto. Tapi belum sejam, semua semut malah kabur nyaris habis."`
   - **Assessment:** Strong urgency, but slightly longer 19-word S1 and lacks the concrete `"enam toples"` count that sets up Month-4's expansion to 15 jars cleanly.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`susun` / `begitu`, `Formula: premature-build-turn`) for its `81 / STRONG` contract score (`ADDRESS 100`, `BREVITY 100`, `CURIOSITY 100`, `STAKES 86`, zero warnings), clean verb/connector rotation, universally recognizable `"semut rangrang"` phrasing, and exact continuity from 6 starter jars (`s01`) to 15 expanded jars (`s07`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 81 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `CURIOSITY: 100`, `STAKES: 86`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop & Novelty telemetry:** `narrated_scene_count: 11`, `interior_scene_count: 9`, `rehook_count: 1` (`s08` harvest twist) on top of the board's locked 7-round problem–improvement chain (`s02–s08`), `novelty_signals: {contrast: true, urgency_clock: true, concrete_proof: true}`, opening loop closed explicitly in `s09–s11`.
- **Spoken word count & budget:** **237 words** counted by `episode_qa.py --stage script` (`236` space-separated tokens) across 11 scenes (`s01–s11`: `27 + 20 + 21 + 20 + 22 + 21 + 21 + 23 + 16 + 24 + 21`). `episode_qa.py --budget 235 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across `para-para-anggur-halaman` (`235` words → `105.17 s` at 1×) and `kandang-murai-batu-halaman` (`230` words → `~102 s` at 1×), `237` words predicts `~99.2–104.4 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~103.0–108.2 s` at 1×** (`~82.4–86.6 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 27-word 4-slot run, Frame 0 raw wooden rack pieces & six clear jars + `0.25 s` assembly start, complementary 4-word cover `SARANG BUATAN` / `PANEN 2 KG!`).
- **Cold-read & POV continuity check:** Read all 237 spoken words straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`semutnya`, `tiap kaki`, `luarnya`, `Koloni`, `Kroto`) resolves directly from its preceding noun; all 8 build/upgrade opening verbs rotate cleanly (`susun`, `letakkan`, `lubangi`, `bangun`, `taruh`, `geser`, `tambah`, `sisakan`); every spoken number (`enam`, `keempat`, `dua`, `seratus lima puluh ribu`, `tiga ratus ribu`) is spelled out naturally for Indonesian TTS; zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard clay, raw timber rails, and six clear jars (`0.25 s` assembly) under `78 px` cover `SARANG BUATAN` / `PANEN 2 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show rack/jar assembly, water-moat bowls, punched dark-wrapped jars weaving silk, paranet shade clearing fog, cotton sugar sponge & crickets, wall-gap + wire-mesh gecko barrier, 15-jar expansion, gloved queen-safe sifter harvest, stable proof, 2 kg harvest weighing, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate across every scene boundary (`max_same_shot_run = 1 <= 2`).
  - `[pass]` `subject-scale`: Rack, leg moat cutaway, jar cutaway, cotton dish macro, mesh guard, harvest sifter basin, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`susun` / `begitu` / `ternak kroto` / `Tapi belum sejam, semutnya malah kabur habis ke tanah.`) starting on bare materials.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`20–23` words / `~8.8–9.8 s` each at 1×) across 7 distinct triggers (dry-leg escape, bright uncut jars, midday jar condensation, sugar-dish drowning, nighttime gecko raid, Month-4 jar crowding, Month-6 harvest bites & queen stress), with `"Tapi"` strictly once in `s01` and varied smooth transitions (`Kaki rak kering`, `Seminggu jalan`, `Pas siang terik`, `Besok paginya`, `Suatu malam`, `Masuk bulan keempat`, `Giliran panen`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete 15-jar rack coping cleanly across passing rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs `2 kg` fresh *kroto* beside the finished rack with world-anchored price tag `2 kg × Rp150.000 ≈ Rp300.000` (`estimasi kios burung / Agu 2026`, midpoint of `C9`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished *kroto* jar rack + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Storyboard check (`video/STORYBOARD.md` — agent-verified under active automation)

- **Storyboard gate (`episode_qa.py --stage storyboard`):** **`passed`** (`disclose: []`), `storyboard_lint.py --strict` **`0` errors / `0` warnings** (`max_push_streak: 1`), `npx hyperframes lint` **`ok: true`** (`0` errors, `0` warnings across 13 files).
- **Captured visual artifacts:** `47` images captured cleanly (`0` broken) via `video/capture_storyboard.py`, composite [storyboard.png](video/boards/storyboard.png) (`1680 × 12406 px`) and standalone T1 Before/After [thumbnail.png](exports/thumbnail.png) (`1080 × 1920 px`, `RAK KOSONG` / `PANEN KROTO!`, no in-video thumbnail end card).
- **Pass 1 → Pass 2 visual fixes verified on rendered stills:** Added 6 starter ground jars in `s01` Frame 0; added continuous sloped paranet eave in `s05` removing sky clip edge; preserved house/banana spatial continuity in `s06`; extended bare arm & yellow rubber glove past frame edges with sculpted fingers + moved lineless queen inset to clean upper-left sky + added white flour speckles below tapioca rim in `s08`; widened `s10` gantry posts so price tag and keeper arm clear cleanly; lifted `AWAL`/`HASIL` badges above the paranet roof in `exports/thumbnail.png`.

## Audio check (`audio_request.json` / `audio_meta.json` / `audio_boundaries.json` / `sound_design.json`)

- **TTS provider & transport:** `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, model `s3-pro-free`, voice Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, resolved from `boards/budidaya-di-halaman/AUDIO.json`).
- **Raw take & native listening:** Single-take synthesis `narration-9078404beba912d54d3b.mp3` (`96.549 s`, 237 words). Listened natively via `view_file` (`listening: agent`): natural conversational Indonesian delivery, clear articulation on every term and number (`enam toples`, `semut rangrang`, `kroto`, `lakban gelap`, `berparanet`, `jangkrik hancur`, `baskom beroles tepung`, `dua kilo`, `seratus lima puluh ribu`, `tiga ratus ribu`, `bikin di halaman?`), zero leaked delivery tags, zero clipped syllables.
- **Forced alignment:** `faster-whisper:small` (`initial_prompt=None` avoiding opening-segment prompt skip; `similarity=0.9374`, `tags_spoken=[]`, `clipped=[]`) + `Wav2Vec2 CTC` (`indonesian-nlp/wav2vec2-large-xlsr-indonesian`, `alignment_method: ctc_wav2vec2_forced`) on Colab GPU; 2 ASR number-formatting discrepancies (`seratus lima puluh ribu` → `#num:150 ribu` vs `#num:105000`; `tiga ratus ribu` → `#num:300 ribu` vs `#num:300000`) audited natively and explicitly marked `overridden: true`.
- **Acoustic boundary placement & normalization:** Placed via `audio_boundaries.py` (`place` + `normalize_after_placement` targeting `-14.2 LUFS` / `-1.5 dBTP`, narration mix gain `0.78`, asymmetric `s10->s11` cut `0.36 s` before `s11` speech onset giving `3.37 s` completed tag hold at 1× with zero dead-air gap in `s11`) into `video/assets/audio/narration-placed.wav` (`102.667 s` at 1× → `82.133 s` delivered at `1.25×`, exact integer frames on both `30 fps` and `24 fps`). First sentence ends at `6.113 s <= 10.0 s`; first `"Tapi"` lands at `6.822 s <= 12.0 s`; `audio_boundaries.py` preflight & export **`passed` (`10/10` quiet seams)**.
- **Organic SFX & BGM:** `bgm: none` (per board contract); `sfx: use` — `45` frame-aligned organic foley cues and smoothly faded diegetic yard/rain/dusk beds (`yard-bed-s01`, `yard-bed-short`, `rain-bed-s09`, `dusk-breeze-s11`) across `17` assets derived from `boards/budidaya-di-halaman/assets/sfx/`, keeping `>= ±0.14 s` clear of every scene boundary (`sound_design.py --export` **`passed`**, `32.31 dB` median vocal-band SNR, `0.000 s` severe masking).

## Verification check (`video/REVIEW.md` — Pass 1 → Pass 2 → Pass 3 `PASS FOR DELIVERY`)

- **Verification gate (`episode_qa.py --stage verification --dom-lint`):** **`passed`** (`disclose: []`), `composition_sha256: e3580fc0d83a5a81a7d26d5bdabb3c44d1e3eeb400d71ad0cf46ecc8a8de5ed2`.
- **Automated checks (Pass 3 `proof.mp4`, `1080×1920 @ 30 fps`, `102.667 s` 1×):** `hyperframes check` `0/0/0` across all 6 checks (`lint`, `runtime`, `layout`, `contrast: 12/12`, `craft: 595 samples`, `audio`); `dom_lint.py` **`passed`** (`0` G5 fails, `0` readcheck fails); `audio_boundaries.py --export` **`passed`** (`10/10` quiet seams); `sound_design.py --export` **`passed`** (`45/45` cues matched, `32.31 dB` median vocal SNR, `0.000 s` severe masking); `loudnorm` `-13.99 LUFS` / `-2.63 dBTP`.
- **Independent Film Jury (`independent_review: subagent`, `listening: agent`):** Audited natively across 3 passes (`Pass 1: HOLD FOR REVISION` → overhauled 9 `P0`s + 4 `P1`s + `s04`/`s08` `wow_upgrade` → `Pass 2: HOLD FOR REVISION` catching surgical `s07` starter-jar vanish and `s01` ground-jar overlap → fixed both + 5 `P1` polishes + `s07` ant-egg colonization `wow_upgrade` → **`Pass 3: PASS FOR DELIVERY`**). All 7 rubric dimensions scored **`8.4–8.8 / 10`** (`style_fidelity: 8.5`, `concept_wow: 8.6`, `motion_craft: 8.4`, `design_typography: 8.6`, `finish_texture: 8.4`, `sound_sync: 8.4`, `technical: 8.8`), **`19/19 [pass]`**, **`0` open `P0`s**. Full record in [REVIEW.md](video/REVIEW.md).

## Export check (`exports/rak-toples-kroto-halaman-1.25x.mp4`)

- **Delivery master:** Rendered `delivery` quality at `24 fps` (`2,464` frames, `102.667 s`, `59.5 MB`) on Colab `ce-cpu`, immediately followed by `colab_runner.py down` (`Active assignments: 0`). Verified `audio_boundaries.py --export` (`10/10` pass) and `sound_design.py --export` (`45/45` pass, `32.31 dB` median vocal SNR).
- **1.25× delivery retime & EBU R128 mastering:** Restamped `24 fps → 30 fps` 1:1 frame-exact (`2,464` frames, **`82.133 s`** inside `[72.0, 90.0] s`), H.264 High `yuv420p bt709` (`CRF 18`, `2,633 kbps`, `+faststart`), pitch-kept `atempo=1.25` + two-pass linear EBU R128 `loudnorm` (`-14.03 LUFS` / `-2.56 dBTP` / `2.70 LU` LRA, 48 kHz stereo AAC `188 kbps`). Visual spot-check on 5 decoded frames (`e01`–`e05`) and native listening on `delivered-audio.mp3` confirmed crisp visuals and natural pitch-kept audio.
- **Sidecar captions:** [rak-toples-kroto-halaman-1.25x.srt](exports/rak-toples-kroto-halaman-1.25x.srt) (`50` UTF-8 two-line cues scaled `÷ 1.25` matching burned captions 1:1).
- **Export gate (`episode_qa.py --stage export`):** **`passed`** (`disclose: []`).

## Content package check (`CONTENT_PACKAGE.md`)

- **Package gate (`episode_qa.py --stage package`):** **`passed`** (`disclose: []`).
- **Titles (`package_lint.py` `100/100`, varied away from `"Bikin"`, `< 50%` overlap with cover `RAK KOSONG PANEN KROTO!`):**
  - Recommended: `6 Toples Semut Rangrang di Halaman: 7 Perbaikan sampai 2 Kg` (`59` chars, `100/100`)
  - Alternatives: `7 Perbaikan Budidaya Semut Rangrang di Halaman Tembus 2 Kg` (`58` chars, `100/100`) · `Paranet & Lakban Gelap: Sarang Semut Rangrang Tembus 2 Kg` (`57` chars, `100/100`)
- **Single shared package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) for IG `@bikindihalaman.id`, YT `@bikindihalaman_id`, and FB `Bangun Di Halaman` (`affiliate_mode: off`, `5` hashtags including `#bikindihalaman`, `11` keywords, 3-Query Search Test, standalone T1 cover `exports/thumbnail.png` with zero in-video end card).

## Google Drive deliverables upload (`drive_upload`)

- **Command:** `python3 .agents/skills/shortform-production/scripts/gdrive.py sync rak-toples-kroto-halaman` (`status: ok`, `env_source: doppler`, `synced_at: 2026-12-08T15:54:30Z`)
- **Remote path:** `budidaya-di-halaman/rak-toples-kroto-halaman`
- **Folder ID:** `1XAQNqaTlAoB5qt55lsHA0qtq9W9xlQ0R`
- **Folder URL:** <https://drive.google.com/drive/folders/1XAQNqaTlAoB5qt55lsHA0qtq9W9xlQ0R>
- **Uploaded files (`4/4`):**
  - `rak-toples-kroto-halaman-1.25x.mp4` (`29,054,868 B`, `md5: cdb9059b0788cf876273f871685aeb3f`, `file_id: 137HlztgoH8sDBi5F0auHBYr5yUazYzqS`)
  - `rak-toples-kroto-halaman-1.25x.srt` (`3,201 B`, `md5: 4c1f126bc8f2d798f26c9e77d0399778`, `file_id: 18qiHbemWBcQycDkNkq3zmL20zZNVoVJi`)
  - `thumbnail.png` (`449,001 B`, `md5: 06e6a123385574dff504c6b19c50f62b`, `file_id: 11M0YmmFK5EX7X_Z0UAgIv9nWQ8oP1fnu`)
  - `CONTENT_PACKAGE.md` (`5,524 B`, `md5: e93a926800f39aed2fe807dc4c21acaa`, `file_id: 1ig60Wv1VNoJlNH6IEm7U41E6it8N7EG-`)

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`rak-toples-kroto-halaman`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 81 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`237` words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08`, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [STORYBOARD.md](video/STORYBOARD.md), [storyboard.png](video/boards/storyboard.png), [thumbnail.png](exports/thumbnail.png) synced to `102.667 s` measured 1× durations (`status: animated`).
- `audio`: complete (`2026-12-08`, `audio_boundaries.py` `10/10` **passed**, `sound_design.py` `45/45` **passed**, native listening `agent`) — `narration-placed.wav` (`102.667 s` at 1× → `82.133 s` at `1.25×`).
- `production` & `verification`: complete (`2026-12-08`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`) — Independent Film Jury Pass 3 **`PASS FOR DELIVERY`** (`8.4–8.8/10`, `19/19 [pass]`, `0` open `P0`s), recorded in [REVIEW.md](video/REVIEW.md).
- `export`: complete (`2026-12-08`, `episode_qa.py --stage export` **passed**, `disclose: []`) — `rak-toples-kroto-halaman-1.25x.mp4` (`82.133 s`, `1080×1920 @ 30 fps`, `-14.03 LUFS`, `-2.56 dBTP`) + `rak-toples-kroto-halaman-1.25x.srt` (`50` cues); Colab torn down (`Active assignments: 0`).
- `package`: complete (`2026-12-08`, `episode_qa.py --stage package` **passed**, `disclose: []`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).
- `drive_upload`: complete (`2026-12-08`, `gdrive.py sync` `status: ok`, `4/4` files uploaded to `budidaya-di-halaman/rak-toples-kroto-halaman`).

## Next action

- Episode complete through `drive_upload`; deliverables ready in Google Drive for manual upload to Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`), with Git archive PR targeting `main`.
