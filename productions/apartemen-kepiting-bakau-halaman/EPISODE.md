# Bikin Apartemen Kepiting Bakau Mini di Halaman

## Brief

- **Slug:** `apartemen-kepiting-bakau-halaman`
- **Topic selection:** `topic_selection: user`. On 2026-12-05, under `--board=budidaya-di-halaman --automation=after-topic`, after reviewing 10 zero-overlap backyard cultivation candidates informed by `insights.py brief --board budidaya-di-halaman`, the user replied `"serutuju"` (accepting Candidate #1: **Apartemen Kepiting Bakau Mini di Halaman** — *Backyard ponds* vertical RAS pillar).
- **Overlap check:** Checked all 38 existing `budidaya-di-halaman` productions in Turso tracker DB plus local untracked folders via `topic_inventory.py --check "kepiting"` (`0` matches). Existing crustacean coverage is limited to freshwater redclaw crayfish (`kolam-lobster-air-tawar`, `kolam-lobster-di-halaman`) in ground-level tarp ponds; **zero** episodes cover brackish-water mud crabs (*Scylla serrata*), vertical stacked-box apartments, salinity dilution by rain, or RAS gravity trickle filtration.
- **Affiliate mode:** `off` (not requested).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides), validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about compact productive yard builds, addressed as `"kamu"` (sole builder/keeper at one consistent yard corner). Framed strictly as a compact 16–18 box household fattening rack (~3-week cycle using legal-size `>12 cm / >150 g` lean starter mud crabs into `~300 g` full-meat crabs) with a conservative gross collector estimate (`estimasi harga pengepul / Okt 2026`), excluding profit or payback promises.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway apartment boxes & RAS biofilter drum, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with no in-video end card.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-05`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/bubble beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user replied "serutuju" accepting Candidate #1 (Apartemen Kepiting Bakau Mini di Halaman) on 2026-12-05
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff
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

## Research & hook selection (agent-selected under active `--automation=after-topic`)

Verified all 10 factual claims (`C1–C10`) in [SOURCES.md](SOURCES.md) against UNRAM (*JPMPI* & *JMAI*), STMIK Indonesia (*Vertical Crab House* RAS), IPB Repository, DKP Jawa Timur BAPL, Permen KP 12/2020 (BPK database), *RRI Aceh Singkil* (12 Okt 2026), and *RRI Sumenep*.

Insights signal (`insights.py brief --board budidaya-di-halaman`): top performers pair high-curiosity miniature backyard systems (*Rumah Walet Mini* 898k, *Menara Cabai Poros Kompos* 194k, *Kandang Kelinci Pisah Urin* 86k, *Stup Lebah Klanceng* 46k) with a vivid Day-1 failure hook (`3s_hold 79–82%`).

Three distinct hook options developed under Editorial v10's four-slot pattern, rotating opening verb and connector away from recent episodes (`kandang-puyuh-petelur-halaman`: `paku`/`lalu`; `bedengan-bawang-merah-halaman`: `paku`/`terus`):

1. **Option 1 (Recommended & Selected — `tumpuk` / `habis itu`) — Tap-water osmotic shock on stacked crab boxes:**
   - *Mechanism:* Instant visual novelty (stacked crab apartment boxes) collided with the #1 beginner mistake for estuarine mud crabs: pouring plain tap water instead of brackish water (`C1`).
   - *Spoken opening (27 words; Sentence 1 = 20 words ≈ `7.8 s <= 10.0 s`; `"Tapi"` at word 21 ≈ `8.2 s <= 12.0 s`):*
     > "Kalo kamu tumpuk boks plastik, habis itu kamu isi air keran dan lepas kepiting bakau, kamu sudah punya apartemen kepiting. Tapi besok paginya, kepitingnya lemas nggak bergerak."
   - *Frame 0 & `<1.0 s` motion:* Bare sunny backyard corner with raw timber rack rails and stacked empty plastic boxes; at `0.25 s`, the 2-bone IK keeper lifts and stacks the boxes on the rack, pours clear hose water, and drops mud crabs in—then next morning's OKLCH dawn light reveals crabs slumped motionless on the floor.
   - *On-screen line:* `78 px` Bricolage Grotesque 800 cover (**Apartemen kepiting bakau** / **di halaman sendiri** in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 (`susun` / `kemudian`) — Molting cannibalism inside crowded boxes:**
   - *Mechanism:* High-drama territorial claw fight (`C2`).
   - *Spoken opening:* "Kalo kamu susun rak boks air payau, kemudian kamu masukkan beberapa kepiting bakau seboks, kamu sudah punya apartemen kepiting. Tapi malamnya, mereka saling jepit putus capit."
   - *Frame 0 & `<1.0 s` motion:* Bare corner with rack & open trays; keeper slides trays in within `0.3 s`.
   - *On-screen line:* Cover **Apartemen kepiting bakau** / **di halaman sendiri** + progressive captions.

3. **Option 3 (`rakit` / `setelah itu`) — Stagnant ammonia clouding inside stacked boxes:**
   - *Mechanism:* Immediate water-fouling shock (`C3`).
   - *Spoken opening:* "Kalo kamu rakit rak boks plastik bertingkat, setelah itu kamu isi air payau dan kepiting bakau, kamu sudah punya apartemen kepiting. Tapi dua hari jalan, airnya keruh bau amonia."
   - *Frame 0 & `<1.0 s` motion:* Bare corner with frame posts and empty boxes; keeper snaps rack together within `0.3 s`.
   - *On-screen line:* Cover **Apartemen kepiting bakau** / **di halaman sendiri** + progressive captions.

- **Hook selection:** `hook_selection: auto` (delegated under active `--automation=after-topic`). Selected **Option 1** (`tumpuk` + `habis itu`) because it opens on the cleanest, most universal beginner assumption ("just fill boxes with hose water"), creates an immediate visceral stakes drop ("besok paginya kepitingnya lemas nggak bergerak"), and unlocks the full biological-to-mechanical build progression where Options 2 and 3 become Rounds 2 and 3 seamlessly.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **256 spoken words** across 11 scenes (`s01–s11`: `27 + 21 + 22 + 23 + 23 + 23 + 24 + 24 + 20 + 24 + 25`). `episode_qa.py --budget 252 --voice 5g0yKK2JwTRka0IG61Hh` (measured pace `2.55 words/s` across 3 Pribs productions, `words_for_range: [215, 269]`) predicts **`100.4 s` speech** and **`~106.5 s` total 1× film** (`fits: true` squarely inside `[90.0, 112.5] s`; **`~85.2 s`** delivered at `1.25×`). Will reconcile exact scene timings after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 = **20 words** (`~7.8 s <= 10.0 s`); `"Tapi"` arrives at word 21 (`~8.2 s <= 12.0 s`), and `"Tapi"` appears **only once** across the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (27-word 4-slot spoken run, Frame 0 bare yard corner + `0.25 s` box stacking motion, `78 px` cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 256 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard builder/keeper; every pronoun and noun (`habitatnya`, `kepitingnya`, `semuanya`, `airnya`, `mulut bak`, `kadar garamnya`, `kamarnya`, `sisanya`, `daging kepitingnya`) resolves cleanly from the preceding spoken clause; all numbers/units (`satu boks satu ekor`, `tiga minggu`, `lima kilo`, `sembilan puluh ribu per kilo`, `empat ratus lima puluh ribu`) are spelled out in natural spoken Indonesian; replaced English loanword `"bioball"` with `"filter biologis"` for clean Indonesian `eleven_v4` pronunciation. Zero repairs remaining.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner with raw rack frame and plastic boxes, `0.25 s` stacking action, `78 px` cover, and `46 px` captions.
  - `[pass]` `pictures-alone`: Visual sub-beats across `s01–s11` depict the starter stack, all 7 single-cause upgrades, stable operation, weighed 5 kg harvest, and dusk wide pull-out without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical sub-beats and state transitions.
  - `[pass]` `motion-variety`: Shot scales alternate across cuts (`wide -> macro cutaway -> close cutaway -> medium cutaway -> close cutaway -> wide -> medium-wide -> close cutaway -> wide -> medium -> wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: Apartment rack / macro crab boxes fill `45–78%` of usable stage width above the `y=1380` caption band.
  - `[pass]` `ear-test`: Cold read passed cleanly with single `"kamu"` POV and zero unresolved pronouns or abbreviations.
  - `[pass]` `build-first`: 4-slot hook (`tumpuk` / `habis itu` / `apartemen kepiting` / `Tapi besok paginya, kepitingnya lemas nggak bergerak.`) starts on bare materials and ends on observable slumped crabs.
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`21–23` words / `~8.2–9.0 s` each) across 7 distinct triggers (freshwater osmotic stress, molting cannibalism, ammonia accumulation, fish-scrap pump clog, heavy rain salinity dilution, midday heat/light glare, daytime nocturnal-feed spoilage), with `"Tapi"` only in `s01` and natural transitions (`Dua hari jalan`, `Lama-lama`, `Masalahnya`, `Begitu hujan deras turun`, `Pas tengah hari`, `Suatu siang`).
  - `[pass]` `same-system`: Same 4-tier crab apartment rack at the same backyard corner visibly accumulates every upgrade through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete roofed, shaded, recirculating apartment coping across rain and sun with clear brackish water, calm isolated crabs, and plump meat.
  - `[pass]` `income-scene`: `s10` weighs `5 kg` beside the finished crab apartment with world-anchored price tag (`5 kg × Rp90.000 ≈ Rp450.000`, `estimasi harga pengepul / Okt 2026`, sourced to RRI Aceh Singkil 12 Okt 2026 & RRI Sumenep `C10`).
  - `[pass]` `event-map`: 17 events carry the runtime; every finished component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the mud-crab apartment + next-build question containing consecutive `"bikin di halaman"`, zero channel intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked yellow (`#FFD44D`) + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Stage log & verification

- `brief`: complete (`2026-12-05`) — slug claimed (`apartemen-kepiting-bakau-halaman`), contract snapshotted & validated (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides).
- `research`: complete (`2026-12-05`) — [SOURCES.md](SOURCES.md) verified `C1–C10`.
- `script`: complete (`2026-12-05`, agent-verified under active `--automation=after-topic`) — [SCRIPT.md](SCRIPT.md) v1 (`256` spoken words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-05`, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [video/STORYBOARD.md](video/STORYBOARD.md) (`storyboard_lint.py --strict`: `0` errors, `0` warnings, `max_push_streak: 1`), `video/boards/storyboard.html`, and [video/boards/storyboard.png](video/boards/storyboard.png) (47 images, 0 broken, reconciled after audio placement & Pass 2 visual fixes).
- `audio`: complete (`2026-12-05`) — single-take ElevenLabs `eleven_v4` Pribs (`5g0yKK2JwTRka0IG61Hh`, `elevenlabs_api`) narration (`99.84 s`, `256` words; Sentence 1 ends `7.31 s <= 10.0 s`, `"Tapi"` at `7.59 s <= 12.0 s`; natively listened end-to-end `listening: agent`), placed onto 10 quiet integer-frame scene cuts (`106.833 s` at 1× = `85.47 s` at 1.25×), paired with 48 frame-aligned organic CC0/Pixabay SFX cues (`bgm: none`, `audio_boundaries.py` & `sound_design.py` passed).
- `production` & `verification`: complete (`2026-12-05`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`) — built 11 Visual v6 2.5D cut-paper diorama scenes (`composition_sha256: 4f625818df4fe4186f918dbec8ad588f080c00045d6600a6de5c73df12ae5b36`) and standalone T1 Before/After Diagonal Split [exports/thumbnail.png](exports/thumbnail.png). Verified `hyperframes check --json` (`ok: true`, `0` errors, contrast `18/18`, craft `584` samples), `dom_lint.py` (`g5_fails: 0`, `readcheck_fails: 0`), `audio_boundaries.py` (`10/10` quiet cuts), `sound_design.py` (`48/48` cues `<= 0.31 ms`, `33.38 dB` vocal SNR, `0.0 s` masking), native proof mix listen (`listening: agent`), and 2-pass fresh-context independent jury review (`subagent` `537cbe5e-ecb0-40c2-a71c-26f11c8c6e4c`): Pass 1 flagged 3 P0s + 6 P1s; all fixed and re-verified in Pass 2 (**19/19 judged rules `[pass]`**, **mean `8.14 / 10`**, range `7.8–8.4`, **0 open P0s**). Full record in [video/REVIEW.md](video/REVIEW.md).
- `export`: complete (`2026-12-05`, `episode_qa.py --stage export` **passed**, `disclose: []`) — rendered `24 fps` 1× master (`35.95 dB` vocal SNR, `0.0 s` masking, `10/10` quiet boundaries) and retimed to `30 fps` `1.25×` with two-pass EBU R128 loudnorm (`-14.02 LUFS`, `-2.78 dBTP`, pitch kept). Delivered:
  - [exports/apartemen-kepiting-bakau-halaman-1.25x.mp4](exports/apartemen-kepiting-bakau-halaman-1.25x.mp4) (`29,391,709` bytes, `1080 × 1920`, `30.0 fps`, `2,564` frames, **`85.467 s`**, SHA-256 `3d8e3029f7a37a3df4c6fcb18dcad853b81409d5550dd2ef4e572fb368c134ea`; `first_motion: 0.2 s`, `longest_static: 0.0 s`, `empty_frames: 0`, `end_hold: 0.0 s`)
  - [exports/apartemen-kepiting-bakau-halaman-1.25x.srt](exports/apartemen-kepiting-bakau-halaman-1.25x.srt) (`3,624` bytes, `58` cues, SHA-256 `32e14cbe142a0a18e81a74f4c3db88ae4b4f1f3c21e5e5ee378d621190b91e64`)
  - [exports/thumbnail.png](exports/thumbnail.png) (`415,093` bytes, `1080 × 1920`, SHA-256 `1029a0ec2e0c530cb64ed117c8424ed3626421ca8dd315342b2b9dc723317fed`)
  - Visually inspected 10-frame decoded sheet (`video/verification/delivered-sheet.png`) and natively listened to `1.25×` delivered audio stream (`video/verification/delivered-mix-1.25x.mp3`).
- `content_package`: complete (`2026-12-05`) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) created as single shared package for all 3 inherited `budidaya-di-halaman` accounts (Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman`), affiliate mode `off`, recommended title `Bikin Apartemen Kepiting Bakau Mini di Halaman Sampai Panen 5 Kg` (`64` chars), caption `1,581` chars, `5` hashtags including `#bikindihalaman`.
- `drive_upload`: complete (`2026-12-05T12:24:02Z`) — synced all 4 deliverables via `gdrive.py sync apartemen-kepiting-bakau-halaman` (`status: ok`, `4` uploaded, `0` updated, `0` skipped).

## Google Drive upload

- **Folder URL:** https://drive.google.com/drive/folders/1wiohTADCGnddunlOzFBia5xCVR-ynWZb
- **Folder ID:** `1wiohTADCGnddunlOzFBia5xCVR-ynWZb`
- **Remote path:** `budidaya-di-halaman/apartemen-kepiting-bakau-halaman`
- **Synced at:** `2026-12-05T12:24:02Z`
- **Synced files:**
  - `apartemen-kepiting-bakau-halaman-1.25x.mp4` — `uploaded`, `29,391,709` bytes, MD5 `129d58c4e4a9df1098ad8ca42bfb89f8`
  - `apartemen-kepiting-bakau-halaman-1.25x.srt` — `uploaded`, `3,624` bytes, MD5 `1bbc0157add27d5669d7a858f3b95c38`
  - `thumbnail.png` — `uploaded`, `415,093` bytes, MD5 `6108ca2241d9d0affe48f02af6febe37`
  - `CONTENT_PACKAGE.md` — `uploaded`, `8,205` bytes, MD5 `152282ba822298eebbf69827604b002f`

- **Next action:** Complete — manual publishing from Google Drive deliverables (`CONTENT_PACKAGE.md` + `exports/*`); Git commit & PR handoff to `main`.
