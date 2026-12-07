# Sejarah Nyeleneh — Board Direction & Review State

- **Board slug:** `sejarah-nyeleneh`
- **Working name:** Sejarah Nyeleneh (*Kronik Antah Barata*)
- **Status:** `approved` (**Visual Package v3**, **Editorial Framework v2**, **`CONTRACT.json` (`editorial v2 / visual v3`)**, and **Canonical Thumbnail Spec Opsi #1 v3** accepted and promoted 2026-12-07; previous approved revisions archived intact under [revisions/v1/](revisions/v1/) and [revisions/v2/](revisions/v2/) to preserve historical productions `perang-babi-1859` and `panen-cat-hijau-antah-barata`).
- **Current phase:** Approved (`editorial v2 / visual v3`) & ready for episode production (`/shortform-production --board sejarah-nyeleneh`).
- **Last updated:** 2026-12-07

## Accepted direction (`editorial v2 / visual v3`, approved 2026-12-07)

Visual revamp of `sejarah-nyeleneh` from v2's Three.js WebGL 3D block diorama into a **single-screen, tactile 6-layer 2.5D Cutout Multiplane Parallax** cinema language with a **fluid 2-bone 3/4 articulated character rig (M1 Snappy Cartoon physics)** while preserving Editorial Framework v2 (*Kronik Antah Barata*) intact:

- **Accepted Editorial Framework v2:** [EDITORIAL.md](EDITORIAL.md) + [CONTRACT.json](CONTRACT.json) — 100% fictional Nusantara satirical governance universe **Antah Barata**, 5 recurring pillars (*Birokrasi & Stempel*, *Proyek Mercusuar & Anggaran*, *Drama Istana & Pencitraan*, *Pajak & Ekonomi Rakyat*, *Hukum Tebang Pilih*), 4-check systemic satire boundary (non-defamatory, zero real living officials/parties/agencies), 5 spoken Indonesian voice anchors, 55–75 s runtime (`140–225` words), 7-beat comedic spine, and `0%`-text clean cinema frame (`captions.region: null`).
- **Accepted Visual Package v3:** [frame.md](frame.md), [style-board.png](style-board.png), [motion-preview.mp4](motion-preview.mp4) — **2.5D Cutout Multiplane Parallax (1 unified full-screen scene per shot, zero split-screen cutaways)**:
  - **6 explicit Z-depth planes with optical DoF:** L1 Sky → L2 Far volcanoes/clouds/birds (`blur 2.0–3.2 px`) + aerial haze → L3 Living midground hills, fluttering *umbul-umbul*, market stalls & reacting citizen crowds (`blur 1.1–1.8 px`) → L4 Sharp lineless painted-texture Nusantara architecture (*Candi Bentar*, *Pendopo*, Bureaucracy Tower), stone plazas & god-rays → L5 Razor-sharp hero characters & active props → L6 Creamy out-of-focus foreground tropical fronds, balustrades & hurtling papers (`blur 4.2–5.0 px`), unified with subtle archival paper grain & warm vignette.
  - **Fluid 2-bone 3/4 articulated character rig (`puppet-kit-v3.js`, M1 Snappy Cartoon):** True shoulder–elbow–hand & hip–knee–boot 2-bone limbs, continuous `headTurn: -1..+1` spherical 3/4 facial shift, 4 poseable hand silhouettes (`fist`, `point`, `open`, `splay`), natural blinks & directional pupil darts, 8 expressive states, elastic squash-and-stretch (`0.80–1.22`), smear arcs, billowing multi-curve capes, and delayed spinning headgear across all 5 roles (`raja`, `patih`, `hakim`, `rakyat`, `guard`).
  - **Mandatory camera-angle variety:** Rotates between Low-Angle looming shots (~78% horizon), Elevated High-Angle plaza/queue shots (~26% horizon), Extreme Close-Up 3/4 facial acting, and Symmetrical Apricot Sunset Crane Pull-Back (`#3B3468` indigo cast shadows), linked by lateral parallax pans, whip-pans with speed streaks, and beat-locked Dutch-tilt impacts (`0%`-text comic starbursts & radial speed lines).
- **Operational configurations (undecided stubs):**
  - Narration voice: [AUDIO.json](AUDIO.json) (`voice_id: null`, inheriting workspace default `fish_audio` `s3-pro-free` via `FISH_AUDIO_VOICE_ID`).
  - Publishing destinations: [ACCOUNTS.json](ACCOUNTS.json) (`accounts: []`).

## Active v3 package deliverables

- **Editorial framework & contract:** [EDITORIAL.md](EDITORIAL.md), [CONTRACT.json](CONTRACT.json) (`revision: "editorial v2 / visual v3"`, validated via `episode_qa.py --contract boards/sejarah-nyeleneh` — exit code `0`, `10` board-specific `judged` rules + `6` standing gate rules, all anchors verified).
- **Canonical visual spec:** [frame.md](frame.md)
- **Reusable v3 kits & fonts:** [assets/puppet-kit-v3.js](assets/puppet-kit-v3.js), [assets/stage-25d-v3.js](assets/stage-25d-v3.js), `assets/fonts/` (`Bricolage Grotesque`, `Plus Jakarta Sans`, SIL OFL 1.1).
- **Static style board v3:** [style-board.html](style-board.html) → [style-board.png](style-board.png) (4 independent live-rendered 9:16 *Antah Barata* studies across 4 distinct camera angles & Pillars 1/2/3/5, canonical v3 palette tokens, 5-character 2-bone 3/4 rig strip, 6-layer Z & DoF camera spec).
- **Playable motion preview v3:** [motion-preview/](motion-preview/) → [motion-preview.mp4](motion-preview.mp4) (`25.0 s`, `1080 × 1920`, `30.0 fps`, `27.9 MB`, reusing verified Fish Audio `s3-pro-free` Indonesian narration + comedic pizzicato BGM + 14 frame-synced SFX in `motion-preview/audio/pilot-mix.wav`).
- **Canonical thumbnail / cover v3 (Opsi #1 — *Shock Freeze-Frame Impact*):** [thumbnails/thumbnail-drafts.html](thumbnails/thumbnail-drafts.html) → [thumbnails/thumb-01-gapura-emas.png](thumbnails/thumb-01-gapura-emas.png) (`1080 × 1920`, 100% safe inside `3:4` IG profile center-crop).

## Visual craft review & technical verification (v3)

### Inspection & fixes applied
1. **Bonk impact starburst clearance (`frame_9.7.png`):** Initial pilot render placed the yellow starburst (`y = 0.68`) overlapping Raja's panicked face; shifted starburst center cleanly to `{ x: 0.54, y: 0.80, scale: 0.96 }` onto the colliding golden finial so Raja's wide-eyed expression, sweat drop, and flying crown stay 100% unobstructed.
2. **Patih stamp-podium z-order & flying paper arc (`frame_14.7.png` & Study 2):** Moved wooden podium render pass cleanly in front of Patih's lower body and fanned out-of-focus foreground decree papers toward left/right lens borders so Patih's laughing 3/4 face stays crystal clear throughout the Dutch-tilt slam.
3. **Radial speed-line inner aperture (`stage-25d-v3.js`):** Widened radial speed-line inner radius (`135 → 172` logical px) across the pilot and thumbnail cover so center-frame faces remain completely uncrossed by dark border strokes.

### Verification metrics (`motion-preview.mp4` v3)

| Check / Metric | Board Pilot v3 (`motion-preview.mp4`) | Status |
| --- | --- | --- |
| `hyperframes check --json` (Colab) | `ok: true` — `0` lint, `0` runtime, `0` layout (`9` samples, `23/23` overlap), `0` contrast, `0` craft (`200/200`), `0` audio | **Pass** |
| Seek-identity proof | `t9_7_identical: true` (`9.7→18.0→0.2→9.7`) and `t14_7_identical: true` (`14.7→0.2→24.0→14.7`), `0` page errors | **Pass** |
| Motion fingerprint (`episode_qa.py --fingerprint`) | `duration: 25.0 s`, `1080×1920 @ 30.0 fps`, `first_motion: 0.20 s`, `longest_static: 0.00 s`, `held_share: 0.0%` | **Pass** |
| Integrated loudness / true peak | `-13.72 LUFS` / `-0.98 dBTP` | **Pass** (`-15.5..-13.0 LUFS`, `<= -0.5 dBTP`) |
| Visual export & keyframe inspection | Inspected `style-board.png`, `thumb-01-gapura-emas.png`, and decoded frames (`1.2 s`, `9.7 s`, `14.7 s`, `21.8 s`) after craft fixes | **Pass** |
| Cleanup (preview servers & Colab) | Ephemeral HTTP servers closed in `finally`; Colab session torn down via `--teardown` (`0` live sessions / `0` active assignments) | **Clean** |

## Archived previous revisions

- **v1 (`revisions/v1/`):** Original `video-to-board` literal-history board (preserved for `perang-babi-1859`).
- **v2 (`revisions/v2/`):** Approved *Kronik Antah Barata* Three.js 2.5D-in-3D toon diorama visual package + thumbnails (preserved for `panen-cat-hijau-antah-barata`).

## Next action

- **Visual v3 + Editorial v2 (`Kronik Antah Barata`) is `approved` and active** for new episodes via `/shortform-production --board sejarah-nyeleneh`.
- Optional operational updates (non-breaking): assign a dedicated narrator voice in [AUDIO.json](AUDIO.json) or destination handles in [ACCOUNTS.json](ACCOUNTS.json) whenever ready.
