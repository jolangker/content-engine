---
name: Lab Koby
version: 1
status: approved
visualMedium:
  lock: 2D bold TV-toon cel illustration on an asymmetric textured single-stage card
  construction: deterministic Canvas 2D / SVG rigged mascot, multi-layer props, 80-90% cutaway anatomy/molecules, baked paper/film grain and directional halftone shading
  camera: full 30fps smooth evaluation with 12-transition vocabulary across scale, spatial tracking, morphology, and character-driven wipes
  exclusions: flat untextured backgrounds, centered symmetrical layouts, stacked bento multi-card clutter, thin neon-bordered dark UI boxes, monospace card labels, stepped 12fps jitter, 3D renders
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
    activeHighlight: "#FFB82E"
    activeTextColor: "#191624"
    dayBackground: "#191624"
    darkBackground: "#FFFDF7"
  heroFraming:
    referenceCanvas: 1080x1920
    usableStage: "x=64..1016, y=260..1550"
    occupancyTarget: "80-90% of usable stage width or height via asymmetric hero + subject pairing"
    captionClearance: "at least 60px above y=1620"
---

# Lab Koby — Visual Specification v1

## 1. Textured single-card stage & asymmetric polarity

Every frame renders as **one clean textured card** (`1080 × 1920`, with a subtle `28px` rounded inset card trim, `3.5%` baked warm/cool paper-film grain, `7–9%` micro-halftone dot shading inside shadow planes, and a `14%` soft radial corner vignette). Heavy multi-card bento stacking is excluded so the subject illustration stays large and uncluttered.

**Strict Asymmetric Rule (Zero Centered Layouts):**
- Never center headlines, callout cards, or solo subjects on `x = 540`.
- Anchor display headlines either **Top-Left (`x = 96`)** or **Top-Right (`x = 984`)** with a vertical `10px` accent bar (`#FF4D38`, `#2CE0C2`, `#38BDF8`, or `#C8F53B`) on the outer margin.
- **Flip visual polarity between neighbouring scenes:** if Scene $N$ places Koby on the left third and the subject on the right two-thirds, Scene $N+1$ shifts weight to right-heavy or top-left/bottom-right diagonal balance so the viewer's eye never stagnates.

## 2. Mascot rig specification: Koby (`assets/kit.js`)

Koby is a golden-amber (`#FFB82E`) elastic pear-shaped test subject with a bold `#191624` outer cel contour (`9–10px` at 1080p), two-tone lower cel shadow (`#E89214`) with subtle halftone dots, warm cream belly patch (`#FFE399`), crisp top-right rim highlight (`#FFFBEB`), coral boots (`#FF4D38`), and two neural-bulb antennae on his crown.

All poses are pure deterministic functions `drawKoby(ctx, x, y, scale, pose)` evaluated smoothly at **full 30fps**:
- **Curved Bezier Spine + Volume Conservation:** 3-point spine (`pelvis -> chest -> crown`) bends into C/S curves (`bend: -0.5..+0.5`) while horizontal width scales by `1 / Math.sqrt(stretchY)` so squashes feel fleshy and solid.
- **2-Bone Analytic IK Arms:** True shoulder-elbow-wrist solver (`solveIK`) allowing Koby to grip props, clutch his temples, brace against heavy loads, or point directly at anatomical targets.
- **2.5D Surface-Projected Face:** Eyes, cheeks, brows, and mouths shift across the curved head surface (`lookX`, `lookY`) with perspective foreshortening on the far eye, supporting `normal`, `shock/freeze` (asymmetric pupils), `wince`, `dizzy` (spirals), `skeptic`, `sleepy`, `wired`, and `eureka` expressions plus streaming tears or contextual accessories (apron, swim goggles).
- **Spring-Delayed Neural Antennae:** Antenna tips lag head motion and switch state colors (`#FFB82E` normal, `#38BDF8` cryo/freeze, `#FF4D38` pain/alarm, `#2CE0C2` eureka).

## 3. Five-layer topic illustration richness

Abstract 2-line icons and empty tabletop walls are prohibited. Every scene builds five visible layers of craft:
1. **Inhabited Ground & Backdrop:** Subtle architectural tiles, window sunbeams, hanging utensils, faucets, or desk props in soft background contrast, plus cabinetry/drawers below countertops so no empty flat wall appears above the caption band.
2. **Material-Specific Props:** Layered cross-sections (concentric onion rings, specular steel knife glints, 3-tone grease slicks with repelled water beads, steaming espresso crema).
3. **80–90% Occupancy Cutaway Anatomy/Molecules (Dark Flip `#161229`):** Multi-part biological or chemical structures (interlocking plant cells with vacuoles and nuclei, anatomical eyelids/cornea/tear film/lacrimal gland, radially arranged surfactant micelles, axon vesicles and phospholipid receptor docks).
4. **30fps Causal Particle Flows:** Volatile gas molecules, tearing flush droplets, `H2O` dipoles, or neurotransmitter keys visibly moving from source to target.
5. **Koby Inside the World:** Koby remains physically grounded in both Day and Dark scenes—experiencing the trigger or reacting from an asymmetric corner.

## 4. Cartoon asymmetric callout cards (`C1`–`C4`) & BANNED UI patterns

**BANNED:** Symmetrical dark rounded boxes (`border-radius: 16px`) with thin neon borders (`2–3px` lime/cyan) and monospace labels (`IBM Plex Mono`, `JetBrains Mono`), as well as `SCENE 01` / `01/04` counters.

Use the four cartoon-ink textured callout archetypes in `assets/kit.js` (`Bricolage Grotesque` + `Plus Jakarta Sans` only, thick `#191624` outlines, baked paper grain + halftone):
- **C1 · Chamfered Paper Slab + Icon Badge:** Asymmetric 45-degree cut top-right corner with coral accent wedge, protruding illustrated circular badge on top-left, hard offset colored block shadow, and comic pointer wedge to the active component. *(Primary component explanation card.)*
- **C2 · Stepped Two-Block Ticket:** Taller colored accent stub protruding `24px` higher on the left paired with a wider textured cream card on the right. *(Sequential stages `TAHAP 01`, `TAHAP 02`.)*
- **C3 · Tilted Trapezoid Zine Note:** Non-parallel 4-point paper polygon with a skewed yellow marker highlight behind the heading and an off-center red push-pin. *(Real-world stage observations and tips.)*
- **C4 · Skewed Ribbon Slab + Curved Arrow:** Borderless stacked parallelogram ribbons with a hand-drawn curved arrow. *(Fast punchlines without enclosing boxes.)*

## 5. Motion & 12-transition vocabulary (`T01`–`T12`)

Evaluate all motion smoothly at **30fps** (`zeta = 0.65–0.85` closed-form springs on scale/position; asymmetric arrives `expo.out` `0.35s`, camera pans `cubic.inOut` `0.7–1.1s`). First visible motion occurs within `0.5s` (contract max `1.0s`); no static hold exceeds `2.5s`.

To prevent repetitive AI transition habits, select scene-to-scene transitions from **four functional families (12 mechanics)**:
- **Family A — Scale & Depth:** `T01` *Portal Zoom-In* (logarithmic dive into dark/colored object core), `T02` *Pull-Back Context Reveal* (macro-to-wide zoom out), `T03` *X-Ray Lens Expand* (body scanner circle expands to fill the frame).
- **Family B — Spatial Camera Momentum:** `T04` *Carried-Object Follow-Track* (diagonal/vertical camera pan tracking moving particles with `0.45x` grid parallax), `T05` *Continuous Surface Whip-Pan* (matched countertop/floor height across horizontal pan), `T06` *Foreground Wipe-By* (oversized foreground prop sweeps across lens in `5–8` frames).
- **Family C — Morphological & Substance Wipes:** `T07` *Shape/Position Match-Cut* (shared silhouette morphs at identical screen coordinates), `T08` *Fluid/Foam/Vapor Surge* (contextual liquid, tear wave, soap foam, or steam floods screen), `T09` *Focal Cartoon Iris* (iris closes on Koby's reaction and opens at next focal target).
- **Family D — Character & Light Shifts:** `T10` *Koby Frame-Push* (Koby physically shoves or pulls the scene boundary), `T11` *Eyelid Blink / Light Snap* (6-frame blink or room switch), `T12` *Split-Compare Takeover* (angled myth-vs-fact split sweeps to full frame).

**Anti-bias transition rules:**
1. Never use the same transition ID (`T01`–`T12`) twice in a row.
2. Use any single transition ID at most **twice** in one episode.
3. Every episode of `>= 10` scenes must draw from at least **3 of the 4 families**.

## 6. Cartoon & anime impact effects, centered captions, and audio

- **Visual impact punctuation (required on key physical hits, ruptures, and shock turns):**
  - *Hit-Burst & Shockwave Ring (`drawImpactStarburst`):* 2-layer jagged comic starburst (`#FFFDF7` core + `#FFB82E`/`#FF4D38` outer spikes with `#191624` ink contour) expanding into a concentric shockwave ring and directional splatter sparks at the exact contact point (e.g., knife chop, cell burst, tear splash).
  - *Perimeter Action Speed-Lines (`drawActionSpeedLines`):* Tapered radial speed-lines around the frame perimeter aimed at the focal point during sudden shock beats and high-velocity transitions (`T01`, `T04`).
  - *Damped Camera Trauma Shake & Snap-Punch (`getCameraImpact`):* `4–7` frame damped micro-shake (`±14–20px`) paired with a `+4–6%` snap-zoom settle on physical impacts so collisions carry cartoon weight.
- **Caption region (centered):** Horizontally centered around `x = 540` at `y = 1610` (region `[64, 1585, 952, 155]` in `1080 × 1920`), `Plus Jakarta Sans` 800 `38px`, dark `#191624` pill on warm scenes and `#FFFDF7` pill on dark scenes, with the active spoken word popping in `#FFB82E` (`1.16x -> 1.0x` spring punch). Keep active subject geometry above `y = 1525`.
- **Audio:** Required energetic young Indonesian `eleven_v4` narration (`AUDIO.json`: **Afri – Young Social Media Creator**, `6jwMWfN6lKRW2Q3BIOsz`, `narration: "use"`) plus layered punchy impact & foley SFX (`sfx: "use"` — combining low-end bass impacts `impact-bass-1`/`2` with crisp snaps, pops, whooshes, stings, and splashes locked to visible impact bursts). Background music is optional per episode (`bgm: null`); mix integrated loudness to `-15` to `-13 LUFS` with true peak `<= -0.5 dBTP`.
