# Google Colab Compute Offload (`colab_runner.py`)

Read when offloading heavy rendering, 3D, or ML workloads onto Google Colab runtimes (HyperFrames render/snapshot/WebGL, Blender 5.2 LTS, `rea-video[ocr,asr]`, `align_narration.py` ML, heavy FFmpeg, or Playwright DOM checks), setting up Colab OAuth credentials, or stopping warm sessions.

## Design summary

- **Control plane:** [colab_runner.py](../../../scripts/colab_runner.py) wraps Google's official `google-colab-cli` (`colab`) with pure Python stdlib.
- **Auth & persistence (Doppler primary, `.env` fallback):** Uses personal Google AI Pro OAuth2 credentials loaded via [env_loader.py](../scripts/env_loader.py) (`COLAB_REFRESH_TOKEN` or `COLAB_OAUTH_TOKEN_JSON`). At runtime, `colab_runner.py` hydrates an ephemeral `0600` `authorized_user` file for `colab --auth adc` and removes it immediately on exit—bypassing Linux D-Bus/SecretService keyrings with zero leftover plaintext tokens.
- **Zero secrets on Colab:** Colab acts strictly as a stateless compute worker. Doppler tokens, ElevenLabs keys, Google Drive tokens, SSH keys, and `.env` files are never uploaded to Colab. Narration synthesis, Google Drive upload (`gdrive.py`), research, and Git/PR operations remain on the local Orca VM.
- **Warm shared sessions & smart routing:**
  - `ce-cpu` (CPU/High-RAM): default for 2D HyperFrames renders, heavy FFmpeg, and Playwright `dom_lint`.
  - `ce-gpu` (default `T4`; override with `--gpu L4` or `--gpu A100`): Blender 5.2 LTS, `rea-video`, HyperFrames Three.js/WebGL (auto-detected or `--webgl`), and `align_narration.py` ML.
  - **Active GPU reuse:** if `ce-gpu` is already running, CPU-tier jobs piggyback on `ce-gpu` rather than provisioning a second runtime.
  - **Concurrency & isolation:** jobs share `ce-cpu`/`ce-gpu` through local `flock` locks and write into isolated `/content/ce/<scope>/` directories.
  - **Idle auto-teardown:** after jobs finish, a detached watchdog stops idle sessions after `COLAB_IDLE_TIMEOUT_MINUTES` (default `12`). Pass `--teardown` or run `colab_runner.py down` at the end of a production pipeline to release Compute Units immediately.
- **Modular on-demand bootstrap:** tools install once per warm session under `/content/.ce-tools/` (`hyperframes`, `blender` 5.2.5 LTS, `rea-video`, `align`, `playwright`), preserving Colab's preinstalled CUDA PyTorch and FFmpeg without interactive `colab drivemount`.
- **Scoped incremental sync:** uploads only job-relevant directories via SHA-256 manifest diff + streaming `tar` over `colab ssh` (auto-creating `~/.config/colab-cli/id_ed25519` when missing), skipping unchanged large media and excluding output folders (`exports/`, `video/out/`) on upload. Pulls back only requested outputs with path-traversal protection.

## Activation, retry, and fallback policy

- **Auto-offload by default:** when `COLAB_REFRESH_TOKEN` (or `COLAB_OAUTH_TOKEN_JSON`) is configured in Doppler/`.env`, agents use `colab_runner.py` for heavy workloads automatically. Override locally with `--local` or `COLAB_OFFLOAD=off`.
- **1× automatic retry on disconnect:** if a Colab runtime drops mid-job (SSH exit 255 / WebSocket closed / session expired), the runner stops the stale session, provisions a fresh runtime, re-syncs, and retries once.
- **Smart fallback:**
  - **Fail-fast (`blocked`):** GPU-bound / high-RAM workloads (`blender`, `rea-video`, HyperFrames `--webgl`, or any job with `--strict-remote`) stop and report the blocker instead of risking OOM on low-RAM local VMs.
  - **Warned local fallback:** medium CPU workloads (`hyperframes` 2D, `ffmpeg`, `dom-lint`, `align`) fall back locally with a stderr warning when Colab is unconfigured or unavailable (unless `--strict-remote` is passed).

## One-time setup

```bash
# 1. Run once from any terminal (prints an official Google OAuth URL; paste back the code)
python3 .agents/scripts/colab_runner.py auth

# Or save directly into root .env (0600) while also copying COLAB_REFRESH_TOKEN to Doppler:
python3 .agents/scripts/colab_runner.py auth --write-env

# 2. Verify CLI binary, credentials, SSH key, sessions, and Compute Unit balance
python3 .agents/scripts/colab_runner.py check
```

Store `COLAB_REFRESH_TOKEN` in **Doppler** (primary) so every newly created Orca VM authenticates automatically without re-running `auth`.

## Common commands

```bash
# HyperFrames 2D or WebGL render/snapshot (auto-detects Three.js/WebGL & installs local board fonts)
python3 .agents/scripts/colab_runner.py hyperframes <slug> --board <board-slug> -- render
python3 .agents/scripts/colab_runner.py hyperframes <slug> --webgl --gpu T4 -- render

# Blender 5.2 LTS headless render / playblast on GPU (T4 default, override to L4 or A100)
python3 .agents/scripts/colab_runner.py blender <slug> --gpu T4 -- -b productions/<slug>/3d/scene.blend -a

# rea-video reference clip analysis (video-to-board) on GPU
python3 .agents/scripts/colab_runner.py rea-video references/<clip>.mp4 --out references/_analysis

# ML forced narration alignment (faster-whisper / Wav2Vec2 CTC) on GPU
python3 .agents/scripts/colab_runner.py align <slug> -- productions/<slug>/audio/narration.mp3

# Heavy FFmpeg job
python3 .agents/scripts/colab_runner.py ffmpeg <slug> -- -y -i productions/<slug>/video/out/video.mp4 ...

# Inspect sessions / CCU balance and tear down warm sessions immediately after delivery
python3 .agents/scripts/colab_runner.py status
python3 .agents/scripts/colab_runner.py down
```
