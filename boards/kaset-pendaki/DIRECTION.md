# Kaset Pendaki — Board Direction & Review State

- **Board slug:** `kaset-pendaki`
- **Working name:** Kaset Pendaki
- **Status:** `awaiting_review` (visual v1 + editorial v1 draft package complete, awaiting user review and acceptance)
- **Last updated:** 2026-11-28
- **Current revision:** `editorial v1 / visual v1`
- **Requested endpoint:** Complete draft board package (`style-board.png`, playable `motion-preview.mp4`, `frame.md`, `EDITORIAL.md`, `CONTRACT.json`, `AUDIO.json`, `ACCOUNTS.json`) ready for visual & editorial review.

## Confirmed Direction (User Selections)

- **Subject & scope:** Fictional Indonesian mountain-hiking horror storytelling rooted in authentic local beliefs (*kepercayaan sekitar* / *pamali*).
- **Chosen visual & format blend:** **G1 NightShot phosphor-green 2000s Hi8/MiniDV palette** (`#050906` → `#445E48` → `#DCF0DA`) paired with **G3 forensic `II PAUSED` / `ZOOM 2X` playback & `PAMALI LERENG` field-note card mechanic**, plus **warm basecamp amber contrast** (`#E2AA59`) for *juru kunci* / resident warning beats.
- **Character-led staging:** Illustrated 2D semi-realistic chiaroscuro characters (Indonesian hikers with carrier packs, windbreakers, beanies, headlamps + local basecamp elders) across varied shot scales—subtle uncanny presences only, no gore or cheap jumpscares.
- **Narrative stance:** Strictly original fiction respecting real Nusantara mountain folklore and etiquette; illustrative sample copy across the style board and motion preview uses a fictional Pos 3 count-mismatch scenario (*"Jangan hitung ulang rombongan lewat tengah malam"*).

## Package Links

- Visual spec: [frame.md](frame.md)
- Editorial framework: [EDITORIAL.md](EDITORIAL.md)
- Production contract: [CONTRACT.json](CONTRACT.json)
- Narration voice config: [AUDIO.json](AUDIO.json) (`voice_id: null` — inherits root `.env` default `CwhRBWXzGAHq8TQ4Fs17` until a dedicated board voice is chosen)
- Publishing accounts: [ACCOUNTS.json](ACCOUNTS.json) (`[]` — undecided)
- Static style board: [style-board.html](style-board.html) → [style-board.png](style-board.png)
- Playable motion preview: [motion-preview/index.html](motion-preview/index.html) + [motion-preview/assets/pilot.js](motion-preview/assets/pilot.js) → [motion-preview.mp4](motion-preview.mp4)

## Visual Craft Review & Verification Notes (visual v1 / editorial v1)

### 1. Static Style Board (`style-board.html` → `style-board.png`)
- **Initial render inspection findings & fixes applied:**
  1. Removed literal markdown backticks appearing inside HTML prose notes (`#E2AA59`, `PAMALI LERENG`, `eleven_v4`, `II PAUSED`, `power4.out`).
  2. Anchored the red boundary cloth (*kain merah*) in Studi C physically onto a silhouetted gnarled tree trunk and branch so it no longer appeared floating.
  3. Added collar, zipper, chest buckle, nose-ridge contour, and dark bottom timecode scrim to Studi A and refined the seated hiker silhouette in Studi D.
  4. Widened the `PAMALI LERENG · POS 3` field-note card in Studi D (`width: 200`, generous padding) so Indonesian body lines never crowd the amber border.
- **Re-inspection result:** Passed at full board scale (`1920px`) and phone viewing scale; all four studies exercise distinct lighting/shot roles (Direct-Flash Hook, Warm Amber Basecamp, Over-the-Shoulder Trail POV, and Forensic `II PAUSED` + Pamali Card) while sharing one cohesive visual system.

### 2. Playable Motion Preview (`motion-preview.mp4`)
- **Format & output:** `19.0s`, `1080×1920`, `30.0 fps`, `5.3 MB`, AAC stereo.
- **Behaviors demonstrated:** Frame-0 active NightShot hook (`first_motion: 0.2s`), cold breath vapor & anxious eye glance, IR reveal of 6th silhouette, 3-frame Hi8 tracking-tear cut into warm amber Basecamp shot (Mbah penjaga pos under swaying tungsten bulb), cut into live NightShot tent interior, mechanical tape click + `II PAUSED` freeze + `1.22× power4.out` optical zoom + red forensic brackets + dashed leader + `PAMALI LERENG · POS 3` card reveal and readable hold, with captions synced to `audio_meta.json` inside `[64, 1460, 952, 230]`.
- **Audio & listening review (`listening: agent`):**
  - Synthesized single `eleven_v4` Indonesian narration take (`CwhRBWXzGAHq8TQ4Fs17`, `17.6s`, 42 words, `elevenlabs_api`) mixed with bundled media-use SFX (`click.mp3`, `glitch-1.mp3`, `glitch-3.mp3`, `impact-bass-1.mp3`) and deterministic nocturnal mountain wind/tape-hum drone bed (`motion-preview/sound_design.json`).
  - Native audio inspection confirmed clear Indonesian pronunciation, hushed atmospheric delivery, zero read-aloud delivery tags, and balanced SFX/bed timing without masking any spoken word.
- **Decoded-frame inspection findings & fixes applied:**
  1. First MP4 pass showed `"ORANG KEENAM DI POS 3"` clipping on the right edge because `Oswald` was only referenced in Canvas JS and not declared in CSS, causing fallback to a wider sans-serif face.
  2. Added explicit CSS declarations for `Oswald` and `IBM Plex Mono` in `motion-preview/index.html` (enabling HyperFrames' deterministic font injection) and constrained Canvas display width to `W - 128` at `78px`.
  3. Removed wrapper nesting warning and marked `<canvas id="c">` with `data-layout-allow-overflow` for full-bleed artwork.
- **Final automated checks (post-fix):**
  - `npx hyperframes check boards/kaset-pendaki/motion-preview --json`: **Passed** (`ok: true`, `0` errors, `0` warnings across lint, runtime, layout, motion, contrast, craft 152/152, audio).
  - `episode_qa.py --fingerprint boards/kaset-pendaki/motion-preview.mp4 --caption-region 64,1460,952,230`:
    - `first_motion_seconds`: `0.2s` (contract `<= 0.6s`)
    - `longest_static_seconds`: `0.8s` (contract `<= 2.5s`)
    - `held_share`: `0.0`
    - `caption_region_masked`: `true`
    - `integrated_lufs`: `-14.33 LUFS` (contract `-15.5..-12.5`)
    - `true_peak_dbtp`: `-1.09 dBTP` (contract `<= -0.5`)
  - `episode_qa.py --contract boards/kaset-pendaki`: **Valid** (`sha256: 5995c0ab37b100327d329d754a4a25695b2d085a6207977b16576e1fec150995`).
- **Preview server:** None started; delivered directly as playable MP4.
- **Open optional items (non-blocking for draft review):** Dedicated board voice ID in `AUDIO.json` (currently inherits root default) and publishing accounts in `ACCOUNTS.json`.

## Next Action

Present `style-board.png`, playable `motion-preview.mp4`, and `EDITORIAL.md` / `CONTRACT.json` to the user for visual and editorial review. Once approved (or revised per feedback), update `TRACKER.json` and `DIRECTION.md` status to `approved`.
