# Reference Analysis — `@Kingsmap` to `lines-of-power`

## 1. Provenance and Coverage

The board derives its cartographic, structural, and editorial grammar from the three flagship horizontal (`16:9`) documentaries published on `@Kingsmap` (`https://www.youtube.com/@Kingsmap`), which constituted the channel's entire catalog at analysis time (`2026-12-04`; no `Shorts` tab present). Raw reference captures, stamped `sb0` storyboard sheets, and millisecond VTT transcripts are archived locally in gitignored [`references/kingsmap/_analysis/ANALYSIS.md`](../../../references/kingsmap/_analysis/ANALYSIS.md).

| Source Video | Duration | Native Format | Audio & Dubbing | Inspected Evidence |
| --- | ---: | --- | --- | --- |
| [`BIug5GNzvI4`](https://youtu.be/BIug5GNzvI4) — *Russian Empire on the Map: How Did Russia Become So Big?* | 1,406 s (23:26) | `3840×2160` @ `60 fps` (`16:9`) | `ru` original + 21 dubbed tracks (incl. `en`, `id`) | `maxresdefault.jpg`, `maxres1–3.jpg` (`1280×720`), `sb0_00–05.jpg` (`142` frames @ `9.90 s`), full word-timed `.ru.vtt` (`2,621` words), creator source bibliography |
| [`PM0MOqX-tmc`](https://youtu.be/PM0MOqX-tmc) — *How Did Alexander the Great Conquer Half the World?* | 1,244 s (20:44) | `3840×2160` @ `30 fps` (`16:9`) | `ru` original + 21 dubbed tracks (incl. `en`, `id`) | `maxresdefault.jpg`, `maxres1–3.jpg` (`1280×720`), `sb0_00–05.jpg` (`126` frames @ `9.87 s`), full word-timed `.ru.vtt` (`2,407` words), creator source bibliography |
| [`lXa4lwUob-E`](https://youtu.be/lXa4lwUob-E) — *How Did Europe Colonize the Americas? A Map-Based History* | 1,181 s (19:41) | `3840×2160` @ `60 fps` (`16:9`) | `ru` original + 21 dubbed tracks (incl. `en`, `id`) | `maxresdefault.jpg`, `maxres1–3.jpg` (`1280×720`), `sb0_00–04.jpg` (`120` frames @ `9.84 s`), full word-timed `.ru.vtt` (`2,271` words), creator source bibliography |

### Coverage Limits

- **Directly measured (`HTTP 200`):** Stream metadata, creator citations (`Cliopatria`, `Natural Earth`, `AWS Terrain Tiles`, `Sentinel-2 cloudless`, `Wikimedia Commons`), full-duration millisecond `<c>` word timestamps (`ru`), `12` native `1280×720` video/thumbnail stills, and `388` sequential `sb0` storyboard tiles spanning all `63.9` minutes of runtime.
- **Unmeasured (`HTTP 403` outbound CDN boundary):** Direct `.mp4` / audio segment downloads (`*.googlevideo.com`) and the remote Colab SSH proxy (`ce-gpu`) returned `HTTP 403 Forbidden` inside this VM. Consequently, sub-second pixel motion (`first_motion_seconds`, `longest_static_seconds`, `held_share`, exact `rea-video` shot counts) and waveform/stem DSP (`integrated_lufs`, `tempo_bpm`, `stems_ducking`, direct ear review of reference stems) remain recorded as `unmeasured` rather than guessed.

---

## 2. Measured Reference Fingerprint vs Board Contract

| Measure | `BIug5GNzvI4` | `PM0MOqX-tmc` | `lXa4lwUob-E` | `lines-of-power` Contract (`Opsi B`) | Basis |
| --- | ---: | ---: | ---: | --- | --- |
| Aspect & delivery format | `3840×2160` @ 60 | `3840×2160` @ 30 | `3840×2160` @ 60 | `1920×1080` @ `30 fps` | Matches `16:9` aspect & `PM0MOqX-tmc` native `30 fps` |
| Duration | 1,406 s | 1,244 s | 1,181 s | `600–1,350 s` (`10–22.5 min`) | Full long-form horizontal documentary window |
| Burned-in captions | None | None | None | `captions.region: null` | Preserves clean English-labeled global visual master |
| Macro visual shifts (`9.9 s` grid) | 133 / 141 (`94.3%`) | 112 / 125 (`89.6%`) | 92 / 119 (`77.3%`) | `60–130 scenes` (`max_static <= 4.5 s`) | High continuous cartographic event density |
| First spoken sentence end | `4.12 s` | `3.92 s` | `3.52 s` | `<= 4.5 s` | Direct `.ru.vtt` word-timestamp measurement |
| Dual-thesis hook turn | `16–22 s` | `20–26 s` | `15–41 s` | `<= 42.0 s` (`but/yet/however/how/why`) | Direct transcript + `sb0_00` alignment |
| Speaking pace | `1.86 wps` (`ru`) | `1.93 wps` (`ru`) | `1.92 wps` (`ru`) | `1,400–3,300` EN words (`2.30–2.55 wps`) | Morphological equivalence from inflected Russian to English |
| Inter-act breath pauses (`>= 1.5 s`) | 95 (`1.60 s` med) | 33 (`1.60 s` med) | 42 (`1.70 s` med) | `1.4–1.8 s` chapter breaths | Direct `.ru.vtt` gap measurement |
| Music cues (`[музыка]` tags) | 61 cues | 74 cues | 47 cues | `bgm: "use"` (low ducked historical bed) | Acoustic VTT music tags (`measured only`) + board decision |
| Sub-second motion & LUFS | `unmeasured` | `unmeasured` | `unmeasured` | `first_motion <= 0.6 s`, `-15.5..-13.0 LUFS` | Project documentary quality-gate standard |

---

## 3. Timestamped Evidence and Reusable Rules

| Clip & Timestamp | Observed Evidence | Translated Reusable Rule |
| --- | --- | --- |
| `BIug5GNzvI4` `00:00–00:35` & `23:06–23:20` | Opens on peak `1914` crimson empire (`1/6` land pie badge), contrasts `<200` years of empire with an `8-day` March `1917` collapse, and closes on Bosphorus straits (*"began fighting for the sea, ended without the main sea route"*). | Open on peak/crisis scale paradox, pose a dual rise-and-fall question, and close with a circular geographic bookend. |
| `BIug5GNzvI4` `02:48–03:08` (`maxres1.jpg`, `1700`) | Dark charcoal ocean (`#0D1217`), neutral grey hillshade (`#575958`), translucent crimson/blue/amber/violet washes with `2px` white borders, bottom-center `1700` gold pill, and `3` cream medallions struck with red `X`s. | Keep non-belligerent terrain neutral grey; show structural blockades via parchment medallions and directional splines rather than bullet text. |
| `BIug5GNzvI4` `1774` (`maxres2.jpg`) & `PM0MOqX-tmc` `330 BC` (`maxres3.jpg`) | `45°` diamond heraldic shields (`Crimean Khanate`, `Ottoman`, `Alexander` bust diamond + white `ALEXANDER` ribbon) plus curved gold arrow to concentric `INDIA` target rings and italic serif `O C E A N`. | Pair `Montserrat 800 Italic` territory/leader labels with `45°` diamond tokens, tapered splines, and `Newsreader Italic` water labels. |
| `PM0MOqX-tmc` `331 BC` (`maxres2.jpg`) & `lXa4lwUob-E` `1519` / `1532` (`maxres1–2.jpg`) | Symmetrical vertical commander cards over dimmed terrain, crossed weapons between cards, hand-inked busts, and uncertainty-qualified counts (`≈ 47 000` vs `50 – 100 000 +`; `168` vs `40 000+`). | Stage decisive battles with Twin Commander Duel Cards that display scholarly ranges right on the card. |
| `lXa4lwUob-E` `00:59–01:19` & `09:01–09:21` | Zooms into dark olive-earth satellite relief (Lake Texcoco, Cajamarca ambush) while a bottom-left locator mini-map marks the regional position. | Switch to `tactical-zoom` with a `data-board-chrome` bottom-left locator mini-map whenever city/battlefield geometry drives the outcome. |
| `BIug5GNzvI4` `22:07–22:56` & `lXa4lwUob-E` `18:53–19:31` | Sequential gold-rimmed numbered medallions (`1`, `2`, `3`) appear over the map to summarize causal factors before the closing line. | End Act VI with numbered `1–2–3` causal synthesis medallions anchored on the map. |

---

## 4. Substitutes and User-Authorized Adaptations

1. **Target audience & language (`user-authorized`):** Adapted to an **international English-speaking audience (`lang: "en"`)** while preserving `@Kingsmap`'s full horizontal `16:9` long-form (`10–22.5 min`) format and clean caption-free visual master.
2. **Typography (`selected substitute`):** Exact creator font files are undisclosed; `font_match.py` on `1280×720` crops measured a `31.7%` stem-to-cap ratio (`13 px / 41 px`) matching geometric `ExtraBold` sans + italic caps. Bundled SIL OFL **Montserrat Variable** + **Montserrat Italic Variable** paired with **Newsreader Italic** for classical hydrographic labels.
3. **Cartographic & cutaway medium (`selected substitute`):** Implemented deterministically in HyperFrames HTML/Canvas using `Natural Earth` CC0 vector coastlines (`geo-theaters.js`), procedural directional hillshading (`cartography-kit.js`), and `2.5D` parallax public-domain/chiaroscuro cutaways in place of external generative AI video clips.
4. **Side-by-side look verification:** [compare-look.png](compare-look.png) compares our rendered `1920×1080` `1453` Commander Duel Card frame (`t = 17.5 s`) directly against `@Kingsmap`'s `1280×720` `331 BC` Gaugamela reference capture (`PM0MOqX-tmc/maxres2.jpg`), measuring `65.4%` (`0.6539`) quantized neighborhood palette overlap despite distinct imperial faction colors and dramatic crimson/violet flank lighting (Ottoman crimson `#49141b` vs Achaemenid amber `#663b04`; see [DIRECTION.md](../DIRECTION.md)).
