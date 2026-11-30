---
name: Kaset Pendaki
version: 2
status: approved
visualMedium:
  lock: 2D chiaroscuro noir ink-wash and part-anchored cross-hatching viewed through recovered 2000s Hi8 / MiniDV NightShot camcorder playback with warm amber basecamp contrast and forensic pause-zoom field notes
  construction: deterministic Canvas 2D reusable kit (MarkKit + MotionKit) with tapered flexible-nib ink contours, part-anchored directional hatching, multi-layer inhabited forest/basecamp/tent environments, articulated 2-bone IK hiker limbs, lagged follow-through cloth/vapor/bulb physics, and tactile analog PAMALI LERENG field-note slips
  camera: full 30fps smooth evaluation via MotionKit.createCamera2D (caption-safe focusBottomY clamp >= 60px above captions), 3-plane parallax (1.0:1.08:1.16), deterministic handheld breathe, velocity-handoff trail pans, damped impulse freeze jolts, and 8 cross-composited analog transitions (T01-T08)
  exclusions: flat untextured geometric silhouettes, generic neon-bordered dark UI boxes, scale(0) card pop-ins, gore or rubber monsters, screaming jumpscares, fake FPS/BPM/slide-deck counters, full-screen banding linear gradients, 3D renders
colors:
  nightVoid: "#050906"
  phosphorDeep: "#0B140D"
  phosphorMid: "#1E3022"
  phosphorWash: "#445E48"
  phosphorLit: "#A6C2A7"
  flashPale: "#DCF0DA"
  inkLine: "#0A100B"
  alertRed: "#D93B30"
  alertSoft: "#EF7A70"
  pamaliAmber: "#E2AA59"
  basecampBg: "#12100D"
  basecampWarm: "#5A3B27"
  noteCardBg: "#101611"
  dawnMist: "#A9B8B4"
typography:
  display:
    fontFamily: Oswald
    fontWeight: 700
    fontSize: 76px
    letterSpacing: "-0.01em"
  timecode:
    fontFamily: IBM Plex Mono
    fontWeight: 600
    fontSize: 30px
  pamaliTitle:
    fontFamily: IBM Plex Mono
    fontWeight: 600
    fontSize: 28px
  pamaliBody:
    fontFamily: Plus Jakarta Sans
    fontWeight: 500
    fontSize: 32px
    lineHeight: 1.35
  caption:
    fontFamily: Plus Jakarta Sans
    fontWeight: 600
    fontSize: 48px
    lineHeight: 1.28
spacing:
  unit: 8px
  frame: 1080x1920
  safeMarginX: 64px
  hudTopY: 72px
  scrubberY: 1412px
  pamaliCardMaxWidth: 804px
components:
  caption:
    referenceCanvas: 1080x1920
    fontFamily: Plus Jakarta Sans
    fontWeight: 600
    fontSize: 48px
    region: [64, 1460, 952, 230]
    background: "rgba(5, 9, 6, 0.95)"
    baseColor: "#EEF6EE"
    amberHighlight: "#E2AA59"
    alertHighlight: "#EF7A70"
    textAlign: center
  heroFraming:
    referenceCanvas: 1080x1920
    usableStage: "x=64..1016, y=150..1380"
    occupancyTarget: "45-68% of frame height for primary character, elder, landmark, or locked anomaly"
    captionClearance: "at least 60px above y=1460 (enforced by MotionKit.createCamera2D focusBottomY)"
---

# Kaset Pendaki — visual specification v2

Reusable visual system for fictional Indonesian mountain-hiking horror told as recovered 2000s NightShot Hi8/MiniDV camcorder tapes paired with warm basecamp amber contrast and forensic `II PAUSED` / `PAMALI LERENG` field-note analysis.

## 1. Physical mark-making hand (`MarkKit` + `MotionKit`)

**Kaset Pendaki** uses a **Noir Chiaroscuro Ink-Wash + 2000s NightShot Hi8** hand anchored across four axes via vendored [mark-making.js](assets/procedural-kit/mark-making.js) (`window.MarkKit`) and [motion-kit.js](assets/procedural-kit/motion-kit.js) (`window.MotionKit`) so scenes never collapse into flat geometric vector shapes:

| Axis | Kaset Pendaki v2 Standard |
| --- | --- |
| **Edge & nib character** | Bold chiaroscuro outer contours (`#0A100B`, `5–8px` at 1080p) accented by **tapered flexible-nib ink strokes** (`MarkKit.drawTaperedStroke`: `pressure: 0.40`, `wobble: 0.9`, `taperStart: 0.18`, `taperEnd: 0.35`) on jacket folds, carrier straps, gnarled tree bark, tent creases, hanging cords, and wispy mist/breath curls. |
| **Tone, color & grounded lighting** | Hard two-tone NightShot IR flash shading (`#DCF0DA` overexposed highlight dropping abruptly into `#1E3022` shadow) reinforced by **part-anchored directional cross-hatching** (`MarkKit.buildAnchoredHatchLines` with local coordinates and stable integer `seed` per part so moving limbs/props carry their ink shading without shimmer), **grounded AO contact shadows** (`MotionKit.drawContactShadow`), and directional tungsten/IR light beams (`MotionKit.drawDappledLight`, radial flash cones—never flat full-screen banding linear gradients). Shifts between NightShot green, Basecamp amber, and cold dawn mist interpolate perceptually in **OKLCH** (`MotionKit.lerpOklch`). |
| **Order of marks (self-drawing reveals)** | Forensic leader connectors (`MotionKit.createSpline` + `MarkKit.drawTaperedStroke(..., { progress })`), red boundary-cloth ties, headlamp sweeps, and title underlines draw progressively along their paths instead of fading in via generic `opacity: 0 -> 1`. |
| **Multi-layer spatial depth** | Every environment stages 4–5 distinct depth layers with parallax (`1.0 : 1.08 : 1.16`): deep nocturnal ridge/pine silhouettes -> midground misty trunks/trail/props -> translucent mist or flysheet veil -> hero hiker/elder/anomaly -> foreground framing foliage, analog CRT scanlines (`6px` pitch, `18–24%` dark), subtle baked grain, and radial lens vignette. |

## 2. Inhabited environments, character craft & cultural specificity (`assets/kit.js`)

Flat single-color backdrops and primitive capsule characters are prohibited:

1. **NightShot Mountain Trail & Camp (`#050906` → `#DCF0DA`):** Layered pine ridges, bark-hatched trunks, uneven mossy ground/stones, drifting mist veils, and motivated radial IR flash or headlamp cones. When staging a tent interior, draw translucent ribbed flysheet walls, ridge poles, center zipper seam, groundsheet gear, and a diffused exterior shadow cast through the fabric—never a lone flat triangle.
2. **Basecamp Amber Contrast Mode (`#12100D` → `#E2AA59`):** Pre-hike warning scenes with local residents or *juru kunci* shift to warm tungsten porch/warung light so the human world contrasts starkly against the cold mountain. Populate the room with hatched timber wall planks, framed notice board/trail map, thermos, steaming coffee glass, hanging jacket, condensation window, and a gently swaying hanging bulb (`MotionKit.laggedFollowThrough`) casting soft dust-mote cones (`MotionKit.drawDappledLight`).
3. **Articulated Indonesian Character Craft:** Semi-realistic 2D illustrated figures with recognizable local gear—50–60L carrier pack with rolled mat, buckle straps, hooded windbreaker/ponco, knit beanie or neck buff, headlamp strap, trekking pole; basecamp elders wear grounded local attire (*peci*, weathered jacket, draped sarong). Use **2-bone analytic IK** (`MotionKit.solveIK2Bone`) whenever hands hold flashlights, grip straps, point, or drop coins, and **lagged follow-through** (`MotionKit.laggedFollowThrough`) for wind-blown red boundary cloths (*kain merah*), breath vapor, and hanging cords.
4. **Uncanny Restraint:** Supernatural presences remain still, human-proportioned, and partially obscured at the margin of the flash cone or through translucent mist/tent fabric—never cartoonish monsters, glowing neon ghosts, or gore.

## 3. Diegetic camcorder HUD, tactile `PAMALI LERENG` field-note card & `dom_lint.py` compatibility

- **Canvas:** `1080 × 1920`, `30 fps` (vertical 9:16). Primary character, elder, landmark, or locked anomaly fills `45–68%` of frame height for instant legibility at `360–390px` phone width.
- **Intentional Diegetic Camcorder Chrome (Board Chrome Contract):**
  - Top-left (`x = 64px, y = 72px`): Active recording indicator (`● REC · SP` in `#DCF0DA` with `#D93B30` blinking tally dot) OR playback freeze pill (`II PAUSED` with `#D93B30` border and red phosphor tint).
  - Top-right (`x = 1016px, y = 72px`): Context readout (`NIGHTSHOT`, `BASECAMP`, `2.640 MDPL`, or `ZOOM 2X · POS 3`) in `IBM Plex Mono 30px`.
  - Lower tape strip (`y = 1360–1422px`, over a grounded bottom scrim above the caption band): Date/timecode (`12 NOV 2003 · 02:18:44`) and thin analog scrubber (`#253828` track, `#D93B30` / `#E2AA59` progress fill, playhead dot).
  - **Gate G5 (`dom_lint.py`) Compatibility:** Render diegetic camcorder HUD inside the `<canvas>` layer (or mark any DOM wrapper with `data-board-chrome` so `dom_lint.py` recognizes intentional camcorder chrome rather than false-positive `C4` metadata slop). **Never** include fake `FPS`, `BPM`, or `01 / 05` slide-deck counters anywhere. Expose non-caption readable text blocks (episode display title & `PAMALI LERENG` card text) via `window.TEXTS(t)` so `dom_lint.py` `readcheck` verifies continuous reading hold times (`>= 0.50s + 0.28s × words`).
- **Forensic Pause & Tactile `PAMALI LERENG` Field-Note Slip (G3 Mechanic):**
  - When the tape freezes on an anomaly, four crisp `#D93B30` forensic corner brackets (`stroke-width: 8px`) snap from `1.24×` → `1.0×` (`0.26s expo.out`) onto the target with a damped tape-stop camera jolt (`MotionKit.impulseTrain`).
  - A **self-drawing tapered curved spline leader** (`MotionKit.createSpline` + `MarkKit.drawTaperedStroke`) grows from the bracket into a tactile **analog field-note index slip** (`#101611` at `96%` opacity with subtle paper grain, hatched left amber spine tab, notched top-right archival corner, double hairline inner rule, max width `804px`, strictly above `y = 1320px` without occluding the hero face or anomaly).
  - **No `scale(0)` pops:** The field-note slip enters via **vertical clip-reveal + subtle oversize/edge settle (`1.04× -> 1.0×`, `0.32s power4.out`)** and holds dead still while read. Header uses `IBM Plex Mono 28px` uppercase in `#E2AA59` (`PAMALI LERENG · POS 3`); body uses `Plus Jakarta Sans 32–34px` in `#EEF6EE` with key warning phrase in `#E2AA59`.

## 4. Shot grammar & motion personality (*Atmospheric / Uncanny Camcorder*)

Rotate shot scales across every episode (`max_same_shot_run <= 2`, `max_push_streak <= 2`):
1. **Basecamp Amber Medium Shot:** Local resident / *juru kunci* beneath swaying tungsten porch bulb delivering the taboo.
2. **Over-the-Shoulder Trail POV:** Camera follows behind a hiker's hatched carrier pack as the headlamp cone sweeps narrow forest pines and trail markers.
3. **Close-Up Direct-Flash Reaction:** Tight framing on a hiker turning sharply toward the lens—wide eyes, drifting cold breath vapor, subtle uncanny silhouette at the margin of IR light.
4. **Wide Ridge / Camp / Dawn Silhouette:** Small hikers or glowing tent walls in vast dark pines/savanna conveying scale, isolation, and cold morning aftermath.
5. **Forensic `II PAUSED` Optical Zoom:** `1.16×–1.26×` caption-safe logarithmic push (`MotionKit.createCamera2D`) onto the frozen anomaly with red brackets and the `PAMALI LERENG` field-note slip.

### Measured 30fps motion curves (`MotionKit`)

| Role | Curve & Duration (30 fps) | Implementation Rule |
| --- | --- | --- |
| **Arrive (decelerate)** | `expo.out` / `power4.out`, `8–12 frames` (`0.26–0.40 s`) | Arrive from oversize (`1.08×–1.24× -> 1.0×`) or clip/edge momentum; **never `scale(0)`**. |
| **Leave (accelerate)** | `power3.in` / `expo.in`, `6–8 frames` (`0.20–0.27 s`) | `40–50%` shorter than arrival; cut at peak speed or hand off via `MotionKit.velocityHandoff`. |
| **Handheld & Camera2D** | `MotionKit.createCamera2D` (`power2.inOut`, `0.8–2.2 s`) + deterministic low-frequency breathe (`±6–9px`, `±0.35°`) | Enforce `focusBottomY` `>= 60px` above `y = 1460` caption top; 3-plane parallax `1.0 : 1.08 : 1.16`; never 3 consecutive push-ins. |
| **Tape-Stop Freeze & Shock** | `MotionKit.impulseTrain` (`zeta = 0.72–0.82`, `omega = 26`) + 3-frame Hi8 tracking tear | Tactile mechanical jolt on `II PAUSED` lock or sudden head-snap; zero bounce on optical zoom (`zeta = 1.0`). |
| **Reactive Atmosphere** | `MotionKit.track(...).derive(...)` + `laggedFollowThrough` | Lock IR spill intensity, mist drift, hanging bulb swing, breath puffs, and OKLCH color shifts to deterministic seek time `t`. |

First visible motion lands within `0.6s`; no static hold exceeds `2.5s` (outside the final 3 seconds); trailing end hold `<= 3.5s`.

## 5. Analog transition vocabulary (`T01`–`T08`) & anti-bias rules

Cross-composite scene boundaries deterministically (`renderTransition` in `assets/kit.js`) across **four analog families (8 mechanics)** with zero unintended blank frames (`max_empty_frame_run <= 3`):
- **Family A — Tape Transport:** `T01` *Hi8 Tracking-Tear Cut* (3–4 frame horizontal phosphor/red tear bars + brief 40% dip), `T02` *Tape-Stop Dip & Rewind Jolt* (vertical tape-slip jitter + quick mechanical lock into prior/next timestamp).
- **Family B — Light & Optics:** `T03` *Headlamp / IR Flash-Wash Wipe* (sweeping bright phosphor light cone bridges outgoing and incoming trail shots), `T04` *NightShot Shutter / Iris Snap* (rapid circular optical aperture blink on tense turns).
- **Family C — Camera Momentum:** `T05` *Velocity-Handoff Trail Whip-Pan* (`MotionKit.velocityHandoff` directional whip-pan carrying horizontal motion blur into the next angle), `T06` *Foreground Pine / Mist Wipe-By* (dark hatched tree trunk or thick fog bank sweeps across `y = 0..1460`).
- **Family D — Forensic & Tone Shift:** `T07` *Warm-Amber ↔ NightShot OKLCH Cut* (clean perceptual tonal flip anchored by a 2-frame tape click seam), `T08` *Forensic `II PAUSED` Freeze-Lock Push* (live handheld motion halts abruptly with `impulseTrain` jolt into `1.22×` optical zoom + red brackets).

**Anti-bias transition rules:**
1. Never use the exact same transition ID (`T01`–`T08`) twice consecutively.
2. Cap any single transition ID at most **3 uses** per episode (keeping `T01` purposeful rather than default wallpaper).
3. Every episode of `>= 10` scenes must draw from at least **3 of the 4 families**.

## 6. Typography, captions & audio discipline

- **Display (`Oswald` 700, bundled in HyperFrames):** Punchy uppercase episode/tape titles (`72–84px`, `-0.01em`, `#DCF0DA` with dark shadow + progressive `#D93B30` underline). Lands cleanly and holds dead still while read.
- **Timecode / HUD (`IBM Plex Mono` 600, bundled in HyperFrames):** Minimum `28–30px` at 1080p for crisp mobile legibility.
- **Captions (`Plus Jakarta Sans` 600–700, bundled at `assets/fonts/PlusJakartaSans-Variable.ttf`):**
  - Fixed lower band `[64, 1460, 952, 230]` over grounded `#050906` (`95%`) scrim, keeping all faces, scrubber, and pamali slips above `y = 1420px`.
  - Short 1–2 line centered Indonesian spoken clauses (`48px`, `line-height: 1.28`), `#EEF6EE` base fill with key dramatic clauses highlighted in `#E2AA59` (pamali/basecamp) or `#EF7A70` (anomaly/warning). Never animate caption position while read.
  - **Optional closing handle cue (~final 2 s):** When `ACCOUNTS.json` is non-empty, softly fade in the configured destination handle (`IBM Plex Mono 600`, `22px`, `#A6C2A7`, `y = 1716`) cleanly below the final caption line.
- **Audio (`narration: "use"`, `bgm: "use"`, `sfx: "use"`):**
  - Calm, low-voiced Indonesian male storyteller (`eleven_v4`, inheriting root `.env` default `CwhRBWXzGAHq8TQ4Fs17` via `AUDIO.json` `voice_id: null` until a dedicated board voice is chosen), conversational campfire pacing (`~2.0–2.4 words/sec`) with `0.3–0.6s` dread pauses before the `II PAUSED` turn.
  - Integrated loudness `-15.5` to `-12.5 LUFS`, true peak `<= -0.5 dBTP`.
  - Mix every SFX cue (tape transport click, Hi8 tracking glitch, low bass emphasis, mountain wind/crickets/footsteps) and ultra-restrained dark nocturnal bed (`-18` to `-28 dB` below voice, dipping right before the pause click) via `sound_design.json`; verify quiet scene cuts with `audio_boundaries.py` and `librosa` vocal-band SNR (`>= 3.0 dB`, severe `<-3 dB` masking `< 0.30 s`) via `sound_design.py --export`. Zero screaming jumpscares.

## 7. Episode thumbnail & Google Drive deliverable (Option A — Forensic NightShot Tape Frame)

Every episode built on `Kaset Pendaki` MUST author a **fresh, standalone** `1080 × 1920` PNG thumbnail at `productions/<slug>/exports/thumbnail.png` (from an editable `productions/<slug>/video/thumbnail.html` source exported via [export-thumbnail.py](export-thumbnail.py) using [assets/thumbnail-kit.js](assets/thumbnail-kit.js)) and upload it to Google Drive under `<Root>/kaset-pendaki/<slug>/thumbnail.png` alongside `<slug>.mp4` and `CONTENT_PACKAGE.md` via `gdrive.py sync <slug> --graceful`. **Never extract or reuse a raw timestamp frame from the video.**

**Canonical Option A Architecture (*Forensic NightShot Tape Frame*):**
- **Noir NightShot Forest Stage (`#050906` → `#0B140D`):** Hatched dark pine silhouettes, layered mist, directional IR flash cone, subtle CRT scanlines, and soft vignette.
- **Hero Close-Up + Locked Anomaly (`y = 660..1460`):** Tight high-contrast NightShot close-up of the anxious hiker hit by direct IR flash on the left/foreground, paired with one subtle uncanny detail or figure at the shadow edge on the right locked inside crisp `#D93B30` forensic brackets.
- **Central `1:1` Safe Headline Stack (`y = 440..710`, strictly inside `y = 420..1500`):**
  - Compact top-left `II PAUSED` red-bordered tape pill + `ZOOM 2X` mono cue anchored inside the top of the `1:1` crop.
  - Bold 2-line `Oswald 700` uppercase headline (`88–104 px`, `#DCF0DA` with deep `#0A100B` contour/shadow) + one small tilted `#E2AA59` `PAMALI` archival stamp badge (`IBM Plex Mono 600` / `Oswald 700`, `#0A100B` text).
- **9:16 Bottom Tape Teaser Strip (`y = 1560`, optional):** Thin dark-phosphor tape label strip with 2–4 word mountain/pos context (e.g., `KASET 04 · POS 3`), zero burned-in spoken subtitles, zero handle watermarks, and zero paragraph text.

## 8. Assets & provenance

- **Procedural kits (vendored locally):** [assets/procedural-kit/mark-making.js](assets/procedural-kit/mark-making.js) (`MarkKit`) and [assets/procedural-kit/motion-kit.js](assets/procedural-kit/motion-kit.js) (`MotionKit`).
- **Reusable board kits:** [assets/kit.js](assets/kit.js), [assets/scenes.js](assets/scenes.js), [assets/thumbnail-kit.js](assets/thumbnail-kit.js), [assets/type.css](assets/type.css), [export-board.py](export-board.py), [export-thumbnail.py](export-thumbnail.py).
- **Local font:** `assets/fonts/PlusJakartaSans-Variable.ttf` (SIL OFL 1.1, license at `assets/fonts/PlusJakartaSans-OFL.txt`).
- **HyperFrames bundled fonts:** `Oswald` (700) and `IBM Plex Mono` (500, 600).
- **Motion preview audio:** Reused single `eleven_v4` narration take (`motion-preview/.media/audio/voice/narration-4904379c627e0d16c866.mp3`) mixed deterministically via `motion-preview/audio/mix.py` with workspace bundled `.agents/skills/media-use/audio/assets/sfx/` (`click.mp3`, `glitch-1.mp3`, `glitch-3.mp3`, `impact-bass-1.mp3`) and synthesized nocturnal mountain wind/tape-hum bed (`motion-preview/sound_design.json`).
