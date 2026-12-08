---
name: Lines of Power
version: 3
status: draft
colors:
  ocean: "#080C12"
  oceanShelf: "#132030"
  oceanShoal: "#1D3047"
  reliefMid: "#4A515B"
  reliefLight: "#768190"
  reliefShadow: "#252B33"
  obsidianDesk: "#11161E"
  vellum: "#ECE2CC"
  vellumShade: "#DFD2B6"
  ironGallInk: "#1C1915"
  inkMuted: "#4A3F32"
  prussianInk: "#2A4868"
  tacticalEarth: "#222B21"
  tacticalRidge: "#585641"
  limestone: "#DFD7C5"
  terracottaRoof: "#8E4A3A"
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
  chronicleQuote: { fontFamily: Newsreader, fontWeight: 600, fontStyle: italic, fontSize: 42px, letterSpacing: 0.0em }
  diagramHeadline: { fontFamily: Newsreader, fontWeight: 600, fontSize: 44px, letterSpacing: -0.01em }
  waterLabel: { fontFamily: Newsreader, fontWeight: 400, fontStyle: italic, letterSpacing: 0.28em }
spacing:
  frame: 1920x1080
  fps: 30
  captionRegion: null
  chronometerBox: [850, 968, 220, 58]
  locatorMiniMapBox: [56, 824, 296, 180]
components:
  chronometerPill: smoked-glass brass-bezel capsule (rgba(11,15,22,0.94), 1.6px rgba(232,185,58,0.54) rim) at bottom-center carrying active year/era in JetBrains Mono #E8B93A, tagged data-board-chrome (shown on map modes only; hidden on full-bleed cutaways, vellum plates, and 3D dioramas)
  territoryWash: satin semi-transparent polity fill (alpha 0.72-0.84 hard-light + tint) preserving sculpted DEM hillshade relief, framed by a subtle luminous inner border rim, crisp 2px #F3F6FA frontier stroke, and 45-degree hatching for vassal/contested zones
  duelWings: smoked-glass flank wing bezels (432x616px at x:68 and x:1420, y:176) preserving an open 920px center theater window, with circular brushed-brass commander medallions, JetBrains Mono epistemic force ranges, proportional strength bars, and a bottom force-ratio telemetry strip
  epistemicBadge: compact dark-slate telemetry stamp (rgba(11,15,22,0.88), 3px #E8B93A left rule, JetBrains Mono 500/700) surfacing scholarly range notes, coordinates, or illustrated-reconstruction disclosures without cluttering the map
  painterlyCutaway: full-bleed 16:9 eye-level chiaroscuro oil/archival painting staged in 2.5D depth parallax (background sky/landmark, midground architecture/crowd, foreground silhouette) with subtle drifting embers, atmospheric mist, and 1 restrained bottom-left brass-ruled anchor
  chroniclePlate: full-bleed aged laid-paper Warm Archival Vellum (#ECE2CC) folio with fine double border rules, subtle center crease shadow, left copperplate ink engraving medallion, right Newsreader Italic primary-source quote with animated vermilion ink highlight (#C43140), JetBrains Mono attribution, and embossed crimson wax seal
  systemDiagram: dual-tone off-map visual essay canvas—Warm Vellum (#ECE2CC) for graduated logistics/economy/scale comparisons with engraved ink silhouettes, or Obsidian Astrolabe Desk (#11161E) for brass-studded vellum charters, succession fracture trees, and institutional hierarchies
  diorama3D: selective low-angle 3D battle/fortress war-table diorama authored in Blender 5.2 LTS / Three.js PBR (matte limestone masonry, weathered timber, olive-bronze terrain terraces, dark cypress groves, specular water moat, volumetric crimson/brass miniature force tokens, ballistic brass trajectories, and floating vertical brass spatial pins)
  parchmentMedallion: circular #EAE0CA token (68-84px diameter, dark ink rim) carrying trade, fleet, treasury, or numbered 1-2-3 synthesis icons, optionally struck by a bold #E03B36 blockade cross
  tacticalMiniMap: bottom-left smoked-glass locator frame (rgba(11,15,22,0.94), 1.6px brass-tinted rim, coordinate header, bright #E8B93A viewport box) active during tactical-zoom scenes, tagged data-board-chrome
---

# Chiaroscuro Living Atlas — Hybrid Documentary Visual System (`16:9` global master, v3 draft)

## Dual-world visual philosophy

Revision 3 evolves **Lines of Power** from a map-dominated presentation into a **50/50 Hybrid Historical Documentary** combining the cartographic authority of v2 (*Obsidian Elevation*) with the cinematic human scale of *Epic History TV*, the analytical clarity of off-map editorial diagrams, and selective low-angle 3D war-table dioramas for climax battles.

All seven stage modes unify under **two complementary tonal worlds** bound by one typography trio (`Barlow Condensed`, `Newsreader`, `JetBrains Mono`) and one disciplined accent hierarchy (`#C43140` imperial crimson, `#E8B93A` brushed brass, `#2A4868` Prussian ink):

1. **Dark War-Room & Cinema (`#080C12` / `#11161E`):** Governs strategic DEM maps, smoked-glass commander wing duels, eye-level chiaroscuro oil cutaways, low-angle 3D battle dioramas, and institutional astrolabe desks.
2. **Warm Archival Vellum (`#ECE2CC` / `#DFD2B6`):** Governs primary-source Chronicle Plates and quantitative System Diagrams. Inserting Warm Vellum beats across Acts II–V acts as a deliberate **light-tonal palate cleanser** that breaks dark-screen fatigue across 10–22.5 minute runtimes while elevating epistemic credibility into a signature visual hook.

Use the bundled SIL OFL fonts under [assets/fonts](../../assets/fonts): `Barlow Condensed` (`600/700/800/800 Italic`), `JetBrains Mono` (`500/700` variable), and `Newsreader` (`400/600` upright & italic).

## Cartographic medium (`macro-map`, `theater-map`, `duel-overlay`)

Cartographic scenes preserve v2's six-layer **Obsidian Elevation** dark-room topographic craft via [geo-theaters.js](../../assets/map-kit/geo-theaters.js) (`Natural Earth` CC0 coastlines & lakes), [cartography-kit.js](../../assets/map-kit/cartography-kit.js), [mark-making.js](../../assets/map-kit/mark-making.js), and [motion-kit.js](../../assets/map-kit/motion-kit.js):

1. **Bathymetric obsidian sea (`#080C12` -> `#132030` -> `#1D3047`)** with faint hydrographic graticule hairlines (`4.5%` cool slate) and compass-rose water accents.
2. **Sculpted 315° DEM neutral relief (`#4A515B` / `#768190` / `#252B33`)** with subtle hypsometric elevation contours so mountain barriers read as physical constraints.
3. **Luminous satin imperial washes** (`#C43140` crimson, `#C7882C` amber, `#3C74C4` cobalt, `#824EB0` violet, `#3DA896` jade-teal) preserving DEM hillshade through `hard-light` + inner rim glow + crisp `2 px` `#F3F6FA` frontier border (`45°` hatching for contested/vassal zones).
4. **Tapered campaign splines, `45°` heraldic diamonds, and `#EAE0CA` parchment medallions** for routes, blockades, and Act VI `1–2–3` synthesis.
5. **Smoked-glass telemetry & flank wing bezels** (`432 × 616 px` at `x: 68` & `x: 1420`, keeping an open `920 px` center corridor) for decisive commander matchups with scholarly force ranges.
6. **Subtle `14–36%` radial corner vignette** (radial gradient only—never banded linear gradients).

## Seven stage modes and quota targets

Every long-form episode balances **~40–50% Cartographic** against **~50–60% Non-Cartographic** runtime (`storyboard.max_same_shot_run: 2`; maximum **3 consecutive overhead map scenes** counting `macro-map` and `theater-map` together):

| Rumpun | Shot label | Target share | What fills the `1920 × 1080` stage | Camera & tone |
| --- | --- | --- | --- | --- |
| Cartographic (`40–50%`) | `macro-map` | `~15%` | Continental/intercontinental DEM view for Act I peak hook, continental trade webs, and Act VI `1–2–3` synthesis/bookend. | Top-down · Dark (`chronoPill` active) |
| Cartographic | `theater-map` | `~20%` | Regional sea, corridor, or border theater (`400–1,800 km`) with shifting washes, campaign arrows, and blockade medallions. | Top-down · Dark (`chronoPill` active) |
| Cartographic | `portrait-map` / `duel-overlay` | `~10%` | Left-docked smoked-glass archival portrait (`[84, 168, 356, 610]`) or twin flank-docked Smoked-Glass Tactical Wing Bezels leaving an open `920 px` battlefield center. | Hybrid · Dark (`chronoPill` active) |
| Non-Cartographic (`50–60%`) | `painterly-cutaway` | `~22%` | Full-bleed eye-level chiaroscuro oil painting or public-domain museum artwork staged with 2.5D depth parallax, subtle drifting embers/mist/dust, and at most 1 bottom-left brass-ruled display anchor (`chronoPill` hidden). | Eye-level · Dark Chiaroscuro |
| Non-Cartographic | `chronicle-plate` | `~12%` | Full-bleed aged laid-paper **Warm Archival Vellum (`#ECE2CC`)** folio pairing a left-side copperplate engraving medallion with a right-side `Newsreader Italic` primary-source excerpt, animated vermilion ink highlight, `JetBrains Mono` citation, and embossed crimson wax seal (`chronoPill` hidden). | Flat Editorial · **Warm Vellum Light** |
| Non-Cartographic | `system-diagram` | `~12%` | Dedicated off-map explainer via [editorial-kit.js](assets/editorial-kit.js) for logistics speed, army ratios, treasury/inflation, technology, or succession trees—rendered on **Warm Vellum (`#ECE2CC`)** for quantitative/scale comparisons or **Obsidian Astrolabe Desk (`#11161E`)** with brass-studded vellum charters for political/institutional structures. | Flat / Isometric · **Dual-Tone** |
| Non-Cartographic | `diorama-3d` *(selective; minor battles may use `tactical-zoom`)* | `~8–10%` | **1–2 hero climax battle/fortress sets per episode** authored in headless Blender 5.2 LTS / Three.js PBR with low-angle banking camera over limestone walls, terraced terrain, moat/bridge, cypress groves, volumetric unit tokens, golden ballistic arcs, and vertical brass 3D spatial pins (`chronoPill` hidden). | Low-angle 3D · Dark Studio |

## 2.5D painterly cutaway and Warm Vellum editorial craft

- **`painterly-cutaway` treatment:** Source high-resolution public-domain historical paintings (Wikimedia Commons / museum collections) or bespoke chiaroscuro oil illustrations matching 19th-century European historical romanticism (deep indigo-obsidian shadows `#090D14`, warm ochre/crimson firelight `#C43140`/`#E8B93A`, visible canvas brushwork). Grade every cutaway through a consistent dark-warm shadow curve + `18–26%` radial vignette + subtle film grain so museum sources and bespoke illustrations sit seamlessly beside Obsidian DEM maps. Stage camera motion as slow `3–6%` parallax push/drift with optional foreground depth silhouette and sparse physical atmosphere (embers, mist, snow, rain—never decorative sparkles). Label synthetic reconstructions discreetly in bottom-left mono `[ILLUSTRATED RECONSTRUCTION]` (`15 px`, `rgba(243,246,250,0.68)`).
- **`chronicle-plate` & `system-diagram` treatment ([editorial-kit.js](assets/editorial-kit.js)):**
  - Ground Warm Vellum sheets with laid-paper horizontal fiber grain, soft warm edge darkening (`#ECE2CC` -> `#DFD2B6`), double hairline archival borders (`rgba(72,54,36,0.22)`), and a faint central book-fold crease.
  - Render engravings in iron-gall ink (`#1C1915`) with at most one spot-color vermilion highlight (`#C43140`); animate key phrases with an organic tapered ink highlighter stroke rather than blinking boxes.
  - Keep every off-map diagram clean and uncluttered: maximum **1–2 active text groups** per beat (`>= 28 px` readable body/figures at 1080p), letting proportional tracks, graduated rulers (`0–100 km`), engraved silhouettes, and brass-pinned vellum charters carry the argument without slide-deck bullet lists.

## Reusable 3D treatment (`diorama-3d`)

Applies to all selective hero climax battle/fortress sets (`1–2` sets per episode, each reusable across `3–4` camera angles for `40–60 s` of runtime) authored under [Three.js craft](../../.agents/skills/shortform-production/references/threejs.md) and [headless Blender 5.2 craft](../../.agents/skills/shortform-production/references/blender.md). Reference source & audited `.glb` kit live in [assets/3d/build_diorama_v3.py](assets/3d/build_diorama_v3.py) and [assets/3d/theodosian-breach.glb](assets/3d/theodosian-breach.glb).

| Decision | Reusable direction |
| --- | --- |
| Form | Real metric architectural diorama miniature (`1 unit = 1 m`, grounded at `y = 0`, board plinth width `~18–24 m` representing a `150–400 m` fortress/battlefield slice). Solid chamfered masonry blocks with recessed crenellations, arrow slits, stepped bastion towers, terracotta turret roofs, jagged breach openings with tumbled rubble piles, terraced hillside contours, and stylized conical cypress/woodland clusters. Zero paper-thin planes or un-beveled default boxes. |
| Materials | Physically separated matte-and-metal miniature finishes: weathered warm limestone (`#DFD7C5`, roughness `0.86`, subtle procedural stone-course bump, metalness `0.0`), aged terracotta roofs (`#8E4A3A`, roughness `0.82`), matte olive-bronze hill terrain (`#313B32` / `#434E3F`, roughness `0.90`), dark obsidian-teal specular moat water (`#1A3E54`, roughness `0.14`, IOR `1.33`), brushed brass siege markers/pins (`#E8B93A`, metalness `0.85`, roughness `0.28`), satin imperial faction enamel blocks (`#C43140` / `#3C74C4`, roughness `0.42`, metalness `0.08`), and localized warm emissive breach glow (`#F59A38`, emission strength `4.5`). |
| Light and depth | Dark studio void (`#0C1017`) with motivated 3-point + localized fire rig: `315°` upper-left warm-neutral key light (`Area`/`Sun`, crisp soft-edged shadows), cool slate sky fill (`#273852`) preserving shadow-side masonry legibility, subtle rear brass rim kicker separating stone silhouettes from the obsidian backdrop, and localized warm amber point light inside fortress breaches. Color management: Blender `AgX` (`AgX - Medium High Contrast`) or Three.js `AgXToneMapping` (`exposure: 1.0`, `SRGBColorSpace` output, single-pass). |
| Camera and movement | Low-angle perspective lens (`38–48 mm` equiv / `fov: 32°–38°`, pitch `18°–28°` above horizon—never top-down orthographic) executing one smooth deterministic camera move per shot (slow orbital bank `12°–22°`, low tracking glide along walls/bridges, or gentle push-in toward a breach). All motion is a pure function of HyperFrames timeline time `t` (`renderAtTime(t)` for Three.js Route A, or 30 fps Cycles/EEVEE frame sequences for Route B). |
| Finishing and annotations | Crisp clean miniature render with subtle vignette only (zero heavy bloom/haze that smears silhouettes). Composite minimal 2D vector overlays in screen/projected space: parabolic brass bombardment arcs (`#E8B93A`), impact shockwave rings, and at most **1–2 vertical brass 3D spatial leader pins** anchored clear of towers and action. Hide `chronoPill` during full-bleed `diorama-3d` scenes. Performance ceiling for Three.js Route A: `<= 150` draw calls, `<= 120,000` triangles per diorama `.glb` (meshopt + WebP `<= 1024 px`). |

## Typography, chrome, audio, and YouTube thumbnail

- **Clean global visual master (`captionRegion: null`):** Never burn spoken narration subtitles into the `1920 × 1080` master. Keep on-screen text restrained (`1–2` active text groups per beat, `<= 8` words for map/diagram callouts, held `>= 0.5 s + 0.28 s × words`), and deliver timed English subtitles as sidecar `.srt` / `.vtt`.
- **Fixed board chrome (`data-board-chrome="true"`):**
  1. `chronometerPill` (`[850, 968, 220, 58]`): Active on `macro-map`, `theater-map`, `portrait-map`, and `duel-overlay`; hidden on full-bleed `painterly-cutaway`, `chronicle-plate`, `system-diagram`, and `diorama-3d`.
  2. `tacticalMiniMap` (`[56, 824, 296, 180]`): Active only on 2.5D `tactical-zoom` scenes.
  Never add slide counters (`01 / 06`), corner channel logos, or decorative HUD frames.
- **Audio & voice-first loudness discipline (preserved from v2):**
  - **Narration:** Fish Audio **Documentary (UK)** (`c3958f083c2d407982263c77cfa831e3`, `s3-pro-free`, `2.30–2.55 wps`, Wav2Vec2 CTC forced word alignment).
  - **Mandatory per-stem LUFS calibration:** Pre-normalize VO to **`-14.5 LUFS`** (`TP <= -1.5 dBTP`, `highpass=f=75`, gentle `3.2 kHz +1.8 dB` presence) before mixing; pre-normalize every orchestral BGM segment (`boards/lines-of-power/assets/bgm/`) independently to **`-36.0` to `-38.0 LUFS`** (default `-37.0 LUFS`) with vocal-pocket EQ (`-3.5 dB @ 1.8 kHz`, `lowpass 6.5 kHz`) and sidechain ducking driven by normalized VO (`VO - BGM_ducked >= 20.0 dB` verified programmatically); calibrate SFX (`assets/sfx/`, including `map-unfold.mp3` for vellum sheet wipes and `cannon-siege.mp3` for 3D bombard impacts) `-14` to `-20 dB` below VO (peak accents `>= 8 dB` below VO); master via 2-pass EBU R128 loudnorm (`-14.0 LUFS`, `TP <= -1.0 dBTP`).
- **YouTube `16:9` High-CTR Thumbnail System (`1280 × 720`, 3-Slot Test & Compare):** Every long-form episode delivers **1 primary thumbnail (`exports/thumbnail.png`) plus 2 complementary A/B test variants (`exports/thumbnail-b.png`, `exports/thumbnail-c.png`)** engineered for YouTube Studio *Test & Compare*. All three obey strict browse-CTR rules: **`<= 4` words** (`max_cover_words: 4`), **zero verbatim title repetition** (hook states stakes, paradox, or force ratio rather than repeating the empire name), **full-canvas radial scrims** (`fillRect(0, 0, W, H)` so no clipped gradient bands appear), and total clearance of YouTube's bottom-right timestamp badge (`1110..1280 × 640..720`). Approved reference sheet: [assets/thumbnails/thumbnail-contact-sheet.png](assets/thumbnails/thumbnail-contact-sheet.png) ([source](assets/thumbnails/draft-thumbs.html)):
  1. **Primary (`exports/thumbnail.png`) — Option A (`Chiaroscuro Split · Gaze-Cued Commander × Glowing Map`):** Left half uses a brightened Prussian Sapphire Natural Earth DEM theater map (`#0F2540` lift, thumbnail-only) with luminous crimson territory (`#D82638`), a blazing amber target beacon on the focal flashpoint, and crisp curved gold & white pincer arrows drawn above the scrim. Right half seamlessly fuses a firelit Rembrandt/Bellini-grade historical oil portrait (`height >= 100%`) whose **eyes gaze intently left toward the map flashpoint** (*gaze cueing*), linked across the seam by warm siege firelight and subtle floating embers. Bottom-left anchors a `#F5C542` brass rule and bold 2-line `Barlow Condensed 800` uppercase stakes hook (`WHITE` setup + `#F5C542` gold payoff, e.g., `1,000 YEARS` / `SHATTERED`). Reference: [thumb-A-chiaroscuro-split.png](assets/thumbnails/thumb-A-chiaroscuro-split.png).
  2. **Companion Variant B (`exports/thumbnail-b.png`) — Option B (`Cinema Event Poster · Curiosity Paradox`):** Full-bleed high-contrast chiaroscuro oil painting of the episode's decisive battle, weapon, or turning point with boosted fiery focal warmth, one unmistakable curved gold trajectory/directional arrow connecting cause to impact, and a massive upper-left 2–4 word curiosity-paradox headline (`WHITE` + `#F5C542`, e.g., `ONE SHOT` / `ENDED ROME`) to maximize broad-audience browse CTR. Reference: [thumb-B-cinema-poster.png](assets/thumbnails/thumb-B-cinema-poster.png).
  3. **Companion Variant C (`exports/thumbnail-c.png`) — Option C (`Warm Vellum Pattern-Interrupt · Ratio Clash`):** Light-mode feed hijacker built on bright Warm Archival Vellum (`#F2E7CF`) with a lithographed ink-and-crimson Natural Earth map, embossed crimson year wax seal, brushed-brass diagonal divider cutting into the dark firelit commander portrait on the right, and massive crimson-vs-ink numerical or underdog contrast bottom-left (`80,000 vs 7,000`) that leaps out of dark-mode YouTube grids. Reference: [thumb-C-vellum-interrupt.png](assets/thumbnails/thumb-C-vellum-interrupt.png).
  4. **Optional Siege/Engineering Swap — Option D (`3D Tactical Diorama`):** For fortification, siege, or military-engineering episodes, Variant B or C may substitute a zoomed Cycles PBR 3D diorama thumbnail with lifted sapphire rim lighting behind silhouettes, glowing target reticle, pixel-locked ballistic strike arrow from weapon to target, and 2–3 word mystery hook (`THE WEAK` / `SPOT`). Reference: [thumb-D-3d-diorama.png](assets/thumbnails/thumb-D-3d-diorama.png).
