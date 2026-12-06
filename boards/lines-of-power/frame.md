---
name: Lines of Power
version: 2
status: approved
colors:
  ocean: "#080C12"
  oceanShelf: "#132030"
  oceanShoal: "#1D3047"
  reliefMid: "#4A515B"
  reliefLight: "#768190"
  reliefShadow: "#252B33"
  tacticalEarth: "#222B21"
  tacticalRidge: "#585641"
  frontier: "#F3F6FA"
  chronoBg: "#0B0F16"
  chronoGold: "#E8B93A"
  statGold: "#F2D785"
  parchment: "#EAE0CA"
  imperialCrimson: "#C43140"
  imperialAmber: "#C7882C"
  maritimeCobalt: "#3C74C4"
  dynasticViolet: "#824EB0"
  steppeTeal: "#3DA896"
  blockadeRed: "#E03B36"
  thumbNavy: "#0F2744"
typography:
  chronometer: { fontFamily: "JetBrains Mono", fontWeight: 700, fontSize: 34px, letterSpacing: 0.02em }
  polityLabel: { fontFamily: "Barlow Condensed", fontWeight: 800, fontStyle: italic, letterSpacing: 0.05em }
  leaderRibbon: { fontFamily: "Barlow Condensed", fontWeight: 800, fontSize: 24px, letterSpacing: 0.04em }
  duelStat: { fontFamily: "JetBrains Mono", fontWeight: 700, fontSize: 32px, letterSpacing: -0.02em }
  epistemicTag: { fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: 15px, letterSpacing: 0.06em }
  cardTitle: { fontFamily: "Barlow Condensed", fontWeight: 800, fontSize: 30px, letterSpacing: 0.03em }
  waterLabel: { fontFamily: Newsreader, fontWeight: 400, fontStyle: italic, letterSpacing: 0.28em }
spacing:
  frame: 1920x1080
  fps: 30
  captionRegion: null
  chronometerBox: [850, 968, 220, 58]
  locatorMiniMapBox: [56, 824, 296, 180]
components:
  chronometerPill: smoked-glass brass-bezel capsule (rgba(11,15,22,0.94), 1.6px rgba(232,185,58,0.54) rim) at bottom-center carrying active year/era in JetBrains Mono #E8B93A, tagged data-board-chrome
  territoryWash: satin semi-transparent polity fill (alpha 0.72-0.84 hard-light + tint) preserving sculpted DEM hillshade relief, framed by a subtle luminous inner border rim, crisp 2px #F3F6FA frontier stroke, and 45-degree hatching for vassal/contested zones
  duelWings: smoked-glass flank wing bezels (432x616px at x:68 and x:1420, y:176) preserving an open 920px center theater window, with circular brushed-brass commander medallions, JetBrains Mono epistemic force ranges, proportional strength bars, and a bottom force-ratio telemetry strip
  epistemicBadge: compact dark-slate telemetry stamp (rgba(11,15,22,0.88), 3px #E8B93A left rule, JetBrains Mono 500/700) surfacing scholarly range notes, coordinates, or illustrated-reconstruction disclosures without cluttering the map
  tacticalDiorama: elevated 2.5D/3D topographic war-table close-up with stepped hypsometric contour bands, crenellated fortification walls casting directional shadows, volumetric miniature unit/fleet tokens, and vertical brass 3D spatial leader pins anchoring floating callout plaques
  parchmentMedallion: circular #EAE0CA token (68-84px diameter, dark ink rim) carrying trade, fleet, treasury, or numbered 1-2-3 synthesis icons, optionally struck by a bold #E03B36 blockade cross
  tacticalMiniMap: bottom-left smoked-glass locator frame (rgba(11,15,22,0.94), 1.6px brass-tinted rim, coordinate header, bright #E8B93A viewport box) active during tactical-zoom scenes, tagged data-board-chrome
---

# Obsidian Elevation — Shaded-Relief DEM & Tactical Diorama (`16:9` global master, v2)

## Cartographic medium

Treat the `1920 × 1080` canvas as a precision dark-room topographic command table—combining deep bathymetric obsidian seas, crisp sculpted DEM hillshade relief, smoked-glass tactical telemetry, and elevated `2.5D/3D` tactical dioramas for decisive battles. Every map scene is built from six physical layers in strict paint order:

1. **Bathymetric obsidian sea (`#080C12`)** stepped outward from coastlines in three crisp depth shelves (`#1D3047` coastal shoal -> `#132030` continental shelf -> `#080C12` abyss) overlaid with ultra-faint hydrographic graticule hairlines (`4.5%` cool slate) and subtle drifting sea currents.
2. **Sculpted DEM neutral relief (`#4A515B`)** lit from upper-left (`315°`), pairing `Natural Earth` coastlines, islands, and lakes with high-definition directional mountain ridge carving (`#768190` lit windward crests, `#252B33` leeward valleys) and subtle hypsometric elevation contour rings (`5%` white) so mountain barriers (Alps, Taurus, Balkans, Caucasus, Zagros, Barisan) read as physical obstacles rather than flat grain.
3. **Luminous satin imperial washes** (`#C43140` crimson, `#C7882C` amber, `#3C74C4` cobalt, `#824EB0` violet, `#3DA896` jade-teal) blended via `hard-light` + satin tint so mountain spines remain legible *through* the polity color. Each active territory carries a soft luminous inner rim glow plus a crisp `2 px` `#F3F6FA` frontier border; vassal states and contested zones use `45°` two-color diagonal hatching.
4. **Tactical splines, medallions, and spatial pins** rendered via [cartography-kit.js](assets/map-kit/cartography-kit.js), [mark-making.js](assets/map-kit/mark-making.js), and [motion-kit.js](assets/map-kit/motion-kit.js): tapered curved campaign arrows (`#E8B93A` brass gold or `#F3F6FA` white with `#0B0F16` casing), rotated `45°` diamond heraldic standards, `#EAE0CA` parchment blockade/synthesis medallions, and vertical brass spatial leader pins on tactical close-ups.
5. **Epistemic telemetry & smoked-glass overlays:** Clean `JetBrains Mono` coordinate stamps (`41°01'N · 28°58'E`), `[EST. · SCHOLARLY RANGE]` tags, and force-ratio bars that make historical uncertainty and geographic scale visibly part of the board's signature aesthetic.
6. **Subtle `14–36%` radial corner vignette** (radial gradient only—never a full-screen linear gradient that bands under H.264) focusing the viewer's eye on the active theater.

Use the bundled SIL OFL fonts under [assets/fonts](assets/fonts): [BarlowCondensed-SemiBold.ttf](assets/fonts/BarlowCondensed-SemiBold.ttf), [BarlowCondensed-Bold.ttf](assets/fonts/BarlowCondensed-Bold.ttf), [BarlowCondensed-ExtraBold.ttf](assets/fonts/BarlowCondensed-ExtraBold.ttf), [BarlowCondensed-ExtraBoldItalic.ttf](assets/fonts/BarlowCondensed-ExtraBoldItalic.ttf) ([license](assets/fonts/BarlowCondensed-OFL.txt)), [JetBrainsMono-Variable.ttf](assets/fonts/JetBrainsMono-Variable.ttf) ([license](assets/fonts/JetBrainsMono-OFL.txt)), and [Newsreader.ttf](assets/fonts/Newsreader.ttf) / [Newsreader-Italic.ttf](assets/fonts/Newsreader-Italic.ttf) ([license](assets/fonts/Newsreader-OFL.txt)).

## Six stage modes

Alternate deliberately among six framing modes so long-form episodes sustain spatial clarity and visual variety (`storyboard.max_same_shot_run: 4`):

| Shot label | What fills the `1920 × 1080` stage | Required anchors |
| --- | --- | --- |
| `macro-map` | Continental or intercontinental DEM view establishing peak reach, maritime choke-points, or the closing `1–2–3` causal synthesis. | Active empire spans `≥ 45%` of frame width; bottom-center brass-bezel chronometer pill active. |
| `theater-map` | Regional sea, frontier, or campaign corridor (`400–1,800 km` span) where borders shift, alliances flip, or parchment blockade medallions actuate. | Clear contrast between neutral slate DEM neighbors and `2–4` colored polities; optional corner epistemic/coordinate telemetry stamp; chronometer pill active. |
| `tactical-zoom` | Elevated `2.5D/3D` topographic war-table close-up (`2–60 km` span) over olive-bronze hypsometric contour terrain (`#222B21` / `#585641`) with bathymetric harbor channels, shadowed architectural fortifications, volumetric unit/ship tokens, and floating brass spatial leader pins. | Bottom-left smoked-glass `tacticalMiniMap` (`[56, 824, 296, 180]`, `data-board-chrome`) + chronometer pill active. |
| `portrait-map` | Vertical smoked-glass archival portrait frame (`[84, 168, 356, 610]`, `#0B0F16` card, `1.6 px` `#E8B93A` brass rim, `[SOURCE / ERA]` mono footer) docked on the left while the DEM map on the right (`x: 470–1860`) remains live. | Map side continues moving or pulsing; portrait holds `≥ 2.5 s`. |
| `duel-overlay` | Left & right **Smoked-Glass Tactical Wing Bezels** (`432 × 616 px` at `x: 68` and `x: 1420`, `y: 176`) framing an open `920 px` illuminated center battlefield corridor—never covering the active strait or city—paired with a center clash reticle and a lower `Force-Ratio Telemetry Strip`. | Top faction bar + `45°` heraldic crest, tight-cropped circular brass portrait medallion, `Barlow Condensed 800` commander name, `JetBrains Mono 700` uncertainty-qualified force count (`≈` / `–` / `+`), individual strength bar, and `[EST. · SCHOLARLY RANGE]` badge. |
| `archival-cutaway` | Full-bleed `4–8 s` dramatic cutaway at major turning points using a public-domain historical painting or chiaroscuro illustrated reconstruction with `2.5D` layered parallax and subtle atmospheric embers/mist. | Chronometer pill hidden during full-bleed cutaway; bottom-left mono epistemic tag `[ILLUSTRATED RECONSTRUCTION]` (`15 px`, `rgba(243,246,250,0.68)`) whenever reconstructed art is shown. |

## Reusable 2.5D/3D tactical diorama rules

When a `tactical-zoom` scene is authored in `2.5D` Canvas relief (default for rapid episode production) or upgraded to real-time `Three.js` / headless `Blender` DEM (for flagship hero battles per `shortform-production/references/threejs.md`), preserve these shared spatial craft rules:

| Decision | Reusable direction |
| --- | --- |
| Form | Stepped hypsometric elevation contours (`20 m` / `40 m` / `60 m` visual bands) with extruded architectural fortification walls, bastions, and miniature volumetric fleet/regiment tokens rather than flat 2D icons. |
| Materials | Matte olive-bronze hill terrain (`#222B21` -> `#585641`), limestone fortification masonry (`#C8C0AE`), deep bathymetric harbor water (`#08111A` -> `#1C3448`), crimson-and-brass miniature tokens (`#C43140` / `#E8B93A`). |
| Light and depth | Consistent `315°` upper-left key light casting crisp southeast ground shadows (`rgba(4,7,12,0.62)`) beneath walls, bastions, timber tracks, and marching ship/army blocks. |
| Camera and movement | High-velocity cross-scale zoom-dive into the harbor/pass, smooth tracking glide along the decisive maneuver (`±0.5°` subtle bank), and damped war-table micro-shake on artillery impacts. |
| Finishing and annotations | Floating smoked-glass callout plaques anchored to exact terrain coordinates via vertical `#E8B93A` brass spatial leader pins (keeping the terrain immediately under the action uncluttered); `data-board-chrome` bottom-left locator mini-map and bottom-center chronometer remain clear of callout pins. |

## Typography and labels

- **Clean global visual master (`captionRegion: null`):** Never burn spoken narration subtitles into the video frame. Every label on screen is concise cartographic or evidentiary English; deliver timed subtitles separately as `.srt` / `.vtt`.
- **Polity and region names:** `Barlow Condensed 800 Italic` uppercase (`28–48 px` scaled to territory width, `#F3F6FA` fill with tight dark halo shadow, `+0.05em` tracking).
- **Leader and city callout ribbons:** Compact smoked-glass dark pill (`rgba(11,15,22,0.92)`, `1.4 px` brass rim, `#E8B93A` or `#F3F6FA` `Barlow Condensed 800` `22–26 px` uppercase) or crisp off-white contrast pill beside a `45°` heraldic diamond or city pin.
- **Seas, straits, and oceans:** `Newsreader Italic` uppercase (`22–28 px`, `rgba(195,214,236,0.44)`, `+0.28em` tracking) across dark bathymetric water.
- **Numbers, coordinates, and epistemic tags:** `JetBrains Mono 500/700` (`tabular-nums`), formatting thousands with thin/non-breaking spaces (`≈ 60 000 – 80 000`, `≈ 7 000 – 8 000`, `40 000+`). Keep non-chrome labels concise (`≤ 8 words`) and hold every readable label for at least `0.5 s + 0.28 s × words`.

## Fixed board chrome

Mark both persistent cartographic HUD elements with `data-board-chrome="true"` in DOM/HTML scenes:

1. **Smoked-Glass Brass Chronometer Pill (`[850, 968, 220, 58]`):** Centered horizontally (`x = 960`), `54 px` clear of the bottom edge (`y = 968..1026`), `rgba(11, 15, 22, 0.94)` fill, `999 px` radius, `1.6 px` `rgba(232, 185, 58, 0.54)` rim, displaying the active year or date (`1299`, `331 BC`, `1453`, `22 APR 1453`) in `JetBrains Mono 700` `32–34 px` `#E8B93A`.
2. **Smoked-Glass Tactical Locator Mini-Map (`[56, 824, 296, 180]`):** Shown only in `tactical-zoom` scenes at bottom-left, framed with a compact `JetBrains Mono` coordinate header bar (`41°01'N · 28°58'E`), `1.6 px` brass-tinted rim, regional DEM coastline, and bright `#E8B93A` viewport rectangle.

Never add `01 / 06` slide counters, fake timecodes, or corner channel logos.

## Motion, audio, and YouTube thumbnail system

- **Motion & camera grammar:** Preserves v1's zero-static kinetic war-room choreography (immediate Frame-0 map presence, radial expansion surge within `≤ 0.6 s`, banked whip-pans, ballistic artillery volleys, marching 2.5D galley/unit convoys, and damped war-table impact shake), enhanced with **flank-docked smoked-glass wing bezel slams** (preserving the open live battlefield center) and **vertical spatial pin pops** on tactical dioramas.
- **Audio & sound design:** Authoritative mature British documentary narration via **Fish Audio** (**Documentary (UK)**, `c3958f083c2d407982263c77cfa831e3`, `s3-pro-free`, `2.30–2.55 wps`, paired with `align_narration.py` forced word alignment), mixed at `-15.5` to `-13.0 LUFS` (`≤ -0.5 dBTP`) over the board's reusable 6-act orchestral BGM pool (`assets/bgm/`: `bgm-baseline-tension.mp3`, `bgm-campaign-march.mp3`, `bgm-siege-climax.mp3`, `bgm-clash-attrition.mp3`, `bgm-decline-elegy.mp3`, `bgm-causal-synthesis.mp3`, `bgm-imperial-siege.mp3`) and 20-cue historical/cartographic SFX kit (`assets/sfx/`, documented with raw loudness measurements and licenses in `assets/sfx/CREDITS.md`).
- **Voice-first audio mixing discipline (mandatory calibrated stem levels):** Fish Audio `Documentary (UK)` outputs raw narration far quieter (`≈ -27.5 LUFS`) than the board's orchestral BGM tracks (`-11.1` to `-18.7 LUFS`, with `bgm-clash-attrition.mp3` peaking at `-11.1 LUFS`). **Never mix BGM with raw fixed dB attenuation (`volume=-13dB`) without per-stem loudness normalization**, or BGM will equal or drown out the voiceover. Every production mix (`video/audio/mix.py`) MUST enforce:
  1. **Pre-normalize VO stem first:** Normalize narration to **`-14.5 LUFS`** (`TP ≤ -1.5 dBTP`, `highpass=f=75`, gentle presence `equalizer=f=3200:t=q:w=1.2:g=1.8`) *before* blending or sidechain keying.
  2. **Pre-normalize every BGM segment individually:** Normalize each BGM track segment independently to **`-36.0` to `-38.0 LUFS`** (default target **`-37.0 LUFS`** — already `~22.5 dB` below VO before ducking), apply vocal-pocket EQ (`equalizer=f=1800:t=q:w=0.9:g=-3.5,lowpass=f=6500`) so orchestral brass/strings stay out of spoken consonant frequencies, and keep chapter-pause swells capped at `≤ -34.0 LUFS`.
  3. **Sidechain ducking driven by normalized VO:** Duck the pre-leveled BGM bed beneath the `-14.5 LUFS` VO (`sidechaincompress=threshold=0.015:ratio=5.0:attack=20:release=350:level_sc=1.0:makeup=1.0`), yielding **`≥ 22–26 dB` net VO-over-BGM headroom** during speech so music remains a subtle atmospheric underscore and never competes with narration.
  4. **Restrained SFX headroom:** Calibrate placed SFX against the `-14.5 LUFS` VO so routine map/transition cues sit `-14` to `-20 dB` below VO (`≈ -28` to `-34 LUFS`) and peak battle/siege accents stay `≥ 8 dB` below VO (`≈ -22` to `-24 LUFS`), placed in breaths or on low-masking beats.
  5. **Mandatory loudness & listening verification:** Assert `vo_stem_lufs - bgm_ducked_lufs >= 20.0 dB` programmatically inside `mix.py` before final 2-pass EBU R128 loudnorm (`I=-14.0 LUFS`, `TP=-1.2 dBTP`), and natively listen to at least three rendered excerpts—including Act I hook and the loudest climax BGM (`bgm-clash-attrition.mp3` / `bgm-siege-climax.mp3`)—to confirm the narrator is effortlessly clear.
- **YouTube `16:9` browse thumbnail (`exports/thumbnail.png`):** Brightened deep Prussian navy ocean (`#0F2744`, strictly reserved for `thumbnail.png`), sculpted high-contrast DEM relief, luminous crimson territory (`#D92B3A`) with `3 px` white borders and clean curved white arrows, right-third Venetian-style historical oil portrait (`height ≥ 92%`), and a bold bottom-left two-line `Barlow Condensed 800` uppercase headline (`WHITE` setup line 1 + `#F2BC2B` gold payoff line 2) anchored by a crisp `#E8B93A` top bar and `JetBrains Mono` year stamp.
