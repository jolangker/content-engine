# Sejarah Nyeleneh — Board Direction & Review State

- **Board slug:** `sejarah-nyeleneh`
- **Working name:** Sejarah Nyeleneh
- **Status:** `approved` (**Visual Package v1** accepted 2026-12-06; **Editorial Framework v1 & `CONTRACT.json`** accepted 2026-12-06).
- **Current phase:** Approved & ready for episode production (`/shortform-production`).
- **Last updated:** 2026-12-06

## Brief, provenance & accepted direction

Derived via `/video-to-board` from `https://files.catbox.moe/3e6vsu.mp4` (`70.12 s`, `9:16`, 30 fps comedic historical explainer on the 1932 Great Emu War). Full local `rea-video` output and measurements remain in gitignored `references/catbox-3e6vsu/_analysis/`; board-local provenance, coverage limits, and quantitative evidence live in [references/ANALYSIS.md](references/ANALYSIS.md) and [references/compare-look.png](references/compare-look.png).

- **Accepted Visual Package v1 (approved 2026-12-06):** **Tier B — 2.5D-in-3D (*Three.js Toon Stage + 2D Articulated Cutout Puppets + Deterministic Subtle Z-Buffer DoF*)**, clean cinema `9:16` frame (`0%` burned-in captions/titles/HUD), daylight-to-sunset lighting grammar, and playful Indonesian voice + BGM + synced SFX direction ([frame.md](frame.md), [style-board.png](style-board.png), [motion-preview.mp4](motion-preview.mp4)).
- **Accepted Editorial Framework v1 (approved 2026-12-06):** [EDITORIAL.md](EDITORIAL.md) + [CONTRACT.json](CONTRACT.json) — 4 absurd-history pillars (global + Nusantara) in conversational deadpan Bahasa Indonesia, 55–75 s runtime (`140–225` spoken words), 7-beat comedic chronological spine, strict historical verification, and clean-frame ironic button endings.
- **Operational configurations (undecided stubs):**
  - Narration voice: [AUDIO.json](AUDIO.json) (`voice_id: null`, inheriting root default `ELEVENLABS_VOICE_ID`).
  - Publishing destinations: [ACCOUNTS.json](ACCOUNTS.json) (`accounts: []`).

## Visual package deliverables (Visual v1 — accepted 2026-12-06)

- **Canonical visual spec:** [frame.md](frame.md)
- **Reusable kits & runtime:** [assets/puppet-kit.js](assets/puppet-kit.js), [assets/toon-stage.js](assets/toon-stage.js), `assets/vendor/` (Three.js r170 ESM, MIT)
- **Static style board:** [style-board.html](style-board.html) → [style-board.png](style-board.png) (4 independent live-rendered Three.js 9:16 studies across *Perang Ember Kayu 1325* and *Perang Babi 1859*, plus off-canvas palette tokens, 5-expression puppet strip, and stage rules)
- **Playable motion preview:** [motion-preview/](motion-preview/) → [motion-preview.mp4](motion-preview.mp4) (`24.5 s`, `1080 × 1920`, `30.0 fps`, `40.2 MB`, with ElevenLabs v4 Indonesian narration + procedural 122 BPM comedic pizzicato/marimba BGM + bundled `media-use` SFX)
- **Reference comparison sheet:** [references/compare-look.png](references/compare-look.png)
- **Google Drive review upload (2026-12-06):** `Content Engine Media/sejarah-nyeleneh/_board-preview` (`https://drive.google.com/drive/folders/1PbFE-k9l7cs2zYLGnodOdY7jYmeU_10Q`) — uploaded `motion-preview.mp4`, `style-board.png`, and `compare-look.png`.

## Visual craft review, technical checks & reference fidelity

### Visual craft inspection & fixes applied before presenting
1. **Sky gamma double-encoding fix:** Initial WebGL render applied `#include <colorspace_fragment>` inside `skyMat` before the DoF post pass encoded sRGB a second time, washing out daylight blue sky (`#86B9EB`) and sunset apricot (`#FDBD81`). Removed duplicate encoding and passed linear `THREE.Color` uniforms so sky swatches match reference within 1–2 RGB units (`#87b9e9` vs `#87b7e8`).
2. **Portrait 9:16 horizontal safe margins:** Initial framing (`z = 6–8`) clipped flanking guards at the left/right edges of portrait `fov = 36°`. Pulled camera distances back (`z = 9.4–15.8`) and tightened guard X spacing so 100% of figures, helmets, spears, and props sit comfortably inside action-safe margins across all 4 scenes.
3. **Bottleneck depth separation & thief visibility:** Adjusted Scene 1 thief path to cross openly through the center gap (`t = 1.0–3.6 s`), and separated Scene 2's piled-up `InstancedMesh` army cleanly behind the two foreground panicked knights (`z <= -5.6` vs `z = -3.4`).
4. **Seamless clouds & sheet polish:** Changed cloud puffs from semi-transparent overlapping spheres to opaque matte white/cream silhouettes softened purely by Z-buffer DoF (eliminating translucent internal seams), and fixed an inline `<code>` tag in `style-board.html`.

### Verification metrics (`motion-preview.mp4` vs reference `3e6vsu.mp4`)

| Check / Metric | Reference (`3e6vsu.mp4`) | Board Pilot (`motion-preview.mp4`) | Status |
| --- | --- | --- | --- |
| `hyperframes check --json` | — | `0` lint, `0` runtime, `0` layout, `0` craft (`196` samples), `0` audio findings | **Pass** |
| Seek-identity proof (`threejs.md#6`) | — | `max_pixel_diff = 0` (`t=6.4s → 18.3s → 0.2s → 6.4s`) | **Pass** |
| Heaviest-frame WebGL budget | — | Max `120` draw calls, `16,244` tris (`110`-knight crowd = `47` calls) | **Pass** (`<= 150` calls / `<= 500k` tris) |
| First picture motion (`episode_qa.py`) | `0.20 s` | `0.20 s` | **Exact match** |
| Longest static / held share | `0.00 s` / `0.0%` | `0.00 s` / `0.0%` | **Exact match** |
| Integrated loudness / true peak | `-14.22 LUFS` / `-0.87 dBTP` | `-14.43 LUFS` / `-1.28 dBTP` | **Pass** (`-15..-13 LUFS`, `<= -0.5 dBTP`) |
| Speaking pace | `~2.85–3.17 wps` | `~2.14 wps` written (`~2.45 wps` expanded spoken, `51` words / `23.8 s`) | Deliberate pilot note: default Roger voice pauses dramatically for comedic timing; faster narrator can be configured in `AUDIO.json` |
| Side-by-side palette overlap (`compare_frames.py`) | `00s5.png` | `75.6%` neighborhood overlap (`#b86324` vs `#b86323`, `#87b9e9` vs `#87b7e8`) | **Pass** |
| Native playback & listening review | Full clip watched & heard | Full `24.5 s` MP4 watched & heard natively (`agent`); clean ID pronunciation, zero read-aloud tags, tight SFX sync (`pop` on bucket reveal & feather landing, thud on bottleneck, brass cadence resolve) | **Pass** |
| Preview servers / Colab GPU cleanup | — | Ephemeral Python HTTP servers closed inside `finally`; Colab GPU `ce-gpu` torn down via `--teardown` and verified (`0` live sessions/orphans) | **Clean** |

### Known limits recorded for review
- ElevenLabs Music API returned `quota_exceeded` on the starter plan; `motion-preview.mp4` uses a deterministic procedural 122 BPM comedic pizzicato/marimba/brass BGM (`motion-preview/audio/bgm-comedic-pizzicato.wav`) paired with bundled `media-use` SFX (`whoosh-short`, `pop`, `whoosh`, `impact-bass-1`, `sparkle`, `chime`). Production episodes can supply a royalty-free library BGM or generated track once music credits are available.
- All pilot copy (*Perang Ember Kayu 1325*) and style-board scenes (*Perang Babi 1859*) are illustrative studies; episode facts are verified during production research.

## Editorial framework & production contract (Editorial v1 — accepted 2026-12-06)

- **Editorial framework:** [EDITORIAL.md](EDITORIAL.md) — defines audience/market (conversational deadpan Bahasa Indonesia), 4 absurd-history pillars (global + Nusantara), 4-check topic selection litmus test, 55–75 s / `140–225` spoken-word pacing, cold-open hook (`<= 5.5 s`), 7-beat chronological comedy spine (rapid visual inventory, >=2 escalating physical failures, sunset pivot + sight gag, modern everyday analogy + physicalized stat, pragmatic resolution + ironic button), historical verification/qualification discipline, and clean-frame `0%`-caption / zero-hard-CTA ending policy.
- **Production contract:** [CONTRACT.json](CONTRACT.json) (`revision: "editorial v1 / visual v1"`) — validated cleanly via `python3 .agents/skills/shortform-production/scripts/episode_qa.py --contract boards/sejarah-nyeleneh` (exit code `0`, `10` board-specific `judged` rules + `6` standing gate rules, all source anchors verified against [EDITORIAL.md](EDITORIAL.md) and [frame.md](frame.md); operationally synced on 2026-12-07 with `voice` [`lang: "id"`, `address_mode: "narrative"`, `banned_phrases`, `wont_claim`, `signature_phrases`] and `packaging` [`shared: true`, `instagram` / `youtube_shorts` / `tiktok` / `facebook`, `max_cover_words: 4`] guardrails for `--stage script` and `--stage package`, preserving v1 approval).

## Next action

- Board `sejarah-nyeleneh` is **`approved`** (Visual Package v1 + Editorial Framework v1 + validated `CONTRACT.json`, recorded in Turso tracker DB). Ready for episode production via `/shortform-production --board sejarah-nyeleneh`.
- Optional operational updates (non-breaking, no creative revision required): assign a specific narrator voice in [AUDIO.json](AUDIO.json) or destination social handles in [ACCOUNTS.json](ACCOUNTS.json) whenever ready.
