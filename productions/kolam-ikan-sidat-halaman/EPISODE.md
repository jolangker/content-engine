# Bikin Kolam Ikan Sidat Air Mengalir di Halaman

## Brief

- **Slug:** `kolam-ikan-sidat-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto` under active `--automation`). Evaluated a 10-topic zero-overlap editorial shortlist informed by `insights.py brief --board budidaya-di-halaman` (31 episodes, 88 posts) and `topic_inventory.py --board budidaya-di-halaman` (46 tracker rows + 1 active claim + open PR check). Selected Recommended Candidate #1: **Kolam Ikan Sidat (Unagi) Air Mengalir di Halaman** (*Backyard ponds* pillar).
- **Overlap check:** Checked all 46 `budidaya-di-halaman` episodes in Turso, active claim `para-para-anggur-halaman` (run-18), local untracked folders, and open GitHub PRs (`gh pr list --state open`, zero warnings). `topic_inventory.py --board budidaya-di-halaman --check "sidat unagi anguilla"` returned `0` matches. Clearly distinct from mud-drum swamp eels (`kolam-belut-dalam-drum`): Indonesian shortfin eel (*Anguilla bicolor*, *sidat* / *unagi*) grows in clear recirculating oxygenated water (`DO > 5–7 ppm`) with wall-climbing escape guards, dark PVC pipe hides, trickle biofiltration, dusk paste-feed *anco* trays, and zero mud odor.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Uses starter *elver/fingerling* stock from regional suppliers; shows a conservative gross collector estimate (`6 kg × Rp150.000 ≈ Rp900.000`, `estimasi pengepul / Mei 2026`) with no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH lighting/weather, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, from `boards/budidaya-di-halaman/AUDIO.json`), paired with `align_narration.py` forced alignment (`--auto-align`). Natural subtle delivery tags only (no `[whispering]` or `[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with frame-locked foley and subordinate diegetic yard/water/rain beds.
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
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + post-completion local artifact cleanup (user requested: "cleanup artifak produksi agar storage tetap lega setelah selesai")
```

## Topic discovery shortlist (10 zero-overlap candidates & delegated pick)

Editorial signals from `insights.py brief --board budidaya-di-halaman` (31 episodes, 88 posts): top outliers are high-curiosity, aspirational backyard builds with unmistakable physical structures and mechanical problem-solving (`rumah-walet-mini-halaman` 145.5× FB, `kandang-kelinci-pisah-urin` 55.9× FB, `menara-cabai-poros-kompos` 48.9× IG, `kandang-panggung-ayam-kampung` 29.8× FB, `stup-lebah-klanceng-halaman` 7.0× FB), and `Premature Build -> Turn` achieves `3.15×` median multiple (`44.94%` retention, `77.2%` 3s hold). Recent episodes covered `Hatchery and stock` (`corong-tetas-bibit-nila`, `kandang-murai-batu-halaman`) and `Related backyard builds` (`para-para-anggur-halaman`, active run-18).

| # | Candidate title | Pillar | Short editorial brief |
| --- | --- | --- | --- |
| **1 (Recommended & Selected)** | **Kolam Ikan Sidat (Unagi) Air Mengalir di Halaman** | Backyard ponds | Build a compact framed tarpaulin pond for *Anguilla bicolor* (Indonesian unagi) in clear recirculating water—distinct from mud swamp eels—solving overnight wall-climbing escapes, daytime light stress, high-DO biofiltration, dusk paste-feed fouling, rain freeboard loss, size cannibalism, and bottom sludge through to a weighed consumption harvest. |
| 2 | Kolam Udang Galah Shelter Bertingkat di Halaman | Backyard ponds | Establish a circular tarpaulin giant freshwater prawn (*Macrobrachium rosenbergii*) pond using multi-tier horizontal net shelters to break claw aggression, calcium mineral buffering for molting, aeration, and rain overflow. |
| 3 | Pagupon Panggung Merpati Pedaging di Halaman | Related backyard builds | Construct an elevated multi-compartment wooden pigeon loft for squab production, solving droppings buildup, double-nest brooding boxes, hooded anti-spill feeders, mineral grit, wind/rain eaves, and rat guards. |
| 4 | Rak Talang Bertingkat Kebun Stroberi di Halaman | Related backyard builds | Build a stepped backyard gutter rack for strawberries with porous drainage media, arched UV rain shelter against fruit rot, hanging berry collars, stolon runner management, brush pollination, and snail/bird barriers. |
| 5 | Kolam Bioflok Bundar Ikan Bawal Air Tawar di Halaman | Backyard ponds | Set up a circular wiremesh bioflok pond for freshwater pomfret (*Colossoma macropomum*) tackling liner-biting edges, swirling floc aeration, probiotic-molasses balancing, rain alkalinity drops, and conical bottom drainage. |
| 6 | Drum Budidaya Tauge Kacang Hijau Siram Terjadwal di Halaman | Feed and harvest | Assemble a light-tight vertical sprouting barrel with perforated false bottom, weighted stem press, gravity rinse timer, blackout lid against greening, and ant-moat feet for crisp 4-day bean sprout harvests. |
| 7 | Rak Toples Budidaya Kroto (Semut Rangrang) di Halaman | Feed and harvest | Build a shaded rack of glass weaver-ant (*Oecophylla smaragdina*) jars using water-and-oil leg moats, bamboo foraging bridges, sugar-water and insect feeders, rain shielding, and non-destructive jar harvesting. |
| 8 | Bak Pemijahan & Pembesaran Ikan Wader Pari di Halaman | Hatchery and stock | Set up a backyard *Rasbora lateristriata* spawning and grow-out basin using a raised marble/mesh egg-drop screen so parents cannot eat eggs, fine aeration, live micro-feed, rain overflow, and anti-jump netting. |
| 9 | Kolam Terasering Azolla Microphylla Pakan Alami di Halaman | Feed and harvest | Build a shallow terraced bamboo-tarp pond cultivating high-protein *Azolla* floating fern as live poultry/fish feed, balancing 50% shade against sun scorching, rain washout screens, and daily thinning harvests. |
| 10 | Rak Semai Microgreens Bertingkat Teras Halaman | Related backyard builds | Construct a sheltered backyard tiered microgreens tray rack solving damping-off mold via capillary bottom-watering, blackout germination weights, mesh airflow, ant moats, and rapid 10-day harvests. |

**Delegated selection rationale (`topic_selection: auto`):** Candidate #1 (**Kolam Ikan Sidat Air Mengalir di Halaman**) combines the board's proven high-curiosity aspirational commodity appeal ("ikan unagi mahal di halaman rumah", akin to Walet & Klanceng outliers) with fresh **Backyard ponds** pillar rotation, distinct clear-water RAS engineering (zero overlap with mud `kolam-belut-dalam-drum` or active vine/bird episodes), and unmistakable 2.5D cut-paper cutaway drama (climbing slime trails, stacked dark PVC pipe refuges, side trickle biofilter waterfall, dusk *anco* paste feeding, and glossy unagi eels).

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Assemble bare wooden-bamboo frame and marine-teal tarpaulin in backyard corner, fill with clear water, and release starter *Anguilla bicolor* sidat (`C1`) → next morning, wet slime trails streak over the rim and half the eels have vanished (`C2`).
2. **Round 1 (`s02`):** Sidat climb damp pond walls overnight (`C2`) → curve a smooth inward overhang lip around the rim and lock a tight fine-mesh frame lid (`bibir lengkung licin + tutup kasa rapat`) → climbing eel slides safely back in; full batch survives.
3. **Round 2 (`s03`):** Under scorching midday sun, nocturnal light-shy sidat pile up stressed in one corner (`C3`) → stack dark PVC shelter pipes (`pipa paralon gelap`) on the floor and stretch a sloped `70%` *paranet* shade canopy → eels tuck calmly inside shaded dark tubes.
4. **Round 3 (`s04`):** Three days later, stagnant pond water drops below high oxygen needs (`DO > 5–7 ppm`) making sidat gasp at the surface (`C4`) → connect a side trickle biofilter drum with tangential spray bar and bottom swirling aerator → luminous flowing oxygenated water restores lively swimming.
5. **Round 4 (`s05`):** Soft high-protein paste feed tossed loose dissolves instantly and clouds the water (`C5`) → lower a suspended shallow mesh *anco* tray (`nampan anco`) at dusk → sidat emerge to bite paste cleanly while water stays crystal clear.
6. **Round 5 (`s06`):** Heavy tropical rain lifts the waterline up to the rim, erasing dry freeboard (`C6`) → install a fine-screened vertical overflow standpipe (`pipa pelimpah berkasa halus`) routing excess water to a side yard trench → level stabilizes and mesh blocks every sidat.
7. **Round 6 (`s07`):** Month 2 uneven growth triggers large eels biting smaller tankmates (`C7`) → grade sizes with a slatted sorting basket (`keranjang bilah`) and slide a fine-mesh center divider (`sekat jaring`) → both zones feed evenly.
8. **Round 7 (`s08`):** Settled waste and paste crumbs gather beneath the PVC tubes raising toxic ammonia (`C8`) → add a screened central bottom drain with external red ball valve (`pipa kuras dasar berkeran`) flushing sludge to the backyard banana bed → pond floor gleams spotless.
9. **Stable system (`s09`):** Continuous lateral wide proof across passing rain and warm dappled sun showing all 7 upgrades protecting thriving sidat in flowing clear water.
10. **Monetization (`s10`):** At month nine, weigh `6 kg` of ~250 g consumption sidat in a hanging harvest basket beside the finished pond with world-anchored tag `6 kg × Rp150.000 ≈ Rp900.000` (`estimasi pengepul / Mei 2026`, conservative lower-middle collector estimate from `C9` Rp140.000–Rp300.000/kg range; zero profit promise).
11. **Closing (`s11`):** Golden-dusk wide 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id`.

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating away from recent episodes (`pasang`/`lalu`, `bentangkan`/`kemudian`, `plester`/`kemudian`, `dirikan`/`terus`), and scored via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Bare Tarp Frame & Overnight Vanishing Eels (`rakit` / `habis itu`) [Recommended & Selected under active `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn` [retention])
   - **`fails_when` check:** Passes — Frame 0 opens on bare sunlit corner & unassembled frame/tarp (`0.25 s` upright frame assembly), Sentence 1 is 18 words (`7.50 s <= 10.0 s`), `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`), and the wall-climbing cause waits for `s02`.
   - **Working title + cover hypothesis:** Title `"7 Perbaikan Kolam Ikan Sidat Air Mengalir di Halaman"` | Cover `"TERNAK UNAGI"` / `"DI HALAMAN"` (`4 words <= max_cover_words: 4`, zero spoken duplicate overlap).
   - **Spoken opening (25 words; S1 = 18 words):**
     `"Kalo kamu rakit bak terpal, habis itu kamu isi air dan bibit sidat, kamu sudah punya kolam sidat. Tapi besok paginya, separuh ikannya malah hilang."`
   - **Frame 0 & `< 1.0 s` motion:** Bare terracotta backyard corner with stacked frame poles and folded teal tarpaulin; at `t = 0.25 s` articulated 2-bone IK keeper snaps the frame upright, drapes the tarp, fills clear water, and releases sidat; dawn reveals glistening climbing trails and half the pond empty.
   - **On-screen line:** `TERNAK UNAGI` / `DI HALAMAN` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"DI HALAMAN"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.
   - **Linter panel (`script_lint.py` / `--stage script`):** **`79 / STRONG`** under `CONTRACT.json` (`ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`; `warnings: []`).

2. **Option 2 — Corner Frame & Midday Photophobic Crowding (`susun` / `begitu`)**
   - **Formula:** `premature-build-turn`
   - **Spoken opening (24 words; S1 = 17 words):**
     `"Kalo kamu susun rangka terpal di halaman, begitu kamu lepas bibit sidat, kamu sudah punya kolam sidat. Tapi pas siang terik, semuanya menumpuk stres."`
   - **Assessment:** Crisp 17-word Sentence 1, but weaker stakes (`72`) and curiosity (`66`) than the overnight escape mystery.

3. **Option 3 — Timber Frame & Day-3 Oxygen Gasping (`gelar` / `habis itu`)**
   - **Formula:** `premature-build-turn`
   - **Spoken opening (25 words; S1 = 18 words):**
     `"Kalo kamu gelar terpal di rangka kayu, habis itu kamu tuang bibit sidat, kamu sudah punya kolam sidat. Tapi tiga hari jalan, ikannya megap-megap lemas."`
   - **Assessment:** High stakes (`86`), but opens with surface gasping already used in `kolam-koi-filter-samping` rather than sidat's signature wall-climbing mystery.

**Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`rakit` / `habis itu`, `Formula: premature-build-turn`) because overnight vanishing sidat creates the strongest open curiosity loop (`CURIOSITY: 84`, `STAKES: 86`), spotlights sidat's most unforgettable real biological behavior right in `s02`, keeps Sentence 1 crisp at 18 words (`7.50 s`), and pairs cleanly with the non-duplicate 4-word `TERNAK UNAGI / DI HALAMAN` cover.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **236 spoken words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`: `25 + 22 + 22 + 22 + 20 + 21 + 20 + 22 + 15 + 25 + 22`). `episode_qa.py --budget 230 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local baseline in this clone (`budget again after its first take`); at the `2.30–2.40 words/s` planning pace observed on Fish Audio Liam, `236` words predicts `98.3–102.6 s` raw speech + `~4.0 s` pauses = **`~102.3–106.6 s` at 1×** (`~81.8–85.3 s` delivered at `1.25×` — centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`premature-build-turn`, 25-word spoken opening, bare-yard `t = 0.25 s` tarp-frame assembly Frame 0, complementary 4-word `TERNAK UNAGI` / `DI HALAMAN` cover).
- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`; weakest: `SPECIFICITY`; `warnings: []`; `disclose: []`; `throat-clearing: 0`; `voice-guardrails: clean`).
- **Cold-read & POV continuity check:** Read all 236 spoken words straight through without headings or cues. `"kamu"` resolves consistently to the sole backyard builder/keeper across all 11 scenes; every pronoun (`ikannya`, `Mereka`, `Airnya`, `adonannya`, `yang kecil`, `Semuanya`, `airnya`) resolves cleanly to its preceding noun; all 8 opening/upgrade verbs rotate cleanly (`rakit/isi`, `lengkungkan/kunci`, `susun`, `hubungkan`, `gantung`, `pasang`, `sortir`, `tambahkan`); all numbers (`Tiga hari`, `bulan kedua`, `Sembilan bulan`, `enam kilo`, `seratus lima puluh ribu`, `sembilan ratus ribu`) are spelled out naturally for Indonesian TTS.
- **Contract judged rules (script scope):**
  - `[pass]` `build-first`: Completes all 4 slots (`Kalo kamu rakit bak terpal, habis itu kamu isi air dan bibit sidat, kamu sudah punya kolam sidat. Tapi besok paginya, separuh ikannya malah hilang.`) starting on bare materials, first version in use, immediate observable mystery, ordinary punctuation.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (nocturnal wall climbing, midday light stress, stagnant low-DO water, paste-feed fouling, heavy rain overflow, size-disparity aggression, bottom ammonia sludge), each `~8.4–9.4 s` at 1×, natural varied transitions (`Tapi` strictly once in hook).
  - `[pass]` `same-system`: All 7 upgrades accumulate on the exact same backyard framed tarpaulin pond corner.
  - `[pass]` `final-job`: `s09` proves the finished flowing pond holds steady across sun and rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs `6 kg` consumption sidat beside the finished pond with world-anchored tag `6 kg × Rp150.000 ≈ Rp900.000` (`estimasi pengepul / Mei 2026`, conservative lower-middle collector estimate from `C9`), zero profit promise.
  - `[pass]` `event-map`: 17+ visible construction/operating events; every finished component is added on screen.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero channel intro or follow prompt.
  - `[pass]` `ear-test`: Completely followable from spoken audio alone.

## Visual storyboard, audio, verification & delivery record

- **Visual storyboard (`video/STORYBOARD.md`, `video/boards/storyboard.png`, `exports/thumbnail.png`):**
  - 11 scenes (`s01–s11`, `104.67 s` measured 1× / `83.73 s` at `1.25×`), 36 change-over-time poses, and standalone T1 Before/After diagonal-split thumbnail (`TERNAK UNAGI / DI HALAMAN!`, `4 words`).
  - `storyboard_lint.py --strict`: **`passed`** (`0` errors, `0` warnings, `max_push_streak: 1`).
  - `episode_qa.py --stage storyboard`: **`passed`** (`video/verification/quality-gate-storyboard.json`, `disclose: []`).
- **Narration, forced alignment, boundaries & SFX:**
  - Single continuous take synthesized with Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`), `236` spoken words, natively audited by ear (`listening: agent`, zero leaked tags, zero clipped syllables).
  - Forced-aligned via Whisper (`large-v3-turbo`, `0.9829` similarity, `tags_spoken: 0`, `clipped: []`; transparent `asr_verification.overridden: true` in `audio_meta.json` for 2 numeric orthographies + 1 assimilation verified verbatim by ear) + Wav2Vec2 CTC on Colab T4.
  - Placed via `audio_boundaries.place()` with post-splice EBU R128 normalization (`104.666667 s`, `3,140` frames @ `30 fps` / `2,512` frames @ `24 fps`; `S1 end: 5.759 s <= 10.0 s`, `"Tapi" start: 6.350 s <= 12.0 s`, `s10 total_hold: 3.095 s >= 3.0 s`, `s10→s11 gap: 2.450 s`, `10/10` interior quiet boundaries verified on both `proof.mp4` and `master-24fps.mp4`).
  - `sound_design.py`: `45/45` organic CC0/Pixabay SFX cues from `boards/budidaya-di-halaman/assets/sfx/manifest.json` (`bgm: none`), verified on exported master within `<= 0.021 ms`, `median_vocal_band_snr_db: 32.56 dB`, `longest_severe_masking_s: 0.0 s`.
- **Checks & Independent Film Jury (`video/REVIEW.md`):**
  - HyperFrames `lint` & `check`: `0` errors, `0` warnings, `0` info (`contrast: 9/9`, `craft: 573/573`, `layout: 0`, `audio: 0`).
  - `dom_lint.py`: **`passed`** (`11/11` scenes, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: cccf989d5255cfa7a148928352ee6b9b71e34d2d0bf69c794d7e9ecae23c2ca5`).
  - **Round 1 Jury (`REVISE`):** Flagged 10 P0/P1 craft issues (`s10` same-system/elevation/gantry/tag/dial, `s02` caption clearance & clipart badge, keeper IK across `s02–s08`, sentence-clean captions, `s10→s11` audio pacing & evening trickle, `s04–s09` framing variety, `s09`/`s11` red valve continuity, under-rim lineless pipes, 14-node *Anguilla* anatomy, thumbnail sky scrim/biofilter crop). All 10 resolved in revision pass and re-rendered to `proof.mp4` v2.
  - **Round 2 Jury (`PASS FOR DELIVERY`):** `19/19` contract judged rules **`[pass]`**, `0` open P0s, all 7 rubric dimensions `8.3–9.1 / 10` (`style_fidelity: 8.6`, `concept_wow: 8.5`, `motion_craft: 8.3`, `design_typography: 8.7`, `finish_texture: 8.4`, `sound_sync: 8.8`, `technical: 9.1`), `weakest_shot: s08 (f19, t=74.07s)` (minor non-blocking dry catch-pad tangent), `4` optional P1 notes recorded open.
  - `episode_qa.py --stage verification --dom-lint`: **`passed`** (`video/verification/quality-gate-verification.json`, `disclose: []`).
- **Delivery Export (`exports/kolam-ikan-sidat-halaman-1.25x.mp4`, `.srt`, `thumbnail.png`):**
  - Rendered 1× `24 fps` standard delivery master (`2,512` frames, `104.667 s`) on Google Colab, immediately tore down all Colab warm & orphaned sessions (`colab_runner.py down --session all` → `Active assignments: 0`, `0.00/hr`), restamped 1:1 to `30 fps` (`83.733 s`, `2,512` exact frames, `1080×1920`, H.264 `yuv420p` + AAC `192k`, `37,750,447 B`), time-stretched audio with pitch kept (`atempo=1.25`) + two-pass EBU R128 loudnorm (`-14.04 LUFS`, `-2.19 dBTP`, audited by ear), and generated `40`-cue retimed `.srt`.
  - `episode_qa.py --stage export`: **`passed`** (`video/verification/quality-gate-export.json`, `disclose: []`).
- **Content Package ([CONTENT_PACKAGE.md](CONTENT_PACKAGE.md)):**
  - Single shared manual-upload package for Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`). Recommended title (`57 chars`, `100/100` from 10 linted candidates, non-duplicate with 4-word cover `TERNAK UNAGI DI HALAMAN`): **`Kolam Ikan Sidat Air Mengalir dari Bak Terpal, Panen 6 Kg`**.
  - `episode_qa.py --stage package`: **`passed`** (`video/verification/quality-gate-package.json`, `disclose: []`).

## Google Drive upload (`drive_upload` — complete)

- **Status:** `ok` (`synced_at: 2026-12-08T01:55:38Z`, `uploaded: 4`, `updated: 0`, `skipped: 0`)
- **Folder URL:** [budidaya-di-halaman/kolam-ikan-sidat-halaman](https://drive.google.com/drive/folders/13JexzO5Kh1bIpSrlmZ_Ai2Imn6sYB3UJ)
- **Folder ID:** `13JexzO5Kh1bIpSrlmZ_Ai2Imn6sYB3UJ`
- **Remote path:** `budidaya-di-halaman/kolam-ikan-sidat-halaman`
- **Synced deliverables:**
  - `kolam-ikan-sidat-halaman-1.25x.mp4` (`37,750,447 B`, MD5 `3df3bc5e240731201a045e4c91e75ee5`, `uploaded`)
  - `kolam-ikan-sidat-halaman-1.25x.srt` (`2,902 B`, MD5 `b7eb89568f971dbb5a98cb12ec181606`, `uploaded`)
  - `thumbnail.png` (`395,163 B`, MD5 `6d6a0a1fca73020dc4bab44591c905aa`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`7,044 B`, MD5 `1c0771dcd4cf9b2b3e96ab0c894acf9d`, `uploaded`)

## Next action

Complete (`stage: drive_upload`, `status: complete`). All verified deliverables are uploaded to Google Drive for manual publishing across Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook Reels (`Bangun Di Halaman`). Tracked archive documents are committed and opened as a PR targeting `main`, and heavy local build/media artifacts have been cleaned up per user request to keep workspace storage free.
