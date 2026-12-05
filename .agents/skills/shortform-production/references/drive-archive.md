# Google Drive deliverables upload (`drive_upload`)

Read when running the terminal `drive_upload` stage after `content_package`, configuring Google Drive credentials, or running a manual retry or backfill.

## Role in the pipeline

- **Google Drive is the terminal handoff destination:** every full production ends by uploading one clean copy of its verified deliverables (`exports/*` plus `CONTENT_PACKAGE.md`) to a private folder under the user's personal My Drive.
- **Manual platform publishing:** social platform uploads (Instagram Reels, YouTube Shorts, Facebook Reels, TikTok, etc.) are performed manually by the user from those uploaded deliverables and copy-ready `CONTENT_PACKAGE.md`.

## Folder layout and files

```text
<GOOGLE_DRIVE_ROOT_FOLDER_ID>/
  <board-slug>/                  # or _standalone/ when board is null
    <production-slug>/
      <production-slug>.mp4      # all non-hidden files from exports/
      thumbnail.png
      <production-slug>.srt
      CONTENT_PACKAGE.md
```

- Files sit flat inside `<production-slug>/` for quick download from desktop or mobile.
- Folder and file permissions remain private to the owning Google account.
- Sync is **idempotent and in-place**: [gdrive.py](../scripts/gdrive.py) compares local MD5 against Drive's `md5Checksum`. Unchanged files are skipped; modified files are updated in-place via resumable `PATCH` (preserving file IDs, URLs, and Drive's built-in version history); new files are created via resumable `POST`.

## Environment resolution (Doppler primary, `.env` fallback)

All workspace API scripts ([narration.py](../scripts/narration.py) and [gdrive.py](../scripts/gdrive.py)) load credentials through [env_loader.py](../scripts/env_loader.py):

1. **Doppler REST API (primary, in-memory):** when `DOPPLER_TOKEN` is set in the environment (or bootstrapped in `.env`), secrets are fetched directly from `https://api.doppler.com/v3/configs/config/secrets/download?format=json` without invoking the `doppler` CLI. If both `DOPPLER_PROJECT` and `DOPPLER_CONFIG` are set (for personal or service-account tokens), they are forwarded automatically; scoped Service Tokens omit both.
2. **Project root `.env` (per-key fallback):** Doppler values always win per key; any key absent from Doppler falls back to root `.env`. If `DOPPLER_TOKEN` is unset or the Doppler API is unreachable, all keys fall back to `.env`.
3. Ordinary non-Doppler shell environment variables are ignored, and no script ever prints credentials or tokens.

## Stage execution (`drive_upload`)

### Preflight

1. Confirm `content_package` is complete: `CONTENT_PACKAGE.md` exists, matches the verified export, and every linked local file in `exports/` exists.
2. If affiliate mode is active in `EPISODE.md`, confirm `python .agents/skills/shortform-production/scripts/affiliate.py check-package productions/<slug>/CONTENT_PACKAGE.md --expected-url <url>` (one `--expected-url` per snapshotted item) passes before uploading; stop as blocked on any error (never upload placeholder or unverified affiliate links).

### Upload (blocking)

Run [gdrive.py](../scripts/gdrive.py) strictly without `--graceful`:

```bash
python .agents/skills/shortform-production/scripts/gdrive.py sync <slug>
```

Handle the outcome as a blocking terminal stage:

- **Success (exit code 0, `status: "ok"`):**
  - Record a concise **Google Drive upload** summary in `EPISODE.md` (folder URL, folder ID, `remote_path`, synced timestamp, and synced file names with MD5/action).
  - Update the tracker DB (`python .agents/skills/shortform-production/scripts/tracker_db.py productions update <slug> --stage drive_upload --status complete`) — this also auto-releases the active claim.
  - Include the clickable Google Drive folder URL, recommended title, and local deliverable links in the user handoff.
  - When this is a full active `--automation` run without `--until`, proceed to [Git commit and PR handoff](invocation.md#git-commit-and-pr-handoff) once all quality gates and independent review have passed.
- **Missing configuration or upload error (non-zero exit code, `not_configured`, or API/network error):**
  - Preserve the valid local export and `CONTENT_PACKAGE.md` untouched.
  - Record `stage: drive_upload`, `status: blocked` in the tracker DB (`tracker_db.py productions update <slug> --stage drive_upload --status blocked`), and record the exact blocker cause plus the one-line retry command (`python .agents/skills/shortform-production/scripts/gdrive.py sync <slug>`) in `EPISODE.md`.
  - Report the blocker and retry command clearly in chat, and **do not** mark the production complete or run Git commit/PR handoff until `drive_upload` succeeds.

Do not create a separate local JSON receipt file and do not add extra columns to the tracker DB for Drive upload state.

## CLI commands and backfill

```bash
# 1. One-time OAuth 2.0 browser flow to obtain GOOGLE_REFRESH_TOKEN
python .agents/skills/shortform-production/scripts/gdrive.py auth

# 2. Verify OAuth token and root folder access
python .agents/skills/shortform-production/scripts/gdrive.py check

# 3. Sync one production (add --dry-run to preview without writing)
python .agents/skills/shortform-production/scripts/gdrive.py sync <slug>

# 4. Backfill all tracker DB productions that still have local exports/
python .agents/skills/shortform-production/scripts/gdrive.py sync-all --dry-run
python .agents/skills/shortform-production/scripts/gdrive.py sync-all
```

`sync-all` checks all tracker DB productions plus any untracked `productions/*/exports` folders on disk, automatically skipping productions without local files in `exports/` and skipping files whose MD5 already matches Drive. Use `--board <slug>` to scope a backfill to one board, `--db-url <url>` for an alternate database, or `--tracker <path>` to resolve board slugs from an exported JSON snapshot.

## One-time OAuth 2.0 setup (personal Gmail / My Drive)

Service Accounts cannot upload new files to a personal Gmail My Drive (`storageQuotaExceeded`), so personal accounts use OAuth 2.0:

1. In Google Cloud Console, create or select a project and enable the **Google Drive API**.
2. Configure the **OAuth consent screen** (External), add your Gmail account as a test user, and **publish the app to "In Production"** so refresh tokens do not expire after 7 days (you do not need Google verification for personal use—click *Advanced → Go to <app>* once during `gdrive.py auth`).
3. Create an **OAuth client ID** of type **Desktop app** to obtain `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` (shared across Google APIs in the same GCP project).
4. Create a private root folder in Google Drive (for example, `Content Engine Deliverables`) and copy its folder ID from the URL (`https://drive.google.com/drive/folders/<GOOGLE_DRIVE_ROOT_FOLDER_ID>`).
5. Store `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_DRIVE_ROOT_FOLDER_ID` in Doppler (or `.env`), then run `python .agents/skills/shortform-production/scripts/gdrive.py auth`. The helper requests the `https://www.googleapis.com/auth/drive` scope so it can read and write inside your manually created root folder.
6. Save the printed `GOOGLE_REFRESH_TOKEN` in Doppler (primary) or `.env` (fallback) and verify with `python .agents/skills/shortform-production/scripts/gdrive.py check`.
