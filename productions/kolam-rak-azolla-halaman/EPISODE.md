# Bikin Kolam Rak Azolla Microphylla Bertingkat di Halaman

## Brief

- **Slug:** `kolam-rak-azolla-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Kolam Rak Azolla Microphylla Bertingkat di Halaman** (*Feed and harvest* pillar rotation).
- **Pillar rotation & insights alignment:** Checked all 54 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), local folders, `origin/main`, 6 open GitHub PRs (`gh pr list --state open`), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers are practical, high-curiosity backyard builds for Indonesian home keepers like `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly into ***Feed and harvest*** — the sole pillar with zero active concurrent claims (`kolam-udang-galah-halaman` occupies *Backyard ponds*, `boks-brooding-doc-halaman` occupies *Hatchery and stock*, and `kandang-kambing-mini-halaman` occupies *Related backyard builds*) — and introduces the board's first lush green plant-based high-protein live-feed farm (distinct from prior insect/worm/plankton episodes).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "azolla"` returned **0** matches across all 54 Turso DB entries (including 3 active claims), 2 untracked local folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, and open PRs (`#99`, `#100`, `#101`, `#103`, `#104`, `#105`). Zero episodes cover *Azolla microphylla* aquatic fern cultivation, sun-scorch anthocyanin reddening under `50%` paranet shade, thin soil + fermented manure shallow `15 cm` water beds, multi-layer overcrowding bottom rot with one-third sieve skimming, staggered 2-tier shallow tarp tray expansion, or sloped fine-mesh harvest draining racks.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard cultivation and low-cost livestock/fish feed systems, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Gross local fresh-starter estimate only (`estimasi bibit segar / Des 2026`, conservative lower-mid `Rp15.000/kg` inside the `Rp12.000–Rp25.000/kg` Indonesian market range, paired with home poultry/fish feed use); no profit or payback promise.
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

Evaluated internally under `--topic=auto` after inspecting `insights.py brief --board budidaya-di-halaman`, all 54 board rows in Turso (including 3 active concurrent claims), local folders, `origin/main`, and 6 open PRs:

1. **Kolam Rak Azolla Microphylla Bertingkat di Halaman (`kolam-rak-azolla-halaman`) — [RECOMMENDED & SELECTED]** (*Feed and harvest*)
   - *Brief:* Build a staggered 2-tier shallow bamboo-tarp rack for high-protein floating *Azolla microphylla* from a bare yard corner—solving direct sun-scorch reddening with `50%` bamboo-paranet shade, nutrient-poor tap water with fertile soil + fermented manure under `15 cm` water, rain washout with a fine-screened overflow pipe, overcrowded multi-layer bottom rot with routine one-third sieve skimming, moth caterpillars and snails with perimeter fine mesh netting, single-basin space limits with a staggered upper bamboo-tarp tray, and soggy manure-smelling harvest with a clean rinse and sloped fine-mesh draining rack to a weighed `5 kg` fresh harvest.
2. **Kolam Ikan Wader Pari Arus Sirkulasi di Halaman** (*Backyard ponds*)
   - *Brief:* Build a narrow raised raceway backyard channel pond for crispy river *wader pari* (*Rasbora lateristriata*) with horizontal PVC spray-bar flow, sponge-sock pump intake guard, river-pebble biofilter, shade, fine-mesh overflow, and lift-net (*anco*) harvest. *(Deferred because `kolam-udang-galah-halaman` is actively claimed in Backyard ponds.)*
3. **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a rectangular timber-framed tarpaulin pond for climbing perch (*Anabas testudineus*) with 45° inward anti-climb overhang baffles, labyrinth-organ breathing window ring, shade, screened overflow, bottom drain, and predator mesh. *(Deferred to avoid mechanical overlap with open PR #99 `kolam-ikan-sidat-halaman` and active Backyard ponds claim.)*
4. **Rumah Semai Bibit Cabai & Sayur Siap Tanam di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a raised slatted bamboo nursery bench with capillary bottom-watering felt trays, arched UV rain roof, roll-up paranet hardening shade, and 50-mesh anti-whitefly insect walls producing 500 plug seedlings. *(Deferred because `boks-brooding-doc-halaman` is actively claimed in Hatchery and stock, and recent PR #105 just used UV arch + cocopeat media.)*
5. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*)
   - *Brief:* Build a deep drained wooden trench bed for perennial green asparagus spears (*Asparagus officinalis*) with coarse drainage base, hilling mulch, wind-staking wire grid for fern foliage, and staggered spear harvest.
6. **Kumbung Jamur Merang Rak Bambu Uap Panas di Halaman** (*Related backyard builds*)
   - *Brief:* Build an insulated bamboo-rack straw-mushroom house (*Volvariella volvacea*) with composted straw beds, external drum steam pasteurization pipe, dark spawn incubation, and humid ventilation harvest. *(Held back due to partial category closeness to archived `kumbung-jamur-tiram-di-halaman`.)*
7. **Kolam Bioflok Nila Bundar di Halaman** (*Backyard ponds*)
   - *Brief:* Build a circular wiremesh biofloc pond for Nile tilapia with central conical drain, ring-diffuser vortex aeration, molasses + probiotic C/N floc seeding, dolomite buffer, and dome rain cover. *(Deferred because `kolam-udang-galah-halaman` currently uses a circular wiremesh pond.)*
8. **Kolam Ikan Bawal Air Tawar di Halaman** (*Backyard ponds*)
   - *Brief:* Build a double-padded framed tarp pond for freshwater pacu (*Colossoma macropomum*) preventing sharp-tooth liner bites, with leafy forage + pellet feeding, shade, overflow, and bottom sludge drain.
9. **Kandang Entok Pedaging Lantai Kering di Halaman** (*Related backyard builds*)
   - *Brief:* Build a dry-bedding Muscovy duck (*Cairina moschata*) backyard pen with external slatted head-dipping water trough, wind-sheltered roosts, predator mesh, and weighed harvest. *(Held back to avoid closeness to `kandang-bebek-petelur-kering` and active `boks-brooding-doc-halaman`.)*
10. **Terasering Selada Air Arus Dangkal di Halaman** (*Related backyard builds*)
    - *Brief:* Build stepped shallow gravel-lined recirculating watercress (*Nasturtium officinale*) channels with gentle solar/submersible trickle flow, cool shade, and staggered bunch harvest.

**Why Candidate #1 wins:** Rotates cleanly into ***Feed and harvest*** (the only pillar with zero active concurrent claims), has **0** overlap across all 54 board episodes and open PRs, introduces the board's first lush emerald plant-based high-protein feed build (zero "icky insect" friction while directly serving Indonesia's huge backyard chicken/duck/fish audience that propelled `kandang-panggung-ayam-kampung` and `kandang-kelinci-pisah-urin` to `195k–365k` views), delivers an unmistakable emerald-to-rust visual hook turn, and supports seven crisp, peer-reviewed mechanical and biological cutaways.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Assemble shallow bamboo-tarp frame (`~2 × 1 m`) on a bare yard corner, fill shallow plain tap water (`~15 cm`), and scatter starter *Azolla microphylla* (`C1`) → after three scorching tropical days, fronds turn dark rusty-red nearly dying (`anthocyanin` heat/light stress).
2. **Round 1 (`s02`):** Direct harsh midday sun overheats shallow water (`> 35 °C`) and triggers red stress coloration (`C1`) → erect four bamboo posts and stretch `50%` *paranet* shade overhead → animated dappled sunlight cools water and fronds turn vibrant emerald again.
3. **Round 2 (`s03`):** Week-1 growth stalls because plain tap water lacks dissolved phosphorus and minerals (`C2`) → spread thin fertile soil + mature fermented manure (*pupuk kandang matang*) along the shallow floor → roots absorb minerals and the green mat spreads rapidly.
4. **Round 3 (`s04`):** Heavy tropical downpour swells shallow water over the rim, sweeping floating *Azolla* onto the yard (`C3`) → fit a fine-screened side overflow pipe (*pipa pelimpah berkasa halus*) → excess rainwater drains out while floating fronds remain trapped safely inside.
5. **Round 4 (`s05`):** Two weeks unharvested, fast-doubling fronds stack multi-layer thick and shade the bottom layer into dark rot (`C4`) → skim one-third of the mat routinely with a fine sieve → a single airy emerald layer stays vigorous.
6. **Round 5 (`s06`):** Moth caterpillars (*ulat daun*) and small snails chew ragged holes across the green mat (`C5`) → wrap all four frame sides in fine white mosquito-mesh netting (*kelambu jaring halus*) → pests stay blocked cleanly without chemical sprays.
7. **Round 6 (`s07`):** Single lower basin hits its yard-footprint ceiling for daily livestock feed (`C6`) → add a staggered upper shallow bamboo-tarp tray stepped back above the lower basin → doubles productive surface (`~4 m²`) while angled light still illuminates the lower tier.
8. **Round 7 (`s08`):** Freshly scooped wet *Azolla* smells of pond manure and turns soggy fast (`C7`) → rinse cleanly and spread on a sloped fine-mesh draining rack (*rak tiris kasa miring*) clipped over the rim → excess water drips cleanly while harvest stays fresh and fluffy.
9. **Stable system (`s09`):** Continuous wide lateral-tracking shot across sun and passing rain proving all 7 improvements operating together on the same yard corner.
10. **Monetization (`s10`):** Weigh conservative `5 kg` drained fresh *Azolla microphylla* (`C8`, `1.25 kg/m²` across `4 m²`) beside the finished 2-tier rack with world-anchored price tag `5 kg × Rp15.000 ≈ Rp75.000` (`estimasi bibit segar / Des 2026`, conservative lower-mid of `Rp12.000–Rp25.000/kg` range `C9`, gross estimate only) alongside a poultry/fish feed bucket for home use.
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-kelinci-pisah-urin`: `dirikan`/`terus`; `kolam-koi-filter-samping`: `plester`/`kemudian`; `apartemen-kepiting-bakau-halaman`: `tumpuk`/`habis itu`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Shallow Bamboo-Tarp Basin & Three-Day Sun Scorch Reddening (`susun` / `lalu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 opens on bare yard soil, raw bamboo rails, and folded tarp (`0.25 s` frame assembly), Sentence 1 ends cleanly at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the solar heat/anthocyanin cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Kolam Rak Azolla 2 Tingkat di Halaman: Panen 5 Kg Pakan* · Opening cover (`<= 4` words): `KOLAM AZOLLA` / `PANEN 5 KG!` · T1 thumbnail: `BAMBU KOSONG` / `PANEN 5 KG AZOLLA!`.
   - **Spoken opening (28 words; S1 = 18 words):**
     `"Kalo kamu susun rangka bambu terpal, lalu kamu isi air dan tebar azolla, kamu sudah punya kolam azolla. Tapi tiga hari terik, daunnya malah merah gosong nyaris mati."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with stacked bamboo poles and folded tarp; at `t = 0.25 s`, articulated 2-bone IK keeper assembles the shallow bamboo frame, drapes the tarp, fills shallow tap water, scatters vibrant emerald starter Azolla, then 3-day tropical glare shifts the fronds dark rusty-red.
   - **On-screen line:** `KOLAM AZOLLA` / `PANEN 5 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 5 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Bamboo-Framed Tarp & Two-Week Overcrowded Bottom Rot (`rangkai` / `begitu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `69 WORKABLE`, S1 = 18 words).
   - **Spoken opening (28 words; S1 = 18 words):**
     `"Kalo kamu rangkai bak terpal dangkal, begitu kamu isi air dan tebar azolla, kamu sudah punya kolam azolla. Tapi dua minggu dibiarkan, lapisan bawahnya malah membusuk hitam."`
   - **Assessment:** Strong visual cutaway, but jumps past Day 3 solar stress and Week 1 nutrient starvation that beginners actually hit first in an exposed yard; overcrowding works far better in Round 4 once the mat is flourishing.

3. **Option 3 — Tied Bamboo Box & Week-1 Nutrient Stagnation (`ikat` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `67 WORKABLE`, S1 = 19 words).
   - **Spoken opening (29 words; S1 = 19 words):**
     `"Kalo kamu ikat kotak bambu terpal, setelah itu kamu isi air dan tebar azolla, kamu sudah punya kolam azolla. Tapi seminggu jalan, daunnya malah menguning berhenti tumbuh."`
   - **Assessment:** Slightly longer 19-word Sentence 1 and softer immediate visual contrast than vivid emerald-to-brick-red sun scorch.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`susun` / `lalu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.50 s`), `79 STRONG` contract gate score (`warnings: []`), dramatic emerald-to-rust visual transformation in the opening seconds, and logical chronological progression from shade → bottom substrate → rain overflow → crowding skim → insect mesh → 2-tier expansion → harvest draining rack.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop summary:** Opening premature-build-to-turn loop in `s01` (`Tapi tiga hari terik...`), cascading problem–improvement re-hooks across `s02–s08` (including explicit mid-body tension pivots at `s07` `"Masalahnya..."` and `s08` `"Giliran dipanen..."`), stable system proof (`s09`), gross harvest payoff (`s10`), and signature close (`s11`).
- **Spoken word count & budget:** **234 words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`: `28 + 20 + 20 + 21 + 20 + 20 + 21 + 21 + 16 + 24 + 23`). `episode_qa.py --budget 234 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across `para-para-anggur-halaman` and `kolam-koi-filter-samping`, `234` words predicts `~97.9–103.1 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~101.7–106.9 s` at 1×** (`~81.4–85.5 s` delivered at `1.25×` — centered cleanly inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 28-word 4-slot run, Frame 0 bare yard + stacked bamboo poles & folded tarp + `0.25 s` frame assembly, complementary 4-word cover `KOLAM AZOLLA` / `PANEN 5 KG!`).
- **Cold-read & POV continuity check:** Read all 234 spoken words straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`daunnya`, `tumbuhnya`, `azollanya`, `lapisannya`, `bawahnya`, `Hamparannya`, `Hasilnya`, `airnya`, `Sisanya`) resolves directly from its preceding noun; all 8 build/upgrade verbs rotate cleanly (`susun`, `pasang`, `tabur`, `selipkan`, `serok`, `tutup`, `tambah`, `bilas`/`tiriskan`); every spoken number (`tiga`, `sepertiga`, `satu`, `dua`, `lima`, `lima belas ribu`, `tujuh puluh lima ribu`) is spelled out naturally for Indonesian TTS; zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard clay, raw bamboo poles, and folded tarp (`0.25 s` assembly) under `78 px` cover `KOLAM AZOLLA` / `PANEN 5 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show bamboo-tarp frame assembly, `50%` paranet shade, soil-manure substrate cutaway, screened overflow drain, macro mat thinning skim, perimeter mosquito-mesh curtain, staggered 2-tier upper tray expansion, sloped draining rack, stable proof, `5 kg` harvest weighing, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate across boundaries (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: Shallow tarp basin, macro soil/root cutaway, stacked mat macro, staggered 2-tier rack, draining tray, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`susun` / `lalu` / `kolam azolla` / `Tapi tiga hari terik, daunnya malah merah gosong nyaris mati.`) starting on raw bamboo rails and bare soil.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`20–21` words / `~8.6–9.0 s` each at 1×) across 7 distinct triggers (direct sun scorch, nutrient-poor tap water, rain overflow washout, multi-layer overcrowding bottom rot, caterpillar/snail pests, single-tray yard footprint ceiling, dripping-wet manure-smelling harvest), with `"Tapi"` only in `s01` and smooth varied transitions (`Terik langsung`, `Seminggu jalan`, `Begitu hujan deras turun`, `Dua minggu dibiarkan`, `Suatu pagi`, `Masalahnya`, `Giliran dipanen`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete 2-tier Azolla rack coping across sun and passing rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs `5 kg` beside the finished rack with world-anchored price tag `5 kg × Rp15.000 ≈ Rp75.000` (`estimasi bibit segar / Des 2026`, conservative lower-mid of `C9`, gross estimate only) alongside home feed use, zero profit/payback promise.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished Azolla rack + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Verification, export, content package & Google Drive upload record

- **Independent Film Review (7-dimension jury rubric, fresh-context `research` subagent):**
  - **Pass 1 (`f4ae9bb95189e38ac0aa4ec0f9ffbf6b`):** `FAIL` (7 P0 blockers, 6 P1 notes, `s08` `wow_upgrade`). All 7 P0s, key P1s, and the full `s08` `wow_upgrade` (intact 2-tier rack 75% macro cutaway with clean tub-to-sloped-rack swap, articulated 2-bone IK watering-can rinse shower, and cut-paper dewdrop beads) implemented across `place_and_sync_audio.py`, `build_scenes.py`, `azolla-world.js`, `build_sound_design.py`, and `STORYBOARD.md`.
  - **Pass 2 (`61187392a313b9f57e88b9319f4cc2a3`):** **`PASS`** (`19/19` contract judged rules passed, `0` open P0 blockers; `style_fidelity: 8.2/10`, `concept_wow: 8.3/10`, `motion_craft: 7.9/10`, `design_typography: 8.6/10`, `finish_texture: 8.0/10`, `sound_sync: 8.1/10`, `technical: 8.7/10`; `weakest_shot: s06` keeper left-edge framing & pest hole contour recorded honestly in [video/REVIEW.md](video/REVIEW.md)).
- **Native Audio Listening & Sound Verification:**
  - Direct native playback verified on raw Fish Audio Liam take (`narration-3e5c3056122f85640692.mp3`), mixed 1× proof (`video/verification/proof-mix.mp3`), and retimed `1.25×` delivered mix (`video/verification/delivered-mix.mp3`): clean Indonesian diction, `0` tags read aloud, `0` clipped edges, pitch preserved naturally at `1.25×`, subordinate organic foley, zero BGM.
  - `audio_boundaries.py`: `passed` (`10/10` boundaries `-200.0 dBFS`, `170.0–433.3 ms` quiet margins) on both `proof.mp4` and 1× delivery master `master-24fps.mp4`.
  - `sound_design.py`: `passed` (`44/44` board CC0/Pixabay cues matched at `offset_s: 0.0`, `bgm: none`, `median_vocal_band_snr_db: 31.59 dB`, `min_vocal_band_snr_db: 0.19 dB`, `longest_severe_masking_s: 0.0 s`) on both `proof.mp4` and `master-24fps.mp4`.
- **Quality Gates (`episode_qa.py`, `disclose: []` across all 5 stages):**
  - `script`: **`passed`** (`verification/quality-gate-script.json`, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`)
  - `storyboard`: **`passed`** (`video/verification/quality-gate-storyboard.json`, `storyboard_lint.py --strict` `0/0`, `disclose: []`)
  - `verification` (with `--dom-lint`, `composition_sha256: 0e6dfe8eb9a84b2bb1ef5762d0f3bb06962347d25c826fd55d1ff06de81ed8e7`): **`passed`** (`video/verification/quality-gate-verification.json`, `dom-lint.json` `0` G5 fails / `0` warnings / `0` readcheck fails, `hyperframes check` `0/0/0`, `disclose: []`)
  - `export` (`exports/kolam-rak-azolla-halaman.mp4`): **`passed`** (`video/verification/quality-gate-export.json`, `1080×1920 @ 30.0 fps`, `2,568` frames, `85.600 s`, `-14.05 LUFS`, `-3.00 dBTP`, `hook-motion: 0.2 s`, `max_static: 0.00 s`, `min_active_area: 32.82%`, `empty-frames: 0`, `end-hold: 0.0 s`, `disclose: []`)
  - `package` ([CONTENT_PACKAGE.md](CONTENT_PACKAGE.md)): **`passed`** (`video/verification/quality-gate-package.json`, recommended title `Kolam Rak Azolla 2 Tingkat di Halaman: 7 Perbaikan` `94/100` avoiding `"Bikin"` openings, `3/3` Search Queries `100%`, `20%` title-cover overlap, `voice-guardrails: clean`, `disclose: []`)
- **Delivery Render & Retime (agent-verified under delegated `--automation` authorization; no human final-preview approval):**
  - 1× `24 fps` delivery master rendered on Google Colab `ce-cpu` (`--quality delivery --fps 24`, `2m 58s`): `video/verification/master-24fps.mp4` (`88.7 MB`, `2,568` frames, `107.000 s`, SHA-256 `ff7e0182614f9109b08a2ffb6a2f4ba161ffa71ceccae1a107acec5bea41e4da`).
  - Colab compute hygiene: `colab_runner.py down` + `status` verified `0` active assignments (`Usage rate: 0.00/hr`, `live_sessions: {}`) immediately after pulling `master-24fps.mp4`.
  - Retimed locally 1:1 (`setpts=PTS/1.25,fps=30`, H.264 High `crf 18`, `yuv420p bt709`, pitch-kept `atempo=1.25` + two-pass linear EBU R128 `loudnorm` `I=-14.0:TP=-1.5:LRA=11`, AAC `192k 48 kHz`):
    - [exports/kolam-rak-azolla-halaman.mp4](exports/kolam-rak-azolla-halaman.mp4) (`38,724,455 bytes`, `85.600 s`, `30.0 fps`, MD5 `629497aa603e2e36b653c9cf1a302238`, SHA-256 `aecd9981927b766de5e2c3a8e8823df11057920373cf4a0226997488cd606b8f`)
    - [exports/kolam-rak-azolla-halaman.srt](exports/kolam-rak-azolla-halaman.srt) (`45` non-overlapping cues, `3,059 bytes`, MD5 `1eaab3d683758199a2e2ae5cd37331c6`, SHA-256 `81511398c55a8980ff642956064cbcc6fadb2a49542ad159c4167b69e4621ecb`)
    - [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920` PNG, `523,815 bytes`, MD5 `628d6a1a89473af4cb555aebbec1b363`, SHA-256 `744748b883c14420421d1da452c71c435dce7247a2e757f75fda12af33e3d75e`)
  - Visually verified 10 decoded delivery frames (`video/verification/delivered-sheet.png`) and listened natively to `video/verification/delivered-mix.mp3`.
- **Google Drive Upload (`drive_upload`):**
  - **Status:** `ok` (`gdrive.py sync kolam-rak-azolla-halaman`, credentials via `doppler`)
  - **Folder URL:** <https://drive.google.com/drive/folders/1U3CX9pEVfkKKSm0hhff2w0vlVbUNgfp8>
  - **Folder ID:** `1U3CX9pEVfkKKSm0hhff2w0vlVbUNgfp8`
  - **Remote path:** `budidaya-di-halaman/kolam-rak-azolla-halaman`
  - **Synced at:** `2026-12-08T18:55:50Z`
  - **Synced files (`4 uploaded, 0 updated, 0 skipped`):**
    - `kolam-rak-azolla-halaman.mp4` (`uploaded`, `38,724,455 bytes`, MD5 `629497aa603e2e36b653c9cf1a302238`)
    - `kolam-rak-azolla-halaman.srt` (`uploaded`, `3,059 bytes`, MD5 `1eaab3d683758199a2e2ae5cd37331c6`)
    - `thumbnail.png` (`uploaded`, `523,815 bytes`, MD5 `628d6a1a89473af4cb555aebbec1b363`)
    - `CONTENT_PACKAGE.md` (`uploaded`, `6,764 bytes`, MD5 `39abac03e5e52567760ca431db6a74bf`)

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`kolam-rak-azolla-halaman`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`234` words, 11 scenes, 18 visual events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08`, `storyboard_lint.py --strict` 0 errors / 0 warnings, `hyperframes lint` 0 errors / 0 warnings, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [STORYBOARD.md](video/STORYBOARD.md), [storyboard.png](video/boards/storyboard.png) (`1680×6726`, 47/47 images verified visually), and standalone T1 [thumbnail.png](exports/thumbnail.png) (`1080×1920`).
- `audio`: complete (`2026-12-08`) — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, `tts_model: s3-pro-free`) single take (`103.732 s` raw, 234 words) verified by **native agent listening**; forced-aligned on Colab T4 GPU (`faster-whisper:large-v3-turbo` similarity `0.9805` + `indonesian-nlp/wav2vec2-large-xlsr-indonesian` CTC); placed across 10 verified acoustic boundaries (`audio_boundaries.py` **passed**, `107.000 s` 1× -> `85.600 s` delivered at `1.25×`, S1 end `6.183 s`, `"Tapi"` onset `6.991 s`, `s10` total hold `3.643 s`); 44 event-locked organic SFX cues from the board Visual v6 library (`bgm: none`, `sound_design.py --apply`, `--check`, and `--export` **passed** with `31.59 dB` median vocal-band SNR and `0.0 s` severe masking).
- `production`: complete (`2026-12-08`) — all 11 scenes, `azolla-world.js`, 45 2-line progressive caption groups, world-anchored `s10` price tag, and `STORYBOARD.md` (`status: animated`) built and overhauled after Pass 1 jury (`composition_sha256: 0e6dfe8eb9a84b2bb1ef5762d0f3bb06962347d25c826fd55d1ff06de81ed8e7`, `dom_lint.py` `0/0/0`, `hyperframes check` `0/0/0`).
- `verification`: complete (`2026-12-08`) — Pass 2 fresh-context independent jury (`61187392a313b9f57e88b9319f4cc2a3`) returned **`PASS`** (`19/19` judged rules, `0` P0, `7.9–8.7/10` across all 7 dimensions); [video/REVIEW.md](video/REVIEW.md) recorded; `episode_qa.py --stage verification --dom-lint` **`passed`** (`disclose: []`).
- `export`: complete (`2026-12-08`) — rendered `24 fps` 1× delivery master on Colab `ce-cpu` (`master-24fps.mp4`, Colab torn down to `0` active assignments immediately), retimed to `30 fps` `1.25×` delivery (`exports/kolam-rak-azolla-halaman.mp4`, `85.600 s`, `-14.05 LUFS`, `-3.00 dBTP`) + `exports/kolam-rak-azolla-halaman.srt` (45 cues), visually verified decoded frames + native audio listening, `episode_qa.py --stage export` **`passed`** (`disclose: []`).
- `content_package`: complete (`2026-12-08`) — linted 10 non-`"Bikin"` titles against `exports/thumbnail.png`, wrote shared [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) for IG `@bikindihalaman.id` / YT Shorts `@bikindihalaman_id` / FB `Bangun Di Halaman`, `episode_qa.py --stage package` **`passed`** (`3/3` Search Queries `100%`, `disclose: []`).
- `drive_upload`: complete (`2026-12-08`) — blocking `gdrive.py sync kolam-rak-azolla-halaman` uploaded all 4 verified deliverables to <https://drive.google.com/drive/folders/1U3CX9pEVfkKKSm0hhff2w0vlVbUNgfp8>.

## Next action

Manual publishing to Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`) from the Google Drive deliverables folder, and review/merge of the Git archive PR targeting `main`.


