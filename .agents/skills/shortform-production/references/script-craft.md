# Hook and script craft

Read when writing or revising a hook or a script. The selected board's editorial guidance and the production's `CONTRACT.json` decide structure, voice and limits; this reference holds the shared spoken-script craft across short-form and long-form boards. [Research and script](research.md) owns research, the hook-selection checkpoint and storage.

HyperFrames' [vertical](../../hyperframes/references/types/vertical.md) (for 9:16 short-form), [explainer](../../hyperframes/references/types/explainer.md), and [script and pacing](../../hyperframes/references/film.md#script-and-pacing) guidance supply the format craft: the first second, muted viewing, worked examples, and words per scene. Apply the guidance matching the production's aspect ratio and runtime; the contract's numbers take precedence where they differ.

## Budget the words first

A script is sized from the measured pace of the voice that will read it. Resolve the voice under [audio generation](audio.md#voiceover-providers-adapter-architecture), then from the project root:

```bash
python .agents/skills/shortform-production/scripts/episode_qa.py --budget <WORDS> --voice <VOICE_ID> --production productions/<slug>
```

It reports that voice's words per second across recorded productions, the predicted narration and film seconds, whether the film fits the contract's duration, and `words_for_range`. Write to that word range. For a voice with no recorded production, plan at 2.4 words per second and budget again after its first take. Budget before synthesis: a take that misses the duration costs a regeneration.

## Write the hook as three parts

A hook is what the viewer hears, sees and reads in the first seconds, decided together alongside a working title so the click and the opening confirm the same promise across all target platforms (Instagram Reels, Facebook Reels, TikTok, YouTube Shorts, and YouTube 16:9):

- **Spoken line.** The first sentence immediately confirms the title or cover promise, names a concrete situation, action or result, and carries the open tension or question without throat-clearing (*"hey guys"*, *"di video kali ini"*, channel intros, or unearned subscribe/follow pitches). Keep sentence 1 inside `hook.first_sentence_max_seconds` (5 seconds by default, about twelve words) and do **not** close the curiosity gap inside sentence 1 with premature *"because / karena / artinya"* explanations.
- **Frame 0.** State what is already on screen at the first frame (the subject, the result or the action under way) and what changes within the first second.
- **On-screen line.** The words a muted viewer reads at the target viewing scale (phone width for 9:16 short-form, or clean landscape HUD/title framing for 16:9 long-form) while the spoken line plays: the cover line, hook headline, or contextual label. Use **complementary words** rather than echoing the spoken line verbatim.

### Pair stop-scroll and retention triggers

Consult [hook-formulas.json](hook-formulas.json) (18 bilingual, evidence-compatible formulas with explicit `fails_when` guardrails). Strong hooks pair two complementary jobs across the opening seconds:

- **Stop-scroll (0–2 s):** `negation-myth-buster`, `specificity-data`, `contrarian-flip`, `direct-question`, `the-mistake`, `the-warning`, `the-comparison`, `direct-address`, or `deadline-shift`.
- **Retention / open loop (2–5 s+):** `curiosity-gap`, `paradox-contrast`, `premature-build-turn`, `mid-action-story`, `the-reveal-receipt`, `the-teardown`, `the-experiment`, `counted-value-stack`, or `the-clock`.

Draft **5 hook candidates** internally across distinct formulas (for boards with a locked hook pattern such as `budidaya-di-halaman`, keep the board signature and vary the stop-scroll specificity/tension inside the open slots), score them with `script_lint.py`, and surface the **top 3** distinct options:

```bash
python .agents/skills/shortform-production/scripts/script_lint.py --hooks-file candidates.txt --title "<working title>" --on-screen "<frame 0 line>"
```

Each surfaced option carries all three audiovisual parts, its working title + cover hypothesis, its `formula_id` and `fails_when` check, its weakest-link panel (`60% mean + 40% min`), and the promise the episode pays. Treat `script_lint.py` scores as a **structural red-flag linter**, never as a virality predictor: a low score signals a weak draft to revise; a high score is not a guarantee of views.

## Write for the ear and the picture

- **One sentence, one visible event.** Each sentence names something the picture shows while it is spoken. Move a sentence to where its picture is, or cut it.
- **Short spoken clauses, concrete nouns and verbs.** A term enters at the moment it is used. Spell numbers, units and abbreviations the way they are said.
- **Turn early (anti-cliff).** The first shortfall, surprise, or causal turn arrives while the viewer is still deciding to stay (0–5 s / contract `hook.turn` on short-form; 0:15–0:45 with zero channel intro or subscribe pitch on long-form).
- **Mark the beats.** Where a scene runs longer than about 19–24 spoken words, list the visible changes inside it, one per phrase, so the storyboard inherits a beat for every stretch of narration.
- **Pay the promise explicitly.** Return to the opening situation and deliver the promised payoff clearly so the viewer feels the loop close.
- **One clean close (plus loop point on 9:16).** End with **one** focused ask or reflection (never stack like + comment + subscribe + share). On 9:16 short-form boards without a fixed sign-off, consider a **loop point** where the closing line sets up or echoes sentence 1 on replay.
- **Separate the layers.** Keep narration, captions and on-screen copy as separate lines in `SCRIPT.md`; on-screen copy adds to the spoken sentence.
- **Respect board voice guardrails.** Honor the board's `voice.banned_phrases` (banned AI/influencer cliches) and `voice.wont_claim` (hard claim boundaries) in `CONTRACT.json` / `EDITORIAL.md` before synthesis.

## Long-form structure and chapter pacing

When the board or contract targets a long-form runtime (for example 16:9 horizontal explainers or documentaries spanning multiple minutes and acts):

- **Partition into chapters/acts:** Organize the continuous script along clear act breaks (`ch01`, `ch02`, …) sized cleanly for `narration.py` chapter-segmented synthesis (~250–550 words per chapter, well below single-request TTS caps) with intentional chapter breaths (`chapter_pause_s`, default `1.6 s`).
- **Keep per-scene density bounded:** Cap spoken words per scene per `CONTRACT.json` (`narration.max_words_per_scene`) and mark internal visual reads every `<= motion.max_static_seconds` so long stretches never devolve into static slides.
- **Clean visual masters:** When `captions.region` is `null` by contract, keep spoken narration out of burned-in frame text and deliver timed subtitles as sidecar `.srt` / `.vtt` files instead.

## Cold-read the narration

Read the complete spoken text alone, in order, without headings, visual cues or metadata:

1. Every pronoun, speaker and instruction recipient resolves from speech.
2. After each paragraph a listener could say what happened and why.
3. Each sentence makes sense without the on-screen text.

Repair what fails and read again. A board's own continuity check, such as a POV contract, runs on top of this one.

## Record the script check

Before script review, storyboard work, or TTS synthesis, run the pre-TTS script gate (never creates `video/`):

```bash
python .agents/skills/shortform-production/scripts/episode_qa.py --production productions/<slug> --stage script
```

Then record in `EPISODE.md`:

- spoken word count and the budget output (pace, predicted film seconds, fit);
- the first sentence's word count and predicted seconds;
- the selected hook's three parts, working title + cover hypothesis, and `formula_id`;
- the `script_lint` / `--stage script` verdict (`quality-gate-script.json`), weakest property, and any resolved warnings;
- the cold-read result and any repairs;
- each contract judged rule that concerns the script, marked pass or fail with one line of evidence.

The script is ready for review when every item is recorded and passing.
