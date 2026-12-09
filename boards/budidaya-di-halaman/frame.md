---
name: Budidaya di Halaman
version: 7
status: approved
colors:
  paper: "#F6F1DD"
  ink: "#1E2B25"
  sky: "#EED9A4"
  skyTop: "#485B73"
  thumbSkyTop: "#428CB0"
  thumbSkyMid: "#8BC2C8"
  thumbSkyHorizon: "#F9E3A6"
  hill: "#8EB69C"
  ridge: "#628E5C"
  grass: "#76AD58"
  soil: "#8C4828"
  deepSoil: "#633221"
  sand: "#C9915D"
  water: "#46B5BC"
  liner: "#1F5969"
  storm: "#38465C"
  roof: "#A64C35"
  yellow: "#FFD44D"
  white: "#FFF9E8"
  captionOutline: "#281D18"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontWeight: 800
    letterSpacing: "-0.03em"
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
  captionClearance: 60px
components:
  cover:
    referenceCanvas: 1080x1920
    fontFamily: Bricolage Grotesque
    fontSize: 78px
    fontWeight: 800
    lineHeight: 0.98
    top: 236px
    textAlign: center
    accent: "#FFD44D"
  thumbnail:
    referenceCanvas: 1080x1920
    layout: xray-secret-spotlight
    safeArea: "0 420px 1080px 1080px"
    fontFamily: Bricolage Grotesque
    line1Size: 108px
    line2Size: 112px
    line1Color: "#FFF9E8"
    line2Color: "#FFD44D"
    calloutSize: 48px
    calloutTiltDeg: -3
    spotlightDash: "28 20"
    fontWeight: 800
    maxLines: 2
    textAlign: center
    accent: "#FFD44D"
  priceTag:
    referenceCanvas: 1080x1920
    nail: 600px 594px
    width: 400px
    bodyTop: 636px
    background: "#FFF9E8"
    border: 4px solid #281D18
    radius: 18px
    sumSize: 38px
    totalSize: 54px
    totalBackground: "#FFD44D"
    noteSize: 28px
    drop: 0.2s
    swingSettle: 0.5s
    figurePop: 0.15s
    minHold1x: 3s
  caption:
    referenceCanvas: 1080x1920
    fontFamily: DM Sans
    fontSize: 46px
    fontWeight: 800
    lineHeight: 1.12
    color: "#FFF9E8"
    activeColor: "#FFD44D"
    outlineColor: "#281D18"
    outlineWidth: 4px
    top: 1392px
    textAlign: center
    maxLines: 2
---

# Visual treatment — Kinetic Backyard Diorama (Visual v7)

Visual v7 preserves the entire approved Visual v6 in-video 2.5D diorama craft, motion language, price tag, captions, and organic SFX unchanged, and upgrades **only the standalone thumbnail system** from T1 Before/After Diagonal Split to **D — X-Ray Secret Spotlight (Build + Objective Clear)** for higher mobile feed CTR.

Build a tactile, lineless **2.5D cut-paper backyard diorama** from depth-separated sky, distant horizon, yard midground, terraced terracotta soil cutaway, luminous aqua water, and physical infrastructure. Rather than flat shapes ringed with dark outlines, every plane separates through **four directional lighting values** (lit top rim, sunlit mid-face, shaded side wall, and recessed interior cavity), soft **cut-paper drop shadows** (`dy: 4–10 px`), grounded **AO contact shadows**, sweeping **specular water/material glints**, and animated **dappled paranet sunlight**. Warm terracotta (`#8C4828`) and sunlit gold (`#EED9A4`) anchor the site; luminous aqua (`#46B5BC`) and deep recessed marine slate (`#1F5969`) expose the mechanism; yellow (`#FFD44D`) belongs strictly to the cover/thumbnail objective promise & spotlight cue, price-tag total, active spoken word, and decisive focal highlight.

Productions inherit the board's deterministic Canvas 2D kit (`assets/mark-making.js`, `assets/motion-kit.js`, and `assets/world-v6.js`). Every draw helper is a pure function of explicit time `t` and deterministic seeds (zero `Math.random()`, zero inter-frame state) for bit-identical HyperFrames seeks.

## Physical hand and diorama craft

- **Lineless cut-paper planes:** World geometry, terrain, foliage, vessels, tools, and character shapes carry **no heavy dark cartoon outlines**. Form reads through layered shadow edges (`dy: 4–9 px`, `rgba(24, 18, 12, 0.22–0.32)`), subtle highlight bevels (`#8ED9D4` on cut water/liner rims, `#F6DDA4` on lit bamboo/wood tops), and crisp value separation. Reserve dark outlines (`#281D18`) strictly for screen-space captions (`4 px`), the closing handle (`3 px`), the hanging paper price tag border (`4 px`), and high-contrast thumbnail typography/spotlight callout strokes so mobile readability never drops.
- **3-layer split cutaway housings (mandatory):** Any enclosing tank, pond, drum, bucket, coop, or tower MUST be drawn in three explicit depth layers:
  1. `housing-back` — rear structural posts/frames and the darkest recessed interior cavity (`#1F5969` / `#163B46` with inner side-wall shadow planes).
  2. `active-mechanism` — water column, fish/livestock, roots, aerator diffusers, pipes, pumps, leaks, burlap/mesh fixes, and rising bubbles.
  3. `housing-front-cutaway` — lineless 3-value front cut bevel (`#163B46` side lips, `#102D36` bottom lip, `#8ED9D4` lit top rim edge). Never paste an internal mechanism flat on top of an uncut exterior box.
- **Tactile lighting passes (`MotionKit`):**
  - **OKLCH color transitions (`MotionKit.lerpOklch`):** Drive all sky, water, foliage, and time-of-day/weather blends in perceptual OKLCH space so day-to-dusk and rain transitions never desaturate into muddy grey.
  - **Grounded contact shadows (`MotionKit.drawContactShadow`):** Place radial AO contact shadows beneath feet, basins, pots, posts, and dropped frames; tighten and darken as objects seat on the ground, soften as they lift.
  - **Dappled sunlight & specular glints (`MotionKit.drawDappledLight`, `MotionKit.drawSpecularSweep`):** Sweep animated diagonal sunbeams under paranet shade or banana fronds and crisp specular highlights across water, wet liners, PVC pipes, and glass bottles.
- **Articulated 2-bone IK keeper (`MotionKit.solveIK2Bone`):** Drive the keeper's arms from shoulder → elbow → hand toward the real prop target (shovel handle, hose, burlap pad, scale pan) with `anticipateThenMove` before forceful hits so limbs stay planted on tools and never terminate mid-viewport under camera moves.
- **Exclusions (`BANNED`):** Flat untextured vector boxes with uniform dark outlines, muddy RGB color chaining, floating unmounted internal parts, neon dark-mode UI cards, monospace HUD readouts, `01/05` scene counters, and `scale(0)` UI pop-ins.

## Living world and parallax

Keep the yard visibly alive in every frame while preserving effortless caption contrast:

- **Five depth planes (2.5D diorama parallax):** Drive every background layer from `MotionKit.createCamera2D` `(x, y, zoom)` at distinct parallax multipliers:
  - **Plane 0 — Sky & Celestial (`0.18×`):** OKLCH time-of-day sky gradient, drifting multi-layer clouds (thickening before rain), moving sun/moon halo arc, midday heat-shimmer bands, and faint dusk stars.
  - **Plane 1 — Distant Horizon (`0.45×`):** Cut-paper rolling hills and layered foliage ridges with soft upper elevation shadows plus tiny gliding silhouette birds.
  - **Plane 2 — Yard Midground (`0.80×`):** Neighborhood house with cast shadow and dusk warm window/porch glow, wind-swaying cut-paper banana fronds (`laggedFollowThrough` tip sway) and backyard shrubs growing lusher across elapsed months, wooden yard fence, daytime butterflies, and dusk fireflies.
  - **Plane 3 — Hero Cutaway & Foreground (`1.00×`):** Terraced terracotta soil strata (`#8C4828`) with cut-paper turf lip shadow beneath the grass, 3-layer split cutaway vessel, articulated keeper, tools, continuous water glints/specular sweeps, reactive wet soil darkening under leaks or rain, and calm deep clay (`#633221`) behind the lower caption band.
  - **Plane 4 — Foreground Edge Blades (`1.14×`):** Deep forest-green (`#21462D`) swaying grass silhouettes tucked at the far left/right edges (`x <= 24`, `x >= 516` in `540×960` world space) completely clear of the caption band.
- **Reactive lighting and weather:** Elapsed time and weather shift every plane coherently via OKLCH — sky zenith/horizon, sun elevation, hill/ridge atmosphere, foliage sway, house window glow, wet clay darkening, and dappled light intensity.
- **Figure-ground & caption discipline:** Background planes stay lower-contrast and slower than the active hero interaction. The lower clay stratum behind the caption band (`y 1380–1570` in `1080×1920`) remains deep, uninterrupted, and free of high-contrast geometry so `46 px` `DM Sans 800` captions stay razor-sharp on phones.

## Framing, typography, and captions

- Compose in `1080 × 1920` portrait (`30 fps` delivered at `1.25×` from a `24 fps` 1× master). In wide studies place the ground seam near `38–46%` of frame height with the house and swaying banana tree behind it. Let the decisive vessel or interaction span at least `40%` of frame width (`65–85%` on macro cutaways).
- **Typography pairing:** Set covers (`78 px`) and thumbnails (`108 px` line 1 / `112 px` line 2, `48 px` spotlight callout) in **Bricolage Grotesque 800** (`-0.03em` tracking) for sculpted diorama character; set captions (`46 px`), price-tag figures, and supporting body text in **DM Sans 800/500** for crisp Indonesian legibility at small phone sizes.
- Let the opening cover sit on a restrained top scrim (`#1B2430A6` → transparent) above the active first build action, reserving `#FFD44D` yellow for the promise line.
- Reveal captions progressively word-by-word synced to speech (`88 px` side inset, `y = 1392 px`, max 2 lines, `#FFF9E8` prior words, `#FFD44D` active word, `4 px` `#281D18` stroke).
- On the closing question's final ~2 seconds over the golden-dusk wide shot, lock `#FFD44D` yellow across all three consecutive words of **bikin di halaman** through the end of the line, and fade in the small account handle from `ACCOUNTS.json` (`28 px` `DM Sans 700`) beneath the caption without obstructing the completed yard.

## Price tag

- In the income scene, keep the finished system visible as the landmark and size the weighing/counting interaction to at least `40%` of frame width.
- Hang the `400 px` warm-paper price tag (`#FFF9E8`, `4 px` `#281D18` border, hard offset shadow) from a nail on the scale beam (or nearest structural landmark) in world/camera space via `v6WorldToScreen` so camera settles and fish-drop impulses keep it pixel-locked to its nail.
- Drop the tag in `0.2 s` (`expo.out`) with damped pendulum settle (`0.5 s`); pop each figure (`qty`, `price`, `total` chip) from oversize (`1.22× → 1.0×`, never `scale(0)`) in `0.15 s` locked to its spoken word; hold the completed tag at least `3.0 s` at 1× (`2.4 s` delivered). Spoken numbers stay rounded; the tag shows exact figures, `estimasi`, sale route, and price month.

## Thumbnail

- **D — X-Ray Secret Spotlight (Build + Objective Clear):** Deliver a standalone `1080 × 1920` PNG (`exports/thumbnail.png`) designed to dominate mobile feed grids (`1:1`, `3:4`, and `9:16`) without wasting half the frame on empty dirt:
  - **Full-width sunlit 2.5D hero cutaway (`85–95%` width):** Render the episode's completed 2.5D diorama build large, unmistakable, and unobstructed across the full width over a **bright sunlit sky gradient** (`#428CB0 → #8BC2C8 → #F9E3A6` with warm sun halo and backyard house/banana tree landmarks). **Never** apply a gloomy dark-grey top scrim or a 50/50 diagonal split, and omit `AWAL`/`HASIL` pills.
  - **One focal secret spotlight:** Apply a gentle outer radial vignette (`rgba(18, 24, 28, 0.36)` at outer corners, transparent/warm glow around the focal part) so the cutaway interior pops. Lock a crisp **dashed `#FFD44D` yellow spotlight ring** (`22 px` `#281D18` backing stroke + `11 px` `#FFD44D` foreground stroke, `28/20` dash at `1080×1920`, kept comfortably inside the frame margin) onto the episode's **single cleverest hidden mechanism or affiliate hero gadget** (e.g., screened overflow pipe + sludge valve, sloped urine-separator chute, lightless ceramic E27 heater, mini float valve).
  - **Curved pointer arrow + `<= 2-word` callout pill:** Anchor one compact tilted (`±3°`) `#FFD44D` yellow callout badge (`48 px` `Bricolage Grotesque 800`, `#281D18` text & `8 px` border + hard offset shadow, `<= 2 words` such as `PIPA INI!`, `PISAH URIN!`, `ALAT INI!`) in open sky/yard space clear of the hero silhouette, linked directly into the spotlight ring by one thick curved `#FFD44D` arrow with `#281D18` outline.
  - **Clear Build + Objective 2-line ALL-CAPS Headline (no rectangular box behind Line 2):** Set two centered lines in **Bricolage Grotesque 800** (`108 px` Line 1 / `112 px` Line 2 at `1080 × 1920`, auto-fit within `944 px` max width so letters never touch edges, thick `28–32 px` `#281D18` outline + hard downward diorama drop shadow) inside the upper `1:1` safe band (`y = 480..700`):
    - **Line 1 (`#FFF9E8` cream):** Unmistakably names **what is being built** (`KOLAM LELE`, `KANDANG KAMBING`, `BOKS ANAK AYAM`, `RAK AZOLLA`, `RUMAH WALET MINI`).
    - **Line 2 (`#FFD44D` yellow):** States the **concrete objective or payoff** (`ANTI BAU!`, `TANPA SILAU!`, `PANEN 5 KG!`, `TANPA LISTRIK!`).
    - Keep total headline copy to `<= 5 words`, paired non-duplicatively against the Full-CAPSLOCK video title (`< 50%` content-word overlap). No handle, watermark, or subtitle clutter.
  - **Central `1:1` safe framing (`y = 420..1500`):** Keep both headline lines, the callout pill, curved arrow, dashed spotlight ring, and the decisive hero cutaway cleanly inside the central `1080 × 1080` square (`3:4` crop `y = 240..1680`) with zero clipped rings or edges.
  - Deliver `exports/thumbnail.png` alongside the video for manual cover upload on each platform; do not append an in-video thumbnail end card to the film.

## Motion and caption-safe event camera

- Author and review at 1× (`24 fps` master); deliver at `1.25×` (`30 fps`) with pitch-kept audio. Open on the first visible physical action within `1.0 s` (target `0.2–0.4 s`).
- **Caption-safe `Camera2D` (`MotionKit.createCamera2D`):** Route all scene cameras through `Camera2D` with `captionRegion: [88, 1380, 904, 190]`, `safeMargin: 60`, and `focusBottomY` so logarithmic macro push-ins (`+15% to +75%`) automatically clamp upward and NEVER push the active pond, bucket, or turf into the caption zone.
- **Kinetic diorama motion vocabulary:**
  - **Warm/Cultivated base cadence:** `0.40–0.55 s` ease-out arrivals (`cubic-bezier(0.22,1,0.36,1)` / `expo.out`), `0.7–1.2 s` smooth camera push/track/pull (`power2.inOut` / `cubic.inOut`), organic `70–110 ms` part staggers.
  - **Spring physics & tactile impacts:** Use closed-form damped springs (`MotionKit.springAt`, `zeta = 0.72–0.80`) with subtle volume-conserving `squashStretch` on dropped frames/posts/fish and damped `3–6 px` trauma shakes (`MotionKit.impulseTrain`) synced to foley hits.
  - **Single-signal reactive coupling (`MotionKit.track`):** Drive coupled geometry (waterline, leak jet, wet soil, float height, fish depth) from one deterministic causal track so states never drift apart.
  - **Shot variety & seams:** Never chain 3 consecutive push-ins (`storyboard.max_same_shot_run: 2`). Alternate wide, offset medium, lateral route-track, and macro cutaway shots, using `MotionKit.velocityHandoff` or carried physical landmarks across cuts. No static hold may exceed `3.0 s`.

## Audio

Warm Indonesian conversational narration (`AUDIO.json`: Fish Audio **Liam**, `f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, aligned via `--auto-align`) sets the pace. Keep delivery tags subtle and natural (emotional/prosody cues only—no jarring `[whispering]` or `[sigh]`). `bgm` stays strictly `none` across the full episode including opening and closing.

- **Board organic SFX library (hybrid sourcing):** Inherit the 16-asset curated CC0/Pixabay kit in `assets/sfx/` (`manifest.json`, `CREDITS.md`). Source additional episode-specific sounds hybrid (CC0/CC BY first, trimmed & loudness-normalized; ElevenLabs Sound Effects only for authorized gaps).
- **Event-locked foley density:** Lock 1–2 frame-accurate organic micro-SFX cues to every physical impact, drop, water/weather onset, camera whoosh, and price-tag pop (~25–45 cues per 90–112.5 s 1× episode).
- **Subordinate diegetic condition beds:** Optional soft yard air, rain, or aerator beds stay strictly under speech (`~ −22 to −28 dB` below narration, passing `>= 3.0 dB` vocal-band SNR and `-15` to `-13 LUFS` / `<= -0.5 dBTP`).
