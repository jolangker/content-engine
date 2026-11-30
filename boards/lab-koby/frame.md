---
name: Lab Koby
version: 2
status: approved
visualMedium:
  lock: 2D bold TV-toon cel illustration with tapered ink accents, part-anchored halftone/hatching, and grounded lighting on an asymmetric textured single-stage card
  construction: deterministic Canvas 2D / SVG rigged mascot (MarkKit + MotionKit), darkMode sticker halo on dark cutaways, 3-layer split housings, 80-90% cutaway anatomy/molecules, baked paper/film grain and directional halftone shading
  camera: full 30fps smooth evaluation via MotionKit.createCamera2D (caption-safe focusBottomY clamp), measured asymmetric curves (no scale(0) UI pops), velocity-handoff seams, and 12 cross-composited transitions
  exclusions: flat untextured backgrounds, centered symmetrical layouts, stacked bento multi-card clutter, thin neon-bordered dark UI boxes, monospace card labels, scene counters, scale(0) UI pops, stepped 12fps jitter, invisible dark-on-dark mascot silhouettes, 3D renders
colors:
  warmCard: "#FAF3E6"
  warmCounter: "#E6D2B5"
  darkCard: "#161229"
  ink: "#191624"
  kobyAmber: "#FFB82E"
  kobyShade: "#E89214"
  kobyBelly: "#FFE399"
  coralPulse: "#FF4D38"
  nerveCyan: "#2CE0C2"
  warmTeal: "#0D9480"
  skyCryo: "#38BDF8"
  acidLime: "#C8F53B"
  violetCell: "#A855F7"
  paperWhite: "#FFFDF7"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontWeight: 800
    letterSpacing: "-0.03em"
  body:
    fontFamily: Plus Jakarta Sans
    fontWeight: 700
    lineHeight: 1.32
  caption:
    fontFamily: Plus Jakarta Sans
    fontWeight: 800
    lineHeight: 1.2
spacing:
  unit: 8px
  cardTrimInset: 28px
  safeSideInset: 64px
components:
  caption:
    referenceCanvas: 1080x1920
    fontFamily: Plus Jakarta Sans
    fontWeight: 800
    fontSize: 38px
    centerX: 540px
    top: 1610px
    maxWidth: 952px
    height: 92px
    textAlign: center
    wordGap: 24px
    activeHighlight: "#FFB82E"
    activeTextColor: "#191624"
    dayBackground: "#191624"
    darkBackground: "#FFFDF7"
  heroFraming:
    referenceCanvas: 1080x1920
    usableStage: "x=64..1016, y=260..1550"
    occupancyTarget: "80-90% of usable stage width or height via asymmetric hero + subject pairing"
    captionClearance: "at least 60px above y=1585 (enforced by MotionKit.createCamera2D focusBottomY)"
---

# Lab Koby — Visual Specification v2

## 1. Textured single-card stage, physical mark-making hand & asymmetric polarity

Every frame renders as **one clean textured card** (`1080 × 1920`, with a subtle `28px` rounded inset card trim, `3.5%` baked warm/cool paper-film grain, `7–9%` micro-halftone dot shading inside shadow planes, and a `14%` soft radial corner vignette). Heavy multi-card bento stacking is excluded so the subject illustration stays large and uncluttered.

### Physical mark-making hand (`MarkKit` + `MotionKit`)

Lab Koby uses a **Bold TV-Toon Ink + Zine Risograph Halftone** hand anchored across four axes so illustrations never collapse into generic flat SVG primitives:

| Axis | Lab Koby v2 Standard |
| --- | --- |
| **Edge & nib character** | Bold `#191624` outer cel contours (`7–10px` at 1080p) paired with **tapered flexible-nib ink accents** (`MarkKit.drawTaperedStroke`: `pressure: 0.35`, `wobble: 0.7`, `taperStart: 0.2`, `taperEnd: 0.3`) on motion arcs, vapor/steam curls, organic tissue folds, and curved callout leaders. |
| **Tone, color & grounded lighting** | Two-tone cel shading + directional **part-anchored hatching** (`MarkKit.buildAnchoredHatchLines` with local coordinates and stable per-part integer `seed` so moving parts carry their marks without boiling) + baked halftone dot shadows (`amberDots`/`cyanDots`) + **grounded AO contact shadows** (`MotionKit.drawContactShadow`) + **dappled sunlight & blade/glass specular sweeps** (`MotionKit.drawDappledLight`, `MotionKit.drawSpecularSweep`). Dynamic state transitions (heat, pressure, chemical irritation) interpolate perceptually in **OKLCH** (`MotionKit.lerpOklch`) to prevent muddy RGB midpoints. |
| **Order of marks (self-drawing reveals)** | Flow routes, nerve impulses, vapor trails, and curved leader arrows grow progressively along their centreline (`MarkKit.drawTaperedStroke(..., { progress })` or `MotionKit.createSpline(...).drawRange`) instead of fading in via `opacity: 0 -> 1`. |
| **3-layer split cutaway depth** | Every enclosing biological cavity, vessel, cell cluster, or kitchen bowl renders in three explicit depth layers: `housing-back` (darkest interior cavity) -> `active-mechanism` (fluid, molecules, receptors, enzymes, roots) -> `housing-front-cutaway` (cut rim, foreground lip, and specular highlight). |

### Strict Asymmetric Rule & Warm-Card Contrast

- Never center headlines, callout cards, or solo subjects on `x = 540`.
- Anchor display headlines either **Top-Left (`x = 96`)** or **Top-Right (`x = 984`)** with a vertical `10px` accent bar (`#FF4D38`, `#0D9480` on warm cards / `#2CE0C2` on dark cards, `#38BDF8`, or `#C8F53B`) on the outer margin.
- **Warm-card teal contrast rule:** On `#FAF3E6` warm cards, set teal display/callout text in **`#0D9480` (`warmTeal`)** rather than bright `#2CE0C2` so phone-scale luminance contrast stays crisp (keep `#2CE0C2` on `#161229` dark cards and bright bar/gauge fills).
- **Flip visual polarity between neighbouring scenes:** if Scene $N$ places Koby on the left third and the subject on the right two-thirds, Scene $N+1$ shifts weight to right-heavy or top-left/bottom-right diagonal balance so the viewer's eye never stagnates.

## 2. Mascot rig specification: Koby (`assets/kit.js`)

Koby is a golden-amber (`#FFB82E`) elastic pear-shaped test subject with a bold `#191624` outer cel contour (`9–10px` at 1080p), two-tone lower cel shadow (`#E89214`) with subtle halftone dots, warm cream belly patch (`#FFE399`), crisp top-right rim highlight (`#FFFBEB`), coral boots (`#FF4D38`), and two neural-bulb antennae on his crown.

All poses are pure deterministic functions `drawKoby(ctx, x, y, scale, pose)` evaluated smoothly at **full 30fps**:
- **Dark-Mode Sticker Rim (`darkMode: true`, mandatory on `#161229` dark scenes):** Renders a clean subtle `#FFFDF7` outer sticker halo around Koby's torso, arms, boots, and antenna bulbs, and switches antenna stalks & leg strokes to bright amber/pale-ink-outlined strokes so Koby's silhouette, legs, and antennae never vanish against `#161229`.
- **Curved Bezier Spine + Volume Conservation:** 3-point spine (`pelvis -> chest -> crown`) bends into C/S curves (`bend: -0.5..+0.5`) while horizontal width scales by `1 / Math.sqrt(stretchY)` paired with velocity-driven `MotionKit.squashStretch` on fast impacts or jumps.
- **2-Bone Analytic IK Arms:** Exact shoulder-elbow-wrist solver (`MotionKit.solveIK2Bone` / `solveIK`) allowing Koby to grip props, clutch his temples, brace against heavy loads, or point directly at anatomical targets.
- **2.5D Surface-Projected Face:** Eyes, cheeks, brows, and mouths shift across the curved head surface (`lookX`, `lookY`) with perspective foreshortening on the far eye, supporting `normal`, `shock/freeze` (asymmetric pupils), `wince`, `dizzy` (spirals), `skeptic`, `sleepy`, `wired`, `eureka`, and `blink` expressions plus streaming tears or contextual accessories (apron, swim goggles).
- **Seek-Safe Follow-Through Neural Antennae:** Drive antenna droop and sway from `MotionKit.laggedFollowThrough` over Koby's vertical/horizontal motion (never pure unmotivated sine drift) and switch bulb colors by state (`#FFB82E` normal, `#38BDF8` cryo/freeze, `#FF4D38` pain/alarm, `#2CE0C2` eureka).
- **Grounded Contact Shadow:** On standing poses (`hideLegs: false`), ground Koby with `MotionKit.drawContactShadow` that tightens on impact and widens when Koby jumps.

## 3. Five-layer topic illustration richness

Abstract 2-line icons and empty tabletop walls are prohibited. Every scene builds five visible layers of craft:
1. **Inhabited Ground & Backdrop:** Architectural tiles, dappled sunlight beams (`MotionKit.drawDappledLight`), spice racks, hanging utensils, desk lamps, window blinds, faucets, and shaker cabinetry below countertops so no empty flat wall appears above the caption band. Every tabletop/floor prop carries a grounded `MotionKit.drawContactShadow`.
2. **Material-Specific Props:** Layered cross-sections (concentric onion rings, metallic knife blades with `MotionKit.drawSpecularSweep` glints, 3-tone grease slicks, steaming espresso crema with `MarkKit.drawTaperedStroke` steam curls).
3. **80–90% Occupancy 3-Layer Cutaway Anatomy/Molecules (Dark Flip `#161229`):** Multi-part biological or chemical structures built on the `housing-back` -> `active-mechanism` -> `housing-front-cutaway` rule (interlocking plant cells with vacuoles and nuclei, anatomical eyelids/cornea/tear film/lacrimal gland, radially arranged surfactant micelles over a dark cross-grid + bokeh field, axon vesicles and phospholipid receptor docks). Never use flat ungridded dark fills (`#111829`); always ground `#161229` with subtle cross-grid parallax and local radial spotlight glow.
4. **30fps Causal Particle Flows & Reactive Flex:** Volatile gas molecules, tearing flush droplets, `H2O` dipoles, or neurotransmitter keys visibly moving from source to target along `MotionKit.createSpline` paths, with walls/membranes flexing via `MotionKit.impulseTrain` on impact hits.
5. **Koby Inside the World:** Koby remains physically grounded in both Day (`darkMode: false`) and Dark (`darkMode: true`) scenes—experiencing the trigger or reacting from an asymmetric corner with full silhouette contrast.

## 4. Cartoon asymmetric callout cards (`C1`–`C4`) & BANNED UI patterns

**BANNED:** Symmetrical dark rounded boxes (`border-radius: 16px`) with thin neon borders (`2–3px` lime/cyan), monospace labels (`IBM Plex Mono`, `JetBrains Mono`), `SCENE 01` / `01/04` counters, corner/edge micro-labels, tracked-caps HUD metadata, and **`scale: 0 -> 1` UI pop-ins**.

Use the four cartoon-ink textured callout archetypes in `assets/kit.js` (`Bricolage Grotesque` + `Plus Jakarta Sans` only, thick `#191624` outlines, baked paper grain + halftone, body size **`27px`** for effortless `360px` phone legibility):
- **Entrance rule (never `scale(0)`):** Every `C1`–`C4` callout enters via `enterP` (`0..1` over `0.34–0.42 s`, `expo.out`) using **oversize settle (`1.12× -> 1.0×`) + directional edge slide (`36px -> 0`)** so cards land with physical zine-print weight instead of scaling up from zero.
- **C1 · Chamfered Paper Slab + Icon Badge:** Asymmetric 45-degree cut top-right corner with coral accent wedge, protruding illustrated circular badge on top-left, hard offset colored block shadow, and comic pointer wedge (or tapered spline leader arrow) to the active component.
- **C2 · Stepped Two-Block Ticket:** Taller colored accent stub protruding `24px` higher on the left (with high-contrast `#191624` tag text inside its white capsule pill) paired with a wider auto-sized textured cream card on the right.
- **C3 · Tilted Trapezoid Zine Note:** Non-parallel 4-point paper polygon with a skewed yellow marker highlight behind the heading, off-center red push-pin, and `27px` body copy.
- **C4 · Skewed Ribbon Slab + Tapered Curved Arrow:** Borderless stacked parallelogram ribbons paired with a self-drawing tapered curved arrow (`MotionKit.createSpline` + `MarkKit.drawTaperedStroke`).

## 5. Motion personality, measured curves & 12-transition engine (`T01`–`T12`)

### Motion personality: *Playful-Crisp Cartoon Science*

Pairs **Pose-Snap Character Acting** (for Koby's reactions) with **State-Morph / Cutaway** and **Layered World Scale-Travel** (for dark-flip dives) using deterministic `MotionKit` primitives at **30fps**:

| Role | Curve & Duration (30 fps) | Implementation Rule |
| --- | --- | --- |
| **Arrive (decelerate)** | `expo.out` / `power4.out`, `10–14 frames` (`0.33–0.47 s`) | Arrive from oversize (`1.12× -> 1.0×`) or edge momentum; **never `scale(0)`**. |
| **Leave (accelerate)** | `power3.in` / `expo.in`, `6–9 frames` (`0.20–0.30 s`) | Cut at peak speed; pair with `MotionKit.velocityHandoff` into the incoming shot. |
| **Camera move / pan** | `MotionKit.createCamera2D` (`power2.inOut` / `sine.inOut`, `18–36 frames`) | Auto-clamp `focusBottomY` at least `60px` above caption top (`y = 1585`); separate bg/mid/fg planes at `1.0 : 1.08 : 1.16`; **never 3 consecutive push-ins** (`max_push_streak <= 2`). |
| **Physical impact / tool swing** | `MotionKit.anticipateThenMove` + `impulseTrain` + `drawSmearArc` | Anticipation pullback (`22–26%`), smear arc on peak velocity, closed-form damped spring settle (`zeta = 0.72–0.85`). Opacity and color never overshoot. |
| **Reactive causal coupling** | `MotionKit.track(...).derive(...)` | Drive pressure gauges, cell dilation, OKLCH heat/sting tints, and particle velocity from one shared causal signal `state(t)` so readouts never drift from geometry. |

First visible motion occurs within `0.5s` (contract max `1.0s`); no static hold exceeds `2.5s`; trailing end hold `<= 3.5s`.

### 12-transition vocabulary & canonical zero-blank-frame compositing (`renderTransition`)

Select scene-to-scene transitions from **four functional families (12 mechanics)**. Always cross-composite `prevFn` and `nextFn` via `renderTransition` in `assets/kit.js` so zero blank dark frames, card-in-card edges, or double-Koby alpha ghosts ever appear:
- **Family A — Scale & Depth:** `T01` *Opaque Circular Portal Zoom-In* (logarithmic circular portal expanding from focal core with radial speed-lines layered **under** top callouts), `T02` *Pull-Back Context Reveal* (macro-to-wide logarithmic zoom out), `T03` *X-Ray Lens Expand* (circular body scanner expands to fill the frame).
- **Family B — Spatial Camera Momentum:** `T04` *Velocity-Handoff Follow-Track* (vertical/diagonal camera track carrying particles with `0.45x` grid parallax and delayed incoming callout reveal so callouts never cross captions), `T05` *Continuous Surface Whip-Pan* (matched countertop/floor height across horizontal pan), `T06` *Full-Height Foreground Wipe-By* (oversized full-height `y = 0..1920` foreground prop/curtain sweeps across lens in `6–10` frames).
- **Family C — Morphological & Substance Wipes:** `T07` *Zero-Ghost Shape Match-Cut* (crisp opaque horizontal/geometric glide with accent divider, never alpha-dissolve ghosting), `T08` *Fluid/Foam/Vapor Surge* (contextual liquid, tear wave, soap foam, or steam floods screen), `T09` *Focal Cartoon Iris* (iris closes on Koby's reaction and opens at next focal target).
- **Family D — Character & Light Shifts:** `T10` *Koby Frame-Push* (Koby physically shoves or pulls the scene boundary), `T11` *Arched Cartoon Eyelid Blink / Light Snap* (curved arched upper/lower cartoon lids rather than flat straight bars), `T12` *Split-Compare Takeover* (angled myth-vs-fact split sweeps to full frame).

**Anti-bias transition rules:**
1. Never use the same transition ID (`T01`–`T12`) twice in a row.
2. Use any single transition ID at most **twice** in one episode.
3. Every episode of `>= 10` scenes must draw from at least **3 of the 4 families**.

## 6. Cartoon & anime impact effects, centered captions, and audio

- **Visual impact punctuation (required on key physical hits, ruptures, and shock turns):**
  - *Layered Hit-Burst & Shockwave Ring (`drawImpactStarburst`):* Render primary comic starbursts (`#FFFDF7` core + `#FFB82E`/`#FF4D38` spikes with `#191624` contour) **behind** Koby's face and critical prop silhouettes/labels so impact hits punctuate energy without obscuring the subject; pair with front concentric shockwave rings and ballistic splatter sparks at the exact contact point.
  - *Perimeter Action Speed-Lines (`drawActionSpeedLines`):* Tapered radial speed-lines around the frame perimeter aimed at the focal point during shock turns and `T01`/`T04` transitions—always layered **under** top callout cards (`C1`–`C4`) and headlines so text stays razor-sharp.
  - *Damped Camera Trauma Shake & Snap-Punch (`MotionKit.createCamera2D` shakes / `getCameraImpact`):* `4–7` frame damped micro-shake (`±14–22px`) + subtle rotational kick + `+4–6%` snap-zoom settle on the world layer while keeping centered captions and card trim rock-steady.
- **Caption region (centered):** Horizontally centered around `x = 540` at `y = 1610` (region `[64, 1585, 952, 155]` in `1080 × 1920`), `Plus Jakarta Sans` 800 `38px`, generous `24px` inter-word gap so the `#FFB82E` active-word highlight pill (`1.14x -> 1.0x` spring punch) never touches neighboring words. Dark `#191624` pill on warm scenes and `#FFFDF7` pill on dark scenes. Keep active subject geometry at least `60px` above `y = 1585` (`y <= 1525`).
  - **Closing `Lab Koby` signature & handle cue (~final 2 s):** On the final smooth CTA sentence, once the first word of consecutive **`Lab Koby`** is spoken, keep `#FFB82E` active-word highlight pinned across both words (`Lab` and `Koby`) through the end of the line, and softly fade in a small centered account handle from `ACCOUNTS.json` (`Plus Jakarta Sans` 800 `24px`, `y = 1726`, omitted if `ACCOUNTS.json` is empty) beneath the caption pill.
- **Audio:** Required energetic young Indonesian `eleven_v4` narration (`AUDIO.json`: **Afri – Young Social Media Creator**, `6jwMWfN6lKRW2Q3BIOsz`, `narration: "use"`) plus layered punchy impact & foley SFX (`sfx: "use"` — verified via `sound_design.py` for zero-offset cue hits and `>= 3.0 dB` vocal-band SNR with `< 0.30 s` severe masking runs, plus quiet cut boundaries via `audio_boundaries.py`). Background music is optional per episode (`bgm: null`); mix integrated loudness to `-15` to `-13 LUFS` with true peak `<= -0.5 dBTP`.

## 7. Episode thumbnail & Google Drive deliverable (Variant B — Big-Face Reaction)

Every episode built on `Lab Koby` MUST author a **fresh, dedicated** `1080 × 1920` PNG thumbnail at `productions/<slug>/exports/thumbnail.png` (from an editable `productions/<slug>/video/thumbnail.html` source exported via `export-thumbnail.py`) and archive it to Google Drive (`<Root>/lab-koby/<slug>/thumbnail.png`) alongside `<slug>.mp4` and `CONTENT_PACKAGE.md` via `gdrive.py sync <slug> --graceful`. **Never extract or reuse a raw timestamp frame from the video.**

**Canonical Variant B Architecture (*Big-Face Reaction Close-Up*):**
- **Dark Comic Stage (`#161229`):** Radial colored spotlight tint matching the episode mood, perimeter radial `drawActionSpeedLines`, and a bold 2-layer comic starburst (`#FF4D38`/`#2CE0C2` outer + `#FFB82E` inner, thick `#191624` contours) centered behind Koby.
- **Giant Expressive Koby Hero (`scale ~ 4.1–4.4`, `hideLegs: true`, `darkMode: true`):** Close-up bust of Koby filling the center of the `1080 × 1080` square (`y = 420..1500`) with an exaggerated episode-specific reaction so the thumbnail reads instantly at small mobile grid size.
- **2–3 Topic-Specific Flanking Props + Bold Stamp:** Place the episode's signature trigger objects directly around Koby's hands with crisp `#191624` outlines.
- **2-Line Central-Square Headline (`y ≈ 495..680`):** Set cleanly inside the `1:1` crop (`y = 420..1500`) in `Bricolage Grotesque 800` (`92–108 px` outlined + tilted `#FFB82E` badge `68–84 px`).
- **9:16 Bottom Teaser Pill (`y ≈ 1590`, optional):** One short `#FFFDF7` pill (`Plus Jakarta Sans 800`, `32–34 px`, dark border) below the `1:1` crop.
- **Zero Clutter:** No burned-in spoken subtitles, no scene counters, no handle watermarks, and no paragraph text.
