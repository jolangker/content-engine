---
name: Lines of Power
version: 4
status: approved
colors:
  abyssalSea: "#0A131C"
  abyssalShelf: "#122436"
  abyssalShoal: "#1E3C5C"
  basaltRelief: "#475461"
  basaltLit: "#768696"
  basaltShadow: "#222B34"
  venetianCrimson: "#BA2836"
  maritimeCobalt: "#2665AD"
  warmBrass: "#D9A74A"
  chalkIvory: "#F2F4F6"
  mineralStone: "#E4E9EE"
  mineralShade: "#CFD8E0"
  mineralInk: "#141E28"
  mineralMuted: "#4A5A6B"
  imperialAmber: "#BC7F26"
  dynasticViolet: "#7846A6"
  steppeTeal: "#349987"
  thumbNavy: "#0F2744"
typography:
  apertureTitle: { fontFamily: "Fraunces", fontWeight: 600, fontSize: 50px, letterSpacing: -0.015em, case: sentence }
  eyewitnessQuote: { fontFamily: "Fraunces", fontWeight: 500, fontStyle: italic, fontSize: 52px, letterSpacing: -0.01em, case: sentence }
  dateAnchor: { fontFamily: "Fraunces", fontWeight: 600, fontSize: 33px, letterSpacing: -0.01em }
  waterLabel: { fontFamily: "Fraunces", fontWeight: 500, fontStyle: italic, fontSize: 24px, letterSpacing: 0.04em }
  mapLabel: { fontFamily: "Plus Jakarta Sans", fontWeight: 600, fontSize: 27px, letterSpacing: 0.0em, case: sentence }
  apertureMeta: { fontFamily: "Plus Jakarta Sans", fontWeight: 500, fontSize: 23px, fontVariantNumeric: tabular-nums, case: sentence }
  thumbnailHook: { fontFamily: "Barlow Condensed", fontWeight: 800, fontSize: 108px, letterSpacing: 0.02em, scope: youtube-thumbnail-only }
spacing:
  frame: 1920x1080
  fps: 30
  captionRegion: null
  dateAnchorPos: [960, 1028]
components:
  dateAnchor: quiet bottom-center Fraunces 600 year/era label (rgba(242,244,246,0.90) with soft drop shadow, zero pill container or border) tagged data-board-chrome
  livingLine: elevated shadow-casting 3D campaign spline (cartography-kit.js drawLivingLine) with continuously flowing chevron pulses, organic crimson/faction frontline wake, flank ribbons, or animated maritime patrol lanes
  sculptedUnit: unmistakable 3-tone non-cartoon historical silhouette from unit-icons.js (warship, merchantShip, blockade, infantry, cavalry, archers, elephant, fortress, siege, crown, wagon, treasury) shaded with 315-degree directional light and grounded shadow—zero NATO boxes, zero circle+X badges, zero thick black cartoon outlines
  cinemaAperture: full-bleed edge-to-edge lifted cinema plate anchored to a live map point via pulsing warm-brass pin and curved Bezier tether, deep cast shadow, subtle top catchlight only, and synchronized parallax—zero header/footer bars, zero 4-sided UI border, zero left accent stripe, zero SaaS cards
  mineralEyewitnessAperture: brief 3-5 s luminance-breath aperture on cool museum lithograph stone (#EDF1F5 -> #CFD8E0) with quiet slate compass engraving, Venetian crimson highlighter wash, Fraunces italic primary-source quote, and clean sentence-case Plus Jakarta Sans attribution
  territoryWash: satin semi-transparent polity fill clipped to full-resolution Natural Earth CC0 coastlines preserving 0.55x directional DEM ridge relief and carved rivers, framed by a clean frontier hairline
---

# Kinetic Obsidian 2.5D — Map-Dominated Documentary Visual System (`16:9` global master, v4 approved)

## Living atlas visual philosophy

Revision 4 refocuses **Lines of Power** into an **85–95% Map-Dominated Living Documentary** (*Kinetic Obsidian 2.5D*). Every historical explanation, logistical contrast, primary-source quote, and decisive battle stays anchored inside one unbroken, high-resolution 2.5D cartographic world rather than cutting away to long static oil paintings (`painterly-cutaway`) or disconnected 3D dioramas (`diorama-3d`).

Visual vitality across 10–22.5 minute runtimes comes from **four disciplined levers** that never break map continuity:

1. **Continuous 2.5D camera choreography (`createCamera25D`):** Smooth keyframed glide, zoom (`1.0×`–`2.2×`), perspective pitch-tilt (`0.72`–`0.96`), and subtle aerial banking (`±2°–4°`) across overscanned `Natural Earth` CC0 relief maps so the camera always feels airborne over physical terrain.
2. **Kinetic campaign lines & on-map combat (`drawLivingLine` + `UnitIcons`):** Campaign routes never sit still—elevated assault arcs cast terrain shadows and stream directional chevron pulses, crimson/faction frontlines breathe and push organically along valleys, fleets row along animated sea lanes leaving wakes, and decisive clashes erupt directly on tilted 2.5D terrain with sculpted cohorts, cavalry wings, and parabolic volley arcs.
3. **Borderless Full-Bleed Cinema Apertures (`drawCinemaAperture`):** When narration deepens into a mountain pass, battlefield encirclement, maritime blockade, or eyewitness source, the living map stays alive underneath while an edge-to-edge full-bleed cinema plate lifts from the pinned map coordinate on a curved tether—eliminating 10-second static slides and AI-slop HUD cards alike.
4. **Atmospheric temperature & luminance rhythm:** Cool `Abyssal Slate` (`#0A131C`–`#122436`) strategic maps shift into **warm amber-dusk light** during climax battles and open brief `3–5 s` **Cool Mineral-Stone Eyewitness Apertures** (`#EDF1F5` -> `#CFD8E0` lithograph stone—never warm-cream + terracotta AI clichés) to give viewers crisp tonal breath without abandoning the map.

Use the bundled SIL OFL fonts under [assets/fonts](assets/fonts): `Fraunces` (`500/600` upright & `400/500` italic, optical size `9..144`) and `Plus Jakarta Sans` (`400/500/600/700`, tabular numerals) across all video frames; retain `Barlow Condensed 800` strictly for `1280 × 720` YouTube browse thumbnails. **Never use `JetBrains Mono` in video frames.**

## Living 2.5D cartographic engine

All map stages render through [geo-theaters.js](assets/map-kit/geo-theaters.js) (`Natural Earth` CC0 full-resolution coastlines & lakes), [cartography-kit.js](assets/map-kit/cartography-kit.js) (v4), and [unit-icons.js](assets/map-kit/unit-icons.js):

1. **Overscanned high-res base (`getOverscanBaseMapCanvas`):** Always render with `bleed: 0.45–0.52` and sharp `demScale: 0.55` directional `315°` DEM hillshade + subtle hypsometric elevation contours so coastlines, peninsulas, and mountain spines stay razor-sharp even at `2.0×` zoom and `0.72` 2.5D pitch tilt.
2. **Carved river networks (`drawRivers`):** Major rivers (Po, Tiber, Danube, Euphrates, Indus, Ofanto, etc.) are engraved inside the land clip so valleys and river crossings explain why armies marched where they did.
3. **Bathymetric Abyssal Sea (`#0A131C` -> `#122436` -> `#1E3C5C`):** Deep slate-navy ocean with 3-tier coastal bathymetry halos, subtle `4.5%` lat/lon hydrographic graticule, and continuously drifting sea currents.
4. **Living Lines (`drawLivingLine`):**
   - `assault`: Elevated shadow-casting 3D spline with dark obsidian casing, warm brass (`#D9A74A`) or faction core, and continuously flowing chevron pulses (`#FFF9E8`).
   - `frontline`: Organic pulsing territory push band clipped cleanly inside Natural Earth land.
   - `flank`: Tapered directional pincer ribbon with optional hoof-dust wake.
   - `maritime`: Animated dashed sea-lane stream paired with rowing sculpted war galleys and merchant vessels.
5. **Atmospheric unification:** Close every frame with a gentle radial vignette (`36–44%` corner depth) and deterministic `2–3%` organic film grain (`applyFilmGrain`) so map terrain, sculpted units, and cinema apertures share one cinematic optical plate.

## Five living stage modes and quota targets

Every long-form episode keeps **`85–95%`** of runtime grounded inside the living map (`macro-surge`, `theater-flow`, `battle-map-25d`, `cinema-aperture` pinned over live map, and `synthesis-map`). **Full-screen static oil paintings (`painterly-cutaway` > `3 s`) and separate off-map Blender sets (`diorama-3d`) are retired from this board.**

| Mode label | Target share | What fills the `1920 × 1080` stage | Camera & atmosphere |
| --- | --- | --- | --- |
| `macro-surge` | `~20%` | Continental/intercontinental living map (`1.0×–1.2×`) showing multi-vector expansion surges, trade networks, naval routes, and imperial frontlines breathing in real time. | High aerial glide · Cool Abyssal Slate |
| `theater-flow` | `~25%` | Regional theater (`1.2×–1.5×`) tracking campaigns across mountain passes, straits, and rivers with elevated chevron lines, sculpted armies, fleets, and fortifications. | Mid-altitude pan/bank · Cool Slate |
| `battle-map-25d` | `~20%` | Low-pitch 2.5D tactical plunge (`1.5×–2.1×`, `tiltY: 0.72–0.80`, `bank: ±2°–4°`) directly onto the living terrain where sculpted cohorts, cavalry flanks, and parabolic volley arcs clash live. | Steep 2.5D dive · **Warm Amber-Dusk shift** |
| `cinema-aperture` | `~25–30%` *(live map remains visible beneath `~40–50%` of screen)* | Full-bleed edge-to-edge lifted plate (`48–52%` width) tethered to a pinned coordinate—covering **4 reusable interior families**: (a) sloped geography/logistics diorama, (b) tactical battle encirclement valley, (c) `3–5 s` **Cool Mineral-Stone Eyewitness Source** luminance breath, and (d) maritime strait/harbor blockade. | Map slides aside (`~1.3×`) · Dark Cinema or **Cool Mineral Stone** |
| `synthesis-map` | `~5–8%` | Act VI pullback over the full theater stamping `1–2–3` clean brass synthesis pins with animated causal arcs connecting the decisive geographical drivers, closing on the opening landmark. | Smooth macro pullback · Abyssal Slate |

## Sculpted historical unit silhouettes

Every military, naval, economic, and political actor on the map or inside an aperture renders through [unit-icons.js](assets/map-kit/unit-icons.js) (`window.UnitIcons`) using **unmistakable physical silhouettes** shaded in **3-tone directional enamel (`315°` light highlight, rich muted midtone, deep shaded underside, grounded cast shadow)**:

- **Strict visual bans:** Zero abstract NATO `[X]` rectangles, zero vague circle-with-X tokens, zero flat emoji shapes, zero thick `#0B1117` black cartoon outlines, and zero round white dot-heads on figures.
- **12 canonical icons:** `warship` (classical galley/trireme with bronze ram, sweeping oars, wind-shaded linen sail, optional animated sea wake), `merchantShip` (cargo vessel with twin lateen sails), `blockade` (twin limestone harbor bastion towers linked by a forged iron boom chain), `infantry` (multi-rank curved scutum shield-wall, bronze helms, and tapered steel-tipped spears), `cavalry` (anatomically fluid galloping horse with shaded far legs, plumed visor helmet, streaming cloak, and pennant lance), `archers` (skirmish bowmen with drawn recurve bows and quiver arrows), `elephant` (war elephant with wooden howdah), `fortress` (sunlit/shaded limestone watchtower with crenellations and banner), `siege` (bronze bombard / siege engine on heavy timber carriage), `crown` (sculpted sovereign diadem), `wagon` (arched linen ox-drawn supply wagon with rotating spoked wheels), and `treasury` (stacked silver/gold trade ingots & ledger scroll).
- **Faction 3-tone ramps:** Built-in calibrated ramps for `rome`, `carthage`, `ottoman`, `byzantine`, `macedon`, `persia`, `mongol`, `venice`, and `neutral` so opposing armies distinguish instantly at a glance without neon saturation.

## Full-bleed cinema apertures and anti-slop discipline

Map-point popups exist to deepen geography, tactics, logistics, or primary-source evidence—never to turn a historical documentary into a SaaS analytics dashboard. Every aperture must obey six craft rules:

1. **Borderless full-bleed plate:** Render edge-to-edge interior artwork inside a sharp rectangular cinema frame (`0 px` radius) lifted off the map by a deep soft cast shadow (`rgba(2,6,12,0.86)`) and a subtle `1.5–2 px` top specular catchlight only. **No 4-sided UI border, no header bar, no footer bar, no left colored accent stripe, no glassmorphism blur card.**
2. **Real geometry, never dashboard widgets:** Express speed, logistics, and force ratios through **physical terrain and formation density** (e.g., cavalry sweeping up a real sloped Alpine ridge while an ox-drawn wagon crawls along a valley road below; six dense Roman cohorts squeezed inside a bowing crescent at Cannae; merchant vessels visibly turning back before a trireme patrol line)—never horizontal pill progress bars or 3-column KPI icon cards.
3. **Quiet editorial typography:** Sentence-case `Fraunces 600` title (bottom-left over a gentle dark scrim) paired at most with one `Plus Jakarta Sans 500` tabular-numeral metadata line. **Zero ALL-CAPS eyebrows, zero middle-dot separators (`·`), zero em-dash fragment headers, zero `JetBrains Mono` labels.**
4. **Cool Mineral-Stone Eyewitness Plates (`drawMineralEyewitnessInterior`):** Break dark-screen fatigue every `2–3` minutes with a `3–5 s` cool lithograph-stone aperture (`#EDF1F5` -> `#CFD8E0`, slate `#141E28` ink, subtle engraved compass arcs, Venetian crimson `#BA2836` highlight wash). **Never use warm-cream `#F4F1EA` + terracotta `#D97757` AI-slop palettes or fake masking tape.**
5. **Pin clarity and map visibility:** Keep `40–50%` of the live animated map visible alongside every aperture, connected cleanly by one pulsing warm-brass coordinate pin and curved Bezier tether.
6. **Zero stagnant holds (`motion.max_static_seconds: 2.5`):** Even during an aperture beat, camera parallax, river currents, marching columns, rowing wakes, dust drift, or highlighter sweeps remain continuously alive.

## Typography, chrome, audio, and YouTube thumbnail

- **Clean global visual master (`captionRegion: null`):** Never burn spoken narration subtitles into the `1920 × 1080` master. Keep on-screen text restrained (`1–2` active text groups per beat, `<= 8` words for map/aperture callouts, held `>= 0.5 s + 0.28 s × words`), and deliver timed English subtitles as sidecar `.srt` / `.vtt`.
- **Fixed board chrome (`data-board-chrome="true"`):**
  - `dateAnchor` (`[960, 1028]`): Quiet bottom-center `Fraunces 600` year/era anchor (`rgba(242,244,246,0.90)` with soft drop shadow, zero boxed pill container).
  - Never add slide counters (`01 / 06`), corner channel logos, or decorative HUD boxes.
- **Audio & voice-first loudness discipline (preserved from v3):**
  - **Narration:** Fish Audio **Documentary (UK)** (`c3958f083c2d407982263c77cfa831e3`, `s3-pro-free`, `2.30–2.55 wps`, forced word alignment).
  - **Mandatory per-stem LUFS calibration:** Pre-normalize VO to **`-14.5 LUFS`** (`TP <= -1.5 dBTP`, `highpass=f=75`, gentle `3.2 kHz +1.8 dB` presence) before mixing; pre-normalize every orchestral BGM segment (`boards/lines-of-power/assets/bgm/`) independently to **`-36.0` to `-38.0 LUFS`** (default `-37.0 LUFS`) with vocal-pocket EQ (`-3.5 dB @ 1.8 kHz`, `lowpass 6.5 kHz`) and sidechain ducking driven by normalized VO (`VO - BGM_ducked >= 20.0 dB` verified programmatically); calibrate SFX (`assets/sfx/`) `-14` to `-20 dB` below VO (peak accents `>= 8 dB` below VO); master via 2-pass EBU R128 loudnorm (`-14.0 LUFS`, `TP <= -1.0 dBTP`).
- **YouTube `16:9` High-CTR Thumbnail System (`1280 × 720`, 3-Slot Test & Compare):** Preserved from Revision 3—every long-form episode delivers **1 primary thumbnail (`exports/thumbnail.png`) plus 2 complementary A/B test variants (`exports/thumbnail-b.png`, `exports/thumbnail-c.png`)** using `Barlow Condensed 800` strictly for YouTube browse readability (`<= 4` words, zero verbatim title repetition, full-canvas radial scrims, clear of bottom-right `1110..1280 × 640..720` timestamp zone):
  1. **Primary (`exports/thumbnail.png`) — Option A (`Chiaroscuro Split · Gaze-Cued Commander × Glowing Map`):** Left brightened Prussian Sapphire Natural Earth DEM theater map (`#0F2540`) with luminous crimson territory, amber target beacon, and curved gold/white pincer arrows; right firelit historical portrait gazing left toward the flashpoint; bottom-left `#F5C542` rule + 2-line `<= 4`-word stakes hook. Reference: [thumb-A-chiaroscuro-split.png](assets/thumbnails/thumb-A-chiaroscuro-split.png).
  2. **Companion Variant B (`exports/thumbnail-b.png`) — Option B (`Cinema Event Poster · Curiosity Paradox`):** High-contrast decisive battle/turning-point artwork with one directional gold trajectory arrow and bold 2–4 word curiosity-paradox hook. Reference: [thumb-B-cinema-poster.png](assets/thumbnails/thumb-B-cinema-poster.png).
  3. **Companion Variant C (`exports/thumbnail-c.png`) — Option C (`Light Pattern-Interrupt · Ratio Clash`):** High-contrast light-ground map + numerical/underdog clash (`80,000 vs 7,000`) designed to hijack dark-mode YouTube grids (prefer Cool Mineral Stone `#E4E9EE` or crisp archival lithograph ground with Venetian crimson contrast). Reference: [thumb-C-vellum-interrupt.png](assets/thumbnails/thumb-C-vellum-interrupt.png).
