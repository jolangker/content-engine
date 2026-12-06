# Audio, BGM & SFX Credits (`lines-of-power`)

Complete reusable long-form audio library for `10–22.5 minute` *Lines of Power* episodes (`25m 11s` total orchestral underscore across 7 tracks + 20 historical/cartographic SFX cues).

## 1. Reusable 6-Act Long-Form Orchestral BGM Pool (`assets/bgm/`)

### A. Free Royalty-Free Orchestral Suite (Incompetech — CC BY 4.0)

Sourced directly from Kevin MacLeod's official catalog (`https://incompetech.com/music/royalty-free/`, Creative Commons Attribution 4.0 International — commercial YouTube monetization permitted with standard description credit below):

| File | Original Title | Duration | Measured Raw Loudness | SHA-256 (prefix) | 6-Act Story Role |
| --- | --- | --- | --- | --- | --- |
| `bgm-baseline-tension.mp3` | *Crusade* | `3:19` (`198.7 s`) | `-14.70 LUFS` (`-1.08 dBTP`) | `863758365f6a` | **Act I / II:** Geographic bottleneck, brooding geopolitical baseline, dark brass & percussion |
| `bgm-campaign-march.mp3` | *All This* | `3:49` (`228.9 s`) | `-17.00 LUFS` (`-0.87 dBTP`) | `15aa40f76bf1` | **Act III:** Opening expansion wave, relentless 7/4 strategic strings & horn momentum |
| `bgm-siege-climax.mp3` | *The Descent* | `3:12` (`191.8 s`) | `-15.64 LUFS` (`-1.26 dBTP`) | `f097d51700b9` | **Act IV:** Decisive battle & tactical zoom climax (driving underscore engineered to sit cleanly beneath narration) |
| `bgm-clash-attrition.mp3` | *Clash Defiant* | `6:16` (`375.6 s`) | `-11.10 LUFS` (`+0.74 dBTP`) | `e2c0dfd33481` | **Act IV / V:** Prolonged siege attrition, asymmetric showdown, war horn & dark strings *(hottest track — requires per-segment LUFS pre-normalization!)* |
| `bgm-decline-elegy.mp3` | *Lost Time* | `3:47` (`227.4 s`) | `-17.40 LUFS` (`-5.03 dBTP`) | `c6c061988543` | **Act V:** Structural overextension, crisis shock, and imperial collapse (violas, cellos, basses) |
| `bgm-causal-synthesis.mp3` | *Virtutes Instrumenti* | `4:22` (`262.1 s`) | `-18.69 LUFS` (`-2.54 dBTP`) | `46e4569b5f51` | **Act VI:** Numbered `1–2–3` causal synthesis and contemplative circular geographic bookend |

> **Mixing warning (calibrated stem headroom required):** Fish Audio `Documentary (UK)` raw voiceover outputs around **`-27.5 LUFS`** (`-10.3 dBTP`), whereas these orchestral tracks span **`-11.1` to `-18.7 LUFS`** (`bgm-imperial-siege.mp3`: `-14.33 LUFS`). Always pre-normalize the VO stem to **`-14.5 LUFS`** and each BGM track segment individually to **`-36.0` to `-38.0 LUFS`** (with vocal-pocket EQ `-3.5 dB @ 1.8 kHz`, `lowpass=6.5 kHz`, and sidechain ducking driven by the normalized VO) so BGM stays **`≥ 20 dB` below speech** at all times. See [frame.md](../../frame.md#motion-audio-and-youtube-thumbnail-system).

**Required YouTube description attribution block (`CONTENT_PACKAGE.md` — include only the track titles used in that episode):**

```text
Music: "<Track Title(s)>" by Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
http://creativecommons.org/licenses/by/4.0/
```

### B. Original Hook / Motion-Preview Score (`assets/bgm/`)

- **`bgm-imperial-siege.mp3`** (`26.0 s`, `elevenlabs` Music API `POST /v1/music`, `force_instrumental: true`): Dark D-minor historical war-room orchestral stinger featuring urgent spiccato strings ostinato, war timpani pulse, and low brass swells. Ideal for short cold opens and board previews.

## 2. Historical War-Room SFX Library (`assets/sfx/`, 20 cues)

### A. Openverse / Freesound CC0 Public Domain Historical SFX (6 cues, no attribution required)

Auditioned natively (`listening: agent`) on 2026-12-06:

| File | Original Title & Creator | Duration | SHA-256 (prefix) | Source URL | Usage |
| --- | --- | --- | --- | --- | --- |
| `war-horn.mp3` | *War Horn Dark Cinematic Sound Effect* (`anderson91santos`) | `12.45 s` | `a0927177a380` | `https://cdn.freesound.org/previews/714/714562_15506910-hq.mp3` | Empire surge, act pivot, war declaration |
| `map-unfold.mp3` | *Unfold a map* (`Breviceps`) | `1.42 s` | `18c427aa9581` | `https://cdn.freesound.org/previews/447/447931_9159316-hq.mp3` | Theater transition, parchment medallion reveal |
| `cavalry-gallop.mp3` | *horse gallop 2* (`SAMAMM101`) | `7.08 s` | `3f995090d2b4` | `https://cdn.freesound.org/previews/328/328819_4705945-hq.mp3` | Steppe raid, cavalry flank advance |
| `army-march.mp3` | *Marcha_se_acerca* (`josecruz98`) | `4.00 s` | `876955884d4b` | `https://cdn.freesound.org/previews/393/393019_7070690-hq.mp3` | Infantry campaign march, overland column |
| `ship-creak.mp3` | *Creaking Wood* (`Breviceps`) | `2.19 s` | `d8485c25c9a4` | `https://cdn.freesound.org/previews/456/456814_9159316-hq.mp3` | Maritime convoy, wooden galley portage, sea blockade |
| `arrow-volley.mp3` | *FX_bow&arrow2* (`Lydmakeren`) | `2.37 s` | `23c4ff800579` | `https://cdn.freesound.org/previews/511/511489_11157357-hq.mp3` | Ranged skirmish, ancient/medieval battle volley |

### B. Bespoke Siege SFX (`assets/sfx/`, 3 cues)

Generated via the ElevenLabs Sound Generation API (`POST /v1/sound-generation`) under the active ElevenLabs subscription:

- **`war-drum-hit.mp3`** (`2.5 s`): Deep resonant cinematic orchestral war drum and timpani strike with dark hall decay.
- **`sword-clash.mp3`** (`2.0 s`): Sharp metallic clash of two heavy medieval steel scimitars ringing out.
- **`cannon-siege.mp3`** (`2.5 s`): Heavy 15th-century black-powder siege cannon boom with stone fortress impact rumble.

### C. Bundled CC0 / Pixabay Workspace SFX (`assets/sfx/`, 11 cues)

Copied from the workspace's curated `media-use` library under the [Pixabay Content License](https://pixabay.com/service/license-summary/) (commercial use permitted without attribution):

- `chime.mp3`
- `click.mp3` / `click-soft.mp3`
- `impact-bass-1.mp3` / `impact-bass-2.mp3`
- `riser.mp3`
- `scale-chain.mp3`
- `whoosh.mp3` / `whoosh-short.mp3` / `whoosh-cinematic.mp3`
- `wood-stake.mp3`
