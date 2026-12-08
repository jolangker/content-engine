#!/usr/bin/env bash
# Launch a dedicated Chrome profile with remote debugging (CDP) + both Shopee Affiliate
# portal tabs, then open an SSH reverse tunnel to the remote VM.
#
# Usage (run on your laptop — macOS or Linux):
#   ./shopee_cdp_tunnel.sh <user>@<vm-host>
#   ./shopee_cdp_tunnel.sh --port 9222 --profile ~/.chrome-shopee-affiliate <user>@<vm-host>
#   SHOPEE_CDP_SSH_TARGET=user@vm-host ./shopee_cdp_tunnel.sh
#
# Optional: pass --no-ssh to launch Chrome only (when running the agent locally).
set -euo pipefail

PORT="${SHOPEE_CDP_PORT:-9222}"
PROFILE_DIR="${SHOPEE_CDP_PROFILE_DIR:-$HOME/.chrome-shopee-affiliate}"
SSH_TARGET="${SHOPEE_CDP_SSH_TARGET:-}"
OPEN_SSH=1

PRODUCT_OFFER_URL="https://affiliate.shopee.co.id/offer/product_offer"
CUSTOM_LINK_URL="https://affiliate.shopee.co.id/offer/custom_link"

usage() {
  cat <<'EOF'
Usage: shopee_cdp_tunnel.sh [options] [user@vm-host]

Options:
  -p, --port <port>       CDP debugging port (default: 9222, or $SHOPEE_CDP_PORT)
  -d, --profile <dir>     Dedicated Chrome user-data-dir (default: ~/.chrome-shopee-affiliate)
      --no-ssh            Launch Chrome + Shopee tabs only (skip SSH reverse tunnel)
  -h, --help              Show this help message

Environment defaults:
  SHOPEE_CDP_SSH_TARGET   Default SSH target (e.g. user@vm-host)
  SHOPEE_CDP_PORT         Default port (default: 9222)
  SHOPEE_CDP_PROFILE_DIR  Default profile directory
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    -p|--port)
      PORT="${2:?Missing value for --port}"
      shift 2
      ;;
    -d|--profile)
      PROFILE_DIR="${2:?Missing value for --profile}"
      shift 2
      ;;
    --no-ssh)
      OPEN_SSH=0
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    -*)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
    *)
      SSH_TARGET="$1"
      shift
      ;;
  esac
done

if [[ "$OPEN_SSH" -eq 1 && -z "$SSH_TARGET" ]]; then
  echo "Error: provide an SSH target (e.g. ./shopee_cdp_tunnel.sh user@vm-host) or pass --no-ssh." >&2
  usage >&2
  exit 1
fi

find_chrome() {
  local candidates=(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    "/Applications/Chromium.app/Contents/MacOS/Chromium"
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
  )
  for bin in "${candidates[@]}"; do
    if [[ -x "$bin" ]]; then
      printf '%s\n' "$bin"
      return 0
    fi
  done
  for cmd in google-chrome google-chrome-stable chromium chromium-browser; do
    if command -v "$cmd" >/dev/null 2>&1; then
      command -v "$cmd"
      return 0
    fi
  done
  return 1
}

cdp_ready() {
  curl -fsS --max-time 2 "http://127.0.0.1:${PORT}/json/version" >/dev/null 2>&1
}

if cdp_ready; then
  echo "[chrome] CDP already listening on http://127.0.0.1:${PORT} (reusing existing Chrome)."
else
  CHROME_BIN="$(find_chrome || true)"
  if [[ -z "$CHROME_BIN" ]]; then
    echo "Error: Chrome/Chromium binary not found. Install Google Chrome or start it manually with --remote-debugging-port=${PORT}." >&2
    exit 1
  fi

  mkdir -p "$PROFILE_DIR"
  echo "[chrome] Starting Chrome (port=${PORT}, profile=${PROFILE_DIR})..."
  "$CHROME_BIN" \
    --remote-debugging-port="$PORT" \
    --user-data-dir="$PROFILE_DIR" \
    --no-first-run \
    --no-default-browser-check \
    "$PRODUCT_OFFER_URL" \
    "$CUSTOM_LINK_URL" >/dev/null 2>&1 &

  for _ in $(seq 1 30); do
    if cdp_ready; then
      break
    fi
    sleep 0.5
  done

  if ! cdp_ready; then
    echo "Error: Chrome did not expose CDP on http://127.0.0.1:${PORT} within 15s." >&2
    exit 1
  fi
  echo "[chrome] Ready on http://127.0.0.1:${PORT}."
fi

echo "[shopee] Make sure both tabs are logged in:"
echo "  - ${PRODUCT_OFFER_URL}"
echo "  - ${CUSTOM_LINK_URL}"

if [[ "$OPEN_SSH" -eq 0 ]]; then
  echo "[done] --no-ssh set; Chrome CDP is ready locally."
  exit 0
fi

echo "[ssh] Opening reverse tunnel ${SSH_TARGET} (VM 127.0.0.1:${PORT} -> laptop 127.0.0.1:${PORT})..."
echo "[ssh] Tunnel is active while this terminal stays open. Press Ctrl+C to disconnect."
exec ssh \
  -N \
  -o ServerAliveInterval=30 \
  -o ServerAliveCountMax=3 \
  -o ExitOnForwardFailure=yes \
  -R "${PORT}:127.0.0.1:${PORT}" \
  "$SSH_TARGET"
