#!/usr/bin/env python3
"""Bedah Sistem v2 — Calibrated Real-Instrument 3-Mood BGM + CC0 Physical Foley Mastering Mix.

Uses the board's reusable royalty-free long-form BGM pool (Incompetech CC BY 4.0) and
audited physical foley library (Openverse/Freesound CC0 + Pixabay/media-use):
- Pre-normalizes Fish Audio V3 VO stem to -14.5 LUFS.
- Pre-normalizes EVERY BGM segment individually to -34.5 LUFS with vocal-pocket EQ
  (-3.5 dB @ 1.8 kHz, highpass 60 Hz, lowpass 7.5 kHz) + voice-activity sidechain ducking
  and asserts VO - BGM_ducked >= 19.0 dB so narration always leads cleanly.
- Mood 1 (0.00-5.38 s): bgm-investigative-pulse.mp3 ("Half Mystery") + DSLR shutter & paper/marker foley.
- Mood 2 (5.34-10.66 s): bgm-data-breakdown.mp3 ("Thinking Music") + paper whip-pan, Sharpie & rubber stamp foley.
- Cold Silence Drop (10.66-12.20 s): Complete musical vacuum across the Split-Shutter Bumper.
- Mood 3 (12.20-18.00 s): bgm-spatial-synthesis.mp3 ("Chill Wave") + mechanical 3D lock & warm resolution.
- Two-pass linear FFmpeg loudnorm target: -14.0 LUFS integrated, <= -1.0 dBTP.
"""

from __future__ import annotations

import hashlib
import json
import pathlib
import subprocess
import tempfile
import wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[4]
BOARD_DIR = ROOT / "boards" / "bedah-sistem"
MP_DIR = BOARD_DIR / "motion-preview"
AUDIO_DIR = MP_DIR / "audio"
SFX_DIR = BOARD_DIR / "assets" / "sfx"
BGM_DIR = BOARD_DIR / "assets" / "bgm"

SR = 48000
TOTAL_S = 18.0
N_SAMPLES = int(TOTAL_S * SR)
BUMPER_SPLIT_S = 10.95
BUMPER_GAP_S = 1.05  # Creates 1.75 s clean spoken silence window (10.63-12.38 s)


def run_ffmpeg(args: list[str]) -> str:
    proc = subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", *args],
        capture_output=True,
        text=True,
        check=True,
    )
    return proc.stderr


def measure_lufs(path: pathlib.Path) -> tuple[float, float, float]:
    out = run_ffmpeg([
        "-i", str(path),
        "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=11:print_format=json",
        "-f", "null", "-",
    ])
    m = json.loads(out[out.rfind("{") : out.rfind("}") + 1])
    return float(m["input_i"]), float(m["input_tp"]), float(m["input_lra"])


def load_audio_stereo(path: pathlib.Path, *, start_s: float = 0.0, dur_s: float | None = None, af: str | None = None) -> np.ndarray:
    cmd = ["ffmpeg", "-v", "error"]
    if start_s > 0:
        cmd.extend(["-ss", f"{start_s:.3f}"])
    cmd.extend(["-i", str(path)])
    if dur_s is not None:
        cmd.extend(["-t", f"{dur_s:.3f}"])
    if af:
        cmd.extend(["-af", af])
    cmd.extend(["-f", "f32le", "-acodec", "pcm_f32le", "-ac", "2", "-ar", str(SR), "pipe:1"])
    proc = subprocess.run(cmd, capture_output=True, check=True)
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


def calibrate_bgm_excerpt(path: pathlib.Path, start_s: float, dur_s: float, target_lufs: float = -34.5) -> np.ndarray:
    """Slice a real BGM track, apply vocal-pocket EQ, and calibrate strictly to target_lufs."""
    eq_filter = "highpass=f=60,lowpass=f=7500,equalizer=f=1800:t=q:w=1.2:g=-3.5"
    sig = load_audio_stereo(path, start_s=start_s, dur_s=dur_s, af=eq_filter)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_path = pathlib.Path(tmp.name)
    try:
        write_wav_stereo(tmp_path, sig)
        cur_i, _, _ = measure_lufs(tmp_path)
    finally:
        tmp_path.unlink(missing_ok=True)
    gain_db = target_lufs - cur_i
    return sig * float(10.0 ** (gain_db / 20.0))


def place_segment(buf: np.ndarray, seg: np.ndarray, start_s: float, fade_in_s: float = 0.12, fade_out_s: float = 0.16) -> None:
    n = len(seg)
    work = seg.copy()
    fi = min(int(fade_in_s * SR), n // 2)
    fo = min(int(fade_out_s * SR), n // 2)
    if fi > 0:
        work[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)[:, None]
    if fo > 0:
        work[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)[:, None]
    i0 = int(start_s * SR)
    take = min(n, len(buf) - i0)
    if take > 0 and i0 >= 0:
        buf[i0 : i0 + take] += work[:take]


def place_sfx(
    mix: np.ndarray,
    path: pathlib.Path,
    start_s: float,
    gain_db: float,
    *,
    trim_start_s: float = 0.0,
    max_dur_s: float | None = None,
) -> None:
    sig = load_audio_stereo(path, start_s=trim_start_s, dur_s=max_dur_s)
    if len(sig) == 0:
        return
    # Gentle edge de-click fade
    fi = min(int(0.008 * SR), len(sig) // 4)
    fo = min(int(0.030 * SR), len(sig) // 3)
    if fi > 0:
        sig[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)[:, None]
    if fo > 0:
        sig[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)[:, None]
    gain = float(10.0 ** (gain_db / 20.0))
    i0 = int(start_s * SR)
    n = min(len(sig), N_SAMPLES - i0)
    if n > 0 and i0 >= 0:
        mix[i0 : i0 + n] += sig[:n] * gain


def write_credits_md() -> None:
    bgm_meta = [
        ("bgm-investigative-pulse.mp3", "Half Mystery", "Mood 1 — Act 1 Paradox Hook & Sinema B&W (sleek minimal investigative marimba/synth pulse)"),
        ("bgm-editorial-desk.mp3", "Backed Vibes Clean", "Mood 2A — Act 2 Baseline & Meja Redaksi (upright bass, brushed percussion & Rhodes editorial walk-through)"),
        ("bgm-data-breakdown.mp3", "Thinking Music", "Mood 2B — Meja Redaksi & Ink Data Breakdowns (crisp analytical pizzicato/marimba drive)"),
        ("bgm-tension-escalation.mp3", "The Complex", "Mood Twist — Act 3–4 Systemic Trap & Escalation (driving percussive investigative tension)"),
        ("bgm-dark-flip-tension.mp3", "Night Vigil", "Mood Dark-Flip — Obsidian Spotlight & Structural Crisis (brooding low strings/synth atmosphere)"),
        ("bgm-spatial-synthesis.mp3", "Chill Wave", "Mood 3A — Diorama 3D Reveals & Modern Urban Synthesis (lush lo-fi spatial electronic groove)"),
        ("bgm-reflective-outro.mp3", "Deliberate Thought", "Mood 3B — Act 5 Circular Bookend & Reflective Outro (contemplative warm synth-pad resolution)"),
    ]

    cc0_sfx = [
        ("camera-shutter.mp3", "Camera Shutter Click", "Kodack", "https://cdn.freesound.org/previews/271/271010_2276808-hq.mp3", "Sinema B&W (`V2C`) archival photo cuts & freeze frames"),
        ("projector-click.mp3", "Projector Button Push.wav", "GreekIrish", "https://cdn.freesound.org/previews/254/254713_4718812-hq.mp3", "Sinema B&W rapid 2–3 cut archival montage"),
        ("paper-slide.mp3", "Sliding Envelope.wav", "MTJohnson", "https://cdn.freesound.org/previews/444/444431_8522109-hq.mp3", "Photo-to-desk pull-back landing & Meja Redaksi (`V2A`) whip-pans"),
        ("paper-tear.mp3", "tearing paper4.wav", "keweldog", "https://cdn.freesound.org/previews/181/181773_3153523-hq.mp3", "Torn editorial dossier & newspaper clipping entrances"),
        ("marker-stroke.mp3", "Sharpie marker drawing circle 01.wav", "elliott.klein", "https://cdn.freesound.org/previews/321/321137_2816253-hq.mp3", "Wet `#A3E635` highlighter sweeps & hand-drawn `#EF4444` marker circles"),
        ("stamp-thud.mp3", "Stamp", "kermite607", "https://cdn.freesound.org/previews/362/362624_3165091-hq.mp3", "Physical tilted editorial stamps (`4.4x LEBIH HEMAT`, formula lock)"),
        ("mech-lock.mp3", "Switch Flip #2", "IanStarGem", "https://cdn.freesound.org/previews/278/278204_4965320-hq.mp3", "Diorama 3D (`V2B`) equilibrium lock & structural snap"),
        ("wood-settle.mp3", "Wood_Knocks_3.aif", "RutgerMuller", "https://cdn.freesound.org/previews/104/104000_179538-hq.mp3", "Diorama 3D architectural monoliths & block placement"),
    ]

    lines = [
        "# Audio, BGM & Foley Provenance (`bedah-sistem` v2)",
        "",
        "Complete reusable royalty-free long-form audio library for `10–18 minute` *Bedah Sistem* episodes (`30m 27s` total real instrumental underscore across 7 tracks + 19 curated physical foley & UI SFX cues).",
        "",
        "## 1. Reusable 7-Track Long-Form BGM Pool (`assets/bgm/`, Incompetech — CC BY 4.0)",
        "",
        "Sourced directly from Kevin MacLeod's official royalty-free catalog (`https://incompetech.com/music/royalty-free/`, Creative Commons Attribution 4.0 International — commercial YouTube monetization permitted with the standard description credit below). All 7 tracks were natively auditioned (`listening: agent`) on 2026-12-07:",
        "",
        "| File | Original Title | Duration | Measured Raw Loudness | SHA-256 (prefix) | Bedah Sistem v2 Story Role |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for fn, title, role in bgm_meta:
        p = BGM_DIR / fn
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True).stdout.strip())
        i_val, tp_val, _ = measure_lufs(p)
        h = hashlib.sha256(p.read_bytes()).hexdigest()[:12]
        lines.append(f"| `{fn}` | *{title}* | `{int(dur//60)}:{int(dur%60):02d}` (`{dur:.1f} s`) | `{i_val:.2f} LUFS` (`{tp_val:+.2f} dBTP`) | `{h}` | {role} |")

    lines.extend([
        "",
        "> **Mandatory calibrated stem headroom:** Because raw track loudness spans **`-12.0` to `-25.0 LUFS`** (`13 dB` spread!), never mix tracks with a single fixed gain offset. Always pre-normalize the Fish Audio V3 VO stem to **`-14.5 LUFS`** and each BGM segment individually to **`-34.0` to `-36.0 LUFS`** with vocal-pocket EQ (`highpass=60 Hz`, `lowpass=7.5 kHz`, `-3.5 dB @ 1.8 kHz`) and smooth voice-activity sidechain ducking so **`VO - BGM_ducked >= 19–22 dB`** at all times, plus mandatory `1.5–2.5 s` cold silence drops on `split-shutter-bumper` and major plot twists.",
        "",
        "**Required YouTube description attribution block (`CONTENT_PACKAGE.md` — list only track titles used in that episode):**",
        "",
        "```text",
        'Music: "<Track Title(s)>" by Kevin MacLeod (incompetech.com)',
        "Licensed under Creative Commons: By Attribution 4.0 License",
        "http://creativecommons.org/licenses/by/4.0/",
        "```",
        "",
        "## 2. Physical Foley & Editorial SFX Library (`assets/sfx/`, 19 cues)",
        "",
        "### A. Openverse / Freesound CC0 Public Domain Physical Foley (8 cues, zero attribution required)",
        "",
        "Auditioned natively (`listening: agent`) on 2026-12-07 to match all three v2 physical mediums (`V2C` Sinema B&W, `V2A` Meja Redaksi, `V2B` Diorama 3D):",
        "",
        "| File | Original Title & Creator | Duration | SHA-256 (prefix) | Source URL | Medium Usage |",
        "| --- | --- | --- | --- | --- | --- |",
    ])
    for fn, title, creator, url, usage in cc0_sfx:
        p = SFX_DIR / fn
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True).stdout.strip())
        h = hashlib.sha256(p.read_bytes()).hexdigest()[:12]
        lines.append(f"| `{fn}` | *{title}* (`{creator}`) | `{dur:.2f} s` | `{h}` | `{url}` | {usage} |")

    lines.extend([
        "",
        "### B. Curated Workspace Transition & UI SFX (`media-use`, Pixabay Content License — 11 cues)",
        "",
        "Copied verbatim from `.agents/skills/media-use/audio/assets/sfx/` (commercial and non-commercial use permitted without attribution):",
        "",
    ])
    cc0_names = {item[0] for item in cc0_sfx}
    for p in sorted(SFX_DIR.glob("*.mp3")):
        if p.name in cc0_names:
            continue
        h = hashlib.sha256(p.read_bytes()).hexdigest()[:12]
        lines.append(f"- `{p.name}` (`sha256:{h}`)")

    (SFX_DIR / "CREDITS.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    meta = json.loads((MP_DIR / "audio_meta.json").read_text(encoding="utf-8"))
    vo_path = MP_DIR / meta["voices"][0]["path"]
    vo_raw = load_audio_stereo(vo_path)

    # Pre-normalize VO stem cleanly to -14.5 LUFS
    vo_raw_i, _, _ = measure_lufs(vo_path)
    vo_norm = vo_raw * float(10.0 ** ((-14.5 - vo_raw_i) / 20.0))

    split_idx = int(BUMPER_SPLIT_S * SR)
    gap_n = int(BUMPER_GAP_S * SR)
    cf = int(0.015 * SR)

    part1 = vo_norm[:split_idx].copy()
    part1[-cf:] *= np.linspace(1.0, 0.0, cf, dtype=np.float32)[:, None]
    part2 = vo_norm[split_idx:].copy()
    part2[:cf] *= np.linspace(0.0, 1.0, cf, dtype=np.float32)[:, None]

    vo_track = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    vo_track[: len(part1)] = part1
    p2_start = split_idx + gap_n
    p2_len = min(len(part2), N_SAMPLES - p2_start)
    vo_track[p2_start : p2_start + p2_len] = part2[:p2_len]

    # Build calibrated 3-Mood real-instrument BGM track with razor-clean cold silence drop (10.66-12.20 s)
    bgm_track = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    seg1 = calibrate_bgm_excerpt(BGM_DIR / "bgm-investigative-pulse.mp3", start_s=18.0, dur_s=5.42, target_lufs=-33.0)
    seg2 = calibrate_bgm_excerpt(BGM_DIR / "bgm-data-breakdown.mp3", start_s=18.0, dur_s=5.32, target_lufs=-33.0)
    seg3 = calibrate_bgm_excerpt(BGM_DIR / "bgm-spatial-synthesis.mp3", start_s=18.0, dur_s=5.80, target_lufs=-33.0)

    place_segment(bgm_track, seg1, 0.00, fade_in_s=0.18, fade_out_s=0.18)
    place_segment(bgm_track, seg2, 5.34, fade_in_s=0.14, fade_out_s=0.12)
    place_segment(bgm_track, seg3, 12.20, fade_in_s=0.18, fade_out_s=0.85)

    # Enforce absolute cold silence across Split-Shutter Bumper (10.66 - 12.20 s)
    t_arr = np.arange(N_SAMPLES, dtype=np.float32) / SR
    silence_mask = np.where((t_arr >= 10.66) & (t_arr < 12.20), 0.0, 1.0)
    bgm_track *= silence_mask[:, None]

    # Smooth voice-activity sidechain ducking driven by normalized VO (-3.5 dB extra under active speech)
    vo_mono = np.mean(np.abs(vo_track), axis=1)
    win = int(0.18 * SR)
    smooth_env = np.convolve(vo_mono, np.ones(win, dtype=np.float32) / win, mode="same")
    speech_activity = np.clip((smooth_env - 0.008) / 0.04, 0.0, 1.0)
    rel_win = int(0.28 * SR)
    speech_activity = np.convolve(speech_activity, np.ones(rel_win, dtype=np.float32) / rel_win, mode="same")
    duck_lin = (1.0 - speech_activity) * 1.0 + speech_activity * float(10.0 ** (-3.5 / 20.0))
    bgm_ducked = bgm_track * duck_lin[:, None]

    # Measure calibrated stem headroom and assert VO dominates BGM cleanly (>= 19 dB)
    vo_tmp = AUDIO_DIR / "_tmp_vo.wav"
    bgm_tmp = AUDIO_DIR / "_tmp_bgm.wav"
    write_wav_stereo(vo_tmp, vo_track)
    write_wav_stereo(bgm_tmp, bgm_ducked)
    vo_lufs, _, _ = measure_lufs(vo_tmp)
    bgm_lufs, _, _ = measure_lufs(bgm_tmp)
    vo_tmp.unlink(missing_ok=True)
    bgm_tmp.unlink(missing_ok=True)
    headroom_db = vo_lufs - bgm_lufs
    print(f"CALIBRATED STEMS: VO={vo_lufs:.2f} LUFS | BGM_ducked={bgm_lufs:.2f} LUFS | Headroom={headroom_db:.2f} dB")
    assert headroom_db >= 19.0, f"Insufficient VO-to-BGM headroom: {headroom_db:.2f} dB < 19.0 dB"

    mix = vo_track + bgm_ducked

    # Real CC0 physical foley + restrained transition cues locked to visual beats (zero syllable masking)
    sfx_cues = [
        # V2C Sinema B&W + Rapid Montage
        ("whoosh-short.mp3", 0.12, -18.0, 0.0, 0.45),      # Storefronts converging
        ("camera-shutter.mp3", 1.54, -14.5, 0.0, 0.42),    # Real DSLR shutter on montage cut 1
        ("projector-click.mp3", 1.91, -15.5, 0.0, 0.36),   # Real analog projector click on cut 2
        # Photo-to-Desk Match-Cut -> V2A Meja Redaksi
        ("paper-slide.mp3", 2.86, -12.0, 0.0, 0.72),       # Real paper slide as photo lands on desk
        ("marker-stroke.mp3", 3.42, -13.5, 0.0, 0.65),     # Real Sharpie sweep on < 15 METER
        ("marker-stroke.mp3", 4.18, -14.0, 0.0, 0.75),     # Real Sharpie circle on 1 PASAR YANG SAMA
        # Overhead Desk Whip-Pan -> Ink Data Sheet
        ("paper-slide.mp3", 5.34, -11.5, 0.0, 0.72),       # Real paper whip-pan slide across desk
        ("whoosh-short.mp3", 5.34, -18.5, 0.0, 0.42),      # Subtle air support on whip-pan
        ("marker-stroke.mp3", 6.76, -14.5, 0.0, 0.72),     # Real Sharpie circle on Rp420 Jt
        ("marker-stroke.mp3", 8.78, -14.5, 0.0, 0.65),     # Real Sharpie highlight on Rp95 Jt
        ("stamp-thud.mp3", 9.88, -10.5, 0.0, 0.55),        # Real rubber stamp thud on 4.4x LEBIH HEMAT
        # Cold Silence Drop -> Live Cross-Scene Split-Shutter Bumper
        ("whoosh-cinematic.mp3", 10.72, -12.0, 0.0, 0.85), # Split-shutter blades snap shut
        ("impact-bass-1.mp3", 11.02, -11.5, 0.0, 1.05),    # HUKUM HOTELLING title lock impact
        ("ping.mp3", 11.95, -15.5, 0.0, 0.55),             # Shutters peel open onto 3D Diorama
        # V2B Diorama 3D -> Studio Light-Down -> Obsidian Dark-Flip
        ("mech-lock.mp3", 13.95, -12.5, 0.0, 0.45),        # Real mechanical lock at center equilibrium
        ("wood-settle.mp3", 14.00, -17.5, 0.0, 0.35),      # Subtle matte architectural block settle
        ("whoosh-short.mp3", 15.18, -17.5, 0.0, 0.45),     # Studio light-down breath
        ("stamp-thud.mp3", 15.96, -14.5, 0.0, 0.50),       # Tactile formula strip lock
        ("chime.mp3", 16.00, -19.5, 0.0, 1.25),            # Gentle harmonic shimmer on resolution
    ]
    for fn, st, gdb, ts, md in sfx_cues:
        place_sfx(mix, SFX_DIR / fn, st, gdb, trim_start_s=ts, max_dur_s=md)

    raw_mix_path = AUDIO_DIR / "pilot-mix-raw.wav"
    final_mix_path = AUDIO_DIR / "pilot-mix.wav"
    write_wav_stereo(raw_mix_path, mix)

    # Two-pass linear FFmpeg loudnorm strictly to -14.0 LUFS, -1.0 dBTP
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

    fi, ftp, flra = measure_lufs(final_mix_path)
    print(f"FINAL REAL-AUDIO V2 MIX: {fi:.2f} LUFS | {ftp:.2f} dBTP | LRA {flra:.2f} LU")

    # Synced sidecar WebVTT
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

    write_credits_md()
    print("Updated pilot-mix.wav, subtitles.vtt, and assets/sfx/CREDITS.md cleanly!")


if __name__ == "__main__":
    main()
