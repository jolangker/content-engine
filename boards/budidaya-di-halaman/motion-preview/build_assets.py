"""Rebuild motion-preview self-contained assets from the board's Visual v6 kit, fonts, and organic SFX library."""
import shutil
from pathlib import Path

mp = Path(__file__).resolve().parent
board = mp.parent

(mp / "assets/fonts").mkdir(parents=True, exist_ok=True)
(mp / "assets/audio").mkdir(parents=True, exist_ok=True)

for name in ("mark-making.js", "motion-kit.js", "world-v6.js"):
    shutil.copy2(board / "assets" / name, mp / "assets" / name)
for f in (board / "assets/fonts").iterdir():
    if f.is_file():
        shutil.copy2(f, mp / "assets/fonts" / f.name)
for f in (board / "assets/sfx").glob("*.mp3"):
    shutil.copy2(f, mp / "assets/audio" / f.name)
shutil.copy2(board / "assets/sfx/CREDITS.md", mp / "assets/audio/CREDITS.md")
print("rebuilt motion-preview v6 assets OK")
