# Content Engine

Skill-driven workspace for short-form video production. Reusable creative boards define editorial, visual, motion, audio, and quality-gate contracts; episodes run from brief and research through [HyperFrames](.agents/skills/hyperframes/SKILL.md) rendering, automated verification, content packaging, and Google Drive upload for manual publishing on each platform.

See [`AGENTS.md`](AGENTS.md) for the authoritative agent operating rules, and [`tracker_db.py`](.agents/skills/shortform-production/scripts/tracker_db.py) for the shared Turso registry of boards, productions, and active topic claims.

## Workflows

| Skill | Use when | Entrypoint |
| --- | --- | --- |
| `shortform-board` | Exploring, creating, or revising a reusable creative board (editorial framework, `frame.md`, style board, playable motion preview, `CONTRACT.json`, `AUDIO.json`, `ACCOUNTS.json`). | [`.agents/skills/shortform-board/SKILL.md`](.agents/skills/shortform-board/SKILL.md) |
| `video-to-board` | Deriving a new creative board from supplied reference clips via `rea-video` analysis and a single vision-alignment gate. | [`.agents/skills/video-to-board/SKILL.md`](.agents/skills/video-to-board/SKILL.md) |
| `shortform-production` | Creating, continuing, or revising an episode through export, `CONTENT_PACKAGE.md`, and Google Drive upload (`drive_upload`). | [`.agents/skills/shortform-production/SKILL.md`](.agents/skills/shortform-production/SKILL.md) |
| `board-export` | Exporting a board as a standalone, tool-agnostic creative-direction package under `exports/`. | [`.agents/skills/board-export/SKILL.md`](.agents/skills/board-export/SKILL.md) |

Upstream video and media skills (`hyperframes*`, `media-use`, `rea-video`) are tracked in [`skills-lock.json`](skills-lock.json). Keep those upstream copies unchanged so updates apply cleanly; project-owned 2D/3D craft standards (`threejs.md`, `blender.md`, `blender_kit`, `procedural-kit`) and workflow adaptations live directly in `.agents/skills/shortform-production/` and `.agents/skills/shortform-board/`.

## Workspace Layout

```text
AGENTS.md             Agent operating rules, review gates, and tool routing
boards/<slug>/        Tracked reusable creative systems (DIRECTION.md, frame.md, EDITORIAL.md,
                      CONTRACT.json, ACCOUNTS.json, AUDIO.json, style-board.*, motion-preview.*)
productions/<slug>/   Episode workspaces with tracked editorial records and a composite storyboard PNG
references/           Local reference clips and _analysis/ outputs (gitignored)
.agents/skills/       Project-owned and upstream skills plus Python QA/audio/board/tracker scripts
```

Storage conventions that matter across runs:

- **The shared Turso tracker stays minimal.** [`tracker_db.py`](.agents/skills/shortform-production/scripts/tracker_db.py) stores `boards`, `productions`, and atomic topic claim locks (`claimed_by`, `claimed_at`, `claim_expires_at`). Detailed choices, approvals, review notes, and next actions live inside `boards/<slug>/DIRECTION.md` or `productions/<slug>/EPISODE.md`.
- **Git keeps a lightweight episode archive.** The [production storage guide](.agents/skills/shortform-production/references/storage.md#git-archive) lists the tracked records and storyboard PNG. Composition files, individual stills, audio, exports, and reference clips stay outside Git.
- **HyperFrames initializes inside `productions/<slug>/video/`.** Keep `video/` empty before scaffolding and pass `--skip-skills` so the installed skill set stays intact. See [board files](.agents/skills/shortform-board/references/board-files.md) and [production storage](.agents/skills/shortform-production/references/storage.md).

## Running Productions

`shortform-production` accepts skill-prompt options (parsed in the prompt, not shell flags) to control board selection, topic discovery, affiliate mode, review automation, and stage caps:

```text
# Interactive production using a registered board (stops at human checkpoints, finishes at drive_upload)
shortform-production --board=di-balik-benda "How a mechanical stapler clinches a staple"

# Auto-discover 10 candidate topics, keep human hook selection, then automate through export + package + Drive upload
shortform-production --board=budidaya-di-halaman --topic=auto --automation=after-hook

# Stop after a specific stage (brief | research | script | storyboard | audio | production | verification | preview | export | content_package | drive_upload)
shortform-production --board=ruang-di-antara --until=storyboard "Topic..."

# Stop locally at content_package without uploading to Google Drive yet
shortform-production --board=di-balik-benda --until=content_package "Topic..."
```

See [invocation options](.agents/skills/shortform-production/references/invocation.md) for option validation, delayed automation (`after-topic`, `after-hook`, `after-script`, `after-storyboard`), affiliate options, and stage-cap precedence.

Every episode snapshots its board's `CONTRACT.json` at `brief` and passes the [quality gate](.agents/skills/shortform-production/references/quality-gate.md) (storyboard craft lint, headless DOM anti-slop & read-time checks, independent 7-dimension jury review, and audio/motion checks) at `storyboard`, `verification`, and `export`.

## Setup

1. **Environment variables (Doppler primary → `.env` fallback):** All API scripts (`tracker_db.py`, `narration.py`, `gdrive.py`, `colab_runner.py`) read secrets through [env_loader.py](.agents/skills/shortform-production/scripts/env_loader.py), fetching from the **Doppler REST API** in memory whenever `DOPPLER_TOKEN` is set (plus optional `DOPPLER_PROJECT` and `DOPPLER_CONFIG` for non-service tokens) and falling back per key to the project root `.env`. To work offline or materialize `.env`, copy [`.env.example`](.env.example) to `.env` or run `DOPPLER_TOKEN=<service-token> python .agents/skills/shortform-production/scripts/fetch_env.py --check`. Populate:
   - `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` — shared Turso (libSQL) tracker database for `boards`, `productions`, and atomic topic claims (verify with `python .agents/skills/shortform-production/scripts/tracker_db.py check`).
   - `FISH_AUDIO_API_KEY`, `FISH_AUDIO_VOICE_ID` (aliases `FISH_API_KEY` / `FISH_VOICE_ID`) — default voiceover provider (`fish_audio`, `s3-pro-free` via `POST /v1/tts`, paired with `align_narration.py` via `--auto-align` or `--timings`). Voice resolution runs in order: episode override → `boards/<slug>/AUDIO.json` → Doppler/`.env`.
   - `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` *(optional)* — alternative ElevenLabs voiceover adapter (`eleven_v4` with native timestamps) plus optional original SFX and music generation (transport priority: API key → CLI → MCP; see [audio transport choice](.agents/skills/shortform-production/references/audio.md#choose-the-elevenlabs-transport)).
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_DRIVE_ROOT_FOLDER_ID` — Google OAuth 2.0 credentials plus the personal My Drive root folder for the terminal `drive_upload` stage (`gdrive.py`; see [Google Drive upload](.agents/skills/shortform-production/references/drive-archive.md) for one-time `gdrive.py auth` setup and `sync-all` backfill).
   - `COLAB_REFRESH_TOKEN` (optional, recommended on low-RAM VMs) — Google AI Pro OAuth refresh token for automatic heavy-compute offloading via [colab_runner.py](.agents/scripts/colab_runner.py) (`python3 .agents/scripts/colab_runner.py auth` once; see [Google Colab offload](.agents/skills/shortform-production/references/colab-offload.md)).
2. **Local CLI tools on `PATH`:**
   - **Python 3** — runs QA, storyboard/DOM lint, narration synthesis/alignment, Google Drive deliverables uploader (`gdrive.py`), Google Colab offload runner (`colab_runner.py`), Doppler fetcher (`fetch_env.py`), and reference-comparison scripts.
   - **Node.js & HyperFrames CLI** — video scaffolding, preview, checks, and rendering.
   - **`google-colab-cli` (`colab`)** — official CLI for offloading HyperFrames, Blender, `rea-video`, ML alignment, and heavy FFmpeg onto Google Colab runtimes; provisioned via [`.agents/environment.json`](.agents/environment.json).
   - **`ffmpeg` / `ffprobe`** — audio/video inspection, loudness measurement, and mixing.
   - **`@elevenlabs/cli` (optional)** — install manually if using ElevenLabs CLI fallback (`elevenlabs auth status` to verify login, `elevenlabs auth login` to sign in); not installed by default in [`.agents/environment.json`](.agents/environment.json).
   - **Playwright (optional, required when `craft.dom_lint` is enabled)** — powers `dom_lint.py` headless anti-slop and text read-time checks.
   - **`doppler` CLI** — secret management; provisioned automatically in cloud VMs via [`.agents/environment.json`](.agents/environment.json).
   - **`rea-video` and `blender` (5.2 LTS, on-demand)** — reference-video decomposition (`video-to-board`) and headless 3D workflows (`shortform-production/references/blender.md` + `blender_kit`); install only when needed via `bash .agents/scripts/install-optional.sh rea-video` or `bash .agents/scripts/install-optional.sh blender` (or `all`).
3. **Optional MCP integrations:**
   - **ElevenLabs MCP** — fallback narration transport when neither `ELEVENLABS_API_KEY` nor the CLI is available; single take only ([transport choice](.agents/skills/shortform-production/references/audio.md#choose-the-elevenlabs-transport)).
   - **Web research, Context7, MarkItDown** — claim verification, current library/CLI docs, and document extraction during research.

## Verification and Tests

Run the offline regression suites (no external API calls):

```bash
env -u DOPPLER_TOKEN python3 -m unittest discover -s .agents/skills/shortform-production/scripts -p "test_*.py"
env -u DOPPLER_TOKEN python3 -m unittest discover -s .agents/skills/video-to-board/scripts -p "test_*.py"
env -u DOPPLER_TOKEN python3 -m unittest discover -s .agents/scripts -p "test_*.py"
```

Validate a board's or episode's production contract:

```bash
python .agents/skills/shortform-production/scripts/episode_qa.py --contract boards/<slug>
python .agents/skills/shortform-production/scripts/episode_qa.py --contract productions/<slug>
```
