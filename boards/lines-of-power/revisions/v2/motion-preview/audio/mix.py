"""Build the 25.0s 48 kHz stereo audio mix for lines-of-power motion-preview (v2 · Fish Audio Documentary UK).

Implements the board's voice-first LUFS-calibrated mixing standard (`frame.md`):
1. Pre-normalize verified Fish Audio `Documentary (UK)` narration (`≈ -27.5 LUFS` raw) to `-14.5 LUFS` (`TP <= -1.5 dBTP`).
2. Pre-normalize orchestral BGM (`assets/bgm/bgm-imperial-siege.mp3`, `≈ -14.3 LUFS` raw) to `-37.0 LUFS` with vocal-pocket EQ
   (`-3.5 dB @ 1.8 kHz`, `lowpass 6.5 kHz`) and sidechain ducking driven by normalized VO (`>= 20 dB` VO-over-BGM headroom).
3. Blend restrained frame-locked historical & cartographic SFX cues calibrated beneath the `-14.5 LUFS` VO stem.
4. Master via two-pass EBU R128 loudnorm (`I=-14.0 LUFS`, `TP=-1.2 dBTP`).
"""
from __future__ import annotations

import json
import re
from pathlib import Path
import subprocess
import tempfile

DURATION = 25.0
SR = 48000
VO_TARGET_LUFS = -14.5
BGM_TARGET_LUFS = -37.0
MIN_VO_BGM_HEADROOM_DB = 20.0

mp_dir = Path(__file__).resolve().parent.parent
audio_dir = Path(__file__).resolve().parent
audio_dir.mkdir(parents=True, exist_ok=True)


def measure_lufs(path: Path, af_prefix: str = "") -> dict[str, float]:
    af = f"{af_prefix},loudnorm=I=-14.0:TP=-1.5:LRA=11:print_format=json" if af_prefix else "loudnorm=I=-14.0:TP=-1.5:LRA=11:print_format=json"
    p = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(path), "-af", af, "-f", "null", "-"],
        check=True,
        capture_output=True,
        text=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p.stderr, flags=re.S)
    d = json.loads(m.group(0))
    return {
        "i": float(d["input_i"]),
        "tp": float(d["input_tp"]),
        "lra": float(d["input_lra"]),
        "thresh": float(d["input_thresh"]),
    }


def resolve_board_assets(start: Path) -> Path:
    for cand in (start / "assets", start.parent / "assets", start.parent.parent / "assets", start.parent.parent.parent / "assets"):
        if (cand / "bgm" / "bgm-imperial-siege.mp3").is_file():
            return cand
    raise FileNotFoundError("Could not locate board assets/bgm/bgm-imperial-siege.mp3")


meta = json.loads((mp_dir / "audio_meta.json").read_text(encoding="utf-8"))
vo_src = mp_dir / meta["voices"][0]["path"]
assets_root = resolve_board_assets(mp_dir)
bgm_src = assets_root / "bgm" / "bgm-imperial-siege.mp3"
sfx_dir = assets_root / "sfx"


def export_sidecar_vtt(words: list[dict], vtt_path: Path) -> None:
    """Write clean global sidecar English subtitles (.vtt) from measured word timestamps."""
    def fmt_ts(sec: float) -> str:
        ms = int(round(sec * 1000))
        hh, rem = divmod(ms, 3600_000)
        mm, rem = divmod(rem, 60_000)
        ss, mmm = divmod(rem, 1000)
        return f"{hh:02d}:{mm:02d}:{ss:02d}.{mmm:03d}"

    chunks = [
        (0, 8),    # In 1683, the Ottoman Empire locked three continents
        (8, 14),   # from Vienna to the Persian Gulf.
        (14, 21),  # Yet in 1299, it began as one
        (21, 27),  # tiny border state beside unbreakable Constantinople.
        (27, 32),  # By crossing into Europe first,
        (32, 38),  # Mehmed the Second surrounded the walls,
        (38, 46),  # and hauled seventy warships overland across Galata Hill
        (46, 50),  # to take the city.
    ]
    lines = ["WEBVTT", ""]
    for idx, (a, b) in enumerate(chunks, 1):
        sub = words[a:b]
        if not sub:
            continue
        txt = " ".join(w["text"] for w in sub)
        lines.append(str(idx))
        lines.append(f"{fmt_ts(sub[0]['start'])} --> {fmt_ts(sub[-1]['end'])}")
        lines.append(txt)
        lines.append("")
    vtt_path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    export_sidecar_vtt(meta["voices"][0]["words"], mp_dir / "subtitles.vtt")

    # Restrained frame-locked SFX cues calibrated beneath -14.5 LUFS VO stem
    cues = [
        {"t": 0.06,  "file": "war-drum-hit.mp3",     "gain_db": -16.0},
        {"t": 0.25,  "file": "whoosh.mp3",           "gain_db": -20.0},
        {"t": 3.08,  "file": "impact-bass-1.mp3",    "gain_db": -19.5},
        {"t": 4.22,  "file": "war-drum-hit.mp3",     "gain_db": -18.5},
        {"t": 4.86,  "file": "whoosh-short.mp3",     "gain_db": -19.5},
        {"t": 5.56,  "file": "chime.mp3",            "gain_db": -21.0},
        {"t": 6.30,  "file": "whoosh-cinematic.mp3", "gain_db": -18.0, "trim": 1.5},
        {"t": 6.52,  "file": "click.mp3",            "gain_db": -20.0},
        {"t": 6.84,  "file": "click.mp3",            "gain_db": -20.0},
        {"t": 7.16,  "file": "click.mp3",            "gain_db": -19.5},
        {"t": 7.50,  "file": "click.mp3",            "gain_db": -19.0},
        {"t": 7.95,  "file": "war-drum-hit.mp3",     "gain_db": -18.0},
        {"t": 9.25,  "file": "click-soft.mp3",       "gain_db": -19.0},
        {"t": 10.98, "file": "impact-bass-2.mp3",    "gain_db": -18.5},
        {"t": 10.10, "file": "riser.mp3",            "gain_db": -24.0, "trim": 4.95},
        {"t": 13.42, "file": "whoosh.mp3",           "gain_db": -19.0},
        {"t": 14.48, "file": "whoosh-short.mp3",     "gain_db": -19.5},
        {"t": 15.02, "file": "impact-bass-1.mp3",    "gain_db": -16.5},
        {"t": 15.12, "file": "sword-clash.mp3",      "gain_db": -17.0},
        {"t": 15.80, "file": "click-soft.mp3",       "gain_db": -22.0},
        {"t": 16.06, "file": "click-soft.mp3",       "gain_db": -22.0},
        {"t": 17.38, "file": "whoosh-cinematic.mp3", "gain_db": -19.0, "trim": 1.3},
        {"t": 17.50, "file": "scale-chain.mp3",      "gain_db": -18.5, "trim": 1.1},
        {"t": 17.64, "file": "wood-stake.mp3",       "gain_db": -19.5},
        {"t": 19.22, "file": "cannon-siege.mp3",     "gain_db": -22.5},
        {"t": 19.50, "file": "whoosh-short.mp3",     "gain_db": -21.0},
        {"t": 20.60, "file": "cannon-siege.mp3",     "gain_db": -22.0},
        {"t": 21.96, "file": "cannon-siege.mp3",     "gain_db": -13.5},
        {"t": 22.08, "file": "war-drum-hit.mp3",     "gain_db": -13.0},
    ]

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        vo_norm = tmp_dir / "vo-norm.wav"
        bgm_norm = tmp_dir / "bgm-norm.wav"
        bgm_duck = tmp_dir / "bgm-duck.wav"
        raw_mix = tmp_dir / "raw-mix.wav"

        # 1. Pre-normalize VO to -14.5 LUFS (with highpass + gentle vocal presence)
        vo_pre = f"aformat=sample_rates={SR}:channel_layouts=stereo,highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=1.8"
        vo_m = measure_lufs(vo_src, vo_pre)
        vo_gain = VO_TARGET_LUFS - vo_m["i"]
        subprocess.run(
            [
                "ffmpeg", "-v", "error", "-y", "-i", str(vo_src),
                "-af", f"{vo_pre},volume={vo_gain:+.2f}dB,alimiter=limit=0.84:attack=3:release=50,apad=whole_dur={DURATION},atrim=0:{DURATION}",
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(vo_norm),
            ],
            check=True,
        )

        # 2. Pre-normalize BGM to -37.0 LUFS + vocal-pocket EQ
        bgm_pre = (
            f"aformat=sample_rates={SR}:channel_layouts=stereo,atrim=0:{DURATION},"
            f"equalizer=f=1800:t=q:w=0.9:g=-3.5,lowpass=f=6500,"
            f"afade=t=in:st=0:d=0.35,afade=t=out:st=24.15:d=0.85"
        )
        bgm_m = measure_lufs(bgm_src, bgm_pre)
        bgm_gain = BGM_TARGET_LUFS - bgm_m["i"]
        subprocess.run(
            [
                "ffmpeg", "-v", "error", "-y", "-i", str(bgm_src),
                "-af", f"{bgm_pre},volume={bgm_gain:+.2f}dB,apad=whole_dur={DURATION},atrim=0:{DURATION}",
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(bgm_norm),
            ],
            check=True,
        )

        # 3. Sidechain duck pre-leveled BGM under normalized VO & assert >= 20 dB headroom
        subprocess.run(
            [
                "ffmpeg", "-v", "error", "-y", "-i", str(bgm_norm), "-i", str(vo_norm),
                "-filter_complex", "[0:a][1:a]sidechaincompress=threshold=0.015:ratio=5.0:attack=20:release=350:level_sc=1.0:makeup=1.0[bd]",
                "-map", "[bd]", "-t", f"{DURATION:.2f}", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(bgm_duck),
            ],
            check=True,
        )
        vo_stem_m = measure_lufs(vo_norm)
        bgm_duck_m = measure_lufs(bgm_duck)
        headroom = vo_stem_m["i"] - bgm_duck_m["i"]
        assert headroom >= MIN_VO_BGM_HEADROOM_DB, (
            f"BGM too loud: VO={vo_stem_m['i']:.2f} LUFS, BGM={bgm_duck_m['i']:.2f} LUFS "
            f"(headroom {headroom:.2f} dB < {MIN_VO_BGM_HEADROOM_DB} dB)"
        )

        # 4. Blend normalized VO + ducked BGM + restrained SFX cues
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(vo_norm), "-i", str(bgm_duck)]
        for c in cues:
            p = sfx_dir / c["file"]
            if not p.exists():
                raise FileNotFoundError(f"Missing SFX: {p}")
            cmd += ["-i", str(p)]

        fc = []
        mix_labels = ["[0:a]", "[1:a]"]
        for idx, c in enumerate(cues, start=2):
            ms = int(round(c["t"] * 1000))
            lbl = f"[s{idx}]"
            trim_part = f"atrim=0:{c['trim']},afade=t=out:st={max(0.1, c['trim'] - 0.35):.2f}:d=0.35," if "trim" in c else ""
            fc.append(
                f"[{idx}:a]aformat=sample_rates={SR}:channel_layouts=stereo,"
                f"{trim_part}volume={c['gain_db']}dB,adelay={ms}|{ms},"
                f"apad=whole_dur={DURATION},atrim=0:{DURATION}{lbl}"
            )
            mix_labels.append(lbl)

        fc.append(
            f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:normalize=0:dropout_transition=0,"
            "alimiter=limit=0.89:attack=3:release=50[mixed]"
        )
        cmd += [
            "-filter_complex", ";".join(fc),
            "-map", "[mixed]",
            "-t", f"{DURATION:.2f}",
            "-ar", str(SR),
            "-ac", "2",
            "-c:a", "pcm_s24le",
            str(raw_mix),
        ]
        subprocess.run(cmd, check=True)

        p1 = subprocess.run(
            ["ffmpeg", "-i", str(raw_mix), "-af", "loudnorm=I=-14.0:TP=-1.2:LRA=9:print_format=json", "-f", "null", "-"],
            check=True,
            capture_output=True,
            text=True,
        )
        s1 = p1.stderr
        meas = json.loads(s1[s1.rfind("{"):s1.rfind("}") + 1])

        out_mix = audio_dir / "pilot-mix.wav"
        p2 = subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(raw_mix),
                "-af", (
                    f"loudnorm=I=-14.0:TP=-1.2:LRA=9:measured_I={meas['input_i']}:"
                    f"measured_TP={meas['input_tp']}:measured_LRA={meas['input_lra']}:"
                    f"measured_thresh={meas['input_thresh']}:offset={meas['target_offset']}:"
                    "linear=true:print_format=json"
                ),
                "-ar", str(SR), "-ac", "2", "-t", f"{DURATION:.2f}", "-c:a", "pcm_s16le", str(out_mix),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        s2 = p2.stderr
        out_m = json.loads(s2[s2.rfind("{"):s2.rfind("}") + 1])
        print(
            f"Wrote {out_mix} (VO={vo_stem_m['i']:.2f} LUFS, BGM_ducked={bgm_duck_m['i']:.2f} LUFS, "
            f"headroom={headroom:.2f} dB, Master I={out_m['output_i']} LUFS, TP={out_m['output_tp']} dBTP)"
        )


if __name__ == "__main__":
    main()
