# Episode: The Mongol Empire on the Map (1206–1368)

## Identity & Brief

- **Slug:** `mongol-empire-on-the-map`
- **Board:** `lines-of-power` (`boards/lines-of-power`, Revision 2 — `editorial v1 / visual v2`, approved 2026-12-06)
- **Direction links:** [DIRECTION.md](../../boards/lines-of-power/DIRECTION.md), [EDITORIAL.md](../../boards/lines-of-power/EDITORIAL.md), [frame.md](../../boards/lines-of-power/frame.md)
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v2`, SHA-256 `0a9e85da68977e436162a5492188e65bb3e89c7702d075c12c70b6f20d271712`)
- **Destination accounts snapshot:** `boards/lines-of-power/ACCOUNTS.json` (SHA-256 `93ebe582d2a61bbe548323dab113bbe3b20e972d9d23352683373d3a0319d2a7`, `accounts: []` — international YouTube channel handle pending manual registration; closing handle cue omitted)
- **Topic & Angle:** *The Mongol Empire on the Map (1206–1368): How Steppe Horse Archers Conquered Two Worlds — and Shattered Into Four* (Pillar 1: *Rise & Collapse of Empires*). Explains how fractured pastoral clans on a harsh, sparsely populated steppe built the largest contiguous land empire in history across walled cities, deserts, and rivers—and why steppe ecological limits, overstretched logistics, and *kurultai* succession wars fractured the unified realm into four rival khanates within two generations.
- **Topic Selection Provenance:** `topic_selection: user` (user approved Recommended Pick #1 from the 10-topic shortlist on 2026-12-06).
- **Overlap Check (`topic_inventory.py --check "mongol"`):** `0` matches across Turso tracker DB (81 entries), local folders, `origin/main`, and open PRs. Existing `lines-of-power` production `ottoman-empire-on-the-map` (1299–1922) covers a distinct polity, theater, and causal arc.
- **Insights Check (`insights.py brief --board lines-of-power`):** No synced analytics yet for `lines-of-power`; editorial direction follows `EDITORIAL.md` and `CONTRACT.json`.
- **Format & Targets:**
  - `1920 × 1080 @ 30 fps` (`16:9`, `1.0×` delivery), English (`lang: "en"`), clean global visual master (`captions.region: null`, sidecar `.srt` & `.vtt` subtitles).
  - Target runtime: `~780–900 s` (`13–15 minutes`, inside `600–1,350 s` contract window).
  - Target scene count: `~72–84` scenes (inside `60–130` contract window; `max_same_shot_run: 4`).
  - Target spoken words: `~1,850–2,150` English words across 6 continuous acts (`ch01`–`ch06`, ~`250–450` words per chapter, `≤ 38` words per scene, `~2.35–2.45 wps` planned baseline; re-budget after measured synthesis).
  - Audio: Fish Audio (`provider: "fish_audio"`, `tts_model: "s3-pro-free"`, voice `Documentary (UK)` `c3958f083c2d407982263c77cfa831e3`), Wav2Vec2 CTC forced word alignment (`align_narration.py`), 6-act Incompetech orchestral BGM pool + 20-cue historical SFX kit from `boards/lines-of-power/assets/`.

## Execution & Review Policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: User selected Recommended Pick #1 ("The Mongol Empire on the Map (1206-1368)") on 2026-12-06 ("setuju")
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
requested_endpoint: drive_upload (with Git commit and PR handoff to main upon passing all gates)
until: none
affiliate_mode: off
```

## Research Questions to Resolve (`SOURCES.md`)

1. **Baseline & Unification (1206):** Mongolian steppe population estimates (~700,000–1,000,000), ecological reality of pastoral nomadism (remount horse strings of 3–5 horses per warrior, spring/summer grass fuel), Temüjin's unification at the 1206 Onon River *kurultai*, decimal military units (*arban*, *jagun*, *mingghan*, *tumen*), *yassa* / *keshig* guard, and the *yam* (Örtöö) postal relay system.
2. **First Expansion Wave & Siege Adaptation (1209–1234):** Campaigns against Western Xia (1209–1227), Jin Dynasty (Zhongdu 1215, Kaifeng 1233–1234), and the Khwarazmian Empire (Otrar massacre 1218, Bukhara & Samarkand 1220, crossing the Kyzylkum Desert). How steppe nomads overcame walled megacities by recruiting Chinese, Khitan, and Persian siege engineers, gunpowder bombs, and counterweight trebuchets.
3. **Western Campaign & Tactical Masterpiece (1236–1242):** Batu and Subutai's winter campaign across frozen Russian rivers (1237–1240), Kiev (1240), simultaneous invasions of Poland (Legnica, 9 April 1241) and Hungary (Battle of Mohi / Sajó River, 11 April 1241 — ideal `tactical-zoom` diorama + `duel-overlay` with scholarly force ranges for Batu/Subutai vs. King Béla IV), and the 1242 withdrawal (Ögedei's death + Hungarian pasture/weather hypotheses).
4. **Peak Reach & Climax Sieges (1251–1279):** Möngke's dual offensives — Hulagu's Siege of Baghdad (Jan–Feb 1258, destruction of Abbasid Caliphate, scholarly troop/casualty ranges) & Mamluk halt at Ain Jalut (3 Sept 1260, ecological Syria pasture bottleneck + Hulagu's withdrawal); Kublai Khan's Siege of Xiangyang (1267–1273, counterweight *huihui pao* trebuchets) and conquest of Southern Song (Battle of Yamen 1279) — peak territorial extent (~24 million km², ~16% of Earth's land area).
5. **Structural Limits, Civil War & Fragmentation (1260–1368):** The Toluid Civil War (Kublai vs. Ariq Böke, 1260–1264) and Berke–Hulagu War (1262) splitting the unified empire into four de facto independent khanates (Yuan Dynasty, Ilkhanate, Chagatai Khanate, Golden Horde); maritime/tropical limits (failed invasions of Japan 1274/1281, Đại Việt 1258/1285/1287–88, Java 1293); Pax Mongolica & the Black Death (1340s) severing trade & tax bases; Red Turban Rebellion driving the Yuan court back north to the Mongolian steppe in 1368.
6. **Three Root Causes for Act VI `1–2–3` Synthesis:** (1) Ecological & Maritime Ceiling (grass-fed cavalry logistics broke beyond the Eurasian steppe into jungles, mountains, and seas), (2) Kurultai Succession Fractures (elective tanistry lacked primogeniture, triggering civil wars whenever a Great Khan died), (3) Administrative & Pandemic Unraveling (four diverging khanates + Black Death + local rebellions broke the imperial spine).

## Hook Selection (Delegated under `--automation=after-topic`)

Three distinct hooks were developed from verified evidence in [SOURCES.md](SOURCES.md) (`insights.py brief --board lines-of-power` had no synced episodes yet):

1. **Option 1 — Scale-vs-Origin Paradox *(Selected — Agent Delegated Choice)*:**
   - *Mechanism:* Peak territorial scale vs. tiny nomadic population & sudden internal fracture.
   - *Spoken opening line (8 words, ~3.3 s @ 2.4 wps):* "By 1279, Mongol armies stretched across all Eurasia."
   - *Frame 0 & first-second motion:* Populated 1279 Eurasia DEM map with luminous crimson territory surging across the steppe within `0.5 s` and chronometer locked on `1279`.
   - *On-screen line:* `MONGOL EMPIRE` · `[≈ 24 000 000 km² · EST.]` · `1279`.
   - *Promise:* Explains both how roughly a million steppe herders conquered two worlds and why geography, ecology, and succession broke the empire into four warring khanates.
2. **Option 2 — Ecological Fuel Paradox:**
   - *Mechanism:* Counter-intuitive physical constraint revealed before the empire's size.
   - *Spoken opening line (9 words, ~3.8 s):* "History's largest land empire ran entirely on wild grass."
   - *Frame 0 & first-second motion:* Eurasian steppe grass belt glowing teal-gold across obsidian DEM relief as cavalry vectors fan outward within `0.5 s`.
   - *On-screen line:* `EURASIAN STEPPE BELT` · `3–5 HORSES / RIDER` · `1279`.
   - *Promise:* Tracks how pasture logistics powered Mongol speed and abruptly capped expansion in Hungary, Syria, and maritime Asia.
3. **Option 3 — 1260 Crack-at-the-Peak Reversal:**
   - *Mechanism:* Crisis moment inside apparent invincibility.
   - *Spoken opening line (9 words, ~3.8 s):* "In 1260, the unstoppable Mongol army turned against itself."
   - *Frame 0 & first-second motion:* Unified crimson Eurasian territory fracturing along blazing fissure lines into four colored khanates at `0.3 s`.
   - *On-screen line:* `1260 · FOUR KHANATES` · `TOLUID CIVIL WAR`.
   - *Promise:* Rewinds to 1206 to uncover how nomadic unification also wired civil war into the crown.

- **Selection provenance:** `hook_selection: agent_delegated` (under active `--automation=after-topic`, authorized by user topic acceptance; not human-approved). **Reason:** Option 1 opens directly on the iconic 1279 continental map viewers click for, delivers immediate scale contrast (`≈ 24 million km²` vs `≈ 700,000–1,000,000` herders), poses the dual causal question (`how` + `why`) by ~22–34 s, and cleanly rewinds the chronometer to `1206` per `EDITORIAL.md#hook-and-dual-thesis`.

## Script Check (`SCRIPT.md` — Passed, Agent-Verified)

- **Spoken word count & budget:** `2,043` words across `6` chapters (`ch01`: 128, `ch02`: 276, `ch03`: 500, `ch04`: 454, `ch05`: 475, `ch06`: 207) and `69` scenes (`s01`–`s69`), max `35` words/scene (`≤ 38` cap). Voice `c3958f083c2d407982263c77cfa831e3` has no prior production measurement (`episode_qa.py --budget`), so budgeted at `2.35–2.45 wps` (+ five `1.6 s` chapter pauses) -> predicted `841–877 s` (`14.0–14.6 min`), comfortably inside `600–1,350 s`; will re-verify against measured audio after synthesis.
- **First sentence:** `"By 1279, Mongol armies stretched across all Eurasia."` — `8` words (`~3.33 s` @ 2.4 wps, inside `≤ 4.5 s`).
- **Dual thesis turn:** `"Yet less than a century earlier... How did they conquer two worlds? And why..."` (`s03`–`s04`, ~`22–36 s`, inside `≤ 42.0 s`).
- **Cold-read check:** Passed — every foreign institutional term (*kurultai*, *tumen*, *Yam*, *Huihui Pao*, *kamikaze*, *Pax Mongolica*) is defined in plain English on first spoken use; every pronoun and ruler resolves without relying on on-screen labels.
- **Contract judged rules (script scope):**
  - `[pass] ear-test`: Continuous spoken narration resolves every ruler, polity, pronoun, and foreign term on first mention.
  - `[pass] paradox-dual-thesis-hook`: Act I (`s01`–`s05`) opens on the 1279 peak map, contrasts `≈ 24 million km²` against `≈ 700,000–1,000,000` herders, asks both *how* they expanded and *why* they fractured, and rewinds to `1206` at the Onon River.
  - `[pass] geographic-bottleneck-baseline`: Act II (`s06`–`s15`) anchors the story in the Gobi/taiga trap, pasture remount logistics, and walled cities before expansion.
  - `[pass] epistemic-ranges-on-screen`: Disputed figures (`≈ 700,000–1,000,000`, `≈ 100,000–110,000`, `≈ 20,000–30,000` vs `≈ 20,000–25,000` at Mohi, `≈ 50,000–60,000` & tens of thousands at Baghdad, `≈ 10,000–12,000` vs `≈ 15,000–20,000` at Ain Jalut) are qualified in speech and on-screen ranges.
  - `[pass] clean-global-visual-master`: Zero burned-in spoken captions; concise English map/telemetry labels only.
  - `[pass] numbered-causal-synthesis`: Act VI (`s63`–`s69`) delivers `1–2–3` medallions (Ecology, Succession, Pandemic/Fiscal Unraveling) and closes circularly at the Onon River (`1206`) with a historical judgment question.
  - `[pass] clear-documentary-english`: Short active sentences anchored in physical terrain and cause-and-effect connectors.

## Stage Log & Verification

- `brief`: complete (2026-12-06) — slug claimed, contract snapshotted and validated via `episode_qa.py --contract`.
- `research`: complete (2026-12-06) — primary & scholarly claims verified in [SOURCES.md](SOURCES.md).
- `script`: complete (2026-12-06, agent-verified under active automation) — 3 hooks recorded, Option 1 selected, 69-scene 6-act script drafted in [SCRIPT.md](SCRIPT.md).
- `storyboard`: complete (2026-12-06, agent-verified under active automation) — 69-scene [STORYBOARD.md](video/STORYBOARD.md), 69 stills (`video/boards/stills/`), 141 motion poses (`video/boards/poses/`), [storyboard.html](video/boards/storyboard.html) (210/210 images verified), and [storyboard.png](video/boards/storyboard.png); passed `storyboard_lint.py --strict` and `episode_qa.py --stage storyboard` ([quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json), `status: passed`). Visual inspection caught and upgraded 5 polish items for production (replaced Latin text cutaway in `s20` with painted *Jami' al-tawarikh* cavalry, tightened Frame-0 crimson scale, added Catmull-Rom organic border smoothing, upgraded 2.5D dioramas with sculpted DEM ridges & city courtyards, tightened Subutai medallion crop).
- `audio`: complete (2026-12-06, agent-verified under active automation) — 6-chapter Fish Audio `Documentary (UK)` (`c3958f083c2d407982263c77cfa831e3`, `s3-pro-free`, `tts_transport: fish_audio_api`) narration (`902.67 s` master, `2,043` words aligned via `facebook/wav2vec2-base-960h` CTC, `listening: agent` verified natively across all 6 chapters with zero tag leaks or mispronunciations); mastered `904.87 s` (`15.08 min`) stereo mix (`video/audio/master-mix.wav`, `-14.21 LUFS`, `-1.15 dBTP`) over 6-act Incompetech orchestral BGM + 70 word-locked historical SFX cues; exact measured `video/timing.json`, `video/sound_design.json`, and sidecar `exports/mongol-empire-on-the-map.srt` / `.vtt` written.
- `production`: complete (2026-12-06) — Visual v2 (*Obsidian Elevation*) HyperFrames composition built (`composition_sha256: af4c05193b67fdd3cf81d529176a3294a3feb03ec23c87bb17e504cb84fe64ce`); `npx hyperframes check --json` passed (`0` errors, `0` warnings across all 7 suites); `dom_lint.py` passed (`g5_fails: 0`, `readcheck_fails: 0`). Seamless YouTube thumbnail rendered at [exports/thumbnail.png](exports/thumbnail.png).
- `verification`: complete (2026-12-06, agent-verified under active automation) — Fresh-context independent subagent reviewer (`a2407330-5e17-48c2-9a89-8f6f28b642a5`) audited Pass 1 (`6.76/10`, 7 P0s, 7 P1s); all 14 fixes + wow upgrades applied and verified in Pass 2 (**APPROVED FOR DELIVERY RENDER**: **14/14 judged rules `[pass]`**, **7/7 rubric dimensions `>= 7.8`**, mean **`8.19/10`**, floor `7.5`, `0` open P0 blockers, `weakest_shot: s20`) recorded in [video/REVIEW.md](video/REVIEW.md). Draft proof (`video/verification/proof.mp4`, `353.3 MB`) rendered on Colab `ce-cpu` High-RAM and passed `episode_qa.py --stage verification` ([quality-gate-verification.json](video/verification/quality-gate-verification.json): `status: passed`, `disclose: []`, `hook-motion: 0.2 s`, `empty-frames: 0`, `end-hold: 1.2 s`).
- `export`: complete (2026-12-06; `v1.1` audio remix revision after user feedback on loud BGM) — Rebuilt `video/audio/master-mix.wav` with voice-first per-stem LUFS calibration (`VO -13.10 LUFS`, `BGM_ducked -43.30 LUFS`, **`30.20 dB` VO-over-BGM headroom**, vocal-pocket EQ `-3.5 dB @ 1.8 kHz` + `lowpass 6.5 kHz`, sidechain ducking under normalized VO; natively audited across Act I, Act V *Clash Defiant*, and Act VI) and losslessly remuxed (`-c:v copy`) into [exports/mongol-empire-on-the-map.mp4](exports/mongol-empire-on-the-map.mp4) (`765,780,689 bytes` / `730.3 MiB`, `1920 × 1080 @ 30 fps`, H.264 `CRF 16` + AAC 48 kHz 192 kbps stereo, `904.90 s` / `15m 04.9s`, SHA-256 `912ffca9d72e3caed2feb4844535942a7908998d72232530402eaa5850d92947`). Passed `episode_qa.py --stage export` ([quality-gate-export.json](video/verification/quality-gate-export.json): `status: passed`, `disclose: []`, integrated loudness `-14.02 LUFS`, true peak `-1.47 dBTP`).
- `content_package`: complete (2026-12-06; refreshed for `v1.1` audio remix checksums/loudness) — Publish-ready YouTube metadata, four `@Kingsmap`-style description sections, exact measured `MM:SS` chapters, Kevin MacLeod CC BY 4.0 music attribution, public-domain museum art & Natural Earth CC0 credits, and delivery checksums written to [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md). Destination accounts snapshot (`boards/lines-of-power/ACCOUNTS.json`) has `accounts: []`; assumed international YouTube channel manual upload.
- `drive_upload`: complete (`2026-12-06T15:55:30Z`, in-place update for `v1.1`) — Synced via `gdrive.py sync mongol-empire-on-the-map` (`status: ok`, 2 updated, 3 skipped unchanged).

## Google Drive Upload

- **Folder URL:** <https://drive.google.com/drive/folders/1g_yOhZV0veare_9wlHrrLK546YFVjAa9>
- **Folder ID:** `1g_yOhZV0veare_9wlHrrLK546YFVjAa9`
- **Remote Path:** `lines-of-power/mongol-empire-on-the-map`
- **Synced At (UTC):** `2026-12-06T15:55:30Z` (`v1.1` audio remix in-place update)
- **Synced Deliverables (`2 updated`, `3 skipped`):**
  - `mongol-empire-on-the-map.mp4` (`765,780,689 bytes`, `updated`, MD5 `a987b8201e6a17aad2cb8e8b9ca14db3`)
  - `mongol-empire-on-the-map.srt` (`21,060 bytes`, `skipped`, MD5 `d9d54c1c9d10a82c6389b888e8baf95f`)
  - `mongol-empire-on-the-map.vtt` (`21,068 bytes`, `skipped`, MD5 `9956bb3e8107e27ac486187166626717`)
  - `thumbnail.png` (`2,465,164 bytes`, `skipped`, MD5 `e5c02228f4336c2cd2a94ce7e322cac6`)
  - `CONTENT_PACKAGE.md` (`9,789 bytes`, `updated`, MD5 `9f73c9927effd339a9857d0237ea7779`)
