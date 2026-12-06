# Episode: Hannibal's War on the Map (218–202 BC)

## Identity & Brief

- **Slug:** `hannibals-war-on-the-map`
- **Board:** `lines-of-power` ([boards/lines-of-power](../../boards/lines-of-power/), Revision 2 — `editorial v1 / visual v2`, approved 2026-12-06)
- **Direction links:** [DIRECTION.md](../../boards/lines-of-power/DIRECTION.md), [EDITORIAL.md](../../boards/lines-of-power/EDITORIAL.md), [frame.md](../../boards/lines-of-power/frame.md)
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v2`, SHA-256 `1771403ee03e9cde4cc0c44a25c43a002189617c78d9c8234665aa8b4b28901f`, validated via `episode_qa.py --contract`)
- **Destination accounts snapshot:** `boards/lines-of-power/ACCOUNTS.json` (SHA-256 `d46df51c9ab1e8a4926ef662a85fb3a5d1c0914a88ed3336383cabfdfaa19c8b`):
  - YouTube: `@linesofpowermaps` (`https://www.youtube.com/@linesofpowermaps`)
- **Topic & Angle:** *Hannibal's War on the Map (218–202 BC): How Carthage Crossed the Alps to Break Rome's Legions — and Still Lost* (Pillar 2: *Decisive Campaigns & Geographic Choke-Points*). Explains how Hannibal Barca bypassed Roman naval control by marching an army and 37 war elephants across the Alps to annihilate Roman armies at Trebia, Lake Trasimene, and Cannae—and why Rome's unbroken Italian alliance network, command of the Mediterranean sea lanes, and Scipio Africanus's multi-theater counter-stroke in Spain and North Africa reversed the war at Zama.
- **Topic Selection Provenance:** `topic_selection: auto` (delegated via `--topic=auto`; evaluated 10-candidate shortlist below and locked Recommended Pick #1 before creating files).
- **Overlap Check (`topic_inventory.py --board lines-of-power` & keyword checks `hannibal`, `punic`, `carthage`):** `0` matches across all 82 Turso tracker DB entries, local untracked folders, `origin/main`, and open GitHub PRs (`0` open PRs). Both existing `lines-of-power` productions (`mongol-empire-on-the-map`, `ottoman-empire-on-the-map`) belong to Pillar 1 (*Rise & Collapse of Empires*) and cover distinct eras and geographies.
- **Insights Check (`insights.py brief --board lines-of-power`):** No synced analytics yet for `lines-of-power`; editorial direction follows `EDITORIAL.md` and `CONTRACT.json`.
- **Format & Targets:**
  - `1920 × 1080 @ 30 fps` (`16:9`, `1.0×` delivery), English (`lang: "en"`), clean global visual master (`captions.region: null`, sidecar `.srt` & `.vtt` subtitles).
  - Target runtime: `~780–900 s` (`13–15 minutes`, inside `600–1,350 s` contract window).
  - Target scene count: `~68–76` scenes (inside `60–130` contract window; `max_same_shot_run: 4`).
  - Target spoken words: `~1,850–2,150` English words across 6 continuous acts (`ch01`–`ch06`, ~`200–480` words per chapter, `≤ 38` words per scene, `~2.30–2.45 wps` planned baseline; re-budget after measured synthesis).
  - Audio: Fish Audio (`provider: "fish_audio"`, `tts_model: "s3-pro-free"`, voice `Documentary (UK)` `c3958f083c2d407982263c77cfa831e3`), Wav2Vec2 CTC forced word alignment (`align_narration.py`), 6-act Incompetech orchestral BGM pool (`voice-led-bgm-headroom`: VO `-14.5 LUFS`, BGM segments `-37.0 LUFS` + vocal-pocket EQ + sidechain ducking `>= 20 dB` headroom) + 20-cue historical SFX kit from `boards/lines-of-power/assets/`.

## Execution & Review Policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
requested_endpoint: drive_upload (with Git commit and PR handoff to main upon passing all gates)
until: none
affiliate_mode: off
```

## Topic Discovery Shortlist (`topic_selection: auto`)

Evaluated 10 distinct long-form candidates across all three `lines-of-power` pillars, prioritizing Pillar 2/3 rotation after two Pillar 1 empire biographies (`mongol-empire-on-the-map`, `ottoman-empire-on-the-map`):

| # | Candidate Title | Pillar | Brief (Angle, Central Question & Provisional Takeaway) |
| --- | --- | --- | --- |
| **1 (Pick)** | **Hannibal's War on the Map (218–202 BC): How Carthage Crossed the Alps, Broke Rome's Legions — and Still Lost** | Pillar 2: Decisive Campaigns | Maps how Hannibal bypassed Rome's navy overland through Spain, Gaul, and the Alps to trap Roman legions at Trebia, Trasimene, and Cannae—asking why 15 undefeated years inside Italy still ended in defeat at Zama due to Roman alliance depth, sea power, and Scipio's Iberian counter-stroke. |
| 2 | Alexander the Great's Campaign on the Map (334–323 BC): How Macedonia Swallowed Persia — and Fractured Overnight | Pillar 2: Decisive Campaigns | Tracks how a small Balkan kingdom neutralized the Persian navy by marching down the Mediterranean coast (Granicus, Issus, Tyre, Gaugamela) and why monsoon logistics and succession vacuum split the conquest after Babylon. |
| 3 | The Portuguese Maritime Empire on the Map (1415–1663): How a Tiny Atlantic Kingdom Locked the Indian Ocean Spice Trade | Pillar 1: Rise & Collapse | Explains how gunned caravels bypassed Ottoman-Venetian land routes around Africa to lock Ormuz, Goa, and Malacca—and why manpower limits and Dutch/English rivals broke the monopoly. |
| 4 | How the Middle East's Modern Borders Were Drawn (1914–1923): From Ottoman Provinces to Straight Lines in the Sand | Pillar 3: Modern Borders | Maps how WWI alliances, Sykes-Picot, San Remo, and Lausanne carved Mesopotamia and the Levant across mountain, river, and urban basins. |
| 5 | The Scramble for Africa on the Map (1884–1914): How Gunboats, Quinine, and Berlin Treaties Partitioned a Continent | Pillar 3: Modern Borders | Examines why Europe held under 10% of Africa in 1870 yet claimed nearly 90% by 1914, and how river corridors, railways, and Berlin compromises drew lasting frontier lines. |
| 6 | The Roman Republic to Empire on the Map (264 BC–117 AD): How a River City Turned the Mediterranean into an Inland Lake | Pillar 1: Rise & Collapse | Traces Rome's expansion via roads, fleets, and river frontiers (Rhine, Danube, Euphrates) and how imperial scale strained republican governance. |
| 7 | Napoleon's 1812 Invasion of Russia on the Map: How Geography, Logistics, and Distance Destroyed the Grande Armée | Pillar 2: Decisive Campaigns | Shows why Napoleon's invasion fractured before winter arrived—through summer heat, mud roads, foraging ceilings, Borodino attrition, and the Berezina crossing. |
| 8 | How Europe's Post-1918 Map Was Drawn (1914–1923): Four Fallen Empires and the Fragile Borders That Replaced Them | Pillar 3: Modern Borders | Maps how the simultaneous collapse of the German, Austro-Hungarian, Russian, and Ottoman empires reshaped Central and Eastern Europe along contested rail hubs and valleys. |
| 9 | The Majapahit & Malacca Spice Web on the Map (1293–1511): How Monsoon Winds Built Maritime Southeast Asia's Trade Empires | Pillar 1: Rise & Collapse | Explains how reversing Indian Ocean and Java Sea monsoons turned East Java and the Malacca Strait into Asia's maritime hinge until Portuguese artillery took Malacca in 1511. |
| 10 | The Spanish Empire & the Silver Trade on the Map (1492–1824): How Atlantic Currents and Pacific Galleons Built a Global Currency | Pillar 1: Rise & Collapse | Traces how trade winds, Potosí silver, and Acapulco–Manila galleons linked four continents while bullion inflation and oceanic distances fractured Madrid's hold. |

- **Selection Rationale (Recommended Pick #1):** Directly rotates the channel into **Pillar 2 (*Decisive Campaigns & Geographic Choke-Points*)** after two Pillar 1 episodes; offers an extraordinary physical-geography spine (naval blockade across Sicily/Sardinia forcing an Alpine land detour, lakeside fog ambush at Trasimene, river-bend double envelopment at Cannae, shallow-lagoon assault at New Carthage, interior forced march to the Metaurus, and cavalry reversal at Zama); carries genuine scholarly uncertainty ranges ideal for Visual v2 epistemic telemetry; and avoids any overlap with existing `lines-of-power` episodes.

## Research Questions to Resolve (`SOURCES.md`)

1. **Post-First Punic War Bottleneck (`241–218 BC`):** Treaty of Lutatius (`3,200` talents, loss of Sicily), Roman seizure of Sardinia/Corsica (`237 BC`, `+1,200` talents), Barcid expansion into Iberian silver mines (Gades, Carthago Nova), the Ebro Treaty (`226 BC`), the 8-month siege of Saguntum (`219 BC`), and Roman naval superiority across Sicily, Sardinia, and Massilia blocking a sea invasion of Italy.
2. **March & Alpine Crossing (`218 BC`):** Leaving Spain with ancient counts up to `~90,000` foot / `12,000` horse (garrisons left behind), entering the Alps with `≈ 38,000` infantry, `8,000` cavalry (`≈ 46,000`), and `37` war elephants (Polybius 3.33/3.56), crossing in 15 days across a still-debated pass (**Col de la Traversette** vs. **Col du Clapier** vs. **Col de Montgenèvre**; Berti & Vollrath *PNAS* 2026 bioenergetic modeling), and emerging in the Po Valley with `≈ 20,000` infantry and `6,000` cavalry.
3. **Italian Breakthroughs (`218–217 BC`):** Ticinus (`Nov 218 BC`), Trebia (`Dec 218 BC` — hidden ambush & freezing river crossing), Arno marshes (`Spring 217 BC`), Lake Trasimene (`21 June 217 BC` — fog defile ambush, `≈ 15,000` Roman dead, `≈ 10,000` captured), and Quintus Fabius Maximus's delaying strategy (*Cunctator*).
4. **Climax at Cannae & Stalemate (`216–211 BC`):** Battle of Cannae (`2 Aug 216 BC` — Aufidus River plain, Volturnus dust wind, bowed crescent double envelopment; scholarly force ranges `≈ 45,000–50,000` vs. `≈ 70,000–86,000` and Roman dead `≈ 50,000–70,000`); why Hannibal did not besiege Rome; Italian defections (Capua, southern tribes, Syracuse `214 BC`, Tarentum `212 BC`) vs. central Roman/Latin loyalty (`30` Latin colonies, `≈ 700,000+` registered men per Polybius 2.24, up to `14–25` legions mobilized); Roman naval victories at Lilybaeum (`218 BC`) and Ebro (`217 BC`); falls of Syracuse (`212 BC`) and Capua (`211 BC`).
5. **Multi-Theater Reversal (`209–201 BC`):** Scipio's shock capture of New Carthage (`209 BC`, shallow northern lagoon crossing — wind vs. tide debate), Hasdrubal Barca's defeat and death at the Metaurus (`207 BC`) after Claudius Nero's forced march, Battle of Ilipa (`206 BC`) expelling Carthage from Spain, Scipio's North African landing (`204 BC`) and alliance with Masinissa's Numidian cavalry, Hannibal's recall (`203 BC`), Battle of Zama (`Oct 202 BC` — elephant corridors & rear cavalry reversal; `≈ 37,000–45,000` vs. `≈ 35,000–40,000`), and the `201 BC` peace treaty (`10,000` silver talents over 50 years, `10` warships left, Iberia ceded).
6. **Three Root Causes for Act VI `1–2–3` Synthesis:** (1) Roman Alliance & Manpower Depth, (2) Maritime Supremacy & Siege Isolation, (3) Multi-Theater Counter-Flank (Spain & Numidia).

## Hook Selection (Delegated under `--automation`)

Drafted 5 hook candidates across distinct `hook-formulas.json` structures, linted via `script_lint.py` (`insights.py brief --board lines-of-power` had no synced episodes yet), and surfaced the top 3 distinct options grounded in [SOURCES.md](SOURCES.md):

1. **Option 1 — Cannae Scale-vs-Collapse Paradox *(Selected — Agent Delegated Choice)*:**
   - **Formula:** `paradox-contrast` (`layer: retention`; `fails_when`: contrast exaggerates facts beyond `SOURCES.md` — verified clean).
   - **Weakest-link score:** `91/100` (`STRONG`, weakest: `CURIOSITY` 84, `0` issues).
   - **Working Title + Cover Hypothesis:** *How Hannibal Crushed Rome at Cannae — and Still Lost* · Cover (`3 words <= 4`): `HOW HANNIBAL LOST`.
   - **Spoken opening line (Sentence 1: 8 words, comma-free for `<= 4.5 s` delivery):** `"Hannibal shattered Rome's largest army in 216 BC. Outside Cannae, an outnumbered Carthaginian force encircled eight Roman legions in one afternoon—yet Carthage still lost the entire war."`
   - **Frame 0 & first-second motion:** Populated 216 BC Western Mediterranean DEM map with active crimson Carthaginian crescent flaring across Apulia within `0.5 s` and brass chronometer locked on `216 BC`.
   - **On-screen line (complementary):** `APULIA · AUFIDUS PLAIN` · `[≈ 50 000 – 70 000 LOST · EST.]`.
   - **Promise:** Explains both how Hannibal crossed the Alps and destroyed three Roman armies in Italy, and why alliances, sea power, and Scipio's multi-theater counter-stroke sealed Carthage's defeat.
2. **Option 2 — 201 BC Collapse Reversal:**
   - **Formula:** `deadline-shift` (`layer: stop_scroll`; `fails_when`: fake date/urgency — verified real date `201 BC`).
   - **Weakest-link score:** `81/100` (`STRONG`, weakest: `CURIOSITY` 66).
   - **Working Title + Cover Hypothesis:** *How Carthage Vanished After Winning Every Battle Against Rome* · Cover: `201 BC COLLAPSE`.
   - **Spoken opening line:** `"By 201 BC, Carthage vanished as a great power, yet Rome had lost every major clash."`
   - **Frame 0 & on-screen line:** Contracting crimson borders around Tunisia (`TREATY OF 201 BC · 10 WARSHIPS LEFT`).
3. **Option 3 — Direct Causal Question:**
   - **Formula:** `direct-question` (`layer: stop_scroll`; `fails_when`: vague/rhetorical — grounded in 3 documented defeats).
   - **Weakest-link score:** `80/100` (`STRONG`, weakest: `STAKES` 72).
   - **Working Title + Cover Hypothesis:** *How Hannibal Destroyed Three Roman Armies — and Still Lost* · Cover: `WHY HANNIBAL LOST`.
   - **Spoken opening line:** `"How did Hannibal destroy three Roman armies in Italy, yet fail to win the war?"`
   - **Frame 0 & on-screen line:** Three glowing Italian battle markers (`TREBIA · TRASIMENE · CANNAE`).

- **Selection provenance:** `hook_selection: agent_delegated` (authorized under active `--automation`; not human-approved). **Formula:** `paradox-contrast`. **Reason:** Option 1 opens directly on the iconic `216 BC` Cannae climax frame viewers recognize instantly, keeps Sentence 1 strictly inside `<= 4.5 s` (`8` comma-free words), lands the paradox turn immediately (`<= 42.0 s`), scores highest (`STRONG`, `0` issues), and sets up the dual causal question (`how` + `why`) and rewind to `241 BC` per `EDITORIAL.md#hook-and-dual-thesis`.

## Script Check (`SCRIPT.md` — Passed, Agent-Verified)

- **Spoken word count & budget:** `2,116` tokenized words (`2,087` whitespace words) across `6` continuous acts (`ch01`–`ch06`) and `68` scenes (`s01`–`s68`), max `37` tokenized / `36` whitespace words/scene (`<= 38` cap).
- **First sentence:** `"Hannibal shattered Rome's largest army in 216 BC."` — `8` comma-free words (adjusted from 9 words after initial TTS measurement showed a `0.52 s` comma pause pushing Sentence 1 to `4.86 s > 4.5 s`).
- **Pre-TTS gate verdict (`episode_qa.py --stage script`):** `status: passed` ([verification/quality-gate-script.json](verification/quality-gate-script.json)), `hook-panel: 91/100 STRONG` (`paradox-contrast`, weakest `CURIOSITY` 84), `throat-clearing: 0`, `voice-guardrails: clean`, `warnings: []`, `disclose: []`.
- **Cold-read check:** Passed after surgical polish on `s39–s40` (natural `"which meant"` causal connector), `s59–s60` (explicitly pairing Roman cavalry under Gaius Laelius with Masinissa's Numidians before the Zama rear strike), and `s67` (clean contrast). Every foreign/institutional term (*quinqueremes*, *Cisalpine Gauls*, *Cunctator*, *socii*, *maniples*) is defined in plain English on first spoken use; every pronoun and commander resolves purely from speech.
- **Contract judged rules (script scope):**
  - `[pass] ear-test`: Continuous spoken narration resolves every ruler, faction, pronoun, and foreign term without on-screen labels.
  - `[pass] paradox-dual-thesis-hook`: Act I (`s01`–`s05`) opens on the `216 BC` Cannae climax, contrasts victory against `201 BC` surrender, poses both *how* and *why* questions, and rewinds the chronometer to `241 BC`.
  - `[pass] geographic-bottleneck-baseline`: Act II (`s06`–`s15`) anchors the war in Rome's Sicily–Sardinia–Massilia naval barrier, Iberian silver mines, and the Ebro frontier before the Alpine detour.
  - `[pass] epistemic-ranges-on-screen`: Disputed counts (`≈ 46 000` / `≈ 26 000` Alps, `≈ 20 000 – 28 000` Trebia, `≈ 15 000` dead / `≈ 10 000` captured Trasimene, `≈ 45 000 – 50 000` vs `≈ 70 000 – 86 000` and `≈ 50 000 – 70 000` dead at Cannae, `700 000+` Polybius 2.24 register, `14 – 25` legions, `≈ 37 000 – 45 000` vs `≈ 35 000 – 40 000` at Zama) are qualified in speech and telemetry.
  - `[pass] clean-global-visual-master`: Zero burned-in spoken captions; concise English cartographic labels only.
  - `[pass] numbered-causal-synthesis`: Act VI (`s62`–`s68`) stamps numbered gold medallions `1`, `2`, `3` (Alliances, Sea Power, Multi-Theater Counter-Flank) and closes circularly on the `218 BC` Alpine ridge with an open historical judgment question.
  - `[pass] clear-documentary-english`: Plain, vivid, cause-and-effect documentary English defining foreign terms on first use; all scenes `<= 37` tokenized words.

## Stage Log & Verification

- `brief`: complete (2026-12-06) — slug `hannibals-war-on-the-map` claimed atomically (`antigravity-5608d625`), `CONTRACT.json` snapshotted and validated via `episode_qa.py --contract`, `ACCOUNTS.json` (`@linesofpowermaps`) snapshotted, 10-topic shortlist recorded.
- `research`: complete (2026-12-06) — primary & scholarly claims verified in [SOURCES.md](SOURCES.md).
- `script`: complete (2026-12-06, agent-verified under active `--automation`) — 5 hook candidates linted, top 3 recorded, Option 1 (`paradox-contrast`, `91/100 STRONG`) selected, 68-scene 6-act script passed `episode_qa.py --stage script` ([verification/quality-gate-script.json](verification/quality-gate-script.json), `status: passed`, `0` warnings).
- `storyboard`: complete (2026-12-06, agent-verified under active `--automation`) — initialized HyperFrames project in `video/`, generated 4 original chiaroscuro commander portraits (`hannibal-oil.jpg`, `scipio-oil.jpg`, `fabius-oil.jpg`, `paullus-oil.jpg`) and 3 full-bleed archival cutaways (`cutaway-alps.jpg`, `cutaway-rome-levies.jpg`, `cutaway-metaurus-march.jpg`), authored 68-scene Visual v2 composition ([index.html](video/index.html), [episode.js](video/assets/episode.js), [dioramas.js](video/assets/dioramas.js)), captured all 68 stills, 139 poses, [STORYBOARD.md](video/STORYBOARD.md), [storyboard.png](video/boards/storyboard.png), and [thumbnail.png](exports/thumbnail.png). Visual inspection fixed screen-space HUD separation from camera zoom, diorama spatial pin signatures, east-edge city pin auto-flip, Roman eagle duel crest, Act VI silver medallion callback, and feathered portrait blend on the thumbnail. Passed `storyboard_lint.py --strict` (`max_push_streak: 2`, `text_dominated_share: 0.0`, `0` warnings), `npx hyperframes check --json` (`0` lint/runtime/layout/contrast errors), and `episode_qa.py --stage storyboard` (`status: passed`, `disclose: []`).
- `audio`: complete (2026-12-06, `listening: agent` verified) — `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, `tts_model: s3-pro-free`, voice `Documentary (UK)` (`c3958f083c2d407982263c77cfa831e3`, board config `boards/lines-of-power/AUDIO.json`), 6-chapter synthesis (`ch01`–`ch06`, `1.6 s` chapter breath) -> continuous master `narration-5fa431eda73821435c1b.mp3` (`962.82 s`, `2,087` spoken words; Sentence 1 ends at `4.04 s <= 4.50 s`, paradox turn at `28.19 s <= 42.0 s`), forced-aligned on Colab T4 GPU via `facebook/wav2vec2-base-960h` CTC (`align_narration.py --strict-ctc`, +13 dB VAD-clear pre-gain). Native audio listening #1 verified all 6 raw chapters end-to-end (0 spoken delivery tags, 0 clipped syllables, 0 mispronunciations). Reconciled [STORYBOARD.md](video/STORYBOARD.md), `video/timing.json` (including all `2,087` measured word timestamps), and `video/index.html` to exact measured `964.22 s` (`storyboard_lint.py --strict`: `status: passed`, `0` warnings). Assembled calibrated 6-act master `video/audio/master-mix.wav` (`-13.97 LUFS`, `-1.83 dBTP`, `2.9 LU` LRA; VO `-13.01 LUFS` vs ducked BGM `-45.91 LUFS` -> **`32.90 dB`** full-mix / **`33.29 dB`** `bgm-clash-attrition.mp3` window headroom, well above `20.0 dB` contract floor; direct stem-vs-background vocal-band STFT SNR median **`44.93 dB`**, p10 `30.85 dB`, `max_severe_masking_run_s: 0.032`, `passed: true`) + 39 word-locked Punic-era SFX cues (`video/sound_design.json`, zero gunpowder) + 265 sidecar subtitle cues (`exports/hannibals-war-on-the-map.srt` & `.vtt`). Native audio listening #2 confirmed crisp, dominant narration across Act I hook, Cannae climax, Clash Defiant window, and Act VI bookend.
- `production`: complete (2026-12-06) — Finalized Visual v2 (*Obsidian Elevation*) HyperFrames composition (`composition_sha256: 1199724ac2d8f1d62cc222b26e1398f482ba77c995bc0dae32c15d9ffb70f4e2`) incorporating all Pass 2 visual/cartographic/diorama upgrades (`cartography-kit.js` C2 quintic Perlin DEM + alpine lakes + Punic battering ram; `dioramas.js` v2.1 across all 8 battlefields; `episode.js` canonical edge-matched borders, pre-Cannae continuity, New Carthage cobalt flip, theater-anchored 1-2-3 synthesis, wash-free Alpine DEM bookend, and smoked-glass thumbnail pill). Passed `npx hyperframes check --json` (`ok: true`, `0` errors, `0` warnings across all 7 suites and 599 craft samples), `dom_lint.py` (`g5_fails: 0`, `readcheck_fails: 0`), and refreshed 68-scene storyboard ([storyboard.png](video/boards/storyboard.png), `207/207` images verified, `episode_qa.py --stage storyboard`: `status: passed`, `disclose: []`).
- `verification`: complete (2026-12-06, agent-verified under active `--automation`) — Draft proof (`video/verification/proof.mp4`, `375.7 MiB`, `1920 × 1080 @ 30 fps`, `964.23 s`, AAC 48 kHz stereo) rendered on Colab L4 (`ce-gpu`) via segmented HyperFrames capture. Fresh-context independent subagent reviewer Pass 1 (`e68304f5b70a08b0382f67fefd6284ce`) flagged 10 P0s; all 10 closed and independently verified in Pass 2 (`460886555f14918a63f99114d9f5ff93`) across all 27 Pass 2 frames, contact sheet, 11 decoded `proof.mp4` frames, 4 native audio listening excerpts, and `exports/thumbnail.png` -> **`APPROVE FOR DELIVERY RENDER`** (**15/15 judged rules `[pass]`**, **7/7 rubric dimensions `>= 7.9/10`**, mean **`8.50/10`**, `0` open P0 blockers, `weakest_shot: s09`) recorded in [video/REVIEW.md](video/REVIEW.md). Passed `episode_qa.py --stage verification --dom-lint` ([quality-gate-verification.json](video/verification/quality-gate-verification.json): `status: passed`, `disclose: []`, `hook-first-sentence: 4.04 s`, `hook-turn: 28.19 s`, `hook-motion: 0.2 s`, `empty-frames: 0`, `end-hold: 0.0 s`, `motion-floor: passed` across all 68 scenes).
- `export`: complete (2026-12-06, agent-verified under active `--automation`) — Rendered final delivery `1920 × 1080 @ 30.0 fps` MP4 (`--quality looks`, CRF 16, H.264 Main `yuv420p` + AAC LC stereo `48 kHz` `192.5 kbps`, `12.82 Mbps` overall, `1,474.1 MiB` / `1,545,750,688` bytes, `964.23 s` / `16:04`, SHA-256 `cb1189cddb65d6c441a1c21bc55b86ad6a2cacf2010a419306fd6037c4fc2503`) via segmented HyperFrames capture on Colab T4 (`ce-gpu`) and staged to [exports/hannibals-war-on-the-map.mp4](exports/hannibals-war-on-the-map.mp4). Colab torn down cleanly (`colab_runner.py down` -> `Active assignments: 0`, `Usage rate: 0.00/hr`). Passed `episode_qa.py --stage export` ([quality-gate-export.json](video/verification/quality-gate-export.json): `status: passed`, `disclose: []`, `integrated_lufs: -14.02 LUFS`, `true_peak_dbtp: -1.57 dBTP`, `hook-motion: 0.2 s`, `empty-frames: 0`, `end-hold: 0.0 s`, `motion-floor: passed` across all 68 scenes).
- `content_package`: complete (2026-12-06, agent-verified under active `--automation`) — Wrote [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) for delivered version `v1.0` targeting YouTube `@linesofpowermaps` (`https://www.youtube.com/@linesofpowermaps`) with recommended title `Hannibal's War on the Map (218–202 BC): From Cannae to Zama` (`59 chars`, `100/100` paired with `HOW HANNIBAL STILL LOST`, `0.0%` duplicate overlap), 2 distinct `100/100` alternatives, 3/3 Target Search Queries (`100%` primary coverage), 14 validated YouTube chapters (`00:00`–`15:37`), disputed-points epistemic note, Kevin MacLeod CC BY 4.0 music attribution, 5 hashtags, and 14 focused tags (`affiliate_mode: off`, optional upload fields unset). Passed `episode_qa.py --stage package` (`status: passed`, `disclose: []`) and `package_lint.py` (`warnings: []`).
- `drive_upload`: complete (2026-12-06T22:27:06Z) — Uploaded all 5 verified deliverables (`exports/*` + `CONTENT_PACKAGE.md`) to Google Drive via `gdrive.py sync hannibals-war-on-the-map` (`status: ok`, `env_source: doppler`).

## Google Drive Upload

- **Folder URL:** <https://drive.google.com/drive/folders/1azMp3p_B_NrvVw-tPW2sv2Ncg7oM8Zpw>
- **Folder ID:** `1azMp3p_B_NrvVw-tPW2sv2Ncg7oM8Zpw`
- **Remote path:** `lines-of-power/hannibals-war-on-the-map`
- **Synced at (UTC):** `2026-12-06T22:27:06Z`

| File | Action | Size (bytes) | MD5 | Drive File ID |
| --- | --- | ---: | --- | --- |
| `hannibals-war-on-the-map.mp4` | `uploaded` | `1,545,750,688` | `689530b2c442707bc012f596a66ccae1` | `1G_HVEar3wOxGi9OR340t_4-NvgxW97ze` |
| `hannibals-war-on-the-map.srt` | `uploaded` | `23,179` | `eccfe545bcfc68d19a596998e10390ed` | `1h1yD8KIbfEGKxHi11Z4fXrosNvpB9wNX` |
| `hannibals-war-on-the-map.vtt` | `uploaded` | `23,187` | `1be453fdbe6a840631b939009915a020` | `1up9qxSCSCdzxLbqpMNoj1eoRC3ibeMrp` |
| `thumbnail.png` | `uploaded` | `2,079,543` | `ddabfb2ac763171b9115adc013540549` | `1X3PGQ5J6H84yUr99Dv45O3_mhnKf_FCs` |
| `CONTENT_PACKAGE.md` | `uploaded` | `10,121` | `55a3e0395dfa8b3da492134da39ab6ea` | `1k6_kTJb1LFhkIGDxhACIsP9ZgN4irgKW` |

## Next Action

- Ready for manual publishing to YouTube `@linesofpowermaps` (`https://www.youtube.com/@linesofpowermaps`) directly from the synced Google Drive folder and copy-ready [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).



