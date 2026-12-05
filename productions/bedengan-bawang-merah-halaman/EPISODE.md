# Bikin Bedengan Bawang Merah di Halaman

## Brief

- **Slug:** `bedengan-bawang-merah-halaman`
- **Pillar (requested):** **Related backyard builds** — explicitly requested by the user (`"pilih topik dari pilar Related backyard builds"`).
- **Topic & source material:** Backyard framed wooden raised bed (*bedengan papan kayu*, `~3 m × 1.5 m`) for shallots (*bawang merah*, *Allium cepa* var. *aggregatum*) built from a bare yard plot, evolving through **7 distinct single-cause problem–improvement rounds** (perimeter drainage trench & loose rice-husk media, cutting top 1/3 of seed bulb tips for even sprouting, light dolomite lime for acidic soil, arched bamboo clear plastic rain shelter *sungkup plastik* against rain-splashed *moler* fungal disease, thin golden straw mulch for shallow fibrous roots under midday heat, hanging night LED light trap over a soapy water basin against *Spodoptera exigua* moths, and rolling up canopy side skirts on sunny days around Day 35+ to release trapped midday humidity during bulb swelling) through to a stable working bed, Day-65 cured harvest weighing **5 kg** (`5 kg × Rp21.000 ≈ Rp105.000` gross producer estimate, SISKAPERBAPO Jatim Dec 2026), and golden-dusk wide closing.
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto` on `2026-12-04` with explicit pillar constraint `"pilih topik dari pilar Related backyard builds"`).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [deterministic Visual v6 kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX library](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v6`, `sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides) and validated via `episode_qa.py --contract`.
- **Overlap check:** Inspected all 32 `budidaya-di-halaman` rows in local `TRACKER.json`, untracked folders under `productions/`, `origin/main`, and open GitHub PRs (`gh pr list --state open`: 0 open PRs) via `topic_inventory.py`. Existing *Related backyard builds* cover wick-planter lettuce, container potatoes, duck/chicken/rabbit housing, swiftlet house, oyster mushroom house, chili compost barrel, stingless bee hive, vertical PVC hydroponic lettuce tower, styrofoam quail incubator, biopore holes, trellised planter-bag melon, buried clay-pot tomato irrigation, and folded-sack red ginger. **Zero episodes cover shallots (*bawang merah*) or a framed wooden raised bed (`bedengan papan kayu`)**, and slug `bedengan-bawang-merah-halaman` is completely unique.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard growing builds, addressed in casual second-person Indonesian as `"kamu"` (the sole builder/keeper at one consistent sunny yard plot). Gross producer estimate only; never a profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1x** (`24 fps` master restamped to `30 fps` at **1.25x** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-04` via `narration.py --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.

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

## Destination accounts snapshot

Inherited full default manual publishing destination list from `boards/budidaya-di-halaman/ACCOUNTS.json`:

```yaml
destination_accounts:
  source: board
  board_accounts_file: boards/budidaya-di-halaman/ACCOUNTS.json
  board_accounts_sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7
  accounts:
    - platform: instagram
      handle: bikindihalaman.id
    - platform: youtube
      handle: bikindihalaman_id
    - platform: facebook
      handle: Bangun Di Halaman
```

## Topic discovery shortlist & delegated selection (`--topic=auto`, pillar `Related backyard builds`)

Evaluated 10 distinct, non-overlapping candidates strictly inside the **`Related backyard builds`** pillar on `2026-12-04`:

1. **Bedengan Papan Kayu Bawang Merah Bersungkup di Halaman (*Allium cepa* var. *aggregatum*) [Recommended & Selected]** — Merakit kotak bedengan papan kayu di sudut halaman dengan parit keliling, media sekam gembur, potong ujung bibit, dolomit, sungkup plastik bening anti-moler yang bisa digulung samping, mulsa jerami, dan lampu perangkap ngengat hingga panen dan jemur ikatan bawang merah kering.
2. **Rak Talang Bertingkat Stroberi di Halaman (*Fragaria × ananassa*)** — Menyusun rak A-frame bambu berisi talang PVC berlubang drainase untuk stroberi gantung, dengan mulsa sekam, pemangkasan sulur, sungkup hujan, dan jaring burung; catatan keterbatasan dataran rendah panas bagi pembuahan stroberi.
3. **Kandang Baterai Bertingkat Puyuh Petelur Lantai Miring (*Coturnix coturnix japonica*)** — Merakit kandang kayu-kawat bertingkat berlantai kawat miring gelinding telur, laci kotoran bersekam, minum nipel, dan tirai angin-hujan hingga panen telur puyuh mingguan.
4. **Rak Meja Pembibitan Sayur Mini Beratap UV (*Backyard Nursery Bench*)** — Membangun meja semai bambu beririgasi kapiler baki bawah dengan sungkup UV + kasa anti-serangga untuk memanen tray bibit cabai/tomat siap tanam.
5. **Rak Pipa Hidroponik DFT Bertingkat Pakcoy (*Brassica rapa* subsp. *chinensis*)** — Menyusun rak A-frame pipa pralon datar berend-cap penahan air dengan tandon teduh dan batu aerator untuk panen pakcoy segar tanpa pompa nyala saat mati listrik sesaat.
6. **Para-Para Bambu Anggur Meja dalam Planter Bag (*Vitis vinifera*)** — Membangun para-para datar beratap plastik UV di atas planter bag besar dengan pemangkasan cabang tersier, penjarangan beri, dan pembungkusan dompolan.
7. **Ember Tumpuk Vermikompos Cacing Tanah (*Kascing* — *Eisenia fetida*)** — Menyusun 3 ember bertumpuk berlubang migrasi dengan keran lindi dasar, keseimbangan karbon kardus/sekam, dan tutup kasa anti-lalat hingga panen kascing gembur.
8. **Para-Para Tepi Pagar Rambat Kacang Panjang / Pare** — Memanfaatkan sisi pagar kosong menjadi rambatan jaring gantung berbedengan sempit dengan mulsa, pemangkasan daun bawah, dan perangkap lalat buah.
9. **Rak Nampan *Microgreens* Teras Bertingkat** — Merakit rak nampan ganda berlubang di teras teduh dengan fase gelap berbobot, siram tiris bawah, dan sirkulasi udara anti-rebah semai hingga panen gunting 10 hari.
10. **Tiang Sabut Kelapa Rambat Vanili Mini (*Vanilla planifolia*) Beratap Paranet** — Membangun rangka paranet dengan tiang rambat sabut kelapa, mulsa organik, pelengkungan sulur, dan penyerbukan manual pagi; catatan siklus berbuah 2–3 tahun.

**Selection rationale:** Candidate #1 (**Bedengan Papan Kayu Bawang Merah Bersungkup di Halaman**) delivers a brand-new build silhouette (`bedengan papan kayu` / wooden raised bed) never used in the 32 prior episodes, thrives across lowland tropical Indonesian yards (unlike highland-sensitive strawberries), targets an everyday Indonesian kitchen staple with live official Dec 2026 producer pricing (`SISKAPERBAPO Jatim`, `Bappebti`, `PIHPS BI`), gives an unmistakable 3-layer cutaway view of underground red bulb clusters multiplying, and yields 7 genuinely distinct single-cause problem–improvement rounds including a direct side-effect round (rolling up Round 4's rain canopy sides during bulb swelling).

## Verified event chain (`SOURCES.md` C1–C10)

1. **Premature first system (Hook, C1):** Bare flat yard soil → nail a wooden plank box on flat soil and plant whole unclipped shallot bulbs → after the first rain, water puddles inside and rots the bulbs.
2. **Round 1 — Compacted clay traps water → Perimeter trench & loose rice-husk media (C1):** Clay traps water at the base of the timber frame → dig a perimeter drainage trench and mix loose rice husks into the soil → rain drains out cleanly.
3. **Round 2 — Whole uncut bulbs sprout unevenly → Cut top 1/3 of seed tips & expose shoots (C2):** After a week, uncut seed bulbs emerge patchily → snip top 1/3 of seed bulb tips and plant 2/3 deep with tips peeking out → green tubular shoots emerge uniformly.
4. **Round 3 — Acidic backyard soil yellows young tips → Light dolomite lime (C3):** By Week 2, leaf tips yellow and stunt in acidic soil → sprinkle thin dolomite lime between rows → leaves turn upright emerald green.
5. **Round 4 — Heavy rain splashes fungal blight (*moler*) → Arched bamboo clear plastic rain shelter (C4):** Heavy rain splashes soil onto hollow leaves, triggering *moler* fungal spots → erect curved bamboo hoops and stretch clear plastic canopy (`sungkup plastik`) → rain slides off into the trench while sunlight passes through.
6. **Round 5 — Midday heat dries shallow fibrous roots → Thin golden straw mulch (C5):** At midday, shallow fibrous roots wilt in drying topsoil → spread thin golden straw mulch between clumps → top soil layer stays cool and moist.
7. **Round 6 — Nocturnal moths & *ulat bawang* (*Spodoptera exigua*) → Hanging LED light trap over soapy basin (C6):** At night, moths lay eggs whose larvae bore hollow leaves translucent white → hang a small LED light trap above a soapy water basin at the bed corner → moths drop into the basin and foliage stays intact.
8. **Round 7 — Closed canopy traps humid midday heat (direct side-effect of Round 4) → Roll up canopy side skirts (C7):** Tightly closed plastic traps humid heat during bulb swelling, wilting stems → roll up and tie canopy sides during sunny daytime → airflow enters and purplish-red bulb clusters swell plump and dense.
9. **Stable system (C1–C7):** Passing rain sheds cleanly off the top canopy into the perimeter trench while vented sides, straw mulch, and light trap keep dense clusters of red shallots thriving.
10. **Harvest, curing & gross estimate (C8–C10):** At Day 65 HST, pull mature clumps, cure tied bunches (`untingan`) on a bamboo bar until dry copper-red, and weigh **`5 kg`** on a hanging scale beside the bed; world-anchored paper price tag displays **`5 kg × Rp21.000`** → **`≈ Rp105.000`** (`estimasi harga pengepul / Des 2026`, conservative lower end of Dec 4, 2026 SISKAPERBAPO East Java producer prices `Rp21.000–Rp28.000/kg`, gross estimate only).
11. **Golden-dusk wide closing:** Pull-out across the glowing dusk yard, finished raised bed, and hanging cured shallot bundles; congratulation naming the built result + next-build question with consecutive **`bikin di halaman`** staying `#FFD44D` yellow + `@bikindihalaman.id` fade-in (no in-video end card; separate T1 Before/After `exports/thumbnail.png`).

## Hook selection (delegated under active `--automation`)

Rotated opening verb and connector away from recent episodes (`kolam-patin-di-halaman`: `dirikan`/`terus`; `karung-lipat-jahe-merah`: `lipat`/`terus`; `kebun-melon-planterbag-halaman`: `tata`/`setelah itu`):

1. **Option 1 (Recommended & Selected — agent choice under `--automation`) — Flat wooden plank box → first-rain waterlogging bulb rot (`paku` / `kemudian`):**
   - **Mechanism:** Starts from raw planks and flat yard dirt (truly premature: no trench, no loose husk media, no canopy yet), immediately motivating Round 1's dramatic 3-layer underground cutaway drainage upgrade.
   - **Spoken opening (27 words; Sentence 1 = 18 words ≈ `7.0–7.5 s <= 10.0 s`; `"Tapi"` at word 19 ≈ `7.6–8.0 s <= 12.0 s`):**
     > “Kalo kamu paku kotak papan di halaman, kemudian kamu tanam umbi bawang merah, kamu sudah punya bedengan bawang. Tapi habis hujan pertama, air menggenang bikin umbinya busuk.”
   - **Frame 0 & `<1.0 s` motion:** Bare flat yard soil with 4 raw wooden planks, hammer, and basket of shallot bulbs; at `0.25 s`, the 2-bone IK keeper drives nails to assemble the plank box, fills soil, plants bulbs, and rain clouds roll in to flood the box.
   - **On-screen line:** Opening `78 px` Bricolage Grotesque 800 cover (**Bedengan bawang merah** / **di halaman sendiri** in `#FFD44D`) over soft top scrim + `46 px` DM Sans 800 progressive captions.
2. **Option 2 — Whole uncut bulbs failing to sprout evenly (`susun` / `habis itu`):**
   - **Mechanism:** Biological surprise — planting kitchen/whole bulbs uncut leaves half the bed bare and patchy after a week.
   - **Spoken opening:** “Kalo kamu susun kotak papan di halaman, habis itu kamu tanam umbi bawang merah utuh, kamu sudah punya bedengan bawang. Tapi seminggu jalan, tunasnya tumbuh belang-belang.”
   - **Frame 0:** Bare yard with stacked planks and whole bulbs; keeper sets box and plants within `0.3 s`.
   - **On-screen line:** Cover **Bedengan bawang merah** / **di halaman sendiri** + progressive captions.
3. **Option 3 — Rain-splashed fungal *moler* blight on open bed (`rakit` / `begitu`):**
   - **Mechanism:** Weather shock — open backyard shallots twist and spot with *moler* after tropical downpour.
   - **Spoken opening:** “Kalo kamu rakit bedengan kayu di sudut halaman, begitu kamu tancap bibit bawang merah, kamu sudah punya kebun bawang. Tapi kena hujan deras, daunnya langsung melintir kuning.”
   - **Frame 0:** Bare yard corner with timber frame pieces; keeper assembles bed and plants within `0.3 s`.
   - **On-screen line:** Cover **Bedengan bawang merah** / **di halaman sendiri** + progressive captions.

**Selection rationale:** Option 1 starts from the purest premature state (flat clay ground with zero drainage), establishes the physical soil-and-water cutaway right away in Round 1, flows naturally into all 6 subsequent biological/weather/pest/ventilation rounds in chronological crop order, and uses a fresh opening verb and connector (`paku` / `kemudian`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Word count & budget:** **249 spoken words** across 11 scenes (`s01–s11`: `27 + 21 + 21 + 22 + 23 + 22 + 23 + 23 + 18 + 28 + 21`). `episode_qa.py --budget 252 --voice 5g0yKK2JwTRka0IG61Hh` reported no local measured narration baseline in this clone (`budget again after its first take`); at Pribs's planning/empirical pace (`2.40–2.55 wps`), predicted narration is `~97.6–103.8 s` + quiet scene pads ≈ **`~101–107 s` at 1x** (**`~80.8–85.6 s` delivered at `1.25×`**), centered cleanly inside `[90.0, 112.5]`. Will reconcile exact measured timings immediately after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 (`"Kalo kamu paku kotak papan di halaman, kemudian kamu tanam umbi bawang merah, kamu sudah punya bedengan bawang."`) = **18 words** (predicted `~7.0–7.5 s <= 10.0 s`); `"Tapi"` arrives at word 19 (predicted `~7.6–8.0 s <= 12.0 s`), and `"Tapi"` appears **strictly once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (spoken 27-word 4-slot run, Frame 0 bare yard + raw planks + `< 1 s` hammering motion, `78 px` Bricolage Grotesque 800 cover + `46 px` DM Sans 800 progressive captions).
- **Cold-read & POV continuity check:** Read all 249 spoken words continuously without headings or visual cues. `"kamu"` resolves unambiguously to the sole backyard builder across all 11 scenes; every pronoun (`umbinya`, `pucuknya`, `tanahnya`, `Rumpunnya`, `Daunnya`, `Ngengatnya`, `sungkupnya`, `bedenganmu`, `ikatannya`) resolves directly from its preceding spoken noun; numbers and units are spelled as spoken Indonesian (`sepertiga`, `minggu kedua`, `enam puluh lima hari`, `lima kilo`, `dua puluh satu ribu`, `seratus lima ribu`). `"bikin di halaman"` appears uniquely in the closing signature question with no duplicate `"di halaman"` in the congratulation.
- **Contract judged rules concerning the script (all pass):**
  - `[pass] hook-frame`: Frame 0 shows bare flat soil, raw wooden planks, hammer, and seed-bulb basket, with `< 1 s` hammering motion, `78 px` cover, and `46 px` progressive captions.
  - `[pass] pictures-alone`: Ordered visual sub-beats across `s01–s11` communicate the build, 7 problems/fixes, stable rain test, cured bundle harvest, weighing, and dusk closing without captions.
  - `[pass] event-density`: All 11 scenes carry 2–3 concrete physical actions/state changes per scene.
  - `[pass] motion-variety`: Shot scales alternate strictly on every boundary (`wide → macro cutaway → close cutaway → medium → wide → macro cutaway → medium-wide → close cutaway → wide → medium → wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass] subject-scale`: Decisive wooden raised bed, bulb cutaways, canopy, light trap, and harvest scale occupy `>= 40%` (`65–85%` in macro cutaways) of frame width.
  - `[pass] ear-test`: Continuous cold-read passed with single `"kamu"` POV and zero unresolved pronouns.
  - `[pass] build-first`: 4-slot hook starts on bare ground (`Kalo kamu paku..., kemudian kamu tanam..., kamu sudah punya bedengan bawang. Tapi habis hujan pertama...`).
  - `[pass] shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, 21–23 words / ~8.5–9.6 s each) with 7 distinct triggers (compacted waterlogging, uneven whole-bulb sprouting, acidic soil pH, rain-splashed *moler* blight, midday shallow-root drying, nocturnal *Spodoptera exigua* moths, and closed-canopy midday humidity) and varied smooth Indonesian transitions (`Tanah liat padat`, `Seminggu jalan`, `Masuk minggu kedua`, `Begitu hujan deras turun`, `Pas tengah hari`, `Suatu malam`, `Cuma gara-gara`).
  - `[pass] same-system`: All 7 features remain visible and cumulative on the same framed wooden raised bed through `s11`.
  - `[pass] final-job`: `s09` shows passing rain shedding cleanly off the vented canopy into the perimeter trench while dense red bulb clusters thrive.
  - `[pass] income-scene`: `s10` shows cured 5 kg harvest weighed beside the bed with world-anchored paper price tag (`5 kg × Rp21.000 ≈ Rp105.000`, `estimasi harga pengepul / Des 2026`), zero profit/payback promise.
  - `[pass] event-map`: 17 meaningful events across `s01–s10` (plus `s11` closing); every feature is built on screen.
  - `[pass] closing-lines`: `s11` congratulates the viewer naming the bed, then asks the next-build question containing consecutive `"bikin di halaman"`; zero intro, zero follow prompt.
  - `[pass] closing-signature`: `"bikin di halaman"` locked `#FFD44D` yellow + `@bikindihalaman.id` fade-in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.
  - `[pass] diorama-cutaway`, `[pass] reframing`, `[pass] living-world`, `[pass] event-sfx`, `[pass] vessel-scale`: Planned directly into scene sub-beats, 3-layer cutaways, 5-plane parallax, OKLCH weather/night/dusk shifts, and board organic SFX map.

## Storyboard, audio, review & quality gates

- **Visual storyboard:** Complete 11-frame Visual v6 storyboard (`video/STORYBOARD.md`, `video/boards/storyboard.html`, `video/boards/storyboard.png`, 11 stills, 25 poses, and standalone T1 `exports/thumbnail.png`). Gate verdict: `video/verification/quality-gate-storyboard.json` → **`passed`** (0 disclosures).
- **Single-take narration (`audio`):** Synthesized once via `narration.py` (`elevenlabs_api`, `eleven_v4`, Pribs `5g0yKK2JwTRka0IG61Hh`) -> `.media/audio/voice/narration-ffa4f923c9a80338d8bc.mp3` (`107.886 s`, `248` spoken tokens, placed & normalized to `-14.2 LUFS` with `10/10` verified quiet inter-scene boundaries in `video/audio_boundaries.json`, `110.467 s` 1× composition). Hook Sentence 1 ends `7.01 s <= 10.0 s`; `"Tapi"` lands `7.41 s <= 12.0 s`. Native listening verified clean pronunciation, zero leaked tags, zero clipped edges.
- **Independent jury review & iterative craft upgrades (`video/REVIEW.md`):**
  - *Round 1 (v1 proof, fresh `research` subagent):* `HOLD` (`6.63/10`, 13/19 rules, 7 P0s + 7 P1s). Rebuilt v2 with elevated seam, cardstock paper grain, bold multi-scale `Camera2D` choreography, recessed trenches, `canopyCutOpen` 3-layer cutaway + sculpted watering can, storm mud-splash/moler, night LED trap + worm holes, uncluttered `s10` gantry/curing rack/open-sky tag, `s11` curing rack continuity, centered captions, and feathered thumbnail sunbeams.
  - *Round 2 (v2 proof, fresh `research` subagent):* `HOLD` (`7.47/10`, 14/19 rules, 5 P0s + 8 P1s). Polished v3 fixing `s01`/`s02` dormant bulb chronology, `s07` post-shortfall trap timing (`0.46×dur`) + visible right-frame keeper + canonical right house + `0.68×` moths, sculpted tapered macro IK arm/cuff gripping watering can's curved rear handle + visible rear plastic dome sheen in `s06`, keeper & curing-rack trench clearance (`s04`/`s05`/`s09`/`s10`/`s11`), sunset horizon sun in `s11`, grounded thumbnail basket + `HASIL` pill lift, `STORYBOARD.md` duration sync, and exact spoken-word SFX sync in `s07`/`s08`.
  - *Round 3 (v3 proof, fresh `research` subagent, `composition_sha256: 0a65a8e68868da557ecf0a248734f25caf0ce34f313256f6ca5e18a6d4e9da69`):* **`APPROVE`** (**`8.17/10` mean**, `0` P0s, **`19/19` judged rules pass**; `style_fidelity: 8.6`, `concept_wow: 8.3`, `motion_craft: 8.0`, `design_typography: 8.2`, `finish_texture: 7.8`, `sound_sync: 8.1`, `technical: 8.2`).
- **Automated quality gates (all `passed`, `disclose: []`):**
  - `dom_lint.py` (`video/verification/dom-lint.json`): **`passed`** (`11` scenes, `0` G5 fails, `0` readcheck fails, exact hash `0a65a8e6...`).
  - `npx hyperframes check --json`: **`ok: true`** (`0` errors, `0` warnings, `31/31` contrast, `552` craft samples).
  - `episode_qa.py --stage verification` (`video/verification/quality-gate-verification.json`): **`passed`** (`disclose: []`).
  - `episode_qa.py --stage export` (`video/verification/quality-gate-export.json`): **`passed`** (`disclose: []`).

## Delivered export & content package

- **Master → Delivery retime:** Rendered accepted v3 1× delivery master at `24 fps` (`video/verification/master-24fps.mp4`, `82.3 MB`, `2,652 frames`, `10/10` audio boundaries passing), then restamped video losslessly to `30 fps` (`1.25×` speed, `-fflags +genpts`, without `-shortest` so full `88.39 s` audio stream is preserved without premature Annex-B truncation) with pitch-kept `atempo=1.25` audio and 2-pass linear `loudnorm` (`-14.03 LUFS`, `-2.82 dBTP`). Native listening on the final 20 s (`68.0–88.4 s`) confirmed full audio cleanly through `"Habis ini, apa lagi yang mau kamu bikin di halaman?"`.
- **Delivered video:** [`exports/bedengan-bawang-merah-halaman.mp4`](exports/bedengan-bawang-merah-halaman.mp4) (`1080×1920`, `30.0 fps`, `88.41 s` video / `88.39 s` audio, `85,751,061 bytes` / `81.78 MB`, H.264 + AAC 48 kHz stereo, `-14.03 LUFS`, `-2.82 dBTP`, burned-in progressive captions).
- **Delivered standalone cover:** [`exports/thumbnail.png`](exports/thumbnail.png) (`1080×1920`, `517,489 bytes`, T1 Before/After diagonal split; no in-video thumbnail end card).
- **Content package:** [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) — shared copy unchanged across Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman` (recommended title: *"Bikin Bedengan Papan Bawang Merah di Halaman, Panen 5 Kg!"*, 2 alternatives, 811-char caption with producer-price `Catatan:`, 5 hashtags incl. `#bikindihalaman`, discovery keywords; affiliate mode `off`).

## Google Drive upload (`drive_upload`)

- **Status:** `ok` (synced in-place via `gdrive.py sync bedengan-bawang-merah-halaman`, `env_source: doppler`)
- **Folder URL:** [https://drive.google.com/drive/folders/107FrJ1hTviDV4zp6GJtcfYnzkjnT7LkJ](https://drive.google.com/drive/folders/107FrJ1hTviDV4zp6GJtcfYnzkjnT7LkJ)
- **Folder ID:** `107FrJ1hTviDV4zp6GJtcfYnzkjnT7LkJ`
- **Remote path:** `budidaya-di-halaman/bedengan-bawang-merah-halaman`
- **Synced at:** `2026-12-05T08:39:48Z`
- **Synced files:**
  - `bedengan-bawang-merah-halaman.mp4` (`85,751,061 bytes`, `md5: 500bf43a45f652698a2dcba69de7eae9`, `updated`)
  - `thumbnail.png` (`517,489 bytes`, `md5: 00e9bc4950f61ad92cd8f38ccd938d0c`, `skipped`)
  - `CONTENT_PACKAGE.md` (`5,605 bytes`, `md5: a5538677152ccf0899abcfe75c1c2f31`, `updated`)

## Pipeline status & next action

- **Current stage:** `drive_upload` (`complete`, agent-verified under active `--automation`).
- **Next action:** Complete Git archive commit & PR handoff to `main`; manual publishing to Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`) from the uploaded Google Drive deliverables.

