# Kaset Pendaki — Board Direction & Review State

- **Board slug:** `kaset-pendaki`
- **Working name:** Kaset Pendaki
- **Status:** `approved` (`editorial v2 / visual v2` accepted by user on 2026-12-01, ready for episode production selection)
- **Last updated:** 2026-12-01
- **Current revision:** `editorial v2 / visual v2`
- **Requested endpoint:** Full v2 refinement aligning `kaset-pendaki` with updated `shortform-board` & `shortform-production` skill standards (`MarkKit` + `MotionKit` reusable board kit, Option A fresh thumbnail standard + exporter, `CONTRACT.json` craft gate, Google Drive deliverable workflow, re-exported `studies/*.png` + `style-board.png` + `motion-preview.mp4`).

## Confirmed Direction (User Selections)

- **Subject & scope:** Fictional Indonesian mountain-hiking horror storytelling rooted in authentic local beliefs (*kepercayaan sekitar* / *pamali*).
- **Chosen visual & format blend:** **G1 NightShot phosphor-green 2000s Hi8/MiniDV palette** (`#050906` → `#445E48` → `#DCF0DA`) paired with **G3 forensic `II PAUSED` / `ZOOM 2X` playback & tactile `PAMALI LERENG` field-note slip**, plus **inhabited warm basecamp amber contrast** (`#E2AA59`) for *juru kunci* / resident warning beats.
- **Physical hand (v2 upgrade):** **Noir Chiaroscuro Ink-Wash + 2000s NightShot Hi8** built via vendored `MarkKit` (`drawTaperedStroke`, `buildAnchoredHatchLines`) and `MotionKit` (caption-safe `createCamera2D` with `focusBottomY`, 3-plane parallax, `solveIK2Bone`, `laggedFollowThrough`, `impulseTrain`, `createSpline`, `lerpOklch`, `drawContactShadow`, `drawDappledLight`, `drawSpecularSweep`).
- **Episode thumbnail standard (user-confirmed 2026-11-30 — Option A):** Fresh standalone `1080 × 1920` **Forensic NightShot Tape Frame** (`video/thumbnail.html` → `exports/thumbnail.png` via `export-thumbnail.py`, never raw video frame grabs), featuring an IR flash close-up hiker + subtle anomaly locked in `#D93B30` forensic brackets, `II PAUSED` / `ZOOM 2X`, 2-line `Oswald 700` headline + tilted amber `PAMALI` archival stamp inside the `1:1` central safe zone (`y = 420..1500`), zero subtitles.
- **Voice & loudness (user-confirmed 2026-11-30):** Keep `AUDIO.json` `voice_id: null` (inheriting root `.env` default `CwhRBWXzGAHq8TQ4Fs17` on `eleven_v4`) and `-15.5` to `-12.5 LUFS` dynamic horror loudness window.
- **Existing production note:** `productions/pasar-di-sabana-kosong` (currently `stage: script`, `status: awaiting_review`) remains untouched on its recorded v1 snapshot until the user approves `kaset-pendaki` v2 and opts to sync it.

## Package Inventory

- Visual spec v2: [frame.md](frame.md)
- Editorial framework v2: [EDITORIAL.md](EDITORIAL.md)
- Production contract v2: [CONTRACT.json](CONTRACT.json) (`sha256: 632800648704b086d895bf9298f506106e198670a2f25fcfca1f838b8d3869c8`, validated with `episode_qa.py --contract boards/kaset-pendaki`; `craft.dom_lint: true`, `craft.rubric_min_score: 7.0`, `craft.require_wow_fix: true`)
- Narration voice config: [AUDIO.json](AUDIO.json) (`voice_id: null` — inherits root `.env` default `CwhRBWXzGAHq8TQ4Fs17`)
- Destination accounts: [ACCOUNTS.json](ACCOUNTS.json) (`schema_version: 2`, `[]` — undecided)
- Reusable v2 kits:
  - Vendored procedural kits: [assets/procedural-kit/mark-making.js](assets/procedural-kit/mark-making.js), [assets/procedural-kit/motion-kit.js](assets/procedural-kit/motion-kit.js)
  - Shared board & scene kits: [assets/kit.js](assets/kit.js), [assets/scenes.js](assets/scenes.js), [assets/thumbnail-kit.js](assets/thumbnail-kit.js), [assets/type.css](assets/type.css)
  - Exporters: [export-board.py](export-board.py), [export-thumbnail.py](export-thumbnail.py)
- Five independent `1080 × 1920` studies ([studies/studies.html](studies/studies.html)): [studies/hook.png](studies/hook.png), [studies/basecamp.png](studies/basecamp.png), [studies/trail-pov.png](studies/trail-pov.png), [studies/pause-pamali.png](studies/pause-pamali.png), [studies/thumbnail.png](studies/thumbnail.png)
- Static style board: [style-board.html](style-board.html) → [style-board.png](style-board.png)
- Playable motion preview: [motion-preview/index.html](motion-preview/index.html) + [motion-preview/audio/mix.py](motion-preview/audio/mix.py) + [motion-preview/sound_design.json](motion-preview/sound_design.json) → [motion-preview.mp4](motion-preview.mp4)

## Visual Craft Review & Verification Notes (`editorial v2 / visual v2`, 2026-12-01)

### 1. Independent `1080 × 1920` Studies, Option A Thumbnail & Style Board (`style-board.png`)
- **Initial v2 render inspection findings & fixes applied:**
  1. `studies/basecamp.png`: Second caption line overflowed horizontal bounds (`1080px`) and `drawDappledLight` left a faint vertical clipping rectangle edge around Mbah and the window. Added automatic safe-width font scaling inside `drawCaptions` (`<= 952px`), tightened basecamp sample phrasing, and clipped tungsten dust rays into an organic downward lamp cone.
  2. `studies/hook.png`, `studies/trail-pov.png`, & `studies/thumbnail.png`: 2-bone IK arm sleeves drawn as thin tapered ribbons looked too skeletal. Rebuilt them as round-capped filled graphic-novel jacket sleeves with outer ink contour, inner shade, highlight edge, cuff, and gripping hand.
  3. `studies/pause-pamali.png`: `1.22×` zoom slightly cropped the seated hiker's face on the left edge. Adjusted seated hiker position + `Camera2D` target (`x = 588`, `zoom = 1.18`) and dynamically anchored `drawForensicBrackets` via `cam.worldToScreen(756, 668, ...)` so both the full startled hiker profile and the centered exterior shadow frame cleanly above the tactile `PAMALI LERENG` slip.
  4. `studies/thumbnail.png`: Blended upper readability scrim seamlessly from `y = 0..790` to eliminate a faint horizontal step at `y = 340`.
- **Re-inspection result:** Passed at full `1680px` board scale (`style-board.png`) and full `1080 × 1920` phone scale across all 5 studies (`hook`, `basecamp`, `trail-pov`, `pause-pamali`, `thumbnail`).

### 2. Playable Motion Preview (`motion-preview.mp4`)
- **Format & output:** `19.0s`, `1080 × 1920`, `30.0 fps`, `9.2 MB`, AAC stereo.
- **Behaviors demonstrated:** Frame-0 active NightShot hook (`first_motion: 0.2s`), `MarkKit` cross-hatching & tapered ink contours, `MotionKit.createCamera2D` caption-safe framing (`focusBottomY`), IK hand strap grip, IR silhouette reveal, **3 transition families** (`T01` Hi8 tracking-tear cut into inhabited warm amber Basecamp with `laggedFollowThrough` swaying bulb + steaming mug, `T06` foreground pine/mist wipe-by into NightShot tent interior, `T08` `impulseTrain` tape-stop jolt + `II PAUSED` freeze-lock zoom + dynamic `worldToScreen` red forensic brackets + self-drawing tapered curved spline leader + notched `PAMALI LERENG · POS 3` slip), plus `window.TEXTS(t)` exposed for `dom_lint.py` `readcheck`.
- **Audio & listening:** Reused verified v1 `eleven_v4` narration take (`CwhRBWXzGAHq8TQ4Fs17`, `17.6s`, 42 words, `listening: agent` confirmed zero read-aloud tags & clear Indonesian pronunciation), reproducibly mixed via `motion-preview/audio/mix.py` (`-14.11 LUFS` pre-mux / `-14.45 LUFS` muxed MP4, `-1.07 dBTP`) with bundled `media-use` SFX (`click.mp3`, `glitch-1.mp3`, `glitch-3.mp3`, `whoosh-short.mp3`, `impact-bass-1.mp3`) and deterministic nocturnal wind/tape-hum bed with pre-pause dip.
- **Decoded-frame inspection finding & fix applied:**
  1. First v2 MP4 pass showed `"ORANG KEENAM DI POS 3"` rendering in fallback sans-serif because `.hf-font-display` / `.hf-font-mono` lived only in external `assets/type.css` instead of inline `<style>` in `motion-preview/index.html`.
  2. Added inline `.hf-font-display` (`Oswald 700`) and `.hf-font-mono` (`IBM Plex Mono 600`) declarations in `motion-preview/index.html`, confirmed HyperFrames injected both `@font-face` rules, re-rendered `motion-preview.mp4`, and verified decoded frames (`t = 0.5s`, `t = 16.8s`) render exact `Oswald` and `IBM Plex Mono`.
- **Final automated checks:**
  - `npx hyperframes check boards/kaset-pendaki/motion-preview --json`: **Passed** (`ok: true`, `0` errors, `0` warnings across lint, runtime, layout, contrast, craft `152/152`, audio).
  - `episode_qa.py --fingerprint boards/kaset-pendaki/motion-preview.mp4 --caption-region 64,1460,952,230`:
    - `first_motion_seconds`: `0.2 s` (contract `<= 0.6 s`)
    - `longest_static_seconds`: `0.8 s` (contract `<= 2.5 s`)
    - `held_share`: `0.0`
    - `caption_region_masked`: `true`
    - `integrated_lufs`: `-14.45 LUFS` (contract `-15.5..-12.5`)
    - `true_peak_dbtp`: `-1.07 dBTP` (contract `<= -0.5`)
  - `episode_qa.py --contract boards/kaset-pendaki`: **Valid** (`sha256: 632800648704b086d895bf9298f506106e198670a2f25fcfca1f838b8d3869c8`).
  - Workspace QA unit suite (`shortform-production/scripts/test_*.py`): **121/121 passed**.
- **Preview server lifecycle:** `export-board.py` shut down its ephemeral local HTTP server in `finally`; HyperFrames ran headless with no persistent preview server started or left running.
- **Open optional items (non-blocking for draft review):** Destination handles in `ACCOUNTS.json` (`[]`) and optional dedicated storyteller voice override in `AUDIO.json` (`null`).

## Approval & Next Action

- **2026-12-01 — Package accepted (`approved`, `editorial v2 / visual v2`):** User approved the complete `kaset-pendaki` v2 package (`style-board.png`, 5 `studies/*.png` including Option A `thumbnail.png`, playable `motion-preview.mp4`, `frame.md`, `EDITORIAL.md`, and `CONTRACT.json` with craft gate enabled). Promoted `TRACKER.json`, `frame.md`, `EDITORIAL.md`, `DIRECTION.md`, and `style-board.html` / `style-board.png` badge to `approved`.
- **Next action:** Ready for episode productions on `kaset-pendaki` v2 via `/shortform-production` (and optional upgrade of `productions/pasar-di-sabana-kosong` snapshot from v1 to v2 when requested, plus optional destination handles in `ACCOUNTS.json`).
