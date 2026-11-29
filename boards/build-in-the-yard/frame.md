---
name: Build in the Yard
version: 1
status: approved
colors:
  paper: "#F2F5F0"
  ink: "#18262B"
  sky: "#CFE4EE"
  skyTop: "#6C9DB8"
  hill: "#739A8B"
  grass: "#6CA64D"
  soil: "#6B4733"
  deepSoil: "#3E291E"
  cedar: "#B87A4B"
  water: "#4EA8B8"
  liner: "#285B6E"
  storm: "#425268"
  siding: "#E8ECE6"
  shingle: "#48545F"
  amber: "#FFB830"
  white: "#FCFBF7"
  captionOutline: "#1C1A18"
typography:
  display:
    fontFamily: DM Sans
    fontWeight: 900
    letterSpacing: "-0.045em"
  body:
    fontFamily: DM Sans
    fontWeight: 500
    lineHeight: 1.45
  caption:
    fontFamily: DM Sans
    fontWeight: 800
    lineHeight: 1.12
spacing:
  unit: 8px
  frameSideInset: 88px
components:
  cover:
    referenceCanvas: 1080x1920
    fontSize: 76px
    lineHeight: 0.99
    top: 240px
    textAlign: center
    accent: "#FFB830"
  thumbnail:
    referenceCanvas: 1080x1920
    safeArea: "0 420px 1080px 1080px"
    panelInset: 80px
    panelTop: 449px
    panelColor: "#1C1A18E6"
    panelRadius: 32px
    fontSize: 104px
    lineHeight: 0.98
    maxLines: 2
    textAlign: center
    accent: "#FFB830"
  endCard:
    composition1x: 0.575s
    delivered: 0.5s
  priceTag:
    referenceCanvas: 1080x1920
    nail: 600px 594px
    width: 400px
    bodyTop: 636px
    background: "#FCFBF7"
    border: 4px solid #1C1A18
    radius: 18px
    sumSize: 38px
    totalSize: 54px
    totalBackground: "#FFB830"
    noteSize: 28px
    drop: 0.2s
    swingSettle: 0.5s
    figurePop: 0.15s
    minHold1x: 3s
  caption:
    referenceCanvas: 1080x1920
    fontSize: 46px
    lineHeight: 1.12
    color: "#FCFBF7"
    activeColor: "#FFB830"
    outlineColor: "#1C1A18"
    outlineWidth: 4px
    top: 1392px
    textAlign: center
    maxLines: 2
---

# Visual treatment

Build a crisp, living, flat-illustrated 2.5D US suburban backyard world from depth-separated morning sky, pine-and-hardwood horizon, suburban yard midground, rich garden-loam cutaway, water, cedar framing, and homestead infrastructure. A mild skew on rims, raised beds, coops, and lids gives physical solidity, while 4-plane depth parallax during camera moves gives the yard real spatial volume. The soil cutaway exposes the deciding mechanism — roots, buried predator aprons, drainage gravel, moisture movement, or water plumbing.

The **Crisp Morning Suburban** palette deliberately distinguishes *Build in the Yard* from its Indonesian sibling board (`budidaya-di-halaman`): cool morning daylight blue (`#CFE4EE` / `#6C9DB8`), fresh lawn green (`#6CA64D`), rich dark garden loam (`#6B4733` / `#3E291E`), warm western red cedar (`#B87A4B`), clapboard siding (`#E8ECE6`), charcoal shingle roofs (`#48545F`), and marigold-amber (`#FFB830`) reserved strictly for the cover promise, price-tag total, active spoken word, and closing brand signature.

The editable studies draw original 2D shapes on Canvas using `assets/world-v5.js`. The hexadecimal values, DM Sans family, dimensions, and timing ranges are canonical selections for this board.

## Living world and parallax

Keep the suburban backyard visibly alive in every frame without competing with the active mechanism or the lower caption band:

- **Four depth planes (2.5D parallax):** Drive background layers from the active camera transform `(x, y, zoom)` at distinct parallax multipliers so every push-in, pan, and pull-out reveals spatial depth:
  - **Plane 0 — Sky & Celestial (`0.18×` camera motion):** Cool morning-to-dusk sky gradient, drifting cumulus clouds (thickening and darkening before storms), moving sun arc, midday heat-shimmer bands, temperate frost haze and gentle frost flecks (`frost > 0`), and faint dusk stars.
  - **Plane 1 — Distant Horizon (`0.45×`):** Rolling temperate hills, conifer and broadleaf treeline ridges, and distant gliding silhouette birds.
  - **Plane 2 — US Suburban Yard Midground (`0.80×`):** Vertical **cedar privacy fence** spanning the yard boundary, American **clapboard siding house** with horizontal siding lines, architectural charcoal shingle gable roof, brick chimney, white-trimmed multi-pane windows (warm amber interior glow and back-porch sconce turning on at dusk/night), wind-swaying **maple/oak broadleaf trees** and backyard conifers, perennial shrubs that grow visibly lusher over elapsed months (`gardenGrowth`), and delicate yard micro-life (daytime amber butterfly near foliage, soft evening fireflies at dusk).
  - **Plane 3 — Hero Cutaway & Foreground (`1.00×`, optional wide-shot edge blades at `1.14×`):** Rich dark loam strata, active raised bed / coop / pond / utility build, keeper, tools, continuous gentle water ripples and glints, reactive wet loam darkening (`wetness`), cool surface frost rim (`frost`), and thin foreground grass silhouettes tucked at the far left/right margins on wide shots (kept clear of the caption band).
- **Reactive four-season lighting and weather:** Elapsed time and temperate weather shift the whole environment together — morning daylight, midday summer glare/shimmer, late-spring/autumn cold snap with frost rim and pale mist, rainstorm with darkened loam and gusting foliage, and golden dusk with lit house windows and fireflies.
- **Figure-ground & caption discipline:** Background motion stays lower-contrast, lower-saturation, and slower than the primary hero interaction. The lower dark-loam stratum behind the caption band (`y 1380–1570`) stays calm, deep (`#3E291E`), and free of high-contrast moving shapes so 46 px captions remain effortlessly legible on phones.

## Framing and captions

- Compose in 1080 × 1920 portrait. In a wide study place the ground seam near 38–46% of frame height with the cedar fence, siding house, and swaying trees behind it. Let a decisive vessel, bed, coop, or interaction fill at least 40% of the frame width. A closer view may bring the seam upward to keep the whole cutaway in view.
- Keep an uninterrupted visual line from the start of an action to its consequence. Retain the bed rim, fence line, outlet, or another landmark when reframing. Give roots, tubers, soil strata, gravel layers, and hardware cloth distinct textures so they read immediately at phone scale.
- Let the opening cover sit on a restrained dark scrim over the bare or starting yard. Center the main phrase above the action and reserve marigold-amber (`#FFB830`) for its promise. In normal playback use short spoken groups in the lower third (`y 1392`) with an 88 px side inset and reposition vertically only if a flow path needs the space.
- Reveal words cleanly in time with speech. Keep prior words in warm white (`#FCFBF7`) and highlight the active word in marigold-amber (`#FFB830`). Reset with the next phrase. Preserve the 46 px size (DM Sans 800, 4 px `#1C1A18` outline) and break or shorten any phrase that exceeds two lines.
- On the closing question's final ~2 seconds over the wide shot, suspend the per-word white reversion once the first word of the signature phrase **build in the yard** is spoken: keep every word of **build in the yard** highlighted in marigold-amber (`#FFB830`) through the end of the line, and fade in a subtle, small account handle beneath the caption (`@buildintheyard` or the first configured account in `ACCOUNTS.json`) without obstructing the completed backyard view.

## Price tag

- In the value scene, keep the finished build in view as the landmark and make the weighing or counting the decisive interaction, filling at least 40% of the frame width.
- Show the figures on a small paper tag hung by a string from a nail on the scale beam or nearest timber post. It stays beside the action and leaves the sky and harvest open. It holds the formula (`18 lbs × $3.50/lb`), the total on a marigold-amber chip (`≈ $63`), and a two-line note (`est. US grocery value` / `Nov 2026`, or `est. farmers market value` when appropriate).
- Anchor the price tag in world/camera space (matching the beam nail's projected screen transform via `v5WorldToScreen`) so camera settles and harvest drops never detach the tag from its nail.
- The tag drops onto its nail in 0.2 s and its swing settles within 0.5 s. Each figure pops in on the spoken word in 0.15 s, and the tag expands downward as lines arrive. Hold the complete tag for at least 3.0 s at 1x (~2.6 s delivered at 1.15x). Spoken numbers stay conversational and rounded; the tag shows the exact sourced figures.

## Thumbnail and end card

- The thumbnail is a 1080 × 1920 PNG showing the finished backyard system in a wide view under one dark headline panel (`#1C1A18E6`). Keep both the headline and the decisive system inside the central 1080 × 1080 square (`y 420–1500`), so 3:4 and 1:1 profile grid crops show both cleanly.
- Set the headline in DM Sans 900 at 104 px on two lines, warm white (`#FCFBF7`), with the concrete outcome/promise in marigold-amber (`#FFB830`). Use no extra badges, handles, or clutter.
- Draw it from the episode's own final wide view so the thumbnail faithfully represents the system the film actually built.
- The last **0.575 seconds** of the 1x composition (**0.50 seconds** delivered at 1.15×) is an exact copy of the thumbnail, entered on a hard cut after the closing line and handle cue. Captions clear on the end card. On Instagram, Trypost points `cover_offset_ms` at this frame (`delivered_ms - 250`). YouTube, Facebook, and TikTok use the PNG or cover frame as supported.

## Motion and event-driven camera

- Author and review motion in the 1x composition; the delivered file plays at **1.15×** speed with pitch kept. Give holds and read windows enough margin at 1x so they remain effortless to read at 1.15×.
- Open on the first visible action within the first second (`hook.first_motion_max_seconds: 1.0`).
- **Event-driven camera choreography (beat-level, not static per scene):**
  - **Action push / punch-in (`+10% to +25%` zoom + target pan):** Whenever a problem surfaces or a component installs (framing cedar boards, exposing cracked soil, driving hardware cloth, seating a drip valve, landing a harvest), move cleanly toward the interaction with a snappy ease-out (`outExpo` / `outCubic`, `0.25–0.45 s`), then breathe back slightly (`power2.inOut`) to show the effect on the whole yard.
  - **Follow-the-action tracking:** Track laterally or diagonally along moving routes — hose pouring, drip lines, overflow pipes, scoop transfers, and harvest drops into the hanging scale.
  - **Tactile micro-impact settle:** Synchronize physical hits (shoveling loam, driving cedar posts/screws, harvest landing on the scale pan, heavy rain onset) with a damped `2–5 px` directional micro-impulse (`0.12–0.18 s`, damped cosine) paired with the matching SFX transient.
  - **No dead-freeze holds:** No beat longer than `3.0 s` holds a motionless camera (`motion.max_static_seconds: 3.0`). Wide establishing and closing views carry a gentle living drift (`1.5–4%` zoom/pan) that activates 4-plane parallax while keeping type rock-steady.
- Show one primary movement at a time. Establish the source before a flow travels and hold the destination briefly after it registers. Ambient foliage, ripples, and yard micro-life stay subordinate to the hero action.
- Reserve dashed flow lines, ripples, heat shimmers, or frost cues for the physical mechanisms they explain.

## Audio

Use warm, down-to-earth Native US English conversational narration (`eleven_v4`, `lang: "en"`) to carry the pace. Leave tiny breaths where visual reveals land. Set background music (`bgm`) to `none` across the entire episode, including opening and closing.

- **Inherited organic SFX library (hybrid sourcing):** Every production inherits the board's 16-asset loudness-normalized organic SFX kit in `assets/sfx/` (`manifest.json` and `CREDITS.md`), ported from `budidaya-di-halaman` Visual v5. Source new US-build effects (e.g., hand saw, drill/screw, poultry cluck, frost crunch) **hybrid**: royalty-free **CC0 / CC BY** (Openverse/Freesound and bundled Pixabay) first, trimmed and loudnormed with FFmpeg; reserve **ElevenLabs Sound Effects** strictly for authorized gaps.
- **Event-locked foley density:** Pair every visible construction step, failure onset, weather shift, camera punch-in/pan, and price-tag reveal with 1–2 frame-accurate organic micro-SFX cues (target ~25–45 timed cues across an 83–103 s 1x episode).
- **Short diegetic condition beds:** While `bgm` remains `none`, active environmental states (rain shower, pouring water, aerator bubbles, or ultra-gentle morning/evening backyard air on wide views) may layer a cleanly faded diegetic bed kept strictly below speech (`~ −22 to −28 dB` under narration, passing vocal-band SNR checks).
- **Audible yet subordinate mix:** Keep foley crisp and tactile on phone speakers while narration remains unmistakably dominant with zero syllable masking. Mix delivered 1.15× audio to `−15 to −13 LUFS` integrated and `≤ −0.5 dBTP`.
