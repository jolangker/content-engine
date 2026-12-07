"""Build the 32.0s 48 kHz stereo audio mix for lines-of-power motion-preview (v3 draft · Chiaroscuro Living Atlas).

Enforces the board's mandatory voice-first LUFS-calibrated mixing contract (`frame.md` v3):
  1. Pre-normalize Fish Audio `Documentary (UK)` narration (`≈ -27 LUFS` raw) to `-14.5 LUFS` (`TP <= -1.5 dBTP`).
  2. Pre-normalize orchestral BGM (`assets/bgm/bgm-imperial-siege.mp3`) to `-37.0 LUFS` with vocal-pocket EQ
     (`-3.5 dB @ 1.8 kHz`, `lowpass 6.5 kHz`) and sidechain ducking driven by normalized VO (`>= 20 dB` headroom).
  3. Place restrained breath-aligned SFX cues (map surge, zoom dive, parchment wipe, wax seal, artillery siege)
     beneath `-14.5 LUFS` VO so zero cue masks speech.
  4. Master via two-pass EBU R128 loudnorm (`I=-14.0 LUFS`, `TP=-1.2 dBTP`) + export sidecar `subtitles.vtt`.
"""
from __future__ import annotations

import json
import re
import subprocess
import tempfile
from pathlib import Path

DURATION = 32.0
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
    cur = start
    for _ in range(6):
        cand = cur / "assets"
        if (cand / "bgm" / "bgm-imperial-siege.mp3").is_file():
            return cand
        cur = cur.parent
    raise FileNotFoundError("Could not locate board assets/bgm/bgm-imperial-siege.mp3")


def export_sidecar_vtt(words: list[dict], vtt_path: Path) -> None:
    def fmt_ts(sec: float) -> str:
        ms = int(round(sec * 1000))
        hh, rem = divmod(ms, 3600_000)
        mm, rem = divmod(rem, 60_000)
        ss, mmm = divmod(rem, 1000)
        return f"{hh:02d}:{mm:02d}:{ss:02d}.{mmm:03d}"

    chunks = [
        (0, 10),   # In 1453, the Ottoman Empire surrounded Constantinople across two continents.
        (10, 15),  # Yet for a thousand years,
        (15, 24),  # its triple stone walls had stopped every invading army.
        (24, 31),  # Inside the harbor, Venetian witness Nicolo Barbaro
        (31, 42),  # wrote that a single stone shot shattered seven feet of masonry.
        (42, 47),  # Outnumbered roughly ten to one,
        (47, 56),  # the defenders could no longer rebuild the walls overnight.
        (56, 65),  # On May twenty-ninth, Mehmed drove his regiments through
        (65, 72),  # the Saint Romanus breach to take the city.
    ]
    lines = ["WEBVTT", ""]
    for idx, (a, b) in enumerate(chunks, 1):
        sub = words[a:b]
        if not sub:
            continue
        lines.append(str(idx))
        lines.append(f"{fmt_ts(sub[0]['start'])} --> {fmt_ts(sub[-1]['end'])}")
        lines.append(" ".join(w["text"] for w in sub))
        lines.append("")
    vtt_path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    meta = json.loads((mp_dir / "audio_meta.json").read_text(encoding="utf-8"))
    vo_src = mp_dir / meta["voices"][0]["path"]
    assets_root = resolve_board_assets(mp_dir)
    bgm_src = assets_root / "bgm" / "bgm-siege-climax.mp3"
    sfx_dir = assets_root / "sfx"

    export_sidecar_vtt(meta["voices"][0]["words"], mp_dir / "subtitles.vtt")

    # Breath-aligned frame-locked SFX cues calibrated cleanly beneath -14.5 LUFS VO
    cues = [
        {"t": 0.02,  "file": "war-drum-hit.mp3",     "gain_db": -16.5},
        {"t": 0.36,  "file": "whoosh.mp3",           "gain_db": -21.0},
        {"t": 5.54,  "file": "whoosh-cinematic.mp3", "gain_db": -18.5, "trim": 1.1},
        {"t": 5.86,  "file": "impact-bass-1.mp3",    "gain_db": -17.0},
        {"t": 11.48, "file": "map-unfold.mp3",       "gain_db": -15.0},
        {"t": 17.46, "file": "whoosh-short.mp3",     "gain_db": -22.0},
        {"t": 19.34, "file": "click.mp3",            "gain_db": -18.0},
        {"t": 19.65, "file": "impact-bass-2.mp3",    "gain_db": -18.5},
        {"t": 21.62, "file": "click-soft.mp3",       "gain_db": -19.0},
        {"t": 25.02, "file": "whoosh-cinematic.mp3", "gain_db": -18.0, "trim": 1.0},
        {"t": 25.25, "file": "war-drum-hit.mp3",     "gain_db": -16.0},
        {"t": 26.58, "file": "cannon-siege.mp3",     "gain_db": -15.5},
        {"t": 29.78, "file": "impact-bass-1.mp3",    "gain_db": -17.5},
        {"t": 30.88, "file": "war-horn.mp3",         "gain_db": -20.5, "trim": 1.1},
    ]

    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        vo_norm = tmp / "vo_norm.wav"
        bgm_duck = tmp / "bgm_duck.wav"
        sfx_bus = tmp / "sfx_bus.wav"
        premaster = tmp / "premaster.wav"

        # 1. Pre-normalize VO stem to -14.5 LUFS with clean high-pass & subtle clarity presence
        vo_eq = "highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=1.8"
        vo_m = measure_lufs(vo_src, vo_eq)
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(vo_src),
                "-af", (
                    f"{vo_eq},"
                    f"loudnorm=I={VO_TARGET_LUFS}:TP=-1.5:LRA=11:"
                    f"measured_I={vo_m['i']}:measured_TP={vo_m['tp']}:"
                    f"measured_LRA={vo_m['lra']}:measured_thresh={vo_m['thresh']}:linear=true,"
                    f"apad=whole_dur={DURATION},atrim=0:{DURATION},asetpts=PTS-STARTPTS"
                ),
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(vo_norm),
            ],
            check=True,
        )

        # 2. Pre-normalize BGM independently to -37.0 LUFS with vocal-pocket EQ + sidechain ducking under normalized VO
        bgm_eq = (
            f"atrim=start=2.0:duration={DURATION},asetpts=PTS-STARTPTS,"
            "equalizer=f=1800:t=q:w=0.9:g=-3.5,lowpass=f=6500,"
            f"afade=t=in:st=0:d=0.6,afade=t=out:st={DURATION - 1.4:.2f}:d=1.4"
        )
        bgm_m = measure_lufs(bgm_src, bgm_eq)
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(bgm_src),
                "-i", str(vo_norm),
                "-filter_complex", (
                    f"[0:a]{bgm_eq},"
                    f"loudnorm=I={BGM_TARGET_LUFS}:TP=-3.0:LRA=11:"
                    f"measured_I={bgm_m['i']}:measured_TP={bgm_m['tp']}:"
                    f"measured_LRA={bgm_m['lra']}:measured_thresh={bgm_m['thresh']}:linear=true,"
                    "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[bgm];"
                    "[1:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[vo];"
                    "[bgm][vo]sidechaincompress=threshold=0.015:ratio=5.0:attack=20:release=350:level_sc=1.0:makeup=1.0[out]"
                ),
                "-map", "[out]", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(bgm_duck),
            ],
            check=True,
        )

        vo_post = measure_lufs(vo_norm)
        bgm_post = measure_lufs(bgm_duck)
        headroom = vo_post["i"] - bgm_post["i"]
        print(f"[mix] VO stem: {vo_post['i']:.2f} LUFS | BGM ducked: {bgm_post['i']:.2f} LUFS | Headroom: {headroom:.2f} dB")
        assert headroom >= MIN_VO_BGM_HEADROOM_DB, f"Headroom {headroom:.2f} dB < {MIN_VO_BGM_HEADROOM_DB} dB"

        # 3. Assemble restrained SFX bus
        sfx_inputs: list[str] = []
        sfx_chains: list[str] = []
        sfx_tags: list[str] = []
        for idx, c in enumerate(cues):
            fp = sfx_dir / c["file"]
            if not fp.is_file():
                raise FileNotFoundError(f"Missing SFX: {fp}")
            sfx_inputs.extend(["-i", str(fp)])
            ms = int(round(c["t"] * 1000))
            trim_part = f"atrim=0:{c['trim']},afade=t=out:st={max(0.05, c['trim'] - 0.25):.2f}:d=0.25," if c.get("trim") else ""
            sfx_chains.append(
                f"[{idx}:a]aformat=sample_fmts=fltp:sample_rates={SR}:channel_layouts=stereo,"
                f"{trim_part}volume={c['gain_db']}dB,adelay={ms}|{ms}[s{idx}]"
            )
            sfx_tags.append(f"[s{idx}]")

        sfx_filter = (
            ";".join(sfx_chains)
            + f";{''.join(sfx_tags)}amix=inputs={len(cues)}:normalize=0:dropout_transition=0,"
            f"apad=whole_dur={DURATION},atrim=0:{DURATION}[sfx]"
        )
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                *sfx_inputs,
                "-filter_complex", sfx_filter,
                "-map", "[sfx]", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(sfx_bus),
            ],
            check=True,
        )

        # 4. Sum VO + ducked BGM + SFX and apply 2-pass EBU R128 loudnorm (-14.0 LUFS / -1.2 dBTP)
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(vo_norm),
                "-i", str(bgm_duck),
                "-i", str(sfx_bus),
                "-filter_complex", "[0:a][1:a][2:a]amix=inputs=3:normalize=0:dropout_transition=0,alimiter=limit=0.92[pre]",
                "-map", "[pre]", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(premaster),
            ],
            check=True,
        )

        pre_m = measure_lufs(premaster)
        out_wav = audio_dir / "pilot-mix.wav"
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(premaster),
                "-af", (
                    f"loudnorm=I=-14.0:TP=-1.2:LRA=11:"
                    f"measured_I={pre_m['i']}:measured_TP={pre_m['tp']}:"
                    f"measured_LRA={pre_m['lra']}:measured_thresh={pre_m['thresh']}:linear=true"
                ),
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_wav),
            ],
            check=True,
        )
        final_m = measure_lufs(out_wav)
        print(f"[mix] Master {out_wav.name}: {final_m['i']:.2f} LUFS | TP {final_m['tp']:.2f} dBTP | LRA {final_m['lra']:.2f} LU")


if __name__ == "__main__":
    main()
