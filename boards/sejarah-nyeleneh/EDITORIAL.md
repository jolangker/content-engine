# Sejarah Nyeleneh — Editorial Framework v2 (Kronik Antah Barata)

Reusable editorial direction for **Sejarah Nyeleneh** (`boards/sejarah-nyeleneh`, **Editorial v2 — approved 2026-12-07**). Replaces v1's literal real-world history scope (archived under [revisions/v1/](revisions/v1/)) with **100% fictional satirical chronicles of Indonesian-style governance, bureaucracy, and public policy** set inside one consistent fictional Nusantara universe: **Antah Barata**. Governs content scope, audience experience, worldbuilding, pillars, topic selection, 7-beat narrative craft, spoken Indonesian voice anchors, satire boundaries, and clean-frame endings. Visual architecture, dynamic character rig, snap camera grammar, and impact FX live in [frame.md](frame.md); checkable gate limits live in [CONTRACT.json](CONTRACT.json).

---

## Purpose and audience

- **Audience & viewer portrait:** Curious, sharp-humored Indonesian short-form viewers (YouTube Shorts, Instagram Reels, TikTok, Facebook Reels)—urban workers, students, and news-literate adults scrolling after a long day who love understated deadpan satire, spot subtle bureaucratic absurdities immediately, and rush to the comments to decode parallels (*"kok berasa pernah lihat ya...", "untung cuma di Antah Barata..."*).
- **Intended viewer experience:** Instant amused recognition from second zero, escalating slapstick-meets-bureaucracy momentum carried by vivid physical visuals and crunchy impact beats, a razor-sharp "aha!" explaining the systemic absurdity behind the blunder, and a bone-dry ironic button ending that triggers voluntary guessing, rewatches, and discussion in the comments without begging for engagement.
- **Language & market:** Natural conversational **Bahasa Indonesia** (`lang: "id"`). Uses deadpan pseudo-archival narrator register (*"menurut arsip istana"*, *"keputusan resmi kerajaan"*) colliding playfully with everyday spoken Indonesian (*"ujung-ujungnya"*, *"malah tambah macet"*, *"santai aja"*).
- **Destination accounts:** Maintained independently in [ACCOUNTS.json](ACCOUNTS.json).

---

## Worldbuilding universe: Antah Barata

Every episode unfolds inside one consistent fictional Nusantara universe—**Antah Barata** (*Kerajaan Antah Barata*, *Kesultanan Antah Barata*, or *Negeri Antah Barata* depending on era):

- **Instant fictional cue (zero watermark required):** Naming **Antah Barata** in the opening sentence (`<= 5.5 s`) immediately signals fictional allegory without breaking the board's `0%`-text clean cinema frame (`captions.region: null`) and prevents any confusion with literal textbook history.
- **Cross-era flexibility with shared lore:** Episodes may shift across eras of Antah Barata—ancient brick-gate kingdoms, royal court dynasties, archive-tower bureaucracies, or semi-modern patched-asphalt towns—while recurring archetypes (pompous Raja/Patih, overly ceremonial officials, stamp-obsessed bureaucrats, stoic caping-wearing citizens) build serial recognition and viewer lore.
- **Decoding-first allegory:** Never explain the joke or name real-world counterparts. Embed **2–3 hyper-specific procedural clues** (e.g., an overnight paved road strip stopping 5 meters past a golden gate, a committee formed to audit the previous committee, nine stamps from nine towers saying the exact same thing) delivered 100% straight-faced so viewers enjoy connecting the dots and debating parallels in the comments.

---

## Pillars and topic selection

Every episode dramatizes one **fictional satirical chronicle in Antah Barata** that mirrors real systemic patterns of Indonesian-style governance and bureaucracy. Five recurring pillars keep the feed sharp, varied, and evergreen:

1. **Birokrasi, Stempel & Aturan Nyeleneh (*Absurd Bureaucracy, Stamps & Red Tape*):** Layered permits, committees stacked upon committees, contradictory decrees, impossible administrative rituals, and procedural loops that multiply paperwork while solving nothing.
2. **Proyek Mercusuar, Anggaran & Logistik Ajaib (*Vanity Projects, Budgets & Logistical Fiascos*):** Gilded gates built over potholed roads, ceremonial monuments beside crumbling wooden bridges, overnight cosmetic fixes before royal convoys, runaway budgets, and over-engineered "innovations" that backfire immediately.
3. **Drama Istana, Koalisi & Politik Pencitraan (*Palace Intrigue, Coalitions & Optics Theatre*):** Ribbon-cutting spectacles, cabinet musical chairs, emergency summits ending in lavish banquets, performative field inspections (*blusukan* kereta kencana), and hollow royal PR stunts.
4. **Pajak, Ekonomi & Nasib Rakyat Jelata (*Taxes, Economic Policies & Citizens' Burden*):** Layered levies on absurd everyday items, misdirected subsidies, staple-goods monopolies (rice, salt, carts), and band-aid economic decrees whose costs always roll downhill onto ordinary citizens.
5. **Hukum Tebang Pilih & Penegakan Aturan (*Selective Justice & Absurd Law Enforcement*):** Asymmetric courtroom logic (sharp downward, blunt upward), theatrical raids on petty infractions while grand palace blunders win ceremonial medals, and rules selectively enforced by rank.

### Topic selection litmus test (all 4 required)

Before approving an episode topic, confirm:

1. **Instant ironic hook (`<= 14` words):** The premise names **Antah Barata** and lands a sharp deadpan contrast (grand official ambition vs. ridiculous physical reality) in one punchy Indonesian sentence.
2. **Physical visualizability & impact potential:** Every turning point involves concrete props, architecture, crowds, vehicles, or kinetic physical failures (collapsing bridges, exploding paper stacks, falling golden ornaments, tilted courtroom scales) that read cleanly on a silent `9:16` animated diorama stage with juicy impact beats—never abstract legal prose alone.
3. **Clear systemic mechanism + modern analogy:** Exposes a real, evergreen governance pattern (perverse incentives, optics over substance, diffused accountability, rent-seeking, selective enforcement) that translates cleanly into **1 relatable everyday analogy** and **1 physicalized statistic**.
4. **Systemic satire boundary (non-defamatory & evergreen):** Aims strictly at **policy patterns, bureaucratic logic, institutional hubris, and power mechanics** via fictional Antah Barata characters and institutions—never names real living officials, real political parties, or real Indonesian government bodies, and never mocks tragedy victims or vulnerable communities.

---

## Duration and pace

Inherits the high-retention rhythmic DNA of `sejarah-nyeleneh` (`1080 × 1920`, `30 fps`, `1.0×` delivery speed):

- **Target runtime:** **`55–75 seconds`** (`1080 × 1920`, `30 fps`).
- **Spoken word budget:** **`140–225` spoken words** per episode, sized via `episode_qa.py --budget` to the board's active narration voice (`AUDIO.json`). Target `175–215` words for brisk voices (`~2.8–3.2 wps`) and `145–175` words for relaxed deadpan delivery (`~2.4–2.6 wps`).
- **Scene count & kinetic rhythm:** **`14–38` scenes/shots** combining fast `0.6–1.2 s` rhythmic visual inventories with `2.5–4.5 s` dynamic physical gag beats (`<= 28` spoken words per scene). Every frame stays alive (`first_motion <= 0.5 s`, `max_static <= 1.5 s`, `min_active_area >= 0.14`).
- **Shot variety & snap camera discipline:** Vary shot scale continuously (wide Nusantara diorama → elevated overhead `InstancedMesh` crowd → snappy *whip-tilt* / *crash-zoom* close-up → dramatic sunset wide → symmetrical crane pull-back); never chain more than `2` consecutive scenes at the same shot scale.

---

## Hook craft

- **Cold open (`0:00–0:05.5`):** Launch straight into kinetic character action and rich Nusantara environment motion at frame 0 (`first_motion <= 0.5 s`) with zero greetings, zero meta-intros, and zero title cards.
- **Sentence 1 budget:** `10–14` spoken words ending within **`5.5 seconds`**. Explicitly establish **Antah Barata** and immediately puncture official grandiosity with a bone-dry reversal (e.g., *"Di Antah Barata, istana bangun gapura emas semilyar—tepat di atas jalan berlubang."*).
- **Simultaneous kinetic gag + snap beat:** Pair the reversal with an unmistakable physical action and snappy camera accent (ribbon snip → wobbling ornament, giant stamp wind-up, or running citizen skidding before a broken bridge) backed by crisp SFX.

---

## Seven-beat comedic spine

Every Antah Barata chronicle follows this reusable 7-beat satirical comedy architecture:

| Beat | Target Window | Word Budget | Narrative Job | Visual, Camera & Audio Coupling |
| --- | --- | --- | --- | --- |
| **1. Cold-Open Antah Barata Hook** | `0:00–0:05` | `10–14` words | Name Antah Barata, state the grand official claim, and land the immediate deadpan reversal. | Instant character action at `0.2 s` → snap camera accent, micro BGM dip & crisp pop/whoosh SFX. |
| **2. Royal Decree + Inciting Spark** | `0:05–0:12` | `18–24` words | Establish *which era/office of Antah Barata*, the ambitious decree, and the first visible crack. | Wide textured Nusantara diorama establishing shot → clear physical trigger (pothole, jammed queue, decree scroll). |
| **3. Rapid Visual Inventory** | `0:12–0:17` | `12–16` words | Enumerate `3–4` absurd budget items, committees, or permit rules to escalate the stakes. | Rapid 1-to-1 rhythmic cuts (`0.6–1.1 s`) with *beat-locked snap zooms* showcasing each item physically. |
| **4. Escalating Systemic Failures** | `0:17–0:33` | `35–48` words | Unfold `>= 2` serious bureaucratic "fixes" that backfire with dynamic physical chaos. | Overhead `InstancedMesh` crowd → *whip-pan* / *crash-zoom* impact beat with *hitstop flash*, *radial speed lines*, *starburst* & 3D particle bursts (papers, dust, splashes). |
| **5. Sunset Pivot + Deadpan Official Report** | `0:33–0:41` | `18–24` words | Deliver a dry mid-story punchline (press release, ceremonial medal, proud official speech) while reality crumbles behind them. | `0.45 s` cross-dissolve into **apricot sunset + deep indigo shadows** (`moodMix = 1.0`) + quiet ironic visual sight gag (spinning crown, lone drifting decree sheet). |
| **6. Systemic "Why" + Everyday Analogy + Physical Stat** | `0:41–0:56` | `35–48` words | Expose the real underlying governance flaw, translate it with **1 modern everyday analogy**, and land **1 absurd physicalized stat**. | Everyday visual cutaway analogy → key satirical ratio rendered as **piling/falling physical 3D objects** (stamps, coins, bound scroll towers) with staccato count SFX. |
| **7. Absurd Official "Resolution" + Ironic Present-Day Button** | `0:56–1:10` | `28–38` words | Show the palace's comically tone-deaf "fix" (e.g., forming a new committee or banning complaints) and land a deadpan present-day irony button that sparks comment discussion. | Pragmatic/ironic aftermath → symmetrical 3D crane pull-back over Antah Barata at sunset + playful brass cadence resolve. |

---

## Voice and spoken Indonesian craft

### Five concrete voice anchors

1. **Specific viewer portrait:** A smart, slightly cynical Indonesian 20–38 year old scrolling Reels/Shorts/TikTok who enjoys wry socio-political humor, immediately recognizes absurd bureaucratic patterns, and loves dropping knowing jokes in the comments.
2. **Real spoken exemplars:**
   - *"Di Antah Barata, istana baru saja meresmikan gapura emas termegah sejagat—tepat di atas jalan berlubang yang bikin gerobak nyangkut tiap pagi."*
   - *"Biar antrean izin lebih cepat, Patih akhirnya membentuk tim kajian khusus... yang tugas utamanya mengkaji kenapa tim kajian sebelumnya belum selesai rapat."*
   - *"Untungnya semua kekacauan ini cuma catatan kuno Kerajaan Antah Barata—dan tentu saja mustahil kejadian di zaman sekarang."*
3. **Words never used (`banned_phrases`):** `"halo guys"`, `"halo teman-teman"`, `"hari ini kita bakal bahas"`, `"di video kali ini"`, `"sebelum kita mulai"`, `"jangan lupa like"`, `"jangan lupa komen"`, `"jangan lupa subscribe"`, `"jangan lupa follow"`, `"fakta sejarah nyata"`, `"kisah nyata 100 persen"`.
4. **Signature phrasing (`signature_phrases`):** `"Di Antah Barata"`, `"ujung-ujungnya"`, `"cuma gara-gara"`, `"menurut arsip istana"`, `"untungnya itu cuma"`.
5. **Claim red lines (`wont_claim`):** `"fakta sejarah asli"`, `"terjadi di dunia nyata"`, `"nama pejabat asli"`.

### Spoken craft & audio rules

- **Deadpan mock-archival narrator:** Humor comes from treating outrageous bureaucratic logic with calm, straight-faced documentary poise while the animated characters and impact FX deliver maximum visual absurdity. Never shout or preach angrily—let the contrast do the biting.
- **One clause, one picture:** Every spoken clause names a visible actor, prop, or physical mishap on screen. Never linger more than 4 seconds on abstract commentary without kinetic Staging or a physicalized visual count.
- **Spell numbers cleanly for TTS:** Write numbers, dates, and satirical counts in smooth spoken Indonesian with brief `0.3–0.5 s` deadpan pauses right before punchlines.
- **Cold-read check:** Reading the narration alone without visuals must resolve every cause-effect turn and ironic punchline effortlessly.
- **Audio mix partnership:** Clear Indonesian voiceover leading a playful `118–128 BPM` comedic pizzicato/marimba/brass orchestral BGM bed (`-15.5` to `-13.0 LUFS`, true peak `<= -0.5 dBTP`), tightly coupled to punchy SFX on camera snaps, impacts, paper explosions, water splashes, and visual counts.

---

## Satire boundaries and fictional integrity

- **Unmistakably fictional universe:** Every episode explicitly anchors itself in **Antah Barata** (fictional realm, fictional royal titles like *Raja*, *Patih*, *Dewan Stempel*, *Jawatan Gapura*, fictional dates/dynasties) so no viewer mistakes satirical allegory for literal historical fact or fabricated news.
- **Punch up at systems, never at individuals or victims:** Critique institutional hubris, perverse incentives, ceremonial waste, red tape, and selective enforcement. Never name real living politicians, real parties, real agencies, or private citizens, and never mock victims of disasters, poverty, or violence.
- **No fabricated real-world sourcing claims:** Do not invent fake real-world historical citations for Antah Barata scripts; in `EPISODE.md`, document the **systemic governance concept / everyday mechanism** being satirized (e.g., *Cobra Effect / perverse incentives*, *Parkinson's Law of bureaucracy*, *optics-first infrastructure*) as the conceptual anchor while clearly labeling the narrative as original Antah Barata satirical fiction.

---

## Endings and clean-frame policy

- **Clean cinema frame (`captions.region: null`):** Keep `0%` burned-in spoken captions, title banners, `[FIKSI]` watermarks, corner tags, or HUD overlays inside the `1080 × 1920` video master. Deliver timed Indonesian subtitles separately as sidecar `.srt` / `.vtt` files in `exports/` where helpful.
- **Open deadpan ironic button, zero hard CTA:** End on a straight-faced ironic line (*"Untungnya itu cuma terjadi di Antah Barata..."*) paired with a symmetrical crane pull-back and playful brass cadence. Never append spoken *"jangan lupa like, komen, dan subscribe"* prompts; channel handles and subtle discussion prompts live in `CONTENT_PACKAGE.md` captions instead.

---

## Illustrative examples

> **Note:** The outlines below are **illustrative satirical format examples** for Antah Barata demonstrating how all 5 pillars work with upgraded dynamic characters, snap cameras, and rich Nusantara environments.

1. **Illustrative Example A — *Proyek Gapura Emas di Jalan Berlubang* (Pillar 2 · Proyek Mercusuar & Anggaran):**
   - *Hook:* Di Antah Barata, istana meresmikan gapura emas termegah—tepat di atas jalan berlubang yang bikin gerobak tenggelam tiap pagi.
   - *Dynamic Gag + Impact:* Raja memotong pita dengan gunting raksasa di atas aspal tambalan 5 meter; *whip-tilt* ke ornamen gapura goyang → *crash-zoom* bonk + mahkota terpental saat senja turun.
   - *Analogy + Stat:* Seperti mengecat pintu rumah dengan emas sementara atapnya bolong; koin anggaran menumpuk tinggi di gerbang dan tersisa 1 koin untuk jalan.
2. **Illustrative Example B — *Sumpah Sembilan Stempel & Panitia Pengkaji Panitia* (Pillar 1 · Birokrasi & Aturan Nyeleneh):**
   - *Hook:* Di Antah Barata, warga butuh sembilan stempel dari sembilan menara—cuma buat izin buka lapak pisang goreng.
   - *Dynamic Gag + Impact:* Patih ber-siluet karikatur bahu lebar menghantamkan stempel raksasa (*Dutch-tilt* + hujan kertas 3D) yang bukannya menyelesaikan izin, malah memunculkan 3 gelombang menara berkas baru.
   - *Analogy + Stat:* Seperti aplikasi yang meminta kamu mencetak formulir online lalu memfotonya kembali; 1 surat izin beranak jadi 47 lembar fotokopi.
3. **Illustrative Example C — *Jembatan Retak & Jalur Khusus Kereta Kencana* (Pillar 3 · Drama Istana & Pencitraan):**
   - *Hook:* Di Antah Barata, jembatan rakyat dibiarkan retak bertahun-tahun—tapi jalur khusus kereta kencana mulus dalam semalam.
   - *Dynamic Gag + Impact:* Rakyat berlari semangat menuju jembatan → *whip-pan* cepat ke kereta kencana melintas santai → *crash-zoom* jembatan ambruk ke sungai dengan cipratan air 3D & serpihan kayu.
   - *Analogy + Stat:* Seperti merapikan ruang tamu hanya di sudut yang masuk kamera video call.
4. **Illustrative Example D — *Sidang Timbangan Miring Kerajaan* (Pillar 5 · Hukum Tebang Pilih & Pillar 4 · Pajak Rakyat):**
   - *Hook:* Di Antah Barata, pencuri sebiji mangga langsung masuk menara—sementara penilep lumbung beras malah dapat medali pengabdian.
   - *Dynamic Gag + Impact:* Timbangan hukum raksasa di Balai Pendopo jatuh berat sebelah saat sekantong koin istana mendarat, melontarkan palu hakim dengan *starburst* dan *speed lines*.
   - *Analogy + Stat:* Seperti denda telat 1 menit di gerbang depan sementara truk tanpa izin bebas lewat pintu belakang.
