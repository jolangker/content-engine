"""Export Kaset Pendaki v3 (Low-Poly PS1 3D) 1080x1920 static studies, Option A thumbnail sample,
1680px style board PNG, and sync assets/ into motion-preview/assets/."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def sync_motion_preview_assets():
    dst = ROOT / "motion-preview" / "assets"
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(ROOT / "assets", dst)


def main():
    sync_motion_preview_assets()
    handler = partial(QuietHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{port}"
    errs = []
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
            page = browser.new_page()
            page.on("pageerror", lambda e: errs.append(str(e)))
            page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)

            page.set_viewport_size({"width": 1080, "height": 1920})
            for name in ("hook", "basecamp", "trail-pov", "pause-pamali", "thumbnail"):
                page.goto(f"{base}/studies/studies.html?study={name}", wait_until="networkidle")
                page.wait_for_function("window.__ready === true", timeout=30000)
                out = ROOT / "studies" / f"{name}.png"
                page.screenshot(path=str(out))
                print(f"Rendered {out.relative_to(ROOT)}")

            page.set_viewport_size({"width": 1680, "height": 960})
            page.goto(f"{base}/style-board.html", wait_until="networkidle")
            page.wait_for_function("window.__boardReady === true", timeout=30000)
            board_png = ROOT / "style-board.png"
            page.screenshot(path=str(board_png), full_page=True)
            print(f"Rendered {board_png.relative_to(ROOT)}")
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    if errs:
        raise RuntimeError(f"Browser errors during export: {errs}")


if __name__ == "__main__":
    main()
