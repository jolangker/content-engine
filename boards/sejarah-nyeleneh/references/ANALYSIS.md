# Reference Provenance & Evidence — Sejarah Nyeleneh

Board-local summary of the reference video evidence behind `boards/sejarah-nyeleneh` (full per-clip `rea-video` output, storyboard, audio waveform, and clone metrics stay in gitignored `references/catbox-3e6vsu/_analysis/`).

## Source provenance & coverage

| Field | Value |
| --- | --- |
| Reference URL | `https://files.catbox.moe/3e6vsu.mp4` |
| Local gitignored source | `references/catbox-3e6vsu/3e6vsu.mp4` (`720 × 1280`, `9:16`, `30.0 fps`, `70.12 s`, SHA-256 `0c09d39c99c5c4354d72aff17e9cd403bfba681add39b2665468b1f11e4ad762`) |
| Full local analysis | `references/catbox-3e6vsu/_analysis/ANALYSIS.md` & `references/catbox-3e6vsu/_analysis/3e6vsu.mp4/VIDEO.md` (`37/37` shots visually reviewed & merged via `apply-review`) |
| Coverage | `100%` visual (`00:00–01:10`) + `100%` native audio playback reviewed directly by main agent |
| Tooling / access limits | Stem separation (`--no-stems`) was skipped after ONNX separation exceeded the remote command timeout, so vocal-to-BGM ducking dB is unmeasured (heard qualitatively). Zero burned-in text exists in any frame (confirmed visually and by empty RapidOCR scans), so `font_match.py` is N/A. Exact authoring software (inferred Blender EEVEE + Grease Pencil / 3D toon shader), BGM track title, and TTS voice ID remain uncertain. |

## Reference quantitative fingerprint

| Metric | Reference (`3e6vsu.mp4`) | Source |
| --- | --- | --- |
| Duration | `70.12 s` (`70.00 s` video) | `episode_qa.py --fingerprint` |
| Shots / avg shot length | `37` shots / `1.89 s` avg (`36` segments in `clone_measure.py`, `1.95 s` avg; range `0.57–4.53 s`) | `rea-video` / `clone_measure.py` |
| First picture motion | `0.20 s` | `episode_qa.py --fingerprint` |
| Longest static / held share | `0.00 s` / `0.0%` | `episode_qa.py --fingerprint` |
| Mean active area | `0.3429` (`34.3%`) | `clone_measure.py` |
| Integrated loudness / peak | `-14.22 LUFS` / `-0.87 dBTP` | `episode_qa.py --fingerprint` |
| Music tempo & cut-onset fit | `123.05 BPM` (`121.6 BPM`, F major); `45.7%` cuts near percussive onset | `clone_measure.py` / `rea-video` |
| Spoken words & pace | `200` written tokens (`~214` expanded spoken words); `~2.85–3.17 wps` | Native audio transcript |
| Hook sentence & first turn | Sentence 1 ends `~4.6 s`; deadpan hook turn ("…dan kalah") at `~3.9–4.6 s` | Native audio + frames |
| On-screen text / overlays | `0` captions, `0` titles, `0` stickers (`sticker_01`/`02` confirmed false positives) | Visual review + RapidOCR |

## Adopted grammar vs deliberate adaptations

- **Adopted intact (Essence):**
  - Clean cinema-style `9:16` frame (`0%` burned-in captions/titles/HUD chrome) with top `~30–35%` open sky for effortless platform-UI clearance.
  - Deep plum-black ink contour (`#130016`, never flat `#000000`), warm ivory-cream round head (`#F1DCC5` / `#E1C7B5`), pill torso, stick limbs with dot hands, and minimal deadpan facial grammar (`deadpan` → `shocked` `O` / `smug`).
  - Two signature lighting moods: bright daylight with cool violet cast shadows (`#3E2A42`) and warm apricot sunset (`#E09E7A → #FDBD81`) with raking indigo cast shadows (`#424A83`) for dramatic turning points.
  - Continuous camera/subject life (`first_motion <= 0.5 s`, near-zero static holds), hard cuts for action/enumeration, short cross-dissolves (`0.3–0.6 s`) reserved for temporal/tonal pivots, and overhead angles for crowd/scale explanation.
  - Brisk colloquial Indonesian storytelling (`~2.8–3.2 wps`), playful mid-tempo comedic orchestral/acoustic BGM (`~115–130 BPM`), and synchronized cartoon/diegetic SFX on physical gags.
- **Deliberate adaptation (User-approved Tier B — 2.5D-in-3D):**
  - Instead of full offline Blender 3D rendering per shot, build the reusable world as **Three.js 3D Cel-Shaded Toon Stage** (`MeshToonMaterial` + inverted-hull `#130016` outlines + real `DirectionalLight` tinted shadows + deterministic Z-buffer subtle DoF shader) populated by **articulated 2D procedural stick-figure puppets** (`CanvasTexture` with `alphaTest: 0.5` on grounded 3D planes) and `InstancedMesh` crowds. Optional Blender 5.2 `.glb` hero vehicles/props remain supported when an episode needs complex rotating machinery.
  - Subject matter expands beyond the single reference episode (*Great Emu War*) to reusable comedic historical explainers (global + Nusantara).

## Visual comparison

Side-by-side proportion and palette check generated against a representative reference frame via `compare_frames.py`:

- [compare-look.png](compare-look.png) — Verified side-by-side comparison (`00s5.png` vs `motion-preview.mp4 @ 1.8s`): **`75.6%` neighborhood palette overlap** (`#b86324` vs `#b86323`, `#87b9e9` vs `#87b7e8`), aligned top-sky clearance, and matched deadpan stick-figure scale.
