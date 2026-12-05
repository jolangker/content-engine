# Bikin Kandang Panggung Kelinci Pisah Urin & Kotoran di Halaman

## Brief

- **Slug:** `kandang-kelinci-pisah-urin`
- **Topic selection:** `topic_selection: user`. On `2026-12-04`, after requesting a 10-topic discovery shortlist for `--board=budidaya-di-halaman --automation=after-topic`, the user replied `"6"` to select Candidate #6: **Kandang Panggung Kelinci Pisah Urin & Kotoran di Halaman** (elevated bamboo-slat backyard rabbit hutch built from a bare yard corner through 7 single-cause problem–improvement rounds to a clean odor-free hutch, dual manure/bio-urine separation, and a weighed `8 kg` first young-rabbit batch).
- **Pillar:** *Related backyard builds* (backyard small-livestock housing with integrated mechanical waste separation).
- **Affiliate mode:** `off` (purely editorial production; not requested).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [deterministic Visual v6 kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX library](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v6`, `sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides), validated via `episode_qa.py --contract`.
- **Overlap check & candidate comparison:** Inspected all 25 existing `budidaya-di-halaman` entries in `TRACKER.json` (including unfinished `jejak-kotoran-kolam-nila`) and all `productions/*` directories. Existing poultry/insect housing episodes cover dry-litter laying ducks (`kandang-bebek-petelur-kering`), elevated bamboo kampung chicken coops with lime-husk dropping pits (`kandang-panggung-ayam-kampung`), quail egg incubation (`inkubator-telur-puyuh-styrofoam`), and raised plywood cricket boxes (`boks-ternak-jangkrik-halaman`). **Zero** episodes cover **rabbits (*Oryctolagus cuniculus*)**, paw-safe spaced bamboo floor slats, inclined under-floor screen-and-gutter separation of dry round pellets vs liquid bio-urine into a closed jerrycan, wilted-forage wall racks against hindgut bloat, conductive ceramic cooling tiles, or wooden straw kindling boxes. Compared against the 9 unselected shortlist candidates, Candidate #6 gives an unmistakable 3-layer cutaway payoff both inside the living compartment and in the twin-stream separator underneath.
- **Audience & POV:** Indonesian-speaking general viewers curious about clean, odor-free small-yard cultivation, addressed as `"kamu"` (the sole builder/keeper at one consistent backyard corner). Gross breeder-level market reference only; zero profit or payback promises.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway hutch housing, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1x** (`24 fps` master restamped to `30 fps` at **1.25x** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card** per Revision 12 contract.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-04` via `narration.py --provider elevenlabs --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/night beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user reply "6" on 2026-12-04 selecting Candidate #6 (Kandang Panggung Kelinci Pisah Urin & Kotoran di Halaman)
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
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

## Research & hook selection (agent-selected under active automation)

Verified all 9 substantive claims (`C1–C9`) against Kementerian Pertanian RI BBPP Lembang, Dinkannak Kabupaten Banyumas, Universitas Brawijaya (*Jurnal Ilmu-Ilmu Peternakan*), Universitas Tanjungpura, Universitas Tidar (*VIGOR*, 2025), Liputan6 Veterinary Housing Guide (Oct 2026), and Diskominfo / Dispeterikan Kabupaten Magelang (*Berita Magelang*, 28 Jun 2026 & 29 Apr 2025) in [SOURCES.md](SOURCES.md).

Three distinct hook options developed under Editorial v10's four-slot pattern (`Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}.`), rotating opening verb and connector away from recent episodes (`kolam-lobster-di-halaman`: `susun`/`lalu`; `lubang-kompos-biopori-halaman`: `gali`/`habis itu`; `boks-ternak-jangkrik-halaman`: `rakit`/`habis itu`):

1. **Option 1 (Recommended & Selected — agent choice under delegated authorization) — Solid plank floor pooling urine & wetting rabbit fur overnight:**
   - *Mechanism:* Hands-on stilt assembly immediately disrupted by the classic beginner mistake (laying solid boards that trap urine and wet white belly/paw fur overnight), directly setting up the spaced bamboo slats in Round 1 and the under-floor ammonia separator in Round 2.
   - *First verb / connector:* `dirikan` / `terus`
   - *Spoken line (27 words; Sentence 1 = 20 words ≈ `7.8 s <= 10.0 s`; `"Tapi"` at word 21 ≈ `8.2 s <= 12.0 s`):*
     > “Kalo kamu dirikan rangka bambu di sudut halaman, terus kamu alasi papan dan masukkan kelinci, kamu sudah punya kandang kelinci. Tapi besok paginya, lantainya becek membasahi bulu.”
   - *Frame 0 & `<1.0 s` motion:* Bare sunny backyard corner with seasoned bamboo poles and wooden planks; at `0.25 s`, the 2-bone IK keeper raises and pins the four bamboo stilt posts, lays a solid plank floor, and places starter white-and-spotted rabbits inside before next-morning cutaway reveals pooled urine wetting their fur.
   - *On-screen line:* Opening `78 px` Bricolage Grotesque 800 cover (**Kandang kelinci** / **di halaman sendiri** in `#FFD44D`) over soft top scrim + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Slatted cage without under-chute causing pungent yard ammonia:**
   - *Mechanism:* Sensory neighborhood shock — building a slatted bamboo cage directly over bare dirt lets urine and manure mix into pungent ammonia fumes within days.
   - *First verb / connector:* `paku` / `kemudian`
   - *Spoken line:* “Kalo kamu paku kandang bambu di pojok halaman, kemudian kamu lepas sepasang kelinci di atasnya, kamu sudah punya kandang kelinci. Tapi tiga hari jalan, kolongnya bau pesing menyengat.”
   - *Frame 0 & `<1.0 s` motion:* Bare yard corner with bamboo poles; keeper hammers stilt frame within `0.3 s`.
   - *On-screen line:* Cover **Kandang kelinci** / **tanpa bau pesing** + progressive `46 px` captions.

3. **Option 3 — Ground-level enclosure soaking forage and bloating stomachs:**
   - *Mechanism:* Feeding-and-health shock — putting rabbits in a simple yard pen with floor-piled wet grass immediately soils feed and triggers bloat.
   - *First verb / connector:* `pasang` / `setelah itu`
   - *Spoken line:* “Kalo kamu pasang pagar bambu di halaman kosong, setelah itu kamu taruh rumput dan kelinci, kamu sudah punya kandang kelinci. Tapi sorenya, rumputnya terinjak becek bikin kembung.”
   - *Frame 0 & `<1.0 s` motion:* Bare grass corner with bamboo fencing; keeper sets corner posts within `0.3 s`.
   - *On-screen line:* Cover **Ternak kelinci** / **di halaman sendiri** + progressive `46 px` captions.

- **Hook selection:** `hook_selection: auto` (agent choice under active `--automation=after-topic`, not human approval). Selected **Option 1** because starting on solid floorboards makes both the Round 1 floor-slat upgrade (`C2`) and the Round 2 under-floor urine-feces separator (`C3`) build causally one step at a time (`premature plank floor -> spaced bamboo slats -> under-floor ammonia -> sloped screen & gutter to jerrycan`), while rotating cleanly to `dirikan` + `terus`.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **258 spoken words** across 11 scenes (`s01–s11`: `27 + 22 + 25 + 22 + 21 + 23 + 22 + 23 + 17 + 32 + 24`). `episode_qa.py --budget` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); at the `2.4 words/s` planning pace, predicted speech is `107.5 s`, and at Pribs's empirical `~2.57 words/s` board rate (`lubang-kompos-biopori-halaman` / `kolam-lobster-di-halaman`), raw speech is `~100.4 s` + quiet inter-scene pauses = **`~104.5 s` at 1x**, centered inside `[90.0, 112.5] s` (**`~83.6 s` delivered at `1.25x`**). Will verify and reconcile exact timestamps immediately after single-take synthesis.
- **First sentence & turn check:** Sentence 1 (`"Kalo kamu dirikan rangka bambu di sudut halaman, terus kamu alasi papan dan masukkan kelinci, kamu sudah punya kandang kelinci."`) = **20 words** (`~7.8 s <= 10.0 s`); `"Tapi"` arrives at word 21 (`~8.2 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (27-word 4-slot spoken run, Frame 0 bare yard corner with bamboo poles + `0.25 s` stilt erection, `78 px` Bricolage Grotesque 800 cover + `46 px` DM Sans 800 progressive captions).
- **Cold-read & POV continuity check:** Read the complete spoken text alone without headings or visual cues. Every `"kamu"` resolves to the single backyard builder/keeper; every animal reference (`kakinya`, `dagunya`, `badannya`, `induk bunting`, `anakannya`, `urinnya`) resolves unambiguously from speech; all numbers and units are spelled out as spoken Indonesian (`delapan kilo`, `empat puluh lima ribu per kilo`, `tiga ratus enam puluh ribu`). Zero repairs needed.
- **Script-relevant judged rules:**
  - `[pass] ear-test`: Single `"kamu"` builder POV and clear causal clauses resolve across all 11 scenes by ear alone.
  - `[pass] build-first`: Hook completes all four Editorial v10 slots with ordinary punctuation from bare yard materials to observable wet-floor fur staining.
  - `[pass] shortfall-before-fix`: 7 distinct single-cause problem–improvement rounds (`s02–s08`, `21–25` words / `~8–9.5 s` each) covering paw/floor drainage (`C2`), kolong ammonia chemistry (`C3`), trampled wet forage bloat (`C4`), tipped bowl wet chin (`C5`), midday heat stress (`C6`), night wind & rat intrusion (`C7`), and pre-kindling floor scratching (`C8`), with varied natural transitions (`Tiga hari jalan`, `Giliran dikasih rumput`, `Besoknya`, `Pas tengah hari`, `Malam harinya`, `Masuk bulan kedua`) and zero repeated `"Tapi"`.
  - `[pass] same-system`: Same elevated bamboo hutch at the same yard corner accumulates every visible upgrade through `s11`.
  - `[pass] final-job`: `s09` shows the complete hutch operating cleanly—dry odor-free cage, clean wall rack & nipple drinker, cool shade/tile, safe kits, and active twin-stream pellet + jerrycan urine separation—before monetization.
  - `[pass] income-scene`: `s10` weighs `~8 kg` live first-batch harvest (`8 kg × Rp45.000 ≈ Rp360.000`, `estimasi peternak Magelang / Jun 2026`) plus home-garden urine fertilizer note, with zero profit/payback promises.
  - `[pass] event-map`: 17 mapped events (1 hook + 7 problems + 7 improvements + 1 stable check + 1 weigh-in/monetization + closing); every added component enters visibly on screen.
  - `[pass] closing-lines`: Zero channel intro; `s11` congratulates the viewer naming the elevated rabbit hutch and urine-manure separator, followed by the next-build question containing consecutive `"bikin di halaman"`, with no spoken follow CTA.

## Storyboard verification (agent-verified under active automation)

- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames (`105.500 s` reconciled 1× = `84.400 s` delivered at `1.25×`), 17 mapped events, alternating shot scales (`longest_run: 1 <= 2`, `max_push_streak: 1 < 3`), `storyboard_lint.py --strict` passed (`0` errors, `0` warnings).
- **Styled stills & poses:**
  - [video/boards/stills/](video/boards/stills/) — 11 styled `1080 × 1920` Visual v6 stills captured directly from mounted compositions.
  - [video/boards/poses/](video/boards/poses/) — 25 progression poses (`hook-0.00s.png`, `hook-0.80s.png`, `hook-3.20s.png`, `01-a-start.png`..`11-b-end.png`).
  - [video/boards/storyboard.html](video/boards/storyboard.html) & [video/boards/storyboard.png](video/boards/storyboard.png) (`36/36` images loaded, `Bricolage Grotesque` & `DM Sans` loaded, `0` broken).
- **Gate verdict:** `episode_qa.py --stage storyboard` **passed** (`video/verification/quality-gate-storyboard.json`, `disclose: []`).

## Audio, animation, preview, verification & export (agent-verified under active automation)

- **Narration & SFX (`listening: agent`):**
  - Single-take ElevenLabs `eleven_v4` narration via `narration.py` (`elevenlabs_api`, Starter tier, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh`): `.media/audio/voice/narration-d93ccbfa7456954959e4.mp3` (`101.564 s`, `258` words).
  - Placed via `audio_boundaries.place()` + `normalize_after_placement()` into `video/assets/audio/narration-placed.wav` (`105.500 s` reconciled 1× duration, `10/10` quiet boundaries `<= -55 dBFS`, S10 `≈ Rp360.000` hold `3.716 s` at 1×).
  - **52/52 word-locked organic SFX cues** (`video/sound_design.json`, `bgm: none`) verified by `sound_design.py --export` on both `proof.mp4` and `master-24fps.mp4` (`median_vocal_band_snr_db: 34.71 dB`, `longest_severe_masking_s: 0.0 s`).
  - Natively listened end-to-end on raw take, 1× proof mix (`video/verification/proof-mix-p2.mp3`), and final `1.25×` delivered audio stream (`video/verification/delivered-mix.mp3`): zero leaked tags, natural Indonesian husbandry pronunciation, subordinate SFX, and crisp intelligibility at `1.25×`.
- **Composition & static checks:**
  - Multi-composition HyperFrames Visual v6 project under `video/` (`composition_sha256: a16402a020319cce3542210f1a045b0fc2cf1ce341cb48245f11e84364bccba2`).
  - `hyperframes lint`: `0 errors, 0 warnings` across 12 files; `hyperframes check --json`: `ok: true, 0 errors` (`contrast: 24/24 passed`, `audio.ok: true`); `dom_lint.py`: `status: passed` (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`).
- **Preview lifecycle:**
  - Started managed background server from `productions/kandang-kelinci-pisah-urin/video` (`pid: 65045`, `port: 3002`, `studioUrl: http://127.0.0.1:3002/#project/video`, created by this run, verified `HTTP 200`, retained across delivery render & export check), then cleanly stopped via `npx hyperframes preview --stop --json` and verified `"state": "not-running"` via `preview --status --json` (plus `colab_runner.py down` verified `"unassigned_orphans": []`).
- **Independent jury review & verification gate:**
  - Fresh-context `research` subagent audited Pass 1 (`6.2/10`, 6 P0s + P1s resolved in Pass 2 studio upgrade) and **Pass 2 (`APPROVE FOR DELIVERY RENDER`, `06d1f72cfce2c9df365d1de929511b9a`)** recorded in [video/REVIEW.md](video/REVIEW.md): **19/19** judged rules `[pass]`, **0** open P0s, and **7/7** jury rubric dimensions above the `7.5/10` floor (`style_fidelity: 8.0`, `concept_wow: 8.3`, `motion_craft: 7.7`, `design_typography: 8.2`, `finish_texture: 7.6`, `sound_sync: 8.0`, `technical: 8.1`; mean **`7.99/10`**; weakest shot `s08`).
  - `episode_qa.py --stage verification --dom-lint`: **passed** (`video/verification/quality-gate-verification.json`, `disclose: []`).
- **Delivered export (`v1` / Pass 2) & export gate:**
  - Video: [exports/kandang-kelinci-pisah-urin.mp4](exports/kandang-kelinci-pisah-urin.mp4) — `32,194,075` bytes (`30.70 MB`), `1080 × 1920`, `30.0 fps` (`2,532` frames restamped from `24 fps` `1×` master `105.500 s`), **`84.400 s`** (`1.25×` pitch-kept), **`-14.04 LUFS`**, **`-2.97 dBTP`**, `first_motion: 0.2 s`, `longest_static: 0.0 s` across all 11 scenes, `empty_frames: 0`, `end_hold: 0.0 s`, SHA-256 `97238a0b1954586a4b394958cf9743a563d70531d67e5438058746d59a9fe177`.
  - Sidecar captions: [exports/kandang-kelinci-pisah-urin.srt](exports/kandang-kelinci-pisah-urin.srt) — `47` cues (`1.25×` scaled), `3,339` bytes, SHA-256 `559c2a75dffa2b01d397e4afeb1130a636e64f6afea645b971d319aaddef6638`.
  - Standalone T1 thumbnail: [exports/thumbnail.png](exports/thumbnail.png) — `1080 × 1920`, `377,759` bytes, `BAMBU KOSONG / PANEN 8 KG KELINCI!`, SHA-256 `6e5efc5cc35304db8cefa0383093baba6a5a5af17bd955d838cb260846dd959c`.
  - `episode_qa.py --stage export`: **passed** (`video/verification/quality-gate-export.json`, `disclose: []`).
  - Proof frames (`video/verification/export-proof-sheet.png`, 12 decoded frames) visually inspected and delivered `1.25×` audio natively listened to.

## Content package

- **Package file:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — single shared Indonesian copy for all 3 inherited board accounts (`@bikindihalaman.id`, `@bikindihalaman_id`, `Bangun Di Halaman`), strictly editorial (`affiliate_mode: off`).
- **Recommended title:** `Bikin Kandang Panggung Kelinci Pisah Urin Sampai Panen 8 Kg` (`59` chars; 2 alternatives `56` & `57` chars; shared caption `1,316` chars `< 2,200`; `5` hashtags including `#bikindihalaman`; comma-separated Indonesian keywords; standalone T1 cover note; optional manual-publishing fields intentionally left unset).

## Google Drive upload (`drive_upload`)

- **Status:** `ok` (`env_source: doppler`, synced `2026-12-04T10:42:08Z`)
- **Folder URL:** https://drive.google.com/drive/folders/1VHs3gzJ2ey2mR4gl2DmWK5BGMcwWwhgw
- **Folder ID:** `1VHs3gzJ2ey2mR4gl2DmWK5BGMcwWwhgw`
- **Remote path:** `budidaya-di-halaman/kandang-kelinci-pisah-urin`
- **Synced files (`4 uploaded, 0 updated, 0 skipped`):**
  - `kandang-kelinci-pisah-urin.mp4` (`32,194,075` bytes, MD5 `bf26b04efbc33a41adf4b767433f2cbb`, `uploaded`)
  - `kandang-kelinci-pisah-urin.srt` (`3,339` bytes, MD5 `a27780354b00088f2bd4811bbf6eae85`, `uploaded`)
  - `thumbnail.png` (`377,759` bytes, MD5 `97258bf811f7f7cdeec5f6ba58b56d1a`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`8,097` bytes, MD5 `6156f9ddd98fca0a6e24639953283943`, `uploaded`)

## Current state

- `stage`: drive_upload
- `status`: complete
- `next_action`: none (manual publishing to Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman` from the uploaded Google Drive deliverables).
