# Sejarah Nyeleneh — Editorial Framework v1

Reusable editorial direction for **Sejarah Nyeleneh** (`boards/sejarah-nyeleneh`). Governs content scope, audience experience, topic selection, narrative structure, spoken Indonesian craft, historical verification standards, and clean-frame endings across all episodes. Visual architecture and technical shaders live in [frame.md](frame.md); checkable gate limits live in [CONTRACT.json](CONTRACT.json).

---

## Purpose and audience

- **Audience:** Indonesian-speaking short-form viewers (YouTube Shorts, Instagram Reels, TikTok, Facebook Reels) who enjoy smart, fast, visually witty true-story entertainment—curious adults and students who skip dry textbook history but eagerly share unbelievable real events (*"kok bisa kejadian beneran?!"*).
- **Intended viewer experience:** Delightful disbelief from second zero, escalating comedic momentum through literal visual gags, a sharp "aha!" moment explaining *why* the real event unfolded that way, and a memorable ironic closing punchline worth sending to a friend.
- **Language & market:** Natural conversational **Bahasa Indonesia** (`lang: "id"`). Foreign historical names, places, and institutions are pronounced naturally and explained immediately through context without academic footnotes.
- **Destination accounts:** Maintained independently in [ACCOUNTS.json](ACCOUNTS.json) (currently undecided / empty).

---

## Pillars and topic selection

Every episode adapts one **verified real historical event or absurd true incident** across global and Nusantara/Southeast Asian history. Four recurring pillars keep the feed varied without drifting off identity:

1. **Perang & Blunder Militer Konyol (*Absurd Wars & Military Blunders*):** Real conflicts triggered by trivial objects, botched ambushes, miscommunication, or outsmarted armies (global and Nusantara).
2. **Eksperimen, Proyek & Kebijakan Aneh (*Bizarre Projects & Backfiring Policies*):** Official government plans, engineering gambles, bounties, or scientific stunts whose unintended consequences spiraled hilariously (e.g., perverse-incentive bounties, eccentric inventions, logistical fiascos).
3. **Sengketa, Diplomasi & Hukum Nyeleneh (*Weird Disputes, Borders & Diplomacy*):** Real border standoffs, royal eccentricities, bizarre court trials, or trade disputes where tiny rules triggered massive reactions.
4. **Kisah Nyata Nusantara & Dunia yang Terdengar Bohong (*Unbelievable Nusantara & World True Stories*):** Lesser-known true historical episodes from Indonesia/Archipelago trade, kingdoms, colonial quirks, and global archives that sound fictional until verified.

### Topic selection litmus test (all 4 required)

Before approving an episode topic, confirm:

1. **Instant absurdity hook:** The premise can be summarized in one punchy `<= 14`-word Indonesian sentence with an unmistakable comedic contrast (serious effort vs. ridiculous cause or outcome).
2. **Physical visualizability:** The key turning points involve concrete objects, terrain, animals, crowds, or physical mishaps that read cleanly on a silent 9:16 cartoon stage—never purely abstract paperwork or legal text.
3. **Clear causal mechanism:** There is a real, verifiable reason *why* the absurd outcome happened (tactics, terrain, physics, incentives, human error) that translates naturally into one relatable everyday analogy.
4. **Distinct from the reference episode:** Never retell Australia's 1932 Great Emu War (`3e6vsu.mp4`). Respect tragedy boundaries—never trivialize atrocities, mass civilian suffering, or sensitive tragedies for laughs; focus on hubris, bureaucracy, logistics, animals, borders, and harmlessly ironic blunders.

---

## Duration and pace

Seeded directly from measured `3e6vsu.mp4` fingerprints (`70.12 s`, `37` shots / `1.89 s` avg, `200` written / `~214` spoken words, `0.20 s` first motion, `0.0%` static holds):

- **Target runtime:** **`55–75 seconds`** at `1.0×` delivery speed (`1080 × 1920`, `30 fps`).
- **Spoken word budget:** **`140–225` spoken words** per episode, sized via `episode_qa.py --budget` to the board's active narration voice (`AUDIO.json`, currently inheriting root default). With a brisk narrator (`~2.8–3.2 wps`), target `175–215` words; with a slightly more relaxed deadpan narrator (`~2.4–2.6 wps`), target `145–175` words.
- **Scene count & rhythm:** **`14–38` scenes/shots** (pairing rapid `0.6–1.2 s` visual enumeration cuts with `2.5–4.5 s` physical gag beats; `<= 28` spoken words per scene). Every frame stays alive (`first_motion <= 0.5 s`, `max_static <= 1.5 s`, `min_active_area >= 0.14`).
- **Shot variety:** Alternate shot scale continuously (eye-level two-shot → elevated overhead `InstancedMesh` crowd → close-up reaction snap → sunset hero → symmetrical crane pull-back); never chain more than `2` consecutive scenes at the same shot scale.

---

## Hook craft

- **Cold open (`0:00–0:05.5`):** Drop directly into kinetic action at frame 0 (`first_motion <= 0.5 s`) with zero greetings (*"Halo guys..."*), zero meta-intros (*"Hari ini kita bakal bahas..."*), and zero title cards.
- **Sentence 1 budget:** `10–14` spoken words ending within **`5.5 seconds`**. State the serious historical premise and immediately puncture it with a deadpan reversal (`"...dan kalah."` / `"...cuma gara-gara satu ember kayu."`).
- **Simultaneous physical gag:** Pair the opening sentence's reversal with an unmistakable visual gag on screen (hat pecked off, thief sprinting past deadpan guards, shock `O-face` snap + micro BGM pause + `pop` SFX).

---

## Seven-beat comedic spine

Every episode follows this reusable 7-beat chronological comedy architecture:

| Beat | Target Window | Word Budget | Narrative Job | Visual & Audio Coupling |
| --- | --- | --- | --- | --- |
| **1. Cold-Open Absurdity Hook** | `0:00–0:05` | `10–14` words | State the unbelievable clash and land the immediate deadpan reversal. | Instant action at `0.2 s` → shock reaction snap + micro BGM dip & `pop` SFX. |
| **2. Quick Context + Inciting Spark** | `0:05–0:12` | `18–24` words | Establish *who*, *where*, and *what triggered the crisis* in `<= 2` tight sentences. | Establishing diorama view → clear physical trigger (animal, stolen prop, decree). |
| **3. Rapid Visual Inventory** | `0:12–0:17` | `12–16` words | Enumerate `3–4` concrete resources, leaders, or numbers to heighten the stakes. | Rapid 1-to-1 rhythmic cuts (`0.6–1.1 s` each) showcasing every named item physically. |
| **4. Escalating Comedic Failures** | `0:17–0:33` | `35–48` words | Unfold `>= 2` serious attempts that escalate and fail for visible physical reasons. | Overhead `InstancedMesh` crowd → close-up mishap (jam, bump, bottleneck) + camera jolt & SFX. |
| **5. Sunset Pivot + Deadpan Sight Gag** | `0:33–0:41` | `18–24` words | Deliver a dry mid-story punchline (official report, ironic aftermath) that lets the viewer breathe. | `0.45 s` cross-dissolve to **apricot sunset + deep indigo shadows** (`moodMix = 1.0`) + quiet visual sight gag (drifting feather, dropped prop). |
| **6. Root-Cause "Why" + Everyday Analogy + Physical Stat** | `0:41–0:56` | `35–48` words | Explain the true causal reason, translate it with **1 modern everyday analogy**, and land **1 concrete statistic**. | Everyday cutaway analogy (`dodgeball`, crowded elevator, etc.) → key number rendered as **falling/lining physical objects** (bullets, coins, helmets) with staccato count SFX. |
| **7. Pragmatic Resolution + Ironic Present-Day Button** | `0:56–1:10` | `28–38` words | Show what actually worked, include a real quote or absurd aftermath, and land a 1-line modern irony button. | Pragmatic action → optional sunset mock-epic march → symmetrical present-day icon/plinth + smooth 3D crane pull-back & brass cadence resolve. |

---

## Voice and spoken Indonesian craft

- **Conversational, witty, deadpan narrator:** Write for the ear in natural spoken Indonesian (*"santai aja"*, *"ujung-ujungnya"*, *"malah macet"*, *"nggak ada yang terluka"*). Avoid stiff textbook phrasing, literal English calques, or exaggerated slapstick shouting—humor comes from **understated deadpan delivery colliding with absurd facts and blank stick-figure faces**.
- **One clause, one picture:** Every spoken clause names a concrete actor, prop, or action currently visible on screen. Never spend more than 4 seconds describing an abstract concept without a physical cutaway or visual count.
- **Spell numbers for speech & timing:** Write dates, troop counts, and units so the voice synthesizer reads them smoothly in Indonesian without awkward pauses; keep comedic micro-pauses (`0.3–0.5 s`) right before deadpan punchlines.
- **Cold-read check:** Reading the full narration alone without visuals must still make complete causal sense—every pronoun, faction, and cause-effect turn resolves cleanly from speech alone.
- **Audio mix partnership:** Voice leads clearly above a playful `115–130 BPM` comedic acoustic/pizzicato/marimba BGM bed (`-15.5` to `-13.0 LUFS`, true peak `<= -0.5 dBTP`), supported by crisp synchronized SFX on physical hits, snaps, and visual counts.

---

## Sourcing and historical integrity

- **Verify every episode claim during production:** Treat all illustrative board examples below as unverified placeholders until researched in an actual production (`research.md`). Every production script must cite primary or reputable historical/encyclopedic sources in `EPISODE.md` before narration synthesis.
- **Honest qualification of uncertain figures:** Where historians debate exact troop numbers, dates, or anecdotal details (for example, whether a wooden bucket caused or followed a battle), qualify honestly in natural Indonesian (*"katanya"*, *"sekitar tiga puluh ribu"*, *"menurut catatan lokal"*) rather than fabricating false precision or repeating debunked myths as hard fact.
- **Respectful comedy boundary:** Punch at institutional hubris, logistical absurdities, stubborn pride, and comedic miscalculations—never mock victims of wars, disasters, or oppression.

---

## Endings and clean-frame policy

- **Clean cinema frame (`captions.region: null`):** Keep `0%` burned-in spoken captions, title banners, corner tags, or HUD overlays inside the `1080 × 1920` video master. Deliver timed Indonesian subtitles separately as sidecar `.srt` / `.vtt` files in `exports/` when publishing platforms benefit from them.
- **Ironic button, zero hard CTA:** End on a crisp present-day irony or memorable visual punchline paired with a symmetrical crane pull-back and playful brass/orchestral sting. Never append spoken *"jangan lupa like, komen, dan subscribe"* prompts; channel handles and follow cues live in `CONTENT_PACKAGE.md` captions instead.

---

## Illustrative examples

> **Note:** The outlines below are **illustrative format examples** demonstrating how this framework works across different eras and regions. None of their claims have been independently fact-checked for production; verify via `research.md` if selected as an episode.

1. **Illustrative Example A — *Perang Ember Kayu (1325, Italia)* (Global / Pillar 1):**
   - *Hook:* 32,000 medieval soldiers clashing over a single stolen wooden well bucket.
   - *Analogy + Stat:* Narrow hilltop bottleneck likened to a crowd squeezing into a tiny elevator; helmets lining up to visualize losses; button showing the bucket still displayed in Modena's town hall.
2. **Illustrative Example B — *Perang Babi (1859, Pulau San Juan)* (Global / Pillar 3):**
   - *Hook:* Two empires mobilizing warships and hundreds of soldiers because one pig ate a farmer's potatoes.
   - *Analogy + Stat:* Escalation likened to neighborhood parking arguments calling in SWAT; lone pig standing smugly as cannonballs drop around it; button noting the only casualty of the entire "war" was the pig.
3. **Illustrative Example C — *Sayembara Ular Kobra / Tikus Kolonial* (Global & Nusantara / Pillar 2):**
   - *Hook:* Colonial officials paying bounties to wipe out pests—only for citizens to start breeding them for cash.
   - *Analogy + Stat:* Perverse incentive likened to getting paid per typo you create yourself; coins piling in hats before thousands of freed pests flood the streets once the bounty cancels.
