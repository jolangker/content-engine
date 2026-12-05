# Storage and state

## Shared tracker database (Turso)

The shared Turso (libSQL) database replaces `TRACKER.json` as the single source of truth for `boards` and `productions`, accessed via [tracker_db.py](../scripts/tracker_db.py) (zero pip dependencies; credentials load via `env_loader.py` from Doppler/`.env` using `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`).

Common commands:

```bash
python .agents/skills/shortform-production/scripts/tracker_db.py check
python .agents/skills/shortform-production/scripts/tracker_db.py boards list
python .agents/skills/shortform-production/scripts/tracker_db.py productions list --board <slug>
python .agents/skills/shortform-production/scripts/tracker_db.py claim <slug> --owner <run-id> --board <board> --topic "<topic>"
python .agents/skills/shortform-production/scripts/tracker_db.py claim <slug> --owner <run-id> --resume
python .agents/skills/shortform-production/scripts/tracker_db.py heartbeat <slug> --owner <run-id>
python .agents/skills/shortform-production/scripts/tracker_db.py productions update <slug> --stage <stage> --status <status> --owner <run-id>
python .agents/skills/shortform-production/scripts/tracker_db.py release <slug> --owner <run-id>
```

A board row contains `slug`, `status` (`draft`, `awaiting_review`, `approved`, `archived`), root-relative `path`, and `created_at`/`updated_at`. Existing approved boards are input data; production work does not mark a new board approved.

Each production row uses these fields:

| Field | Meaning |
| --- | --- |
| `slug` | Primary key and stable folder identifier. |
| `topic` | Human-readable topic; lets the next agent detect what has already been covered. |
| `board` | Selected registered board slug, or `NULL` for sufficient direct creative guidance. |
| `stage` | Actual stage: `brief`, `research`, `script`, `storyboard`, `audio`, `production`, `verification`, `preview`, `export`, `content_package`, or `drive_upload`. *(Legacy rows may retain historical `stage: "publishing"` untouched.)* |
| `status` | Condition of that stage: `in_progress`, `awaiting_review`, `needs_revision`, `complete`, or `blocked`. |
| `path` | Root-relative `productions/<slug>` path. |
| `claimed_by` | Active agent/run/branch owner holding the execution lock (or `NULL` when unlocked). |
| `claimed_at` | UTC ISO-8601 timestamp when the current claim started. |
| `claim_expires_at` | UTC ISO-8601 lease expiry (default 180 minutes); expired leases can be taken over atomically via `claim --resume`. |
| `created_at` / `updated_at` | UTC ISO-8601 audit timestamps. |

### Topic claim and concurrency rules

- **New production:** after topic selection and overlap check via `topic_inventory.py`, atomically claim the slug with `tracker_db.py claim <slug> --owner <agent-or-branch-id> --board <board> --topic "<topic>"`. Exit code `2` (`claim_conflict`) means another agent already created or claimed that slug — choose a distinct topic/slug instead of overwriting.
- **Continuation:** lock the existing production with `tracker_db.py claim <slug> --owner <agent-or-branch-id> --resume`. If another agent holds an unexpired claim, stop and report the conflict unless the user explicitly authorizes `--force`.
- **Long runs:** call `tracker_db.py heartbeat <slug> --owner <id>` (or pass `--owner` to `productions update`) to refresh the TTL.
- **Automatic release:** updating `status` to `complete`, `awaiting_review`, or `blocked` automatically clears the execution lock unless `--keep-claim` is passed. Call `tracker_db.py release <slug> --owner <id>` if stopping early on an `in_progress` stage.

`complete` describes the recorded stage. `stage: export` with `status: complete` denotes a verified final video export; `stage: content_package` with `status: complete` denotes that export plus its finished local content package; `stage: drive_upload` with `status: complete` denotes that all verified deliverables (`exports/*` + `CONTENT_PACKAGE.md`) were uploaded to Google Drive. Full productions finish at `drive_upload` by default; an export-only or `--until=content_package` request stops at its requested stage. A script-only request can end at `stage: script`, `status: complete`; the requested endpoint and any future work are recorded in the episode brief. A blocker (such as missing Google Drive credentials or a Drive upload failure) marks `status: blocked` and names the concrete cause and retry step in `EPISODE.md`; it does not erase valid local work.

Keep pipeline rules in the skill and creative details in the board or production. Add no decisions, discussions, conventions, approval histories, or project configuration objects to the tracker database.

## Production folder

Use lowercase letters, numbers, and hyphens for the slug. Keep it stable if the display title changes. Inspect the shared tracker DB (including active topic claims), local filesystem, `origin/main`, and open PRs via `python .agents/skills/shortform-production/scripts/topic_inventory.py` before assigning a new slug, then claim it atomically with `tracker_db.py claim` so concurrent runs cannot collide. Reuse the existing production for continuation, or choose a distinguishing suffix for a genuinely new production. Resolve target paths within the project root and keep writes inside the intended production folder.

Create only files needed by the requested stage:

```text
productions/<slug>/
  EPISODE.md       Production context, brief choices, requested endpoint, reviews, Drive link, next action
  CONTRACT.json    Snapshot of the board's production contract plus this episode's targets
  SOURCES.md       Researched claims and their sources
  SCRIPT.md        Narration and on-screen text
  CONTENT_PACKAGE.md Manual upload copy and verified delivery metadata, created after export
  video/           HyperFrames-owned project and its generated artifacts
  exports/         Delivered outputs, when requested
```

`EPISODE.md` carries the chosen board/reference revision when available, links to the source direction, resolved editorial and visual choices, requested endpoint (including `until` when selected), execution/review policy, remaining material questions, current review outcome, Google Drive upload summary, and next action. Store hook options, the recommendation, and the selected hook with its selection provenance here under [research and script](research.md). While the hook choice is pending, `stage: script`, `status: awaiting_review` identifies that checkpoint; `SCRIPT.md` is created after selection. Identify the artifact/version each human approval or delegated authorization covers. This is production-local context, not another root-level tracker. Reflect the resolved endpoint in `video/BRIEF.md` when present so downstream workflow handoffs retain the cap.

Store destination targets in `EPISODE.md` when inherited from `boards/<slug>/ACCOUNTS.json` (see [destination accounts](../../shortform-board/references/board-files.md#destination-accounts)), recording the board file path, SHA-256, and platform/handle list used for `CONTENT_PACKAGE.md` and closing handle cues. Board account edits affect future defaults; existing productions retain their recorded targets.

For delayed automation, persist `automation_after`, `automation_state`, retained human checkpoints, and the activating decision/version under [automation activation](invocation.md#activation); mirror them in `video/BRIEF.md` when present. Before topic selection, retain the requested policy in the conversation rather than creating a production early. A resume preserves pending/active state and verifies its evidence instead of interpreting every automation policy as immediately active.

HyperFrames initializes **inside `video/`**, initially empty; it refuses a nonempty target. Read the installed entry/CLI setup before invoking initialization, and pass `--skip-skills` so scaffolding preserves the user's installed skill set. The workflow then writes its canonical `video/BRIEF.md`, `video/STORYBOARD.md`, `video/frame.md`, and composition files according to its own contract. Do not prefill that directory with notes, assets, or a brief to bypass intake. Resume an existing HyperFrames project without initializing it again.

When storyboard is in scope, store and verify the complete artifact set under [visual storyboard](storyboard.md), including `video/boards/storyboard.png`. Record its paths and review/verification outcome in `EPISODE.md`; active automation retains these deliverables while delegating the human checkpoint to the agent.

Snapshot the contract at brief, and at verification and export keep the review record at `video/REVIEW.md` and the gate verdicts at `video/verification/quality-gate-<stage>.json` under [quality gate](quality-gate.md). Record each verdict's status in `EPISODE.md`; storyboard, verification and export are complete only with a passing verdict for the current plan or composition.

The production brief supplies answers to HyperFrames intake. Its canonical `video/BRIEF.md` owns execution choices once created; reflect confirmed changes in the appropriate documents without repeating the interview. Store assets required for rendering inside `video/` using the workflow's paths. Keep required font files and licenses with the project as needed. Preserve board-specific decisions in the resulting project spec rather than depending on a mutable global default.

Existing production layouts are resumed in place. If a HyperFrames project already lives at the production root, recognize its configuration and resume there; do not move it merely to match the new-folder convention.

## Git archive

When committing production work, include these records at their existing paths when the stage has produced them:

- `EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, and `CONTENT_PACKAGE.md` at the production root.
- `exports/thumbnail.png` (or board-defined cover PNG when present); keep video `.mp4`, `.srt`, and other heavy export files outside Git.
- `video/STORYBOARD.md` and `video/REVIEW.md`.
- `video/boards/storyboard.png`, the current composite image of the complete storyboard. Keep just this composite for new runs. Restored historical storyboard PNGs retain their original paths and stages.

In `EPISODE.md`, keep the rationale for the selected hook, the feedback that led to material revisions, and the concise [Google Drive upload](drive-archive.md) summary (folder URL, folder ID, synced files/MD5, or blocker status) when synced. Drive upload adds no separate local JSON receipt and does not add extra columns to the tracker DB. A fresh clone provides editorial context for planning and text revisions. Before continuing work that needs playback or rendering, verify the original composition and its assets are present and restore the full workspace from its saved copy if needed. Keep composition sources, individual storyboard stills, revision captures, audio, exports, and caches outside Git.
