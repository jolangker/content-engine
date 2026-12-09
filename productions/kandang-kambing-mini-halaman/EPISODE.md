# Bikin Kandang Panggung Kambing Mini di Halaman

## Brief

- **Slug:** `kandang-kambing-mini-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Kandang Panggung Kambing Mini 2 Ekor di Halaman** (*Related backyard builds* pillar rotation — iconic backyard elevated timber-slat livestock housing, *Capra aegagrus hircus*).
- **Pillar rotation & insights alignment:** Inspected all 53 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), untracked local folders (`2`), `origin/main`, open GitHub PRs (`#99`, `#101`, `#103`, `#104`, `#105`), active concurrent claims (`kolam-udang-galah-halaman` in *Backyard ponds*, `boks-brooding-doc-halaman` in *Hatchery and stock*), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 platform posts; `Premature Build -> Turn` achieves `3.15×` median multiple and `77.2%` 3 s hold; top board outliers are iconic high-curiosity backyard animal & structural builds: `rumah-walet-mini-halaman` `145.5×` FB / `946k` views, `kandang-kelinci-pisah-urin` `55.9×` FB / `365k` views, `menara-cabai-poros-kompos` `48.9×` IG / `197k` views, `kandang-panggung-ayam-kampung` `29.8×` FB / `195k` views). Rotating into a non-fruit, non-poultry livestock build in *Related backyard builds* avoids repeating the recent fruit-plant streak (`para-para-anggur-halaman`, `tabulampot-jambu-kristal-halaman`, `rak-talang-stroberi-halaman`) and stays clear of both actively claimed pillars.
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "kambing"` and `--check "domba"` returned **0** matches across all 53 Turso DB rows, local folders, `origin/main`, and open PRs (`Warnings: []`). Distinct from `kandang-kelinci-pisah-urin` in species, architecture, and 6 of 7 husbandry mechanics (hoof-rot elevated hardwood slats, exterior trapezoidal *palungan* with `20 cm` neck openings, morning-dew rumen bloat *rak pelayuan rumput*, overhanging clay-tile roof with windward roll-down curtain, individual fattening bay divider against dominant headbutting, and airtight blue anaerobic silage drum for rainy days).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one sunlit backyard corner). Conservative gross live-sale estimate only (`50 kg × Rp70.000 ≈ Rp3.500.000`, `estimasi jual hidup / Des 2026`, lower bound of `Rp70.000–Rp85.000/kg` range); no profit or payback promise.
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

Evaluated internally under `--topic=auto` after inspecting `insights.py brief --board budidaya-di-halaman`, all 53 board rows in Turso, local folders, `origin/main`, and open PRs (`#99`, `#101`, `#103`, `#104`, `#105`):

1. **Kandang Panggung Kambing Mini 2 Ekor di Halaman (`kandang-kambing-mini-halaman`) — [RECOMMENDED & SELECTED]** (*Related backyard builds*)
   - *Brief:* Build a compact 2-head backyard elevated timber-slat goat pen (*kandang panggung kambing mini*, *Capra aegagrus hircus*) from bare yard ground posts—solving muddy hoof rot with `70 cm` elevated flat hardwood slats (`1.5–2 cm` gap), trampled forage with an exterior trapezoidal *palungan* feed bunk, morning-dew bloat (*kembung*) with a side grass-wilting rack, under-pen ammonia odor with a sloped manure/urine separator & sealed jerrycan, cold night rain drafts with an overhanging terracotta clay-tile roof & roll-down curtain, dominant bullying with a center bay divider & exterior water buckets, and rainy-day grass shortages with an airtight blue silage drum to a weighed 50 kg (2-head) live-sale estimate.
2. **Kolam Rak Azolla Microphylla Bertingkat di Halaman** (*Feed and harvest*)
   - *Brief:* Build tiered shallow framed tarpaulin trays growing high-protein floating *Azolla microphylla* fern for backyard poultry/fish feed, solving sun reddening with 50% paranet, nutrient depletion, mosquito/algae stagnation, rain washout, webworms, and overcrowding rot.
3. **Bak Budidaya Tutut (Keong Sawah) Air Mengalir di Halaman** (*Backyard ponds*)
   - *Brief:* Build a shallow terraced mud-sand basin for freshwater apple snails (*Pila ampullacea*) solving nocturnal rain escapes with inward rims, shell erosion with calcium shells/dolomite, stagnant mud rot with gentle trickle aeration, egg-laying stakes above waterline, and mud-purging harvest baskets.
4. **Tiang Panjat Buah Naga Merah di Halaman** (*Related backyard builds*)
   - *Brief:* Build a concrete/timber climbing pillar topped with a wheel/crossbar crown for red dragon fruit (*Hylocereus polyrhizus*) solving stem rot, branch crowding, nighttime hand-pollination, sunscald/ants, and bird pecking. *(Held back after three recent fruit-plant runs.)*
5. **Kolam Ikan Betok (Papuyu) Anti-Panjat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a backyard climbing-perch (*Anabas testudineus*) pond with inward rain-escape baffles, floating shade, screened overflow, bottom sludge drain, and size grading. *(Held back while `kolam-udang-galah-halaman` is actively claimed in Backyard ponds.)*
6. **Kandang Koloni Burung Kenari di Halaman** (*Hatchery and stock*)
   - *Brief:* Build a sheltered backyard canary (*Serinus canaria*) breeding cabinet solving conditioning aggression, woven nesting cups, ant moats, night draft shielding, and fledgling weaning. *(Held back while `boks-brooding-doc-halaman` is claimed and right after two bird runs.)*
7. **Kolam Budidaya Ikan Bawal Air Tawar di Halaman** (*Backyard ponds*)
   - *Brief:* Build a reinforced pond for freshwater pomfret (*Colossoma macropomum*) addressing sharp teeth puncturing thin liners, dawn low oxygen, heat stress, rain overflow, sludge, and size grading.
8. **Kumbung Mini Jamur Merang Jerami di Halaman** (*Related backyard builds*)
   - *Brief:* Build an insulated bamboo-and-plastic mini house cultivating straw mushrooms (*Volvariella volvacea*) on stacked fermented rice-straw beds, solving temperature drops, pasteurization, condensation drip, and daily button harvest.
9. **Kandang Koloni Entok (Mentok) Lantai Kering di Halaman** (*Related backyard builds*)
   - *Brief:* Build a dry-litter backyard Muscovy duck (*Cairina moschata*) pen with splash-free slatted head-dipping drinker trough, rainproof nesting cubbies, shade eaves, and night predator mesh.
10. **Bak Pemijahan & Pendederan Ikan Gurame Sarang Ijuk di Halaman** (*Hatchery and stock*)
    - *Brief:* Build a dedicated gourami (*Osphronemus goramy*) spawning & nursery station with floating palm-fiber (*ijuk*) nest basket, oily-egg transfer to aerated clear hatching basin, fine live starter feed, shade, and counted fingerlings.

**Why Candidate #1 wins:** Zero overlap across all 53 board productions and open PRs; aligns directly with `budidaya-di-halaman`'s highest-performing editorial pattern (iconic backyard animal/structural builds like `rumah-walet-mini-halaman`, `kandang-kelinci-pisah-urin`, and `kandang-panggung-ayam-kampung`); rotates cleanly away from both currently claimed pillars (*Backyard ponds*, *Hatchery and stock*) and the recent 3-episode fruit-plant streak; offers an unmistakable elevated stilt timber + clay-tile roof + exterior *palungan* + blue silage drum silhouette in Visual v6 2.5D diorama; and every husbandry claim and December 2026 live-goat price benchmark is directly verified in Kementan/Disnak/Medion primary sources.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Nail four wooden posts into bare yard ground and release two young goats (`C1`) → after three days, bare dirt turns muddy and softens hooves toward hoof rot (*busuk kuku*).
2. **Round 1 (`s02`):** Damp soil traps urine at hoof level (`C1`) → raise the pen `70 cm` onto elevated stilts with flat hardwood floor slats spaced `1.5–2 cm` → droppings fall through cleanly, hooves stay dry.
3. **Round 2 (`s03`):** Week 1 grass tossed on slats gets trampled and fouled (`C2`) → mount an exterior trapezoidal wooden feed bunk (*palungan luar*) behind `20 cm` head/neck openings → goats eat clean forage from outside without stepping on it.
4. **Round 3 (`s04`):** Dewy wet morning grass triggers tight rumen bloat (*kembung*, `C3`) → assemble a breezy side bamboo wilting rack (*rak pelayuan*) to air-dry freshly cut grass before feeding → belly stays calm and safe.
5. **Round 4 (`s05`):** Accumulated under-pen urine mixing with pellets releases pungent ammonia odor (`C4`) → fit a sloped under-floor separator routing dry pellets into a side bin and liquid urine into a sealed blue jerrycan → ammonia odor disappears.
6. **Round 5 (`s06`):** Nighttime rain and cold drafts make goats shiver (`C5`) → build an overhanging `30°` terracotta clay-tile roof (avoiding hot noisy zinc) with upper ridge ventilation and a roll-down windward canvas curtain → interior stays dry, quiet, and warm.
7. **Round 6 (`s07`):** Month 2 dominant goat headbutts and hogs feed (`C6`) → install a timber center divider creating two `120 × 120 cm` individual bays plus dual exterior hanging water buckets → both goats eat calmly and evenly.
8. **Round 7 (`s08`):** Multi-day heavy rain stops daily grass cutting (*ngarit*, `C7`) → pack chopped forage into an airtight clamped `150 L` blue plastic silage drum (`21 hari` anaerobic cure) beside the pen → steady stored feed rain or shine.
9. **Stable system (`s09`):** Continuous wide tracking proof shot showing all 7 improvements operating together across clearing rain and dappled sun.
10. **Monetization (`s10`):** Month 4 weighing of both fattened *Jawa Randu* goats (`25 kg` × 2 = `50 kg` combined live weight, `C8`) on a wooden tripod hanging sling scale beside the finished pen with world-anchored price tag `50 kg × Rp70.000 ≈ Rp3.500.000` (`estimasi jual hidup / Des 2026`, conservative lower bound of `Rp70.000–Rp85.000/kg` range `C9`, gross live-sale estimate only; zero profit/payback claim).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and temporal connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-murai-batu-halaman`: `pasang`/`lalu`; `kandang-kelinci-pisah-urin`: `dirikan`/`terus`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Four Wooden Posts on Bare Ground & Three-Day Muddy Hoof Risk (`paku` / `kemudian`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`77 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `CURIOSITY 84`, `STAKES 72`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare sunlit yard dirt with stacked timber posts/planks (`0.25 s` post hammering), Sentence 1 ends cleanly at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` hits at word 19 (`7.50 s <= 12.0 s`), and the soil-retention cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *7 Perbaikan Kandang Kambing Mini di Halaman Tanpa Bau* · Opening cover (`<= 4` words): `KANDANG KAMBING` / `PANEN 50 KG!` · T1 thumbnail: `LAHAN SEMPIT` / `KANDANG KAMBING!`.
   - **Spoken opening (29 words; S1 = 18 words):**
     `"Kalo kamu paku empat tiang kayu di halaman, kemudian kamu lepas dua kambing, kamu sudah punya kandang kambing. Tapi baru tiga hari, tanahnya malah becek bikin kuku rawan busuk."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit terracotta yard corner with raw stacked posts and wooden fence planks; at `t = 0.25 s`, the articulated 2-bone IK keeper hammers posts into the ground and nails perimeter planks, releases two young goats onto bare dirt, then 3 days later muddy urine-soaked ground clings to their hooves.
   - **On-screen line:** `KANDANG KAMBING` / `PANEN 50 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 50 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Corner Wooden Plank Enclosure & Hoof Damage (`pagari` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `65 WORKABLE`, `STAKES 86`, `CURIOSITY 84`).
   - **Spoken opening (28 words; S1 = 19 words):**
     `"Kalo kamu pagari pojok tanah pakai papan kayu, setelah itu kamu masukkan dua kambing, kamu sudah punya kandang kambing. Tapi baru tiga hari, lantainya malah becek bikin kuku rusak."`
   - **Assessment:** Strong tension, but slightly longer 19-word S1 and less rhythmically visual first action than hammering four concrete timber posts (`paku empat tiang kayu`).

3. **Option 3 — Ground Fence & Trampled Forage First (`susun` / `begitu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `65 WORKABLE`, `STAKES 72`, `CURIOSITY 84`).
   - **Spoken opening (27 words; S1 = 19 words):**
     `"Kalo kamu susun pagar kayu di tanah halaman, begitu kamu masukkan dua kambing muda, kamu sudah punya kandang kambing. Tapi tiga hari jalan, rumputnya malah terinjak kotor semua."`
   - **Assessment:** Opens on forage waste rather than the foundational stilt-floor elevation, making the structural progression less chronological than elevating the floor first in Round 1 and mounting the exterior *palungan* in Round 2.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`paku` / `kemudian`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.5 s`), fresh verb/connector rotation, single-cause purity (keeping odor strictly for Round 4), `77 STRONG` contract gate score (`warnings: []`), and natural chronological escalation from ground-floor mud up to stilt slats, *palungan*, wilting rack, under-pen separator, clay-tile roof, center partition, and silage drum.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 77 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `CURIOSITY: 84`, `STAKES: 72`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **231 words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`: `29 + 20 + 19 + 20 + 21 + 20 + 21 + 21 + 16 + 24 + 21`). `episode_qa.py --budget 232 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across prior board episodes, `231` words predicts `~96.7–101.8 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~100.5–105.6 s` at 1×** (`~80.4–84.5 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 29-word 4-slot run, Frame 0 raw stacked posts/planks on bare dirt + `0.25 s` post hammering, complementary 4-word cover `KANDANG KAMBING` / `PANEN 50 KG!`).
- **Story Loop telemetry:** `narrated_scene_count: 11`, opening loop in `s01` + 7 escalating problem–improvement rounds (`s02–s08`, including explicit late re-hook `Masalahnya, …` in `s08`), contrast + concrete proof signals true, explicit payoff in `s09–s10`, clean closing question in `s11`.
- **Cold-read & POV continuity check:** Read all 231 spoken words straight through without headings or visual cues. Caught and fixed an ambiguous phrasing (`kotornya` near manure context → `estimasi jualnya`) so every word reads cleanly aloud. `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`tanahnya`, `kukunya`, `Pakannya`, `Keduanya`, `dua kambing ini`) resolves directly from its preceding noun; all 8 build/upgrade opening verbs are unique (`paku`, `naikkan`, `pasang`, `susun`, `lapisi`, `bangun`, `bagi`, `padatkan`); all spoken numbers (`empat`, `dua`, `tiga`, `kedua`, `lima puluh`, `tujuh puluh ribu`, `tiga setengah juta`) are spelled naturally for Indonesian TTS; zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard dirt & stacked timber posts (`0.25 s` hammering) under `78 px` cover `KANDANG KAMBING` / `PANEN 50 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` depict post nailing, stilt hardwood slats, exterior *palungan*, side bamboo wilting rack, under-pen urine-manure separator, clay-tile roof + wind curtain, center divider + water buckets, blue silage drum, stable proof, 50 kg scale weighing, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate cleanly (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: Ground pen, stilt cutaway, *palungan*, wilting rack, under-floor separator, roof/curtain, dual bays, silage drum, hanging sling scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`paku` / `kemudian` / `kandang kambing` / `Tapi baru tiga hari, tanahnya malah becek bikin kuku rawan busuk.`) starting on raw timber and bare dirt.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`19–21` words / `~8.4–9.2 s` each at 1×) across 7 distinct triggers (muddy hoof floor, floor forage trampling, morning-dew bloat, under-pen ammonia odor, night rain drafts, dominant bullying, multi-day rain forage shortage), with `"Tapi"` strictly in `s01` and varied transitions (`Tanah lembap`, `Seminggu jalan`, `Suatu pagi`, `Lama-lama`, `Pas hujan angin malam hari`, `Masuk bulan kedua`, `Masalahnya`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` proves the completed elevated goat pen coping across clearing rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs `50 kg` (2 goats × `25 kg`) beside the finished pen with world-anchored price tag `50 kg × Rp70.000 ≈ Rp3.500.000` (`estimasi jual hidup / Des 2026`, conservative lower bound of `C9`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished mini goat pen + next-build question containing consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` (`LAHAN SEMPIT` / `KANDANG KAMBING!`) with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`kandang-kambing-mini-halaman`, owner `antigravity-kambing-mini-20261208`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9` from Kementan (Simponi Ternak Dec 2026, BBPP Kupang, BBPKH Cinagara, BBPP Batu), Disnak Jatim, PT Medion (Aug 2025 & Oct 2026), Tirto.id (Apr 2026), and university journals.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 77 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`231` words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08`, `episode_qa.py --stage storyboard` **passed**, `disclose: []`, `errors: []`, `warnings: []`) — [video/STORYBOARD.md](video/STORYBOARD.md) (11 frames, `longest_run: 1`, `status: animated`, refreshed from final Pass 3 delivery master: `47` images rendered cleanly at `1680×10651` in [video/boards/storyboard.png](video/boards/storyboard.png), standalone T1 Before/After [exports/thumbnail.png](exports/thumbnail.png) `1080×1920`).
- `audio`: complete (`2026-12-08`) — Single-take Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, `tts_model: s3-pro-free`, raw `95.713 s`, `231` words, natively listened: clean Indonesian pronunciation, zero leaked delivery tags, zero clipped syllables), aligned on Colab GPU via `align_narration.py` (`ctc_wav2vec2_forced`, `faster-whisper large-v3-turbo` `98.26%` similarity, `0` spoken tags, `0` clipped edges; 2 ASR numeric formatting diffs `"70 ribu"` / `"3.5"` verified numerically identical via native listen), placed on verified quiet boundaries via `audio_boundaries.py` (`10/10` boundaries passed, `>=270 ms` quiet margins, normalized mono `-16.6 LUFS` so HyperFrames stereo mix lands at `-13.60 LUFS`), total **`103.167 s`** at 1× (`2,476` frames @ `24 fps` → **`82.533 s`** delivered @ `30 fps` `1.25×`; `s01` first sentence ends `6.327 s <= 10.0 s`, `"Tapi"` at `7.010 s <= 12.0 s`; `s10` yellow total chip holds `3.106 s >= 3.0 s`), reconciled into `timing.json`, `audio_boundaries.json`, `timing-data.js`, `index.html`, and [video/STORYBOARD.md](video/STORYBOARD.md); authored and verified word-locked `sound_design.json` (`51` varied organic CC0/Pixabay cues from board SFX manifest, `bgm: none`, `>= 160 ms` interior cut silence guard, `sound_design.py --check` passed).
- `production` & `verification`: complete (`2026-12-08`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`, [video/REVIEW.md](video/REVIEW.md), [quality-gate-verification.json](video/verification/quality-gate-verification.json)) — Iterated through Pass 1 → Pass 2 → Pass 3 revisions (`composition_sha256: 08458de31b150a457b40af748bd0a289f9f2877c5befe97739272769333466ee`); Pass 3 `proof.mp4` (`103.167 s @ 30 fps`, `-13.60 LUFS / -1.34 dBTP`) passed `hyperframes check` (`ok: true`, `0` errors), `dom_lint.py` (`0` G5 fails, `0` readcheck fails), `audio_boundaries.py --export` (`10/10`), and `sound_design.py --export` (`51/51` cues, `30.39 dB` median vocal-band SNR, `0.0 s` severe masking); independent fresh-context **Film Jury** subagent issued **`PASS FOR DELIVERY`** (`8.5–8.9 / 10` across all 7 rubric dimensions, `19/19` judged rules `[pass]`, `0` open `P0`s) after auditing decoded Pass 3 frames (`f01`–`f24`), [exports/thumbnail.png](exports/thumbnail.png), and `proof-audio.mp3` natively.
- `export`: complete (`2026-12-08`, `episode_qa.py --stage export` **passed**, `disclose: []`, [quality-gate-export.json](video/verification/quality-gate-export.json)) — Rendered `24 fps` `delivery`-quality 1× master (`video/verification/master-24fps.mp4`, `2,476` frames, `103.167 s`, `audio_boundaries` `10/10` passed, `sound_design` `51/51` passed) on Colab L4, immediately tore down Colab (`colab_runner.py down --session all` → `Active assignments: 0`), and retimed 1:1 frame-exact (`2,476` frames → `30 fps`, `82.533 s`, pitch-kept `atempo=1.25`, two-pass linear EBU R128 `-14.04 LUFS / -1.92 dBTP`, H.264 High `yuv420p bt709` CRF 17 `+faststart`, AAC `188 kbps` 48 kHz stereo) into `exports/kandang-kambing-mini-halaman-1.25x.mp4` (`25,303,094 B`, MD5 `53e7215f9dc58ac72ed6c4643dc10c73`) plus 1:1 sidecar `exports/kandang-kambing-mini-halaman-1.25x.srt` (`33` cues, `2,641 B`, MD5 `4dd2d75840e3d7614e61453646857639`); verified decoded frames and listened natively to delivered `1.25×` audio.
- `content_package`: complete (`2026-12-08`, `episode_qa.py --stage package` **passed**, `disclose: []`, [quality-gate-package.json](video/verification/quality-gate-package.json)) — Authored [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (recommended title `Lantai Bilah & Drum Silase: Ternak 2 Kambing Tembus 50 Kg` `100/100` + 2 `100/100` alternatives, zero `"Bikin"` opener, non-duplicative with 4-word cover `LAHAN SEMPIT KANDANG KAMBING!`, 1,354-char shared caption with 3-Query Search Test, 5 hashtags including `#bikindihalaman`, `affiliate: off`, and exact file checksums).
- `drive_upload`: complete (`2026-12-08T19:36:25Z`, blocking `gdrive.py sync kandang-kambing-mini-halaman` `status: ok`, `env_source: doppler`) — Uploaded all 4 verified deliverables to Google Drive:
  - **Folder URL:** `https://drive.google.com/drive/folders/1K9WUQyfcKAPPqsmj9iGHr9dWwohSJ1l_`
  - **Folder ID:** `1K9WUQyfcKAPPqsmj9iGHr9dWwohSJ1l_`
  - **Remote Path:** `budidaya-di-halaman/kandang-kambing-mini-halaman`
  - **Synced Files:**
    - `kandang-kambing-mini-halaman-1.25x.mp4` — `25,303,094 B`, MD5 `53e7215f9dc58ac72ed6c4643dc10c73`, ID `1pNSrUXQH3Z3DQLis5nbjyC-3upN9ZEFR` (`uploaded`)
    - `kandang-kambing-mini-halaman-1.25x.srt` — `2,641 B`, MD5 `4dd2d75840e3d7614e61453646857639`, ID `1TveswdSnsCZNNX_m8qWT7WFkqXlDRqc0` (`uploaded`)
    - `thumbnail.png` — `343,920 B`, MD5 `0f4ecc71776a34a68820ff98075e673b`, ID `1dIR4m08-aXMpDo36lZeb0JgiAY_cfPrp` (`uploaded`)
    - `CONTENT_PACKAGE.md` — `5,605 B`, MD5 `043e66f30003b5336af9a14fcb9da04d`, ID `12Mh0C0U0sUZ_j92e2jIKGmHYW8sCubf9` (`uploaded`)

## Next action

- Complete! Ready for manual upload to Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`) from the synced Google Drive folder (`https://drive.google.com/drive/folders/1K9WUQyfcKAPPqsmj9iGHr9dWwohSJ1l_`) using [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) and [exports/thumbnail.png](exports/thumbnail.png).


## Revision 14 Packaging & Thumbnail Refresh (`2026-12-09`)

- **Scope:** Updated standalone thumbnail (`exports/thumbnail.png`), `CONTENT_PACKAGE.md`, and packaging/thumbnail rules in `CONTRACT.json` to board `budidaya-di-halaman` Revision 14 (`editorial v12 / visual v7`); existing delivered `v1` video `.mp4` and `.srt` remain untouched.
- **Thumbnail D (Visual v7 — X-Ray Secret Spotlight):** Full-width bright sunlit 2.5D elevated mini goat pen cutaway inside `1:1` safe crop, headline **`KANDANG KAMBING` / `ANTI BAU!`** (`#FFF9E8` / `#FFD44D`), dashed yellow spotlight ring + curved arrow + `PISAH URIN!` pill locking onto the sloped under-floor manure-urine separator chute, PVC elbow, and sealed blue jerrycan (`1080 × 1920`, `658,203` B, MD5 `05a238fe6bac339eb0a8d7dfdb4b38e8`, SHA-256 `7e1094f46ba09bd339cce1e2d3e24abb2673d2a815ac392606b22f556fe72bf8`).
- **Content package (T-1 CAPSLOCK + D-3 Relatable Pain):** Recommended title `TRIK ALAS MIRING INI BIKIN 2 KAMBING HALAMAN TETAP KERING!` (`58` chars, `100/100`, `25%` cover overlap, `3/3` Search Test queries passed), D-3 caption (`affiliate: off`), and quick-spec `Pinned Comment`.
- **Verification:** `episode_qa.py --stage package` **`passed`** (`disclose: []`, `warnings: []`).
- **Google Drive in-place re-sync (`2026-12-09T02:32:50Z`, `status: ok`, `updated: 2`):**
  - Folder: https://drive.google.com/drive/folders/1K9WUQyfcKAPPqsmj9iGHr9dWwohSJ1l_ (`remote_path: budidaya-di-halaman/kandang-kambing-mini-halaman`)
  - `thumbnail.png` (`658,203` B, MD5 `05a238fe6bac339eb0a8d7dfdb4b38e8`, `file_id: 1dIR4m08-aXMpDo36lZeb0JgiAY_cfPrp`, `updated`)
  - `CONTENT_PACKAGE.md` (`6,965` B, MD5 `55ece51fc2b3a5fac755837e1f21f155`, `file_id: 12Mh0C0U0sUZ_j92e2jIKGmHYW8sCubf9`, `updated`)
