# Bikin Rak Cacing Sutra di Halaman

## Brief

- **Slug:** `rak-cacing-sutra-halaman`
- **Topic selection:** `topic_selection: user`. On `2026-12-01`, after requesting topic discovery (`"carikan topik"`) under `--board=budidaya-di-halaman --automation=after-topic` and reviewing a 10-topic shortlist, the user replied `"setuju"` to select Recommended Candidate #1: **Rak Nampan Cacing Sutra (*Tubifex*) Aliran Tipis** (a 3-tier, 9-tray backyard recirculating *Tubifex* apartment rack built from a bare yard corner through 7 single-cause problem–improvement rounds to a stable system and measured 3-liter first harvest).
- **Pillar:** *Feed and harvest* (backyard aquaculture live-feed production).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [deterministic Visual v6 kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX library](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides) and validated with `episode_qa.py --contract`.
- **Overlap check & candidate comparison:** Inspected all existing `budidaya-di-halaman` entries in `TRACKER.json` (including unfinished `jejak-kotoran-kolam-nila`) and all `productions/*` folders. Existing live-feed episodes cover BSF maggot ramp (`maggot-jalan-ke-wadah`) and field/collared crickets (`boks-ternak-jangkrik-halaman`, `kandang-jangkrik-kalung-halaman`); zero episodes cover *Tubifex* (*cacing sutra*), stacked-tray thin-flow SCRS recirculation racks, anti-washout outlet screens, fermented bran/tofu-dregs mud feeding, or dark-cover clump harvesting. Chosen over the 9 other candidates (grape trellis, laying quail coop, snakehead pond, urine-separating rabbit hutch, A-frame PVC strawberries, twin Daphnia/green-water tubs, rolled-sack red ginger, Azolla bed, and mealworm trays) for strong backyard-aquaculture anchor fit, distinct multi-tier silhouette after recent ground/tarp builds, and clean 3-layer cutaway readability.
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed in warm conversational Indonesian as `"kamu"` (the sole builder/keeper at one consistent yard corner). Gross local-supplier estimate only; no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway trays/sump, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-01` via `narration.py --check-api`), board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/water/rain beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user replied "setuju" on 2026-12-01 accepting Recommended Candidate #1 (Rak Nampan Cacing Sutra Aliran Tipis)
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

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (claims `C1–C9`):

1. **Hook — Premature first system (`00:00–00:11.5`):** Bare yard corner → assemble 3-tier timber rack, set 9 shallow mud trays, drop starter crimson *Tubifex* (`C1`) → next morning stagnant water smells sour and pale worms float limp (`C2`).
2. **Round 1 (`00:11.5–00:21.0`):** Standing shallow water loses DO fast → add bottom sump bucket, small submersible pump, and top-to-bottom thin trickle cascade → worms revive vivid red (`C1`, `C2`).
3. **Round 2 (`00:21.0–00:30.0`):** Trickle washes crimson worm clumps down open tray drains into sump → clip fine-mesh screens (*kasa halus*) over each tray outlet → water flows cleanly while worms stay inside (`C3`).
4. **Round 3 (`00:30.0–00:38.5`):** Midday direct sun overheats thin 1–2 cm water layer so worms hide beneath mud → stretch overhead black paranet shade → dappled shade cools trays and worms emerge actively (`C4`).
5. **Round 4 (`00:38.5–00:47.5`):** Heavy downpour penetrates paranet, overflows shallow trays and churns mud → mount sloped clear corrugated roof panel above paranet + screened overflow elbow on sump → rain runs off cleanly and trays stay calm (`C5`).
6. **Round 5 (`00:47.5–00:57.5`):** Week 3 tossing raw tofu dregs causes white mold and sour mud → pre-ferment rice bran and tofu dregs with EM4 probiotic in a lidded jar and spoon thin cooled portions → red colonies visibly thicken (`C6`).
7. **Round 6 (`00:57.5–01:06.5`):** Fallen yard leaves and mosquito larvae enter open sump and clog pump intake → wrap sponge pre-filter around pump and clip fine-mesh lid onto sump bucket → recirculation stays clear and continuous (`C7`).
8. **Round 7 (`01:06.5–01:16.5`):** Month 2 hand-scooping drags up heavy mud → pause trickle briefly and drape dark cloth over tray → worms migrate up into dense clean crimson clumps, lifted and gently rinsed on fine mesh while leaving seed stock to regenerate (`C8`).
9. **Stable system (`01:16.5–01:23.5`):** Wide yard proof showing all 7 improvements operating coherently across the 9 trays (`C1–C8`).
10. **Monetization (`01:23.5–01:34.5`):** First clean partial harvest measured in a transparent 3-liter jug beside the finished rack; world-anchored hanging warm-paper tag reads `3 L × Rp40.000 ≈ Rp120.000` (`estimasi · pemasok lokal · Nov 2024`, Pemkab Bantul `Rp40.000/L`, `C9`).
11. **Closing (`01:34.5–01:43.0`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in beneath the caption.

## Hook options (v1 — delegated selection under active automation)

All 3 options satisfy `EDITORIAL.md#hook-pattern` and rotate opening verb and temporal connector away from recent episodes (`lubang-kompos-biopori-halaman`: `gali`/`habis itu`; `kolam-lobster-di-halaman`: `rakit`/`terus`):

1. **Option 1 (Recommended & Selected — agent choice under delegated authorization) — Overnight stagnant-water hypoxia shock:**
   - *Mechanism:* Premature bare-build → immediate biological failure (stagnant water suffocation), which directly motivates Round 1's trickle recirculation pump and sets up Round 2's cascading washout side-effect.
   - *First verb / connector:* `pasang` / `lalu`
   - *Spoken line (29 words; Sentence 1 = 19 words ≈ `7.4 s <= 10.0 s`; `"Tapi"` at word 20 ≈ `7.8 s <= 12.0 s`):*
     > "Kalo kamu pasang rak nampan lumpur di halaman, lalu kamu tebar cacing merah, kamu sudah punya rak cacing sutra. Tapi besok paginya, airnya bau dan cacingnya mengambang lemas."
   - *Frame 0:* Bare sunlit yard corner; raw timber posts snap upright within `0.3 s` as shallow mud trays slide into place.
   - *On-screen line:* Top cover `RAK CACING SUTRA` (white) / `DI HALAMAN` (yellow `#FFD44D`) + synced progressive captions (`y = 1392 px`).
   - *Promise paid:* Builds a clean, continuous thin-flow 9-tray backyard *Tubifex* rack through to a clean 3-liter first harvest.

2. **Option 2 — Midday solar heat-shock opening:**
   - *Mechanism:* Environmental thermal stress immediately after shallow tray stocking.
   - *First verb / connector:* `susun` / `setelah itu`
   - *Spoken line (29 words; Sentence 1 = 19 words):*
     > "Kalo kamu susun nampan lumpur bertingkat di halaman, setelah itu kamu isi air dan bibitnya, kamu sudah punya rak cacing sutra. Tapi siang pertamanya, airnya panas dan cacingnya sembunyi semua."
   - *Frame 0:* Empty stacked trays filling under bright morning sky, shifting to harsh midday glare.
   - *On-screen line:* Same cover + progressive captions.
   - *Why not selected:* Weaker causal link into the core recirculation pump mechanism than Option 1.

3. **Option 3 — Immediate drain-washout opening:**
   - *Mechanism:* Mechanical loss of starter stock through open tray holes.
   - *First verb / connector:* `tumpuk` / `begitu`
   - *Spoken line (29 words; Sentence 1 = 19 words):*
     > "Kalo kamu tumpuk nampan berlubang di rak kayu, begitu kamu alirkan air dan bibitnya, kamu sudah punya rak cacing sutra. Tapi sore harinya, cacingnya malah hanyut ke ember bawah."
   - *Frame 0:* Pre-plumbed trays dripping into a lower bucket while red worms slip down the hole.
   - *On-screen line:* Same cover + progressive captions.
   - *Why not selected:* Pre-builds the water circulation inside the hook instead of showing the viewer why standing water fails and why recirculation is added in Round 1.

**Selection:** Option 1 (`hook_selection: agent`, delegated under active `--automation=after-topic`).

## Script check (v1 — agent-verified under active automation)

- **Word count & budget (`episode_qa.py --budget 253 --voice 5g0yKK2JwTRka0IG61Hh`):** `253` spoken words, measured pace `2.57 wps` → predicted narration `98.6 s`, predicted 1× film `103.0 s` (`fits: true` inside `[90.0, 112.5]`; `words_for_range: [221, 276]`; delivered at `1.25×` ≈ `82.4 s`).
- **Hook timing prediction:** Sentence 1 = `19` words ≈ `7.4 s` (`<= 10.0 s`); `"Tapi"` arrives at word 20 ≈ `7.8 s` (`<= 12.0 s`).
- **Selected hook 3 parts:** Recorded in Option 1 above and carried verbatim into [SCRIPT.md](SCRIPT.md) S01.
- **Cold-read check:** Read pure spoken narration alone without headings or visuals. Repaired two spots before locking v1: (1) S06 explicitly stated `"kamu tabur ampas tahu mentah"` so the actor introducing raw tofu dregs resolves from speech alone; (2) S08 smoothed `"tutup nampan pakai kain gelap"` and `"tinggal angkat dan bilas"` for natural spoken rhythm. Re-read cleanly: every pronoun (`kamu`, `-nya`), cause-effect chain, and standalone sentence resolves clearly without visuals.
- **Script-relevant judged rules:**
  - `[pass] build-first`: 4-slot hook completed with concrete visual actions (`pasang rak nampan lumpur di halaman`, `lalu`, `tebar cacing merah`, `rak cacing sutra`, `Tapi besok paginya, airnya bau dan cacingnya mengambang lemas`) starting on bare yard materials.
  - `[pass] shortfall-before-fix`: 7 distinct single-cause rounds (S02–S08), each `21–25` words (`~8.5–10.0 s` at 1×), with `"Tapi"` used only in S01 and 6 varied Indonesian transitions (`Beberapa hari jalan`, `Pas tengah hari`, `Begitu hujan deras turun`, `Masuk minggu ketiga`, `Lama-lama`, `Giliran bulan kedua`).
  - `[pass] same-system`: Every upgrade accumulates on the same 3-tier 9-tray backyard rack (pump/sump → outlet mesh → paranet → sloped clear roof + overflow → fermented feed → sump sponge + mesh lid → dark-cover harvest).
  - `[pass] final-job`: S09 demonstrates the completed 9-tray system coping smoothly with sun and rain before the monetization scene.
  - `[pass] income-scene`: S10 weighs/measures `3 liter` beside the finished rack with `3 L × Rp40.000 ≈ Rp120.000` (`estimasi · pemasok lokal · Nov 2024`, sourced to Pemkab Bantul 08 Nov 2024), zero profit/payback claim.
  - `[pass] event-map`: 17 visible events (hook + 14 problem/fix events across 7 rounds + stable proof + harvest estimate).
  - `[pass] closing-lines`: Congratulates and names built result (`Selamat, kamu sudah punya rak cacing sutra sendiri di sudut halaman.`), closes with consecutive `bikin di halaman` question (`Habis ini, apa lagi yang mau kamu bikin di halaman?`), zero channel intro and zero follow prompt.
  - `[pass] ear-test`: Cold read passed with zero unresolved actors or pronouns.

## Storyboard (v1 — agent-verified under active automation)

- **Artifacts:** [STORYBOARD.md](video/STORYBOARD.md), [storyboard.html](video/boards/storyboard.html), [storyboard.png](video/boards/storyboard.png) (`1760 × 4032`, 36 images: 11 scene stills + 3 hook progression poses + 22 start/end poses, zero broken images).
- **Linter & gate:** `storyboard_lint.py --strict` passed (`frame_count: 11`, `max_push_streak: 1`, `text_dominated_share: 0.0`, `0` errors / `0` warnings). `episode_qa.py --stage storyboard` passed (`video/verification/quality-gate-storyboard.json`, `status: "passed"`, `disclose: []`).
- **Visual inspection & polish applied:** Inspected `storyboard.png`, `stills/01.png`, `stills/10.png`, and `exports/thumbnail.png` directly. Refined three details before animation render: (1) split `s01` cover headline variables into `coverLine1` (white) and `coverLine2` (yellow `#FFD44D`) to preserve 2-line hierarchy; (2) upgraded *Tubifex* rendering to organic waving multi-filament crimson tufts with colony base mounds; (3) tucked the `s10` transport bucket neatly beneath the harvest table so the keeper's silhouette stays unobstructed, and positioned the right-half `exports/thumbnail.png` 3-tier rack cleanly below the `HASIL` badge inside the `1:1` safe crop.

## Audio (v1 — agent-verified & natively listened)

- **Transport & voice:** `elevenlabs_api` (`tier: starter`, single take) · `eleven_v4` · board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `boards/budidaya-di-halaman/AUDIO.json`).
- **Narration file & measured alignment:** `video/.media/audio/voice/narration-e14f7b16c5506b674819.mp3` (copied to `video/assets/audio/narration.mp3`), `96.960 s`, `252` spoken words, `request_sha256: e14f7b16c5506b6748196c6bcea494bb468ae3b6289dd8fac1a3ee2244a29ae2`.
  - First sentence end (`sutra.`): **`6.240 s`** (`<= 10.0 s` pass).
  - First `"Tapi"` turn: **`6.520 s`** (`<= 12.0 s` pass).
  - Reconciled 1× composition length: **`99.000 s`** (`2376` frames @ `24 fps` = **`79.20 s`** delivered at `1.25×` / `30 fps`, inside `[72.0, 90.0]`).
- **Native listening (`listening: agent`):** Listened natively to the full 96.96 s Pribs take before building animation. Confirmed zero leaked delivery tags, accurate natural Indonesian pronunciation across all cultivation terms and numbers (`tiga liter bersih`, `empat puluh ribu per liter`, `seratus dua puluh ribu`, `bikin di halaman`), zero clipped edges, and clean breath pauses between all 11 scenes.
- **BGM & SFX (`video/sound_design.json`):** BGM = `none` (board contract). SFX = `use` — 45 frame-locked organic cues from `boards/budidaya-di-halaman/assets/sfx/manifest.json` (subtle diegetic yard/rain/bubble beds `0.06–0.10` + event-locked foley `0.14–0.26`), verified via `sound_design.py --apply` and `sound_design.py --check` (`status: "passed"`).

## Verification, independent review & preview (agent-verified under active automation)

- **HyperFrames & DOM lint:** `hyperframes check --json` passed with `0` errors across all 6 categories (`lint`, `layout`, `motion`, `contrast`, `craft`, `audio`). `dom_lint.py` passed (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: 412b7b9651041d6a386d5056435c6fc5ccad048eba254b87f8f557795c0a3d79`).
- **Independent 7-dimension jury review (`video/REVIEW.md`):** Fresh-context `research` subagent (`0ef2206d-a652-4183-8499-29635d4a4dd9`) performed Round 1 audit (`6.07/10` — flagged flat framing, `twSpring` NaN suppression of S03/S06/S07 props, S08 wide harvest, and S10 jug/tag polish). After full P0 + P1 overhaul (lineless 2.5D 3×3 = 9 distinct trays, 75–78% 3-layer macro cutaways + foreground articulated 2-bone IK hands for S03/S06/S07/S08, Frame 0 build, S04 heat shimmer + dappled paranet shafts, S10 translucent pitcher/post-anchored tag/unclipped jar, refined SFX casting, and late closing verification frames through `98.6 s`), Round 2 re-audit **PASSED** with **mean `8.11 / 10`** (`style_fidelity: 8.0`, `concept_wow: 8.2`, `motion_craft: 7.8`, `design_typography: 8.5`, `finish_texture: 7.7`, `sound_sync: 8.2`, `technical: 8.4`), **19 / 19** judged rules passed, and **0 open P0s**.
- **Audio mix & proof verification:** `sound_design.py --export` on `video/verification/proof.mp4` passed (`45/45` cues `offset_s: 0.0`, `vocal_masking.passed: true`, `median_vocal_band_snr_db: 31.78 dB`, `longest_severe_masking_s: 0.025 s`). Listened natively (`listening: agent`) to both `proof-mix.mp3` (1×) and `delivered-mix.mp3` (1.25×).
- **Verification quality gate:** `episode_qa.py --stage verification --dom-lint` passed (`video/verification/quality-gate-verification.json`, `status: "passed"`, `disclose: []`).
- **Preview & pre-render authorization:** Agent-verified under delegated authorization (`--automation=after-topic`, activated on user topic acceptance `"setuju"` on `2026-12-01`). Proof sheets recorded under `video/verification/review-sheets/` and `video/verification/hero-beats/`.

## Export & content package

- **Delivery render:** Rendered `99.000 s` `24 fps` `--quality delivery` 1× master (`video/out/master-24fps.mp4`, local fallback after Colab `ce-gpu` 0-CCU timeout; `colab_runner.py down` confirmed zero idle/orphan sessions), then retimed to `1.25×` (`30 fps`, all `2376` frames kept, pitch-preserved `atempo=1.25`, 2-pass linear `loudnorm`):
  - Video: [exports/rak-cacing-sutra-halaman.mp4](exports/rak-cacing-sutra-halaman.mp4) (`33 MB`, `1080 × 1920`, `30.0 fps`, `79.20 s`, `-14.02 LUFS`, `-2.00 dBTP`)
  - Sidecar captions: [exports/rak-cacing-sutra-halaman.srt](exports/rak-cacing-sutra-halaman.srt)
  - Separate T1 Before/After thumbnail: [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`, `507 KB`)
- **Export quality gate:** `episode_qa.py --stage export` passed (`video/verification/quality-gate-export.json`, `status: "passed"`, `disclose: []`, `hook-motion: 0.2 s`, `empty-frames: 0`, `end-hold: 0.0 s`).
- **Content package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) complete and verified against delivered export, `SOURCES.md`, and `ACCOUNTS.json` (shared copy for Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman`; affiliate mode `off`).

## Google Drive upload (`drive_upload`)

- **Status:** `ok` (`synced_at: 2026-12-01T17:13:22Z`, via `gdrive.py sync rak-cacing-sutra-halaman`, `env_source: doppler`)
- **Folder URL:** https://drive.google.com/drive/folders/1PVBD6JNgHNu_ClIGdfOPLnfZDwP9aJs0
- **Folder ID:** `1PVBD6JNgHNu_ClIGdfOPLnfZDwP9aJs0`
- **Remote path:** `budidaya-di-halaman/rak-cacing-sutra-halaman`
- **Synced files (`4` uploaded, `0` updated, `0` skipped):**
  - `rak-cacing-sutra-halaman.mp4` — `34,222,529` bytes · MD5 `9840e950c5ab59ea16ad05ec62465eba`
  - `rak-cacing-sutra-halaman.srt` — `3,366` bytes · MD5 `304a8ed951293abb877f7057a5e297a0`
  - `thumbnail.png` — `518,918` bytes · MD5 `5de25967ab1664a9fa296028d8b58f0b`
  - `CONTENT_PACKAGE.md` — `4,340` bytes · MD5 `2a0b2546479ed064742c116b5459c28a`

## Next action

Complete (`stage: drive_upload`, `status: complete`). Deliverables are uploaded to Google Drive for manual publishing across Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman`. Archive committed and PR opened to `main`.
