"""Deterministically mix Kaset Pendaki v2 motion preview audio (19.0s, 48kHz stereo WAV).

Reuses the verified eleven_v4 Indonesian narration take + bundled media-use SFX +
deterministic synthesized nocturnal mountain wind/tape-hum drone bed, then normalizes
to -14.2 LUFS / <= -1.0 dBTP via ffmpeg loudnorm.
"""
from __future__ import annotations

import json
import math
from pathlib import Path
import struct
import subprocess
import tempfile
import wave

MP_DIR = Path(__file__).resolve().parents[1]
WORKSPACE = MP_DIR.parents[2]
SFX_DIR = WORKSPACE / ".agents" / "skills" / "media-use" / "audio" / "assets" / "sfx"
VOICE_MP3 = MP_DIR / ".media" / "audio" / "voice" / "narration-4904379c627e0d16c866.mp3"
OUT_WAV = MP_DIR / "audio" / "pilot-mix.wav"

DURATION_S = 19.0
SR = 48000


def synthesize_night_bed(out_path: Path, duration_s: float = DURATION_S, sr: int = SR) -> None:
    """Synthesize a restrained nocturnal mountain wind + analog tape hum + A1/E2 ambient bed.
    Ducks near-silent around the II PAUSED freeze click (13.95..14.42s) for dramatic contrast.
    """
    n_samples = int(duration_s * sr)
    # Deterministic PRNG (LCG) for subtle filtered mountain wind/tape hiss
    state = 133742
    lp_l = 0.0
    lp_r = 0.0
    frames = bytearray()

    for i in range(n_samples):
        t = i / sr
        # Fade in/out envelope
        env = 1.0
        if t < 0.6:
            env *= t / 0.6
        elif t > duration_s - 0.8:
            env *= max(0.0, (duration_s - t) / 0.8)

        # Dramatic breath dip right before the II PAUSED lock at 14.35s
        if 13.85 <= t <= 14.42:
            if t < 14.12:
                env *= max(0.12, 1.0 - (t - 13.85) / 0.27 * 0.88)
            elif t < 14.34:
                env *= 0.12
            else:
                env *= 0.12 + (t - 14.34) / 0.08 * 0.88

        # Subtle A1 (55 Hz) + E2 (82.41 Hz) dark ambient drone
        drone = (
            0.032 * math.sin(2.0 * math.pi * 55.0 * t)
            + 0.018 * math.sin(2.0 * math.pi * 82.41 * t + 0.4)
            + 0.008 * math.sin(2.0 * math.pi * 110.0 * t + 1.1)
        )
        # Slow mountain wind swell modulation
        swell = 0.65 + 0.35 * math.sin(2.0 * math.pi * 0.14 * t)

        # Deterministic white noise -> soft low-pass filtered wind + gentle tape hiss
        state = (1664525 * state + 1013904223) & 0xFFFFFFFF
        wn_l = (state / 2147483648.0) - 1.0
        state = (1664525 * state + 1013904223) & 0xFFFFFFFF
        wn_r = (state / 2147483648.0) - 1.0

        lp_l = lp_l * 0.965 + wn_l * 0.035
        lp_r = lp_r * 0.965 + wn_r * 0.035
        hiss_l = wn_l * 0.0038
        hiss_r = wn_r * 0.0038

        sl = max(-0.95, min(0.95, (drone * swell + lp_l * 0.095 * swell + hiss_l) * env))
        sr_v = max(-0.95, min(0.95, (drone * swell + lp_r * 0.095 * swell + hiss_r) * env))
        frames += struct.pack("<hh", int(sl * 32767), int(sr_v * 32767))

    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(frames)


def main() -> None:
    if not VOICE_MP3.exists():
        raise FileNotFoundError(f"Missing verified pilot narration take: {VOICE_MP3}")
    OUT_WAV.parent.mkdir(parents=True, exist_ok=True)

    cues = [
        {"t": 0.04, "file": "click.mp3", "gain_db": -9.0},
        {"t": 4.78, "file": "glitch-3.mp3", "gain_db": -16.0},
        {"t": 6.88, "file": "glitch-1.mp3", "gain_db": -13.0},
        {"t": 7.00, "file": "click.mp3", "gain_db": -10.5},
        {"t": 13.20, "file": "whoosh-short.mp3", "gain_db": -13.0},
        {"t": 14.35, "file": "click.mp3", "gain_db": -7.5},
        {"t": 14.37, "file": "glitch-1.mp3", "gain_db": -12.5},
        {"t": 14.40, "file": "impact-bass-1.mp3", "gain_db": -12.0},
    ]

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        bed_wav = tmp_dir / "night-bed.wav"
        raw_mix = tmp_dir / "raw-mix.wav"
        synthesize_night_bed(bed_wav)

        cmd = [
            "ffmpeg",
            "-y",
            "-i", str(VOICE_MP3),
            "-i", str(bed_wav),
        ]
        for c in cues:
            sfx_path = SFX_DIR / c["file"]
            if not sfx_path.exists():
                raise FileNotFoundError(f"Missing SFX asset: {sfx_path}")
            cmd += ["-i", str(sfx_path)]

        fc = [
            "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,apad=whole_dur=19.0,atrim=0:19.0,volume=0dB[v0]",
            "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:19.0,volume=-12dB[bed]",
        ]
        mix_labels = ["[v0]", "[bed]"]
        for idx, c in enumerate(cues, start=2):
            ms = int(round(c["t"] * 1000))
            lbl = f"[s{idx}]"
            fc.append(
                f"[{idx}:a]aformat=sample_rates=48000:channel_layouts=stereo,"
                f"volume={c['gain_db']}dB,adelay={ms}|{ms},apad=whole_dur=19.0,atrim=0:19.0{lbl}"
            )
            mix_labels.append(lbl)

        fc.append(
            f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:normalize=0:dropout_transition=0,"
            f"alimiter=limit=0.89:attack=3:release=50[mixed]"
        )
        cmd += [
            "-filter_complex", ";".join(fc),
            "-map", "[mixed]",
            "-t", f"{DURATION_S:.2f}",
            "-ar", str(SR),
            "-ac", "2",
            str(raw_mix),
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

        # Two-pass loudnorm measurement + exact normalization to -14.2 LUFS / <= -1.0 dBTP
        p1 = subprocess.run(
            [
                "ffmpeg", "-i", str(raw_mix),
                "-af", "loudnorm=I=-14.2:TP=-1.0:LRA=9:print_format=json",
                "-f", "null", "-",
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        stderr = p1.stderr
        js_start = stderr.rfind("{")
        js_end = stderr.rfind("}") + 1
        meas = json.loads(stderr[js_start:js_end])

        p2 = subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(raw_mix),
                "-af", (
                    f"loudnorm=I=-14.2:TP=-1.0:LRA=9:measured_I={meas['input_i']}:"
                    f"measured_TP={meas['input_tp']}:measured_LRA={meas['input_lra']}:"
                    f"measured_thresh={meas['input_thresh']}:offset={meas['target_offset']}:"
                    "linear=true:print_format=json"
                ),
                "-ar", str(SR),
                "-ac", "2",
                "-t", f"{DURATION_S:.2f}",
                str(OUT_WAV),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        s2 = p2.stderr
        out_meas = json.loads(s2[s2.rfind("{"):s2.rfind("}") + 1])
        print(
            f"Mixed {OUT_WAV.relative_to(WORKSPACE)} "
            f"(I={out_meas['output_i']} LUFS, TP={out_meas['output_tp']} dBTP)"
        )


if __name__ == "__main__":
    main()
