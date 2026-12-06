# Bedah Sistem — Reusable Editorial Framework

## Purpose, niche, and audience experience

**Bedah Sistem** is a long-form (`10–18 minute`, `16:9`) Indonesian analytical video essay channel that unpacks hidden incentives, economic traps, and structural mechanics behind everyday paradoxes. Instead of reporting surface news or lecturing abstract theory, every episode starts with one observable puzzle the viewer immediately recognizes (*"Kenapa dua minimarket raksasa selalu buka bersebelahan?"*, *"Kenapa menambah jalur tol justru sering bikin macet makin parah?"*, *"Kenapa klub sepak bola rela membayar €100 juta untuk pemain 19 tahun yang belum teruji?"*) and systematically peels back the underlying system layer by layer.

- **Intended audience:** Curious Indonesian-speaking YouTube viewers (`18–38`, students, young professionals, business/policy/tech/sports enthusiasts) who enjoy smart, conversational, data-backed explainers they can watch start-to-finish like a mini-documentary.
- **Audience promise:** By the end of every episode, a seemingly absurd real-world phenomenon clicks into one crisp, memorable structural formula — leaving the viewer seeing familiar streets, brands, policies, and headlines through a sharper lens.
- **Destination accounts:** Managed separately in [ACCOUNTS.json](ACCOUNTS.json) (currently empty pending channel registration).

## Three content pillars

Episodes rotate across three evergreen systemic domains so the channel never runs dry of high-curiosity Indonesian and global topics:

1. **Bisnis, Ritel & Model Ekonomi (*Business & Incentive Design*):** Pricing anomalies, platform subsidies, clustering (Hotelling's Law), luxury scarcity, subscription traps, supply-chain monopolies, and unexpected turnaround models.
2. **Kota, Infrastruktur & Fenomena Publik (*Cities, Mobility & Public Systems*):** Induced highway demand (Braess/Downs-Thomson paradoxes), housing/zoning bottlenecks, transit economics, energy grids, tourism carrying capacity, and urban logistics.
3. **Ekonomi Olahraga, Game & Pop-Culture (*Sports, Gaming & Attention Markets*):** Transfer-market inflation, league attendance collapse, gacha/free-to-play monetization loops, concert ticketing monopolies, and streaming/algorithm attention wars.

## Duration and pace

Grounded in the five measured `@WeAreBigAStory` long-form benchmarks (`675.9–958.2 s`, `1,752–2,367` words, `2.27–2.63 wps`, `119–166` visual segments at `5.68–5.87 s/segment`):

- **Runtime window:** `600–1,080 s` (`10–18 minutes`) at `1920 × 1080 @ 30 fps`, `1.0×` native delivery speed.
- **Spoken length & pace:** `1,500–2,700` Indonesian spoken words delivered at a calm, authoritative `2.20–2.65 wps` (`~132–159 wpm`).
- **Visual density:** `90–185` discrete visual beats (`~5.5–7.5 s` average scene/beat cadence; maximum `32` spoken words per single static visual beat before a reveal, cutaway, or angle change).
- **Clean global visual master:** Zero burned-in subtitles on the rendered `16:9` MP4 (`captions.region: null`); timed Indonesian/English subtitles ship as sidecar `.srt` / `.vtt`.

## Five-act systemic paradox spine

Every episode follows one disciplined, tension-preserving narrative skeleton inherited from the reference beat maps:

### Act 1 — Concrete Paradox Hook (`0:00–0:55`)
- **First sentence (`≤ 6.0 s`):** Drop directly into an unmistakable concrete anomaly, ratio, or real-world scene — zero channel intros, zero `"Halo guys balik lagi..."`, zero abstract definitions.
- **First turn / paradox hinge (`≤ 38.0 s`):** Introduce the counter-intuitive twist using a spoken Indonesian hinge marker (`tapi`, `padahal`, `kenapa`, `masalahnya`, `anehnya`, `justru`) that exposes why the obvious explanation fails.
- **Central thesis question:** Land on one clean, sharp question (`"Kenapa ...?"` / `"Bagaimana ...?"`) right before the Act 1→2 transition.

### Signature Transition — Split-Shutter Bumper (`~0:45–1:15`, `1.3–1.8 s`)
- Execute the board's original `split-shutter-bumper` (dual `#A3E635` lime shutters snapping over a `#09090B` chapter title band) as the BGM drops out with a crisp sting and re-enters fresh for Act 2.

### Act 2 — System Baseline / Historical Rewind (`~1.5–2.5 min`)
- Step back (`"Kita mundur sebentar..."` / `"Untuk paham kenapa ini terjadi, lihat dulu cara normalnya..."`) to show how the system *used* to work or how a rational observer expects it to work — giving the audience a concrete benchmark before breaking it.

### Act 3–4 — Escalating Structural Pillars (`3–5 Pillars`, `~6–11 min`, `~2–3 min` each)
- Build causal momentum strictly through **Therefore / But** hinges (`"Akibatnya..."`, `"Masuk akal, tapi ada satu jebakan..."`, `"Masalahnya belum berhenti di situ..."`) — never a flat numbered listicle of disconnected points.
- Each pillar must pair **one hard data artifact** (chart, ratio, timeline, or spatial map) with **one real-world case study or consequence**, and close by exposing the deeper tension that forces the next pillar.
- Reserve `dark-flip-contrast` (`#09090B` + `#A3E635`) for the sharpest reversal or counter-intuitive reveal in each pillar so the `70 / 20 / 10` visual balance holds across the entire runtime.

### Act 5 — Circular Formula Synthesis & Open Discussion Outro (`last ~60–90 s`)
- **Circular bookend:** Return explicitly to the opening paradox and answer it using the system model built across Acts 2–4.
- **One-line conceptual formula:** Distill the entire essay into one memorable visual equation or contrast (`A − B = C`, e.g., `Trafik Terbukti − Biaya Riset = Magnet Pembeli` or `Kapasitas Tambahan + Insentif Tetap = Macet Baru`).
- **Casual discussion prompt (zero hard-sell):** Ask viewers one genuinely debatable question (`"Menurut kalian, sistem seperti ini lebih banyak untungnya buat konsumen atau justru merugikan? Tulis di komentar."`) and close cleanly with the channel handle cue (`@handle` when configured in `ACCOUNTS.json`) without aggressive subscribe/bell begging.

## Transfer test (reference grammar applied to a new non-football topic)

Illustrative transfer proving the 5-act spine and cadence translate cleanly from `@WeAreBigAStory` (`V2 · Como`, `12:15`) to an original **Bedah Sistem** business/urban episode (*Kenapa 2 Minimarket Besar Selalu Buka Bersebelahan?*, target `~12:00`):

| Reference V2 (`Como`, `12:15`) | Planned Bedah Sistem transfer (`~12:00`, illustrative) | Planned timing | Stage modes used |
| --- | --- | --- | --- |
| `0:00–0:51` Paradox: Hartono bought bankrupt Serie D club €850k → Serie A in 5 yrs | Paradox: Two rival chains open 15 meters apart instead of splitting the city; why fight head-to-head? | `0:00–0:50` | `paradox-stage` + `bw-cutout-synthesis` |
| `0:51–0:54` Red brand bumper + fresh BGM | Signature B3 `#A3E635`/`#09090B` `split-shutter-bumper` (`HUKUM HOTELLING`) + BGM reset | `0:50–0:52` | `split-shutter-bumper` |
| `0:54–2:57` Rewind: 1907 origin, 2004 & 2017 bankruptcies baseline | Baseline: How a planner *thinks* stores should space out (optimal 25%/75% customer walk time) | `0:52–2:45` | `system-mechanism` + `data-breakdown` |
| `2:57–4:45` Pillar 1: Accidental purchase & FIGC rule pivot | Pillar 1: Free-riding location research (`Rp420 Jt` vs `Rp95 Jt` — 4.4× cheaper to copy validated traffic) | `2:45–5:10` | `data-breakdown` + `bw-cutout-synthesis` |
| `4:45–7:22` Pillar 2: Hidden Lake Como tourism asset & Disney model | Pillar 2: Hotelling's Beach Game (`35%` vs `50%+` dark-flip equilibrium trap; moving away means losing center) | `5:10–8:00` | `dark-flip-contrast` + `system-mechanism` |
| `7:22–10:09` Pillar 3: Sporting proof (Dennis Wise + Moneyball) | Pillar 3: Real-world clustering beyond retail (SPBU, coffee streets, fast-food corners, even political platforms) | `8:00–10:40` | `bw-cutout-synthesis` + `data-breakdown` |
| `10:09–12:15` Formula synthesis (`brand yang punya klub`) + discussion outro | Circular callback + 1-formula synthesis (`Trafik Terbukti − Biaya Riset = Magnet Pembeli`) + open comment prompt | `10:40–12:00` | `bw-cutout-synthesis` + `paradox-stage` |

## Voice, Indonesian register, and epistemic rigor

- **Spoken register:** Natural, intelligent conversational Indonesian (`kita` / `kalian`), sounding like a sharp friend explaining a fascinating mechanism over coffee — never stiff TV news anchoring, never hyperactive TikTok shouting, never preachy motivational slogans.
- **Deadpan dry humor (sparingly):** One or two understated wry observations per act keep long essays human and relatable without turning the video into meme-slop.
- **Epistemic rigor & sourcing:**
  - Every factual figure, historical year, regulatory rule, or financial metric used in an actual episode must be verified from primary or authoritative secondary sources in `SOURCES.md` during production (BPS, BI, World Bank, academic papers, audited annual reports, investigative journalism).
  - Illustrative figures used on the style board or pilot (such as `Rp420 Jt` vs `Rp95 Jt` location research comparison) are board proxies only and must never be recycled as verified episode claims.
  - When real-world numbers are estimates or ranges, qualify them transparently both in narration (`"sekitar"`, `"diperkirakan"`, `"rentang"`) and on screen (`≈`, `–`, `+`).
  - Attribute standout source reports, studies, or interviews clearly in narration and/or a crisp closing credit note.

## Audio and sound rules

- **Narration (`use`):** Single steady Indonesian baritone/warm-neutral voice (`narration.py`, chapter-segmented `chapters` for `10–18 min` scripts so every act stays cleanly inside TTS caps and preserves natural `~1.5 s` chapter breath).
- **BGM (`use`):** Continuous, understated modern editorial/investigative instrumental bed (`105–132 BPM`, marimba/pizzicato/rhodes/upright bass/light brush groove) smoothly ducked under speech, breaking cleanly on every `split-shutter-bumper`.
- **SFX (`use`):** Restrained, crisp UI/editorial cues locked strictly to visible graphic motions (bar growth clicks, tilted lime badge pops, card slide swooshes, bumper snap sting). Never use loud cartoon boings, meme airhorns, or effects that overlap spoken keywords.
