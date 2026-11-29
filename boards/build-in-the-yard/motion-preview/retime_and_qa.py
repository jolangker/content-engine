"""Retime 30fps 1x motion-preview master to 1.15x 30fps delivery with two-pass loudnorm,
extract verification frames and audio mix, and run episode_qa.py --fingerprint."""
import hashlib
import json
import re
import subprocess
from pathlib import Path
from PIL import Image

SPEED = 1.15
mp = Path(__file__).resolve().parent
board = mp.parent
ver = mp / "verification"
frames_dir = ver / "frames"
ver.mkdir(parents=True, exist_ok=True)
frames_dir.mkdir(parents=True, exist_ok=True)

master = ver / "master-30fps.mp4"
delivered = board / "motion-preview.mp4"
mix_mp3 = ver / "delivered-mix.mp3"

# Pass 1: measure loudnorm stats on atempo=1.15 audio
p1 = subprocess.run(
    [
        "ffmpeg", "-y", "-i", str(master),
        "-vn", "-af", f"atempo={SPEED},loudnorm=I=-14.0:TP=-1.5:LRA=11:print_format=json",
        "-f", "null", "-",
    ],
    capture_output=True, text=True, check=True,
)
m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
if not m:
    raise RuntimeError(f"Could not parse loudnorm pass 1:\n{p1.stderr[-800:]}")
stats = json.loads(m.group(0))
ln_filter = (
    f"atempo={SPEED},loudnorm=I=-14.0:TP=-1.5:LRA=11:linear=true:"
    f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
    f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
    f"offset={stats['target_offset']}"
)

# Pass 2: retime 1x master -> 1.15x 30fps with pitch-kept two-pass loudnorm audio
subprocess.check_call([
    "ffmpeg", "-y", "-v", "error",
    "-i", str(master),
    "-vf", f"setpts=PTS/{SPEED},fps=30",
    "-af", ln_filter,
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
    "-movflags", "+faststart",
    str(delivered),
])

# Extract delivered audio stream for native listening verification
subprocess.check_call([
    "ffmpeg", "-y", "-v", "error", "-i", str(delivered),
    "-vn", "-c:a", "libmp3lame", "-b:a", "192k", str(mix_mp3),
])

# Extract 10 representative decoded frames at 1.15x timestamps
stamps_1x = [0.65, 2.00, 4.30, 6.40, 9.60, 11.75, 13.85, 17.80, 23.60, 24.60]
for idx, t1 in enumerate(stamps_1x, 1):
    td = t1 / SPEED
    out_png = frames_dir / f"f{idx:02d}_1x-{t1:05.2f}s.png"
    subprocess.check_call([
        "ffmpeg", "-y", "-v", "error", "-ss", f"{td:.3f}", "-i", str(delivered),
        "-frames:v", "1", str(out_png),
    ])

contact = ver / "delivered-sheet.png"
imgs = [Image.open(p).resize((360, 640), Image.LANCZOS) for p in sorted(frames_dir.glob("f*.png"))]
sheet = Image.new("RGB", (360 * 5, 640 * 2), (20, 24, 28))
for i, im in enumerate(imgs):
    sheet.paste(im, ((i % 5) * 360, (i // 5) * 640))
sheet.save(contact)

digest = hashlib.sha256(delivered.read_bytes()).hexdigest()
print(f"Delivered: {delivered} ({delivered.stat().st_size} bytes, sha256={digest[:16]})")

# Run episode_qa.py --fingerprint
qa = subprocess.run(
    [
        "python", ".agents/skills/shortform-production/scripts/episode_qa.py",
        "--fingerprint", str(delivered),
        "--caption-region", "88,1380,904,190",
    ],
    capture_output=True, text=True, check=True,
)
print(qa.stdout)
(ver / "fingerprint.json").write_text(qa.stdout, encoding="utf-8")
