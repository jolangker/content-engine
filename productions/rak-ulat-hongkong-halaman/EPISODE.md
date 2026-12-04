# Bikin Rak Ulat Hongkong di Halaman

## Brief

- **Slug:** `rak-ulat-hongkong-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto`, constrained by user prompt `"pilih topik dari pilar Feed and harvest"`). Selected Recommended Candidate #1 from the 10-topic *Feed and harvest* editorial shortlist below: **Rak Boks Ulat Hongkong (*Tenebrio molitor*) di Halaman** — building a 3-tier backyard wooden rearing rack from bare timber slats and shallow trays, solving 7 real single-cause constraints (wet bran mold, midday heat > 31 °C, ants, nocturnal geckos/mice, beetle egg cannibalism via a mesh-bottom spawning tray, tray crowding, and frass-mixed harvest via a wire-mesh sieve) through to a clean `3 kg` weighed first harvest plus sifted frass fertilizer.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [contract](../../boards/budidaya-di-halaman/CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`) and validated with `episode_qa.py --contract`.
- **Overlap check:** Ran `python3 .agents/skills/shortform-production/scripts/topic_inventory.py --board budidaya-di-halaman` and `--check "ulat hongkong tenebrio mealworm"` plus `gh pr list --state open` (`0` open PRs; `32` local tracker entries on this board + `2` untracked unrelated folders). Prior *Feed and harvest* episodes cover BSF maggots (`maggot-jalan-ke-wadah`), field/collared crickets (`kandang-jangkrik-kalung-halaman`, `boks-ternak-jangkrik-halaman`), and Tubifex sludge worms (`rak-cacing-sutra-halaman`). Zero episodes cover **ulat hongkong (*Tenebrio molitor*)**, **dry wheat-bran substrate + vegetable hydration**, **mesh-bottom beetle egg-drop separation**, or **tiered wire-sieve frass-vs-mealworm harvest**. Distinct silhouette and causal chain from all prior episodes.
- **Audience & POV:** Indonesian-speaking general viewers curious about backyard live-feed cultivation, addressed consistently as `"kamu"` (the sole builder/keeper at one yard corner). Framed strictly as a household 3-tier rack (`6` grow trays) with a conservative gross market estimate (`Rp70.000/kg`, Des 2026) and zero profit/payback claims.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`, `30 fps` delivered at `1.25×` from a `24 fps` 1× master). 1× composition window `90.0–112.5 s` (`72.0–90.0 s` delivered at `1.25×`). Separate `exports/thumbnail.png` (T1 Before/After Diagonal Split) delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan (inherited from board contract):**
  - Narration: `use` — board default ElevenLabs voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json) with `eleven_v4`.
  - BGM: `none` across the entire episode.
  - SFX: `use` — event-locked organic SFX from [board SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json) plus subordinate diegetic yard/rain/ambient beds.
- **Affiliate mode:** `off` (not requested).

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

Inherited full default manual publishing destination list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and the closing handle cue (`@bikindihalaman.id` from the first listed account):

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

## Topic discovery shortlist (`Feed and harvest` pillar — delegated pick)

Evaluated 10 distinct backyard *Feed and harvest* candidates excluding already-covered BSF maggots, crickets, and Tubifex:

1. **Rak Boks Ulat Hongkong (*Tenebrio molitor*) di Halaman (Recommended & Selected)** — Multi-tier backyard rack of dry wheat-bran trays with vegetable-slice hydration, shade roof, ant moats, wire-mesh predator door, a **mesh-bottom beetle spawning tray** that stops egg cannibalism, and a **wire-sieve harvest** separating clean golden mealworms from organic frass fertilizer.
2. **Kolam Dangkal Azolla (*Azolla microphylla*) Pakan Ternak di Halaman** — Shallow framed tarp pan for fast-multiplying floating aquatic fern used as high-protein poultry/fish feed, solving sun-scorch, rain washout, nutrient replenishment, snails, and skimming-net harvest. *(Less visually distinct from prior tarp-pond builds.)*
3. **Bak Kultur Kutu Air (*Daphnia magna*) Pakan Burayak di Halaman** — Shaded backyard plastic-tub culture for fry live feed using green-water feeding, rain cover, gentle aeration, and fine-mesh selective harvesting. *(Microscopic subjects read less vividly at 360 px mobile scale.)*
4. **Rak Kotak Cacing Tanah (*Lumbricus rubellus*) Pakan & Kascing di Halaman** — Stacked ventilated worm bin solving waterlogging, sour kitchen waste, ants, heat, and light-migration vertical harvest. *(Visual motif closer to prior `rak-cacing-sutra-halaman`.)*
5. **Rak Boks Ulat Jerman (*Zophobas morio*) dengan Sekat Pupa di Halaman** — Giant mealworm rack centered on isolating individual larvae in small pupation cups to trigger metamorphosis, plus hydration and sifting harvest. *(Niche compared to *Tenebrio molitor*.)*
6. **Kolam Bertingkat Lemna (*Duckweed*) Pakan Ikan di Halaman** — Dual-tub sunlit duckweed trays with algae suppression, wind baffles, and fine-net skimming for herbivorous fish. *(Visually repetitive with tarp ponds.)*
7. **Menara Botol Penetasan & Kultur *Artemia* di Halaman** — Inverted clear-bottle rack with bottom air-swirl and phototaxis light-beam bottom-valve harvesting separating cysts from orange nauplii. *(Smaller kitchen-counter scale than a yard build.)*
8. **Boks Koloni Kecoa Dubia (*Blaptica dubia*) Pakan Ikan & Reptil di Halaman** — Smooth-walled ventilated bin with vertical cardboard hides, produce hydration, frass screen, and nested sorting buckets. *(Narrower audience comfort in Indonesia than songbird/fish feed.)*
9. **Kandang Bak Bekicot / Keong Terkendali Pakan Bebek di Halaman** — Contained backyard snail box with escape lip, shade/moisture cover, drainage gravel, and basket collection. *(Lower demand than live bird/fish feed.)*
10. **Rak Nampan *Fodder* Kecambah Jagung Pakan Unggas di Halaman** — 4-tier sloped sprouting rack growing 7-day green corn fodder mats from dry seeds, solving drainage mold, airflow, heat, rodents, and whole-mat harvest. *(Strong runner-up; *Tenebrio molitor* has stronger Indonesian live-feed familiarity and a sharper mechanical cutaway via the mesh-bottom beetle box + harvest sieve.)*

**Why Candidate #1 won:** *Ulat hongkong* is one of Indonesia's most recognizable backyard live feeds (for songbirds, ornamental fish, and poultry), has zero overlap with prior episodes, offers a distinct 3-tier dry-substrate wooden rack silhouette, features two unforgettable mechanical cutaways (the `1–2 mm` mesh-bottom beetle egg-drop separator and the wire-mesh frass/mealworm harvest sieve), and pairs directly with peer-reviewed entomology (`Morales-Ramos et al. 2024`) and dated Indonesian market data (`Des 2026`).

## Researched story chain (`SOURCES.md` C1–C10)

1. **Hook — Premature first system (`s01`):** Stack shallow wooden trays with dry wheat bran (*dedak gandum*) on a bare yard corner rack, scatter starter *ulat hongkong*, and mist/sprinkle water directly on top (`C1`) → next morning, the wet bran clumps with fuzzy mold and larvae turn sluggish (`C2`).
2. **Round 1 (`s02`):** Direct water ruins dry wheat bran with mold/pathogens → replace wet bedding with dry wheat bran and lay thin fresh chayote slices (*irisan labu siam*) on top → bran stays loose and dry while golden larvae gather safely to drink (`C2`).
3. **Round 2 (`s03`):** Midday sun heats open trays above `31 °C` and bright light stresses dark-loving larvae → install a sloped wide-eave shade roof (*atap teduh miring bertritisan lebar*) over the rack → trays turn cool and dim, feeding resumes actively (`C3`).
4. **Round 3 (`s04`):** Next morning, red ants march up the four rack legs into the trays → place water-filled bowls (*mangkuk air*) beneath all four legs → ant column stops dead at the water moat (`C4`).
5. **Round 4 (`s05`):** At night, geckos (*cicak*) and mice slip into the open shelves → enclose the rack perimeter with framed fine wire-mesh doors (*pintu kawat ram*) → airflow stays open while nocturnal predators are blocked (`C5`).
6. **Round 5 (`s06` — signature mechanism):** Weeks later, matured black beetles (*kumbang*) cannibalize their own eggs in the bran → transfer beetles into a dedicated top **mesh-bottom box (*boks beralas kasa*)** stacked over a bran collection tray → eggs drop safely through the fine mesh into the lower nursery tray out of the beetles' reach (`C6`).
7. **Round 6 (`s07`):** Month 2, hatched larvae crowd densely in one tray and growth slows → divide larvae evenly across all 6 lower grow trays (`<= 500 g/tray`) and top up fresh dry wheat bran → larvae grow plump and uniform (`C7`).
8. **Round 7 (`s08` — harvest mechanism):** At harvest (~Day 60), hand-scooping pulls dusty frass (*debu kotoran*) mixed with mealworms → pour trays onto a framed wire-mesh sieve (*saringan kasa*) over a bucket → fine dry frass drops cleanly as garden fertilizer while clean golden mealworms stay pure on top (`C8`).
9. **Stable system (`s09`):** Continuous wide proof of the shaded, dry, ant-moated, wire-meshed 3-tier rack with beetles laying overhead and 6 lower trays full of healthy golden mealworms (`C1–C8`).
10. **Harvest & gross estimate (`s10`):** Beside the finished rack, `3 kg` of clean sifted mealworms go onto a hanging scale (`3 kg × Rp70.000 ≈ Rp210.000`, `estimasi · pasar lokal · Des 2026`, conservative lower-end Indonesian market benchmark, gross estimate only, `C9–C10`).
11. **Golden-dusk wide closing (`s11`):** 5-plane parallax pull-out showing the completed rack, sifter, and harvest basket under golden dusk with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in.

## Hook options (v1 — delegated selection under active `--automation`)

Rotated opening verb and temporal connector away from recent board episodes (`kolam-patin-di-halaman`: `dirikan` + `terus`; `boks-ternak-jangkrik-halaman`: `rakit` + `habis itu`; `rak-cacing-sutra-halaman`: `pasang` + `lalu`).

1. **Option 1 — Open bran rack + direct water spray → overnight clumped moldy bran (Recommended & Selected)**
   - **Mechanism:** Counter-intuitive beginner mistake (watering insects like plants) that immediately triggers a dramatic overnight visual failure (`C2`) and establishes the core dry-substrate rule of mealworm farming.
   - **First verb / connector:** `tata` / `kemudian`
   - **Spoken opening:** `"Kalo kamu tata rak nampan dedak, kemudian kamu tebar ulat dan percikkan air, kamu sudah punya rak ulat hongkong. Tapi besoknya, dedaknya menggumpal berjamur."` *(25 words; Sentence 1 = 19 words, predicted `7.4–7.9 s <= 10.0 s`; `"Tapi"` at word 20, predicted `7.8–8.3 s <= 12.0 s`.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw wooden rack rails, stacked empty shallow trays, and a wheat-bran sack; at `0.25 s`, 2-bone IK keeper slides the first bran-filled tray onto the rack.
   - **On-screen line:** Opening `78 px` Bricolage Grotesque 800 cover (**Rak ulat hongkong** / **di halaman sendiri** in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Unshaded yard rack → midday overheating & glare stress**
   - **Mechanism:** Immediate thermal/light aversion problem (`C3`).
   - **First verb / connector:** `susun` / `begitu`
   - **Spoken opening:** `"Kalo kamu susun rak nampan dedak di halaman, begitu kamu tebar bibit, kamu sudah punya rak ulat hongkong. Tapi pas tengah hari, ulatnya gelisah kepanasan."` *(26 words; Sentence 1 = 18 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare corner with wooden rack posts; keeper stacks trays within `0.3 s`.
   - **On-screen line:** Cover **Rak ulat hongkong / di halaman sendiri** + progressive captions.

3. **Option 3 — Single mixed beetle-and-bran tray → beetles eating their own eggs**
   - **Mechanism:** Biological cannibalism puzzle (`C6`).
   - **First verb / connector:** `isi` / `setelah itu`
   - **Spoken opening:** `"Kalo kamu isi nampan kayu dengan dedak, setelah itu kamu lepas kumbang induk, kamu sudah punya ternak ulat hongkong. Tapi telurnya malah habis dimakan kumbang."` *(26 words; Sentence 1 = 19 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare wooden tray and bran bowl; keeper pours bran and releases black beetles within `0.3 s`.
   - **On-screen line:** Cover **Rak ulat hongkong / di halaman sendiri** + progressive captions.

- **Hook selection:** `hook_selection: auto` (agent choice under delegated `--automation`, not human approval). Selected **Option 1** because misting water on dry wheat bran is an instantly visual, relatable mistake whose fuzzy mold reversal hooks viewers in seconds, while Options 2 and 3 become high-impact Rounds 2 and 5 on the exact same rack.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **249 spoken words** (`25 + 22 + 22 + 22 + 23 + 23 + 24 + 22 + 19 + 25 + 22`). `episode_qa.py --budget 252 --voice 5g0yKK2JwTRka0IG61Hh` reported no local `.media` cache yet (`budget again after its first take`); at the `2.4 words/s` planning default `249` words predicts `103.8 s` raw speech (`fits: true` in `[90.0, 112.5]`), and at Pribs's empirical `~2.55 words/s` pace predicts `~97.6 s` speech + `~4.4 s` seams/holds = **`~102.0 s` 1×** (`~81.6 s` delivered at `1.25×`). Will re-verify exact measured timings after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 = **19 words** (predicted `7.4–7.9 s <= 10.0 s`); `"Tapi"` arrives at word 20 (predicted `7.8–8.3 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (25-word 4-slot spoken run, Frame 0 bare yard corner + `0.25 s` tray assembly, `78 px` Bricolage Grotesque 800 cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 249 spoken words continuously without headings or visual cues. `"kamu"` refers consistently to the single backyard builder; every pronoun and noun reference (`dedaknya`, `semutnya`, `telurnya`, `tumbuhnya`, `kotorannya`, `raknya`, `estimasinya`) resolves unambiguously from preceding speech; zero raw symbols or abbreviations (`"tiga puluh derajat"`, `"tiga kilo"`, `"tujuh puluh ribu"`, `"dua ratus sepuluh ribu"`).
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner & raw rack/tray/bran materials with `0.25 s` tray placement, `78 px` cover, and `46 px` captions.
  - `[pass]` `pictures-alone`: Ordered visual sub-beats across `s01–s11` show the starter rack, all 7 single-cause problems/fixes, wire-sieve harvest, hanging weigh-in, and golden-dusk closing without relying on text.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical sub-beats and observable state changes.
  - `[pass]` `motion-variety`: Planned shot scales alternate across cuts (`wide -> macro cutaway -> wide -> medium -> medium-wide -> macro cutaway -> close cutaway -> medium -> wide -> medium -> wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: Active tray, cutaway mechanism, sieve, and scale occupy `>= 40%` (`65–85%` in macro cutaways) of frame width.
  - `[pass]` `ear-test`: Cold read passed with zero unresolved pronouns, abbreviations, or speaker shifts.
  - `[pass]` `build-first`: 4-slot hook starts on bare materials (`tata rak nampan dedak` / `kemudian` / `tebar ulat dan percikkan air` / `rak ulat hongkong` / `Tapi besoknya, dedaknya menggumpal berjamur.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause problem–improvement rounds (`22–24` words / `~8.6–9.5 s` each) across 7 distinct triggers with `"Tapi"` only in the hook and 6 varied transitions (`Pas tengah hari`, `Besok paginya`, `Malam harinya`, `Beberapa minggu kemudian`, `Masuk bulan kedua`, `Giliran panen`).
  - `[pass]` `same-system`: All 7 upgrades remain legible on the same 3-tier backyard rack through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete rack running cool, dry, pest-free, with beetles laying overhead and 6 trays full of healthy larvae before monetization.
  - `[pass]` `income-scene`: `s10` weighs `3 kg` beside the finished rack with world-anchored paper price tag (`3 kg × Rp70.000 ≈ Rp210.000`, `estimasi · pasar lokal · Des 2026`, gross estimate only).
  - `[pass]` `event-map`: 17 events carry the `~102 s` 1× runtime; every finished component is visibly installed by `"kamu"`.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question with consecutive `"bikin di halaman"`, zero channel intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked in `#FFD44D` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Storyboard, audio, animation & verification

- **Storyboard (`stage: storyboard`):** Initialized HyperFrames cleanly inside `video/`, inherited `frame.md` (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`) and Visual v6 procedural kits (`mark-making.js`, `motion-kit.js`, `world-v6.js`, `assets/sfx/`), authored deterministic renderer `video/assets/mealworm-v6.js`, `video/STORYBOARD.md`, `video/boards/storyboard.png`, and standalone T1 Before/After diagonal-split `exports/thumbnail.png`. Passed `episode_qa.py --stage storyboard` (`video/verification/quality-gate-storyboard.json`, `status: passed`, `disclose: []`).
- **Audio & sound design:** Synthesized single-take `eleven_v4` narration (`Pribs`, `5g0yKK2JwTRka0IG61Hh`, `request_sha256: ce3ac07d47ab5eab100008c39a9715c65e867ffbfd750293b3af06089e09a865`, `247` spoken words, Sentence 1 ends at `6.65 s <= 10.0 s`, `"Tapi"` at `6.98 s <= 12.0 s`), locked onto `10/10` exact quiet `30 fps` scene boundaries (`assets/audio/narration-placed.wav`, `104.00 s` at `1×`), and scored `47` frame-aligned CC0/Pixabay organic SFX cues (`bgm: none`, `30.06 dB` median vocal-band SNR). Natively listened (`listening: agent`) to raw narration, 1× proof mix (`verification/proof-mix.mp3`), and delivered 1.25× mix (`verification/delivered-mix.mp3`).
- **Colab offload note:** `colab_runner.py check` verified `2,499.91` compute units via Doppler, but `colab ssh` returned HTTP 403 (`runtime-proxy token may lack permission`); renders completed cleanly via local HyperFrames execution (`colab_runner.py down` verified zero active Colab sessions at pipeline end).
- **Independent review (`independent_review: subagent`) & craft overhaul:** Fresh-context `research` subagent (`2867fd721e69d64370cf57298d172bfd`) reviewed `proof.mp4` in two passes. Pass 1 flagged 6 P0s (split closing `"bikin di halaman"`, idle `s09`, 4-vs-6 trays & closed-door `s07`, pre-filled `s01` Frame 0, undersized/ghosted `s08`, stiff keeper poses). All 6 P0s and core P1s were resolved, re-rendered in `proof.mp4`, and re-verified in Pass 2: **19/19 judged rules `[pass]`**, all 7 rubric dimensions above the `7.5` floor (`style_fidelity: 8.3`, `concept_wow: 8.4`, `motion_craft: 7.8`, `design_typography: 8.1`, `finish_texture: 7.9`, `sound_sync: 8.6`, `technical: 8.7`; mean `8.26/10`), `0` open P0s. Recorded in [video/REVIEW.md](video/REVIEW.md) (`composition_sha256: 2d688b17d670c44ea056b229e1615e89dd53e11820d9956336bb1be465bf83b1`).
- **Verification gate (`stage: verification`):** Passed `episode_qa.py --stage verification --dom-lint` (`video/verification/quality-gate-verification.json`, `status: passed`, `disclose: []`, `g5_fails: 0`, `readcheck_fails: 0`).

## Export & content package

- **Master & 1.25× retimed delivery:** Rendered high-quality `24 fps` 1× master (`video/verification/master-24fps.mp4`, `104.00 s`, `63.3 MB`), verified `audio_boundaries.py` (`10/10`) and `sound_design.py` (`47/47`), then restamped `24 fps -> 30 fps` (`-vf setpts=PTS/1.25,fps=30`, two-pass `loudnorm=I=-14.0:TP=-1.5:LRA=11` + `atempo=1.25`, `-crf 18`, `+faststart`) into `exports/rak-ulat-hongkong-halaman.mp4` (`83.200 s`, `1080×1920`, `30.0 fps`, `2,496` frames, `29,287,962 bytes`, `-14.03 LUFS`, `-1.65 dBTP`, SHA-256 `9177a37179bd6db41c79fbe51e911ac15589422164490131039f14f3f813ed5b`), paired with `1.25×` sidecar `exports/rak-ulat-hongkong-halaman.srt` (`49` cues, `3,269 bytes`) and standalone `exports/thumbnail.png` (`1080×1920`, `474,707 bytes`).
- **Export gate (`stage: export`):** Passed `episode_qa.py --stage export --film exports/rak-ulat-hongkong-halaman.mp4` (`video/verification/quality-gate-export.json`, `status: passed`, `disclose: []`).
- **Content package (`stage: content_package`):** Wrote shared copy-ready [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) for all 3 inherited accounts in `ACCOUNTS.json` (`@bikindihalaman.id`, `@bikindihalaman_id`, `Bangun Di Halaman`), with recommended title `"Bikin Rak Ulat Hongkong di Halaman: 7 Perbaikan sampai Panen 3 Kg"`, `<= 5` hashtags including `#bikindihalaman`, verified delivery metadata, and explicitly unset optional manual upload settings.

## Google Drive upload (`stage: drive_upload`)

- **Status:** `ok` (`gdrive.py sync rak-ulat-hongkong-halaman`, `env_source: doppler`)
- **Folder URL:** https://drive.google.com/drive/folders/1odE0OXVeGzV6Xc7nE2itJ6MyVnOJ4s2Z
- **Folder ID:** `1odE0OXVeGzV6Xc7nE2itJ6MyVnOJ4s2Z`
- **Remote path:** `budidaya-di-halaman/rak-ulat-hongkong-halaman`
- **Synced at:** `2026-12-04T20:27:05Z`
- **Uploaded files (`4` uploaded, `0` updated, `0` skipped):**
  - `rak-ulat-hongkong-halaman.mp4` (`29,287,962` bytes, MD5 `44dc95f1ffed57aaae31dab95813abf6`)
  - `rak-ulat-hongkong-halaman.srt` (`3,269` bytes, MD5 `d502d9a65000c546bb249fc8b61a902a`)
  - `thumbnail.png` (`474,707` bytes, MD5 `aa3ec40f29f2deda8305543f01d2d4cc`)
  - `CONTENT_PACKAGE.md` (`6,017` bytes, MD5 `46c4c833120f7e7dddc5ef93a97d831d`)

## Next action

Production complete through `drive_upload`. Ready for Git branch commit (`feat/rak-ulat-hongkong-halaman`) and Pull Request handoff to `main`; manual publishing to Instagram, YouTube Shorts, and Facebook Reels proceeds from the Google Drive deliverables folder and `CONTENT_PACKAGE.md`.

