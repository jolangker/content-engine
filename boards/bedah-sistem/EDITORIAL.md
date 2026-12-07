# Bedah Sistem — Reusable Editorial Framework (v2)

## Purpose, niche, and audience experience

**Bedah Sistem** is a long-form (`10–18 minute`, `16:9`) Indonesian analytical video essay channel that unpacks hidden incentives, economic traps, and structural mechanics behind everyday paradoxes. Instead of reporting surface news, lecturing abstract theory, or walking through static PowerPoint slides, every episode drops the viewer straight into one unmistakable real-world puzzle (*"Kenapa dua minimarket raksasa selalu buka bersebelahan?"*, *"Kenapa menambah jalur tol justru sering bikin macet makin parah?"*, *"Kenapa game gratis mengalahkan pendapatan game Rp1 juta?"*) and systematically peels back the underlying mechanism layer by layer like a sleek investigative mini-documentary.

- **Intended audience:** Curious Indonesian-speaking YouTube viewers (`18–38`, students, young professionals, founders, policy/tech/sports enthusiasts) who want smart, grounded, visually immersive explainers they enjoy watching start-to-finish.
- **Audience promise:** By the end of every episode, a seemingly absurd real-world phenomenon clicks into one crisp, memorable structural formula — leaving the viewer seeing familiar streets, brands, policies, and headlines through a sharper lens.
- **Destination accounts:** Managed separately in [ACCOUNTS.json](ACCOUNTS.json) (currently empty pending channel registration).

## Three content pillars

Episodes rotate across three evergreen systemic domains:

1. **Bisnis, Ritel & Model Ekonomi (*Business & Incentive Design*):** Pricing anomalies, platform subsidies, clustering (Hotelling's Law), luxury scarcity, subscription traps, supply-chain monopolies, and unexpected business turnarounds.
2. **Kota, Infrastruktur & Fenomena Publik (*Cities, Mobility & Public Systems*):** Induced highway demand (Braess/Downs-Thomson paradoxes), housing/zoning bottlenecks, transit economics, energy grids, tourism carrying capacity, and urban logistics.
3. **Ekonomi Olahraga, Game & Pop-Culture (*Sports, Gaming & Attention Markets*):** Transfer-market inflation, league attendance collapse, gacha/free-to-play monetization loops, concert ticketing monopolies, and streaming/algorithm attention wars.

## Duration, rhythmic contrast, and pacing (v2)

Grounded in the five measured `@WeAreBigAStory` long-form benchmarks (`675.9–958.2 s`, `1,752–2,367` words, `2.27–2.63 wps`, `119–166` visual segments) and upgraded in **v2** to eliminate flat, uniform pacing across 10–18 minutes:

- **Runtime window:** `600–1,080 s` (`10–18 minutes`) at `1920 × 1080 @ 30 fps`, `1.0×` native delivery speed.
- **Spoken length & pace:** `1,500–2,700` Indonesian spoken words delivered at a calm, authoritative `2.20–2.65 wps` (`~132–159 wpm`), punctuated by intentional breath beats (`0.35–0.55 s`) and dramatic pre-twist silences (`1.5–2.5 s`).
- **Visual density & tempo contrast:** `90–185` discrete visual beats (`max_words_per_scene: 32`, `max_same_shot_run: 3`). Deliberately alternate **high-tempo bursts** (2–3 cut archival montages and desk whip-pans at `1.5–3.0 s` per cut) with **deliberate analytical holds** (5–8 s 3D diorama orbits and ink-curve builds) so visual rhythm breathes rather than ticking at one flat cadence.
- **Clean global visual master:** Zero burned-in subtitles on the rendered `16:9` MP4 (`captions.region: null`); timed Indonesian/English subtitles ship separately as sidecar `.srt` / `.vtt`.

## Five-act systemic paradox spine

Every episode follows one disciplined, tension-preserving narrative skeleton paired with intentional medium shifts from [frame.md](frame.md):

### Act 1 — Concrete Paradox Hook (`0:00–0:55`)
- **First sentence (`≤ 6.0 s`):** Open directly on `cinema-fullbleed` B&W imagery (or a concrete physical anomaly) without channel intros, `"Halo guys balik lagi..."`, or abstract textbook definitions.
- **First turn / paradox hinge (`≤ 38.0 s`):** Pivot into the counter-intuitive twist using a spoken Indonesian hinge marker (`tapi`, `padahal`, `kenapa`, `masalahnya`, `anehnya`, `justru`), using the signature **photo-to-desk pull-back match-cut** to land evidence on the physical `editorial-desk`.
- **Central thesis question:** Land one sharp `"Kenapa ...?"` / `"Bagaimana ...?"` question right before the Act 1→2 transition.

### Signature Transition — Cold Silence Drop & Split-Shutter Bumper (`~0:45–1:15`, `1.3–1.8 s`)
- Drop the Act 1 underscore into clean musical silence, snap the live-composited dual `#A3E635` `split-shutter-bumper` over `#09090B` chapter typography, and open cleanly onto the next mood and medium.

### Act 2 — System Baseline / Historical Rewind (`~1.5–2.5 min`)
- Step back (`"Kita mundur sebentar..."` / `"Untuk paham kenapa ini terjadi, lihat dulu cara normalnya..."`) combining `cinema-fullbleed` archival montages with `editorial-desk` clippings to anchor how the system *used* to work before breaking it.

### Act 3–4 — Escalating Structural Pillars (`3–5 Pillars`, `~6–11 min`, `~2–3 min` each)
- Build causal momentum strictly through **Therefore / But** hinges (`"Akibatnya..."`, `"Masuk akal, tapi ada satu jebakan..."`, `"Masalahnya belum berhenti di situ..."`) — never a disconnected numbered listicle.
- Pair **one hard verified evidence artifact** (`editorial-desk` / `ink-data-sheet`) with **one real-world case study** (`cinema-fullbleed`) and anchor every major systemic mechanism with a dedicated **`diorama-3d` tentpole** (`4–8` per episode) so viewers *see* the mechanism in physical space rather than reading bullet points.
- Reserve `dark-flip-spotlight` (`#09090B` + `#A3E635` + brief cold silence drop) strictly for the sharpest reversal or counter-intuitive reveal in each pillar.

### Act 5 — Circular Formula Synthesis & Open Discussion Outro (`last ~60–90 s`)
- **Circular bookend:** Return explicitly to the opening real-world puzzle (`cinema-fullbleed` or 3D callback) and resolve it using the model built across Acts 2–4.
- **One-line conceptual formula:** Distill the mechanism into one memorable tactile formula (`A − B = C`, e.g., `Trafik Terbukti − Biaya Riset = Magnet Pembeli` or `Akses Rp0 + Tanpa Batas Atas = Mesin Ekonomi Dua Sisi`).
- **Casual discussion prompt (zero hard-sell):** Close with one genuinely debatable question (`"Menurut kalian, sistem seperti ini lebih banyak untungnya buat konsumen atau justru merugikan? Tulis di komentar."`) plus subtle channel handle cue when configured in [ACCOUNTS.json](ACCOUNTS.json) — zero subscribe/bell begging.

## Transfer test (unified v2 multi-medium flow)

Illustrative episode map showing how the 5-act spine and v2 unified mediums unfold on *Kenapa 2 Minimarket Besar Selalu Buka Bersebelahan?* (`~12:00`, illustrative figures):

| Act & timing | Narrative beat | Primary medium & transition | Audio mood |
| --- | --- | --- | --- |
| `0:00–0:50` Act 1 Hook | Paradox: two rival chains open `< 15 m` apart instead of splitting the city | `cinema-fullbleed` dusk storefront + depth-masked `SEBELAHAN` → **photo-to-desk pull-back** into `editorial-desk` `< 15 METER` clipping | Mood 1: Investigative Cinema Pulse |
| `0:50–0:52` Transition | Chapter lock: `HUKUM HOTELLING` | Live cross-scene `split-shutter-bumper` | **Cold silence drop** + impact sting |
| `0:52–2:45` Act 2 Baseline | Planner's ideal: 25% / 75% spaced city grid vs real-world rent pressure | `diorama-3d` ideal spaced street → `editorial-desk` zoning & foot-traffic clippings | Mood 2: Tactile Evidence Drive |
| `2:45–5:10` Pillar 1 | Free-riding validated traffic (`Rp420 Jt` survey vs `Rp95 Jt` piggyback — `4.4×` cheaper) | Desk whip-pan to `ink-data-sheet` live payback curve (`14 vs 38 Bulan`) + `cinema-fullbleed` street montage | Mood 2: Tactile Evidence Drive |
| `5:10–8:00` Pillar 2 | Hotelling's Equilibrium Trap: moving away forfeits the center (`35%` vs `50%+`) | `diorama-3d` orbiting boulevard showing both storefronts sliding to center → **studio light-down** into `dark-flip-spotlight` | **Cold silence drop** → Mood 3: Spatial Resolution |
| `8:00–10:40` Pillar 3 | Beyond retail: gas stations, coffee streets, fast-food corners, even political platforms | Rapid `cinema-fullbleed` 3-cut split-screen montage + `editorial-desk` annotated map clippings | Mood 2 → Mood 3 build |
| `10:40–12:00` Act 5 Outro | Circular storefront callback + `Trafik Terbukti − Biaya Riset = Magnet Pembeli` + open comment debate | `dark-flip-spotlight` synthesis lockup + `cinema-fullbleed` dusk callback | Mood 3: Reflective Resolution fade |

## Voice identity & five spoken anchors

- **Viewer portrait:** One sharp, curious 26-year-old Indonesian viewer unwinding on YouTube after work — skeptical of clickbait hype, impatient with textbook lectures, and delighted when an everyday puzzle suddenly makes structural sense.
- **Spoken register:** Natural, intelligent conversational Indonesian (`kita` / `kalian`), like a thoughtful investigative friend sketching on a café napkin — never stiff TV news anchoring, never hyperactive TikTok yelling, never preachy self-help slogans. Sparing dry deadpan humor (`1–2` understated moments per act) keeps long essays human.
- **Real spoken exemplars:**
  1. *Hook & hinge:* `"Kenapa dua minimarket besar selalu buka bersebelahan? Padahal mereka berebut pembeli yang sama. Tapi riset lokasi sendiri habis ratusan juta, sedangkan menempel lawan jauh lebih hemat."`
  2. *Baseline rewind:* `"Kita mundur sebentar. Di atas kertas, cara paling masuk akal buat dua pesaing jelas membagi kota jadi dua — satu di ujung barat, satu di ujung timur."`
  3. *Causal escalation:* `"Masuk akal di awal. Masalahnya, begitu satu pemain menggeser gerainya selangkah saja ke tengah, seluruh keseimbangan itu langsung runtuh."`
- **Banned phrases (`banned_phrases`):** `"halo guys"`, `"balik lagi di channel"`, `"di video kali ini"`, `"sebelum kita mulai"`, `"jangan lupa subscribe"`, `"aktifkan lonceng"`, `"game-changer"`, `"mind-blowing"`, `"wajib tahu"`.
- **Signature connectors (`signature_phrases`):** `"Kita mundur sebentar"`, `"Akibatnya"`, `"Masalahnya"`, `"Padahal"`.
- **Claim red lines (`wont_claim`):** `"pasti kaya"`, `"dijamin sukses"`, `"rahasia terlarang"`.

## Epistemic rigor & sourcing

- Every factual figure, historical year, regulatory rule, or financial metric used in an actual episode must be verified from primary or authoritative secondary sources in `SOURCES.md` during production (BPS, BI, World Bank, court filings, peer-reviewed papers, audited annual reports, investigative journalism).
- Illustrative figures used on the style board or motion preview (`Rp420 Jt` vs `Rp95 Jt`, `4.4x`, `14 vs 38 Bulan`, `35% vs 50%+`, `+41%`) are **board proxies only** and must never be recycled as verified episode statistics.
- When real-world numbers are estimates or ranges, qualify them transparently in both narration (`"sekitar"`, `"diperkirakan"`, `"rentang"`) and on screen (`≈`, `–`, `+`).
- Attribute standout reports, papers, or archival photos clearly in narration and/or closing package credits.

## Audio and dynamic sound rules (v2)

- **Narration (`use`):** Single steady Indonesian investigative baritone voice ([AUDIO.json](AUDIO.json): Fish Audio `s3-pro-free`, `V3 · Pria Muda Jelas`, chapter-segmented `chapters` for `10–18 min` scripts preserving `~1.6 s` chapter breath).
- **Reusable 7-track royalty-free BGM pool (`use`, `30m 27s` total in [assets/bgm/](assets/bgm/), Incompetech CC BY 4.0):** Never run one uniform beat loop for 15 minutes. Shift purposefully across the curated real-instrument tracks (*Half Mystery*, *Backed Vibes Clean*, *Thinking Music*, *The Complex*, *Night Vigil*, *Chill Wave*, *Deliberate Thought*), pre-normalizing VO (`-14.5 LUFS`) and each BGM segment (`-33` to `-36 LUFS`) with vocal-pocket EQ + sidechain ducking (`VO - BGM_ducked >= 19 dB`), and mandatory **`1.5–2.5 s` cold silence drops** on every `split-shutter-bumper` and ahead of key plot twists. Include the Kevin MacLeod CC BY 4.0 credit block from [assets/sfx/CREDITS.md](assets/sfx/CREDITS.md) in every episode's `CONTENT_PACKAGE.md`.
- **Medium-matched physical foley SFX (`use`, 19 cues in [assets/sfx/](assets/sfx/)):** Combine the 8 audited Openverse/Freesound CC0 physical foley recordings (`camera-shutter`, `projector-click`, `paper-slide`, `paper-tear`, `marker-stroke`, `stamp-thud`, `mech-lock`, `wood-settle`) with the 11 Pixabay/`media-use` transition cues locked strictly to visible actions. Zero cartoon boings, meme airhorns, or syllable-masking hits.
