# Reference Evidence & Adaptation Summary (`bedah-sistem`)

## 1. Source provenance & coverage

- **Reference channel:** Big A Story (`https://www.youtube.com/@WeAreBigAStory`, `UC3t4ew-Cy2zygcwKu3IW4zg`).
- **Source archive (gitignored full dataset & contact sheets):** `references/wearebigastory/_analysis/ANALYSIS.md` (5 full `1920 × 1080 @ 30 fps` MP4s totaling `68 min`, Indonesian `.id.vtt` captions, 6×6 overview sheets, 0–60 s every-2 s hook sheets, full-duration `episode_qa.py --fingerprint` and `clone_measure.py`, Colab GPU `rea-video` runs, `font_match.py` visual verification, and direct native agent audio listening across hook/mid/outro clips of all 5 videos).
- **Analyzed reference clips:**
  1. **V1 (`jqzsAYPapog`, `15:58`, ~2.46M views):** *Bagaimana Como Bisa Membuat Klub di Seluruh Dunia Membutuhkan Como?*
  2. **V2 (`Djk7Bc5B_54`, `12:15`, ~1.34M views):** *Kenapa Como yang 'Salah Beli' Justru Jadi Klub Sukses?*
  3. **V3 (`QUDf31X9z94`, `13:15`, ~698K views):** *Kenapa Liga Indonesia Sepi?*
  4. **V4 (`TtcfnCiqFpU`, `11:16`, ~624K views):** *Kenapa Pemain Nggak Jelas Sekarang Harganya €100 Juta?*
  5. **V5 (`lnOkcmCHNCs`, `15:10`, ~584K views):** *Sang Perusak Harga Pemain Bola*

## 2. Quantitative benchmark summary (all 5 clips, 100% duration)

| Metric | Measured range (`V1–V5`) | Median | Adopted in `boards/bedah-sistem/CONTRACT.json` |
| --- | --- | --- | --- |
| Resolution & FPS | `1920 × 1080 @ 30.0 fps` (5/5) | `1080p30` | `1920 × 1080 @ 30 fps` (`1.0×`) |
| Duration | `675.9 – 958.2 s` (`11:16 – 15:58`) | `794.9 s` | `600 – 1,080 s` (`10 – 18 min`) |
| Spoken Indonesian words | `1,752 – 2,367` | `1,808` | `1,500 – 2,700` words |
| Speaking pace | `2.27 – 2.63 wps` (`136 – 158 wpm`) | `2.47 wps` | `2.20 – 2.65 wps` conversational-analytical |
| First sentence end | `3.9 – 9.5 s` | `7.5 s` | `≤ 6.0 s` (tightened for stronger retention) |
| First paradox / turn | `8.8 – 36.9 s` | `25.8 s` | `≤ 38.0 s` (`tapi / padahal / kenapa / masalahnya / anehnya / justru`) |
| First visual motion | `0.2 – 0.8 s` | `0.2 s` | `≤ 0.8 s` (target `0.2 – 0.6 s`) |
| Visual segment cadence | `119 – 166` segments (`5.68 – 5.87 s/seg`) | `5.84 s/seg` | `90 – 185` scenes (`max_words_per_scene: 32`) |
| Held share / longest static | `0.153 – 0.244` / `7.8 – 11.0 s` | `0.205` / `9.8 s` | `max_static_seconds: 4.5` (internal micro-motion keeps long holds alive) |
| Burned-in captions | `None` (5/5) | `null` | `captions.region: null` (sidecar `.srt`/`.vtt` only) |
| Audio prominence & rhythm | Voice-led (`0.7 – 5.6%` onset sync, `beat-synced: False`), mix p90−p15 `6.7 – 15.2 dB`, loudness `-15.5` to `-8.2 LUFS` | Voice-led | `narration: use`, `bgm: use` (light ducked, resets at bumper), `sfx: use` (tactile UI), `-15.0` to `-13.0 LUFS`, `≤ -0.5 dBTP` |

*Coverage note:* Separated stem ducking (`stems_ducking`) stays marked `unmeasured` in the archive after `bandit-v2-multi.onnx` stalled on Colab CPU; vocal prominence, BGM mood/reset cadence, and UI SFX density were verified directly by native agent audio listening (`view_file` on hook, mid, and outro MP3 slices across all 5 videos) plus mix-level dynamic gap (`6.7–15.2 dB`).

## 3. Three-tier adaptation matrix (anti-plagiarism separation)

| Tier | Big A Story observation | Bedah Sistem decision (`user-approved`) |
| --- | --- | --- |
| **Essence (retained)** | 5-act paradox hook → bumper → baseline rewind → 3–5 *Therefore/But* pillars → circular 1-formula synthesis + open discussion outro; `16:9` clean master with zero burned-in captions; voice-led `~5.8 s` beat cadence; calm ~145 WPM Indonesian baritone + light-ducked modern editorial BGM + restrained tactile UI SFX. | **Retained faithfully** as the structural, pacing, and audio backbone in [EDITORIAL.md](../EDITORIAL.md) and [CONTRACT.json](../CONTRACT.json). |
| **Character-shifting (user-selected evolution)** | Football-only subject scope; `#D9D8DF` cool paper-lavender dot-grid + `#0047CB` cobalt blue + `#2D2A46` indigo-slate + `#EA2F3F` single-logo red bumper; occasional tiny header labels & top-right logo chrome. | **Shifted intentionally:** Multi-pillar systemic scope (Bisnis, Kota/Infrastruktur, Olahraga/Pop-Culture); **B3 High-Contrast Editorial Identity** (`70%` Kertas Halus `#F7F7F8` + `20%` Pitch-Black Dark-Flip `#09090B` + `10%` Electric Lime `#A3E635` opposed by Merah Koral `#EF4444`); **100% original dual Split-Shutter Bumper**; **strictly zero tiny header/chrome text inside frames**. |
| **Safe to adapt (open-licensed & original)** | `Montserrat 800` + `JetBrains Mono 700`; football clubs & player case studies; channel branding. | **Original OFL pairing:** `Sora` (`800/600/500`, SIL OFL) for display/body + `Space Grotesk` (`700/500`, SIL OFL) for tabular numbers, stats, and indices; original multi-pillar illustrative subjects; fresh visual comparison verified in [compare-look.png](compare-look.png). |
