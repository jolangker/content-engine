# Board files and state

## Shared tracker database

The shared Turso database accessed via [tracker_db.py](../../shortform-production/scripts/tracker_db.py) replaces `TRACKER.json` as the shared registry for `boards` and `productions`. Read via `tracker_db.py boards list` / `boards get <slug>` and update only the board being worked on via `tracker_db.py boards upsert <slug> --status <status> [--path boards/<slug>]`.

A board row stores:

```json
{
  "slug": "example-direction",
  "status": "draft",
  "path": "boards/example-direction"
}
```

- `draft`: development is incomplete or underway.
- `awaiting_review`: a specific artifact or proposal is ready for feedback; its phase is recorded in the board documents.
- `approved`: the current board package's editorial and visual direction, including its [motion preview](motion-preview.md), have been accepted by the user.
- `archived`: retired board kept for historical reference.

Do not add discussion histories, conventions, extra configuration, or production entries for board work. Detail and review context belong in the board folder. Verify the referenced board folder exists on disk after registering or updating a row.

## Folder and artifacts

Use `boards/<slug>/`, with a stable lowercase slug containing letters, numbers, and hyphens. Inspect the tracker and filesystem for collisions. A display-name change does not require renaming the slug. A new concept gets its own board; a requested revision can remain under the existing slug.

Create files as their stage needs them:

```text
boards/<slug>/
  DIRECTION.md       Purpose, concept, decisions, scope, phase, reviews, next action
  frame.md           Canonical visual tokens and implementation guidance
  EDITORIAL.md       Board-specific content and storytelling framework
  CONTRACT.json      Checkable production rules snapshotted by new productions
  ACCOUNTS.json      Destination platform/handle list inherited by new productions
  AFFILIATE.json     Optional reusable affiliate product catalog (e.g. Shopee)
  AUDIO.json         Optional narration voice ID; null inherits the root default
  style-board.html   Editable static board source; another suitable source format is acceptable
  style-board.png    Inspected review image
  style-board.pdf    Optional shareable export
  motion-preview/    Editable motion study project with required local assets
  motion-preview.mp4 Inspected clip for direct playback
  assets/           Fonts, licenses, or imagery actually used
```

`DIRECTION.md` records the board's working name, intended audience/experience, chosen creative concept, source references and provenance, current phase, requested endpoint, accepted versus proposed decisions, review results, and next action. Record enough to resume without reconstructing the conversation. Keep it concise; link detailed editorial and visual information instead of duplicating it.

Use HyperFrames' [look reference](../../hyperframes/references/look.md) for `frame.md`: visual tokens belong in its YAML frontmatter and intent/usage guidance in the body. Keep exact colors, families, and supported weights consistent with the exported board. If an earlier board stores its visual values in `DIRECTION.md` or another existing spec, resume that format without a forced migration.

For a board using 3D, follow [reusable 3D treatment](visual-craft.md#define-a-reusable-3d-treatment) for the canonical visual decisions, editable study source/assets, rendered evidence, and production handoff. Keep these within the existing board package and revision policy.

`EDITORIAL.md` records the content purpose, niche or scope, intended audience experience, and reusable format rules. Include account identity, pillars, story structures, sourcing rules, voice guardrails, and endings where relevant to the concept. For spoken-voice consistency across episodes, capture five concrete voice anchors inside `EDITORIAL.md` (and mirror the checkable lists into `CONTRACT.json` `voice`):

1. **One specific viewer portrait** (who exactly the narrator is addressing).
2. **Real spoken exemplars** (2–3 concrete script excerpts showing actual cadence and register).
3. **Words never used (`banned_phrases`)** (AI/influencer cliches or off-brand tone markers).
4. **Signature phrasing (`signature_phrases`)** (recurring connectors, idioms, or rhythm markers).
5. **Claim red lines (`wont_claim`)** (promises, numbers, or causal claims the board refuses to make).

Use illustrative examples to clarify choices and mark unresolved choices as open fields. This guidance applies to productions that select the board.

The style-board source and its export show the same revision. Review at board scale and zoom into sample frames. Check font loading, contrast/readability, overflow, and layout; inspect actual output rather than relying only on source syntax. Image/PDF existence is not evidence that the user approved the board.

## Production contract

`CONTRACT.json` restates the board's rules that a finished episode can be checked against. `EDITORIAL.md` and `frame.md` stay the authority and carry the reasons; the contract holds only what a script can measure or a reviewer can answer pass or fail, each traced through `sources`. Productions snapshot it at brief and are held to it by the [quality gate](../../shortform-production/references/quality-gate.md). Use UTF-8 JSON with two-space indentation:

```json
{
  "schema_version": 1,
  "board": "example-direction",
  "revision": "editorial v2 / visual v1",
  "format": {"width": 1080, "height": 1920, "fps": 30},
  "delivery": {"speed": 1.0},
  "duration_seconds": {"min": 85, "max": 95},
  "scene_count": {"min": 16, "max": 16},
  "narration": {"words": {"min": null, "max": null}, "max_words_per_scene": null},
  "hook": {"first_sentence_max_seconds": null, "first_motion_max_seconds": 1.0, "turn": {"markers": ["tapi"], "max_seconds": 12}},
  "motion": {"max_static_seconds": null, "min_active_area": null},
  "storyboard": {"max_same_shot_run": null},
  "captions": {"region": [88, 1550, 848, 190]},
  "audio": {"narration": "use", "bgm": "none", "sfx": "use", "loudness_lufs": {"min": null, "max": null}, "true_peak_max_dbtp": null},
  "craft": {"dom_lint": true, "rubric_min_score": 7.0, "require_wow_fix": true},
  "voice": {"lang": "id", "address_mode": "direct", "banned_phrases": ["di video kali ini", "auto cuan"], "wont_claim": ["pasti untung"], "signature_phrases": ["Besok paginya"]},
  "packaging": {"shared": true, "platforms": [], "require_chapters": false, "max_title_chars": null, "max_cover_words": 4},
  "judged": [
    {"id": "closing-answer", "rule": "The ending answers the opening question.", "source": "EDITORIAL.md#narrative-reasoning"}
  ],
  "sources": {"duration_seconds": "EDITORIAL.md#duration"}
}
```

- **Measured fields.** Give a number where the board's documents state one or the user set one, and name its anchor in `sources`. An omitted or `null` field inherits the [production default](../../shortform-production/references/quality-gate.md#production-defaults). A guideline the documents call flexible belongs in `judged`.
- **`delivery.speed`** is the export's playback rate against the 1x composition. `duration_seconds` and every scene time stay measured on the 1x master; the delivered file runs `duration / speed`.
- **`captions.region`** is `[x, y, width, height]` in delivery pixels and covers every place captions and caption-attached marks appear. The gate masks it so caption changes stay out of the scene-motion measurement.
- **`hook.turn`** serves a format that pivots on a spoken hinge: list the hinge words and the latest second the first one may be spoken.
- **`storyboard.max_same_shot_run`** is the longest run of storyboard frames that may share one shot scale; raise it for a format that deliberately stays in one view and carries its variety inside the frame.
- **`audio`** roles take `use` or `none` when the board fixes them and stay `null` when the episode decides.
- **`craft`** configures automated visual craft gates for new boards: enable `"dom_lint": true`, `"rubric_min_score": 7.0`, and `"require_wow_fix": true` on new boards so Gate G5 DOM anti-slop, read-time holds, the 7-dimension jury floor, and concrete upgrade notes are enforced automatically at `verification` (omitted fields fall back to legacy defaults for older boards).
- **`voice`** holds optional machine-checkable spoken guardrails enforced by `episode_qa.py --stage script` and `--stage package`: `lang` (`"id"` | `"en"`), `address_mode` (`"auto"` | `"direct"` | `"narrative"` — use `"narrative"` for third-person documentaries), `banned_phrases`, `wont_claim`, and `signature_phrases`.
- **`packaging`** holds optional packaging rules enforced by `--stage package`: `shared` (whether one package serves all destinations), `platforms` (optional override when not inheriting `ACCOUNTS.json`), `require_chapters` (`true` for long-form YouTube chapters), `max_title_chars`, `max_cover_words` (default `4`), and `title_case` (`"default"` | `"upper"` | `null`; set `"upper"` for boards that deliberately publish ALL-CAPS / CAPSLOCK titles so `package_lint.py` enforces uppercase instead of flagging shouting).
- **`judged`** holds the five to ten statements that define the format, each observable in the script or film, with a stable lowercase id. The gate's standing rules already ask every board about the hook frame, the pictures alone, event density, motion variety, subject scale and the ear test.

Write the contract with the editorial framework and update it in the same revision that changes a rule, keeping `revision` current. Validate it with `python .agents/skills/shortform-production/scripts/episode_qa.py --contract boards/<slug>`; a misspelled field is an error. Adding or correcting the contract to match documents the user already approved is an operational edit: record it in `DIRECTION.md` and keep the board's approval, exports and tracker status. A changed rule follows [revising an approved board](#revising-an-approved-board). Existing productions keep their snapshots.

## Narration voice

`AUDIO.json` is the board's source of truth for its narration voice (and optional voiceover provider/model) override. Use UTF-8 JSON with two-space indentation:

```json
{
  "schema_version": 1,
  "voice_id": null
}
```

Optional provider fields (omitting `provider` defaults to `"fish_audio"` with default model `"s3-pro-free"`):

```json
{
  "schema_version": 1,
  "provider": "fish_audio",
  "voice_id": "<fish-audio-reference-id>",
  "tts_model": "s3-pro-free"
}
```

For a board that explicitly uses ElevenLabs instead of the default Fish Audio adapter:

```json
{
  "schema_version": 1,
  "provider": "elevenlabs",
  "voice_id": "<elevenlabs-voice-id>",
  "tts_model": "eleven_v4"
}
```

Set `voice_id` to the selected provider's voice ID (Fish Audio `reference_id` or ElevenLabs `voice_id`). `null`, an empty/whitespace string, an omitted `voice_id`, or an absent file inherits the root project `.env` default for the active provider (`FISH_AUDIO_VOICE_ID` by default, or `ELEVENLABS_VOICE_ID` when `"provider": "elevenlabs"`). Create this file with `null` for a new board whose voice is undecided. Validate the schema, provider name, model, and value types; malformed configuration or a provider mismatch between `AUDIO.json` and `audio_request.json` is an error rather than an implicit fallback. Preserve unrelated fields when editing.

Link the file from `DIRECTION.md` and record the user's voice selection there. This operational change preserves the board's creative version, approval, and static exports. Voice precedence, production request provenance, and synthesis validation belong to [audio generation](../../shortform-production/references/audio.md#voiceover-providers-adapter-architecture). Configuration changes leave completed recordings and historical metadata intact; regenerate only within an authorized production revision.

## Destination accounts

`ACCOUNTS.json` is the board's lightweight, provider-free list of manual publishing destinations used for `CONTENT_PACKAGE.md` copy formatting and closing handle cues. Keep it as UTF-8 JSON with two-space indentation, root `schema_version: 2`, and an `accounts` array:

```json
{
  "schema_version": 2,
  "accounts": [
    {
      "platform": "instagram",
      "handle": "example.id"
    },
    {
      "platform": "youtube",
      "handle": "example_id"
    }
  ]
}
```

An empty array (or an older board without this file) means no configured destinations. Each account contains only `platform` (lowercase platform name, such as `instagram`, `youtube`, `facebook`, `tiktok`) and `handle` (the channel username or page display name). Require nonempty `platform` and `handle` fields and unique `(platform, handle)` pairs. Keep external provider IDs, workspace IDs, credentials, tokens, and API configuration out of this file; publishing to each platform is manual.

Link this file from `DIRECTION.md`; editorial guidance may link to it rather than duplicating handles. Create an empty list for a new board whose destinations are undecided. For a requested operational account change, update this file and its direction note in place; unchanged creative approval and visual artifacts remain valid, so the board tracker status does not change. Account-list history is independent of creative revision numbers. Existing productions retain their recorded destination snapshots.

## Review and completion

At a review checkpoint, save the current artifact and set `awaiting_review`. Identify the layer and revision awaiting feedback in `DIRECTION.md`. On feedback, record the result for that layer and update the next action; keep `draft` while other required layers remain unfinished.

An approved concept alone is not an approved board package. A visual-only delivery can complete the user's current request while the reusable board remains draft pending its editorial layer. Conversely, if the user approves already-present visual and editorial work together, record that approval without splitting it into unnecessary new gates.

Creation is complete when the requested package exists, the static export and the [motion preview](motion-preview.md) have passed inspection, the [production contract](#production-contract) validates and matches the current documents once the editorial framework is in scope, and the board status reflects the approvals received. A full approved board is ready for production selection; a delivered draft is ready for review.

A board approved before motion previews were required keeps its approval and names its motion evidence in `DIRECTION.md`: the delivered productions made under its current motion direction, or `motion preview pending`. A pending preview is built and reviewed before that board's next production.

## Revising an approved board

Prepare substantial changes in board-local draft files and keep the approved documents available while review is pending. Leave the registry's current approved entry pointing to the usable approved version; record the pending revision in `DIRECTION.md` without representing draft content as approved.

When an accepted revision replaces an approved version, preserve the previous approved documents, visual source, exports, and required assets under `revisions/<version>/` when existing productions reference that direction. Record the new version and approval in the current documents. Board revision changes do not rewrite existing production briefs, specs, or tracker selections.

For a small correction that does not alter the agreed direction, update the affected source/spec/export consistently and describe the correction. Follow the user's requested revision scope.
