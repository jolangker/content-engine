# Episode: Kenapa Game Gratis Menghasilkan Uang Jauh Lebih Banyak dari Game Rp1 Juta?

## Identity & Brief

- **Slug:** `ekonomi-game-gratis`
- **Board:** `bedah-sistem` (`boards/bedah-sistem`, Revision 1 — `editorial v1 / visual v1`, approved 2026-12-06)
- **Direction links:** [DIRECTION.md](../../boards/bedah-sistem/DIRECTION.md), [EDITORIAL.md](../../boards/bedah-sistem/EDITORIAL.md), [frame.md](../../boards/bedah-sistem/frame.md)
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v1`, SHA-256 `c0bed4b3ad6fcc2d2c5e5bfecd5588325fbea94009156a929aa25388ee178f0a`)
- **Destination accounts snapshot:** `boards/bedah-sistem/ACCOUNTS.json` (SHA-256 `93ebe582d2a61bbe548323dab113bbe3b20e972d9d23352683373d3a0319d2a7`, `accounts: []` — target YouTube channel handle pending manual registration; closing handle cue omitted)
- **Topic & Angle:** *Kenapa Game Gratis Menghasilkan Uang Jauh Lebih Banyak dari Game Rp1 Juta? (Ekonomi Free-to-Play, Whales, Gacha & Arsitektur Psikologis)* — Pillar 3 (*Ekonomi Olahraga, Game & Pop-Culture*) intersecting Pillar 1 (*Bisnis, Ritel & Model Ekonomi*). Unpacks why games priced at Rp0 — where over 95% of players never spend a rupiah — now dominate global entertainment revenue over Rp1,000,000 AAA retail releases, tracing the historical shift from coin-op arcades and flat-priced cartridges to zero-friction onboarding, the Pareto whale pyramid, virtual-currency abstraction, variable-ratio gacha, loss-aversion battle passes, and the structural trap of live-service friction and regulatory pushback.
- **Topic Selection Provenance:** `topic_selection: auto` (delegated via `--topic=auto`; Pick #8 selected from the 10-topic lightweight editorial shortlist below).
- **Overlap Check (`topic_inventory.py`):** `0` matches for `game` or `gacha` across Turso tracker DB (`83` entries), local untracked folders (`2`), `origin/main`, and open GitHub PRs (`0` open PRs). First production on `bedah-sistem`.
- **Insights Check (`insights.py brief --board bedah-sistem`):** No synced analytics yet for `bedah-sistem`; editorial direction follows `EDITORIAL.md` and `CONTRACT.json`.
- **Format & Targets:**
  - `1920 × 1080 @ 30 fps` (`16:9`, `1.0×` native delivery), Indonesian (`lang: "id"`), clean global visual master (`captions.region: null`, sidecar `.srt` & `.vtt` subtitles).
  - Target runtime: `~720–820 s` (`12.0–13.7 minutes`, squarely inside `600–1,080 s` contract window).
  - Target scene count: `~105–125` discrete visual beats (inside `90–185` contract window; `max_same_shot_run: 4`; average `~6.0–7.0 s` per scene).
  - Target spoken words: `~1,750–1,950` Indonesian spoken words across `6` continuous chapters (`ch01`–`ch06`, ~`200–450` words per chapter, `≤ 32` words per scene, planned at `2.35–2.45 wps` baseline matching Fish Audio V3 `2.29 wps` pilot calibration; re-budgeted after measured synthesis).
  - Audio: Fish Audio (`provider: "fish_audio"`, `tts_model: "s3-pro-free"`, voice `V3 · Pria Muda Jelas` `a819cf68dbeb4a5a991954250bd5ab24` from `boards/bedah-sistem/AUDIO.json`), `align_narration.py` forced word alignment, original multi-act editorial instrumental underscore built in `bedah-sistem`'s 116 BPM F-major / D-minor palette with clean dropouts across every `split-shutter-bumper`, and curated `boards/bedah-sistem/assets/sfx/` tactile UI cues.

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

## Topic Discovery Shortlist (`--topic=auto`)

Evaluated 10 distinct evergreen candidates across all three `bedah-sistem` pillars without pre-researching unselected candidates:

| # | Pillar | Working Title | Short Brief (Angle, Central Question & Takeaway to Investigate) |
| --- | --- | --- | --- |
| 1 | Bisnis & Ritel | Kenapa Indomaret dan Alfamart Selalu Buka Bersebelahan? | Unpacks why rival retail chains cluster meters apart rather than dividing a city, exploring Hotelling's Law, location-research free-riding, and logistics density. *(Note: already illustrated in board transfer test & motion preview.)* |
| 2 | Kota & Infrastruktur | Kenapa Menambah Jalur Tol Justru Bikin Macet Makin Parah? | Investigates why multi-trillion-rupiah highway widening rarely relieves congestion long term through induced demand and Braess's paradox. *(Note: already sketched in style board Study B.)* |
| 3 | Bisnis & Model Ekonomi | Kenapa Tiket Pesawat Murah Bisa Lebih Murah dari Kereta — Tapi Maskapainya Lebih Untung? | Examines how low-cost carriers turn thin base fares into strong margins via ancillary fees, 25-minute turnarounds, secondary airports, and single-type fleets. |
| 4 | Bisnis & Model Ekonomi | Kenapa Printer Dijual Murah, Tapi Tintanya Lebih Mahal dari Parfum Mewah? | Dissects razor-and-blades pricing, cartridge DRM chips, ink subscriptions, and how refillable ink-tank printers disrupted the traditional margin trap. |
| 5 | Bisnis & Ritel | Kenapa Maskapai Besar Bukan Lagi Perusahaan Transportasi — Melainkan Bank Tersembunyi? | Explores why major airlines earn more from selling frequent-flyer miles to credit-card banks than from flying passengers, and how point breakage and devaluation work. |
| 6 | Olahraga & Pop-Culture | Kenapa Harga Tiket Konser Dunia Meledak — Padahal Musik Hampir Gratis di Streaming? | Traces how low per-stream payouts pushed artists onto live tours while vertically integrated promoter-ticketing ecosystems and dynamic pricing drove concert prices up. |
| 7 | Bisnis & Model Ekonomi | Kenapa Hermès & Rolex Sengaja Membuat Pembeli Kaya Susah Membeli? | Examines artificial scarcity, Veblen goods, pre-spend ratios, and how rejecting cash buyers protects resale premiums and luxury operating margins. |
| 8 | **Olahraga, Game & Pop-Culture *(Recommended Pick)*** | **Kenapa Game Gratis Menghasilkan Uang Jauh Lebih Banyak dari Game Rp1 Juta?** | **Unpacks why free-to-play games where >95% of players pay Rp0 dominate global gaming revenue over Rp1M AAA box titles—exposing zero-friction onboarding, the whale pyramid, virtual-currency abstraction, variable-ratio gacha, loss-aversion battle passes, and the live-service failure trap.** |
| 9 | Kota & Infrastruktur | Kenapa Rumah di Kota Besar Makin Tak Terjangkau — Padahal Banyak Apartemen Kosong? | Investigates the tension between housing as shelter versus financial asset, sticky developer pricing, land banking, and urban zoning incentives. |
| 10 | Bisnis & Ritel | Kenapa Supermarket Sengaja Menaruh Roti, Susu, dan Kasir dengan Pola Tertentu? | Breaks down supermarket spatial psychology, loss leaders, supplier slotting fees, and how modern retailers monetize shopper attention pathways. |

- **Delegated selection rationale (`topic_selection: auto`):** Selected **Pick #8 (*Kenapa Game Gratis Menghasilkan Uang Jauh Lebih Banyak dari Game Rp1 Juta?*)** as the inaugural episode of `bedah-sistem` because: (1) it is 100% original beyond the board's own style-board/pilot examples (#1 and #2) and has zero overlap across all 85 workspace entries; (2) it hits maximum instant recognition for Indonesian YouTube viewers (`18–38`) in one of Southeast Asia's largest mobile gaming markets; (3) it pairs verifiable primary financial/industry data with peer-reviewed behavioral economics and unmistakable visual systems across all six `bedah-sistem` stage modes (`paradox-stage`, `data-breakdown`, `dark-flip-contrast`, `split-shutter-bumper`, `system-mechanism`, `bw-cutout-synthesis`); and (4) it closes on a genuinely debatable viewer question rather than a dry lecture.

## Research Questions to Resolve (`SOURCES.md`)

1. **Global Market Scale & Revenue Split:** Verified global games market total revenue and mobile / F2P share vs. console/PC premium (Newzoo 2023/2024/2025 reports), plus top F2P game revenue benchmarks (*Honor of Kings*, *Genshin Impact*, *Fortnite*, *Candy Crush*) vs. major AAA box-price revenues and budgets.
2. **Historical Baseline (Arcade → Boxed Retail → F2P):** Coin-op arcade economics (1970s–80s), standard $50→$60→$70 retail price ceiling, rising AAA budgets ($100M–$300M+ verified cases such as *Spider-Man 2*, *Cyberpunk 2077*, *The Last of Us Part II*), early Asian F2P pioneers (Nexon *QuizQuiz* 1999, *MapleStory* 2003), and Apple's 2009 In-App Purchase update unlocking mobile F2P.
3. **Whale Pyramid & Free-Player Liquidity:** Verified industry & academic studies on % of players who ever pay (~2%–5% range) and top spender ("whale") share of revenue (Swrve Monetization Reports, academic F2P studies), plus the structural role of free players in matchmaking liquidity and social prestige.
4. **Psychological & Pricing Architecture:** Primary academic citations for (a) **Pain of Paying & Virtual Currency Abstraction** (Prelec & Loewenstein, 1998; mismatched gem bundles), (b) **Variable-Ratio Reinforcement & Gacha** (B.F. Skinner 1953/1957; Japanese *gachapon* origin; Japan's 2012 *kompu gacha* ban; pity systems), and (c) **Loss Aversion & Battle Pass** (Kahneman & Tversky, 1979; *Fortnite* Season 2 Battle Pass Dec 2017 popularization).
5. **System Limits, Backlash & Live-Service Mortality:** Regulatory pushback (China's 2016/2017 mandatory loot-box probability disclosure, Belgium's 2018 Gaming Commission ruling), rising user-acquisition costs, and high-profile live-service failures (*Concord* 2024, *Babylon's Fall* 2022–2023, *Anthem* / *Marvel's Avengers*).
6. **Public-Domain / CC Real Photography Subjects for `bw-cutout-synthesis`:** Wikimedia Commons real photography with verified CC/PD licenses covering retro coin-op arcades, classic game cartridges/boxes, Japanese *Gachapon* machines, smartphone/esports gaming, and slot-machine reels.

## Hook Selection (Delegated under `--automation`)

Five hook candidates were drafted internally across distinct formulas from `hook-formulas.json` and scored via `script_lint.py` (`--lang id --format long --address-mode auto`; `insights.py brief --board bedah-sistem` had no synced episodes yet). The top 3 distinct options are recorded below:

1. **Option 1 — Direct-Address Probability Paradox (`specificity-data` + `paradox-contrast`, `script_lint` verdict `88` `STRONG`, `0` issues):**
   - *Spoken opening line (15 words S1 ~6.25 s; 29 words total):* "Kalau kalian main game gratis hari ini, peluangnya di atas 95 persen kalian tidak bayar. Tapi anehnya, model tanpa harga beli ini menguasai lebih dari separuh industri game dunia."
   - *Frame 0 & first-second motion:* Populated `#F7F7F8` stage with 100-player crowd silhouettes dimming 95+ grey while mobile market bar surges to `$113.3B` inside `0.5 s`.
   - *On-screen line:* `RP0 VS RP1 JUTA` · `> 95% TIDAK BAYAR`.
   - *Working title + cover:* `Kenapa Game Gratis Lebih Menguntungkan dari Game Rp1 Juta?` / `RP0 VS RP1 JUTA` (`4` words).
   - *Fails-when check:* Passed — `97.8%` non-paying cohort (`Swrve`, 10M players) and `56%` mobile revenue share (`Newzoo 2025`) verified in `SOURCES.md`. (Note: Sentence 1 estimated at `6.25 s`, slightly above `bedah-sistem`'s `6.0 s` cap.)
2. **Option 2 — Direct Price Paradox Question *(Selected — Agent Delegated Choice)* (`specificity-data` / `direct-question` + `paradox-contrast`, `script_lint` verdict `74` `STRONG`, `0` issues):**
   - *Spoken opening line (12 words S1 ~5.0 s; 23 words total):* "Kenapa game gratis di HP kalian bisa mengalahkan pendapatan game sejuta rupiah? Padahal, lebih dari 95 persen pemainnya tidak pernah membayar sepeser pun."
   - *Frame 0 & first-second motion:* Populated `#F7F7F8` stage placing `RP0` smartphone directly opposite `RP1 JUTA` console box; electric-lime `#A3E635` highlight sweeps `RP0` and coins rise within `0.4 s`, followed by coral `> 95% TIDAK BAYAR` badge at `~5.6 s`.
   - *On-screen line:* `RP0 VS RP1 JUTA` · `> 95% TIDAK BAYAR` (complementary tokens, zero verbatim duplication).
   - *Working title + cover:* `Kenapa Game Gratis Lebih Menguntungkan dari Game Rp1 Juta?` / `RP0 VS RP1 JUTA` (`4` words).
   - *Fails-when check:* Passed — direct causal question viewers immediately recognize, backed by Newzoo 2025 (`$113.3B` mobile vs `$88.3B` console+PC) and Swrve (`97.8%` non-payers).
3. **Option 3 — 2025 Market Record Hook (`direct-question` + `specificity-data`, `script_lint` verdict `74` `STRONG`, `0` issues):**
   - *Spoken opening line (15 words S1 ~6.25 s; 25 words total):* "Di 2025, pasar game di HP kalian menembus 113 miliar dolar tanpa harga tiket masuk. Tapi kenapa mayoritas pemain yang tidak bayar justru dibiarkan main?"
   - *Frame 0 & first-second motion:* Populated `#F7F7F8` stage opening on `$113,3 MILIAR` bar racing past console and PC bars within `0.5 s`.
   - *On-screen line:* `PASAR MOBILE 2025` · `$113,3 MILIAR`.
   - *Working title + cover:* `Cara Game Rp0 Mencetak $113 Miliar Tanpa Harga Jual` / `GRATIS TAPI TRILIUNAN` (`3` words).
   - *Fails-when check:* Passed — verified Newzoo 2025 figure; Sentence 1 slightly over `6.0 s` cap.

- **Formula:** `specificity-data` (paired with `direct-question` and `paradox-contrast`)
- **Selection provenance:** `hook_selection: agent_delegated` (under active bare `--automation`; not human-approved). **Reason:** Option 2 confirms the YouTube title promise in Sentence 1 inside `5.0 s` (`12` words, safely under `6.0 s`), directly addresses `kalian` in word 6, triggers the `Padahal` paradox turn immediately in Sentence 2 (`~5.5 s`, well inside `38.0 s`), scores `STRONG` (`74`) with `0` warnings/issues, and sets up the clearest Frame-0 `paradox-stage` contrast (`RP0` vs `RP1 JUTA`).

## Script Check (`SCRIPT.md` — Passed, Agent-Verified)

- **Spoken word count & budget:** `2,028` spoken Indonesian words across `6` chapters (`ch01`: 152, `ch02`: 342, `ch03`: 358, `ch04`: 524, `ch05`: 420, `ch06`: 232) and `108` scenes (`s01`–`s108`, including `5` silent `1.5 s` `split-shutter-bumper` chapter transitions), max `24` words/scene (`s54`, well inside `≤ 32` cap). Voice `a819cf68dbeb4a5a991954250bd5ab24` (`V3 · Pria Muda Jelas`) has no prior full production entry in `episode_qa.py --budget`; calibrated from board pilot `2.29 wps` / `2.35–2.45 wps` planned band (+ five `1.6 s` chapter pauses) → predicted `~835–895 s` (`13.9–14.9 min`), squarely inside `600–1,080 s` (`10–18 min`); will re-budget after measured Fish Audio synthesis.
- **First sentence:** `"Kenapa game gratis di HP kalian bisa mengalahkan pendapatan game sejuta rupiah?"` — `12` words (`~5.0 s` @ `2.4 wps`, inside `≤ 6.0 s`).
- **Paradox turn:** `"Kenapa ...? Padahal, lebih dari 95 persen pemainnya tidak pernah membayar sepeser pun."` (`s01`, `< 10 s`, inside `≤ 38.0 s`).
- **Pre-TTS script gate (`episode_qa.py --stage script`):** `status: passed`, `disclose: []`, `warnings: []` ([quality-gate-script.json](verification/quality-gate-script.json)). `hook-panel`: `74` (`STRONG`, weakest `STAKES`), `throat-clearing: 0`, `voice-guardrails: clean` (0 banned phrases, 0 `wont_claim`).
- **Cold-read check:** Passed — read sequentially without visual/metadata cues; every pronoun (`kalian`, `kita`, `mereka`, `ia`) and every technical/foreign concept (*Newzoo*, *arcade/ding-dong*, *beli putus*, *In-App Purchase*, *Whales/Dolphins/Minnows*, *likuiditas matchmaking*, *Pain of Paying*, *gachapon*, *Variable-Ratio Reinforcement*, *Pity*, *Battle Pass*, *Loss Aversion*, *kompu gacha*, *live-service*) resolves naturally from Indonesian speech alone.
- **Contract judged rules (script scope):**
  - `[pass] ear-test`: Continuous spoken narration resolves every entity, term, and pronoun without relying on screen labels.
  - `[pass] concrete-paradox-hook`: Opens directly on `RP0` vs `RP1 JUTA` anomaly without intros (`12` words / `5.0 s`), pivots on `Padahal` in Sentence 2, and lands the central `"Bagaimana harga nol rupiah..."` thesis question in `s08` right before `s09` bumper.
  - `[pass] therefore-but-pillar-escalation`: Rewinds to 1970s arcades & `$200M+` AAA fixed-price walls (`ch02`), then escalates causally through Whale Pyramid & Free Players as Product (`ch03`) → 3 Psychological Pricing Engines (`ch04`) → Friction-to-Pay, CPI `+30%`, Zero-Sum Time, Live-Service Shutdowns & Regulation (`ch05`).
  - `[pass] circular-formula-synthesis-outro`: `s97` explicitly echoes `s01`, `s103` delivers the 1-line formula (`Akses Rp0 + Tanpa Batas Atas = Mesin Ekonomi Dua Sisi`), and `s106`–`s108` close with one open debate question and zero subscribe/bell begging.

## Stage Log & Verification

- `brief`: complete (2026-12-06) — slug `ekonomi-game-gratis` claimed in Turso DB (`antigravity-aad41b3f`), contract snapshotted (`CONTRACT.json`, SHA-256 `c0bed4b3ad6fcc2d...`) and validated cleanly via `episode_qa.py --contract`.
- `research`: complete (2026-12-06) — primary industry, court-filing, academic, and regulatory sources verified in [SOURCES.md](SOURCES.md).
- `script`: complete (2026-12-06, agent-verified under active automation) — 5 hooks linted, top 3 recorded, Option 2 selected (`specificity-data`), 108-scene 6-chapter script drafted in [SCRIPT.md](SCRIPT.md) and passed `episode_qa.py --stage script` ([quality-gate-script.json](verification/quality-gate-script.json), `status: passed`, `0` warnings).
- `storyboard`: complete (2026-12-06, agent-verified under active automation) — initialized HyperFrames in `video/`, copied SIL OFL fonts (`Sora`, `Space Grotesk`) and 11 board SFX, pre-graded 7 verified Wikimedia Commons B&W editorial photos (`video/assets/photos/`), built 108-scene `video/STORYBOARD.md` + `video/assets/engine.js` (35 bespoke Bedah Sistem SVG renderers), passed `storyboard_lint.py --strict` (`0` errors, `0` warnings, `max_same_shot_run: 1`, `max_push_streak: 2`), visually inspected all 6 chapter sheets (`storyboard-ch01..06.png`) and resolved 12 typography/spacing overlaps, re-captured `108` stills + `3` hook poses + `206` frame poses (`storyboard.png` `3000×2702`, `317/317` images loaded, `0` console errors), and passed `episode_qa.py --stage storyboard` (`status: passed`, `disclose: []`).
- `audio`: complete (2026-12-06, agent-verified under active automation, `listening: agent`) — synthesized 6 continuous Indonesian chapters via `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, `tts_model: s3-pro-free`, voice `a819cf68dbeb4a5a991954250bd5ab24` (`V3 · Pria Muda Jelas`, resolved from `boards/bedah-sistem/AUDIO.json`), `chapter_pause_s: 1.65`; native playback caught one decimal misread in `ch01` (`201,6` → regenerated `ch01` only with `201 koma 6`, re-passed `episode_qa.py --stage script`, and re-listened cleanly); aligned all 6 chapters via `align_narration.py` (`ctc_wav2vec2_forced`) on Google Colab (`ce-gpu`) and stitched continuous master MP3 (`narration-ccb2b5922fb88441ee3e.mp3`, `929.67 s`, `2,030` words; measured hook S1 end `3.961 s <= 6.0 s`, hook turn `Padahal` `4.661 s <= 38.0 s`; 5 silent bumper gaps `1.97–2.05 s`); reconciled `video/timing.json` (`931.17 s` / `15.52 min` on 30 fps clock), `scenes_manifest.json`, `scenes_data.js`, `index.html`, `STORYBOARD.md` (passed `storyboard_lint.py --strict`), and generated sidecar `exports/ekonomi-game-gratis.srt` & `.vtt` (`416` cues); synthesized original 116 BPM multi-act Bedah Sistem underscore (`video/assets/bgm/bgm-ekonomi-game-gratis.wav`) with vocal-pocket EQ, voice-first ducking, 5 clean bumper dropouts, and `49` curated SFX cues (`video/sound_design.json`), mastered via two-pass linear FFmpeg loudnorm to `-14.00 LUFS`, `-3.33 dBTP`, `LRA 2.90 LU` (`video/audio/master-mix.wav`), and verified natively across 4 mix excerpts (`listening: agent`, zero syllable masking).
- `production`: complete (2026-12-06, agent-verified under active automation) — Pass 1 built all 108 scenes (`35` renderers), passed `npx hyperframes check --json` (`0/0`) and `dom_lint.py` (`0` G5 / `0` readcheck); Pass 2 resolved all 3 P0 blockers, 7 P1 items, P2 hygiene, `weakest_shot` rebuild (`s80`), and both `wow_upgrade`s (`37` bespoke renderers incl. `status-podium` on `s37` & `odds-reveal` on `s90`, true cross-scene `1.80s` split-shutter compositing, `0.22s` dark-flip vertical curtain veil, pixel-exact Canvas 2D Sora 800 headline highlight, optical drift eliminating static-frame tails, redesigned 3-word `exports/thumbnail.png`, and Pass-2 re-mastered `master-mix.wav` with `64` event-locked SFX cues at `-14.00 LUFS` / `-3.33 dBTP`). Re-passed `dom_lint.py` (`g5_fails: 0`, `readcheck_fails: 0`), `npx hyperframes check --json` (`0/0`), `storyboard_lint.py --strict` (`0/0`), and rebuilt `video/boards/storyboard.png` (`3000×2702`, `317/317` images, `0` errors).
- `verification`: complete (2026-12-06, `independent_review: subagent`, `listening: agent`) — Fresh-context Independent Film Jury Reviewer (`eef4cdf6ad726f66d6913be895fa025b`) issued Pass 2 verdict **`APPROVE FOR DELIVERY RENDER`** (`0` open P0s, `14/14` judged rules `[pass]`, all `7/7` rubric dimensions `>= 8.1/10`: `style_fidelity 8.6`, `concept_wow 8.4`, `motion_craft 8.2`, `design_typography 8.4`, `finish_texture 8.1`, `sound_sync 8.2`, `technical 8.8`; honest remaining `weakest_shot: s18`), recorded in [video/REVIEW.md](video/REVIEW.md) on composition SHA-256 `0fc4ca496eccec65b12b4ff4ac0fd8f147ee3c8d963240a8046ed70a55a31b06`. Passed `episode_qa.py --stage verification` (`status: passed`, `disclose: []`).
- `export`: complete (2026-12-06) — Rendered full `1920 × 1080 @ 30 fps` delivery video on Google Colab (`ce-cpu` High-RAM 8 vCPU, `--quality delivery --no-browser-gpu --workers 8`) in 4 exact integer-second chunks (`0–233s`, `233–466s`, `466–699s`, `699–931.1667s` = `27,935` exact frames), losslessly concatenated (`-c:v copy`) and muxed with continuous unbroken `master-mix.wav` (`AAC 192 kbps 48 kHz stereo`) into `exports/ekonomi-game-gratis.mp4` (`284 MB`, `931.19 s` / `15:31`, SHA-256 `baa4e297923161d71aded144eb27c9d46b3252d142bfa418faa4ad412bf54547`). Visually verified 6 decoded spot frames; passed `episode_qa.py --stage export` (`status: passed`, `disclose: []`; `max_static = 0.80 s <= 4.5 s`, `min_active_area = 8.13% >= 1.5%`, `hook_motion = 0.20 s <= 0.8 s`, `empty_frames = 0`, `-14.03 LUFS`, `-3.16 dBTP`). Colab runtime torn down immediately (`Active assignments: 0`).
- `content_package`: complete (2026-12-06) — Linted 10 Indonesian YouTube long-form titles via `package_lint.py` (`cover: "CUMA 2% BAYAR!"`, `youtube_long`), selected top 3 `100/100` zero-issue titles (recommended: *`Kenapa Game Gratis Lebih Untung dari Game Rp1 Juta?`*), generated 6 measured YouTube chapters (`00:00`–`13:51`), included 3-Query Search Test, primary citations, Wikimedia Commons CC/PD credits, and exact delivery metadata in [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md). Passed `episode_qa.py --stage package` (`status: passed`, `disclose: []`).
- `drive_upload`: complete (2026-12-06T21:34:05Z) — Uploaded all 5 verified deliverables (`exports/*` + `CONTENT_PACKAGE.md`) via `gdrive.py sync ekonomi-game-gratis` (`status: ok`, `uploaded: 5`, `updated: 0`, `skipped: 0`).

## Google Drive Deliverables Archive

- **Folder URL:** [bedah-sistem/ekonomi-game-gratis](https://drive.google.com/drive/folders/1h3w6QkkeF_puD3xb-yj3IcR7ad7Gm4EV)
- **Folder ID:** `1h3w6QkkeF_puD3xb-yj3IcR7ad7Gm4EV`
- **Remote Path:** `bedah-sistem/ekonomi-game-gratis`
- **Synced At (UTC):** `2026-12-06T21:34:05Z`

| File | Bytes | MD5 | Google Drive Link |
| --- | ---: | --- | --- |
| `ekonomi-game-gratis.mp4` | `297,550,596` | `28b16fa4f62461b8dab2e652e96d9587` | [View MP4](https://drive.google.com/file/d/13wry1YUhOcYc05ybi6JTaIhl-p-z8LDW/view?usp=drivesdk) |
| `thumbnail.png` | `298,041` | `212f53dbbfd3742049c36978e262123c` | [View Thumbnail](https://drive.google.com/file/d/1J8Rc_9MxPB8O5edg6Zeehj76ZsJ-dxEr/view?usp=drivesdk) |
| `ekonomi-game-gratis.srt` | `28,598` | `40f1d92370d5a52299c4c4d653ce9613` | [View SRT](https://drive.google.com/file/d/1DekfQ-yp_kQO01EFh9tmRy0dbQMo9edF/view?usp=drivesdk) |
| `ekonomi-game-gratis.vtt` | `28,606` | `1ee735e7d7b46e860aa1a876d357dd17` | [View VTT](https://drive.google.com/file/d/1KZzZ8IIstSArXPn8J_HcuFBlv21xbsMj/view?usp=drivesdk) |
| `CONTENT_PACKAGE.md` | `7,445` | `fb87b09a955cf2a27088395797f2866b` | [View Package](https://docs.google.com/document/d/1DtPIpbPOSpayXqR_wWmylnQp7PrJU7sK/edit?usp=drivesdk&ouid=105584617522021778164&rtpof=true&sd=true) |

