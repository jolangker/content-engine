---
name: Bedah Sistem
version: 1
status: approved
colors:
  canvasLight: "#F7F7F8"
  surfaceCard: "#FFFFFF"
  surfaceSubtle: "#ECECEF"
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
  displayHeadline: { fontFamily: Sora, fontWeight: 800, fontSize: 64px, letterSpacing: -0.03em }
  sectionHeading: { fontFamily: Sora, fontWeight: 800, fontSize: 44px, letterSpacing: -0.02em }
  bodyCopy: { fontFamily: Sora, fontWeight: 500, fontSize: 26px, letterSpacing: -0.01em }
  heroStat: { fontFamily: Space Grotesk, fontWeight: 700, fontSize: 108px, letterSpacing: -0.03em }
  dataLabel: { fontFamily: Space Grotesk, fontWeight: 700, fontSize: 28px, letterSpacing: 0.00em }
  dataCaption: { fontFamily: Space Grotesk, fontWeight: 500, fontSize: 22px, letterSpacing: 0.01em }
spacing:
  frame: 1920x1080
  fps: 30
  captionRegion: null
  actionSafeInset: 96
  titleSafeInset: 120
components:
  limeHighlightBar: crisp rounded #A3E635 highlighter block (10px radius) sweeping behind one key phrase or concluding pill (max 1 lime hero focal point per screen)
  dataComparisonCard: elevated pure-white (#FFFFFF) card over #F7F7F8 ground with 2px #E4E4E7 stroke, pairing #09090B or #EF4444 horizontal/vertical bars, Space Grotesk tabular figures, and one tilted #A3E635 callout pill
  darkFlipCards: full-bleed #09090B stage with twin 18px-radius comparison panels — muted #18181B baseline card on the left vs #A3E635 electric-lime winner/reveal card on the right — paired with a horizontal 50% equilibrium meter
  splitShutterBumper: signature 100% original Act 1-to-2 and chapter transition where upper and lower #A3E635 lime shutters snap closed over a centered #09090B band carrying oversized white Sora 800 chapter typography and an animated lime progress bar
  systemLoopNodes: three-to-four rounded 18px nodes (#09090B origin, #EF4444 friction/competitor, #A3E635 lime equilibrium with 4px #09090B rim) linked by curved 5px vector arrows and a traveling lime signal pulse
  bwCutoutFrame: real-world photography, archival footage, or architectural/people subjects treated as crisp high-contrast B&W cutouts inside a #18181B frame backed by an offset #A3E635 lime block and subtle halftone dot texture
---

# Bedah Sistem — Editorial Motion System (`16:9` Long-Form)

## Visual thesis & anti-plagiarism identity

**Bedah Sistem** adopts the narrative cadence, clarity, and voice-led pacing discipline observed in Indonesian long-form analytical video essays (such as `@WeAreBigAStory`), while establishing a **100% original visual identity** calibrated specifically for multi-pillar systemic analysis (business, urban infrastructure, sports & pop-culture economics).

Every surface choice enforces three strict laws:

1. **70 / 20 / 10 visual balance (anti-fatigue long-form rhythm):**
   - **~70% Soft Paper Canvas (`#F7F7F8`, *Kertas Halus*):** Glare-free off-white ground for hooks, charts, spatial diagrams, causal loops, and timelines so viewers remain comfortable across `10–18 minute` episodes. Elevated data containers sit on pure `#FFFFFF` with crisp `2 px` `#E4E4E7` borders.
   - **~20% Pitch-Black Dark-Flip (`#09090B`):** Reserved strictly for structural *plot twists*, sharp A/B comparisons, shocking ratios, and Act/Chapter reveals so every dark cut feels earned and high-impact.
   - **~10% Electric Lime (`#A3E635`) + Semantic Coral (`#EF4444`):** Electric Lime highlights the **single decisive insight, winner, or equilibrium** on screen (never more than one primary lime focal zone per frame). **Merah Koral (`#EF4444`)** carries opposing semantic weight: cost, loss, friction, risk, rival pressure, or broken incentives.
2. **Zero tiny header chrome (`no-tiny-headers`):** Never place miniature uppercase section labels, `01 // ...` episode kickers, slide counters, fake UI timecodes, or persistent corner watermarks inside video frames. Every frame opens straight onto its real headline, figure, or visual mechanism with generous breathing whitespace (`≥ 96 px` action-safe margins).
3. **Clean `16:9` master (`captionRegion: null`):** Never burn spoken narration captions into the `1920 × 1080` picture. All on-screen text is intentional Indonesian headline, numeric, diagram, or short takeaway copy; timed subtitles ship separately as sidecar `.srt` / `.vtt` files.

Use the bundled SIL Open Font License variable typefaces under [assets/fonts](assets/fonts):
- [Sora-Variable.ttf](assets/fonts/Sora-Variable.ttf) ([SIL OFL 1.1](assets/fonts/Sora-OFL.txt)) — geometric modern display & body voice (`800` headlines/emphasis, `600` subheads, `500` narrative takeaway lines).
- [SpaceGrotesk-Variable.ttf](assets/fonts/SpaceGrotesk-Variable.ttf) ([SIL OFL 1.1](assets/fonts/SpaceGrotesk-OFL.txt)) — sharp technical-editorial numerals, percentages, currency values (`Rp`, `€`, `$`), multipliers (`4.4x`), axis ticks, and node indices (`01`, `02`), always with `font-variant-numeric: tabular-nums`.

## Six reusable stage modes

Alternate purposefully across these six framing modes so long-form episodes maintain momentum without visual monotony (`storyboard.max_same_shot_run: 4`):

| Stage mode | Canvas & palette | What fills the `1920 × 1080` frame | Typical duration |
| --- | --- | --- | --- |
| `paradox-stage` | `#F7F7F8` ground + `#09090B` & `#A3E635` icons + optional `#EF4444` anomaly tag | Centered or split concrete paradox visual (converging storefronts, stalled highway lanes, asymmetric player tags) paired with a punchy `Sora 800` thesis line and one animated `#A3E635` highlight sweep. | `4–8 s` |
| `data-breakdown` | `#F7F7F8` ground + `#FFFFFF` elevated chart card (`2 px` `#E4E4E7` border) | Horizontal/vertical comparison bars (`#09090B` vs `#EF4444`), animated multi-year trend polylines, payoff ratios in `Space Grotesk 700`, and one tilted `#A3E635` callout stamp (`4.4x LEBIH HEMAT`). | `5–9 s` |
| `dark-flip-contrast` | Full-bleed `#09090B` pitch-black flip | Twin large comparison cards (`#18181B` muted loser/baseline vs `#A3E635` glowing equilibrium/winner) with oversized `96–112 px` `Space Grotesk 700` figures and a bottom equilibrium meter bar. | `4–8 s` |
| `split-shutter-bumper` | Dual `#A3E635` shutters + `#09090B` horizontal center band | Signature 100% original Act 1→2 and chapter transition: top and bottom lime shutters snap shut (`0.3 s`), lock oversized white `Sora 800` title + expanding lime accent bar (`0.8 s`), and split open cleanly (`0.3 s`). | `1.3–1.8 s` |
| `system-mechanism` | `#F7F7F8` ground (optional ultra-subtle `3%` hairline grid only on technical maps/graphs) | Causal loops (3–4 rounded nodes in `#09090B`, `#EF4444`, `#A3E635`), spatial street/city/transit schematics, or incentive flowcharts animated with self-drawing curved arrows and a traveling `#A3E635` signal dot. | `6–10 s` |
| `bw-cutout-synthesis` | `#F7F7F8` or `#09090B` split stage | Real-world archival footage/photos treated as crisp high-contrast B&W inside a rounded `#18181B` frame with offset `#A3E635` backing block (or `#EF4444` alert ring for crises/failures), paired with the episode's 1-formula closing synthesis (`A − B = C`) and subtle closing handle cue (`Space Grotesk 500`). | `4–9 s` |

## Typography, hierarchy, and anti-clutter rules

- **No tiny header text:** Minimum body/annotation size on `1920 × 1080` is `22 px` (`Space Grotesk 500` or `Sora 500`); key headlines run `52–76 px` (`Sora 800`); hero metrics run `84–116 px` (`Space Grotesk 700`). Never tuck `12–16 px` corner kickers, breadcrumb trails, or slide numbers into the top edge.
- **One idea per screen:** Limit non-chart copy to `≤ 12 words` per beat (`≤ 1` primary headline + `≤ 1` short bottom takeaway line). Hold every readable non-animated copy block for at least `0.5 s + 0.28 s × words`.
- **Contrast discipline:** Maintain WCAG AA (`≥ 4.5:1`) on all body/data copy and `≥ 3:1` on oversized display text:
  - On `#F7F7F8` / `#FFFFFF`: use `#09090B` primary ink, `#52525B` secondary copy, `#DC2626`/`#EF4444` bold alert fills (with `#FFFFFF` text inside coral fills), and `#65A30D` when drawing thin lime arrows/lines. Never place `#A3E635` text directly on `#F7F7F8` or `#FFFFFF` — always use `#A3E635` as a **fill behind `#09090B` ink** or as a **foreground highlight on `#09090B`**.
  - On `#09090B` / `#18181B`: use `#FFFFFF` headlines, `#A3E635` hero accents/fills (with `#09090B` ink inside lime fills), `#EF4444` / `#F87171` loss stats, and `#A1A1AA` secondary labels.

## Motion and camera grammar

- **Immediate frame-0 presence (`first_motion_max_seconds: 0.8`):** Frame `0` opens already populated on `#F7F7F8` (or a crisp B&W cutaway) — never fade in from empty black. Initiate meaningful visual movement (object convergence, bar sweep, highlight wipe, or curve draw) inside the first `0.2–0.6 s`.
- **Crisp editorial physics:** Use snappy, weighted editorial easing (`cubic-bezier(0.22, 1, 0.36, 1)` / `power3.out` for slides and wipes; subtle `back.out(1.4)` overshoot only on callout badges/stamps; clean `power2.inOut` for dark-flip vertical transitions and split-shutter snaps). Never float elements aimlessly or loop distracting background bounce.
- **Voice-led beat cadence:** Match Big A Story's measured visual cadence (`~5.7 s` average macro beat across a `10–18 min` episode, with micro reveals every `1.5–3.0 s` inside a beat so `longest_static_seconds ≤ 4.5 s` and `held_share` sits around `0.15–0.30` for comfortable reading holds). Edits follow spoken clause boundaries and rhetorical pivots rather than rigid music-beat grids.
- **Real footage & photography integration:** Interleave short `1.5–3.5 s` high-contrast B&W archival clips/photos framed with `#A3E635` or `#EF4444` accent geometry to keep `12–16 min` episodes grounded in real places, products, and people. Grade footage via `npx hyperframes media-treatment` (never raw CSS filters inside HyperFrames renders).

## Audio and sound design

- **Narration (`narration: use`):** Dry, close-miked Indonesian conversational-analytical voice (`2.20–2.65 wps` / `~132–159 wpm`), calm young-investigative baritone neutrality, crisp clause breaths (`0.3–0.5 s`), and subtle deadpan irony on punchlines. Board [AUDIO.json](AUDIO.json) is configured to **Fish Audio** (`provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `voice_id: "a819cf68dbeb4a5a991954250bd5ab24"` — *Pria Muda Jelas*), paired with `align_narration.py` (`Wav2Vec2` CTC forced word alignment).
- **Background music (`bgm: use`):** Clean, light-ducked modern editorial/investigative instrumental underscore (marimba/pizzicato/electric piano/upright bass/brushed percussion, `~105–132 BPM`) mixed smoothly under narration (`~ -16` to `-20 dB` relative to voice via sidechain ducking) so dialogue always dominates. Drops cleanly at every `split-shutter-bumper` and re-enters fresh for the next structural pillar.
- **Tactile UI & editorial SFX (`sfx: use`):** Restrained, frame-locked cues from [assets/sfx](assets/sfx) (`pop.mp3`, `click-soft.mp3`, `whoosh-short.mp3`, `whoosh-cinematic.mp3`, `impact-bass-1.mp3`, `ping.mp3`, `key-press.mp3`) strictly tied to visible graphic events: light swoosh on card slides, soft pop on tilted lime stamps, tactile click on data bars/nodes, deep clean impact + whoosh sting on `split-shutter-bumper` snap. Never mask spoken syllables.
- **Loudness target:** Integrated `-15.0` to `-13.0 LUFS`, true peak `≤ -0.5 dBTP`.

## YouTube `16:9` thumbnail system

Produce `exports/thumbnail.png` (`1920 × 1080` or `1280 × 720`) built for instant browse contrast on both Light and Dark YouTube feeds:
- **Diagonal split stage:** Pitch-black `#09090B` left field cut diagonally against a high-energy `#A3E635` electric-lime right field.
- **Left headline (`3–4 words` stacked max):** Oversized `Sora 800` uppercase (`100–120 px`), alternating pure `#FFFFFF` setup words with `#A3E635` highlight word (or `#EF4444` alert word when the hook centers on failure/cost).
- **Right visual proof:** One unmistakable graphic metaphor or high-contrast B&W subject cutout paired with a single `#EF4444` coral accent tag or `#09090B` ratio pill (`4.4x HEMAT`, `Rp420 JT`), leaving the bottom-right corner clear of YouTube's duration badge (`x > 1680, y > 940`).
