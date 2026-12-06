# Bikin Tiang Panjat Vanili di Halaman

## Brief

- **Slug:** `tiang-panjat-vanili-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Tiang Panjat Vanili (*Vanilla planifolia*) di Halaman** (*Related backyard builds* pillar rotation).
- **Pillar rotation check:** Inspected all 41 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), `origin/main` (`topic_inventory.py`), and open GitHub PRs (`gh pr list --state open`: none open):
  - `#71` `bedengan-bawang-merah-halaman` → *Related backyard builds*
  - `#72` `kandang-puyuh-petelur-halaman` → *Related backyard builds*
  - `#75` `apartemen-kepiting-bakau-halaman` → *Backyard ponds*
  - `#76` `bak-udang-red-cherry-halaman` → *Hatchery and stock*
  - `#77` `rak-cacing-tanah-halaman` → *Feed and harvest*
  - **Rotated pillar for this run:** ***Related backyard builds*** (completing the full 4-pillar cycle after consecutive Ponds → Hatchery → Feed & harvest episodes, while aligning directly with the channel's top-performing `insights.py` pillar where 4 of the top 5 episodes live).
- **Overlap check:** `topic_inventory.py --check "vanili"` returned **0** matches across all 80 Turso DB productions (41 on `budidaya-di-halaman`), 2 untracked workspace folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, and open PRs (none). Zero episodes cover *Vanilla planifolia*, coconut-coir wrapped climbing pillars (*tajar mati paralon*), *Fusarium* stem-rot raised humus beds, downward vine looping (*melengkungkan sulur*) to induce blooms, or *rostellum* manual hand pollination with a bamboo splinter (*lidi bambu*).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunny-to-shaded yard corner). Gross local collector estimate only (`estimasi pengepul · Nov 2026`); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment. Natural subtle delivery tags only (no theatrical `[whispering]`/`[sigh]`).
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

## Topic discovery shortlist (10 rotated *Related backyard builds* candidates)

Evaluated internally under `--topic=auto` after checking `insights.py brief --board budidaya-di-halaman` (27 tracked episodes across 76 posts; top performers highlight high-curiosity miniature backyard builds such as *Rumah Walet Mini* 898k, *Menara Cabai Poros Kompos* 194k, *Kandang Kelinci Pisah Urin* 86k, and *Stup Lebah Klanceng* 46k with crisp Day-1 failures), Turso DB (`41` board episodes), and open PRs (`0`):

1. **Tiang Panjat Vanili (*Vanilla planifolia*) di Halaman (`tiang-panjat-vanili-halaman`) — [RECOMMENDED & SELECTED]**
   - *Brief:* Turn a bare sunny yard corner into a compact coconut-coir PVC climbing pillar for high-value "green gold" vanilla vines—solving smooth-pipe root slippage, midday sun-scorch, rain-driven *Fusarium* base rot, endless upward flowerless growth (looping vines downward + tip snipping), morning flower drop with zero native pollinators (macro cutaway lifting the *rostellum* with a bamboo splinter!), nighttime snails, and overripe pod splitting to a weighed 3 kg green-pod harvest (~Rp300.000 conservative collector estimate).
2. **Pagupon / Kandang Merpati Pedaging (*Columba livia*) Bertingkat di Halaman**
   - *Brief:* Build a raised wooden backyard squab loft with landing perch, double nesting bowls, ant moats, mineral grit hopper, rain eaves, and anti-cat mesh to 28-day squab pair harvest. (Form somewhat close to recent poultry/swiftlet coops.)
3. **Menara Stroberi Talang Bertingkat di Halaman**
   - *Brief:* Build a stepped wooden A-frame gutter rack for strawberries—solving crown rot, scorching sun, rain-splash grey mold, runner drain, snails, and bird pecking. (Plant-in-container mechanics partially echo `kebun-melon-planterbag-halaman`.)
4. **Tong Tauge Organik Irigasi Siram Otomatis di Halaman**
   - *Brief:* Convert a food-grade barrel into a darkened, perforated mung-bean sprout chamber with timed rinsing, weighted sprout press, and hull-wash separation. (Fast 4-day contraption, though dark enclosed barrel limits outdoor diorama variety.)
5. **Kandang Pembiakan Bekicot / Escargot (*Achatina fulica*) di Halaman**
   - *Brief:* Build a humid brick-and-mesh snail pen with inward escape lip, moist egg-laying soil, shade roof, calcium trough, and purging crate. (High escape drama, narrower mainstream culinary familiarity in Indonesia.)
6. **Rak Meja Microgreens Lobak & Bunga Matahari di Halaman**
   - *Brief:* Build a 3-tier shaded yard rack with blackout germination weights, bottom watering trays, and fine pest screen for 8-day restaurant microgreen packs. (3-tier rack silhouette closely repeats recent `#70`/`#72`/`#77` racks.)
7. **Para-Para Labu Madu (*Butternut Squash*) di Halaman**
   - *Brief:* Build an overhead bamboo arbor for heavy hanging butternut squash with fruit slings, morning pollination, and powdery-mildew canopy. (Close mechanically to `kebun-melon-planterbag-halaman`.)
8. **Kumbung Mini Jamur Merang (*Volvariella volvacea*) dari Jerami di Halaman**
   - *Brief:* Build a heat-retaining insulated straw-bed mini mushroom chamber with arched drip film and vent flaps. (Too close in category to `kumbung-jamur-tiram-di-halaman`.)
9. **Kandang Penangkaran Burung Parkit / Glodok Koloni di Halaman**
   - *Brief:* Build a shaded backyard aviary with external wooden *glodok* nest boxes, ant moats, rain curtain, and cuttlebone blocks. (Pet-oriented rather than core food/crop/spice cultivation.)
10. **Drum Tanam Ubi Jalar Cilembu Lapis Bertingkat di Halaman**
    - *Brief:* Grow sweet potatoes in a slotted barrel with drainage base, vine-lifting against secondary roots, weevil mulching, and curing. (Close structurally to `menara-cabai-poros-kompos` and `karung-lipat-jahe-merah`.)

**Why Candidate #1 wins:** Exact 4-pillar rotation into *Related backyard builds*, totally fresh cylindrical vertical pillar silhouette (zero rack/tub/coop fatigue after `#72`/`#75`/`#76`/`#77`), matches the channel's proven top-performing high-curiosity "high-value backyard build" formula (*Rumah Walet Mini*, *Stup Lebah Klanceng*), and features two unforgettable botanical/mechanical "aha!" moments (*melengkungkan sulur* downward to trigger flowers, and the hero 3-layer macro cutaway of lifting the *rostellum* flap with a bamboo splinter).

## Hook options & delegated selection

Three distinct hook options developed under Editorial v10's four-slot pattern (`"Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}."`), rotating opening verb and temporal connector away from recent episodes (`rak-cacing-tanah-halaman`: `susun`/`terus`; `bak-udang-red-cherry-halaman`: `siapkan`/`begitu`; `apartemen-kepiting-bakau-halaman`: `tumpuk`/`habis itu`; `kandang-puyuh-petelur-halaman`: `paku`/`lalu`):

1. **Option 1 — Slick-Pipe Vine Slippage (`tancapkan` / `setelah itu`) [Recommended & Selected under `--automation`]**
   - *Mechanism:* Immediate physical gravity failure — vines planted against a bare smooth PVC post cannot grip with aerial roots and slide straight off onto the dirt within a week (`C1`).
   - *Spoken opening (25 words; Sentence 1 = 19 words ≈ `7.9 s <= 10.0 s`; `"Tapi"` at word 20 ≈ `8.3 s <= 12.0 s`):*
     `"Kalo kamu tancapkan pipa di halaman, setelah itu kamu tanam sulur vanili di pangkalnya, kamu sudah punya tiang vanili. Tapi seminggu jalan, sulurnya melorot jatuh."`
   - *Frame 0 & `< 1.0 s` motion:* Bare sunlit yard corner; at `t = 0.25 s`, the 2-bone IK keeper drives the bare gray PVC pipe into the soil, plants starter vanilla vines at the base, then a week later the heavy vines slide down onto the dirt.
   - *On-screen line:* `TIANG VANILI DI HALAMAN` (`78 px` Bricolage Grotesque 800 cover with `"DI HALAMAN"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Midday Sun-Scorch Opening (`dirikan` / `kemudian`)**
   - *Mechanism:* Immediate tropical heat damage — planting shade-loving rainforest vanilla in an open sunlit yard bleaches its leaves yellow within days (`C2`).
   - *Spoken opening:* `"Kalo kamu dirikan tiang sabut di sudut halaman, kemudian kamu rambatkan bibit vanili ke atasnya, kamu sudah punya tiang vanili. Tapi pas siang terik, daunnya menguning terbakar."`
   - *Frame 0 & on-screen:* Setting up a coir-wrapped pillar in full sun -> leaves yellowing under midday glare. (Skips the visceral bare-pipe-to-coir-wrap upgrade that shows *why* the coir sleeve exists.)

3. **Option 3 — Flower-Drop Mystery Opening (`pasang` / `lalu`)**
   - *Mechanism:* Botanical surprise — lush vanilla blooms open and drop empty without ever making a single bean (`C5`).
   - *Spoken opening:* `"Kalo kamu pasang tiang rambatan di halaman, lalu kamu rawat sulur vanili sampai berbunga, kamu sudah punya tiang vanili. Tapi tiap bunganya mekar, besoknya rontok tanpa buah."`
   - *Frame 0 & on-screen:* Already-established flowering pillar -> blooms dropping. (Violates build-first simplicity by jumping past the bare starter build into year 2 immediately.)

**Selection (`hook_selection: auto`):** Selected **Option 1** (`tancapkan` / `setelah itu`) because it opens on the purest bare-yard starter pipe (`0.25 s` physical action), rotates cleanly away from recent verbs/connectors, delivers an instantly readable physical collapse (`sulurnya melorot jatuh`) within `~8.3 s`, and naturally unlocks all 7 sequential build and botanical upgrades.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **240 spoken words** across 11 scenes (`s01–s11`: `25 + 21 + 23 + 22 + 21 + 23 + 21 + 21 + 17 + 23 + 23`). `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no prior measured baseline for Fish Audio Liam (`budget again after its first take`); at the `2.40 words/s` planning pace, `240` words predicts `100.0 s` speech + `~4.0 s` inter-scene silence = **`~104.0 s` at 1×** (**`~83.2 s` delivered at `1.25×`**), centered cleanly inside `[90.0, 112.5] s` with headroom across `2.20–2.65 words/s`. Exact timing will be reconciled after single-take synthesis + forced alignment.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **19 words** (predicted `~7.9 s <= 10.0 s`); `"Tapi"` arrives at word 20 (predicted `~8.3 s <= 12.0 s`), and `"Tapi"` appears **strictly once** across the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (25-word 4-slot run, Frame 0 bare yard corner + `0.25 s` PVC post driving motion, `78 px` Bricolage Grotesque 800 cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 240 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the sole backyard builder/keeper. Two clarity improvements were applied during cold-read before finalizing v1: (1) made `"Vanili butuh teduh hutan."` explicit in `s03` instead of a dangling subject clause; (2) introduced `"Polong hijau mulai tumbuh."` explicitly in `s06` instead of `"Polongnya"` before the pod was named. Every pronoun (`sulurnya`, `pipanya`, `akar lekatnya`, `tiangnya`, `Akarnya`, `Daunnya`, `Airnya`, `pucuknya`, `selaputnya`, `serbuk sarinya`, `Bekicotnya`, `Hasilnya`, `Polong basahnya`) now resolves directly from the preceding spoken clause, and all numbers (`tahun kedua`, `bulan kedelapan`, `tiga kilo`, `seratus ribu per kilo`, `tiga ratus ribu`) are spelled out as natural spoken Indonesian.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare sunny yard corner with bare PVC pipe & starter cuttings (`t = 0.25 s` driving action), `78 px` cover, and `46 px` progressive captions.
  - `[pass]` `pictures-alone`: Visual sub-beats across `s01–s11` communicate bare PVC setup, all 7 single-cause repairs (including macro aerial roots and macro *rostellum* hand pollination), stable operation, weighed 3 kg green-pod harvest, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate on every boundary (`wide → macro cutaway → medium-wide → close cutaway → medium → macro cutaway → close → medium-close → wide-track → medium → wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: Decisive pillar, macro roots, macro orchid column, brick bed, basket, and dial scale span `>= 40%` (`65–85%` in macro cutaways) clear of `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passed after 2 clarity fixes; single `"kamu"` POV, zero unresolved pronouns or abbreviations.
  - `[pass]` `build-first`: Exact 4-slot hook (`tancapkan` / `setelah itu` / `tiang vanili` / `Tapi seminggu jalan, sulurnya melorot jatuh.`) starting on bare PVC pipe & empty yard corner.
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`21–23` words / `~8.8–9.6 s` each at 1×) across 7 distinct triggers (slick pipe grip, midday tropical sun, heavy rain *Fusarium* rot, upward flowerless growth, *rostellum* pollination barrier, nocturnal snails, overripe pod splitting), with `"Tapi"` only in `s01` and varied natural transitions (`Permukaan pipanya`, `Pas siang terik`, `Begitu hujan deras turun`, `Masuk tahun kedua`, `Masalahnya`, `Suatu malam`, `Giliran bulan kedelapan`).
  - `[pass]` `same-system`: Same backyard corner and starter PVC pillar visibly accumulate coir/wire sleeve, bamboo-paranet shade roof, raised brick humus bed + drainage trench, top crown hoop + looped vines, ash-eggshell ring, and hanging green pod clusters through `s11`.
  - `[pass]` `final-job`: `s09` explicitly tests the completed shaded, drained, snail-guarded pillar across sun and rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs `3 kg` fresh green pods beside the finished pillar with world-anchored paper price tag (`3 kg × Rp100.000 ≈ Rp300.000`, `estimasi pengepul · Nov 2026`, sourced to Kontan 15 Feb 2025 & Covia Nov 2026), zero profit/payback promise.
  - `[pass]` `event-map`: 17 events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every finished feature enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming `"tiang panjat vanili sendiri, lengkap dengan panen emas hijau"` + next-build question containing consecutive `"bikin di halaman"`, zero intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays yellow (`#FFD44D`) + `@bikindihalaman.id` fades in; separate T1 Before/After Diagonal Split `exports/thumbnail.png` with no in-video end card.


## Audio & Alignment

- **Voiceover:** Single-take **Fish Audio Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: fish_audio`, `tts_model: s3-pro-free`) synthesized via `narration.py` (`105.691 s` raw). Natively verified via direct playback (`listening: agent`): natural Indonesian cadence, accurate pronunciation of every botanical term and number, zero leaked delivery tags, zero clipped syllables.
- **Alignment & Placement:** Forced-aligned via `align_narration.py` on Colab GPU (`large-v3` + `indonesian-nlp/wav2vec2-large-xlsr-indonesian` → `ctc_wav2vec2_forced`, 239 exact words; documented `asr_verification.overridden = true` solely for Whisper digit formatting `"100 ribu"` / `"300 ribu"` vs `"seratus ribu"` / `"tiga ratus ribu"`). Placed across 10 quiet cuts via `audio_boundaries.place()` (`pre_roll=0.10`, pauses `[0.15, 0.25, 0.15, 0.25, 0.15, 0.25, 0.15, 0.25, 0.15, 2.50]`) and single-pass normalized to `-14.2 LUFS / -2.0 dBTP` (`110.750 s` 1× = `2658` exact 24 fps frames = `88.600 s` delivered at `1.25×`).
- **SFX & BGM:** `bgm: none` (strict board contract). `48` frame-aligned organic foley cues + time-of-day diegetic air beds (16 board CC0 library assets + 7 documented sculpted hybrid foley additions: `night-crickets`, `dusk-air`, `terracotta-brick`, `shear-snip`, `bamboo-tick`, `pod-crack`, `wire-fasten`). Verified via `audio_boundaries.py` (`10/10` boundaries) and `sound_design.py` (`48/48` cues at `0.000 s` offset, `median_vocal_band_snr_db = 32.04 dB`, `vocal_masking.passed = true`).

## Visual Craft, Verification & Independent Jury Review

- **Storyboard Gate (`episode_qa.py --stage storyboard`):** `passed` (`disclose: []`), `storyboard_lint.py --strict`: `passed` (`11` scenes, `max_push_streak: 1`, `0` errors/warnings). Visual storyboard sheet archived at [video/boards/storyboard.png](video/boards/storyboard.png) (`1640×6102`, 36 images, 0 broken).
- **Round 1 Independent Fresh-Context Jury (`f4da45cc`):** `HOLD FOR REVISION` (mean `6.0/10`, 7 P0 blockers + 6 P1 notes, `weakest_shot: s06`). Resolved all findings in full: rebuilt `s06` (`wow_upgrade`) into an 80%-width 3-layer lineless cut-paper *Vanilla planifolia* orchid cutaway with articulated 2-bone IK hand + golden bamboo splinter lifting the translucent *rostellum* membrane and seamlessly morphing the attached green ovary into hanging vanilla pods; clipped rain above ground in `s04`/`s09` with lineless soil cutaway; reframed `s07` into a true nocturnal close-up with bird-free `night-crickets.mp3`; rebuilt `drawVanillaBasket` with natural curved horizontal pod bundles; fixed `s10` fixed-height price tag, `0–5 kg` brass dial, and continuous warm `dusk-air.mp3`; widened `s11` to a sweeping `1.46× → 0.94×` 5-plane parallax pull-out; removed redundant dark sky pills from `s02–s08`; centered 2-line captions; masked `exports/thumbnail.png` split seam below the yellow headline badge.
- **Round 2 Independent Fresh-Context Jury (`4f825f6b`):** **`PASS FOR DELIVERY`** — `19/19` judged rules passing, `0` open P0 blockers, all 7 rubric dimensions clearing the `7.5/10` floor (mean **`8.5/10`**: `style_fidelity 8.4`, `concept_wow 8.6`, `motion_craft 8.2`, `design_typography 8.7`, `finish_texture 8.1`, `sound_sync 8.8`, `technical 8.7`), `weakest_shot: s02`. Full record at [video/REVIEW.md](video/REVIEW.md).
- **Verification Gate (`episode_qa.py --stage verification --dom-lint`):** `passed` (`disclose: []`), `dom_lint.py`: `0` G5 fails / `0` readcheck fails (`composition_sha256: 914ea3f9282bc468289777195c89fb9346eb581ad20ad2a6ec98cd4d824bbef9`), `npx hyperframes check --json`: `ok: true` (`0` errors, `28/28` contrast passed).

## Export, Content Package & Google Drive Upload

- **1× Delivery Master:** Rendered at `--quality delivery --fps 24` (`2658` exact frames, `78.0 MB`) on warm Colab `ce-cpu`; `audio_boundaries` (`10/10`) and `sound_design` (`48/48`) verified on 1× master; Colab sessions immediately torn down via `colab_runner.py down` (`ce-cpu` terminated, `0` orphans).
- **Delivered Film (`1.25×`):** `exports/tiang-panjat-vanili-halaman-1.25x.mp4` (`1080×1920`, H.264 `yuv420p`, `30 fps`, `2658` exact frames, **`88.600 s`**, AAC `192 kbps` 48 kHz stereo, two-pass EBU R128 loudnorm **`-14.01 LUFS` / `-3.44 dBTP`**, `39,325,214 B`, MD5 `a9146f027343b66e0330f8ad1759c8e5`) + sidecar `exports/tiang-panjat-vanili-halaman-1.25x.srt` (`45` cues, MD5 `650f99a3ddd77ccc3cf3ff45376e3aa0`) + standalone T1 cover [exports/thumbnail.png](exports/thumbnail.png) (`533,226 B`, MD5 `527043df6e30172d481ea9b7e0c6637a`).
- **Export Quality Gate (`episode_qa.py --stage export`):** `passed` (`disclose: []`). Delivered `1.25×` mix natively listened (`listening: agent`) and decoded frames visually inspected.
- **Content Package:** Single shared Indonesian package written at [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) for Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman` (affiliate mode `off`).
- **Google Drive Upload (`drive_upload`):**
  - **Status:** `ok` (synced `2026-12-06T07:08:43Z` via Doppler credentials)
  - **Folder URL:** https://drive.google.com/drive/folders/1MHKozkV6kh3X7874xIG3YSgeWI704N65
  - **Folder ID:** `1MHKozkV6kh3X7874xIG3YSgeWI704N65`
  - **Remote Path:** `budidaya-di-halaman/tiang-panjat-vanili-halaman`
  - **Synced Files (`4` uploaded, `0` skipped):**
    - `tiang-panjat-vanili-halaman-1.25x.mp4` (`39,325,214 B`, MD5 `a9146f027343b66e0330f8ad1759c8e5`, ID `1oep0iUqnn2xF4G7ha4GjPBF4CQI-Y1Ij`)
    - `tiang-panjat-vanili-halaman-1.25x.srt` (`3,169 B`, MD5 `650f99a3ddd77ccc3cf3ff45376e3aa0`, ID `1WvZKs7QxCgY1E1Sd7Go3ifM6Hy8N13jm`)
    - `thumbnail.png` (`533,226 B`, MD5 `527043df6e30172d481ea9b7e0c6637a`, ID `1aLqcR7CVtExzK22v3uU5AO_FZ_kgYpvo`)
    - `CONTENT_PACKAGE.md` (`4,147 B`, MD5 `739a09fea2bcc01fe44c990643c193d7`, ID `1sxud1qlC6Bfvfy1VwuGQ-B8KH9SuWFs1`)
- **Preview & Cleanup:** HyperFrames preview server never started (`preview --status --json`: `not-running`). Per user request (`cleanup artifak produksi agar storage tetap lega setelah selesai`), all heavy gitignored render/media/build artifacts under `exports/*.mp4`, `exports/*.srt`, and `video/` (outside the 9 Git-tracked durable archive files) are purged after verified `drive_upload`, Git commit, and PR creation.
