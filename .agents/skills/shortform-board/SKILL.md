---
name: shortform-board
description: Explore, create, or revise reusable creative boards for short-form content, including editorial and visual direction, static style boards, playable motion previews, board-level narration voices, and destination account lists. Episode scripts, storyboards, and finished videos belong to shortform-production.
---

# Shortform Board

Develop a creative system that can guide multiple productions. A board is the package of editorial and visual decisions plus its reference artifacts; the style-board image is one part of that package. Each board can have its own framework, tone, typography, palette, shapes, motion language, and audio direction.

## Establish context and the requested endpoint

Read project instructions and query the shared tracker DB (`python .agents/skills/shortform-production/scripts/tracker_db.py boards list`), then read the relevant existing board documents. Distinguish a new direction, continuation, revision, comparison, or discussion. An approved board is context, not a universal template. Reuse its decisions only when the user requests continuity.

For a new board derived from supplied reference videos, load [video-to-board](../video-to-board/SKILL.md) first. It owns reference acquisition, decomposition, measurements, the evidence-backed reference brief, and reference-fidelity checks. Once analysis is complete, continue through this skill's layered direction alignment, animated [direction peek](references/direction-peek.md) (1–3 adaptation variations grounded in the analyzed reference), and staged visual and editorial review checkpoints.

If invoked without context, briefly show available boards and ask whether the user wants to continue an existing board or start a new one—from a **visual style template** ([style templates](references/style-templates.md)), a **new brief from scratch**, or **reference videos** (`video-to-board`). If the request already says to explore a new board without picking a visual style, offer the choice between picking a starter template from [style templates](references/style-templates.md) or exploring from a fresh brief, and ask only the missing creative seed: what it should communicate or feel like, what they already picture, or which references to use. Use project context where available; avoid repeating intake already answered in the conversation.

When the user selects a visual style template (or requests one by name such as `kurzgesagt`, `low-poly`, `minecraft`, `stick-figure`, `zach-3d`, or `minimal-monochrome`), follow [style templates](references/style-templates.md#workflow-when-a-user-selects-a-template): pre-seed the visual layer from the template's `frame.md` and reusable kit/reference code, record provenance in `DIRECTION.md`, and proceed directly to any requested tweaks plus the editorial framework, `CONTRACT.json`, static style board, and motion preview. Shot primitives (`graph`, `map-route`, `breakdown`) can be added to any board's motion vocabulary as needed.

Discuss before making board artifacts when the user asks to discuss. A discussion, bare invocation, or ephemeral [direction peek](references/direction-peek.md) during exploration does not create a board folder or tracker entry. Once a concrete direction is selected for development, or the user requests a persistent visual artifact, read [board files and state](references/board-files.md), choose a stable slug, and save the work there. Preserve a provisional direction as draft when it has not been accepted.

For destination-account setup or changes on an existing board, use [destination accounts](references/board-files.md#destination-accounts). This operational edit does not require creative exploration, new style-board exports, or another approval of unchanged editorial/visual direction.

For narration-voice configuration, use [narration voice](references/board-files.md#narration-voice). Update the operational configuration and direction note in place; existing creative approval and exports remain valid.

For supplied URLs or references, inspect the actual material using the project's research tools. Identify observations separately from creative proposals. If access is incomplete, state that limit rather than claiming to have analyzed the entire account or reference.

## Explore distinct directions

For visual exploration, a new visual package, or a visual revision/revamp, read [visual craft](references/visual-craft.md) before proposing or building the treatment. It governs art direction, the [clean-frame and text-restraint default](references/visual-craft.md#clean-frame-and-text-restraint-default) (picture-led stages, strict on-screen text budget, and zero unrequested headers/footers/meta-chrome from the first pitch onward), static composition studies, and rendered critique. When the chosen direction uses 3D, follow its [reusable 3D treatment](references/visual-craft.md#define-a-reusable-3d-treatment) branch to develop the look, review rendered studies, and record production inheritance. Editorial-only discussions, narration-voice changes, and destination-account configuration do not need this branch.

For an open brief, first understand the audience experience, intended emotion, content purpose, and viewing surface. Ask only for missing information that materially changes the exploration. If the user has no picture in mind, offer a small number of clear starting choices instead of a long questionnaire.

Present roughly three to five genuinely different directions when breadth is useful, or 1–3 adaptation variations grounded in the analyzed reference when continuing from `video-to-board`. Vary narrative viewpoint, framing, composition, or format as well as visual treatment. Avoid a menu whose only difference is color. Whenever proposing visual directions—initial exploration, `video-to-board` adaptation rounds, remix/combination rounds before selection, or visual revamps of an existing board with options—read and follow [direction peek](references/direction-peek.md) to deliver an ephemeral animated HTML preview alongside the pitch.

When a direction peek accompanies the options, let the animated preview carry palette, typography, framing, and motion feel, and keep the chat text concise and complementary:

- What editorial angle and audience experience each direction delivers.
- How a typical episode unfolds and what its main trade-off is.
- A short illustrative phrase or situation when it helps comparison.

When pitching without a direction peek (such as an editorial-only exploration), also make concrete what fills the frame and how motion would carry meaning. Present the alternatives before recommending one, with a reason connected to the user's context. Treat mixing, rejecting, and redirecting as valid responses. A developed user idea can go directly to refinement; a fixed number of pitches is not required.

## Separate the layers of the concept

Make the following distinctions clear so the user can choose a combination:

| Layer | Decisions |
| --- | --- |
| Editorial framework | Content purpose, niche or scope, audience experience, and any account identity or sourcing standards needed. |
| Content concept | Reusable approach to the material: format, viewpoint, structure, or organizing principle. |
| Visual direction | Palette, typography, composition, shapes/media, motion character, and audio mood. |

Recommend a coherent combination after showing the meaningful alternatives. Confirm the chosen direction through the user's response before developing its visual package in the normal collaborative flow. A user-delegated choice can be made and recorded with its reason; it is not user approval of later unseen work.

## Make the visual direction concrete

Read HyperFrames' [look guidance](../hyperframes/references/look.md) before developing the visual package (keep its slide-deck presets opt-in only, never as a default fallback for video boards). Apply [composition numbers](../hyperframes/references/spec.md#composition-numbers), [banned defaults](../hyperframes/references/spec.md#banned-by-default), and—for vertical boards—[platform safe zones](../hyperframes/references/types/vertical.md#the-platforms-own-ui) when turning a new direction into measurable rules, and record the board's rules in `frame.md`. Static board work uses these references directly.

Translate the chosen direction into specific proposed tokens and rules: color values with roles, font families with expressive and functional roles, visual primitives, composition principles, meaningful movement, and audio direction. Explain why those choices fit the content. Keep these proposals distinct from accepted decisions.

## Build and review the visual package

When the user asks to see the direction, make a visual artifact, not just a written list. Use editable HTML/SVG or another suitable local source for typography and abstract geometry. Choose image-generation or design tools only when their capabilities fit the requested material.

Show the palette, actual typefaces, key primitives, and a few independent sample compositions that exercise different communicative needs. Include a compact motion vocabulary as static poses when relevant. Keep sample video frames clean per [visual craft's clean-frame default](references/visual-craft.md#clean-frame-and-text-restraint-default); place study labels (marking them as independent illustrative studies rather than an episode sequence) and caveats on the surrounding board sheet or in `DIRECTION.md` rather than stamped inside the sample frames. Verify factual claims before reusing any illustrative copy in production.

Render the static board to a reviewable image, inspect it, and fix clipping, missing fonts, illegible text, or mismatched tokens. Preserve font files and licenses when needed for reliable viewing. Offer or produce PDF when useful or requested.

As part of building a new board's visual package, build and render its [motion preview](references/motion-preview.md): a pilot scene with the hook, one explanation beat, one transition and the board's sound. Include it in the same visual review as the static board; approval requires it. A visual discussion or static-only endpoint is delivered as requested and leaves the board `draft`. For revisions, refresh the preview when the changed direction affects what it demonstrates, and add one when requested.

Apply the [visual craft review](references/visual-craft.md#review-the-rendered-work) to the rendered studies before presenting this checkpoint; record its findings and corrections with the board's existing review notes.

Present the board and wait for visual feedback in collaborative work. Apply revisions to the affected parts and update the corresponding spec and exports. A visual approval accepts that visual revision; it does not silently approve an editorial framework that has not been presented.

## Develop the reusable editorial framework

Use the chosen concept and accepted decisions to define content scope, intended audience experience, and reusable format rules. Add pillars, narrative structures, voice, depth, or endings where the concept needs them. Use illustrative material to show how the decisions guide different productions.

Apply account constraints when recorded for this board or explicitly supplied for the current request. An editorial-first request can develop this layer before visual design; preserve dependencies and approvals rather than forcing one sequence.

Record domain-specific sourcing and interpretation rules in the board's editorial guidance. Keep illustrative topics distinct from verified claims; verify episode claims during production using the production skill's research reference.

Restate the rules a finished episode can be checked against in the board's [production contract](references/board-files.md#production-contract): measured limits such as duration, scene count, caption region and audio roles, plus the judged statements that define the format. Productions are gated against this file, so a rule kept only in prose is one the gate cannot hold.

Present the framework for review and record the user's response. When visual and editorial approvals cover the current versions, the reviewed visual package included the motion preview, and the requested board package exists, mark the board approved without requesting a redundant final confirmation. If the user delegates creation without intermediate review, deliver a completed draft for review; only mark approved when the user actually accepts it.

## Finish, resume, and hand off

- Keep the current phase, confirmed choices, pending questions, and next action in the board's `DIRECTION.md`. Keep root tracker entries small as defined in the storage reference.
- On continuation, inspect the actual files and current feedback, reuse accepted work, and continue from the unresolved layer. A brief "go" approves only the result or recommendation currently presented.
- Respect partial endpoints such as options only, visual direction only, or style board only. Report the actual completed scope and retain unfinished work as draft or awaiting review.
- For revisions of an approved board, follow the storage reference's version-preservation rule. Keep existing productions on their recorded direction until a change is requested.
- Deliver the board path, static preview, playable motion preview when in scope, and concise direction summary, with source links and any remaining review clearly identified. Load `shortform-production` only when the user asks to turn material into an episode; board creation alone does not create a production folder or entry.
