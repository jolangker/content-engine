# Lines of Power — Editorial Framework (`v2` draft · Hybrid Documentary)

## Audience and purpose

**Lines of Power** (`lines-of-power`) is an international, English-first (`lang: "en"`) horizontal long-form (`16:9`, `10–22.5 minutes`) historical documentary board combining disciplined geopolitical cartography with cinematic human-scale storytelling, primary-source archival craft, off-map systems analysis, and selective low-angle 3D battle dioramas.

- **Target audience (viewer portrait):** Globally minded English-speaking viewers (`18–54`) across North America, the UK, Europe, Australia, and international YouTube who watch *Epic History TV*, *Kings and Generals*, *RealLifeLore*, and `@Kingsmap`—smart, curious non-specialists who love understanding *how* empires rose and *why* they fractured, appreciate honesty when historians disagree, and want a 15–20 minute film that stays visually alive rather than staring at a static overhead map.
- **Intended audience experience:** Watching a cohesive historical documentary where every visual medium earns its screen time—living sculpted maps explain geography, borders, and strategic movement (~45% of runtime), while eye-level chiaroscuro cutaways, warm archival vellum chronicles, off-map system diagrams, and low-angle 3D battle dioramas bring human scale, institutional mechanics, primary sources, and decisive battlefield geometry vividly to life (~55% of runtime).

## Content pillars

Every episode belongs to one of three global pillars:

1. **Rise & Collapse of Empires:** Full-arc imperial biographies connecting geography, institutions, economy, and succession fractures *(e.g., Ottoman Empire `1299–1922`, Mongol Empire `1206–1368`, Roman Republic to Empire, Portuguese Maritime Empire, Majapahit & the Global Spice Web)*.
2. **Decisive Campaigns & Geographic Choke-Points:** Focused military and logistical campaigns where terrain, engineering, siegecraft, and alliances overturned numerical odds *(e.g., Fall of Constantinople `1453`, Hannibal's Alpine Campaign `218–202 BC`, Alexander's Campaign `334–323 BC`, Siege of Vienna `1683`)*.
3. **Where Modern Borders Came From:** Multi-century territorial and diplomatic transformations explaining present-day frontiers and maritime corridors *(e.g., Partition of Africa `1884–1914`, Remaking of the Middle East `1914–1923`, Post-1918 European Settlement)*.

## Six-act causal structure (with Hybrid 50/50 staging)

Every episode runs as **one continuous chronological story** organized into six recurring causal acts, deliberately alternating between cartographic and non-cartographic worlds:

| Act | Target Share | Story Job & Hybrid Visual Staging |
| --- | --- | --- |
| **Act I — Paradox Hook & Dual Thesis** | `~6–8%` (`00:00–00:55`) | Open directly on the empire's peak `macro-map` or decisive crisis moment, rapidly cut to a human-scale `painterly-cutaway` contrast, pose the **dual causal question** (*how it expanded/won* + *why it fell/shifted*), and roll the chronometer back to the starting baseline. |
| **Act II — Baseline, Geography & Institutional System** | `~14–16%` (`00:55–03:20`) | Anchor the geographic bottleneck (blocked sea, mountain pass, frontier) on `theater-map`, then leave the map immediately for a **Warm Vellum `system-diagram`** or **`chronicle-plate`** explaining the society's starting economy, military structure, or political rules before expansion begins. |
| **Act III — Breakthrough Wave, Mechanics & Eyewitness Evidence** | `~24–28%` (`03:20–07:45`) | Alternate `theater-map` campaign vectors with `painterly-cutaway` scenes (armies, cities, fleets), at least one **`system-diagram`** explaining the operational advantage (e.g., horse logistics, naval design, siege artillery), and a Warm Vellum **`chronicle-plate`** grounding the turning point in a primary source. |
| **Act IV — Climax Duel, Hero 3D Battle & Peak Reach** | `~22–26%` (`07:45–11:45`) | Stage the decisive matchup via **Smoked-Glass `duel-overlay`**, plunge into a **low-angle `diorama-3d`** hero battle sequence (`1–2` flagship 3D sets per episode, filmed across `3–4` distinct angles) explaining *how* terrain and fortifications decided the fight, then pull back to peak `macro-map` reach while exposing the hidden structural cost. |
| **Act V — Shock, Structural Crack & Collapse / Reversal** | `~16–20%` (`11:45–14:45`) | Never trap Act V in consecutive map pans: pair `theater-map` border fractures with an **Obsidian Desk `system-diagram`** (succession split, fiscal inflation, alliance collapse), a human-scale `painterly-cutaway` of the shock (epidemic, rebellion, storm, siege), and a Warm Vellum **`chronicle-plate`** from the collapsing era. |
| **Act VI — Numbered `1–2–3` Causal Synthesis & Circular Bookend** | `~8–10%` (`14:45–16:30+`) | Stamp **three (or four) numbered gold-rimmed medallions (`1`, `2`, `3`)** onto `macro-map` to lock the structural explanation visually, intercut briefly with visual callbacks, and close with a **circular geographic bookend** returning to the opening strait, river, or city—followed optionally by one genuine historical judgment question, never a hard "like and subscribe" pitch. |

## Hybrid visual pacing and off-map discipline

To eliminate long-form map fatigue while preserving geographic clarity, every storyboard and film obeys four structural pacing rules:

1. **Overhead map ceiling (`<= 50%`):** Pure overhead map views (`macro-map` + `theater-map` combined) must stay at or below **`50%`** of total episode runtime.
2. **Maximum 3-scene overhead map streak:** Counting `macro-map` and `theater-map` as a single visual family, no episode may run more than **3 consecutive overhead map scenes** (`~35–45 s`) without switching to an off-map mode (`painterly-cutaway`, `chronicle-plate`, `system-diagram`, or `diorama-3d`). Same-label streak cap in `CONTRACT.json` is **`storyboard.max_same_shot_run: 2`**.
3. **Non-geographic beats stay off the map:** Whenever narration explains military organization (*tumen*, legions, Janissaries), logistics ratios, economic/fiscal collapse, dynastic succession rules (*kurultai*, civil wars), engineering mechanisms, or primary-source eyewitness accounts, stage the beat on **`system-diagram`** or **`chronicle-plate`**—never as floating badges over a map.
4. **Tonal and perspective rhythm:** Every middle act (Acts II–V) must include at least **one Warm Archival Vellum tonal break** (`#ECE2CC`) to rest the viewer's eyes from dark obsidian canvases, and every episode must deploy **both** eye-level `painterly-cutaway` scenes (`~20–25%`) and at least **one selective low-angle `diorama-3d` battle set** (`~8–10%`).

## Hook, duration, and pace

- **First sentence (`<= 4.5 s`):** Name the exact date/era, place, or empire visible on Frame `0` immediately (*"In 1453, the triple walls of Constantinople had stopped every invader for a thousand years."*).
- **Dual thesis turn (`<= 42.0 s`, hinge markers: `but`, `yet`, `however`, `how`, `why`):** Contrast peak scale or apparent invincibility against humble origins or sudden collapse, posing both halves of the historical question before rewinding the chronometer.
- **Master duration:** `600–1,350 seconds` (`10.0–22.5 minutes`) at `1.0×` (`1920 × 1080 @ 30 fps`).
- **Scene count:** `60–130 scenes` (typical shot length `7–12 s`, with internal visual reads—route growth, ink highlight, camera move, 3D trajectory, or stat reveal—landing every `<= 4.5 s`).
- **Word budget:** `1,400–3,300 spoken English words` at **`2.30–2.55 wps`** (`138–153 wpm`), capped at `<= 38 words` per scene, with `1.4–1.8 s` silent breaths at major act boundaries.

## Epistemic rigor and sourcing

Credibility is built into the visual language—especially through Warm Vellum `chronicle-plate` quotes and `JetBrains Mono` telemetry ranges:

1. **Zero invented drama:** Every date, treaty, border shift, siege dimension, quote, and casualty range in `SCRIPT.md` must trace to verified primary chronicles, peer-reviewed scholarship, or authoritative datasets in `SOURCES.md`.
2. **Disputed figures shown as ranges:** State scholarly uncertainty in speech and display it on screen with `≈`, `–`, or `+` (`≈ 60 000 – 80 000`, `≈ 7 000 – 8 000`, `40 000+`).
3. **Visual provenance:** Base historical borders on documented historical atlases / `Cliopatria` (*Seshat*, CC BY 4.0) and coastlines on `Natural Earth` (CC0). Credit museum paintings, engravings, and CC BY 4.0 music cleanly in `CONTENT_PACKAGE.md`, and mark synthetic cutaways discreetly (`[ILLUSTRATED RECONSTRUCTION]`).
4. **Transparent YouTube packaging (`CONTENT_PACKAGE.md`):** Structure descriptions around four sections: *What You'll Learn*, *Honestly, On the Disputed Points*, *Primary & Cartographic Sources*, and *Chapters*.

## Voice anchors and spoken English craft

1. **Viewer portrait:** A smart, curious global YouTube viewer watching at 1080p on TV, laptop, or tablet who enjoys serious history told with physical clarity and zero clickbait.
2. **Spoken exemplars:**
   - *"In 1683, the Ottoman Empire locked three continents from the gates of Vienna to the Persian Gulf. Yet in 1299, it began as one frontier principality squeezed beside the triple walls of Constantinople."*
   - *"Nicolò Barbaro, watching from a Venetian galley inside the harbor, recorded that a single stone shot shattered seven feet of solid masonry. Because the walls could no longer be repaired overnight, Mehmed turned a thousand-year fortress into a math problem."*
   - *"Mongol law had no automatic father-to-son crown. Whenever a Great Khan died, princes across Eurasia had to ride home to an assembly called a kurultai—which meant every succession paused the army and invited civil war."*
3. **Words never used (`banned_phrases`):** `hey guys`, `welcome back to`, `in today's video`, `before we dive in`, `smash that like button`, `don't forget to subscribe`, `game-changer`, `mind-blowing`.
4. **Signature phrasing (`signature_phrases`):** Explicit causal hinges (`because`, `which meant`, `yet`) and concrete physical nouns (*limestone bastion, bronze bombard, iron harbor chain, wild grass, ox-drawn wagon, silver ledger*). Introduce unfamiliar institutional terms once in plain English before using the term.
5. **Claim red lines (`wont_claim`):** Never claim an `exact casualty count` for pre-modern battles, never assert `historians universally agree` on contested motives, and never claim a disputed demographic figure is `proved beyond doubt`.

## Multi-chapter narration and global master

- **Clean visual master:** Zero burned-in spoken captions (`captions.region: null`); export synchronized English `.srt` / `.vtt` sidecar subtitles from measured Wav2Vec2 CTC timings.
- **Chapter-segmented synthesis:** Long-form episodes synthesize across 6 act chapters (`ch01`–`ch06`) via Fish Audio `Documentary (UK)` (`s3-pro-free`), cached by SHA-256 and stitched with `1.5–1.7 s` chapter breaths under the board's voice-first LUFS mixing standard (`VO -14.5 LUFS`, `BGM -37.0 LUFS` ducked, `>= 20 dB` net VO headroom).
- **YouTube packaging & 3-slot Test & Compare thumbnails:** Package every episode for `youtube_long` (`<= 100` char causal/curiosity title, full act chapters, and clean English sidecar `.srt`/`.vtt`) alongside **3 distinct `1280 × 720` high-CTR thumbnails** (`exports/thumbnail.png` Option A Chiaroscuro Split primary + `exports/thumbnail-b.png` Option B Cinema Poster + `exports/thumbnail-c.png` Option C Warm Vellum Pattern-Interrupt, with Option D 3D Diorama available as a siege/fortification swap). Cover copy stays strictly `<= 4` words and creates a curiosity, stakes, or ratio gap rather than repeating the episode title verbatim.
