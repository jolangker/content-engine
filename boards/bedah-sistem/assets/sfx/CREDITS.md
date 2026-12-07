# Audio, BGM & Foley Provenance (`bedah-sistem` v2)

Complete reusable royalty-free long-form audio library for `10–18 minute` *Bedah Sistem* episodes (`30m 27s` total real instrumental underscore across 7 tracks + 19 curated physical foley & UI SFX cues).

## 1. Reusable 7-Track Long-Form BGM Pool (`assets/bgm/`, Incompetech — CC BY 4.0)

Sourced directly from Kevin MacLeod's official royalty-free catalog (`https://incompetech.com/music/royalty-free/`, Creative Commons Attribution 4.0 International — commercial YouTube monetization permitted with the standard description credit below). All 7 tracks were natively auditioned (`listening: agent`) on 2026-12-07:

| File | Original Title | Duration | Measured Raw Loudness | SHA-256 (prefix) | Bedah Sistem v2 Story Role |
| --- | --- | --- | --- | --- | --- |
| `bgm-investigative-pulse.mp3` | *Half Mystery* | `7:09` (`429.4 s`) | `-25.02 LUFS` (`-11.39 dBTP`) | `38eb3ed04e3e` | Mood 1 — Act 1 Paradox Hook & Sinema B&W (sleek minimal investigative marimba/synth pulse) |
| `bgm-editorial-desk.mp3` | *Backed Vibes Clean* | `3:48` (`228.4 s`) | `-13.94 LUFS` (`-0.21 dBTP`) | `e8dbe9ebab11` | Mood 2A — Act 2 Baseline & Meja Redaksi (upright bass, brushed percussion & Rhodes editorial walk-through) |
| `bgm-data-breakdown.mp3` | *Thinking Music* | `3:15` (`195.9 s`) | `-20.50 LUFS` (`-0.09 dBTP`) | `891d3ea47e44` | Mood 2B — Meja Redaksi & Ink Data Breakdowns (crisp analytical pizzicato/marimba drive) |
| `bgm-tension-escalation.mp3` | *The Complex* | `4:27` (`267.8 s`) | `-12.75 LUFS` (`+0.48 dBTP`) | `c270fb44a698` | Mood Twist — Act 3–4 Systemic Trap & Escalation (driving percussive investigative tension) |
| `bgm-dark-flip-tension.mp3` | *Night Vigil* | `4:48` (`288.3 s`) | `-14.69 LUFS` (`+0.05 dBTP`) | `315009fda515` | Mood Dark-Flip — Obsidian Spotlight & Structural Crisis (brooding low strings/synth atmosphere) |
| `bgm-spatial-synthesis.mp3` | *Chill Wave* | `4:00` (`240.1 s`) | `-12.01 LUFS` (`+0.30 dBTP`) | `7f07fbf89860` | Mood 3A — Diorama 3D Reveals & Modern Urban Synthesis (lush lo-fi spatial electronic groove) |
| `bgm-reflective-outro.mp3` | *Deliberate Thought* | `2:57` (`177.5 s`) | `-17.75 LUFS` (`-2.14 dBTP`) | `243d5543c930` | Mood 3B — Act 5 Circular Bookend & Reflective Outro (contemplative warm synth-pad resolution) |

> **Mandatory calibrated stem headroom:** Because raw track loudness spans **`-12.0` to `-25.0 LUFS`** (`13 dB` spread!), never mix tracks with a single fixed gain offset. Always pre-normalize the Fish Audio V3 VO stem to **`-14.5 LUFS`** and each BGM segment individually to **`-34.0` to `-36.0 LUFS`** with vocal-pocket EQ (`highpass=60 Hz`, `lowpass=7.5 kHz`, `-3.5 dB @ 1.8 kHz`) and smooth voice-activity sidechain ducking so **`VO - BGM_ducked >= 19–22 dB`** at all times, plus mandatory `1.5–2.5 s` cold silence drops on `split-shutter-bumper` and major plot twists.

**Required YouTube description attribution block (`CONTENT_PACKAGE.md` — list only track titles used in that episode):**

```text
Music: "<Track Title(s)>" by Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
http://creativecommons.org/licenses/by/4.0/
```

## 2. Physical Foley & Editorial SFX Library (`assets/sfx/`, 19 cues)

### A. Openverse / Freesound CC0 Public Domain Physical Foley (8 cues, zero attribution required)

Auditioned natively (`listening: agent`) on 2026-12-07 to match all three v2 physical mediums (`V2C` Sinema B&W, `V2A` Meja Redaksi, `V2B` Diorama 3D):

| File | Original Title & Creator | Duration | SHA-256 (prefix) | Source URL | Medium Usage |
| --- | --- | --- | --- | --- | --- |
| `camera-shutter.mp3` | *Camera Shutter Click* (`Kodack`) | `1.56 s` | `5c8533ff2afd` | `https://cdn.freesound.org/previews/271/271010_2276808-hq.mp3` | Sinema B&W (`V2C`) archival photo cuts & freeze frames |
| `projector-click.mp3` | *Projector Button Push.wav* (`GreekIrish`) | `1.85 s` | `9c676404a173` | `https://cdn.freesound.org/previews/254/254713_4718812-hq.mp3` | Sinema B&W rapid 2–3 cut archival montage |
| `paper-slide.mp3` | *Sliding Envelope.wav* (`MTJohnson`) | `1.15 s` | `08ccc42b35d0` | `https://cdn.freesound.org/previews/444/444431_8522109-hq.mp3` | Photo-to-desk pull-back landing & Meja Redaksi (`V2A`) whip-pans |
| `paper-tear.mp3` | *tearing paper4.wav* (`keweldog`) | `1.53 s` | `75a666618b45` | `https://cdn.freesound.org/previews/181/181773_3153523-hq.mp3` | Torn editorial dossier & newspaper clipping entrances |
| `marker-stroke.mp3` | *Sharpie marker drawing circle 01.wav* (`elliott.klein`) | `0.81 s` | `a200882f7f22` | `https://cdn.freesound.org/previews/321/321137_2816253-hq.mp3` | Wet `#A3E635` highlighter sweeps & hand-drawn `#EF4444` marker circles |
| `stamp-thud.mp3` | *Stamp* (`kermite607`) | `0.58 s` | `daaad886f71a` | `https://cdn.freesound.org/previews/362/362624_3165091-hq.mp3` | Physical tilted editorial stamps (`4.4x LEBIH HEMAT`, formula lock) |
| `mech-lock.mp3` | *Switch Flip #2* (`IanStarGem`) | `0.48 s` | `26be22b36578` | `https://cdn.freesound.org/previews/278/278204_4965320-hq.mp3` | Diorama 3D (`V2B`) equilibrium lock & structural snap |
| `wood-settle.mp3` | *Wood_Knocks_3.aif* (`RutgerMuller`) | `1.25 s` | `f69febc53959` | `https://cdn.freesound.org/previews/104/104000_179538-hq.mp3` | Diorama 3D architectural monoliths & block placement |

### B. Curated Workspace Transition & UI SFX (`media-use`, Pixabay Content License — 11 cues)

Copied verbatim from `.agents/skills/media-use/audio/assets/sfx/` (commercial and non-commercial use permitted without attribution):

- `chime.mp3` (`sha256:74823b1b2770`)
- `click-soft.mp3` (`sha256:075e17bdac5c`)
- `click.mp3` (`sha256:075e17bdac5c`)
- `impact-bass-1.mp3` (`sha256:634d5eda5eb7`)
- `key-press.mp3` (`sha256:bcc892df0898`)
- `ping.mp3` (`sha256:c54d088fa270`)
- `pop.mp3` (`sha256:19ab7193f626`)
- `riser.mp3` (`sha256:d2f29d49f27d`)
- `whoosh-cinematic.mp3` (`sha256:0a0f3505856f`)
- `whoosh-short.mp3` (`sha256:c2efd9d902a5`)
- `whoosh.mp3` (`sha256:c2efd9d902a5`)
