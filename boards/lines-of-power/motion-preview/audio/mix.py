"""Build the dramatic 25.0s 48 kHz stereo audio mix for lines-of-power motion-preview (v2).

Combines:
1. Verified single-take George (`eleven_v4`) documentary voiceover (`0 dB` lead).
2. Original D-minor orchestral war-room score (`assets/bgm/bgm-imperial-siege.mp3`)
   with dynamic ducking under speech (`-10.5 dB`) and dramatic swells (`-4.5 dB`) on
   era transitions and the 1453 Golden Horn climax.
3. 18 frame-locked historical & cartographic SFX cues (war drums, chronometer rewind ticks,
   route whooshes, tension riser, steel scimitar clash, troop counter ticks, heavy harbor
   chain clank, blockade stamp thud, and black-powder siege cannon volleys).
4. Two-pass EBU R128 loudnorm (`I=-14.0 LUFS`, `TP=-1.0 dBTP`).
"""
from __future__ import annotations

import json
from pathlib import Path
import subprocess
import tempfile

DURATION = 25.0
SR = 48000

mp_dir = Path(__file__).resolve().parent.parent
board_dir = mp_dir.parent
audio_dir = Path(__file__).resolve().parent
audio_dir.mkdir(parents=True, exist_ok=True)

meta = json.loads((mp_dir / "audio_meta.json").read_text(encoding="utf-8"))
vo_src = mp_dir / meta["voices"][0]["path"]
bgm_src = board_dir / "assets" / "bgm" / "bgm-imperial-siege.mp3"
sfx_dir = board_dir / "assets" / "sfx"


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

    # Frame-locked dramatic SFX cue sheet (synced to pilot.js v2 choreography)
    cues = [
        # Beat 1: 1683 3-continent surge + Vienna + Persian Gulf
        {"t": 0.06,  "file": "war-drum-hit.mp3",     "gain_db": -6.5},
        {"t": 0.25,  "file": "whoosh.mp3",           "gain_db": -11.5},
        {"t": 3.05,  "file": "impact-bass-1.mp3",    "gain_db": -10.5},
        {"t": 4.74,  "file": "war-drum-hit.mp3",     "gain_db": -9.5},
        {"t": 5.38,  "file": "whoosh-short.mp3",     "gain_db": -9.5},
        {"t": 6.08,  "file": "chime.mp3",            "gain_db": -12.0},

        # Beat 2: 1683 -> 1299 rapid chronometer rewind + tiny border state + Constantinople walls
        {"t": 7.26,  "file": "whoosh-cinematic.mp3", "gain_db": -8.5, "trim": 1.6},
        {"t": 7.42,  "file": "click.mp3",            "gain_db": -10.5},
        {"t": 7.68,  "file": "click.mp3",            "gain_db": -10.5},
        {"t": 7.96,  "file": "click.mp3",            "gain_db": -10.0},
        {"t": 8.26,  "file": "click.mp3",            "gain_db": -9.5},
        {"t": 8.52,  "file": "war-drum-hit.mp3",     "gain_db": -9.0},
        {"t": 9.85,  "file": "click-soft.mp3",       "gain_db": -8.5},
        {"t": 12.02, "file": "impact-bass-2.mp3",    "gain_db": -9.0},

        # Beat 3: Gallipoli pincer into Europe + Riser + 1453 Commander Duel Slam & Scimitar Clash
        {"t": 11.40, "file": "riser.mp3",            "gain_db": -13.5, "trim": 5.05},
        {"t": 14.48, "file": "whoosh.mp3",           "gain_db": -8.5},
        {"t": 15.48, "file": "whoosh-short.mp3",     "gain_db": -9.0},
        {"t": 16.40, "file": "impact-bass-1.mp3",    "gain_db": -6.5},
        {"t": 16.52, "file": "sword-clash.mp3",      "gain_db": -5.5},
        {"t": 16.82, "file": "click-soft.mp3",       "gain_db": -11.0},
        {"t": 17.06, "file": "click-soft.mp3",       "gain_db": -11.0},

        # Beat 4: Tactical dive onto Golden Horn + Chain Blockade + Siege Cannons + 70-Ship Portage
        {"t": 18.80, "file": "whoosh-cinematic.mp3", "gain_db": -8.0, "trim": 1.5},
        {"t": 19.00, "file": "scale-chain.mp3",      "gain_db": -6.5, "trim": 1.3},
        {"t": 19.16, "file": "wood-stake.mp3",       "gain_db": -8.0},
        {"t": 20.28, "file": "cannon-siege.mp3",     "gain_db": -12.5},
        {"t": 20.52, "file": "whoosh-short.mp3",     "gain_db": -9.5},
        {"t": 21.88, "file": "cannon-siege.mp3",     "gain_db": -12.0},
        {"t": 23.34, "file": "cannon-siege.mp3",     "gain_db": -6.0},
        {"t": 23.46, "file": "war-drum-hit.mp3",     "gain_db": -5.0},
    ]

    with tempfile.TemporaryDirectory() as tmp:
        raw_mix = Path(tmp) / "raw-mix.wav"
        cmd = [
            "ffmpeg", "-v", "error", "-y",
            "-i", str(vo_src),
            "-i", str(bgm_src),
        ]
        for c in cues:
            p = sfx_dir / c["file"]
            if not p.exists():
                raise FileNotFoundError(f"Missing SFX: {p}")
            cmd += ["-i", str(p)]

        # Voice leads cleanly with gentle presence EQ; orchestral BGM sits audibly at -9.5 dB
        # and sidechain-ducks smoothly by ~5 dB only while syllables are spoken, swelling in pauses & climax!
        fc = [
            f"[0:a]aformat=sample_rates={SR}:channel_layouts=stereo,"
            f"highpass=f=80,equalizer=f=3200:t=q:w=1.2:g=2.0,"
            f"apad=whole_dur={DURATION},atrim=0:{DURATION},volume=1.5dB,asplit=2[vo][vo_sc]",
            f"[1:a]aformat=sample_rates={SR}:channel_layouts=stereo,"
            f"atrim=0:{DURATION},afade=t=in:st=0:d=0.35,afade=t=out:st=24.15:d=0.85,"
            f"volume=-5.5dB[bgm_pre]",
            "[bgm_pre][vo_sc]sidechaincompress="
            "threshold=0.025:ratio=4.5:attack=25:release=320:level_sc=1.0:makeup=1.0[bgm]",
        ]

        mix_labels = ["[vo]", "[bgm]"]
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
            str(raw_mix),
        ]
        subprocess.run(cmd, check=True)

        # Two-pass EBU R128 loudnorm to -13.8 LUFS / -1.0 dBTP
        p1 = subprocess.run(
            [
                "ffmpeg", "-i", str(raw_mix),
                "-af", "loudnorm=I=-13.8:TP=-1.0:LRA=9:print_format=json",
                "-f", "null", "-",
            ],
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
                    f"loudnorm=I=-13.8:TP=-1.0:LRA=9:measured_I={meas['input_i']}:"
                    f"measured_TP={meas['input_tp']}:measured_LRA={meas['input_lra']}:"
                    f"measured_thresh={meas['input_thresh']}:offset={meas['target_offset']}:"
                    "linear=true:print_format=json"
                ),
                "-ar", str(SR),
                "-ac", "2",
                "-t", f"{DURATION:.2f}",
                "-c:a", "pcm_s16le",
                str(out_mix),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        s2 = p2.stderr
        out_m = json.loads(s2[s2.rfind("{"):s2.rfind("}") + 1])
        print(f"Wrote {out_mix} (I={out_m['output_i']} LUFS, TP={out_m['output_tp']} dBTP)")


if __name__ == "__main__":
    main()
