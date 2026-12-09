# Research and script

Use this reference for research, factual claim revision, or script development. Read the selected board's editorial guidance for domain-specific rules; use the production brief when direction is supplied directly. Apply only the branches the production needs.

## Resolve research needs

Start after topic selection, from the selected episode's research needs and supplied sources. The discovery shortlist contains provisional editorial ideas; investigate only the selected topic rather than researching every candidate. Research may establish facts, provide context, or supply creative references. Record findings and their intended use in `SOURCES.md`, distinguishing evidence from creative inspiration. This stage is complete when each identified need is resolved or the brief reflects its remaining limitations. Skip it when no research is needed.

## Verify factual claims

In `SOURCES.md`, map each substantive factual claim to its supporting source URL, relevant evidence, and important qualifications. Choose sources suited to the claim: primary records for events and data, original studies for research findings, and authoritative references for definitions. Check that the source supports the actual scenario and wording. Use current sources when the answer could have changed.

For each claim:

- Separate documented facts, interpretation, and illustrative examples.
- Verify terminology, scope, and applicability to the episode's example.
- Preserve uncertainty and distinguish association from causation where relevant.

Claim verification is complete when every substantive factual claim has support or is narrowed to match the evidence. Record unresolved gaps and revise or omit unsupported claims. Keep fictional and illustrative material identifiable in its intended context.

## Write with script craft

For every production, read [hook and script craft](script-craft.md) when writing or revising hooks or scripts. It owns the word budget, *Illusion of Novelty* reframing, the three-part hook, *Story Loop* body retention (stakes, big question, head fake, cascading re-hooks), writing for the ear, and the cold read; this reference owns research, hook selection, review checkpoints, automation, and artifact storage.

Resolve voice, structure and limits from the current user instructions, the selected board, the production's contract and its brief. Reuse known inputs and ask only for material gaps. Keep authoritative hook choices in `EPISODE.md` and the script in `SCRIPT.md` under the production directory.

## Select the hook before drafting

When the topic is locked and research is complete (or explicitly unnecessary), and the requested endpoint includes script development, draft **5 hook candidates** internally across distinct `stop_scroll` / `retention` mechanisms from [hook-formulas.json](hook-formulas.json), run `script_lint.py` to check weakest-link score, bilingual guardrails, and working-title alignment, and present the **top 3 distinct hook options** before writing the script. When a board is selected, check `python .agents/skills/shortform-insights/scripts/insights.py brief --board <slug>` (owned by [shortform-insights](../../shortform-insights/SKILL.md)) if not already loaded during topic discovery so historical 3-second hook hold (`100 - reels_skip_rate`), retention (`averageViewPercentage`), outlier multiples, winning hook formulas, and cached **Audience Comment Signals** (recurring technical questions, field objections, and pricing/cost pushback from `post_comments`) inform the bottlenecks researched, hook options, and recommendation (note clearly when no performance data exists yet). Each surfaced option contains its [three parts](script-craft.md#write-the-hook-as-three-parts) (the spoken opening line(s), frame 0 and the complementary on-screen line), a working title + cover text hypothesis, its `formula_id` and `fails_when` check, a short explanation of its angle or audience appeal, and a promise the researched episode can fulfill. Vary the framing and psychological layer, not just synonyms; keep every factual implication within `SOURCES.md`. Record the chosen `Formula:` (`formula_id`) explicitly in `EPISODE.md` so `insights.py` can attribute post-publish performance back to hook formulas. Recommend one option with a brief reason and present all 3 for human selection; delegated selection follows [presentation and durable records](invocation.md#presentation-and-durable-records).

Record the numbered options, recommendation, and pending choice in `EPISODE.md`. By default, set `stage: script`, `status: awaiting_review` with `next_action: choose hook`, present the options, and wait for the user's selection or supplied alternative. At this point `SCRIPT.md` has not been drafted. Topic approval and completed research do not select a hook; a script-only endpoint still includes this checkpoint. A research-only endpoint stops with the research deliverable and does not enter hook selection.

Once the user chooses, record the selected opening and its provenance in `EPISODE.md`, then draft the script around that hook. If the response does not identify a choice, resolve it before drafting. A previously selected hook or supplied final script is reused; do not reopen the choice unless a requested revision or changed evidence invalidates it. A materially new factual claim in a user-supplied hook needs verification before use.

Active automation or explicit delegation of hook selection replaces the human choice: record the 3 options and recommendation in `EPISODE.md`, select the strongest supported hook with a reason, and continue within the requested endpoint. The options remain internal unless requested; the selected hook can be included in a grouped progress update. Mark it as an agent choice under delegated authorization, not human approval. Follow [automation activation](invocation.md#activation): pending `after-hook`, `after-script`, and `after-storyboard` keep this human choice unless an earlier choice is separately delegated while preserving the activation checkpoint; user hook selection activates `after-hook` before script drafting. Permission to skip script review alone does not delegate hook selection.

## Develop the script

Use the selected hook and board or brief to determine structure, vocabulary, tone, pacing, and ending. [Budget the words](script-craft.md#budget-the-words-first) from the resolved voice's measured pace before drafting. Preserve the chosen opening, build body tension through [Story Loop](script-craft.md#hold-attention-through-the-body-story-loop) turns and cascading re-hooks (unless the board's `EDITORIAL.md` locks another spine), and deliver the opening promise explicitly in the payoff. Write the copy, dialogue, narration, or action required by the format. Assess the result against the intended audience experience and duration.

Keep narration or dialogue separate from exact on-screen copy when both are used. Label estimated timings and replace them with measured timings when available. Keep factual implications in visuals within the same evidence boundaries as the text.

Apply the selected board's POV and dialogue rules before script review or delegated verification. When a board requires a continuity check, record its audience/actor mapping and result in EPISODE.md; read the complete spoken sequence without visual or metadata cues, resolving every pronoun, speaker change and instruction recipient against the opening situation. Repair unresolved roles before the script advances to storyboard approval or synthesis. Carry the accepted mapping through the final synthesis text, spoken captions and storyboard actors, and recheck adaptations that change speaker cues. Board-specific rules and examples remain in that board's editorial guidance.

The script is ready for review when `episode_qa.py --production productions/<slug> --stage script` passes, its [script check](script-craft.md#record-the-script-check) is recorded with every item passing, it meets the brief's purpose, voice guardrails, and format, and any substantive factual claims map to supporting sources. Include source attribution in delivery copy when required by the board or brief. Preserve research links in the production.
