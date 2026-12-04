# Kaset Pendaki — Board Direction & Review State

- **Board slug:** `kaset-pendaki`
- **Working name:** Kaset Pendaki
- **Status:** `approved` (`editorial v3 / visual v3` accepted by user on 2026-12-03, ready for episode production selection)
- **Last updated:** 2026-12-03
- **Current revision:** `editorial v3 / visual v3`
- **Requested endpoint:** Full v3 revamp migrating `kaset-pendaki` to the new `shortform-board/templates/low-poly` Three.js PS1/N64 retro 3D template (`360 × 640` internal render, `3×` nearest-neighbor upscale, vertex-snap wobble, 15-bit Bayer dithering, `16–64px` pixel textures) adapted to `kaset-pendaki`'s NightShot phosphor-green + warm basecamp amber palette, diegetic Hi8 HUD, forensic `II PAUSED` brackets, compact `PAMALI` micro-slip, and Option A standalone thumbnail.

## Confirmed Direction (User Selections)

- **Subject & scope:** Fictional Indonesian mountain-hiking horror storytelling rooted in authentic local beliefs (*kepercayaan sekitar* / *pamali*).
- **Chosen visual & format blend (v3 upgrade, 2026-12-03):** `low-poly` **Three.js PS1/N64 retro 3D** (`360 × 640` internal WebGL render, `antialias: false`, `pixelRatio: 1`, `3×` nearest-neighbor upscale to `1080 × 1920`, vertex snapping to `(180, 320)`, 4×4 Bayer 15-bit dithering, `16–64px` `NearestFilter` procedural pixel textures, flat shading, tight exponential/linear fog) adapted to **NightShot phosphor-green 2000s Hi8/MiniDV palette** (`#050906` → `#445E48` → `#DCF0DA`) paired with **inhabited warm basecamp amber contrast** (`#E2AA59`) for *juru kunci* / resident warning beats, plus **forensic `II PAUSED` / `ZOOM 2X` playback & compact `PAMALI` field-note slip**.
- **Study 4 micro-slip refinement (user feedback 2026-12-03):** Tightened the forensic `PAMALI` slip to a compact, non-blocking semi-translucent micro-slip (`486 × 148 px`, `rgba(16, 22, 17, 0.84)`, tucked cleanly in the lower-right safe margin above `y = 1320px`) with 2 ultra-short lines (`<= 8` words) so it never blocks the hiker or silhouette.
- **Episode thumbnail standard (Option A):** Fresh standalone `1080 × 1920` **Forensic NightShot Tape Frame** (`video/thumbnail.html` → `exports/thumbnail.png` via `export-thumbnail.py` with WebGL SwiftShader flags, never raw video frame grabs), featuring an IR flash close-up PS1 3D hiker + subtle anomaly locked in `#D93B30` forensic brackets, `II PAUSED` / `ZOOM 2X`, 2-line `Oswald 700` headline + tilted amber `PAMALI` archival stamp inside the `1:1` central safe zone (`y = 420..1500`), zero subtitles.
- **Voice & loudness:** Keep `AUDIO.json` `voice_id: null` (inheriting root `.env` default `CwhRBWXzGAHq8TQ4Fs17` on `eleven_v4`) and `-15.5` to `-12.5 LUFS` dynamic horror loudness window.
- **Existing production note:** `productions/pasar-di-sabana-kosong` (currently `stage: script`, `status: awaiting_review`) remains untouched on its recorded snapshot until the user opts to sync it.

## Package Inventory (`editorial v3 / visual v3`)

- Visual spec v3: [frame.md](frame.md) (`status: approved`, `medium: 3d-threejs`)
- Editorial framework v3: [EDITORIAL.md](EDITORIAL.md) (`status: approved`)
- Production contract v3: [CONTRACT.json](CONTRACT.json) (`sha256: 696b47497fa9755b6707d487a32bddf84fc5f2d5d93fc7311b97599b72895458`, validated with `episode_qa.py --contract boards/kaset-pendaki`; `craft.dom_lint: true`, `craft.rubric_min_score: 7.0`, `craft.require_wow_fix: true`)
- Narration voice config: [AUDIO.json](AUDIO.json) (`voice_id: null` — inherits root `.env` default `CwhRBWXzGAHq8TQ4Fs17`)
- Destination accounts: [ACCOUNTS.json](ACCOUNTS.json) (`schema_version: 2`, `[]` — undecided)
- Reusable v3 3D kits & attribution:
  - Vendored Three.js r170: [assets/vendor/three.module.js](assets/vendor/three.module.js), [assets/vendor/three.core.js](assets/vendor/three.core.js), [assets/vendor/three-LICENSE.txt](assets/vendor/three-LICENSE.txt)
  - Upstream `low-poly` template MIT attribution: [assets/LICENSE-UPSTREAM.txt](assets/LICENSE-UPSTREAM.txt)
  - Shared PS1 3D board & scene kits: [assets/ps1-kit.js](assets/ps1-kit.js), [assets/ps1-scenes.js](assets/ps1-scenes.js), [assets/type.css](assets/type.css), [assets/fonts/PlusJakartaSans-Variable.ttf](assets/fonts/PlusJakartaSans-Variable.ttf)
  - Exporters: [export-board.py](export-board.py), [export-thumbnail.py](export-thumbnail.py)
- Five independent `1080 × 1920` 3D PS1 studies ([studies/studies.html](studies/studies.html)): [studies/hook.png](studies/hook.png), [studies/basecamp.png](studies/basecamp.png), [studies/trail-pov.png](studies/trail-pov.png), [studies/pause-pamali.png](studies/pause-pamali.png), [studies/thumbnail.png](studies/thumbnail.png)
- Static style board: [style-board.html](style-board.html) → [style-board.png](style-board.png)
- Playable motion preview: [motion-preview/index.html](motion-preview/index.html) + [motion-preview/audio/mix.py](motion-preview/audio/mix.py) + [motion-preview/sound_design.json](motion-preview/sound_design.json) → [motion-preview.mp4](motion-preview.mp4)

## Visual Craft Review & Verification Notes (`editorial v3 / visual v3`, 2026-12-03)

### 1. Independent `1080 × 1920` 3D PS1 Studies, Option A Thumbnail & Style Board (`style-board.png`)
- **Visual inspection findings & fixes applied:**
  1. `studies/hook.png`: Repositioned hiker (`x = -0.24`), `POS 3 / 2.640 MDPL` bitmap sign (`x = 0.08, z = -1.55`), and camera distance (`z = 2.42 -> 2.22`) so hiker, signpost, and the looming 6th silhouette all read cleanly in the NightShot fog.
  2. `studies/pause-pamali.png`: Made tent back wall backlit translucent (`depthWrite: false`) for clear silhouette legibility; following user review, shrank and condensed the `PAMALI` card to a compact semi-translucent micro-slip (`486 × 148 px`, 2 short lines, lower-right safe margin) so it never blocks the hiker or silhouette.
  3. `studies/thumbnail.png`: Separated the tilted amber `PAMALI · 04` stamp cleanly from the 2-line condensed `Oswald 700` headline (`ORANG KEENAM / DI POS 3`) with zero subtitles.
- **Re-inspection result:** Passed at full `1680px` board scale (`style-board.png`) and full `1080 × 1920` phone scale across all 5 studies.

### 2. Playable 3D PS1 Motion Preview (`motion-preview.mp4`)
- **Format & output:** `19.0s`, `1080 × 1920`, `30.0 fps`, `14.4 MB`, AAC stereo.
- **Behaviors demonstrated:** Frame-0 active NightShot 3D PS1 hook (`first_motion: 0.2s`), vertex snapping `(180, 320)` + 4×4 Bayer 15-bit dithering, **3 transition families** (`T01` Hi8 tracking-tear cut into inhabited warm amber Basecamp with Mbah Juru Kunci, swaying hanging bulb & rising coffee steam; `T06` foreground pine-bough wipe-by into NightShot tent interior; `T08` tape-stop glitch jolt into `II PAUSED` freeze-lock optical zoom with 3D-projected red forensic brackets `ANOMALI · 06` and self-drawing amber leader into the compact `PAMALI · POS 3` micro-slip), plus `window.TEXTS(t)` exposed for `dom_lint.py` `readcheck`.
- **Automated checks:**
  - `npx hyperframes check boards/kaset-pendaki/motion-preview --json`: **Passed** (`ok: true`, `0` errors, `0` warnings across lint, runtime, layout, contrast, craft `152/152`, audio; deterministic `@font-face` injected for `Oswald` & `IBM Plex Mono`).
  - `episode_qa.py --fingerprint boards/kaset-pendaki/motion-preview.mp4 --caption-region 64,1460,952,230`: `first_motion_seconds: 0.2 s`, `longest_static_seconds: 0.6 s`, `held_share: 0.0`, `caption_region_masked: true`, `integrated_lufs: -14.51 LUFS`, `true_peak_dbtp: -1.53 dBTP`.
  - Seek determinism across forward, out-of-order, backward, and repeated seeks (`1.50s`, `7.02s`, `9.20s`, `14.50s`, `16.20s`): **Passed** (identical SHA-256 pixel hashes across passes).
  - `episode_qa.py --contract boards/kaset-pendaki`: **Valid** (`sha256: 696b47497fa9755b6707d487a32bddf84fc5f2d5d93fc7311b97599b72895458`).
  - Workspace regression suites (`shortform-production`, `video-to-board`, `.agents/scripts` with `DOPPLER_TOKEN` unset): **151/151 passed**.
- **Preview server lifecycle:** `export-board.py` shut down its ephemeral local HTTP server in `finally`; HyperFrames ran headless with no persistent preview server left running.

## Approval & Revision History

- **2026-12-03 — `editorial v3 / visual v3` approved:** User approved the revamped `kaset-pendaki` Low-Poly PS1 3D package (after compacting the study 4 `PAMALI` micro-slip). Promoted `drafts/v3/` to root `boards/kaset-pendaki/`, updated `frame.md`, `EDITORIAL.md`, `DIRECTION.md`, and `style-board.html` / `style-board.png` badge to `APPROVED · V3`, and removed `drafts/`.
- **2026-12-01 — `editorial v2 / visual v2` approved:** Prior 2D Noir Chiaroscuro Ink-Wash + NightShot Hi8 revision (superseded by v3).
- **Next action:** Ready for episode productions on `kaset-pendaki` v3 via `/shortform-production` (and optional sync of `productions/pasar-di-sabana-kosong` when requested).
