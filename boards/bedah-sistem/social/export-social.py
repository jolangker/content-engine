"""Export Bedah Sistem multi-platform brand kit assets via headless Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

BOARD_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = Path(__file__).resolve().parent

SPECS = [
    ("avatar", 1080, 1080, "profile-avatar.png", False, False),
    ("youtube", 2560, 1440, "youtube-banner.png", False, False),
    ("facebook", 1640, 624, "facebook-cover.png", False, False),
    ("x", 1500, 500, "x-header.png", False, False),
    ("watermark", 150, 150, "youtube-watermark.png", True, False),
    ("wordmark-dark", 1200, 280, "logo-wordmark-dark.png", True, False),
    ("wordmark-light", 1200, 280, "logo-wordmark-light.png", True, False),
    ("sheet", 1680, 1980, "brand-kit-sheet.png", False, True),
]


def main():
    handler = partial(SimpleHTTPRequestHandler, directory=str(BOARD_ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{port}"
    errs = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page()
            page.on("pageerror", lambda e: errs.append(str(e)))
            page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)

            for asset, width, height, filename, transparent, full_canvas in SPECS:
                page.set_viewport_size({"width": width, "height": height})
                page.goto(f"{base}/social/branding.html?asset={asset}")
                page.wait_for_function("window.__ready === true", timeout=60000)
                if full_canvas:
                    dims = page.evaluate(
                        "() => { const c = document.querySelector('canvas'); return {w: c.width, h: c.height}; }"
                    )
                    page.set_viewport_size({"width": dims["w"], "height": dims["h"]})
                    width, height = dims["w"], dims["h"]
                out = OUT_DIR / filename
                page.screenshot(path=str(out), omit_background=transparent)
                print(f"Rendered {out.relative_to(BOARD_ROOT)} ({width}x{height})")

            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    if errs:
        raise RuntimeError(f"Browser errors during export: {errs}")


if __name__ == "__main__":
    main()
