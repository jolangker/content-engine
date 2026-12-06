---
name: video-to-board
description: Use when a new creative board should follow the visual, storytelling, motion, or audio style of supplied reference videos, including a local folder of clips from the same creator or style.
---

# Video to Board

Translate reference videos into an evidence-backed creative brief and carry their measured grammar into a reusable board. This skill owns reference acquisition, decomposition, measurement, the reference brief, and reference-fidelity checks. [shortform-board](../shortform-board/SKILL.md) owns direction alignment across layers, the animated direction peek, the board package, and staged review checkpoints.

## Establish and analyze the reference

Read project instructions, query the shared tracker DB (`python .agents/skills/shortform-production/scripts/tracker_db.py boards list`), and read shortform-board. Discussion stays in conversation. Identify the supplied reference folders, video files, or URLs and any user direction already given. When the user supplies reference video or playlist URLs, fetch them into a local gitignored folder under `references/<slug>/` via `python .agents/skills/video-to-board/scripts/reclip_fetch.py download <url...> --out references/<slug>` (backed by the self-hosted ReClip API configured via `RECLIP_BASE_URL` / `RECLIP_API_KEY` in Doppler/`.env`) before running `rea-video` and measurement tools. Request a missing or inaccessible reference before claiming an analysis. A bare invocation does not select an existing board or start production.

Load [rea-video](../rea-video/SKILL.md) to decompose and review each supplied clip. When `COLAB_REFRESH_TOKEN` is configured, offload `rea-video` execution onto a GPU Colab runtime via `python3 .agents/scripts/colab_runner.py rea-video <target>` ([Google Colab offload](../shortform-production/references/colab-offload.md)) instead of running OCR/ASR on a low-RAM CPU VM. Follow [video analysis](references/video-analysis.md) for clip discovery, native audio review routing, and timestamped evidence. For a local reference folder, persist the analysis in its `_analysis/` subfolder before presenting findings. Keep exploration and alignment in conversation and defer board folders and tracker writes until a concrete direction is selected for development.

Distinguish observed evidence, interpretation, and proposed adaptation choices. Capture the reference's recognizable composition, narrative delivery, pacing, motion, and audio relationships faithfully so adaptations are deliberate rather than accidental. Treat episode subject matter as evidence of that episode, not proof of the account's entire niche.

## Present the reference brief and align through shortform-board

After analysis, present an evidence-backed reference brief in natural Indonesian with:

- A concise reading of the reference, supported by representative timestamps and any important access limits.
- The saved analysis path for local references.
- A **3-tier adaptation matrix** separating what is locked from what adapts:
  - **Essence (cannot change without losing the reference's identity):** recurring story beat shape, spatial/cutaway framing logic, and primary rhythm band.
  - **Character-shifting (explicit user decision):** visual medium/dimensionality, camera grammar, light/color logic, and voice-led vs music-led audio structure.
  - **Safe to change (adapted to the new channel/topic):** palette tokens (measured via `clone_measure.py`), open-licensed typeface stand-in (ranked via `font_match.py`), target language/voice, and original illustrative subject matter.
- Uncertain details requiring a proposed substitute.
- The [measures](references/video-analysis.md#measure-each-clip) per clip and the story shape the beat maps share, with candidate numbers for the board's production contract and the measure each comes from.
- A transfer test: a beat outline for a different, illustrative topic set row by row beside one reference's beat map, with planned times, so a difference in structure or pace is visible before anything is built.
- Audio stated as decisions: the narration voice's character, music use or none, and effect density, each marked heard, measured only, or proposed.

Hand the brief directly into `shortform-board`'s [layered concept alignment](../shortform-board/SKILL.md#separate-the-layers-of-the-concept) and [animated direction peek](../shortform-board/references/direction-peek.md):

- Separate the proposed direction into `shortform-board`'s three layers (**Editorial framework**, **Content concept**, and **Visual direction**), marking missing content scope or unresolved adaptation decisions as open choices or proposals rather than settled specs.
- Always deliver an ephemeral [direction peek](../shortform-board/references/direction-peek.md) showing **1–3 adaptation variations** grounded in the analyzed reference (for example, a faithful adaptation alongside 1–2 distinct character-shifting or safe-to-change variations) before locking a direction or creating any board files.
- Invite the user to discuss, mix across layers, refine, or pick a direction—keep the conversation in `shortform-board`'s alignment flow instead of immediately asking whether to build the full board.

Whenever the user supplies direction, remixes, or corrections, update the layered synthesis (and refresh the direction peek when visual options change) until the user explicitly selects a direction for development.

## Carry reference evidence into the staged build

Once a concrete direction is selected in `shortform-board`, follow `shortform-board`'s [board files and state](../shortform-board/references/board-files.md), look/spec guidance, and **staged review checkpoints** (visual package first, then editorial framework and contract, unless the user explicitly requests editorial-first or a combined pass):

1. **Board folder and provenance:** Create the board at its collision-checked registered path (`boards/<slug>/`) using the existing board package schema. Record the chosen direction, reference provenance, and deliberate adaptations in `DIRECTION.md`. Save timestamped evidence, coverage limits, and selected supporting frames in board-local `references/ANALYSIS.md`, linked from `DIRECTION.md`, while keeping full local clip outputs in the source `_analysis/` directories.
2. **Visual package checkpoint (`style-board` + `motion-preview`):** Follow `shortform-board`'s [visual package workflow](../shortform-board/SKILL.md#build-and-review-the-visual-package). Translate accepted visual rules into `frame.md`, show independent sample compositions with original illustrative material in the static style board, and build the motion preview as a pilot scene of the chosen direction. Before presenting this checkpoint, verify reference fidelity:
   - Check the motion preview's first motion, held share, and speaking pace against the reference measures, recording any deliberate departures.
   - Generate a side-by-side proportion and palette comparison sheet (`python .agents/skills/video-to-board/scripts/compare_frames.py --reference <ref-frame> --ours <preview-frame> --out <board>/references/compare-look.png`, keeping raw private reference pixels in gitignored `_analysis/` when required) and inspect alignment of subject scale, caption band, and palette hierarchy.
   - Verify visual source/preview agreement, font loading, and text readability. Present the visual package for user review (`awaiting_review`, leaving the board `draft` until editorial is also accepted).
3. **Editorial framework and contract checkpoint:** After visual feedback is resolved (or in the user's requested order), follow `shortform-board`'s [editorial workflow](../shortform-board/SKILL.md#develop-the-reusable-editorial-framework) to write `EDITORIAL.md` and `CONTRACT.json`. Seed measurable contract limits from the reference measures and cite them in `sources`, recording remaining conceptual motion and audio rules in prose. Present for editorial review, and mark the board `approved` only when both visual (including motion preview) and editorial layers have been accepted by the user.

## Verify and hand off

Confirm links, tracker parsing, registered board path, and validated `CONTRACT.json` once editorial is in scope. Report any remaining unknowns rather than filling them with unrelated board defaults.

Deliver the board path, inspected artifacts in scope, a concise account of the adopted style and adaptations, and the board's actual approval state. Episode work, generated audio, publishing configuration, external publication, and Git commits require their own requests.
