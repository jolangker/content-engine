# Kaset Pendaki — Editorial & Storytelling Framework (v1)

## Content purpose & niche

**Kaset Pendaki** is a reusable short-form storytelling board for **fictional Indonesian mountain-hiking horror rooted in authentic local beliefs (*kepercayaan sekitar* & *pamali*)**. Every episode plays like a recovered 2000s NightShot camcorder tape narrated by a calm storyteller who connects an eerie detail caught on camera back to the unwritten rules respected by mountain residents and *juru kunci*.

## Intended audience & emotional experience

- **Audience:** Indonesian Reels, TikTok, and YouTube Shorts viewers drawn to *cerita pendakian*, Nusantara folklore, analog/found-footage mystery, and quiet psychological horror.
- **Emotional arc:** Grounded curiosity ("tape ini nemu apa?") → relatable hiking atmosphere → creeping unease as an ordinary slip breaks a local taboo → sharp *"tunggu, pause dulu!"* chill when the camera reveals what was missed → quiet respect (*rasa segan*) for the mountain and local wisdom.
- **Horror restraint:** Atmospheric, uncanny, and culturally grounded. No gore, no rubber monsters, and no cheap screaming jumpscares. The scare comes from realizing something human-like or spatial does not add up.

## Epistemic & cultural sourcing rules

1. **Strictly fictional stories (non-negotiable):** Every episode is **original fiction**. Never fabricate real missing-person incidents, real SAR fatalities, or real named victims. Tape dates, hiker names, and tape numbers (`TAPE 04`, `12 NOV 2003`) are diegetic narrative framing—include a concise subtle fiction-rooted note in descriptions/metadata (`Cerita fiktif yang terinspirasi kepercayaan lokal pegunungan Nusantara`) and never claim the footage is a real news artifact.
2. **Real, respectfully researched folklore:** Named Indonesian mountains, trail environments (sabana, hutan lumut, pos, tanjakan, basecamp), and referenced local beliefs/taboos (*pamali*) must be verified during production research (`shortform-production/references/research.md`) and portrayed with respect for local communities. Never mock local traditions or invent offensive caricatures of *juru kunci*.
3. **Grounded Indonesian hiking craft:** Use authentic hiking vocabulary and details (`MDPL`, `carrier`, `flysheet`, `headlamp`, `pos 3`, `jalur setapak`, `kabut turun`, `basecamp`) so hikers recognize the world immediately.

## Content pillars (reusable territory)

1. **Hitungan & Rombongan Ganjil:** Unexplained extra figures in the hiking line, mismatched basecamp registration counts, or someone walking at the back without a lamp.
2. **Suara & Panggilan di Kabut:** Hearing a familiar name called after midnight, distant market/gamelan sounds (*pasar setan*), or rules against turning around / answering.
3. **Batas Wilayah & Penanda Jalur:** Red boundary cloths, unmapped forks, glowing stalls (*warung*) appearing over ravines, or campsites pitched on forbidden clearings.
4. **Pantangan Ucapan & Sikap:** Boasting, complaining harshly, whistling at night, or taking rocks/plants from sacred mountain zones.

## Story shape (5-beat spine)

Target **60–90 seconds** (`135–220` spoken Indonesian words across `10–18` scenes):

1. **Hook — Cuplikan Kaset (`0–4.8 s`):** Drop straight into an active NightShot scene with visible character movement and one concrete anomaly (*"Di detik keempat belas kaset ini, baru kelihatan ada orang keenam di belakang rombongan."*). Zero generic vlog intros ("Halo guys...", "Pernah denger cerita...").
2. **Peringatan Basecamp (`~5–20 s`):** Shift to warm amber basecamp lighting. A local resident or *juru kunci* mentions one specific taboo cleanly—while the fictional hikers brush it off as ordinary superstition.
3. **Jalur Malam & Pelanggaran Kecil (`~20–45 s`):** Return to NightShot green on the mountain trail across varied shot scales (over-the-shoulder walk, wide misty ridge, tent interior, close-up reaction). A believable, small slip breaks the warning.
4. **Klimaks — `II PAUSED` / `ZOOM` & Bedah Pamali (`~45–72 s`):** The tape glitches into **`II PAUSED`**, red brackets lock onto the subtle uncanny detail caught in the flash spill, and a `PAMALI LERENG` field-note card explicitly connects the visual clue to the local belief.
5. **Penutup — Pagi & Gema Pamali (`~72–85 s`):** Brief cold aftermath (empty savanna at dawn, basecamp log mismatch, or quiet unanswered detail) ending on a restrained, memorable closing line that echoes the mountain's unwritten rule. No spoken "like, komen, subscribe/follow" prompts.

## Voice & spoken Indonesian craft

- **Narrator persona:** Calm, low-voiced Indonesian storyteller—sounds like a seasoned hiker quietly recounting a disturbing tape at a dim basecamp table, never melodramatic radio-horror shouting.
- **Sentence rhythm:** Short, concrete spoken clauses (~6–12 words) with intentional 0.3–0.6 s silence beats right before the `II PAUSED` reveal. Mix conversational narrative Indonesian (*"waktu senternya digeser ke kanan..."*, *"nggak ada yang sadar..."*) with grounded trail terms.
- **Diegetic dialogue lines:** Short 1-sentence hiker or *juru kunci* lines may appear inside the narration or captions to anchor character presence, keeping total pacing tight (`2.0–2.4` words/sec).

## Duration and pace

- **Duration:** `60–90 s` (hard contract window `60–95 s`).
- **Scene count:** `10–18` scenes (`3–7 s` average shot length; faster `1.8–3.0 s` cuts around the glitch/pause turn).
- **Caption discipline:** Fixed lower band `[64, 1460, 952, 230]`, short readable 1–2 line phrases synced tightly to spoken timing, never covering faces or pamali callouts.

## Publishing & account scope

- Default publishing accounts live in [ACCOUNTS.json](ACCOUNTS.json) (currently empty `[]` until configured).
- Default narration voice override lives in [AUDIO.json](AUDIO.json) (currently `null`, inheriting the workspace root default until a dedicated storyteller voice is selected).
