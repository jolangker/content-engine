# Bikin Kumbung Mini Jamur Tiram di Halaman

## Brief

- **Slug:** `kumbung-jamur-tiram-di-halaman`
- **Topic selection:** `topic_selection: user`. On `2026-11-28`, after reviewing a 10-topic Indonesia-relevant shortlist (plus regional familiarity comparison) under `--board=budidaya-di-halaman --automation=after-topic "carikan topik yang seksi dan relevan di indonesia"`, the user replied `"boleh #1"`, selecting recommended Candidate #1: building a backyard mini oyster mushroom house (*kumbung mini jamur tiram*, *Pleurotus ostreatus*, 100 ready-to-fruit baglogs on a 3-tier bamboo rack) from a bare yard corner through 7 single-cause problem–improvement rounds to a stable kumbung and weighed early harvest.
- **Board:** `budidaya-di-halaman`, revision 10 (`editorial v9 / visual v5`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v9](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v5](../../boards/budidaya-di-halaman/frame.md), [organic SFX kit](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v9 / visual v5`, SHA-256 `6681a52a9464efab8b2c846a0b08b731e06fde1e9a947e9772b333d54eac9626`), validated via `episode_qa.py --contract`.
- **Overlap check:** Inspected `TRACKER.json` and `productions/` (all 14 existing `budidaya-di-halaman` episodes plus 2 unlisted non-board folders). Existing episodes cover aquaponics (`akuaponik-lele-dan-kangkung`, `aquaponik-pasang-surut`), Nile tilapia waste settling (`jejak-kotoran-kolam-nila`), BSF maggot ramp (`maggot-jalan-ke-wadah`), lettuce wick planter (`pot-sumbu-selada`), container potatoes (`kentang-dalam-pot`), redclaw crayfish (`kolam-lobster-air-tawar`), catfish tarp pond (`kolam-lele-di-halaman`), dry-litter laying duck coop (`kandang-bebek-petelur-kering`), swamp eel drum (`kolam-belut-dalam-drum`), betta mini-farm (`ternak-ikan-cupang`), circular giant gourami pond (`kolam-gurame-di-halaman`), elevated kampung chicken stilt coop (`kandang-panggung-ayam-kampung`), and minapadi paddy+tilapia (`minapadi-nila-di-halaman`). Zero overlap with oyster mushroom *kumbung* construction, baglog humidity/misting, CO₂ ventilation morphology, *Lycoriella* yellow sticky traps, *Trichoderma* isolation, or whole-cluster root harvesting.
- **Candidate comparison:** Recommended #1 over 9 distinct Indonesian alternatives (Koi 3-chamber pond, Dutch bucket melon mini-greenhouse, snakehead consumption pond, UV-roofed imported grape trellis, 3-tier roll-out quail tower, stingless *Trigona/kelulut* beehive, gravity-drip planter-bag bird's eye chili, cricket stacked boxes, mud-free tiered *Tubifex* trays) for regional familiarity across Indonesia, local bamboo/paranet materials, fresh non-pond/non-coop cutaway silhouette after 7 consecutive aquaculture/poultry episodes, and 7 clear physical engineering rounds. *(No board performance analysis `insights/*/ANALYSIS.md` exists yet.)*
- **Audience & POV:** Indonesian-speaking general viewers curious about backyard cultivation, addressed in warm conversational Indonesian as `"kamu"` (the sole builder/keeper at one consistent yard corner). Gross market-reference estimate only; no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), 4-plane 2.5D illustrated living backyard cutaway, authored at **90–112.5 s at 1x** (24 fps master restamped to 30 fps at **1.25x** = **72–90 s delivered**, pitch kept), closing with an exact-match thumbnail end card (`0.625 s` 1x / `0.5 s` delivered).
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, `28,709` chars remaining verified `2026-11-28`), using the board default voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh` from `boards/budidaya-di-halaman/AUDIO.json`, verified accessible `HTTP 200 OK` on the active Starter key).
  - BGM: `none` for the entire episode.
  - SFX: `use` — board Visual v5 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic condition beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user acceptance ("boleh #1") of Candidate #1 (Kumbung Mini Jamur Tiram di Halaman) on 2026-11-28
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: content_package
delivery: package
```

## Publishing targets

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (package-only endpoint; no external Trypost upload/delivery authorized in this run):

```yaml
publishing_targets:
  source: board
  board_accounts_file: boards/budidaya-di-halaman/ACCOUNTS.json
  board_accounts_sha256: 098943ff65eaf188fd7ea3a1b4e769e0729f78269e896a789af8e13c624e1d94
  accounts:
    - provider: trypost
      workspace_id: 01a1a6aa-c99c-70fb-b7ba-0cdeeb629c37
      workspace_name: Admin's Workspace
      social_account_id: 01a2022d-bc57-71d8-9217-6e0319cb6c03
      service: instagram
      handle: bikindihalaman.id
    - provider: trypost
      workspace_id: 01a1a6aa-c99c-70fb-b7ba-0cdeeb629c37
      workspace_name: Admin's Workspace
      social_account_id: 01a202dc-0e4a-72ae-bec8-589ab7f90045
      service: youtube
      handle: bikindihalaman_id
    - provider: trypost
      workspace_id: 01a1a6aa-c99c-70fb-b7ba-0cdeeb629c37
      workspace_name: Admin's Workspace
      social_account_id: 01a2036c-5179-70c6-b908-25118446326d
      service: facebook
      handle: Bangun Di Halaman
```

## Research and hook selection (agent-selected under active automation)

Research verified all 8 claims (`C1–C8`) against BBPP Lembang Kementan, Distankan & Prokomsetda Kab. Buleleng, Pustaka BPPSDMP Kementan (15 Jun 2026 & 17 Jul 2024), peer-reviewed *Journal of Fungi* (`PMC9321156`, 2022), Kemendikdasmen Bahan Ajar, INSTIPER Yogyakarta (Mar 2025), UWKS Surabaya (Sep–Nov 2025), and dated November 2026 Indonesian fresh market surveys (`Rp23.000–Rp30.000/kg`, conservative lower end `Rp23.000/kg`) in [SOURCES.md](SOURCES.md).

Hook options v1 follow Editorial v9's four-slot pattern (`Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}.`), avoid repeating recent episodes' opening verbs and connectors (`minapadi-nila-di-halaman`: `hamparkan`/`kemudian`; `kandang-panggung-ayam-kampung`: `dirikan`/`begitu`; `kolam-gurame-di-halaman`: `lingkarkan`/`lalu`), and stay well inside `10.0 s` (Sentence 1) and `12.0 s` (`"Tapi"`). *(No board performance analysis exists yet.)*

1. **Option 1 (Selected — agent choice under active automation) — Microclimate desiccation surprise (shrivelled pinheads on open rack):**
   - *Mechanism:* Immediate environmental clash — viewers assume stacking ready-made white baglogs on a backyard bamboo rack is all it takes, so watching delicate baby pinheads shrivel dry in open yard wind triggers instant curiosity about how a kumbung creates a microclimate.
   - *First verb / connector:* `susun` / `habis itu`
   - *Spoken line (26 words; S1 = 18 words ≈ `7.0–7.5 s ≤ 10.0 s`; `"Tapi"` at word 19 ≈ `7.4–7.9 s ≤ 12.0 s`):*
     > “Kalo kamu susun rak bambu di halaman, habis itu kamu isi seratus baglog, kamu sudah punya kumbung jamur. Tapi tiga hari kemudian, bakal jamurnya mengkerut kering.”
   - *Frame 0 & `<1.0 s` motion:* Bare warm-clay yard corner with stacked bamboo poles and white baglogs ready; at `0.25 s`, hands assemble the 3-tier bamboo rack, load white baglogs horizontally, and open their rings, then three days later hot wind sweeps through and baby pinheads shrivel brown.
   - *On-screen line:* 46 px DM Sans 800 centered active-word captions (max 2 lines); thumbnail/cover promise **Bikin kumbung / jamur tiram** (yellow on **jamur tiram**).
   - *Promise:* Explains why exposed racks fail and develops the exact same bamboo rack from bare poles into a fully climate-managed backyard kumbung through 7 physical upgrades to a weighed `10 kg` early harvest.
2. **Option 2 — CO₂ suffocation / spindly-stem surprise (sealed plastic wrap):**
   - *Mechanism:* Morphological puzzle — wrapping the rack tightly in plastic keeps moisture in but causes bizarre long spindly stems with tiny caps.
   - *First verb / connector:* `bungkus` / `setelah itu`
   - *Spoken line (26 words; S1 = 18 words):* “Kalo kamu bungkus rak bambu pakai plastik rapat, setelah itu kamu isi seratus baglog, kamu sudah punya kumbung jamur. Tapi jamurnya tumbuh kurus bertangkai panjang tanpa tudung.”
   - *Frame 0 & on-screen line:* Bare corner wrapped in plastic sheeting, then cutaway to long spindly stems; skips the intuitive roof/paranet and misting build steps up front.
3. **Option 3 — Rain-soak & green mold surprise (weather contamination trigger):**
   - *Mechanism:* Acute weather damage — rain soaks open baglog mouths and triggers *Trichoderma* green mold.
   - *First verb / connector:* `tancapkan` / `terus`
   - *Spoken line (25 words; S1 = 18 words):* “Kalo kamu tancapkan tiang rak di halaman, terus kamu susun seratus baglog jamur, kamu sudah punya kumbung jamur. Tapi sekali kena hujan, baglognya malah berjamur hijau.”
   - *Frame 0 & on-screen line:* Bare corner with rainstorm hitting exposed baglogs; less foundational than building the shade/humidity microclimate from Round 1 onward.

- `hook_selection: auto` (delegated under active `--automation=after-topic`). Selected **Option 1** because it starts from the cleanest bare bamboo rack, establishes the 100-baglog scale right in Sentence 1, uses fresh verb/connector (`susun` / `habis itu`), and unfolds all 7 engineering upgrades chronologically (shade roof + paranet → damp sand floor & misting → extended rain eaves → meshed cross-vents → yellow sticky traps → *Trichoderma* isolation & spacing → clean root harvesting).

## Script check (v1 — agent-verified under active automation)

[SCRIPT.md](SCRIPT.md) v1 is built around Hook Option 1 across 11 scenes (18 meaningful events).

- **Spoken word count & budget:** **239 spoken words** (237 ElevenLabs word tokens across the 11 scenes). Measured single-take Pribs duration came out `96.914 s` raw → `104.083 s` 1x authored (`83.267 s` delivered at `1.25x`, squarely inside `90–112.5 s` 1x / `72–90 s` delivered).
- **First sentence & `"Tapi"` turn (measured):** Sentence 1 ends at **`6.263 s`** (`<= 10.0 s`); `"Tapi"` begins at **`6.498 s`** (`<= 12.0 s`). Total `"tapi"` occurrences: **1** (hook only).
- **Cold-read & POV check:** Passed standalone cold read in warm single `"kamu"` POV after 4 pre-lock repairs (`s04` narrowed to single cause/fix, `"teritisan"` → `"tepi atap miring"`, varied `s04` result line, explicit `"cabut seluruh rumpun sampai pangkalnya"` in `s08`).

## Storyboard (passed)

- Initialized HyperFrames inside [`video/`](video/) (`--skip-skills`), authored [`video/BRIEF.md`](video/BRIEF.md), [`video/frame.md`](video/frame.md), and [`video/STORYBOARD.md`](video/STORYBOARD.md).
- `storyboard_lint.py --strict`: **passed** (`0` errors, `0` warnings, `frame_count: 11`, `max_push_streak: 1`, `text_dominated_share: 0.0`).
- Captured 11 stills, 25 poses, [`video/boards/storyboard.html`](video/boards/storyboard.html), and [`video/boards/storyboard.png`](video/boards/storyboard.png) (`1440 × 8771`).
- Quality gate `episode_qa.py --stage storyboard`: **passed** (`disclose: []`, [`video/verification/quality-gate-storyboard.json`](video/verification/quality-gate-storyboard.json)).

## Audio & sound design (verified & natively listened)

- **Narration:** Exactly one ElevenLabs `eleven_v4` continuous take synthesized via `narration.py` using board default voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `source: board_config`, `1,716` chars, `96.914 s` raw, `237` word tokens, cached at `video/.media/audio/voice/narration-df1fb35caf288d4ada46.mp3`).
- **Acoustic scene boundaries:** Placed via `video/place_audio.py` + `audio_boundaries.py` onto exact integer boundary frames (`104.083333 s` 1x = `2,498` frames @ `24 fps` → `83.267 s` @ `1.25x`), normalized once after splicing (`-15 LUFS / -2 dBTP`). Verified `10/10` quiet boundaries (`<= -45 dBFS`) on composition, draft proof, and delivery master.
- **Sound design:** `bgm: none`; `44` non-overlapping, frame-locked organic Visual v5 SFX cues from `boards/budidaya-di-halaman/assets/sfx/manifest.json` (`video/sound_design.json`). Verified via `sound_design.py --export` on both draft proof and 1x delivery master: **`44/44` cues matched** (max `|offset|` `0.02 ms`, min similarity `0.553`), **`median_vocal_band_snr_db: 36.08 dB`**, `longest_severe_masking_s: 0.025 s` (`video/verification/sound-design-export-v2.json`).
- **Listening (`listening: agent`):** Natively listened via `view_file` to the raw Pribs take, Pass 1 & Pass 2 1x proof mixes (`verification/proof-audio.mp3`), and final `1.25x` delivered audio (`verification/delivered-audio.mp3`).

## Verification & independent jury review (passed)

- **Preflight checks:** `hyperframes check --json` passed (`0` errors, `22/22` contrast checks passed); `dom_lint.py` passed (`0` G5 anti-slop fails, `0` readcheck fails, `composition_sha256: 4d7a74fb72e2e8203cc48a8ce088cc4579d667fa46ae755fa0e8ba10e00ddae6`, [`video/verification/dom-lint.json`](video/verification/dom-lint.json)).
- **Independent jury review (`independent_review: subagent`):** Fresh-context `research` subagent reviewed 3 full passes against `CONTRACT.json`, `SCRIPT.md`, `STORYBOARD.md`, 26 decoded frames (`verification/review-sheet-1..3.jpg`), and verification receipts. Pass 1 (`REVISE`) drove major Pass 2 craft upgrades (lowered ~67% horizon, true `1.8x–2.05x` close cutaways, centered active-word captions from Frame 0, consistent 2-bay `6→4` baglog spacing, 4 organic mushroom silhouettes, foreground hands in `s07`/`s08`, storm clouds + ground-clipped rain, centered interim `10 kg` tag, 34 px `@handle`, lightened `sfx-s03-mist`); Pass 2 (`REVISE`, 16/18) caught `s06` yellow trap z-order and camera Y clamp; Pass 3 returned **`APPROVE FOR DELIVERY RENDER`** (`18/18` judged rules pass, 6/7 rubric dimensions `8/10` + `technical 9/10`, `0` open P0s, [`video/REVIEW.md`](video/REVIEW.md)).
- **Quality gate `episode_qa.py --stage verification --dom-lint`:** **passed** (`disclose: []`, [`video/verification/quality-gate-verification.json`](video/verification/quality-gate-verification.json)).

## Delivery export (passed)

- Rendered `24 fps` 1x delivery master (`video/verification/master-24fps.mp4`, verified 10/10 quiet cuts and 44/44 SFX cues), then retimed atomically via `video/export_delivery.py` to `30 fps` at `1.25x` (`atempo=1.25` pitch-kept + two-pass `loudnorm`).
- **Delivered video:** [`exports/kumbung-jamur-tiram-di-halaman.mp4`](exports/kumbung-jamur-tiram-di-halaman.mp4) (`1080 × 1920`, `30.0 fps`, `2,498` frames, **`83.267 s`**, `35,732,230` bytes / `34.08 MB`, `-14.04 LUFS`, `-3.00 dBTP`, SHA-256 `e329a74eaf24446f8000210fa502e3c93c9c00ab0f912ec54e3363d265368b4a`).
- **Thumbnail:** [`exports/thumbnail.png`](exports/thumbnail.png) (`1080 × 1920`, `683,180` bytes, SHA-256 `bdf8ec712b7cc41403c6a767bcef3900c882e76c3fe2268f1b6ac7d622671b74`, pixel-identical to delivered `0.500 s` end card at `cover_offset_ms: 83017`).
- **Sidecar captions:** [`exports/kumbung-jamur-tiram-di-halaman.srt`](exports/kumbung-jamur-tiram-di-halaman.srt) (`46` cues, 1.25× scaled, SHA-256 `efcb4e0e62261fbfecd5225dbda53c5af082fa9da38fcbe7346cd6689590a6a4`).
- **Quality gate `episode_qa.py --stage export`:** **passed** (`disclose: []`, [`video/verification/quality-gate-export.json`](video/verification/quality-gate-export.json)).

## Content package & Google Drive archive (complete)

- **Content package:** [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) — shared copy for all 3 inherited accounts (`@bikindihalaman.id`, `@bikindihalaman_id`, `Bangun Di Halaman`), recommended title `"Bikin Kumbung Mini Jamur Tiram di Halaman"` (41 chars) + 2 alternatives, 918-char caption with schematic & gross-estimate disclosure, 5 hashtags (`#bikindihalaman` included), comma-separated keywords, and verified delivery metadata (`delivery: package`; no external Trypost upload/scheduling authorized in this run).
- **Google Drive archive:** `status: "ok"` (`synced_at: 2026-11-28T16:36:45Z`)
  - **Folder URL:** https://drive.google.com/drive/folders/1ambJ_slItylG0f3wzI9T4rpf0O3QX4tW
  - **Folder ID:** `1ambJ_slItylG0f3wzI9T4rpf0O3QX4tW`
  - **Remote path:** `budidaya-di-halaman/kumbung-jamur-tiram-di-halaman`
  - **Synced files (4 uploaded, 0 skipped):**
    - `kumbung-jamur-tiram-di-halaman.mp4` (`uploaded`, `35,732,230` B, MD5 `969a1ca934949a152f796daa18c5be4d`)
    - `kumbung-jamur-tiram-di-halaman.srt` (`uploaded`, `3,184` B, MD5 `74da4b654cfd9276d0597da820a2a204`)
    - `thumbnail.png` (`uploaded`, `683,180` B, MD5 `d7a1802aeda1034c52c848348259e62d`)
    - `CONTENT_PACKAGE.md` (`uploaded`, `6,681` B, MD5 `692b65dfddbb1ba3c659fe189774e5c3`)

## User approval & Next action

- **User approval:** Approved by user (`"approve dan buatkan pr"`, `2026-11-28`), accepting the verified `1.25x / 30 fps` export (`83.267 s`), exact-match thumbnail, sidecar SRT, shared `CONTENT_PACKAGE.md`, and Google Drive archive (`budidaya-di-halaman/kumbung-jamur-tiram-di-halaman`).
- **Next action:** Merge PR `feat/kumbung-jamur-tiram-di-halaman` into `main`; ready for optional Trypost draft/scheduling delivery whenever requested.
