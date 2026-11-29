"""Mix Lab Koby 17.2s energetic Afri narration + punchy cartoon/anime impact & foley SFX to -14.0 LUFS WAV."""
from pathlib import Path
import json
import re
import subprocess

HERE = Path(__file__).resolve().parent
MP_ROOT = HERE.parent
META = json.loads((MP_ROOT / "audio_meta.json").read_text(encoding="utf-8"))
VOICE_MP3 = MP_ROOT / META["voices"][0]["path"]
OUT_WAV = HERE / "pilot-mix.wav"
DURATION = 17.2

# Synchronized Impact & Foley Cues: (time_s, filename, gain_db, max_dur_s_or_None)
CUES = [
    (0.50, "pvc-snap.mp3", -11.0, None),       # Hit 1: Knife chop snap on "ngiris"
    (0.50, "impact-bass-1.mp3", -15.0, 0.9),   # Hit 1: Low-end cartoon thud under chop
    (1.75, "pvc-snap.mp3", -13.0, None),       # Second chop accent
    (2.84, "pop.mp3", -11.5, None),            # Hit 2: Tear burst pop on "banjir"
    (2.86, "ping.mp3", -14.5, 0.8),            # Hit 2: Comic sting ping on "banjir air mata?!"
    (3.96, "whoosh.mp3", -10.5, None),         # Hit 3: T01 Speed-line Portal Zoom-In dive
    (6.00, "pop.mp3", -13.0, None),            # C1 Chamfered Paper Slab pop on "cairan"
    (7.28, "impact-bass-2.mp3", -12.0, 1.4),   # Hit 4: Swell + heavy bass impact peaking on "pecah!" (7.48s)
    (7.46, "pop.mp3", -10.5, None),            # Hit 4: Crisp cell rupture burst snap
    (9.08, "whoosh-short.mp3", -11.0, None),   # Hit 5a: T04 Whip-Track upward along sulfur gas
    (10.62, "pop.mp3", -13.5, None),           # C2 Stepped Ticket pop on "berubah"
    (12.08, "impact-bass-1.mp3", -13.0, 1.0),  # Hit 5b: Heavy corneal sting thud on "perih banget!"
    (12.10, "glitch-1.mp3", -16.5, 0.42),      # Hit 5b: Electric nerve sting zap texture
    (13.05, "water-splash.mp3", -10.5, None),  # Hit 6: Tear droplet match-cut splash into ice bowl
    (13.06, "impact-bass-1.mp3", -15.5, 0.8),  # Hit 6: Sub punch under splash wipe
    (14.92, "chime.mp3", -13.5, None),         # Eureka C3 solution note & goggles chime
]

def main():
    inputs = ["-i", str(VOICE_MP3)]
    filter_parts = [
        f"[0:a]aresample=48000,apad=whole_dur={DURATION}[voice]"
    ]
    mix_labels = ["[voice]"]

    for idx, (t_sec, fname, gain_db, trim_dur) in enumerate(CUES, start=1):
        sfx_path = HERE / "sfx" / fname
        inputs.extend(["-i", str(sfx_path)])
        delay_ms = int(round(t_sec * 1000))
        lbl = f"[s{idx}]"
        trim_clause = f"atrim=0:{trim_dur},afade=t=out:st={max(0.05, trim_dur - 0.12):.2f}:d=0.12," if trim_dur else ""
        filter_parts.append(
            f"[{idx}:a]aresample=48000,{trim_clause}volume={gain_db}dB,adelay={delay_ms}|{delay_ms},apad=whole_dur={DURATION}{lbl}"
        )
        mix_labels.append(lbl)

    n_streams = len(mix_labels)
    filter_parts.append(
        f"{''.join(mix_labels)}amix=inputs={n_streams}:normalize=0,"
        f"loudnorm=I=-14.0:TP=-1.5:LRA=9.0,atrim=0:{DURATION}[out]"
    )

    cmd = [
        "ffmpeg", "-y", *inputs,
        "-filter_complex", ";".join(filter_parts),
        "-map", "[out]", "-ar", "48000", "-ac", "2",
        str(OUT_WAV),
    ]
    subprocess.run(cmd, check=True)

    res = subprocess.run(
        ["ffmpeg", "-i", str(OUT_WAV), "-af", "loudnorm=print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True
    )
    m = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", res.stderr)
    stats = json.loads(m[-1])
    print(json.dumps({
        "output": OUT_WAV.name,
        "duration_s": DURATION,
        "input_i_lufs": float(stats["input_i"]),
        "input_tp_dbtp": float(stats["input_tp"]),
    }))

if __name__ == "__main__":
    main()
