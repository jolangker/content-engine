#!/usr/bin/env python3
"""Generate modern editorial/investigative instrumental BGM and build the 17.5s Fish Audio V3 pilot mix.

- Synthesizes a clean 116 BPM F-major / D-minor editorial underscore (warm Rhodes chords,
  marimba/plucked pulse, upright bass, soft brush percussion) into boards/bedah-sistem/assets/bgm/.
- Inserts a clean 0.85 s dramatic pause at 10.95 s of the Fish Audio V3 narration take (creating a
  1.55 s breath window 10.63-12.18 s for the signature Split-Shutter Bumper).
- Applies smooth envelope ducking on BGM, breaks BGM cleanly across the bumper (10.68-12.05 s),
  and layers frame-locked bundled media-use SFX without masking spoken words.
- Two-pass FFmpeg loudnorm target: -14.0 LUFS integrated, <= -1.0 dBTP.
"""

from __future__ import annotations

import hashlib
import json
import math
import pathlib
import subprocess
import wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[4]
BOARD_DIR = ROOT / "boards" / "bedah-sistem"
MP_DIR = BOARD_DIR / "motion-preview"
AUDIO_DIR = MP_DIR / "audio"
SFX_DIR = BOARD_DIR / "assets" / "sfx"
BGM_DIR = BOARD_DIR / "assets" / "bgm"

SR = 48000
TOTAL_S = 17.5
N_SAMPLES = int(TOTAL_S * SR)
BUMPER_SPLIT_S = 10.95
BUMPER_GAP_S = 0.85


def run_ffmpeg(args: list[str]) -> str:
    proc = subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", *args],
        capture_output=True,
        text=True,
        check=True,
    )
    return proc.stderr


def load_audio_stereo(path: pathlib.Path) -> np.ndarray:
    proc = subprocess.run(
        [
            "ffmpeg", "-v", "error", "-i", str(path),
            "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "2", "-ar", str(SR), "pipe:1",
        ],
        capture_output=True,
        check=True,
    )
    data = np.frombuffer(proc.stdout, dtype=np.float32)
    return data.reshape(-1, 2).copy()


def write_wav_stereo(path: pathlib.Path, stereo: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = np.clip(stereo, -0.99, 0.99)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def synthesize_editorial_bgm(out_path: pathlib.Path) -> None:
    """Synthesize a warm, restrained 116 BPM editorial/investigative underscore (stereo 48 kHz)."""
    t = np.arange(N_SAMPLES, dtype=np.float64) / SR
    bpm = 116.0
    beat = 60.0 / bpm
    eighth = beat / 2.0

    left = np.zeros(N_SAMPLES, dtype=np.float64)
    right = np.zeros(N_SAMPLES, dtype=np.float64)

    chords = [
        (73.42, [220.00, 261.63, 329.63, 392.00]),  # Dm9
        (58.27, [220.00, 261.63, 293.66, 349.23]),  # Bbmaj7
        (87.31, [220.00, 261.63, 329.63, 349.23]),  # Fmaj7
        (65.41, [196.00, 220.00, 261.63, 329.63]),  # C6
    ]

    bar_dur = 4.0 * beat
    n_bars = int(math.ceil(TOTAL_S / bar_dur)) + 1
    for b in range(n_bars):
        start_s = b * bar_dur
        i0 = int(start_s * SR)
        if i0 >= N_SAMPLES:
            break
        dur_s = min(bar_dur * 0.98, TOTAL_S - start_s)
        n = int(dur_s * SR)
        if n <= 0:
            continue
        lt = np.arange(n, dtype=np.float64) / SR
        env = (1.0 - np.exp(-lt / 0.025)) * np.exp(-lt / 2.2)
        bass_f, notes = chords[b % len(chords)]

        sig_l = np.zeros(n, dtype=np.float64)
        sig_r = np.zeros(n, dtype=np.float64)
        for idx, f in enumerate(notes):
            tine = 0.22 * np.exp(-lt / 0.14) * np.sin(2 * np.pi * f * 3.0 * lt)
            tone = np.sin(2 * np.pi * f * lt + tine) + 0.18 * np.sin(2 * np.pi * f * 2.0 * lt) * np.exp(-lt / 0.6)
            pan = 0.35 + 0.3 * (idx / max(1, len(notes) - 1))
            sig_l += tone * (1.0 - pan) * 0.14
            sig_r += tone * pan * 0.14

        left[i0 : i0 + n] += sig_l * env
        right[i0 : i0 + n] += sig_r * env

        for sub_b, vel in [(0.0, 1.0), (1.5, 0.62), (2.5, 0.78)]:
            bi0 = int((start_s + sub_b * beat) * SR)
            if bi0 >= N_SAMPLES:
                continue
            bn = min(int(0.65 * SR), N_SAMPLES - bi0)
            bt = np.arange(bn, dtype=np.float64) / SR
            benv = (1.0 - np.exp(-bt / 0.008)) * np.exp(-bt / 0.24)
            bf = bass_f * (1.0 if sub_b == 0.0 else (1.5 if sub_b == 2.5 else 1.0))
            bsig = (np.sin(2 * np.pi * bf * bt) + 0.32 * np.sin(2 * np.pi * bf * 2.0 * bt) * np.exp(-bt / 0.1)) * benv * 0.28 * vel
            left[bi0 : bi0 + bn] += bsig
            right[bi0 : bi0 + bn] += bsig

    arp_pattern = [0, 2, 1, 3, 2, 1, 3, 2]
    n_eighths = int(TOTAL_S / eighth)
    for k in range(n_eighths):
        step_s = k * eighth
        if k % 8 in (3, 7):
            continue
        bar_idx = int(step_s // bar_dur)
        _, notes = chords[bar_idx % len(chords)]
        f = notes[arp_pattern[k % len(arp_pattern)]] * (2.0 if step_s >= 12.0 else 1.0)
        mi0 = int(step_s * SR)
        mn = min(int(0.24 * SR), N_SAMPLES - mi0)
        if mn <= 0:
            continue
        mt = np.arange(mn, dtype=np.float64) / SR
        menv = (1.0 - np.exp(-mt / 0.004)) * np.exp(-mt / 0.085)
        msig = (np.sin(2 * np.pi * f * mt) + 0.12 * np.sin(2 * np.pi * f * 4.0 * mt) * np.exp(-mt / 0.02)) * menv * 0.12
        pan = 0.42 if (k % 2 == 0) else 0.58
        left[mi0 : mi0 + mn] += msig * (1.0 - pan) * 1.4
        right[mi0 : mi0 + mn] += msig * pan * 1.4

    rng = np.random.default_rng(42)
    for k in range(n_eighths):
        step_s = k * eighth
        si0 = int(step_s * SR)
        if si0 >= N_SAMPLES:
            break
        if k % 4 == 0:
            kn = min(int(0.14 * SR), N_SAMPLES - si0)
            kt = np.arange(kn, dtype=np.float64) / SR
            f_inst = 95.0 * np.exp(-kt / 0.028) + 46.0
            phase = 2 * np.pi * np.cumsum(f_inst) / SR
            ksig = np.sin(phase) * np.exp(-kt / 0.045) * 0.14
            left[si0 : si0 + kn] += ksig
            right[si0 : si0 + kn] += ksig
        if k % 2 == 1:
            hn = min(int(0.045 * SR), N_SAMPLES - si0)
            ht = np.arange(hn, dtype=np.float64) / SR
            noise = rng.standard_normal(hn)
            hp = np.diff(noise, prepend=0.0)
            hsig = hp * np.exp(-ht / 0.012) * 0.018
            left[si0 : si0 + hn] += hsig
            right[si0 : si0 + hn] += hsig

    # Fade-in, clean bumper dropout (10.68-12.05 s), smooth outro fade (16.75-17.50 s)
    bgm_env = np.ones(N_SAMPLES, dtype=np.float64)
    bgm_env *= np.clip(t / 0.30, 0.0, 1.0)
    drop_down = 1.0 - np.clip((t - 10.65) / 0.14, 0.0, 1.0)
    re_enter = np.clip((t - 12.02) / 0.18, 0.0, 1.0)
    bumper_mask = np.where(t < 10.79, drop_down, np.where(t < 12.02, 0.0, re_enter))
    bgm_env *= bumper_mask
    bgm_env *= 1.0 - np.clip((t - 16.72) / 0.75, 0.0, 1.0)

    stereo = np.stack([left * bgm_env, right * bgm_env], axis=1).astype(np.float32)
    pk = float(np.max(np.abs(stereo))) + 1e-9
    stereo = stereo * (0.70 / pk)
    write_wav_stereo(out_path, stereo)


def place_sfx(mix: np.ndarray, path: pathlib.Path, start_s: float, gain_db: float, max_dur_s: float | None = None) -> None:
    sig = load_audio_stereo(path)
    if max_dur_s is not None:
        max_n = int(max_dur_s * SR)
        if len(sig) > max_n:
            sig = sig[:max_n].copy()
            fn = min(int(0.03 * SR), len(sig))
            fade = np.linspace(1.0, 0.0, fn, dtype=np.float32)[:, None]
            sig[-fn:] *= fade
    gain = 10.0 ** (gain_db / 20.0)
    i0 = int(start_s * SR)
    n = min(len(sig), N_SAMPLES - i0)
    if n > 0 and i0 >= 0:
        mix[i0 : i0 + n] += sig[:n] * gain


def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    BGM_DIR.mkdir(parents=True, exist_ok=True)

    bgm_path = BGM_DIR / "bgm-editorial-pulse.wav"
    synthesize_editorial_bgm(bgm_path)

    meta = json.loads((MP_DIR / "audio_meta.json").read_text(encoding="utf-8"))
    vo_rel = meta["voices"][0]["path"]
    vo_raw = load_audio_stereo(MP_DIR / vo_rel)

    split_idx = int(BUMPER_SPLIT_S * SR)
    gap_n = int(BUMPER_GAP_S * SR)
    cf = int(0.015 * SR)

    part1 = vo_raw[:split_idx].copy()
    part1[-cf:] *= np.linspace(1.0, 0.0, cf, dtype=np.float32)[:, None]
    part2 = vo_raw[split_idx:].copy()
    part2[:cf] *= np.linspace(0.0, 1.0, cf, dtype=np.float32)[:, None]

    vo_track = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    vo_track[: len(part1)] = part1
    p2_start = split_idx + gap_n
    p2_len = min(len(part2), N_SAMPLES - p2_start)
    vo_track[p2_start : p2_start + p2_len] = part2[:p2_len]

    # Smooth sidechain ducking envelope from voiceover RMS
    vo_mono = np.mean(np.abs(vo_track), axis=1)
    win = int(0.18 * SR)
    smooth_env = np.convolve(vo_mono, np.ones(win, dtype=np.float32) / win, mode="same")
    speech_activity = np.clip((smooth_env - 0.008) / 0.04, 0.0, 1.0)
    rel_win = int(0.28 * SR)
    speech_activity = np.convolve(speech_activity, np.ones(rel_win, dtype=np.float32) / rel_win, mode="same")
    bgm_gain_lin = (10.0 ** (-11.8 / 20.0)) * (1.0 - speech_activity) + (10.0 ** (-19.2 / 20.0)) * speech_activity

    bgm = load_audio_stereo(bgm_path)
    mix = vo_track.copy()
    mix += bgm[:N_SAMPLES] * bgm_gain_lin[:, None]

    # Restrained, frame-locked media-use SFX synced to Fish Audio V3 beats
    sfx_cues = [
        ("whoosh-short.mp3", 0.10, -16.0, 0.50),      # Storefronts converging
        ("click-soft.mp3", 1.95, -13.5, 0.28),         # Lime highlight wipe on Bersebelahan
        ("pop.mp3", 3.18, -14.0, 0.35),                # Coral REBUT 1 PASAR badge pop
        ("whoosh-short.mp3", 5.45, -14.5, 0.45),       # Slide into Data Breakdown
        ("click-soft.mp3", 8.55, -13.5, 0.28),         # Pitch-black Nempel bar snap
        ("pop.mp3", 9.85, -13.5, 0.35),                # Tilted 4.4x LEBIH HEMAT stamp
        ("whoosh-cinematic.mp3", 10.75, -11.5, 0.85),  # Split-Shutter Bumper snap shut
        ("impact-bass-1.mp3", 11.02, -11.0, 1.05),     # HUKUM HOTELLING title lock impact
        ("ping.mp3", 11.92, -15.0, 0.55),              # Split-Shutter opens into Dark-Flip
        ("click-soft.mp3", 13.95, -14.0, 0.28),        # Causal loop node lock
        ("pop.mp3", 14.95, -14.0, 0.38),               # Closing formula pill lock
    ]
    for fn, st, gdb, md in sfx_cues:
        place_sfx(mix, SFX_DIR / fn, st, gdb, md)

    raw_mix_path = AUDIO_DIR / "pilot-mix-raw.wav"
    final_mix_path = AUDIO_DIR / "pilot-mix.wav"
    write_wav_stereo(raw_mix_path, mix)

    # Two-pass FFmpeg loudnorm strictly to -14.0 LUFS, -1.0 dBTP
    pass1 = run_ffmpeg([
        "-i", str(raw_mix_path),
        "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=9:print_format=json",
        "-f", "null", "-",
    ])
    m = json.loads(pass1[pass1.rfind("{") : pass1.rfind("}") + 1])
    run_ffmpeg([
        "-i", str(raw_mix_path),
        "-af", (
            f"loudnorm=I=-14.0:TP=-1.0:LRA=9:linear=true:"
            f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
            f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
            f"offset={m['target_offset']}"
        ),
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
        str(final_mix_path),
    ])
    raw_mix_path.unlink(missing_ok=True)

    verify = run_ffmpeg([
        "-i", str(final_mix_path),
        "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=9:print_format=json",
        "-f", "null", "-",
    ])
    vm = json.loads(verify[verify.rfind("{") : verify.rfind("}") + 1])
    print("FINAL MIX LOUDNESS:", {k: vm[k] for k in ("input_i", "input_tp", "input_lra")})

    # Synced sidecar WebVTT (zero burned-in captions on visual master)
    def fmt_vtt(sec: float) -> str:
        ms = int(round(sec * 1000))
        return f"{ms//3600000:02d}:{(ms%3600000)//60000:02d}:{(ms%60000)//1000:02d}.{ms%1000:03d}"

    cues = [
        (0.04, 2.643, "Kenapa dua minimarket besar selalu buka bersebelahan?"),
        (3.284, 5.086, "Padahal mereka berebut pembeli yang sama."),
        (5.707, 8.150, "Tapi riset lokasi sendiri habis ratusan juta,"),
        (8.591, 10.633, "sedangkan menempel lawan jauh lebih hemat."),
        (11.334 + BUMPER_GAP_S, 12.435 + BUMPER_GAP_S, "Inilah Hukum Hotelling:"),
        (12.956 + BUMPER_GAP_S, 15.399 + BUMPER_GAP_S, "trafik terbukti selalu menarik pesaing ke tengah."),
    ]
    vtt_lines = ["WEBVTT", ""]
    for idx, (s, e, text) in enumerate(cues, 1):
        vtt_lines.extend([str(idx), f"{fmt_vtt(s)} --> {fmt_vtt(e)}", text, ""])
    (MP_DIR / "subtitles.vtt").write_text("\n".join(vtt_lines), encoding="utf-8")

    # Update assets/sfx/CREDITS.md SHA-256
    credit_lines = [
        "# Audio & SFX Provenance (`bedah-sistem`)",
        "",
        "## 1. Original Editorial Underscore (`assets/bgm/`)",
        "",
        f"- **`bgm-editorial-pulse.wav`** (`17.5 s`, `48 kHz` stereo, SHA-256 `{hashlib.sha256(bgm_path.read_bytes()).hexdigest()[:16]}…`): Original procedural 116 BPM F-major / D-minor modern editorial instrumental (warm Rhodes electric piano chords, marimba eighth-note pulse, upright bass, soft brush percussion) synthesized locally by `motion-preview/audio/mix.py` with clean dropout across the `10.68–12.05 s` Split-Shutter Bumper.",
        "",
        "## 2. Curated Workspace SFX (`assets/sfx/`)",
        "",
        "Copied verbatim from `.agents/skills/media-use/audio/assets/sfx/` under the Pixabay Content License (commercial and non-commercial use permitted without attribution):",
        "",
    ]
    for p in sorted(SFX_DIR.glob("*.mp3")):
        h = hashlib.sha256(p.read_bytes()).hexdigest()[:16]
        credit_lines.append(f"- `{p.name}` (`sha256:{h}…`)")
    (SFX_DIR / "CREDITS.md").write_text("\n".join(credit_lines) + "\n", encoding="utf-8")
    print("Rebuilt Fish Audio V3 pilot-mix.wav (17.5s), subtitles.vtt, and CREDITS.md!")


if __name__ == "__main__":
    main()
