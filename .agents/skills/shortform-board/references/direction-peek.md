# Animated direction peek

When proposing competing visual directions during exploration, show them visually and in motion before asking the user to choose. A direction peek is a lightweight, ephemeral, self-contained HTML preview that lets the user compare framing, typography, palette, and motion character at a glance.

## When to build a direction peek

Build an animated direction peek automatically whenever `shortform-board` proposes visual directions:

- **New board exploration** presenting roughly 3–5 distinct directions.
- **`video-to-board` reference handoffs** always presenting **1–3 adaptation variations** grounded in the analyzed reference (for example, a faithful adaptation alongside 1–2 distinct visual or structural adaptations from the 3-tier matrix) before locking a direction and building the board package.
- **Remix or refinement rounds** comparing combined or adjusted options before a direction is locked.
- **Visual revision or revamp** of an existing board when offering multiple alternative visual directions.

Skip the direction peek for:

- Operational edits (`ACCOUNTS.json`, `AUDIO.json`).
- Purely editorial or conceptual discussions where no visual options are being pitched (or when the user explicitly asks to discuss conceptually first).
- A single already-developed concept from a direct brief proceeding straight to full board package build (does not apply to `video-to-board`, which always previews 1–3 adaptation variations first).

## Delivery and ephemeral storage

Produce **one self-contained HTML file under 512 KB** with all CSS, JS, and inline SVG/Canvas code embedded.

- **In Orca** (when `ORCA_CHAT_SCRATCH_DIR` is set and writable): save the file directly in `ORCA_CHAT_SCRATCH_DIR` with a unique filename matching `[a-zA-Z0-9._-]+\.html` (for example, `direction-peek-craft-7a2c.html`). Show it inline in the reply by placing this directive on its own line outside any code block:

  ```text
  ::orca-visual{file="direction-peek-craft-7a2c.html" title="Creative direction peek"}
  ```

- **Outside Orca** (when `ORCA_CHAT_SCRATCH_DIR` is unset or unwritable): save the standalone HTML file to a local temporary/scratch folder **outside the repository** and provide a clickable file link so the user can open it in any browser.
- **Workspace hygiene:** Never create `boards/<slug>/` or write to the tracker DB (`tracker_db.py`) for a direction peek. After the user selects a direction, move on to the official board package (`DIRECTION.md`, `frame.md`, `style-board.html`, `motion-preview/`) without archiving the exploratory peek HTML in the repository; record only the chosen direction and rationale in `DIRECTION.md`.

## What each direction card shows

Every direction stage follows [visual craft's clean-frame default](visual-craft.md#clean-frame-and-text-restraint-default) and HyperFrames' [banned defaults](../../hyperframes/references/spec.md#banned-by-default): build a **picture-led, chrome-free 9:16 vertical phone frame** (or the brief's target aspect ratio if explicitly non-vertical) running a **4–6 second looping 1–2 beat animation**:

1. **Hero visual & hook entrance:** the main brief-specific subject fills the stage (`>= 40%` width or height) and moves within the first second with the direction's intended rhythm and energy. Include a short opening hook line (`<= 5` words) only when the direction uses an on-screen title.
2. **Primary visual motion:** the illustration, object, cutaway, or spatial graphic performs a clear visual action that carries the idea without needing a wall of labels to explain it.
3. **One short reveal or transition:** a beat shift, highlight, cutaway reveal, or framing move that previews how information unfolds.
4. **Restrained sample type:** at most **1–2 active text elements on screen at once** (for example, one short spoken-style caption line, or one focal figure/label anchored to the active part plus the caption). Leave the top `168 px` and bottom platform-UI zone free of headers, footers, kickers, `01 / 02` counters, or decorative HUD chrome unless the user or analyzed reference explicitly requests persistent chrome.

Place **all metadata and caveats outside the 9:16 stage**, in a **compact info strip** directly beneath each stage:

- Direction label/name (matching the chat summary).
- Palette swatches (hex values with roles).
- Font pairing (list only the faces the direction actually uses; do not invent a `mono` role unless the look genuinely uses monospace).
- A short one-line motion and audio mood cue.
- **Illustrative-copy & proxy-medium note** (e.g., `Illustrative sample · stylized proxy for 3D cutaway`)—never stamp `ILLUSTRATIVE`, `SRC:`, `CASE:`, issue numbers, or proxy badges inside the 9:16 video stage.

## Layout, styling, and playback controls

- **Responsive side-by-side grid** (1–3 columns depending on count, centered when showing 1 variation) so every card stays readable at a glance.
- **Auto-play loop on load** so the differences in pacing and feel are immediately visible.
- **Lightweight controls** in a compact top bar:
  - **Play / Pause** toggling all animations cleanly (sync CSS `animation-play-state` and any JS/rAF timers).
  - **Replay from 0s** resetting every direction's timeline to `t = 0` together so hooks can be compared fairly.
  - **Click-to-focus / zoom** on any card to open a larger phone-scale view with its own Replay and Close controls.
- **Theme and standalone browser compatibility:**
  - Style the outer shell and controls with Orca theme variables (`--background`, `--foreground`, `--card`, `--card-foreground`, `--muted`, `--muted-foreground`, `--border`, `--accent`, `--accent-foreground`, `--radius`, `--font-sans`, `--font-mono`), always paired with explicit fallback values (for example, `background: var(--background, #ffffff); color: var(--foreground, #171717)`) so the file renders cleanly in an ordinary browser too.
  - Never redefine Orca tokens on `:root`. Scope each direction's fixed creative palette inside its own stage class/ID.
  - Do not size the layout to `100vh`; let the embed fit the content height.

## Medium and asset rules

- Build every direction in **pure code inside the HTML**: inline SVG, CSS, Canvas 2D, and—only when a direction genuinely proposes 3D—lightweight Three.js loaded from an allowed CDN (`cdn.jsdelivr.net`, `unpkg.com`, `cdnjs.cloudflare.com`, `esm.sh`).
- Load proposed webfonts from `fonts.googleapis.com` / `fonts.gstatic.com` with clean fallback stacks.
- Do **not** include `<audio>` or `<video>` elements, do **not** fetch external images or remote data at runtime, and do **not** run external image generation for direction peeks.
- Use procedural gradients, grain, hatching, or layered vector geometry to express surface feel. Whenever a direction's real production medium would be richer (such as detailed 3D renders, painterly illustration, or photography), note it in the **compact info strip below the stage** (for example, `Stylized proxy · final medium: 3D cutaway`) rather than overlaying a badge inside the 9:16 frame, so the user judges framing, palette, typography, and motion rhythm cleanly.

## Craft bar and proportional verification

- **Two-pass Swap-Test & anti-slop calibration:** Before coding the peek, run [visual craft's two-pass plan and Swap-Test](visual-craft.md#two-pass-plan-and-swap-test-gate-before-coding) across the competing options. Give each direction its own single bold bet, avoid repeating existing boards' palettes unless continuity was requested, and keep unrequested axes clear of the [five AI-default archetypes](visual-craft.md#calibrate-against-ai-default-archetypes).
- **Real differentiation:** vary visual structure, framing, typography, subject treatment, and motion physics across directions—never present the same layout with swapped colors or generic wireframe placeholder boxes.
- **Brief specificity & visual legibility:** draw recognizable, dominant motifs or objects tied to the user's actual topic so each stage communicates its beat even if all on-screen text is hidden. Do not compensate for missing audio or SVG simplicity by stuffing the frame with headers, footers, card grids, or extra annotations.
- **Mark stages for automated linting:** Put `data-stage="<dir-id>"` on each sample phone/video stage container (keeping controls and info strips outside `data-stage`) so `dom_lint.py --html <peek.html>` can scan every direction stage cleanly in one pass.
- **Proportional verification before presenting:**
  - **Automated stage lint & text-budget check:** for DOM/SVG stages, run `python .agents/skills/shortform-production/scripts/dom_lint.py --html <peek.html>` and resolve any `FAIL` hits (corner chrome, tracked caps, `01 / 02` counters, micro-chrome tells like `A · B · C` / `WORD — fragment` / trailing `→`, uniform SaaS-card kits, `ILLUSTRATIVE`/`SRC:` stamps inside stages, or overloaded stage text). Review any `WARN` archetype/headline-accent tells against the brief.
  - **Subtractive pass (Chanel rule):** remove at least one non-essential decorative element or extra label per card that does not earn its space.
  - Confirm the HTML is complete, syntactically valid, under 512 KB, and follows the CDN, media, and CSS fallback rules.
  - Check that timelines loop cleanly and that Play/Pause, Replay from 0s, and click-to-focus work without JS errors.
  - Run a quick headless Chrome console/render check **only when** the peek uses complex Canvas 2D or Three.js scenes where runtime errors or blank canvases are likely; skip heavy screenshot loops for straightforward SVG/CSS peeks to keep exploration fast.

## Accompanying chat summary

Let the animated visual peek carry palette, typography, framing, and motion character. Keep the accompanying chat text concise and complementary:

- Give a brief, scannable entry per direction covering its **editorial angle / intended viewer experience**, **how an episode unfolds**, and **key trade-off**.
- Present the alternatives before giving **one clear recommendation** tied to the user's context, and invite the user to choose, remix elements across options, or redirect.
