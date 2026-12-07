# Bikin Para-Para Anggur Impor di Halaman

## Brief

- **Slug:** `para-para-anggur-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Para-Para Anggur Impor di Halaman** (*Related backyard builds* pillar rotation).
- **Pillar rotation & insights alignment:** Checked all 45 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), local folders, `origin/main`, open GitHub PRs (`gh pr list --state open`: none open), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers are iconic, high-curiosity backyard builds like `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly into ***Related backyard builds*** after two consecutive *Hatchery and stock* runs (`corong-tetas-bibit-nila`, `kandang-murai-batu-halaman`) and one *Backyard ponds* run (`kolam-koi-filter-samping`).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "anggur"` and `--check "para-para"` returned **0** matches across all 45 Turso DB entries, 2 local untracked folders (`hujan-di-halaman` unrelated fiction folders `hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, and open PRs (none). Zero episodes cover *Vitis vinifera* table grapes, raised brick broken-brick drainage beds with burnt rice husk (*sekam bakar*), overhead horizontal wire pergolas (*para-para*) with primary–secondary–tertiary cane training, fruiting pruning on mature woody tertiary canes, precision berry thinning (*penjarangan buah*), or moisture-swing berry skin cracking control.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Gross local direct-harvest estimate only (`estimasi petik kebun / Des 2025`, conservative lower bound of `Rp80.000–Rp100.000/kg`); no profit or payback promise.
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
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy transient artifacts after completion
```

## Topic discovery shortlist (10 zero-overlap candidates)

Evaluated internally under `--topic=auto` after inspecting `insights.py brief --board budidaya-di-halaman`, all 45 board rows in Turso, local folders, `origin/main`, and open PRs (`0`):

1. **Para-Para Anggur Impor di Halaman (`para-para-anggur-halaman`) — [RECOMMENDED & SELECTED]** (*Related backyard builds*)
   - *Brief:* Build a backyard overhead table-grape pergola (*para-para anggur impor*, *Vitis vinifera*) from four raw posts and a grafted sapling—solving compact-clay root waterlogging with a raised brick broken-brick drainage bed and burnt rice husk, tangled shoots with an overhead wire pergola and spaced tertiary canes, tropical downy mildew with an arched clear UV rain roof, zero-flower leafy stagnation with fruiting pruning on woody brown canes, cramped clusters with precision berry thinning, fruit-fly stings with breathable mesh fruit bags, and moisture-swing berry cracking with rice-husk mulch and steady watering to a weighed 5 kg first harvest.
2. **Rak Talang Stroberi Bertingkat di Halaman** (*Related backyard builds*)
   - *Brief:* Build an A-frame tiered PVC gutter rack for backyard strawberries (*Fragaria × ananassa*) solving wet root rot, runner drain, soil-rot berries, afternoon heat stress, slug/bird pecking, and rain splash to a weighed punnet harvest.
3. **Rak Toples Semut Rangrang / Kroto di Halaman** (*Feed and harvest*)
   - *Brief:* Build a sheltered tiered jar rack for weaver-ant *kroto* (*Oecophylla smaragdina*) with four-leg water ant moats, bridge-free spacing, honey-water and cricket feeders, shade curtain, and tap-out harvest.
4. **Kolam Rak Azolla Microphylla Bertingkat di Halaman** (*Feed and harvest*)
   - *Brief:* Build shallow framed tarpaulin trays growing high-protein floating *Azolla microphylla* for backyard poultry/fish feed, solving midday sun scorch, nutrient crash, rain washout, and webworm pests.
5. **Kandang Panggung Kambing Mini Dua Ekor di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact elevated slatted-floor backyard goat pen with external slotted feed bunk (*palungan*), angled manure/urine chute, wide rain eaves, and mineral block.
6. **Kolam Udang Galah Shelter Bertingkat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a framed yard pond for giant freshwater prawns (*Macrobrachium rosenbergii*) using suspended vertical net hides curbing territorial cannibalism, aeration, mineral buffer, shade, and selective culling.
7. **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a backyard climbing-perch (*Anabas testudineus*) pond using inward perimeter baffles blocking rain-night overland escapes, floating-plant shade, screened overflow, and bottom sludge drain.
8. **Kandang Pagupon Merpati Bertingkat di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a stilted wooden pigeon loft with conical post rat-guard, one-way landing bob-wires, paired nest cubbies, and weaned squab (*piyik*) count. *(Held back to avoid immediate bird-housing repetition right after `kandang-murai-batu-halaman`.)*
9. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*)
   - *Brief:* Build a deep raised trench bed for perennial green asparagus spears with sandy drainage base, hilling mulch, wind-staking ferns, and staggered spear harvest.
10. **Kolam Ikan Sidat Arus Sirkulasi di Halaman** (*Backyard ponds*)
    - *Brief:* Build a shaded circulating freshwater eel (*Anguilla bicolor*) grow-out basin with dark bundled PVC shelters, floating paste-feed tray (*anco*), smooth inward rim, and biofilter drum.

**Why Candidate #1 wins:** Rotates cleanly into *Related backyard builds* after two *Hatchery and stock* runs, has **0** overlap across all 45 board episodes, mirrors the top-performing aspirational backyard food-crop pattern (`menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall), introduces a completely fresh overhead pergola + translucent UV arch + cascading deep-purple grape visual silhouette, and delivers seven crisp mechanical/botanical cutaways verified in Indonesian horticulture sources.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Assemble four raw pergola posts in a bare yard corner and plant a grafted table-grape sapling straight into dense backyard clay (`C1`) → after three days of tropical rain, leaves droop nearly dying.
2. **Round 1 (`s02`):** Compact yard clay traps rainwater around grape roots (`C1`) → build raised brick planter bed over broken red-brick drainage base filled with porous burnt rice husk (*sekam bakar*) and compost → water drains cleanly, shoots perk up.
3. **Round 2 (`s03`):** Month 1 wild shoots tangle and shade each other (`C2`) → stretch overhead wire grid across the pergola and space primary → secondary → tertiary canes neatly → sunlight bathes the canopy evenly.
4. **Round 3 (`s04`):** Heavy tropical rain triggers chalky white downy-mildew blotches on wet leaves (`C3`) → mount arched clear UV plastic rain roof (*atap plastik bening melengkung*) with open breezy sides → rain rolls off outside while leaves stay dry and bright.
5. **Round 4 (`s05`):** Month 6 lush leafy pergola with zero flowers (`C4`) → apply generative fertilizer and prune mature woody brown tertiary canes back to plump buds → green grape flower clusters burst forth.
6. **Round 5 (`s06`):** Young berries pack too tightly inside clusters, crushing and stunting growth (`C5`) → precision berry thinning (*penjarangan buah*) with fine snips → remaining grapes swell large and uniform.
7. **Round 6 (`s07`):** Ripening sweet clusters draw fruit flies stinging the skins (`C6`) → slip breathable white mesh fruit bags (*kantong jaring berpori / brongsong*) over each hanging cluster → flies bounce off while grapes ripen spotless purple.
8. **Round 7 (`s08`):** Dry topsoil followed by sudden heavy watering splits ripe grape skins (`C7`) → spread dry rice-husk mulch (*mulsa sekam*) over the raised bed and switch to steady routine watering → skins stay smooth and uncracked.
9. **Stable system (`s09`):** Continuous wide tracking shot across passing rain and sun showing all 7 improvements working in concert on the same backyard pergola.
10. **Monetization (`s10`):** Snip and weigh conservative first harvest of `5 kg` beside the pergola (`C8`, below 7–10 kg mature vine average) with world-anchored price tag `5 kg × Rp80.000 ≈ Rp400.000` (`estimasi petik kebun / Des 2025`, conservative lower bound of `Rp80.000–Rp100.000/kg` range `C9`, gross estimate only).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`kandang-murai-batu-halaman`: `pasang`/`lalu`; `corong-tetas-bibit-nila`: `bentangkan`/`kemudian`; `kolam-koi-filter-samping`: `plester`/`kemudian`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Four Pergola Posts & Three-Day Rain Root Wilting (`rakit` / `terus`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare yard clay, raw pergola posts, and polybag sapling (`0.25 s` post assembly), Sentence 1 ends cleanly at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the root-drainage cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Bikin Para-Para Anggur Impor di Halaman* · Opening cover (`<= 4` words): `ANGGUR IMPOR` / `PANEN 5 KG!` · T1 thumbnail: `POJOK KOSONG` / `PANEN ANGGUR!`.
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu rakit empat tiang para-para, terus kamu tanam bibit anggur di tanah, kamu sudah punya kebun anggur. Tapi tiga hari hujan, daunnya malah layu nyaris mati."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw timber posts and young grape sapling; at `t = 0.25 s`, the 2-bone IK keeper drives and fastens four upright pergola posts, plants the sapling in bare clay, then 3-day storm waterlogging turns leaves pale and drooping.
   - **On-screen line:** `ANGGUR IMPOR` / `PANEN 5 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 5 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Bamboo Trellis & Six Months Zero Flowers (`susun` / `lalu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `70 WORKABLE`).
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu susun rangka rambat bambu, lalu kamu tanam bibit anggur di tanah, kamu sudah punya kebun anggur. Tapi enam bulan rimbun, bunganya malah gagal keluar."`
   - **Assessment:** High standalone score, but repeats `lalu` from immediately preceding `kandang-murai-batu-halaman` and skips the urgent early-stage drainage and mildew fundamentals that actually kill backyard saplings before Month 6.

3. **Option 3 — Corner Wooden Frame & First-Rain Leaf Fungus (`dirikan` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `63 WORKABLE`).
   - **Spoken opening (29 words; S1 = 20 words):**
     `"Kalo kamu dirikan rangka kayu di halaman, setelah itu kamu tanam bibit anggur di bawahnya, kamu sudah punya kebun anggur. Tapi kena hujan pertama, daunnya malah rusak berjamur."`
   - **Assessment:** Longer 20-word Sentence 1 weakens opening crispness; mildew lands much stronger in Round 3 once the overhead pergola canopy is established.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`rakit` / `terus`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.5 s`), clean verb/connector rotation, `79 STRONG` contract gate score (`warnings: []`), and chronological realism starting right from soil drainage cutaway (`s02`) upward to pergola canopy, UV roof, fruiting pruning, berry thinning, bagging, and moisture-stable harvest.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **235 words** counted by `episode_qa.py --stage script` (`233` space-separated tokens) across 11 scenes (`s01–s11`: `27 + 22 + 22 + 21 + 21 + 20 + 21 + 21 + 16 + 22 + 22`). `episode_qa.py --budget 232 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across `kandang-murai-batu-halaman` and `kolam-koi-filter-samping`, `235` words predicts `~98.3–103.5 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~102.1–107.3 s` at 1×** (`~81.7–85.8 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 27-word 4-slot run, Frame 0 raw pergola posts & bare soil + `0.25 s` post assembly, complementary 4-word cover `ANGGUR IMPOR` / `PANEN 5 KG!`).
- **Cold-read & POV continuity check:** Read all 235 spoken words straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`daunnya`, `sulurnya`, `di atas`, `butirnya`, `Sisa buahnya`, `tiap dompolan`, `Kulit buah`) resolves directly from its preceding noun; all 8 build/upgrade opening verbs rotate cleanly (`rakit`, `bangun`, `rentangkan`, `pasang`, `pangkas`, `gunting`, `bungkus`, `tutup`); every spoken number (`empat`, `tiga`, `keenam`, `lima`, `delapan puluh ribu`, `empat ratus ribu`) is spelled out naturally for Indonesian TTS; zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard clay & raw timber posts (`0.25 s` assembly) under `78 px` cover `ANGGUR IMPOR` / `PANEN 5 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show post assembly, raised brick drain bed, overhead wire pergola, clear arched UV roof, fruiting pruning, macro berry thinning, mesh fruit bags, rice-husk mulch, stable proof, 5 kg harvest weighing, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate across boundaries (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: Raised brick bed, overhead pergola canopy, macro berry cluster, bagged clusters, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`rakit` / `terus` / `kebun anggur` / `Tapi tiga hari hujan, daunnya malah layu nyaris mati.`) starting on raw posts and bare soil.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`20–22` words / `~8.6–9.2 s` each at 1×) across 7 distinct triggers (waterlogged clay, tangled shading, tropical rain mildew, leafy zero-flower stagnation, overcrowded berries, fruit-fly stings, moisture-swing berry cracking), with `"Tapi"` only in `s01` and smooth varied transitions (`Tanah padat`, `Sebulan jalan`, `Begitu hujan deras turun`, `Masuk bulan keenam`, `Giliran buah muncul`, `Pas buah mulai manis`, `Masalahnya`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete pergola coping across passing rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs `5 kg` beside the finished pergola with world-anchored price tag `5 kg × Rp80.000 ≈ Rp400.000` (`estimasi petik kebun / Des 2025`, conservative lower bound of `C9`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished pergola + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-07`) — slug claimed (`para-para-anggur-halaman`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-07`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-07`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`235` words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-07`, `episode_qa.py --stage storyboard` **passed**, `disclose: []`, `storyboard_lint.py --strict` 0 errors/0 warnings) — [video/STORYBOARD.md](video/STORYBOARD.md), [video/boards/storyboard.png](video/boards/storyboard.png) (`1680×8745`, 47 images, 0 broken), and standalone T1 Before/After [exports/thumbnail.png](exports/thumbnail.png).
- `audio`: complete (`2026-12-07`) — Single-take Indonesian narration via Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`), natively listened & verified clean, forced-aligned via `colab_runner.py align` (`faster-whisper large-v3-turbo` + `Wav2Vec2 CTC`, `similarity: 0.9657`, transparent ASR orthographic override logged for 4 numeric forms), acoustically boundary-placed (`105.166667 s` at 1× / `2,524` frames @ `24 fps` → `84.133333 s` delivered at `1.25×` / `30 fps`), and paired with 47 frame-aligned organic backyard SFX cues (`bgm: none`).
- `production` & `verification`: complete (`2026-12-07`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`, `composition_sha256: 37c039dbd98e34058e5c2668bc02cf991263611d66d7b0de0e24fbc54b389a19`) — [video/REVIEW.md](video/REVIEW.md). Pass 1 Independent Film Jury (`research` subagent) returned `HOLD FOR REVISION`, prompting full execution of all 7 P0s, visual P1s, and the multi-scale `wow_upgrade` (decoupled `focusBottomY` rigs, 67–74% macro scale in `s02`/`s06`, above-ground brick planter mode keeping deep clay calm behind captions in `s03`/`s05`/`s07`/`s10`, wooden step-ladder IK contact, cleared `s04` mildew & dry-roof pit drainage, tipped bucket surge & lineless berry vignette in `s08`, unobstructed side-by-side weighing bay in `s10`, and 3-cluster unclipped `exports/thumbnail.png`). Pass 2 Independent Film Jury returned **`PASS FOR DELIVERY`** (`8.1–8.6 / 10` across all 7 dimensions, `19/19` judged rules passed, `0` open `P0`). Automated receipts: `hyperframes check` `ok: true` (`0` errors/warnings/info), `dom_lint.py` `passed` (`0` G5/readcheck fails), `audio_boundaries.py` `10/10` (`-200.0 dBFS`), `sound_design.py` `47/47` (`31.63 dB` median vocal SNR).
- `export`: complete (`2026-12-07`, `episode_qa.py --stage export` **passed**, `disclose: []`) — Rendered `delivery`-quality `24 fps` 1× master on Google Colab T4 (verified `10/10` boundaries & `47/47` SFX cues), immediately tore down Colab (`colab_runner.py down --session all` → `Active assignments: 0`, `0.00/hr`), and retimed 1:1 frame-exact to `exports/para-para-anggur-halaman-1.25x.mp4` (`1080×1920`, `30 fps`, `2,524` frames, `84.133 s`, H.264 High `yuv420p bt709`, AAC `189 kbps` 48 kHz stereo, two-pass linear EBU R128 `-14.02 LUFS / -1.87 dBTP / 3.40 LU`, `28,492,668 B`) + `exports/para-para-anggur-halaman-1.25x.srt` (`42` cues scaled `÷ 1.25`) + [exports/thumbnail.png](exports/thumbnail.png). Delivered frames and audio verified visually and by native listening.
- `content_package`: complete (`2026-12-07`, `episode_qa.py --stage package` **passed**, `disclose: []`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (shared single package across IG `@bikindihalaman.id`, YT `@bikindihalaman_id`, FB `Bangun Di Halaman`; 10 title candidates linted, top 3 `100/100` paired non-duplicatively against `POJOK KOSONG / PANEN ANGGUR!`; recommended: `4 Tiang Para-Para Anggur di Halaman: 7 Perbaikan sampai 5 Kg`; 3-Query Search Test passed; 5 hashtags; affiliate `off`).
- `drive_upload`: complete (`2026-12-07T20:16:42Z`, `gdrive.py sync para-para-anggur-halaman` exit `0`, `status: ok`, `4/4` uploaded).

## Google Drive upload

- **Folder URL:** <https://drive.google.com/drive/folders/1ff_E0-WvZoD7iu8_4xch7x9HZ9H78Lob>
- **Folder ID:** `1ff_E0-WvZoD7iu8_4xch7x9HZ9H78Lob`
- **Remote Path:** `budidaya-di-halaman/para-para-anggur-halaman`
- **Synced At:** `2026-12-07T20:16:42Z` (via Doppler)
- **Synced Files (MD5-verified):**
  - `para-para-anggur-halaman-1.25x.mp4` — `uploaded` (`28,492,668 B`, MD5 `98979b08f7f4f9e86dd892c34d01c9ea`, ID `1oEMMpkePwqgC9qvolmr2FzZ__GfB2PBH`)
  - `para-para-anggur-halaman-1.25x.srt` — `uploaded` (`2,930 B`, MD5 `0ca00a3c2c9b57a9068bea3b79bccbef`, ID `1kj3HaTFvK36F5utTMIFxn9LR3lhQBHlk`)
  - `thumbnail.png` — `uploaded` (`385,861 B`, MD5 `1c509297bb38d29d19199d04ad610327`, ID `16Pw4doGgp0Wkj7dEpNiOCpwUX00D0FOA`)
  - `CONTENT_PACKAGE.md` — `uploaded` (`5,296 B`, MD5 `df658a194dd238ea5b62e3e451ec801b`, ID `1lZ5d0RzdLv_gj-U1AxqVJh8QcgmIPR8R`)

## Hygiene & Post-Completion Storage Cleanup

- **Colab sessions:** Torn down via `colab_runner.py down --session all` (`Active assignments: 0`, `live_sessions: {}`, `Usage rate: 0.00/hr`).
- **Preview servers:** Verified none running.
- **Storage cleanup:** Per user instruction (`"cleanup artifak produksi agar storage tetap lega setelah selesai"`), heavy untracked local production artifacts (`exports/*.mp4`, `exports/*.srt`, `video/verification/`, `video/.media/`, `video/.hyperframes/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, `video/boards/storyboard.html`, `video/*.json`, `video/*.py`, `video/index.html`, `video/thumbnail.html`, `video/AGENTS.md`, `video/CLAUDE.md`, `video/BRIEF.md`, `video/frame.md`, `verification/`) are purged after verified Drive upload and Git archive commit, while preserving all 9 Git-tracked archive records cleanly on disk and keeping every delivered binary safely stored on Google Drive.

## Next action

- Publish manually to Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`) using the synced Google Drive folder and copy-ready [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).

