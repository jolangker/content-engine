"""Render an episode's dedicated fresh Option A (Forensic NightShot Tape Frame) thumbnail.html to exports/thumbnail.png.

Usage:
    python boards/kaset-pendaki/export-thumbnail.py productions/<slug>
"""
from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

WORKSPACE = Path(__file__).resolve().parents[2]


def export_thumbnail(production_dir: Path, source_rel: str, out_rel: str) -> Path:
    prod = production_dir.resolve()
    src_path = prod / source_rel
    if not src_path.exists():
        raise FileNotFoundError(
            f"Missing fresh thumbnail source {src_path}. "
            "Kaset Pendaki requires a dedicated Option A video/thumbnail.html (never raw video frame grabs)."
        )

    out_path = prod / out_rel
    out_path.parent.mkdir(parents=True, exist_ok=True)
    rel_url = src_path.relative_to(WORKSPACE).as_posix()

    class QuietHandler(SimpleHTTPRequestHandler):
        def log_message(self, fmt, *args):
            pass

    handler = partial(QuietHandler, directory=str(WORKSPACE))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    url = f"http://127.0.0.1:{port}/{rel_url}"
    errs: list[str] = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                ]
            )
            page = browser.new_page(viewport={"width": 1080, "height": 1920})
            page.on("pageerror", lambda e: errs.append(str(e)))
            page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            page.goto(url, wait_until="networkidle")
            page.wait_for_function("window.__thumbReady === true", timeout=30000)
            page.screenshot(path=str(out_path))
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    if errs:
        raise RuntimeError(f"Browser errors while rendering thumbnail: {errs}")
    return out_path


def main():
    parser = argparse.ArgumentParser(
        description="Export a Kaset Pendaki episode's fresh Option A thumbnail.html to exports/thumbnail.png."
    )
    parser.add_argument("production", type=Path, help="Production directory (e.g. productions/pasar-di-sabana-kosong)")
    parser.add_argument("--source", default="video/thumbnail.html", help="Fresh thumbnail HTML relative to production dir")
    parser.add_argument("--out", default="exports/thumbnail.png", help="Output PNG path relative to production dir")
    args = parser.parse_args()

    out_path = export_thumbnail(args.production, args.source, args.out)
    print(f"Rendered {out_path} ({out_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
