# Bikin Kandang Puyuh Petelur Bertingkat di Halaman

## Brief

- **Slug:** `kandang-puyuh-petelur-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto`). Selected Candidate #1: **Kandang Puyuh Petelur Bertingkat di Halaman** (*Related backyard builds* pillar — building a 3-tier backyard Japanese quail laying battery cage from raw timber slats and galvanized wire mesh in a bare yard corner through 7 single-cause problem–improvement rounds to a clean, rat-proof, shaded, dry-tray laying setup and weighed `10 kg` two-week gross egg harvest).
- **Pillar rotation check:** Inspected `TRACKER.json`, `origin/main`, and open GitHub PRs via `topic_inventory.py` and `gh pr list --state open`:
  - `kandang-kelinci-pisah-urin` (`TRACKER.json` #25) → *Related backyard builds*
  - `kolam-patin-di-halaman` (`TRACKER.json` #26, latest on `main`) → *Backyard ponds*
  - PR #67 (`bak-kultur-kutu-air-halaman`, `jolangker/auto-budidaya-di-halaman-run-11-20261204T1800`) → *Feed and harvest*
  - PR #68 (`bak-pemijahan-mas-koki`, `feat/bak-pemijahan-mas-koki`) → *Hatchery and stock*
  - **Rotated pillar for this run:** ***Related backyard builds*** (completes the 4-pillar rotation cleanly without repeating `Backyard ponds`, `Feed and harvest`, or `Hatchery and stock`).
- **Overlap check:** Inspected all 32 `budidaya-di-halaman` productions in `TRACKER.json`, 2 untracked `origin/main` productions (`hujan-di-atas-ayah`, `remote-terlalu-aman`), and both open PRs (`bak-kultur-kutu-air-halaman`, `bak-pemijahan-mas-koki`). Existing poultry/bird builds cover dry-litter laying ducks (`kandang-bebek-petelur-kering`), elevated bamboo kampung chicken coops (`kandang-panggung-ayam-kampung`), mini swiftlet houses (`rumah-walet-mini-halaman`), and a 50-egg styrofoam quail *incubator* (`inkubator-telur-puyuh-styrofoam`, *Hatchery and stock* pillar). **Zero** episodes build a **3-tier laying quail battery cage** (`kandang puyuh petelur bertingkat`) with a `15°` sloped wire floor and curved roll-out egg gutter, slide-out rice-husk dropping drawers, external curved-lip anti-spill feed troughs, gravity nipple drinkers, rat-mesh legs, and low-glare daylight-extension lighting.
- **Affiliate mode:** `off` (not requested).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides), validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about compact productive yard builds, addressed as `"kamu"` (the sole builder/keeper at one consistent yard corner). Framed strictly as a household `100 × 60 × 150 cm` 3-tier backyard cage (`~75–90` laying quails) with a conservative gross collector estimate (`estimasi harga pengepul / Jul 2026`), noting seasonal price swings and excluding profit/payback promises.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway tiered battery cage housing, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with no in-video end card.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-04` via `narration.py --provider elevenlabs --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and subtle diegetic yard/night beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + cleanup heavy transient artifacts + Git commit & PR handoff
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

## Discovery shortlist (10 candidates — *Related backyard builds* pillar rotation)

Evaluated 10 distinct *Related backyard builds* concepts with zero overlap against `TRACKER.json`, `origin/main`, and open PRs #67 (`bak-kultur-kutu-air-halaman`) and #68 (`bak-pemijahan-mas-koki`):

1. **Kandang Puyuh Petelur Bertingkat di Halaman (Recommended & Selected)** — Nail a 3-tier flat wire rack and house laying Japanese quails; evolve through sloped `15°` roll-out egg floors, slide-out rice-husk trays, external curved-lip feeders, gravity nipple drinkers, shade roof + paranet, anti-rat wire skirt, and low-glare daylight-extension lamp to a weighed two-week `10 kg` egg harvest.
2. **Komposter Drum Putar di Halaman** — Mount a horizontal 200 L drum on a wooden axle for kitchen scraps; evolve vent holes + internal baffles, 2:1 dry-leaf carbon balance, leachate drip pan, rain-flap seal, and crank-turning sieve to screened backyard compost.
3. **Talang Hidroponik NFT Pakcoy Miring di Halaman** — Mount 4 sloped 2.5-inch PVC pipes on an A-frame over a water bucket; calibrate slope + thin-film weir, opaque anti-algae lid, AB Mix nutrition, 50% paranet shade, and yellow sticky traps to a 35-day pakcoy harvest.
4. **Bedengan Kayu Bertingkat Stroberi di Halaman** — Build a stepped timber raised bed on bare clay; upgrade coarse husk-cocopeat drainage, straw berry-skirt mulch, arched clear rain canopy, runner pruning, and bird netting to a punnet strawberry harvest.
5. **Tabulampot Anggur Sistem Para-Para di Halaman** — Plant a grafted grapevine in a 60 L bag with one stake; build brick-raised drainage, bamboo *para-para* arbor, UV rain hood against mildew, fruiting-spur pruning, and breathable *brongsong* cluster bags to a weighed bunch harvest.
6. **Rak Talang Kangkung Sumbu Kapiler di Halaman** — Hang 3 stacked PVC gutters; add a lower reservoir gutter + flannel capillary wicks, overflow weep holes, shade net, and staggered cutting bays to continuous kangkung harvests.
7. **Kotak Budidaya Jamur Merang Mini di Halaman** — Build a tarp-wrapped straw box in a yard corner; add lime pasteurization, double-layer thermal cover, slatted raised floor drainage, gentle misting, and cross-vent flap to button-mushroom flushes.
8. **Bedengan Kayu Daun Bawang & Seledri di Halaman** — Nail a 2-step timber planter box for kitchen-scrap regrow; add brick footing + loose husk soil, paranet shade for tender celery, drip bottle watering, stem hilling, and neem aphid spray to outer-stalk harvests.
9. **Kotak Kayu Bawang Merah Terlindung Hujan di Halaman** — Plant shallots in shallow yard crates; elevate on bricks with burnt-husk drainage, fit an arched clear rain hood against *moler* wilt, add wood-ash potassium and thrips sticky traps, and cure harvested bulbs on a drying rack.
10. **Ember Vermikompos Kascing Bertingkat di Halaman** — Put kitchen scraps and composting worms in one bucket; convert to 3 nested drain-and-tap tiers with damp cardboard bedding, ant-moat stand, shaded lid, and upward migration harvest of dark *kascing* castings + liquid tea.

- **Selection rationale (`topic_selection: auto`):** Candidate #1 (*Kandang Puyuh Petelur Bertingkat di Halaman*) lands squarely in the rotated **Related backyard builds** pillar, complements the earlier incubator episode (`inkubator-telur-puyuh-styrofoam`, *Hatchery and stock*) without repeating any existing laying-quail housing build, offers unmistakable Visual v6 3-layer split cutaway physics (rolling speckled eggs down a `15°` sloped wire apron, sliding zinc husk drawers, pecking external feeders and nipple drops, rat climbing barrier, dusk light toggle), and anchors on dated Jul 2026 Indonesian egg prices (`C10`).

## Research & hook selection (agent-selected under active `--automation`)

Verified all 10 factual claims (`C1–C10`) in [SOURCES.md](SOURCES.md) against Kementan Permentan No. 33/2014, Jurnal AVES UNISBA Blitar, PT Medion (*Menghindari Cekaman Panas*, *Kanibalisme pada Puyuh*), Artupic feeder/mesh specs, *detikJatim* (2 Jul 2026), and *RRI Sumenep* (15 Jul 2026).

Three distinct hook options developed under Editorial v10's four-slot pattern, rotating opening verb and connector away from recent episodes (`kolam-patin-di-halaman` & `kandang-kelinci-pisah-urin`: `dirikan`/`terus`; `karung-lipat-jahe-merah`: `lipat`/`terus`):

1. **Option 1 (Recommended & Selected — `paku` / `lalu`) — Flat-floor eggs cracking underfoot:**
   - *Mechanism:* Immediate DIY cage assembly disrupted by the defining battery-cage engineering flaw: flat wire holds freshly laid eggs under birds' feet so they crack and dirty immediately (`C2`).
   - *Spoken opening (27 words; Sentence 1 = 20 words ≈ `7.8 s <= 10.0 s`; `"Tapi"` at word 21 ≈ `8.2 s <= 12.0 s`):*
     > "Kalo kamu paku rangka kayu tiga tingkat, lalu kamu pasangi kawat dan masukkan puyuh petelur, kamu sudah punya kandang puyuh. Tapi pas mulai bertelur, banyak telur retak terinjak."
   - *Frame 0 & `<1.0 s` motion:* Bare sunny backyard corner with stacked pine/wood frame slats, rolled galvanized wire mesh, and hammer; at `0.25 s`, the 2-bone IK keeper nails up the 3-tier vertical rack, staples flat wire floors, and releases mottled laying quails before speckled eggs crack under stepping feet.
   - *On-screen line:* `78 px` Bricolage Grotesque 800 cover (**Kandang puyuh petelur** / **di halaman sendiri** in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 (`susun` / `kemudian`) — Upper-tier droppings raining on lower birds:**
   - *Mechanism:* Multi-tier hygiene shock (`C3`).
   - *Spoken opening:* "Kalo kamu susun rak kawat tiga tingkat, kemudian kamu isi puyuh di tiap raknya, kamu sudah punya kandang puyuh. Tapi sore harinya, kotoran tingkat atas menimpa puyuh di bawah."
   - *Frame 0 & `<1.0 s` motion:* Bare yard corner with pre-cut rack frames; keeper stacks tiers within `0.3 s`.
   - *On-screen line:* Cover **Kandang puyuh petelur** / **di halaman sendiri** + progressive captions.

3. **Option 3 (`rakit` / `setelah itu`) — Open feed pan scratched empty:**
   - *Mechanism:* Immediate feed-waste pain point (`C4`).
   - *Spoken opening:* "Kalo kamu rakit kandang kawat di sudut halaman, setelah itu kamu taruh wadah pakan di dalam, kamu sudah punya kandang puyuh. Tapi baru sehari, pakannya habis tercakar ke kolong."
   - *Frame 0 & `<1.0 s` motion:* Bare yard corner with timber strips and mesh; keeper fastens frame within `0.3 s`.
   - *On-screen line:* Cover **Kandang puyuh petelur** / **di halaman sendiri** + progressive captions.

- **Hook selection:** `hook_selection: auto` (delegated under active `--automation`). Selected **Option 1** (`paku` + `lalu`) because the flat-floor vs `15°` sloped roll-out egg gutter is the quintessential mechanical "aha!" of a quail battery cage, visually readable in cutaway within 2 seconds, while Options 2 and 3 become Rounds 2 and 3 seamlessly.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **256 spoken words** across 11 scenes (`s01–s11`: `27 + 23 + 24 + 23 + 22 + 22 + 23 + 22 + 19 + 25 + 26`). `episode_qa.py --budget 256 --voice 5g0yKK2JwTRka0IG61Hh` reported no cached `.media` baseline in this clone (`budget again after its first take`); at the `2.4 words/s` planning default, `256` words predicts `106.7 s` (`fits: true` inside `[90.0, 112.5] s`), and at Pribs's `~2.55 words/s` board pace predicts `~100.4 s` speech + `~3–4 s` clean scene transitions = **`~104 s` at 1×** (`~83.2 s` delivered at `1.25×`). Will verify and reconcile exact timestamps immediately after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 = **20 words** (`~7.8 s <= 10.0 s`); `"Tapi"` arrives at word 21 (`~8.2 s <= 12.0 s`), and `"Tapi"` appears **only once** across the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (27-word 4-slot spoken run, Frame 0 bare corner with timber slats + wire roll + `0.25 s` nailing motion, `78 px` cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 256 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard builder/keeper; every noun reference (`lantainya`, `kotoran dari atas`, `puyuhnya`, `sekam di kolong`, `atasnya`, `sisi bawahnya`, `telurnya`) resolves cleanly from the preceding spoken clause; all numbers/units (`tiga tingkat`, `sepuluh kilo`, `dua puluh delapan ribu per kilo`, `dua ratus delapan puluh ribu`) are spelled out as natural spoken Indonesian, and `"pipa nipel"` uses phonetic Indonesian spelling for clean `eleven_v4` delivery. Zero repairs needed.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner with wooden slats/wire roll, `0.25 s` frame nailing, `78 px` cover, and `46 px` captions.
  - `[pass]` `pictures-alone`: Visual sub-beats across `s01–s11` depict the starter frame, all 7 single-cause upgrades, stable operation, two-week egg weigh-in, and dusk wide pull-out without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical sub-beats and state transitions.
  - `[pass]` `motion-variety`: Shot scales alternate across every cut (`wide -> macro cutaway -> medium cutaway -> close cutaway -> medium-wide -> wide -> close cutaway -> medium cutaway -> wide -> medium -> wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: 3-tier cage fills `45–75%` of usable stage width above the `y=1380` caption band.
  - `[pass]` `ear-test`: Cold read passed cleanly with single `"kamu"` POV and zero unresolved pronouns or abbreviations.
  - `[pass]` `build-first`: 4-slot hook (`paku` / `lalu` / `kandang puyuh` / `Tapi pas mulai bertelur, banyak telur retak terinjak.`) starts on bare materials and ends on observable cracked eggs.
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`22–24` words / `~8.5–9.5 s` each) across 7 distinct triggers (floor geometry, falling waste/ammonia, feed scratching, water spillage, midday heat, nocturnal rats, dim cloudy daylight), with `"Tapi"` only in `s01` and natural transitions (`Tiga hari jalan`, `Besoknya`, `Pas tengah hari`, `Malam harinya`, `Masuk musim mendung`).
  - `[pass]` `same-system`: Same 3-tier cage at the same backyard corner accumulates every upgrade visibly through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete cage coping across sun and dusk with rolling whole eggs, dry husk trays, clean feed/water lines, and calm hens.
  - `[pass]` `income-scene`: `s10` weighs `10 kg` beside the finished cage with world-anchored price tag (`10 kg × Rp28.000 ≈ Rp280.000`, `estimasi harga pengepul / Jul 2026`, conservative lower normal collector benchmark from `C10`).
  - `[pass]` `event-map`: 17 events carry the runtime; every finished part enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the multi-tier quail cage + next-build question containing consecutive `"bikin di halaman"`, zero channel intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked yellow (`#FFD44D`) + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.


## Storyboard, Audio & Visual Execution Log

- **Storyboard (`video/STORYBOARD.md` & `video/boards/storyboard.png`):**
  - 11-scene, 17-event storyboard in Visual v6 2.5D cut-paper diorama style stored in [video/STORYBOARD.md](video/STORYBOARD.md) and refreshed across Pass 2/3 into [video/boards/storyboard.png](video/boards/storyboard.png).
  - `episode_qa.py --stage storyboard`: **passed** (`disclose: []`).
- **Narration & boundary timing:**
  - Provider: ElevenLabs `eleven_v4` (`Pribs – Friendly Casual Narration`, `5g0yKK2JwTRka0IG61Hh`) via single continuous take (`96.0 s`, `253` aligned word tokens); listened to natively end-to-end with zero leaked tags or clipped syllables.
  - Placed into `102.333333 s` 1× scene clock (`s01–s11`, clean silent boundaries >=200 ms, normalized once at placement `-16 LUFS` / `-2 dBTP`, and reconciled across `timing.json`, `STORYBOARD.md`, and `compositions/captions.html`).
- **Independent Jury Review & Verification (`video/REVIEW.md`):**
  - **Pass 1 (`REVISE BEFORE DELIVERY RENDER`):** Caught premature `0.3s` cage (`s01`), un-zoomed cutaway framing (`s02/s04/s07/s08`), small feeders (`s04`), keeper pose reuse, pre-lamp full gutters (`s08`), and caption bleed (`91.3s`).
  - **Pass 2 (`REVISE BEFORE DELIVERY RENDER`):** Confirmed `s01` bare-site build, `s04` external feeders + pecking quails, pose variety, `s08` pre-lamp 1-egg state, `91.3s` caption fix, and `closing-check` (`99.0–102.2s`), leaving 1 open P0 (`s08` missing cutaway zoom + un-sleeved straight IK arm + `s07` hovering grip target).
  - **Pass 3 (`APPROVE FOR DELIVERY RENDER`):** Verified `s08` upper-bay cutaway zoom (`~78%` width matching `s07` across `review-seam-07.jpg`), clothed terracotta-sleeved `qwDrawMacroIKHand` with folded cuff + downward `bendDir=1` elbow clear of captions, and direct `s07` lower rat-skirt corner contact (`19/19` rules `[pass]`, all `7/7` rubric dims `7.7–8.4 >= 7.5`, `0` open P0/P1 issues).
  - `episode_qa.py --stage verification --dom-lint` (`composition_sha256: 1fda9718b9858643abe50e7a3fe7caeb3deb29834c3fe7f2dbcd413e74db2b3f`, proof conformed to `30 fps` `-c:a copy`): **passed** (`disclose: []`, `g5_fails: 0`, `readcheck_fails: 0`).
- **Delivery Render, Retime & Export QA:**
  - Background preview lifecycle verified cleanly (`http://127.0.0.1:3002`, PID `4104015`, HTTP 200 before delivery render; cleanly stopped post-render via `npx hyperframes preview --stop --json` -> `state: not-running`).
  - Delivery master (`24 fps`, `102.333 s`, `76.4 MB`) passed `sound_design.py --export` (`44/44` cues at `0.0 s` offset, `38.24 dB` median vocal-band SNR, `0.0 s` severe masking) and `audio_boundaries.py --export` (`10/10` boundaries).
  - Retimed via FFmpeg two-pass EBU R128 `loudnorm` + `setpts=PTS/1.25,fps=30` (`atempo=1.25`) into:
    - [`exports/kandang-puyuh-petelur-halaman-1.25x.mp4`](exports/kandang-puyuh-petelur-halaman-1.25x.mp4): `1080 × 1920`, `30.0 fps`, **`81.867 s`**, `36,030,098` bytes (`34.36 MB`), SHA-256 `27f617b832b0a1cde87a7db94741d50b69dcae05c9f219426d5a86d9b4e8b95f`, measured **`-14.00 LUFS` / `-2.04 dBTP` / `3.20 LU`**.
    - [`exports/kandang-puyuh-petelur-halaman-1.25x.srt`](exports/kandang-puyuh-petelur-halaman-1.25x.srt): `36` cues, `2,875` bytes, SHA-256 `3da842ea698f20088b43f797d862b52aabfd02247aacc798fd113e708fdafa67`.
    - [`exports/thumbnail.png`](exports/thumbnail.png): `1080 × 1920` T1 Before/After Diagonal Split cover PNG (`414,482` bytes, SHA-256 `f1b3b77a98026d8827accf659c37031005d4845b30d25647b83a80d46430319c`).
  - Decoded 10 frames (`delivered-sheet.png`) inspected and `delivered-mix.mp3` natively listened to end-to-end.
  - `episode_qa.py --stage export --film exports/kandang-puyuh-petelur-halaman-1.25x.mp4`: **passed** (`disclose: []`).
- **Content Package:** [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) authored with shared Indonesian copy across all 3 inherited `ACCOUNTS.json` destinations.
- **Google Drive Delivery (`drive_upload`):**
  - **Synced at:** `2026-12-04T21:48:34Z` via `gdrive.py sync kandang-puyuh-petelur-halaman` (`status: ok`, `env_source: doppler`)
  - **Remote folder:** `budidaya-di-halaman/kandang-puyuh-petelur-halaman` ([Drive Folder `1UlLunhonz0oZ7Ftfch0E-HY4fumAvAA_`](https://drive.google.com/drive/folders/1UlLunhonz0oZ7Ftfch0E-HY4fumAvAA_))
  - **Synced deliverables (`uploaded: 4, updated: 0, skipped: 0`):**
    - `kandang-puyuh-petelur-halaman-1.25x.mp4`: `36,030,098` bytes, MD5 `c64c2214671549cd62054536ad3384b5`, [Drive link](https://drive.google.com/file/d/1Zh109T3Lgr_2KaIuknEOjpyExD4AMBhE/view?usp=drivesdk)
    - `kandang-puyuh-petelur-halaman-1.25x.srt`: `2,875` bytes, MD5 `3c54f18cb4d582cacc7ea69c9c5b05fe`, [Drive link](https://drive.google.com/file/d/1-cBhLILRkNV6R_q_ot0gVNThdqmW3b84/view?usp=drivesdk)
    - `thumbnail.png`: `414,482` bytes, MD5 `9f3c411c10dd04a54799e8cac465c19e`, [Drive link](https://drive.google.com/file/d/1hMGSruXHozfnoBnptQ3NEPcP46RuIB0r/view?usp=drivesdk)
    - `CONTENT_PACKAGE.md`: `7,671` bytes, MD5 `10b752c12667b0caea4dd5e2028407ed`, [Drive link](https://docs.google.com/document/d/1kwLGYs_jB5ICAONlTq6XP6lc44RLBokC/edit?usp=drivesdk&ouid=105584617522021778164&rtpof=true&sd=true)
- **Storage cleanup:** Per user instruction (`"cleanup artifak produksi agar storage tetap lega setelah selesai"`) and `storage.md#git-archive`, heavy transient media/caches (`.mp4`, `.srt`, `video/.media/`, `video/.hyperframes/`, `video/assets/`, `video/compositions/`, `video/verification/`, `video/boards/stills/`, `video/boards/poses/`) removed after successful Drive sync; durable archive records (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`) preserved intact.
