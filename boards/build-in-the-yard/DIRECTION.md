# Build in the Yard

Revision 1 (`editorial v1 / visual v1`). **Status: `approved`** — complete visual, motion-preview, voice, contract, and editorial package approved by the user on 2026-11-29 (`"approve"`).

## Direction and origin

Created on 2026-11-29 as the **US / North America English sibling board** spun off from [budidaya-di-halaman](../budidaya-di-halaman/DIRECTION.md) (Revision 10: Editorial v9 / Visual v5), following a full design-tree review with the user.

- **Audience & market:** US / North America general viewers interested in practical suburban backyard homesteading (`en`, USD, imperial units `ft`, `in`, `gal`, `lbs`).
- **Hybrid topic model:** Inherits the proven rapid problem–improvement story architecture, 4-plane 2.5D cutaway engine, and tactile organic SFX grammar from `budidaya-di-halaman`, while authoring US-native homesteading builds and culturally/technically adapted versions of top-performing universal ID topics (never raw 1:1 dubs).
- **Four balanced pillars:** (1) *Backyard livestock & coops*, (2) *Garden beds & container growing*, (3) *Backyard ponds & aquaponics*, (4) *Soil, feed & utility loops*.
- **Value payoff:** Keeps the world-anchored hanging paper price tag, shifted by default to **US grocery / retail replacement value** in USD (or verified local farmers-market value where natural), sourced to dated US benchmarks (USDA/BLS/retail) without profit claims.
- **Visual distinction:** Deliberately differentiated from `budidaya-di-halaman` (cream sky / terracotta soil / tropical banana trees) via the **Crisp Morning Suburban** palette (cool morning sky `#CFE4EE`/`#6C9DB8`, lawn `#6CA64D`, rich garden loam `#6B4733`, calm dark caption loam `#3E291E`, warm western red cedar `#B87A4B`, clapboard siding `#E8ECE6`, charcoal shingles `#48545F`, and marigold-amber `#FFB830` accent) plus **US suburban Plane 2 landmarks** (vertical cedar privacy fence, American clapboard house with chimney & lit dusk windows, swaying maple & conifer trees, and 4-season weather including late frost).
- **Pacing & delivery:** Authored at 1× (`83–103 s`), delivered at **1.15×** (`72–90 s` delivered — under Facebook Reels' 90 s limit while clearing TikTok's 60 s Creator Rewards threshold and keeping Native US English articulation crisp). One shared content package across all destination platforms; thumbnail is delivered separately as `exports/thumbnail.png` for manual cover upload (no in-video thumbnail end card).

## Package

- [Editorial framework v1](EDITORIAL.md) and [visual specification v1](frame.md).
- [Production contract](CONTRACT.json) (`editorial v1 / visual v1`, SHA-256 `885f73f7fe8839969643ec4e8a6913a811108e4ecf27920aa23c4046bf4b75b2`, validated via `episode_qa.py --contract`).
- [Editable style board](style-board.html), [board PNG](style-board.png), [living-world section](visual-v1-living-world.png), [value study](value-study.png), [thumbnail study](thumbnail-study.png), and [phone view](style-board-phone.png), rendered by [capture.py](capture.py) using [world-v5.js](assets/world-v5.js), [studies.js](assets/studies.js), [studies-r6.js](assets/studies-r6.js), and [studies-v5.js](assets/studies-v5.js).
- [Typography](assets/fonts/DM-Sans.ttf) (`DM Sans`, [OFL license](assets/fonts/DM-Sans-OFL.txt)).
- [Organic SFX library](assets/sfx/manifest.json) and [credits](assets/sfx/CREDITS.md) — 16 loudness-normalized CC0/Pixabay effects inherited from `budidaya-di-halaman` Visual v5 (hybrid policy: CC0/Pixabay first, ElevenLabs Sound Effects reserved for authorized gaps; `bgm: none`).
- [Playable motion preview](motion-preview.mp4) (`21.7 s` delivered at 1.15× / 30 fps, 1080 × 1920, SHA-256 `eb2f283f1df1fae7…`) and its [editable HyperFrames project](motion-preview/index.html) (`build_draw.py` syncs helpers/SFX; `retime_and_qa.py` handles 1.15× retiming, two-pass loudnorm, frame extraction, and fingerprinting).
- [Voice configuration](AUDIO.json) (approved 2026-11-29): ElevenLabs premade **Chris – Charming, Down-to-Earth** (`iP95p4xoKVk53GoZ742B`, American, casual, conversational, male, `eleven_v4`, `lang: "en"`). Alternative premade American voices available on the active Starter account if a younger/higher-energy read is ever wanted: **Liam – Energetic, Social Media Creator** (`TX3LPaxmHKxFdv7VOQHJ`) and **Will – Relaxed Optimist** (`bIHbv24MWmeRgasZH58o`).
- [Destination accounts](ACCOUNTS.json): initialized empty (`[]`) pending user registration of `@buildintheyard` across target platforms (YouTube Shorts, Instagram Reels, TikTok, Facebook Reels). Public check on 2026-11-29 confirmed `youtube.com/@buildintheyard` returned HTTP 404 and zero conflicting active public profiles across IG/TikTok/FB.

## Verification and visual craft review (v1 draft)

- **Static style board (2026-11-29, 1440 px board, 1080 × 1920 studies, 390 px phone view):**
  - `DM Sans` loaded cleanly (`font: true`), `0` horizontal overflow at 1440 px and 390 px, `0` clipped text elements.
  - Visual inspection caught three polish items that were fixed and re-captured: (1) symmetric potato eyes read slightly face-like → replaced with subtle asymmetric speckles; (2) bottom of the USD price tag clipped the top of the harvest crate potatoes → adjusted crate placement/scale and tag padding so both the hole above `$3.50/lb` and the entire crate mound below sit clear; (3) `0.80× Yard` depth badge overlapped potato foliage in `depth-layers` → shifted up/right onto the cedar fence/house midground.
- **Playable motion preview (2026-11-29, 24.875 s @ 30 fps 1× master → 21.7 s @ 30 fps 1.15× delivery):**
  - Demonstrates the 4-slot English build hook on bare lawn (cedar boards snapping together, dark loam filling, seed potatoes dropping, reactive midday heat + cracked dry topsoil on `"But"`), hard cut to weighing 18 lbs on the cedar hanging scale with world-anchored USD grocery value tag (`18 lbs × $3.50/lb ≈ $63`), hard cut to golden-dusk wide pull-out (lit house windows, swaying maple, fireflies, consecutive **`build in the yard?`** highlighted in marigold-amber `#FFB830`, `@buildintheyard` handle fade-in), and hard cut to the 0.50 s delivered thumbnail end card.
  - **HyperFrames check:** `ok: true`, `0` errors, `0` warnings.
  - **Measurements (`episode_qa.py --fingerprint`, caption region `[88, 1380, 904, 190]` masked):** `first_motion_seconds: 0.2`, `longest_static_seconds: 0.0`, `held_share: 0.0`, `integrated_lufs: -14.37`, `true_peak_dbtp: -1.17`.
  - **Decoded frame inspection ([delivered-sheet.png](motion-preview/verification/delivered-sheet.png)):** First render revealed the bottom edge of the foreground raised bed touching the caption line during the `1.13×` value-scene punch-in (Frames 7–8). Adjusted foreground bed height (`112`) and camera punch-in `y` (`474`), re-rendered, and confirmed clean separation across all 10 frames.
  - **Native listening (`listening: agent`):** Listened directly to both the 1× Chris narration take (`narration.mp3`) and the 1.15× delivered mixed audio (`delivered-mix.mp3`). Delivery is warm, clear, unhurried at 1.15×, with zero spoken delivery tags, crisp frame-locked foley, and zero vocal masking.
  - **Preview server lifecycle:** No live preview server was started; all renders used headless Playwright and `hyperframes render`.
  - **Remaining limits:** Sample potato yield (`18 lbs`), price (`$3.50/lb`), and `Nov 2026` note are illustrative placeholders; actual episodes verify figures against dated US retail/USDA sources in `SOURCES.md`. In the compact 21.7 s preview, the final `≈ $63` chip holds `1.74 s` at 1× before the continuous uncut closing line; full episodes keep the full `3.0 s` 1× post-total hold specified in `frame.md`.

## Approval and next action

- **Approved (2026-11-29):** The user approved Editorial v1, Visual v1 (`style-board.png`, `style-board-phone.png`, `value-study.png`, `thumbnail-study.png`, `visual-v1-living-world.png`), the 1.15× playable motion preview (`motion-preview.mp4`), the production contract (`CONTRACT.json`), and the board narration voice (`Chris`, `iP95p4xoKVk53GoZ742B`). Board status is `approved` in `TRACKER.json` and ready for production selection.
- **Next action:** Ready to launch the first `build-in-the-yard` production whenever requested. Once `@buildintheyard` accounts (YouTube Shorts, Instagram Reels, TikTok, Facebook Reels) are registered, populate [ACCOUNTS.json](ACCOUNTS.json) with `{platform, handle}` entries via the operational account-setup flow.
