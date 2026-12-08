# Lines of Power — Editorial Framework (`v3` approved · Kinetic Obsidian 2.5D)

## Audience and purpose

**Lines of Power** (`lines-of-power`) is an international, English-first (`lang: "en"`) horizontal long-form (`16:9`, `10–22.5 minutes`) historical documentary board built around a **living, map-dominated 2.5D visual world** where geopolitical lines, sculpted armies, fleets, and borderless point-anchored cinema apertures keep every minute kinetically alive.

- **Target audience (viewer portrait):** Globally minded English-speaking viewers (`18–54`) across North America, the UK, Europe, Australia, and international YouTube who watch *Kings and Generals*, *RealLifeLore*, *Epic History TV*, and `@Kingsmap`—viewers who come specifically for **geographic cause-and-effect on a living map**, love watching borders surge and battles play out directly across terrain, and tune out when a video stalls on long static illustrations or cluttered dashboard slides.
- **Intended audience experience:** Watching one unbroken, airborne 2.5D atlas where **`85–95%`** of runtime stays physically grounded on the living map—flowing elevated campaign lines, breathing territory surges, unmistakable sculpted miniature ships and armies clashing directly on tilted terrain, and crisp borderless cinema apertures lifting out of key map points to reveal mountain passes, tactical encirclements, maritime blockades, and brief cool mineral-stone primary-source quotes without ever cutting the viewer away from geography.

## Content pillars

Every episode belongs to one of three global pillars:

1. **Rise & Collapse of Empires:** Full-arc imperial biographies connecting geography, institutions, economy, and succession fractures *(e.g., Ottoman Empire `1299–1922`, Mongol Empire `1206–1368`, Roman Republic to Empire, Portuguese Maritime Empire, Majapahit & the Global Spice Web)*.
2. **Decisive Campaigns & Geographic Choke-Points:** Focused military and logistical campaigns where terrain, mountain passes, straits, siegecraft, and encirclements overturned numerical odds *(e.g., Hannibal's Alpine & Italian Campaign `218–202 BC`, Fall of Constantinople `1453`, Alexander's Campaign `334–323 BC`, Siege of Vienna `1683`)*.
3. **Where Modern Borders Came From:** Multi-century territorial and diplomatic transformations explaining present-day frontiers and maritime corridors *(e.g., Partition of Africa `1884–1914`, Remaking of the Middle East `1914–1923`, Post-1918 European Settlement)*.

## Six-act causal structure

Every episode runs as **one continuous chronological journey across the living map**, organized into six recurring causal acts that alternate camera altitude, atmospheric temperature, and map-anchored cinema apertures:

| Act | Target Share | Story Job & Living-Map Staging |
| --- | --- | --- |
| **Act I — Paradox Hook & Dual Thesis** | `~6–8%` (`00:00–00:55`) | Open directly on a live, moving `macro-surge` peak map (flowing assault arcs + naval patrols within `<= 0.6 s`), plunge briefly into a `battle-map-25d` crisis glimpse, pose the **dual causal question** (*how it expanded/won* + *why it fell/shifted*), and glide back to the starting baseline. |
| **Act II — Geographic Bottleneck & Structural Baseline** | `~14–16%` (`00:55–03:20`) | Anchor the physical constraint (mountain pass, sea strait, taxed corridor, frontier river) on `theater-flow`, then open a pinned **Geography/Logistics `cinema-aperture`** (real sloped terrain or maritime strait showing speed, supply, or choke-point ratios—never a flat bar chart) before expansion begins. |
| **Act III — Breakthrough Wave, Maneuver & Eyewitness Evidence** | `~24–28%` (`03:20–07:45`) | Drive campaign expansion with shadow-casting elevated `drawLivingLine` vectors, sculpted cavalry/infantry/galley columns on `theater-flow`, at least one `battle-map-25d` clash, and a crisp `3–5 s` **Cool Mineral-Stone Eyewitness `cinema-aperture`** grounding the turning point in a primary chronicle while the map remains alive beneath. |
| **Act IV — Decisive Climax Clash & Peak Reach** | `~22–26%` (`07:45–11:45`) | Dive and bank into **`battle-map-25d`** under a warm amber-dusk light shift so sculpted cohorts, cavalry wings, and parabolic volley arcs collide directly on the 2.5D terrain; slide open a full-bleed **Tactical Battle `cinema-aperture`** showing formation density and encirclement geometry, then pull back to peak `macro-surge` reach while exposing the hidden structural cost. |
| **Act V — Shock, Maritime/Supply Fracture & Reversal** | `~16–20%` (`11:45–14:45`) | Stage imperial overstretch and collapse directly on the living map: retreating frontlines, severed maritime trade lanes via **Maritime Blockade `cinema-aperture`**, splintering provinces, and a `3–5 s` Cool Mineral-Stone eyewitness quote from the collapsing era. |
| **Act VI — Numbered `1–2–3` Causal Synthesis & Circular Bookend** | `~8–10%` (`14:45–16:30+`) | Pull back to `synthesis-map` and anchor **three (or four) clean brass synthesis markers (`1`, `2`, `3`)** linked by animated causal arcs across the theater, closing with a **circular geographic bookend** returning smoothly to the opening pass, strait, or capital—followed optionally by one genuine historical judgment question, never a hard "like and subscribe" pitch. |

## Map-dominated pacing and visual variety

Revision 4 replaces v3's 50/50 off-map cutaway rule with **map-native kinetic discipline** so the viewer never experiences static-painting drag or monotonous flat maps:

1. **Map-dominated screen presence (`85–95%` living map):** Keep the continuous 2.5D cartographic world live on screen for **`85–95%`** of runtime (`macro-surge`, `theater-flow`, `battle-map-25d`, `synthesis-map`, plus `cinema-aperture` beats where `40–50%` of the live map remains active beside the lifted plate). **Retire full-screen static paintings (`painterly-cutaway` > `3 s`) and separate off-map Blender sets (`diorama-3d`).**
2. **Continuous visual kinetics (`max_static_seconds: 2.5`):** Every scene must carry uninterrupted physical motion—camera glide/tilt, flowing chevron pulses, breathing territory washes, marching/rowing sculpted units, parabolic volleys, or parallax inside an open aperture. Static holds longer than `2.5 s` fail QA.
3. **Four-scale rhythm without leaving geography:** Prevent overhead map fatigue by rotating smoothly across four spatial and tonal scales (`storyboard.max_same_shot_run: 3`):
   - **Altitude shifts:** Continental `macro-surge` (`1.0×`) -> regional `theater-flow` (`1.3×`) -> steep tilted `battle-map-25d` (`1.7–2.1×`, `tiltY: 0.72`).
   - **Pin-anchored Cinema Apertures:** Every `45–90 s`, lift a borderless full-bleed plate directly from a map point (sloped mountain pass, river valley encirclement, rocky maritime headland, or cool mineral-stone primary source).
   - **Temperature & luminance breath:** Shift cool `Abyssal Slate` maps into warm amber-dusk light during climax battles, and deploy `3–5 s` **Cool Mineral-Stone Eyewitness Apertures** (`#EDF1F5` -> `#CFD8E0`) every `2–3` minutes to rest the viewer's eyes without abandoning the map.
4. **Unmistakable sculpted unit readability:** Every army, ship, supply train, siege engine, and harbor chain on the map or inside an aperture uses `unit-icons.js` sculpted 3-tone historical silhouettes—never abstract NATO `[X]` squares, vague circle+X badges, or thick black cartoon outlines.

## Hook, duration, and pace

- **First sentence (`<= 4.5 s`):** Name the exact date/era, place, or empire visible on Frame `0` immediately while living lines and fleets are already moving (`first_motion_max_seconds: 0.6`).
- **Dual thesis turn (`<= 42.0 s`, hinge markers: `but`, `yet`, `however`, `how`, `why`):** Contrast peak territorial reach or tactical brilliance against the structural constraint or collapse, posing both halves of the historical question before gliding back to the baseline.
- **Master duration:** `600–1,350 seconds` (`10.0–22.5 minutes`) at `1.0×` (`1920 × 1080 @ 30 fps`).
- **Scene count:** `60–130 scenes` (typical shot length `7–12 s`, with continuous map/unit motion and new visual beats—route surge, 2.5D dive, aperture lift, or highlight sweep—every `<= 2.5 s`).
- **Word budget:** `1,400–3,300 spoken English words` at **`2.30–2.55 wps`** (`138–153 wpm`), capped at `<= 38 words` per scene, with `1.4–1.8 s` silent breaths at major act boundaries.

## Epistemic rigor and sourcing

Credibility is woven cleanly into narration, tabular `Plus Jakarta Sans` aperture notes, and Cool Mineral-Stone primary-source apertures:

1. **Zero invented drama:** Every date, treaty, border shift, siege dimension, quote, and casualty range in `SCRIPT.md` must trace to verified primary chronicles, peer-reviewed scholarship, or authoritative datasets in `SOURCES.md`.
2. **Disputed figures shown as ranges:** State scholarly uncertainty in speech and display it on screen with `≈`, `–`, or `+` (`≈ 50,000 against 86,000`, `60,000–80,000`, `40,000+`) using tabular numerals rather than false single-number precision.
3. **Cartographic provenance:** Base historical borders on documented historical atlases / `Cliopatria` (*Seshat*, CC BY 4.0) and coastlines on full-resolution `Natural Earth` (CC0). Credit CC BY 4.0 music and primary translations cleanly in `CONTENT_PACKAGE.md`.
4. **Transparent YouTube packaging (`CONTENT_PACKAGE.md`):** Structure descriptions around four sections: *What You'll Learn*, *Honestly, On the Disputed Points*, *Primary & Cartographic Sources*, and *Chapters*.

## Voice anchors and spoken English craft

1. **Viewer portrait:** A smart, curious global YouTube viewer watching at 1080p on TV, laptop, or tablet who enjoys serious geopolitical history told with physical map clarity and zero clickbait.
2. **Spoken exemplars:**
   - *"In 218 BC, Hannibal led an army out of Spain and across the frozen Alps straight into the Roman heartland. Yet even after crushing Rome's legions on open ground, he could never break the republic's grip on the sea."*
   - *"Over the mountain passes, Carthaginian cavalry covered sixty-five kilometers a day, while heavy ox-drawn supply wagons crawled at eighteen. Speed turned the Alps from a wall into a trap door."*
   - *"Polybius later recorded that at Cannae, the Romans were surrounded on every side and cut down where they stood. Because Rome still commanded two hundred twenty warships along the coast, victory on land could not starve the capital."*
3. **Words never used (`banned_phrases`):** `hey guys`, `welcome back to`, `in today's video`, `before we dive in`, `smash that like button`, `don't forget to subscribe`, `game-changer`, `mind-blowing`.
4. **Signature phrasing (`signature_phrases`):** Explicit causal hinges (`because`, `which meant`, `yet`) and concrete physical nouns (*mountain pass, river bend, bronze ram, war galley, supply wagon, limestone watchtower, iron harbor chain*). Introduce unfamiliar institutional terms once in plain English before using the term.
5. **Claim red lines (`wont_claim`):** Never claim an `exact casualty count` for pre-modern battles, never assert `historians universally agree` on contested motives, and never claim a disputed demographic figure is `proved beyond doubt`.

## Multi-chapter narration and global master

- **Clean visual master:** Zero burned-in spoken captions (`captions.region: null`); export synchronized English `.srt` / `.vtt` sidecar subtitles from measured forced word timings.
- **Chapter-segmented synthesis:** Long-form episodes synthesize across 6 act chapters (`ch01`–`ch06`) via Fish Audio `Documentary (UK)` (`s3-pro-free`), cached by SHA-256 and stitched with `1.5–1.7 s` chapter breaths under the board's voice-first LUFS mixing standard (`VO -14.5 LUFS`, `BGM -37.0 LUFS` ducked, `>= 20 dB` net VO headroom).
- **YouTube packaging & 3-slot Test & Compare thumbnails:** Package every episode for `youtube_long` (`<= 100` char causal/curiosity title, full act chapters, and clean English sidecar `.srt`/`.vtt`) alongside **3 distinct `1280 × 720` high-CTR thumbnails** (`exports/thumbnail.png` Option A Chiaroscuro Split primary + `exports/thumbnail-b.png` Option B Cinema Poster + `exports/thumbnail-c.png` Option C Light Pattern-Interrupt Ratio Clash). Cover copy uses `Barlow Condensed 800`, stays strictly `<= 4` words, and creates a curiosity, stakes, or ratio gap rather than repeating the episode title verbatim.
