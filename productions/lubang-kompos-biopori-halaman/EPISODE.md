# Bikin Lubang Kompos Biopori di Halaman

## Brief

- **Slug:** `lubang-kompos-biopori-halaman`
- **Topic selection:** `topic_selection: user`. On `2026-12-01`, after requesting compost topics for `--board=budidaya-di-halaman` with `--automation=after-topic` and refining to soil-digging builds (`"kalo yang ada aksi gali tanahnya"`), the user replied `"2"` to select Candidate #2: **Lubang Resapan & Sumur Kompos Biopori Pipa PVC Bergilir** (4 rotating backyard biopore infiltration & compost holes built from a bare yard soil corner through 7 single-cause problem–improvement rounds to a stable 4-hole system and weighed 6 kg first harvest).
- **Pillar:** *Related backyard builds* (soil-digging backyard biopore infiltration & composting system).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md), [deterministic Visual v6 kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX library](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v6`, SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides), validated via `episode_qa.py --contract`.
- **Overlap check:** Inspected all existing `budidaya-di-halaman` entries in `TRACKER.json` (including unfinished `jejak-kotoran-kolam-nila`) and all `productions/*` directories. Existing compost-adjacent episodes cover an above-ground upright chili barrel planter with a central worm tube (`menara-cabai-poros-kompos`) and a BSF maggot self-harvest ramp (`maggot-jalan-ke-wadah`). Zero episodes cover **in-ground soil-bored Lubang Resapan Biopori (LRB)**, perforated 4-inch PVC upper casings, flush walkable slotted caps, `2–3 cm` cement rim collars, rainwater infiltration through earthworm biopores, or a 4-hole `50–100 cm` rotating underground compost network.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard soil/cultivation projects, addressed in warm conversational Indonesian as `"kamu"` (the sole builder/keeper at one consistent yard corner). Gross market-reference / garden-savings estimate only; no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split underground cutaway housing, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1x** (24 fps master restamped to 30 fps at **1.25x** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card** per Revision 12 contract.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-01` via `narration.py --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user reply "2" on 2026-12-01 selecting Candidate #2 (Lubang Resapan & Sumur Kompos Biopori Pipa PVC Bergilir)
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

Verified all 10 substantive claims (`C1–C10`) against Permenneg LH RI No. 12 Tahun 2009, Dr. Kamir R. Brata (IPB University), Pemkab Buleleng / Kulon Progo / Pemkot Semarang / Pemprov DKI Jakarta DLH guidelines, Waste4Change, YPBB Bandung, Forikes E-Journal compost yield measurements, and Dec 2026 Indonesian retail plant-nursery compost prices in [SOURCES.md](SOURCES.md).

Three distinct hook options developed under Editorial v10's four-slot pattern (`Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}.`), rotating opening verb and connector away from recent episodes (`boks-ternak-jangkrik-halaman`: `rakit`/`lalu`; `menara-cabai-poros-kompos`: `lubangi`/`terus`):

1. **Option 1 (Recommended & Selected — agent choice under delegated authorization) — Soil wall collapse on first rain:**
   - *Mechanism:* Immediate physical digging + dramatic underground structural failure — viewers watch the builder dig straight into bare yard turf, drop kitchen scraps in, and see the unlined upper soil collapse inward on the very first rain, immediately motivating the perforated 4-inch PVC upper casing in Round 1.
   - *First verb / connector:* `gali` / `habis itu`
   - *Spoken line (25 words; Sentence 1 = 18 words ≈ `7.5 s <= 10.0 s`; `"Tapi"` at word 19 ≈ `7.9 s <= 12.0 s`):*
     > “Kalo kamu gali lubang di sudut halaman, habis itu kamu isi sisa dapur, kamu sudah punya lubang biopori. Tapi hujan pertama, dinding tanahnya langsung longsor.”
   - *Frame 0 & `<1.0 s` motion:* Bare backyard turf corner with biopore hand auger (*bor tanah*) and kitchen-scrap bucket; at `0.25 s`, the 2-bone IK keeper twists and drives the auger downward into the layered 2.5D terracotta earth cutaway, dumps vegetable peels into the raw shaft, and rain collapses the soft upper soil wall.
   - *On-screen line:* Opening `78 px` Bricolage Grotesque 800 cover (**Lubang kompos biopori** / **di halaman sendiri** in `#FFD44D`) over soft top scrim + `46 px` DM Sans 800 progressive captions.
2. **Option 2 — Uncovered hole pooling rain & attracting mosquitoes:**
   - *Mechanism:* Yard safety & nuisance shock — leaving a bored shaft open turns it into a tripping trap and mosquito puddle before adding a flush slotted cap.
   - *Spoken line:* “Kalo kamu bor tanah semeter di halaman, kemudian kamu timbun potongan sayur, kamu sudah punya lubang kompos biopori. Tapi mulutnya kebuka, malah jadi genangan nyamuk.”
   - *Frame 0:* Bare grass corner with auger and bucket; hands bore down within `0.3 s` leaving an exposed open mouth filling with rainwater.
   - *On-screen line:* Cover **Sumur biopori / anti genangan hujan** + progressive `46 px` captions.
3. **Option 3 — Wet kitchen scraps turning foul and fly-ridden:**
   - *Mechanism:* Household odor aversion — dumping wet peels straight into a soil shaft triggers anaerobic stench and flies within days before dry-leaf carbon layering arrives.
   - *Spoken line:* “Kalo kamu korek lubang sempit di pinggir rumput, setelah itu kamu buang sisa dapur basah, kamu sudah punya lubang kompos biopori. Tapi tiga hari jalan, baunya menyengat dikerubungi lalat.”
   - *Frame 0:* Bare yard corner with narrow shovel and bowl of wet kitchen peels; hands dig and pour scraps within `0.3 s`.
   - *On-screen line:* Cover **Olahan sisa dapur / di bawah halaman** + progressive `46 px` captions.

**Selection rationale:** Option 1 puts the user-requested soil-digging action (`gali`) right at word 3 / `0.25 s`, showcases the underground 2.5D earth cutaway immediately, and naturally introduces the signature perforated PVC biopore sleeve in Round 1 while Options 2 and 3 become Rounds 2 and 3.

## Verified event chain (`SOURCES.md` C1–C10)

1. **Premature first system (Hook, C1):** Bare backyard soil corner → bore/dig `~10 cm × 100 cm` vertical shaft and drop kitchen scraps in → first rain collapses the unlined upper soil walls.
2. **Round 1 — Wall collapse → Perforated 4-inch PVC upper sleeve (C2):** Soft topsoil has no support → slide perforated 4-inch PVC sleeve (`~30–40 cm`) into the upper shaft while keeping lower soil open → walls hold firm while earthworms move freely through the pores.
3. **Round 2 — Open mouth tripping & plastic-litter hazard → Flush walkable perforated cap (C3):** Next morning, open hole risks tripping feet and catches windblown plastic → snap flush slotted PVC cap level with turf → rainwater enters freely while lawn stays safe to walk on.
4. **Round 3 — Wet kitchen scraps turn smelly & attract flies → Dry-leaf carbon layers (C4):** A week in, wet scraps turn soggy, foul-smelling, and draw flies → layer crisp brown dry leaves (*daun kering*) between wet kitchen scraps → moisture balances and odor vanishes.
5. **Round 4 — Heavy rain erodes pipe rim & washes mud in → 2–3 cm cement collar ring (C5):** Heavy tropical rain washes mud and erodes turf around the pipe lip → trowel a thin `2–3 cm` cement mortar collar around the mouth → edges hold tight and rainwater infiltrates cleanly.
6. **Round 5 — Dry-season heat dries waste hard & stalls decay → Light periodic watering (C6):** Hot dry weeks harden organic waste and send worms dormant → splash light water through the slotted cap until damp → worms and microbes immediately resume tunneling and decomposing.
7. **Round 6 — Single hole fills fast vs 2–3 month curing → 4 rotating holes spaced 50 cm (C7):** Under a month, one hole fills up while compost still needs 2–3 months to mature → bore 3 more collared holes spaced `~50 cm` apart → kitchen scraps rotate sequentially while filled holes cure undisturbed.
8. **Round 7 — Mature compost sits deep at bottom (`~100 cm`) → Biopore auger extraction + coarse sieve (C8):** By Month 3, finished compost sits beyond hand reach at the bottom → twist biopore auger/scoop to lift it out and sift coarse twigs → dark crumbly earthy humus pours out cleanly.
9. **Stable system (C1, C5, C7, C8):** Continuous wide cutaway shows heavy rain draining rapidly through all 4 collared biopores (zero puddles!), active underground worm tunnels, clean capped lawn, and dark compost basket ready.
10. **Monetization (C9, C10):** Weigh first 4-hole cycle harvest beside the finished yard (`~6 kg` mature compost) on hanging scale; world-anchored paper price tag reads **`6 kg × Rp5.000`** → **`≈ Rp30.000`** (`estimasi kios tanaman / Des 2026`, conservative retail nursery floor, gross estimate / home-pot savings only).
11. **Closing:** Golden-dusk wide pull-out of the lush backyard with 4 collared biopore holes and thriving potted plants; congratulation naming the built result + next-build question with consecutive **`bikin di halaman`** staying yellow + `@bikindihalaman.id` fade-in (no in-video thumbnail end card; separate T1 Before/After `exports/thumbnail.png`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **250 spoken words** across 11 scenes (`s01–s11`: `25 + 22 + 21 + 21 + 23 + 23 + 24 + 25 + 20 + 26 + 20`). `episode_qa.py --budget` reported no local `.media` baseline for voice `5g0yKK2JwTRka0IG61Hh` (`budget again after its first take`); at the `2.4 words/s` planning pace, predicted speech is `~104.2 s` (and empirical Pribs rate `~2.5 w/s` gives `~100.0 s` raw + quiet boundaries/holds = **`~102–106 s` at 1x**, cleanly centered in `90.0–112.5 s`, or **`~81–85 s` at 1.25x**).
- **First sentence & turn check:** Sentence 1 (`"Kalo kamu gali lubang di sudut halaman, habis itu kamu isi sisa dapur, kamu sudah punya lubang biopori."`) = **18 words** (`~7.5 s <= 10.0 s`); `"Tapi"` arrives at word 19 (`~7.9 s <= 12.0 s`), and `"Tapi"` is used **only once** across the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (spoken 26-word 4-slot run, Frame 0 bare soil corner + `0.25 s` digging motion, `78 px` Bricolage Grotesque 800 cover + `46 px` DM Sans 800 progressive captions).
- **Cold-read & POV continuity check:** Read complete spoken narration aloud without headings or visual cues. Every `"kamu"` resolves cleanly to the single backyard builder; every problem, cause, upgrade, and visible payoff follows logically by ear alone; numbers and units are spelled out as spoken. Zero repairs needed after tightening s03's single-cause phrasing.
- **Script-relevant judged rules:**
  - `[pass] ear-test`: Single `"kamu"` builder POV resolves across all 11 scenes; numbers/units written as spoken Indonesian.
  - `[pass] build-first`: Hook completes all four Editorial v10 slots with ordinary punctuation from bare yard earth to visible rain wall collapse.
  - `[pass] shortfall-before-fix`: 7 distinct single-cause problem–improvement rounds (`s02–s08`, 21–25 words / `~8–9.5 s` each) with varied transitions (`Besok paginya`, `Seminggu jalan`, `Begitu hujan deras turun`, `Masuk minggu panas`, `Belum sebulan`, `Masuk bulan ketiga`) and immediate on-screen tests.
  - `[pass] same-system`: Same backyard turf corner keeps every cumulative upgrade (perforated PVC sleeve, flush slotted cap, dry-leaf layers, cement collar ring, moisture care, 4 spaced holes, auger/sieve harvest) through `s11`.
  - `[pass] final-job`: `s09` shows all 4 collared biopores rapidly absorbing heavy rain with zero puddling and active worm tunnels before monetization.
  - `[pass] income-scene`: `s10` weighs ~6 kg first 4-hole compost harvest (`6 kg × Rp5.000 ≈ Rp30.000`, `estimasi kios tanaman / Des 2026`, citing home-pot savings) with zero profit promise.
  - `[pass] event-map`: 17 mapped events (1 hook + 7 problems + 7 improvements + 1 stable check + 1 weigh-in/monetization + closing); every component enters visibly on screen.
  - `[pass] closing-lines`: Zero channel intro; `s11` congratulates the viewer on the backyard biopore compost system and asks the next-build question containing consecutive `"bikin di halaman"`, with no follow CTA.

## Storyboard verification (agent-verified under active automation)

- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames (`101.50 s` planned 1× = `81.20 s` delivered at `1.25×`), 17 mapped events, alternating shot scales (`longest_run: 1 <= 2`, `max_push_streak: 1 < 3`), `storyboard_lint.py --strict` passed (`0` errors, `0` warnings).
- **Styled stills & poses:**
  - [video/boards/stills/](video/boards/stills/) — 11 styled `1080 × 1920` Visual v6 stills captured directly from mounted compositions.
  - [video/boards/poses/](video/boards/poses/) — 25 progression poses (`hook-0.00s.png`, `hook-0.80s.png`, `hook-3.20s.png`, `01-a-start.png`..`11-b-end.png`).
  - [video/boards/storyboard.html](video/boards/storyboard.html) & [video/boards/storyboard.png](video/boards/storyboard.png) (`36/36` images loaded, `Bricolage Grotesque` & `DM Sans` loaded, `0` broken). Inspected saved PNG and individual stills directly; flagged `s10` price-tag/scale horizontal separation and `s10/s11` caption line breaks for polish during animation assembly.
- **Gate verdict:** `episode_qa.py --stage storyboard` **passed** (`video/verification/quality-gate-storyboard.json`, `disclose: []`).

## Audio, animation, verification & export (agent-verified under active automation)

- **Narration & SFX (`listening: agent`):**
  - Single-take ElevenLabs `eleven_v4` narration via `narration.py` (`elevenlabs_api`, Starter tier, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh`): `.media/audio/voice/narration-c97054f060dae32ac3cd.mp3` (`97.44 s`, `250` words, `request_sha256: c97054f060dae32ac3cdc69a07fb91b356866abf98cd2f1cc87c6c8131fc66d5`).
  - Placed via `audio_boundaries.place()` + `normalize_after_placement()` into `video/assets/audio/narration-placed.wav` (`101.800 s` reconciled 1× duration, `10/10` quiet boundaries passing `-200.0 dBFS` cuts, S10 `≈ Rp30.000` hold `3.006 s` at 1×).
  - **48/48 word-locked organic SFX cues** (`video/sound_design.json`, `bgm: none`) verified by `sound_design.py --export` (`median_vocal_band_snr_db: 35.21 dB`, `longest_severe_masking_s: 0.025 s`).
  - Natively listened end-to-end on raw take, 1× proof mix, and final `1.25×` delivered audio stream (`video/verification/delivered-mix.mp3`): zero leaked tags, natural Indonesian cultivation pronunciation, subordinate SFX, and clear intelligibility at `1.25×`.
- **Composition & static checks:**
  - Multi-composition HyperFrames Visual v6 project under `video/` (`composition_sha256: 11de700f6f9c02c9af0b97ef37db32c636549a890013d7afc4103c3a712bbf9f`).
  - `hyperframes lint`: `0 errors, 0 warnings`; `hyperframes check --json`: `0 errors, 0 warnings, 0 info` across `547` samples + `audio.ok: true`; `dom_lint.py`: `status: passed` (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`).
- **Independent jury review & verification gate:**
  - Fresh-context `research` subagent audited Pass 1 (`FAIL`, 8 P0s + P1s resolved in Pass 2), Pass 2 (`FAIL`, 1 remaining S03 watering-can P0 + 3 P1s resolved in Pass 3), and **Pass 3 (`APPROVE FOR DELIVERY RENDER`)** recorded in [video/REVIEW.md](video/REVIEW.md): **19/19** judged rules `[pass]`, **0** open P0s, and **7/7** jury rubric dimensions above the `7.5/10` floor (`style_fidelity: 7.9`, `concept_wow: 7.9`, `motion_craft: 7.8`, `design_typography: 8.2`, `finish_texture: 7.9`, `sound_sync: 8.2`, `technical: 8.1`; mean `8.00/10`; weakest shot `s07`).
  - `episode_qa.py --stage verification --dom-lint`: **passed** (`video/verification/quality-gate-verification.json`, `disclose: []`).
- **Delivered export (`v1` / Pass 3) & export gate:**
  - Video: [exports/lubang-kompos-biopori-halaman.mp4](exports/lubang-kompos-biopori-halaman.mp4) — `45,073,293` bytes (`42.99 MB`), `1080 × 1920`, `30.0 fps` (`2,443` frames restamped from `24 fps` `1×` master `101.800 s`), **`81.449 s`** (`1.25×` pitch-kept), **`-14.01 LUFS`**, **`-1.98 dBTP`**, `first_motion: 0.2 s`, `longest_static: 0.0 s`, `empty_frames: 0`, `end_hold: 0.0 s`, SHA-256 `dbaa9df650224d0f230676ced4718ee66cce209ac73b8874b8010240c330db32`.
  - Sidecar captions: [exports/lubang-kompos-biopori-halaman.srt](exports/lubang-kompos-biopori-halaman.srt) — `47` cues (`1.25×` scaled), `3,257` bytes, SHA-256 `a363a63a39007a226b2f760e1a8244980c6d3cae9391694b747f14443c3538e9`.
  - Standalone T1 thumbnail: [exports/thumbnail.png](exports/thumbnail.png) — `1080 × 1920`, `1,027,924` bytes, `GALI LUBANG / PANEN 6 KG KOMPOS!`, SHA-256 `efa454584c4c3df7cb45b52fe1acfeea1b7dfe0788c7c8fbecfb266c5ea515bc`.
  - `episode_qa.py --stage export`: **passed** (`video/verification/quality-gate-export.json`, `disclose: []`).
  - Proof frames (`video/verification/export-proof-sheet.png`, 12 decoded frames) visually inspected and delivered `1.25×` audio natively listened to.

## Content package

- **Package file:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — single shared Indonesian copy for all 3 inherited board accounts (`@bikindihalaman.id`, `@bikindihalaman_id`, `Bangun Di Halaman`), strictly editorial (`affiliate_mode: off`).
- **Recommended title:** `Bikin Lubang Kompos Biopori di Halaman Sampai Panen 6 Kg` (`56` chars; 2 alternatives `55` & `57` chars; shared caption `1,271` chars `< 2,200`; `5` hashtags including `#bikindihalaman`; comma-separated Indonesian keywords; standalone T1 cover note; optional manual-publishing fields intentionally left unset).

## Google Drive upload (`drive_upload`)

- **Status:** `ok` (`env_source: doppler`, synced `2026-12-01T10:17:29Z`)
- **Folder URL:** https://drive.google.com/drive/folders/1wtqkdoLe5P_F2Jms4Xti5xlVQxGysA_P
- **Folder ID:** `1wtqkdoLe5P_F2Jms4Xti5xlVQxGysA_P`
- **Remote path:** `budidaya-di-halaman/lubang-kompos-biopori-halaman`
- **Synced files (`4 uploaded, 0 updated, 0 skipped`):**
  - `lubang-kompos-biopori-halaman.mp4` (`45,073,293` bytes, MD5 `ad82932efa953e10da96aad56d8b7003`, `uploaded`)
  - `lubang-kompos-biopori-halaman.srt` (`3,257` bytes, MD5 `4857f6e0cd22e30f7aa860c2d88ee46b`, `uploaded`)
  - `thumbnail.png` (`1,027,924` bytes, MD5 `b2ad8e7f3048ef8734798f8c388b3246`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`7,798` bytes, MD5 `ffcb7bf2a2fe7b9b6d66f3f3d4e9348e`, `uploaded`)

## Current state

- `stage`: drive_upload
- `status`: complete
- `next_action`: none (manual publishing to Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman` from the uploaded Google Drive deliverables).
