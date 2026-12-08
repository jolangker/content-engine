# Visual craft for new and revised boards

Use this branch for visual exploration, new style boards, and visual revisions or revamps. `shortform-board` retains ownership of the package, state, review, and handoff. When pitching multiple competing visual directions before one is selected, use [direction peek](direction-peek.md) for the ephemeral animated comparison; full static studies, `frame.md`, and rendered export reviews apply once a direction is chosen for development.

## Establish the visual context

Read HyperFrames' [look guidance](../../hyperframes/references/look.md) for visual-spec precedence (treat its slide-deck presets as opt-in deck looks only, never as a default fallback for video boards), [composition numbers](../../hyperframes/references/spec.md#composition-numbers) and [banned defaults](../../hyperframes/references/spec.md#banned-by-default) for measurable rules and anti-slop guardrails, and—for vertical `9:16` boards—[platform safe zones](../../hyperframes/references/types/vertical.md#the-platforms-own-ui). For 2D/2.5D illustrated or mechanical boards, read [procedural mark-making and cutaways](illustration-and-mechanisms.md) to define a physical mark-making hand (tapered strokes, washes, part-anchored hatching, risograph, cut-paper, or 3-layer split housings via [`assets/procedural-kit/mark-making.js`](../assets/procedural-kit/mark-making.js)) and [explainer grammars and motion presets](../../shortform-production/references/motion-and-grammars.md#4-emotion-to-motion-personality-presets-for-boards--episodes) to translate emotional character into concrete timing tokens. Use editable HTML/SVG/Canvas or another suitable local source for static studies. Reuse board-local font files and licenses; keep new required assets with the board.

### Clean-frame and text-restraint default

New boards, direction peeks, and visual revamps default to a **picture-led, chrome-free stage** unless the user or an analyzed reference explicitly calls for persistent HUD or editorial chrome:

- **Hero image first, bare frame by default:** Let the subject, environment, and physical action carry the beat and fill the frame (`>= 40%` width or height). Keep the video stage bare of top headers, footers, corner tags, numbered kickers (`01 / 02`), source/illustrative stamps, or decorative HUD overlays.
- **Strict on-screen text budget:** Narrated video explains through voice and motion, not stacked text. Default to at most **1–2 active text elements on screen at once** (for example, one short caption line, or one brief focal number/label anchored to the active part plus the caption). Cut words instead of shrinking type.
- **Respect platform safe zones:** On `9:16` (`1080x1920`), keep the top `168 px` and the bottom platform-UI zone free of headers, footers, or non-caption text; place captions only in the dedicated caption band.
- **Minimal typography and annotations:** Select only the font roles the visual language genuinely uses—do not invent a monospace role by default. Add part annotations only when an object genuinely requires identification, and reveal one label at a time as its part acts rather than dumping a fully labeled diagram at once.
- **No-text read test:** Hide all on-screen text while designing; if the subject and motion stop communicating the beat, strengthen the visual staging instead of adding more labels.
- **Keep meta-notes off-canvas:** Place illustrative-copy disclaimers, provenance/source notes, board titles, and proxy-medium notes in the surrounding board sheet, info strip, or `DIRECTION.md`—never inside the sample video frame.

For a chosen 3D direction, follow [reusable 3D treatment](#define-a-reusable-3d-treatment) below using the internal [Three.js craft guide](../../shortform-production/references/threejs.md) and [headless Blender 5.2 craft guide](../../shortform-production/references/blender.md).

On a revision, inspect the current visual source, rendered samples, `frame.md`, and latest feedback first; record which aspects are being preserved or reworked. Broader visual replacement follows the user's requested scope. Preserve the approved version as required by [board files](board-files.md#revising-an-approved-board).

Typography, palette, illustration, and medium must serve this board's audience and subject. Keep frames clean and visual-first: use text sparingly with measured readability, and add labels only when a specific relationship cannot be read from the picture alone. Actual user feedback and approval come from the conversation.

## Develop a visual argument

Ground the treatment in supplied references, the subject's materials or visual culture, and the intended audience experience. If an open brief needs outside visual input, inspect a small relevant reference set before settling the direction. Record source links and observed features separately from proposed adaptations in `DIRECTION.md`; reference-video analysis stays with `video-to-board`.

### Calibrate against AI-default archetypes

Where the brief or an analyzed reference pins down a look, follow the brief—even when it overlaps a familiar aesthetic. Where an axis is left open, spend that freedom on the subject's own material world instead of falling into one of these five generated-design defaults:

1. **Warm cream + serif + terracotta:** off-white/cream ground (near `#F4F1EA`), high-contrast serif display, and terracotta/warm-clay accent (near `#D97757`).
2. **Near-black + acid/vermilion:** tinted dark ground (`#0B0B0B` / `#111`) paired with a single bright acid-green or vermilion accent and monospace chrome.
3. **Fake broadsheet:** hairline grid rules, zero border-radius, and dense newspaper columns applied to non-editorial subjects.
4. **SaaS-card kit:** content chopped into 3+ identical rounded cards with one uniform border-radius, soft grey drop shadows (`rgba(0,0,0,.1)`), and decorative gradient washes.
5. **Template micro-chrome & default type tells:** middle-dot meta strings (`A · B · C`), spaced em-dash tags (`WORD — fragment`), trailing arrows (`→`) on labels, numbered markers (`01 / 02`) on non-sequential items, and reflexively accenting a single word in italic or accent color inside every headline.

Apply two positive design disciplines instead:

- **Structural devices encode information:** Use borders, dividers, eyebrows, and numbering only when the content carries a real boundary, taxonomy, or sequence; otherwise omit them.
- **Spend your boldness in one place:** Commit to one memorable focal decision (silhouette, physical mark-making medium, typographic scale, or signature motion move) and keep everything around it quiet and disciplined.

### Two-pass plan and Swap-Test (gate before coding)

Before writing HTML, SVG, Canvas, or 3D code for a new board, direction peek, or visual revamp, work in two explicit passes:

1. **Pass 1 — Compact visual plan:** Write a brief token and structure plan in working notes or `DIRECTION.md`:
   - **Palette:** 4–6 named hex roles grounded in the subject's materials or visual culture.
   - **Type:** 1–2 distinct families and their explicit roles (never add an unused monospace role).
   - **Layout concept:** one-sentence spatial idea + rough frame map or ASCII wireframe showing hero dominance (`>= 40%`) and alignment.
   - **One bold bet:** the single visual or physical mechanic that makes this board unmistakable.
   - **Cross-board check:** scan existing boards (`tracker_db.py boards list` and their `frame.md`) so a new board does not silently recycle an existing board's palette or visual archetype unless continuity was requested.
2. **Pass 2 — Swap-Test critique:** Substitute an unrelated topic into this plan. If the palette, typography, or layout would transfer unchanged without losing meaning—or lands on one of the five AI-default archetypes unasked—revise the generic choice and record what changed and why before writing code.

For static studies, retain the design rationale in board-local Markdown, either in `DIRECTION.md` or a linked study file. Export a reviewable PNG and a PDF when requested or useful. Integrate the selected treatment into the editable board source and canonical `frame.md`; the study does not replace the reusable package. Keep only references and assets actually useful to the direction, with their provenance and applicable licenses.

Build independent samples that exercise different communication needs appropriate to the board, such as a focal image, an interaction, or a detailed explanation. Carry a recognizable identity across them while varying composition. Use static poses to illustrate movement and the board's [motion preview](motion-preview.md) to verify its timing and readability in playback.

## Define a reusable 3D treatment

Use this branch when a selected direction includes 3D or the user requests a 3D revision. Preserve the accepted medium on other board work. Read [Three.js craft](../../shortform-production/references/threejs.md) (and [headless Blender 5.2 craft](../../shortform-production/references/blender.md) when baking custom `.glb` kits or offline renders via `blender_kit`) for deterministic frame seeking, metric grounding, materials, lighting, and asset optimization. Technical examples support the board's chosen style rather than prescribing photorealism.

Record the following decisions where they apply in the body of the board's canonical `frame.md`, using the existing visual-guidance format. Keep recognized visual tokens in their existing frontmatter fields; these decisions do not introduce new HyperFrames YAML keys.

| Decision | Reusable direction to capture |
| --- | --- |
| Form | Realism or abstraction, silhouette/detail level, edge treatment, and rules for cutaways or exploded assemblies. |
| Materials | Surface families, color roles, roughness/reflection character, and how transparency preserves important relationships. |
| Light and depth | Key/fill/rim intent, environment/background, contact shadows, contrast, and subject separation. |
| Camera and movement | Framing, perspective, distance, camera versus object movement, pacing/easing character, and readable holds. |
| Finishing and annotations | Depth-of-field/bloom restraint, image clarity, caption clearance, minimal optional label anchors, and chrome-free framing unless the format requires fixed board chrome. |

Use concrete values or ranges when they materially determine the intended look; tie dimensions to a stated scene scale. Distinguish identity rules from per-episode choices so the board supports varied compositions. The episode owns its objects, exact camera path, timings, runtime version, and performance budget.

Develop independent static studies that exercise this treatment, including the detail or spatial relationship most likely to become unclear. Retain editable scene source and required local assets under the board folder, with provenance/licenses, and use actual rendered poses in the style-board source/export. Reuse the board's current source layout when it can host the studies; a 3D study needs no production folder or HyperFrames video initialization. Reference imagery can guide the look but does not establish that the implemented materials and lights match it.

At the existing visual review, inspect silhouette, material separation, shadows/reflections, important contact points, finishing, and annotation clearance at phone scale. Use static start, hold, and end poses when movement direction needs explanation. Where applicable, check these states and their transitions in the motion preview. Record inspected studies and unresolved limits in `DIRECTION.md` alongside the normal review notes.

Before handoff, reconcile the selected treatment in `frame.md`, rendered studies, and recorded visual revision. Link the reusable scene source/assets from that guidance where needed. Productions inherit this accepted treatment under [Three.js craft](../../shortform-production/references/threejs.md), then build and verify their own timeline. A draft study stays a proposal until accepted under shortform-board's existing review policy.

## Review the rendered work

Inspect the actual exports at board scale and the sample compositions at phone viewing size. Assess:

- **Specificity:** identify the visible decisions that connect the design to this subject and audience. Rework interchangeable motifs or layout habits where the brief leaves room.
- **Communication:** the focal image, spatial relationship, or action carries the intended idea. Hide all on-screen text to verify the picture communicates the beat on its own; cut redundant titles, subtitles, or callouts rather than explaining the visual in prose.
- **Range:** samples address distinct needs while sharing the same illustration, type, and material language. Similarity follows identity rather than duplication of one layout.
- **Craft:** hierarchy, spacing, contrast, font rendering, safe-zone clearance, and intended overlaps remain readable at viewing size. Confirm the sample frames honor the [clean-frame default](#clean-frame-and-text-restraint-default) and HyperFrames' [banned defaults](../../hyperframes/references/spec.md#banned-by-default) (zero unrequested headers, footers, corner tags, `01/02` counters, micro-chrome tells, or off-canvas metadata stamped inside the frame). For HTML/SVG style boards and direction peeks whose stages use DOM text, run `python .agents/skills/shortform-production/scripts/dom_lint.py --html <file>` (marking sample frames with `data-stage`) to catch chrome, uniform card kits, and stage text-budget leaks automatically. Refine the existing composition before adding elements to solve a weak focal point.
- **Subtractive pass (Chanel rule):** after inspecting the first rendered draft, identify and remove at least one non-essential accessory (extra label, decorative border/pill, card wrapper, secondary accent, or redundant ornament) before presenting—or note explicitly why every remaining element carries irreplaceable meaning.
- **Fidelity:** source, exports, and `frame.md` agree, and the result respects the accepted constraints and requested revision scope.

Fix observed weaknesses and inspect the affected export again. In the existing visual review notes in `DIRECTION.md`, record the inspected revision, specific findings, corrections, and any remaining limits. Present the result at `shortform-board`'s existing visual checkpoint; this review adds no separate approval gate. Colors, font names, or a checklist score alone do not establish visual quality.
