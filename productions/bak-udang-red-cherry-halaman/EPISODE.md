# Bikin Bak Ternak Udang Hias Red Cherry di Halaman

## Brief

- **Slug:** `bak-udang-red-cherry-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation` with explicit pillar rotation audit across Turso tracker DB, `origin/main`, and open GitHub PRs). Selected Recommended Candidate #1: **Bak Ternak & Pendederan Udang Hias Red Cherry (*Neocaridina davidi*) di Halaman** (*Hatchery and stock* pillar — backyard twin-tub ornamental dwarf shrimp breeding & nursery station: bare-yard tub setup, overnight aged water + dried *daun ketapang*, air-driven sponge filter, bamboo-paranet cooling shade, fine-mesh screened rain overflow, crushed coral (*karang jahe*) calcium buffer against failed molting, framed mosquito-mesh (*kasa nyamuk*) predator lid against dragonfly nymphs, second *Java moss* nursery tub thinning, and first counted 200-shrimp oxygen-bag harvest).
- **Pillar rotation check:** Inspected all 39 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), `origin/main`, and open GitHub PR #75 (`apartemen-kepiting-bakau-halaman`) via `topic_inventory.py` and `gh pr list --state open`:
  - `bak-pemijahan-mas-koki` (#68) → *Hatchery and stock*
  - `kolam-ikan-gabus-di-halaman` (#69) → *Backyard ponds*
  - `rak-ulat-hongkong-halaman` (#70) → *Feed and harvest*
  - `bedengan-bawang-merah-halaman` (#71) → *Related backyard builds*
  - `kandang-puyuh-petelur-halaman` (#72) → *Related backyard builds*
  - `apartemen-kepiting-bakau-halaman` (open PR #75) → *Backyard ponds*
  - **Rotated pillar for this run:** ***Hatchery and stock*** (longest-unvisited pillar: 5 productions since `bak-pemijahan-mas-koki`, restoring full 4-pillar rotation while honoring the board's backyard aquaculture anchor).
- **Overlap check:** `topic_inventory.py --check "udang cherry hias"` returned **0** matches across all 39 `budidaya-di-halaman` productions in Turso, untracked local folders, `origin/main`, and open PR #75. Existing crustacean episodes cover food crayfish (`kolam-lobster-air-tawar`, `kolam-lobster-di-halaman`) and brackish mud-crab fattening (`apartemen-kepiting-bakau-halaman` in PR #75). **Zero** episodes cover freshwater ornamental dwarf shrimp (*Neocaridina davidi* / Red Cherry), *daun ketapang* tannin conditioning, sponge-filter shrimplet protection, rainwater mineral dilution / *karang jahe* molting rescue, dragonfly-nymph (*larva capung*) mesh exclusion, or *Java moss* twin-tub thinning.
- **Affiliate mode:** `off` (not requested).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides), validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed as `"kamu"` (the sole builder/keeper at one consistent sunny-to-shaded yard corner). Gross collector estimate only (`estimasi pengepul hias / Des 2026`); no profit or payback promises.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway shrimp tubs, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan:**
  - Narration: `use` — ElevenLabs `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-05`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/bubble beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy transient artifacts
```

## Destination accounts snapshot

Inherited full default manual publishing destination list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`):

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

## Topic discovery shortlist (`Hatchery and stock` pillar — delegated pick)

Evaluated 10 distinct *Hatchery and stock* candidates (informed by `insights.py brief --board budidaya-di-halaman` favoring visual surprise, tangible contraption upgrades, and crisp opening stakes) with zero overlap against all 39 existing productions and open PR #75:

1. **Bak Ternak & Pendederan Udang Hias Red Cherry (*Neocaridina davidi*) di Halaman *(Recommended & Selected)*** — Build a yard-corner plastic tub for ornamental Red Cherry shrimp, evolving from raw tap water through overnight aged water + *daun ketapang*, air-driven sponge filter (preventing shrimplet suction), bamboo-paranet cooling shade, fine-mesh screened rain overflow, crushed coral (*karang jahe*) calcium buffer against failed molting, framed *kasa nyamuk* lid blocking dragonfly nymphs, and second *Java moss* nursery tub thinning to a counted `200`-shrimp oxygen-bag harvest.
2. **Bak Pemijahan & Pendederan Ikan Manfish (*Pterophyllum scalare*) di Halaman** — Angelfish spawning tub with slanted ceramic egg-laying plate moved to an aerated hatching jar, live *kutu air* starter feed, shade roof, and sponge filter. Strong ornamental subject, though egg-transfer hatching resembles `bak-pemijahan-mas-koki`.
3. **Boks Indukan (Brooder) Anak Ayam Kampung (DOC) Lantai Kawat di Halaman** — Elevated wooden chick brooder with warm bulb, circular chick guard against corner piling, pebble-filled waterer, wire floor over rice-husk tray, and rat mesh to 30-day starter pullets. Practical non-aquatic alternative, though `budidaya-di-halaman` prioritizes aquaculture after two recent non-aquatic Related-pillar runs (#71, #72).
4. **Bak Penetasan Telur & Pendederan Ikan Gurame (*Osphronemus goramy*) di Halaman** — Gourami *sosog* palm-fiber nest with shallow aerated egg trays preventing oil-film suffocation, *kutu air*, and sorting. Compelling biology, though adult gourami already appeared in `kolam-gurame-di-halaman`.
5. **Bak Pemijahan & Corong Tetas Ikan Nila (*Oreochromis niloticus*) di Halaman** — Tilapia breeding pen with DIY plastic-bottle egg tumbler and floating *hapa* fry nets. Tilapia already covered in `minapadi-nila-di-halaman` and `jejak-kotoran-kolam-nila`.
6. **Bak Pemijahan & Seleksi Warna Ikan Koi (*Cyprinus rubrofuscus*) di Halaman** — Outdoor koi spawning pond with *kakaban* mats, aerated hatching, *kutu air*, and white-bowl *seleksi warna*. Overlaps visually with `bak-pemijahan-lele` (*kakaban*) and `bak-pemijahan-mas-koki` (white-bowl sorting).
7. **Kandang Penangkaran & Glodok Burung Parkit (*Melopsittacus undulatus*) di Halaman** — Shaded backyard aviary with external wooden *glodok* nest boxes, ant moats, rain eaves, and cuttlebone mineral blocks to weaned fledglings. Less aligned with board's aquaculture core.
8. **Bak Pemijahan & Pendederan Ikan Molly Balon (*Poecilia sphenops*) di Halaman** — Livebearer breeding tub with fry-escape mesh basket and hornwort shelter. Overlaps mechanically with `bak-ternak-guppy-halaman`.
9. **Bak Pendederan Bibit Sidat / Elver (*Anguilla bicolor*) di Halaman** — Shaded nursery tank with bundled dark PVC pipe hides, paste-feed tray, and size grading. Visually close to `kolam-belut-dalam-drum`.
10. **Rak Meja Pembibitan & Sungkup Semai Cabai Rawit di Halaman** — Raised bamboo seedling nursery table with capillary watering tray, UV rain arch, and insect mesh raising 200 vegetable plugs. Plant nursery rather than aquaculture hatchery.

- **Selection rationale (`topic_selection: auto`):** Candidate #1 (*Bak Ternak Udang Hias Red Cherry di Halaman*) directly rotates into the longest-absent pillar (**Hatchery and stock**), stays anchored in backyard aquaculture, introduces a completely fresh organism (`Neocaridina davidi`, crimson red against emerald *Java moss* and aqua water in Visual v6 2.5D cutaways), and packs 7 distinct biological/mechanical cause-and-effect turns without repeating prior episodes.

## Researched story chain (`SOURCES.md` C1–C8)

1. **Hook — Premature bare tub + tap water (`s01`):** Place dark plastic tub on bare yard bricks, fill with direct tap water (*air keran*) and release starter Red Cherry shrimp → next morning, tap chlorine/shock leaves shrimp lethargic and pale on the bottom (`C1`).
2. **Round 1 (`s02`):** Tap chlorine poisons shrimp → drain and refill with overnight aged water (*air endapan*) plus dried *daun ketapang* → shrimp regain bright crimson color and females carry eggs (`C1`).
3. **Round 2 (`s03`):** Week 3 newly hatched shrimplets get sucked into an ordinary powerhead filter → swap to gentle air-driven *filter spons* → shrimplets graze biofilm safely on the foam (`C2`).
4. **Round 3 (`s04`):** Midday tropical sun overheats the shallow outdoor tub and halts breeding → erect bamboo posts and stretch overhead *paranet* shade net → dappled shade cools water steadily (`C3`).
5. **Round 4 (`s05`):** Heavy tropical downpour lifts water level, threatening to wash shrimplets over the rim → fit a fine-mesh screened overflow pipe (*pipa pelimpah berkasa halus*) below the rim → excess rainwater exits cleanly while shrimp stay inside (`C4`).
6. **Round 5 (`s06`, causal side-effect of rain dilution):** Soft rainwater dilutes mineral hardness so several shrimp fail molting (`gagal ganti kulit`) → place rinsed crushed coral (*karang jahe*) calcium buffer inside the tub → shells harden cleanly after molting (`C5`).
7. **Round 6 (`s07`):** Nighttime open top lets predatory dragonfly nymphs (*larva capung*) ambush newly molted shrimp → fit a tight framed *kasa nyamuk* mosquito-mesh lid over the tub → predators blocked and colony thrives (`C6`).
8. **Round 7 (`s08`):** Month 2 crowding makes juveniles lose out on feed → add a second nursery tub (*bak pembesaran*) planted with lush *lumut jawa* (*Java moss*) + sponge filter and transfer half the batch → dense crimson coloration spreads evenly (`C7`).
9. **Stable system (`s09`):** Continuous tracking view under sun and passing drizzle proving cool water, buffered minerals, active overflow/aeration, predator-proof lid, and hundreds of vibrant crimson shrimp thriving (`C1–C7`).
10. **Harvest & gross estimate (`s10`):** Month 3 packing of **200 ekor** sorted Red Cherry shrimp into **2 oxygen-inflated bags** (`100 ekor/kantong`) on a side bench beside the finished station; world-anchored paper price tag (`200 ekor × Rp500 ≈ Rp100.000`, `estimasi pengepul hias / Des 2026`, conservative commercial wholesale benchmark from `C8`).
11. **Golden-dusk wide closing (`s11`):** 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in (no in-video end card; separate T1 `exports/thumbnail.png`).

## Hook options (v1 — delegated selection under active `--automation`)

Rotated opening verb and connector away from recent board episodes (`kandang-puyuh-petelur-halaman`: `paku`/`lalu`; `bedengan-bawang-merah-halaman`: `paku`/`kemudian`; `apartemen-kepiting-bakau-halaman`: `susun`/`lalu`; `bak-pemijahan-mas-koki`: `taruh`/`lalu`):

1. **Option 1 — Bare tub + tap water shock (`siapkan` / `begitu`) *(Recommended & Selected)*:**
   - **Mechanism:** Immediate toxicity/shock reveal — filling straight from the tap leaves bright red shrimp lethargic and pale overnight (`C1`), unlocking the aged-water + *daun ketapang* cutaway transformation in Round 1.
   - **Spoken opening:** `"Kalo kamu siapkan bak di halaman, begitu kamu isi air keran dan udang red cherry, kamu sudah punya bak udang. Tapi besok paginya, udangnya lemas pucat di dasar."` *(28 words; Sentence 1 = 20 words, predicted `~7.8–8.3 s <= 10.0 s`; `"Tapi"` at word 21, predicted `~8.2–8.7 s <= 12.0 s`.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare sunny yard corner with brick base, empty dark-slate plastic tub, garden hose/tap bucket, and starter shrimp bag; at `0.25 s`, the 2-bone IK keeper sets the tub onto the bricks.
   - **On-screen line:** `78 px` Bricolage Grotesque 800 cover (**Bak udang red cherry** / **di halaman sendiri** in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Powerhead shrimplet suction (`letakkan` / `habis itu`):**
   - **Mechanism:** Mechanical trap — newly hatched baby shrimp vanish straight into an ordinary filter intake (`C2`).
   - **Spoken opening:** `"Kalo kamu letakkan bak di halaman, habis itu kamu pasang filter mesin dan udang red cherry, kamu sudah punya bak udang. Tapi pas beranak, burayaknya tersedot ke mesin."` *(29 words; Sentence 1 = 21 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare yard corner with bricks, tub, and filter; keeper places tub and clips filter within `0.3 s`.
   - **On-screen line:** Cover **Bak udang red cherry / di halaman sendiri** + progressive captions.

3. **Option 3 — Bare midday sun stress (`pasang` / `setelah itu`):**
   - **Mechanism:** Tropical thermal shock — shallow open water overheats at noon, stopping breeding (`C3`).
   - **Spoken opening:** `"Kalo kamu pasang bak plastik di halaman, setelah itu kamu isi air dan udang red cherry, kamu sudah punya bak udang. Tapi pas tengah hari, airnya panas bikin udang stres."` *(30 words; Sentence 1 = 21 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner; keeper sets tub onto base bricks within `0.3 s`.
   - **On-screen line:** Cover **Bak udang red cherry / di halaman sendiri** + progressive captions.

- **Hook selection:** `hook_selection: auto` (delegated under active `--automation`). Selected **Option 1** (`siapkan` / `begitu`) because it starts from the purest unconditioned setup (zero aged water, zero *ketapang*, zero sponge filter, zero shade/moss), avoids recent verbs/connectors, keeps Sentence 1 crisp at `20` words (`~8 s <= 10.0 s`), and delivers an immediate vivid color shift (pale stressed shrimp → deep crimson *berried* females in Round 1) while saving Options 2 and 3 for Rounds 2 and 3.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Word count & budget:** **241 spoken words** across 11 scenes (`s01–s11`: `28 + 21 + 21 + 21 + 21 + 21 + 21 + 21 + 18 + 24 + 24`). `episode_qa.py --budget 245 --voice 5g0yKK2JwTRka0IG61Hh` reported no local `.media` cache in this clone (`budget again after its first take`); at the `2.4 wps` planning rate, `241` words predicts `100.4 s` speech + `~3.5 s` pauses ≈ **`~103.9 s` at 1×** (and across Pribs's observed `2.30–2.60 wps` range, `~96.2–108.3 s` at 1× = `~77.0–86.6 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`). Will reconcile exact timings after single-take synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **20 words** (predicted `~7.8–8.3 s <= 10.0 s`); `"Tapi"` arrives at word 21 (predicted `~8.2–8.7 s <= 12.0 s`), and `"Tapi"` appears **strictly once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (28-word 4-slot run, Frame 0 bare corner + `0.25 s` tub placement, `78 px` Bricolage Grotesque 800 cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 241 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard shrimp keeper; every pronoun (`udangnya`, `Warnanya`, `Anakan`, `Airnya`, `Cangkang barunya`, `Koloninya`, `bak pembesarannya`) resolves cleanly from the preceding spoken noun; all numbers (`Tiga minggu`, `bulan kedua`, `Bulan ketiga`, `dua ratus ekor`, `dua kantong`, `lima ratus`, `seratus ribu`) are spelled out as natural Indonesian.
- **Contract judged rules concerning the script (all pass):**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner, bricks, empty tub, hose/bucket + `0.25 s` tub placement + `78 px` cover + `46 px` captions.
  - `[pass]` `pictures-alone`: Visual sub-beats across `s01–s11` communicate bare setup, all 7 single-cause repairs, stable operation, 200-shrimp packing, and dusk wide closing without text dependence.
  - `[pass]` `event-density`: Every scene carries 2–3 concrete physical actions/state changes.
  - `[pass]` `motion-variety`: Planned shot scales alternate on every boundary (`wide → macro cutaway → close cutaway → medium-wide → medium → close cutaway → medium-wide → wide → wide-track → medium → wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: Decisive tub, cutaway organisms, shade, overflow, lid, and packing station span `>= 40%` (`65–85%` in macro cutaways) above `y=1380`.
  - `[pass]` `ear-test`: Cold-read passed with single `"kamu"` POV and zero unresolved pronouns.
  - `[pass]` `build-first`: Exact 4-slot hook starting on bare yard bricks & empty tub (`siapkan` / `begitu` / `bak udang` / `Tapi besok paginya, udangnya lemas pucat di dasar.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`21` words / `~8.4 s` each) across 7 distinct triggers (tap chlorine, filter suction, midday heat, rain overflow, soft-water failed molting, dragonfly nymph predation, overcrowding), with `"Tapi"` only in `s01` and natural transitions (`Kaporit air keran`, `Tiga minggu jalan`, `Pas tengah hari`, `Begitu hujan deras turun`, `Cuma gara-gara`, `Suatu malam`, `Masuk bulan kedua`).
  - `[pass]` `same-system`: Same backyard corner and starter tub accumulate all 7 upgrades visibly through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete shaded twin-tub station coping steadily under sun and passing rain before monetization.
  - `[pass]` `income-scene`: `s10` packs `200 ekor` into 2 oxygen bags beside the finished station with world-anchored price tag (`200 ekor × Rp500 ≈ Rp100.000`, `estimasi pengepul hias / Des 2026`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 events carry the runtime; every finished part enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked `#FFD44D` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Verification, Export & Packaging (`1.25×` Delivered Master)

- **Audio synthesis & alignment:** Single-take ElevenLabs `eleven_v4` (`Pribs – Friendly Casual Narration`, `5g0yKK2JwTRka0IG61Hh`) → `101.52 s` raw take (`240` aligned word tokens), placed cleanly across `10` scene boundaries into `109.000 s` `1×` timeline (`s01–s11`: `10.867 / 10.033 / 10.033 / 9.500 / 9.200 / 9.467 / 9.000 / 9.933 / 9.133 / 11.267 / 10.567 s`), `46` board organic SFX cues matched at `0.0 s` offset (`33.18 dB` median vocal-band SNR, `0.0 s` severe masking, `bgm: none`).
- **Storyboard, Verification & Independent Jury Review:**
  - `storyboard_lint.py --strict`: `passed` (`0` errors, `0` warnings).
  - `episode_qa.py --stage storyboard`: `passed` (`disclose: []`).
  - `dom_lint.py`: `passed` (`11` scenes checked, `0` G5 fails, `0` readcheck fails, `composition_sha256: c5e406874b0eabcf93024d6b9c817f8a8dffa57d6941297aed3290f123d14dc1`).
  - `npx hyperframes check --json`: `ok: true`, `0` errors (`13/13` contrast, `591` craft samples).
  - Independent Jury Pass 2 ([`video/REVIEW.md`](video/REVIEW.md)): **APPROVE FOR DELIVERY RENDER** (`0` open P0s, `0` open P1s, `19/19` judged rules `[pass]`, all 7 rubric dimensions `8.1–8.6 / 10`: `style_fidelity: 8.5`, `concept_wow: 8.4`, `motion_craft: 8.1`, `design_typography: 8.6`, `finish_texture: 8.3`, `sound_sync: 8.3`, `technical: 8.3`; verified `weakest_shot` and `s06` `2.32×` hero molting shrimp `wow_upgrade`).
  - `episode_qa.py --stage verification --dom-lint`: `passed` (`disclose: []`).
  - Preview server lifecycle: `npx hyperframes preview --status --json` verified `not-running` (no orphan preview processes held).
- **Delivery Master & `1.25×` Export (`ce-cpu` Colab + two-pass linear `loudnorm`):**
  - Rendered `1×` `24 fps` delivery master via Colab `ce-cpu` (`2,616` frames, `109.000 s`), verified `sound_design.py --export` (`passed`, `46/46` cues) & `audio_boundaries.py --export` (`passed`, `10/10` boundaries).
  - Retimed 1:1 frame-exact (`setpts=PTS/1.25,fps=30`, `atempo=1.25` pitch-kept, two-pass linear `loudnorm` `I=-14.0:TP=-1.5:LRA=7`) to `exports/bak-udang-red-cherry-halaman-1.25x.mp4`: `1080 × 1920`, `30.0 fps` (`2,616` frames), **`87.200 s`**, `37,183,212` bytes, SHA-256 `71d1e3ac43b864c127cce292051c6afa95ab1441a65fcb850946ef1871058066`, delivered loudness **`-14.03 LUFS` / `-2.09 dBTP` / `2.70 LU`**.
  - Generated sidecar SRT `exports/bak-udang-red-cherry-halaman-1.25x.srt` (`41` cues, `2,947` bytes, SHA-256 `2d88b82bed3ede10ac1680f2227203c1e9fff151266354dc768d37a280d3d982`) and standalone T1 cover [`exports/thumbnail.png`](exports/thumbnail.png) (`1080 × 1920`, `377,531` bytes, SHA-256 `829b4322a6654f00271846b104486cdba18a406f0d1ed1693143522f9f3780a5`).
  - Visual & native listening verification on `delivered-sheet.jpg` & `delivered-audio.mp3` passed cleanly; `episode_qa.py --stage export` returned `passed` (`disclose: []`).
- **Content Package (`content_package: complete`):** Written at [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) for manual publishing across inherited destinations (`@bikindihalaman.id`, `@bikindihalaman_id`, `Bangun Di Halaman`); affiliate mode `off`.

## Google Drive Upload (`drive_upload: complete`)

- **Command:** `gdrive.py sync bak-udang-red-cherry-halaman` (`status: ok`, `env_source: doppler`)
- **Synced timestamp:** `2026-12-05T19:04:27Z`
- **Remote path:** `budidaya-di-halaman/bak-udang-red-cherry-halaman`
- **Folder ID:** `1WHRWWqtk1l7VwxmUGE2Lt2kioL2HMQst`
- **Folder URL:** https://drive.google.com/drive/folders/1WHRWWqtk1l7VwxmUGE2Lt2kioL2HMQst
- **Uploaded deliverables (4 / 4):**
  - `bak-udang-red-cherry-halaman-1.25x.mp4` (`37,183,212` bytes, MD5 `719d70937f43f56b9036bc787c03f4c8`, `file_id: 1cBLtJBsDoVAXXCmrHlAyK1FdbFjyRmxo`)
  - `bak-udang-red-cherry-halaman-1.25x.srt` (`2,947` bytes, MD5 `86b12a58c643e6316babb67cf423b1f3`, `file_id: 1tMbqb6879EdK0Jo_HPTVVbobqT9w-Xbv`)
  - `thumbnail.png` (`377,531` bytes, MD5 `6b1bc0f39d04013f1aca77142c0e4ee9`, `file_id: 1A0YUAzhw6CdSZf_Q0GQBiWI6kSSVJq5s`)
  - `CONTENT_PACKAGE.md` (`8,022` bytes, MD5 `f47627e5e23ec6ec71f12331af2cab5b`, `file_id: 1a73N0QjCruhNE9rUdMhUWjfjGRy7CDwd`)

## Cleanup & Git Archive State

- Colab offload torn down via `colab_runner.py down` at pipeline completion.
- Per user request (`cleanup artifak produksi agar storage tetap lega setelah selesai`) and repository archive conventions, heavy transient renders/cache/media files (`exports/*.mp4`, `exports/*.srt`, `video/.media/`, `video/.hyperframes/`, `video/verification/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, runtime config JSONs) are cleaned after `drive_upload` verification, retaining durable Git archive files (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`).

