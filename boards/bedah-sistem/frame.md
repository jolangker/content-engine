---
name: Bedah Sistem
version: 2
status: approved
colors:
  canvasPaper: "#F5F5F2"
  canvasLight: "#F7F7F8"
  surfaceCard: "#FFFFFF"
  surfaceSubtle: "#E8E8E3"
  inkDark: "#09090B"
  darkCard: "#18181B"
  inkMuted: "#52525B"
  inkLightMuted: "#A1A1AA"
  accentLime: "#A3E635"
  accentLimeDeep: "#65A30D"
  accentCoral: "#EF4444"
  borderLight: "#E4E4E7"
  borderDark: "#27272A"
typography:
  displayHeadline: { fontFamily: Sora, fontWeight: 800, fontSize: 72px, letterSpacing: -0.03em }
  cinemaDepthType: { fontFamily: Sora, fontWeight: 800, fontSize: 220px, letterSpacing: -0.04em }
  sectionHeading: { fontFamily: Sora, fontWeight: 800, fontSize: 48px, letterSpacing: -0.02em }
  bodyCopy: { fontFamily: Sora, fontWeight: 500, fontSize: 26px, letterSpacing: -0.01em }
  heroStat: { fontFamily: Space Grotesk, fontWeight: 700, fontSize: 112px, letterSpacing: -0.03em }
  dataLabel: { fontFamily: Space Grotesk, fontWeight: 700, fontSize: 28px, letterSpacing: 0.00em }
  dataCaption: { fontFamily: Space Grotesk, fontWeight: 500, fontSize: 22px, letterSpacing: 0.01em }
spacing:
  frame: 1920x1080
  fps: 30
  captionRegion: null
  actionSafeInset: 96
  titleSafeInset: 120
components:
  cinemaFullbleed: edge-to-edge high-contrast B&W photography or footage graded with authentic 12fps film grain, Ken Burns push-in, giant depth-masked Sora 800 #A3E635 or #FFFFFF typography behind foreground subjects, or rapid 2-to-3-cut editorial split-screen montages
  tactileDeskClipping: warm textured #F5F5F2 cutting-mat desk hosting taped B&W archival photo prints, jagged torn editorial dossiers, real UI or receipt artifacts, wet #A3E635 highlighter brush sweeps, and hand-drawn #EF4444 red marker loops with physical paper drop shadows
  inkDataSheet: overlapping millimeter-grid paper sheet on the tactile desk where tapered #09090B ink curves backed by #A3E635 highlighter ribbons, coral #EF4444 ceiling baselines, and tilted physical stamps draw themselves live via overhead camera movement
  diorama3DStage: sunlit #F7F7F8 matte architectural 3D studio stage driven by deterministic perspective camera orbits, dollies, and cranes, featuring grounded matte-paper physical models, contact shadows, single glowing #A3E635 hero structures opposed by #EF4444 constraint blocks, and minimal 2px spatial leader callouts
  darkFlipSpotlight: full-bleed #09090B obsidian lighting blackout with radial spotlight over dimmed archival texture or illuminated 3D geometry, pairing one dramatic Space Grotesk hero ratio with a tilted tactile #F7F7F8 or #A3E635 highlighter formula strip
  splitShutterBumper: signature live cross-scene composited dual #A3E635 lime shutters snapping over a centered #09090B horizontal Sora 800 chapter title band (1.3-1.8 s) paired with a cold musical silence drop and crisp impact sting
---

# Bedah Sistem v2 — Editorial Cinema & Spatial Desk (`16:9` Long-Form)

## Visual thesis & anti-monotony overhaul (v1 → v2)

**Bedah Sistem v2** preserves the 100% original **B3 identity** (`Kertas Taktil / Obsidian / Electric Lime / Merah Koral` + `Sora` & `Space Grotesk` + dual Split-Shutter Bumper + zero tiny chrome + clean master with `captions.region: null`), while permanently breaking the **PowerPoint slide-deck monotony** observed in v1 ([revisions/v1/](revisions/v1/)).

Instead of flat `#F7F7F8` slides repeating a centered headline + rounded boxes + gray subtitle across 100+ scenes, v2 fuses **three physical, cinematic mediums** into **one unified visual universe** bound together by shared B3 color discipline, consistent tactile paper/film grain, continuous camera choreography, and organic spatial match-cuts:

| Episode share | Unified medium | Narrative role | Camera & foley signature |
| --- | --- | --- | --- |
| **~40–45%** | **Meja Redaksi (`V2A`)** (`editorial-desk` + `ink-data-sheet`) | Workhorse for proof, receipts, UI captures, press clippings, and live ink curves on millimeter paper | Continuous overhead glide, damped whip-pan between artifacts, physical paper parallax · paper slide, highlighter sweep, marker scratch |
| **~25–30%** | **Sinema B&W (`V2C`)** (`cinema-fullbleed`) | Opening hooks, human/real-world case studies, archival grounding, depth-masked hero words, rapid 2–3 cut montages | Edge-to-edge full-bleed Ken Burns push-in, **photo-to-desk pull-back match-cut**, rhythmic split-screen cuts · camera shutter, film tick |
| **~15–20%** | **Diorama Sistem 3D (`V2B`)** (`diorama-3d`) | `4–8` tentpole mechanism beats per episode (population pyramids, Hotelling street equilibrium, induced traffic, bottlenecks) | Real 3D perspective dolly-in, azimuth orbit, crane-up reveal, and studio light-down · crisp spatial/mechanical thuds |
| **~10–15%** | **Dark-Flip & Split-Shutter (`B3 Signature`)** (`dark-flip-spotlight` + `split-shutter-bumper`) | Structural plot twists, shocking ratios, chapter boundaries, and Act 5 closing synthesis | Obsidian lighting drop (`#09090B`) + live cross-scene dual `#A3E635` shutter snap · **1.5–2.5 s cold silence drop** + deep impact sting |

### Hard anti-slide-deck & clean-frame laws

1. **Ban the v1 PowerPoint skeleton:** Never build a scene as a sterile `#F7F7F8` blank rectangle with a centered top title, floating rounded pill boxes in the middle, and a gray 2-line caption at the bottom. Every frame must inhabit a **physical visual world** (full-bleed B&W cinema, textured cutting-mat desk with overlapping artifacts, or a lit 3D studio stage).
2. **Picture-led, 1–2 active text elements max:** Narrated video explains through voice, physical staging, and camera motion—not walls of text. Default to **at most 1–2 active text elements** visible on screen at once (e.g., one focal figure on a clipping, one depth-masked word behind a subject, or one 3D leader callout). Apply the **No-Text Read Test**: hide all text and confirm the composition still tells the beat.
3. **Strict medium rotation (`storyboard.max_same_shot_run: 3`):** Never run more than **3 consecutive scenes** in the same medium or framing scale. Ground at least **25%** of total runtime in real-world B&W photography, archival clips, or real UI artifacts, and dedicate **4–8 tentpole beats** per `10–18 min` episode to `diorama-3d`.
4. **Zero tiny header chrome (`no-tiny-headers`):** Never place miniature uppercase corner kickers, numbered slide counters (`01 // ...`), fake timecodes, or persistent channel watermarks inside video frames. Action-safe inset `96 px`, title-safe inset `120 px`.
5. **B3 semantic color discipline (max 1 Electric Lime focal zone per frame):**
   - `#F5F5F2` (tactile paper desk) / `#F7F7F8` (3D studio floor) + `#FFFFFF` elevated clippings/prints carry ~65–70% of comfortable long-form viewing time.
   - `#09090B` obsidian carries full-bleed monochrome cinema and `dark-flip-spotlight` reversals (~20–25%).
   - `#A3E635` **Electric Lime** marks the **single decisive insight, winner, or mechanism hero** per frame (wet highlighter sweep, hero 3D tower, depth-masked keyword, split-shutter). Never set `#A3E635` thin text directly on `#F5F5F2`/`#FFFFFF`—use `#A3E635` as a **fill behind `#09090B` ink** or as a **high-contrast foreground on `#09090B`**.
   - `#EF4444` **Merah Koral** carries opposing semantic weight: costs, friction, rival pressure, fixed ceilings, and red-marker critiques.

Use the bundled SIL OFL variable fonts under [assets/fonts](assets/fonts):
- [Sora-Variable.ttf](assets/fonts/Sora-Variable.ttf) ([SIL OFL 1.1](assets/fonts/Sora-OFL.txt)) — bold display, depth-masked cinema titles (`800`), tactile strip labels (`800/600`), and concise body callouts (`500`).
- [SpaceGrotesk-Variable.ttf](assets/fonts/SpaceGrotesk-Variable.ttf) ([SIL OFL 1.1](assets/fonts/SpaceGrotesk-OFL.txt)) — sharp technical-editorial numerals, currency values (`Rp`, `$`, `€`), ratios (`4.4x`, `2% → 50%+`), and 3D spatial tags (`700/500`, `font-variant-numeric: tabular-nums`).

## Six reusable v2 stage modes

| Stage mode | Medium family | What fills the `1920 × 1080` frame | Typical duration |
| --- | --- | --- | --- |
| `cinema-fullbleed` | Sinema B&W (`V2C`) | Edge-to-edge high-contrast B&W photo/footage with 12 fps grain, Ken Burns push-in, giant depth-masked `#A3E635`/`#FFFFFF` keyword behind foreground subject, or fast 2–3 cut split-screen montage (`0.6–1.0 s/cut`). | `2.0–6.5 s` |
| `editorial-desk` | Meja Redaksi (`V2A`) | Textured `#F5F5F2` cutting-mat desk (`48 px` hairline grid) with taped B&W photo prints, jagged torn dossiers/receipts, wet `#A3E635` highlighter strokes, hand-drawn `#EF4444` marker circles, and continuous overhead glide or whip-pan. | `4.0–7.5 s` |
| `ink-data-sheet` | Meja Redaksi (`V2A`) | Overlapping millimeter-grid paper sheets on the desk where self-drawing tapered `#09090B` ink curves (under-lit with `#A3E635` ribbon), `#EF4444` dashed ceilings, comparative bars, and tilted physical stamps animate organically. | `4.5–8.5 s` |
| `diorama-3d` | Diorama 3D (`V2B`) | Lit `#F7F7F8` matte architectural 3D studio stage with deterministic perspective camera orbit/dolly/crane, grounded matte-paper population/city/system geometry, contact shadows, glowing `#A3E635` hero tower/part vs `#EF4444` constraint block, and max 1–2 minimalist 2 px spatial leaders. | `5.0–9.0 s` |
| `dark-flip-spotlight` | Dark-Flip (`V2B × V2C`) | Full-bleed `#09090B` obsidian light-down with radial spotlight over dimmed B&W archival texture or illuminated 3D towers shifted left, pairing one giant `Space Grotesk` ratio/formula with a tilted tactile highlighter strip. | `3.5–7.5 s` |
| `split-shutter-bumper` | B3 Signature | Live cross-scene composited dual `#A3E635` shutters snapping cleanly over outgoing video (zero black flash), locking centered `#09090B` `Sora 800` chapter title + expanding lime rule, and releasing live onto the next medium. | `1.3–1.8 s` |

## Reusable 3D treatment (`diorama-3d` & `dark-flip-spotlight`)

Productions inherit this architectural 3D direction under [Three.js craft](../../.agents/skills/shortform-production/references/threejs.md) (and [headless Blender 5.2 craft](../../.agents/skills/shortform-production/references/blender.md) whenever custom `.glb` props are needed) or via the board's lightweight deterministic 3D Canvas engine in [assets/bedah-sistem-v2-kit.js](assets/bedah-sistem-v2-kit.js) for fast geometric dioramas:

| Decision | Reusable direction |
| --- | --- |
| **Form** | Matte architectural miniature abstraction (`1 unit = 1 m`, Y-up). Ground all buildings, storefronts, crowds, vehicles, and data monoliths cleanly at `y = 0` on an architectural grid plaza. Favor crisp planar facades, bold silhouettes, and clean extruded masses over noisy photorealistic clutter; solid-wall cutaways expose internal flows with distinct rim value. |
| **Materials** | Matte paper/plaster base surfaces (`MeshStandardMaterial`, `roughness: 0.82–0.92`, `metalness: 0.0–0.04`) in `#FFFFFF` / `#E8E8EC` / `#CECED6` (lit/mid/shade) on light studio, transitioning smoothly to charcoal obsidian `#242428` / `#18181B` / `#111114` on dark-flip. Reserve `#A3E635` (`#BEF264` top / `#A3E635` front / `#65A30D` shade) strictly for the 1 hero systemic actor and `#EF4444` (`#F87171` / `#EF4444` / `#B91C1C`) for fixed ceilings, bottlenecks, or rivals. Use single-pass `SRGBColorSpace` + `NoToneMapping` (or calibrated `AgX`) so canonical B3 hex values stay true. |
| **Light and depth** | Motivated 3-point studio rig: one warm-neutral key directional light casting soft grounded contact shadows on `y = 0`, one hemisphere sky/ground fill (`0.7–1.0`) preserving crisp 3-plane shading without washing out edges, plus a soft `#A3E635` radial floor bounce under hero structures during `dark-flip-spotlight`. Fit shadow frustums tightly around the active plaza (`near >= 0.2`, `far <= 120`). |
| **Camera and movement** | Moderate architectural perspective lens (`fov: 32°–42°`; never wide fish-eye distortion). Drive all camera transforms (`eye(t)`, `target(t)`) and object kinematics from HyperFrames' single deterministic clock `renderAtTime(t)`. Favor continuous slow dolly-in, gentle azimuth orbit (`15°–35°`), and crane-up scale reveals; during `dark-flip-spotlight`, shift diorama projection center smoothly to `x ≈ 26–32%` frame width to open clean negative space on the right for the synthesis lockup. |
| **Finishing and annotations** | Crisp anti-aliased silhouettes (MSAA / 2× HiDPI), zero muddy bloom or heavy blur. Layer subtle unified `3–6%` paper/film grain over the final frame so 3D cuts match `editorial-desk` and `cinema-fullbleed` seamlessly. Limit on-stage callouts to at most `1–2` thin `2 px` spatial leader lines (`Space Grotesk 700`, `>= 22 px`), zero floating HUD panels or slide headers. |

## Camera choreography & organic transition grammar

- **Immediate Frame-0 presence (`first_motion_max_seconds: 0.8`):** Frame `0` opens populated (preferring `cinema-fullbleed` B&W or a live desk/diorama beat) with meaningful motion inside `0.2–0.6 s`. Never fade in from empty black.
- **Signature connecting transitions (linking the 3 mediums seamlessly):**
  1. **Photo-to-Desk Pull-Back Match-Cut (`cinema-fullbleed` → `editorial-desk`):** The full-bleed B&W cinema frame physically shrinks, gains a crisp white photographic print border + paper shadow + masking tape corner, and lands on the `#F5F5F2` cutting-mat desk beside the next evidence clipping.
  2. **Overhead Desk Whip-Pan (`editorial-desk` ↔ `ink-data-sheet`):** Smooth `power3.inOut` (`0.55–0.75 s`) camera glide panning horizontally/diagonally across one continuous physical desk surface instead of hard-cutting between isolated white slides.
  3. **Live Split-Shutter Bumper (`any` → `diorama-3d` / next Act):** Dual `#A3E635` shutters snap over live outgoing frames, hold `#09090B` chapter title, and peel open over live incoming frames (zero black flash).
  4. **Studio Light-Down (`diorama-3d` → `dark-flip-spotlight`):** Continuous `0.55–0.70 s` lighting cross-fade darkening the sunlit studio floor and background monoliths to `#09090B` while hero `#A3E635` structures glow and slide left to reveal right-side synthesis copy.
  5. **Rapid Editorial Montage (`cinema-fullbleed`):** Rhythmic `2–3` cut bursts (`0.55–0.85 s` each) with subtle punch-in zooms to inject tempo contrast before settling on a deliberate `5–7 s` analytical hold.
- **Real footage & photography grading:** Grade real archival clips/photos via `npx hyperframes media-treatment` (never raw CSS filters inside HyperFrames renders) to crisp high-contrast B&W with subtle halftone/film grain so real subjects integrate natively with the B3 palette.

## Dynamic 3-mood audio & medium-matched foley

- **Narration (`narration: use`):** Board voice in [AUDIO.json](AUDIO.json) (**Fish Audio**, `s3-pro-free`, `a819cf68dbeb4a5a991954250bd5ab24` — *V3 · Pria Muda Jelas*, paired with `align_narration.py`). Calm, conversational Indonesian investigative baritone (`2.20–2.65 wps`) using chapter-segmented synthesis (`chapters`) and natural clause breaths (`0.35–0.55 s`).
- **Reusable 7-track royalty-free long-form BGM pool (`bgm: use`, `30m 27s` total in [assets/bgm/](assets/bgm/), Incompetech CC BY 4.0) — never one monotonous loop:**
  1. **Mood 1 — Investigative Cinema Pulse:** `bgm-investigative-pulse.mp3` (*Half Mystery*, `7:09`) for Act 1 hooks and `cinema-fullbleed` case studies.
  2. **Mood 2 — Tactile Evidence Drive:** `bgm-editorial-desk.mp3` (*Backed Vibes Clean*, `3:48`) & `bgm-data-breakdown.mp3` (*Thinking Music*, `3:15`) for `editorial-desk` and `ink-data-sheet` breakdowns.
  3. **Mood Twist / Dark-Flip:** `bgm-tension-escalation.mp3` (*The Complex*, `4:27`) & `bgm-dark-flip-tension.mp3` (*Night Vigil*, `4:48`) for structural escalation, conflicts, and obsidian reversals.
  4. **Mood 3 — Spatial Resolution:** `bgm-spatial-synthesis.mp3` (*Chill Wave*, `4:00`) & `bgm-reflective-outro.mp3` (*Deliberate Thought*, `2:57`) for `diorama-3d` reveals and Act 5 circular synthesis.
- **Calibrated stem headroom & Cold Silence Drops:** Because raw BGM loudness spans `-12.0` to `-25.0 LUFS` (`13 dB` spread), pre-normalize VO to **`-14.5 LUFS`** and every BGM excerpt individually to **`-33.0` to `-36.0 LUFS`** with vocal-pocket EQ (`highpass=60 Hz`, `lowpass=7.5 kHz`, `-3.5 dB @ 1.8 kHz`) plus sidechain ducking asserting **`VO - BGM_ducked >= 19 dB`**. Drop BGM completely to `0.0` for `1.5–2.5 s` across every `split-shutter-bumper` and immediately ahead of major structural *plot twists*.
- **Medium-matched physical foley (`sfx: use`, 19 cues in [assets/sfx/](assets/sfx/)):** Pair the 8 audited CC0 physical foley recordings (`camera-shutter.mp3`, `projector-click.mp3`, `paper-slide.mp3`, `paper-tear.mp3`, `marker-stroke.mp3`, `stamp-thud.mp3`, `mech-lock.mp3`, `wood-settle.mp3`) with the 11 Pixabay/`media-use` transition cues (`whoosh-cinematic.mp3`, `impact-bass-1.mp3`, `ping.mp3`, `chime.mp3`, etc.) — strictly locked to visible actions without ever masking spoken syllables.
- **Loudness target & attribution:** Integrated `-15.0` to `-13.0 LUFS`, true peak `≤ -0.5 dBTP`. Every episode `CONTENT_PACKAGE.md` must include the Kevin MacLeod CC BY 4.0 attribution block from [assets/sfx/CREDITS.md](assets/sfx/CREDITS.md) for the tracks used.

## YouTube `16:9` thumbnail system (`T1 · Sinema Paradoks Full-Bleed`)

Produce `exports/thumbnail.png` (`1280 × 720` or `1920 × 1080`) using the approved **T1 · Sinema Paradoks Full-Bleed** high-CTR documentary system (replacing v1's flat diagonal split template):

- **Full-bleed real-world monochrome stage:** Fill 100% of the `16:9` frame with one unmistakable, moody high-contrast B&W photograph or cinematic 3D still of the real-world phenomenon (subtle documentary film grain, darkened upper-third gradient `rgba(9,9,11,0.90 → 0)` for effortless headline contrast, zero boxed borders or Canva splits).
- **1–2 word curiosity-gap headline (`Sora 800` uppercase):** Place a massive `120–145 px` pure `#FFFFFF` (or `#A3E635`) punch word across the upper sky (`SENGAJA!`, `JEBAKAN!`, `CUMA 2%`) that **complements** rather than repeats the YouTube title.
- **Investigative redaction / duality strips (when subjects carry logos or rival pairs):** Mask third-party signage cleanly with solid `#A3E635` (electric lime, `#09090B` text) vs `#EF4444` (merah koral, `#FFFFFF` text) editorial tape strips (`GERAI A` vs `GERAI B`) to sharpen duality without trademark clutter.
- **Single paradox focal lock:** Circle or highlight **one exact physical contradiction** in the photo using a hand-drawn `#EF4444` coral marker loop + subtle crimson glow, connected by one curved `#A3E635` arrow to a tilted `#A3E635` proof pill (`< 15 METER`, `Rp0 → $113M`) on the bottom-left — keeping YouTube's bottom-right duration zone (`x > 84%, y > 84%`) 100% unobstructed.

## Reusable v2 kit & assets

- [assets/bedah-sistem-v2-kit.js](assets/bedah-sistem-v2-kit.js) — deterministic reusable Canvas 2D + 3D perspective studio toolkit (procedural paper/film grain, cutting-mat desk, torn dossier & wet highlighter brush, hand-drawn red marker, millimeter ink chart, perspective 3D architectural box/street engine with contact shadows, halftone B&W cinema scenes, photo-to-desk pull-back match-cut, and live cross-scene split-shutter).
- [assets/thumb-t1-street-study.jpg](assets/thumb-t1-street-study.jpg) — illustrative B&W street study image used solely by [style-board.html](style-board.html) to demonstrate the T1 thumbnail system (episodes supply their own topic-specific photography/stills).
- [assets/bgm/](assets/bgm/) — reusable 7-track (`30m 27s`) royalty-free Incompetech CC BY 4.0 long-form BGM pool (`bgm-investigative-pulse.mp3`, `bgm-editorial-desk.mp3`, `bgm-data-breakdown.mp3`, `bgm-tension-escalation.mp3`, `bgm-dark-flip-tension.mp3`, `bgm-spatial-synthesis.mp3`, `bgm-reflective-outro.mp3`).
- [assets/sfx/](assets/sfx/) — 8 audited Openverse/Freesound CC0 physical foley cues + 11 Pixabay/CC0 `media-use` transition SFX with SHA-256 & attribution details in [assets/sfx/CREDITS.md](assets/sfx/CREDITS.md).
- [assets/fonts/](assets/fonts/) — bundled SIL OFL `Sora-Variable.ttf` and `SpaceGrotesk-Variable.ttf`.
