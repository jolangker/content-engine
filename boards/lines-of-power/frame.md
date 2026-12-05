---
name: Lines of Power
version: 1
status: draft
colors:
  ocean: "#0C0F14"
  oceanShelf: "#131820"
  reliefMid: "#5C5F63"
  reliefLight: "#73777C"
  reliefShadow: "#35373A"
  tacticalEarth: "#262E22"
  tacticalRidge: "#464033"
  frontier: "#F0F2F5"
  chronoBg: "#121417"
  chronoGold: "#ECC138"
  statGold: "#EFD98A"
  parchment: "#EBE2CC"
  imperialCrimson: "#C83443"
  imperialAmber: "#C5862D"
  maritimeCobalt: "#4072C0"
  dynasticViolet: "#834DA7"
  steppeTeal: "#48AB99"
  blockadeRed: "#E53935"
  thumbNavy: "#102846"
typography:
  chronometer: { fontFamily: Montserrat, fontWeight: 800, fontSize: 38px, letterSpacing: -0.03em }
  polityLabel: { fontFamily: Montserrat, fontWeight: 800, fontStyle: italic, letterSpacing: 0.06em }
  leaderRibbon: { fontFamily: Montserrat, fontWeight: 800, fontStyle: italic, fontSize: 22px, letterSpacing: 0.04em }
  duelStat: { fontFamily: Montserrat, fontWeight: 800, fontSize: 44px, letterSpacing: -0.02em }
  cardTitle: { fontFamily: Montserrat, fontWeight: 700, fontSize: 24px, letterSpacing: 0.01em }
  waterLabel: { fontFamily: Newsreader, fontWeight: 400, fontStyle: italic, letterSpacing: 0.28em }
spacing:
  frame: 1920x1080
  fps: 30
  captionRegion: null
  chronometerBox: [850, 968, 220, 58]
  locatorMiniMapBox: [56, 828, 280, 170]
components:
  chronometerPill: rounded dark capsule (#121417, 1.5px rgba(240,242,245,0.24) border) at bottom-center carrying active year/era in #ECC138, tagged data-board-chrome
  territoryWash: semi-transparent polity fill (alpha 0.68-0.78 multiply/tint) preserving underlying hillshade relief, framed by 2px #F0F2F5 border stroke and 45-degree two-color hatching for vassal/disputed zones
  duelCards: twin vertical commander cards (380x540px, 2px #D8BA6C gold border, faction-to-#0F0E0D gradient) flanking a central crossed-weapons medallion, showing hand-inked busts and uncertainty-qualified troop figures
  parchmentMedallion: circular #EBE2CC token (68-84px diameter, dark ink rim) carrying trade, fleet, treasury, or numbered 1-2-3 synthesis icons, optionally struck by a bold #E53935 blockade cross
  tacticalMiniMap: bottom-left locator frame (#121417 ground, 1.5px border, gold viewport box) active during tactical-zoom scenes, tagged data-board-chrome
---

# Shaded-relief command map (`16:9` global master)

## Cartographic medium

Treat the entire `1920 × 1080` canvas as a lit relief table inside a dark command room—never a flat vector political chart or a bright classroom atlas. Every scene is built from five physical layers in strict paint order:

1. **Obsidian sea (`#0C0F14`)** with a subtle `24–36 px` coastal shelf glow (`#131820`) so peninsulas, archipelagos, and straits read cleanly at full distance.
2. **Shaded neutral relief (`#5C5F63`)** lit from upper-left (`315°`), pairing `Natural Earth` coastlines, islands, and lakes with directional mountain ridge highlights (`#73777C`) and leeward valleys (`#35373A`). Uninvolved neighbors remain neutral grey so the eye locks immediately onto active belligerents.
3. **Translucent imperial washes** (`#C83443` crimson, `#C5862D` amber, `#4072C0` cobalt, `#834DA7` violet, `#48AB99` jade-teal) blended at `68–78%` density so mountain chains and river basins remain visible *through* the empire's color. Every active territory carries a crisp `2 px` off-white border (`#F0F2F5`); vassal states, partitioned zones, and contested frontiers use `45°` two-color diagonal hatching (`10 px` pitch).
4. **Tactical tokens and splines** drawn with a physical cartographer's hand via [cartography-kit.js](assets/map-kit/cartography-kit.js), [mark-making.js](assets/map-kit/mark-making.js), and [motion-kit.js](assets/map-kit/motion-kit.js): tapered curved campaign arrows (`#ECC138` gold or `#F0F2F5` white with `2.5 px` `#121417` casing), rotated `45°` diamond heraldic shields, `#EBE2CC` parchment medallions, and concentric pulsing gold target rings.
5. **Subtle `14%` radial corner vignette** (radial gradient only—never a full-screen linear gradient that bands under H.264) anchoring attention toward the active theater.

Use the bundled SIL OFL fonts under [assets/fonts](assets/fonts): [Montserrat-Variable.ttf](assets/fonts/Montserrat-Variable.ttf), [Montserrat-Italic-Variable.ttf](assets/fonts/Montserrat-Italic-Variable.ttf) ([license](assets/fonts/Montserrat-OFL.txt)), and [Newsreader-Italic.ttf](assets/fonts/Newsreader-Italic.ttf) ([license](assets/fonts/Newsreader-OFL.txt)).

## Five stage modes

Alternate deliberately among five framing modes so long-form episodes sustain spatial clarity and visual variety (`storyboard.max_same_shot_run: 4`):

| Shot label | What fills the `1920 × 1080` stage | Required anchors |
| --- | --- | --- |
| `macro-map` | Continental or intercontinental view establishing maximum imperial extent, long-distance trade routes, or the closing `1–2–3` causal synthesis. | Active empire spans `≥ 45%` of frame width; bottom-center chronometer pill active. |
| `theater-map` | Regional sea, frontier, or campaign corridor (`400–1,800 km` span) where borders shift, alliances flip, or parchment blockade medallions actuate. | Clear figure-ground contrast between neutral grey neighbors and `2–4` colored polities; chronometer pill active. |
| `tactical-zoom` | City, strait, fortress, or battlefield close-up (`2–60 km` span) rendered on darkened olive-earth satellite relief (`#262E22` / `#464033`) with unit blocks, siege chains, or portage routes. | Bottom-left `tacticalMiniMap` (`[56, 828, 280, 170]`, `data-board-chrome`) + chronometer pill active. |
| `portrait-map` | Vertical museum portrait frame (`[88, 170, 344, 600]`, `#121417` card, `2 px` `#D8BA6C` border) docked on the left with public-domain painting/sculpture, ruler name, and reign years while the map on the right (`x: 460–1860`) remains active. | Map side continues moving or pulsing; portrait holds `≥ 2.5 s`. |
| `duel-overlay` | Dimmed theater map (`45%` dark veil) behind twin symmetrical commander cards (`380 × 540 px` at `x: 510` and `x: 1030`, `y: 220`), separated by a `92 px` crossed-weapons medallion at `(960, 490)`. | Top faction banner/diamond emblem, hand-inked commander bust, and uncertainty-marked force count (`≈` / `–` / `+`) in `#EFD98A`. |
| `archival-cutaway` | Full-bleed `4–8 s` dramatic cutaway at major turning points using a high-resolution public-domain historical painting or chiaroscuro illustrated reconstruction with `2.5D` layered parallax and subtle Canvas smoke/mist. | Chronometer pill hidden during full-bleed cutaway; include subtle bottom-left `ILLUSTRATED RECONSTRUCTION` (`18 px`, `45%` white) whenever synthetic/reconstructed imagery is used. |

## Typography and labels

- **Clean global visual master (`captionRegion: null`):** Never burn spoken narration subtitles into the video frame. Every label on screen is cartographic or evidentiary English so a single `1920 × 1080` master serves global audiences and multi-language audio tracks. Deliver timed subtitles separately as `.srt` / `.vtt`.
- **Polity and region names:** `Montserrat 800 Italic` uppercase (`26–46 px` scaled to territory width, `#F0F2F5` fill with `0 2px 8px rgba(0,0,0,0.85)` shadow, `+0.06em` tracking).
- **Leader and city callout ribbons:** Compact `#F0F2F5` pill (`4 px` radius, `#121417` `Montserrat 800 Italic` `20–24 px` uppercase) docked beside a `45°` diamond portrait/heraldic token or city pin (`6 px` white ring + `#121417` core).
- **Seas, straits, and oceans:** `Newsreader Italic` uppercase (`22–30 px`, `rgba(220,228,240,0.42)`, `+0.28em` tracking) curved or set horizontally across open dark water (`AEGEAN SEA`, `BOSPHORUS`, `INDIAN OCEAN`).
- **Numbers and scholarly uncertainty:** Format thousands with thin/non-breaking spaces (`≈ 47 000`, `60 000 – 80 000`, `40 000+`) matching international cartographic practice. Keep on-screen text concise (`≤ 8 words` per label/callout) and hold every readable non-chrome label for at least `0.5 s + 0.28 s × words`.

## Fixed board chrome

Mark both persistent cartographic HUD elements with `data-board-chrome="true"` in DOM/HTML scenes so `dom_lint.py` recognizes them as intentional board chrome across consecutive scenes:

1. **Chronometer pill (`[850, 968, 220, 58]`):** Centered horizontally (`x = 960`), `54 px` clear of the bottom edge (`y = 968..1026`), `#121417` fill (`92%` alpha), `999 px` radius, `1.5 px` `rgba(240,242,245,0.24)` stroke, `0 10px 28px rgba(0,0,0,0.55)` shadow, displaying the active year or range (`1299`, `331 BC`, `1453`, `1721–1917`) in `Montserrat 800` `36–38 px` `#ECC138`.
2. **Tactical locator mini-map (`[56, 828, 280, 170]`):** Shown only in `tactical-zoom` scenes at bottom-left, framing the regional coastline in `#5C5F63` over `#0C0F14` with a bright `#ECC138` rectangle indicating the zoomed viewport.

Never add `01 / 06` slide counters, top-left tracked-caps chapter kickers, fake timecodes, or corner channel logos.

## Duel and portrait cards

- **Hand-inked commander busts (`MarkKit` ink & cel-wash):** Draw commanders in `3/4` heroic profile with crisp dark contour ink (`#141210`, `2.2–3.0 px`), warm skin tones, period-accurate headgear/armor (turbans, crested helmets, morions, crowns), and a curved chest vignette fading cleanly into the lower card gradient.
- **Card hierarchy:** Top `18%` holds the faction flag or `45°` diamond standard; middle `56%` holds the bust; bottom `26%` holds the troop strength or fleet count in `Montserrat 800` `42–46 px` `#EFD98A`.

## Motion and camera grammar

- **Immediate frame-0 map presence & radial surge:** Frame `0` already displays the populated heartland or crisis theater—never fade up from an empty black screen. Start visible spatial escalation (expanding frontier shockwave, radiating campaign splines, and dynamic camera pull-back/push) within `≤ 0.6 s`.
- **Kinetic war-room camera choreography:** Drive geographic scale shifts with purposeful whip-pans (`expo.out`), high-velocity cross-scale zoom-dives (`2.0× -> 1.0×` into tactical harbors/passes), subtle banking (`±0.6°`), and damped war-table micro-shake (`4–10 px`, `exp(-11.5t)`) locked to major siege/drum impacts. Hold steady only where precision reading demands it, and never chain `3` identical push-ins in a row.
- **Living battlefields & self-drawing mechanics:** Animate sea-wind currents across open water and subtle drifting war-room embers in active conflict acts. Advance campaign arrows along their centreline (`progress: 0 -> 1`), march stylized fleet/unit convoys along tactical portage or sea routes, fire ballistic artillery arcs with smoke puffs on besieged walls, and slam Commander Duel Cards from opposite flanks with a two-stage blade clash spark, live counting troop ranges, and a visual force-ratio bar.
- **Active cadence:** Trigger a concrete kinetic event (whip-pan, spline surge, shockwave lock, artillery volley, or counter roll) continuously so `longest_static_seconds` stays near `0 s` (contract ceiling `≤ 4.5 s`).

## Audio and sound design

- **Voice-led authority:** Calm, resonant English documentary narration (**George**, `JBFqnCBsd6RMkjVDRZzb`, `eleven_v4`) leads at `2.30–2.55 wps` (`-15.5` to `-13.0 LUFS` integrated mix, `≤ -0.5 dBTP`).
- **Dramatic historical orchestral score (`bgm: use`):** Full-bodied minor-key orchestral underscore (urgent spiccato strings ostinato, war timpani pulse, brooding brass swells) mixed audibly (`~ -9` to `-11 dB` under speech via smooth sidechain ducking) and swelling up (`-4` to `-6 dB`) across inter-act pauses, campaign surges, and battle climaxes.
- **Dense frame-locked historical & cartographic SFX (`sfx: use`):** Deep orchestral war-drum/timpani hits on major era locks, crisp mechanical ticks during rapid chronometer rewinds, cinematic risers into showdowns, steel blade clashes + bass impacts on Commander Duel Card slams, metallic harbor chain clanks, timber blockade stamps, and unmasked black-powder siege cannon booms on tactical assaults. Never use cartoon pops or comedic whooshes.

## YouTube thumbnail system

Deliver `exports/thumbnail.png` (`1920 × 1080` or `1280 × 720`) following the proven `@Kingsmap` browse-contrast formula:

- **Ocean:** Brightened deep Prussian navy (`#102846`—reserved strictly for `thumbnail.png`, never used inside video scenes) so the map pops against YouTube's dark-mode `#0F0F0F` feed.
- **Left two-thirds:** High-saturation empire territory (`#D92B3A` / `#F09C1F`), `3 px` white borders, `1–3` thick white curved expansion arrows with dark drop shadows, and `1` bold diamond faction shield.
- **Right third:** Large close-up historical ruler/commander portrait (`height ≥ 88%` of frame) looking toward the map.
- **Bottom-left headline (`2 lines`, `3–6 words` total):** `Montserrat 900` uppercase (`96–118 px`, heavy black drop shadow), pairing white setup words on line 1 with `#F5B81D` gold payoff emphasis on line 2 (e.g., `HOW DID ONE SIEGE` / `CHANGE THE WORLD?`).
