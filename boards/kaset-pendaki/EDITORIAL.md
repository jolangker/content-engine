# Kaset Pendaki — Editorial & Storytelling Framework (v3)

Status: approved (`editorial v3`, paired with `visual v3` Low-Poly PS1 3D revamp).

## Content purpose & niche

**Kaset Pendaki** is a reusable short-form storytelling board for **fictional Indonesian mountain-hiking horror rooted in authentic local beliefs (*kepercayaan sekitar* & *pamali*)**. Every episode plays like a recovered 2000s NightShot Hi8 camcorder tape rendered in **PS1-era low-poly 3D** and narrated by a calm storyteller who connects a subtle, eerie detail caught on camera back to the unwritten rules respected by mountain residents and *juru kunci*.

### Non-overlap with sibling boards

- Everyday body/kitchen science with a cartoon mascot belongs to `lab-koby`.
- Backyard cultivation and aquaculture builds belong to `budidaya-di-halaman`.
- Pure mechanical cutaway disassemblies belong to `di-balik-benda`.
- Couple communication and relationship psychology belong to `ruang-di-antara`.
- Twin-world policy simulations (`dua-dunia`), exponential doubling (`what-if-berlipat`), parables (`bukan-tapi`), and English scam forensics (`scam-autopsy`) remain on their own boards.

## Intended audience & emotional experience

- **Audience:** Indonesian Reels, TikTok, and YouTube Shorts viewers drawn to *cerita pendakian*, Nusantara folklore, retro PS1/analog found-footage mystery, and quiet psychological horror.
- **Emotional arc:** Grounded curiosity (*"kaset ini nemu apa?"*) -> relatable hiking atmosphere -> creeping unease as an ordinary slip breaks a local taboo -> sharp *"tunggu, pause dulu!"* chill when the camera freezes and reveals what was missed -> quiet respect (*rasa segan*) for the mountain and local wisdom.
- **Horror restraint:** Atmospheric, uncanny, and culturally grounded. No gore, no rubber monsters, and no cheap screaming jumpscares. The dread comes from low-poly fog depth, vertex-snapped analog grit, and realizing something human-like or spatial does not add up.

## Epistemic & cultural sourcing rules

1. **Strictly fictional stories (non-negotiable):** Every episode is **original fiction**. Never fabricate real missing-person incidents, real SAR fatalities, or real named victims. Tape dates, hiker names, and tape numbers (`KASET 04`, `12 NOV 2003`) are diegetic narrative framing — include a concise fiction-rooted note in descriptions/metadata (`Cerita fiktif yang terinspirasi kepercayaan lokal pegunungan Nusantara`) and never claim the footage is a real news artifact.
2. **Real, respectfully researched folklore:** Named Indonesian mountains, trail environments (*sabana*, *hutan lumut*, *pos*, *tanjakan*, *basecamp*), and referenced local beliefs/taboos (*pamali*) must be verified during production research (`shortform-production/references/research.md`) and portrayed with respect for local communities. Never mock local traditions or invent offensive caricatures of *juru kunci*.
3. **Grounded Indonesian hiking craft:** Use authentic hiking vocabulary and details (`MDPL`, `carrier`, `flysheet`, `headlamp`, `pos 3`, `jalur setapak`, `kabut turun`, `basecamp`) so hikers recognize the world immediately.

## Content pillars (reusable territory)

1. **Hitungan & Rombongan Ganjil:** Unexplained extra figures in the hiking line, mismatched basecamp registration counts, or someone walking at the back without a lamp.
2. **Suara & Panggilan di Kabut:** Hearing a familiar name called after midnight, distant market/gamelan sounds (*pasar setan*), or rules against turning around / answering.
3. **Batas Wilayah & Penanda Jalur:** Red boundary cloths (*kain merah*), unmapped forks, glowing stalls (*warung*) appearing over ravines, or campsites pitched on forbidden clearings.
4. **Pantangan Ucapan & Sikap:** Boasting, complaining harshly, whistling at night, or taking rocks/plants from sacred mountain zones.

## Story shape (5-beat spine)

Target **60–90 seconds** (`135–230` spoken Indonesian words across `10–18` scenes at `1.0x`):

1. **Hook — Cuplikan Kaset (`0–4.8 s`):** Drop straight into an active 3D PS1 NightShot scene with visible character/camera movement (`first_motion <= 0.6 s`) and one concrete anomaly (*"Rombongan mereka cuma berlima. Tapi di detik ke-14 kaset ini, ada satu orang lagi di belakangnya."*). Zero generic vlog intros (*"Halo guys..."*, *"Pernah denger cerita..."*).
2. **Peringatan Basecamp (`~5–20 s`):** Shift to warm amber 3D basecamp porch lighting. A local resident or *juru kunci* states one specific taboo cleanly while the fictional hikers brush it off as ordinary superstition.
3. **Jalur Malam & Pelanggaran Kecil (`~20–45 s`):** Return to NightShot green on the mountain trail across varied 3D shot scales (over-the-shoulder walk, wide misty ridge, tent interior, close-up reaction). A believable, small slip breaks the warning.
4. **Klimaks — `II PAUSED` / `ZOOM` & Bedah Pamali (`~45–72 s`):** The tape glitches into **`II PAUSED`**, 3D-projected red brackets lock onto the subtle uncanny detail caught in the flash spill, and a tactile `PAMALI LERENG` field-note slip explicitly connects the visual clue to the local belief.
5. **Penutup — Pagi & Gema Pamali (`~72–85 s`):** Brief cold aftermath (empty savanna at dawn, basecamp log mismatch, or quiet unanswered detail) ending on a restrained, memorable closing line echoing respect for the mountain's unwritten rule. No spoken *"like, komen, subscribe/follow"* prompts. When `ACCOUNTS.json` is configured, softly fade in the destination handle beneath the final caption.

## Voice & spoken Indonesian craft

- **Narrator persona:** Calm, low-voiced Indonesian storyteller — sounds like a seasoned hiker quietly recounting a disturbing tape at a dim basecamp table, never melodramatic radio-horror shouting.
- **Pronoun & naming consistency:** Keep third-person storytelling consistent across all scenes; name fictional hikers and elders clearly on introduction so every pronoun (*ia*, *mereka*) resolves cleanly in audio alone (ear test). Never mix inconsistent viewer pronouns (*kamu* vs *lu* vs *Anda*) if addressing the listener in the closing echo.
- **Sentence rhythm:** Short, concrete spoken clauses (`~6–12` words) with intentional `0.3–0.6 s` silence beats right before the `II PAUSED` reveal. Mix natural narrative Indonesian (*"waktu senternya digeser ke kanan..."*, *"nggak ada yang sadar..."*) with grounded trail terms.
- **Diegetic dialogue lines:** Short 1-sentence hiker or *juru kunci* lines may appear inside the narration or captions to anchor character presence, keeping total pacing tight (`2.0–2.4 words/sec`).
- **Voice configuration:** Configured in `../../AUDIO.json` (`voice_id: null`, inheriting root `.env` default `CwhRBWXzGAHq8TQ4Fs17` on `eleven_v4` until a dedicated board voice is chosen).

## Duration, pace & storyboard craft

- **Duration:** `60–90 s` target (hard contract window `60–95 s` at `delivery.speed = 1.0`).
- **Scene count:** `10–18` scenes (`3–7 s` average shot length; sharper `1.8–3.0 s` cuts around the glitch/pause turn).
- **One sentence, one visible event:** Follow `script-craft.md` — every spoken sentence names a concrete physical change shown while it is spoken, and every scene longer than ~19 words specifies internal beat shifts in `STORYBOARD.md`.
- **Storyboard craft lint (`storyboard_lint.py --strict`):** Every `STORYBOARD.md` frame names concrete physical 3D objects/actions (zero abstract placeholders), alternates `shot` scales (`max_same_shot_run <= 2`), respects camera punctuation (`max_push_streak <= 2`, snap-zoom accents `<= 1/3` of scenes), varies analog transitions across `T01`–`T08` (`>= 3` of 4 families, no back-to-back repeats), and keeps non-caption on-screen copy concise with numbers matching `SCRIPT.md`.
- **Caption discipline:** Fixed lower band `[64, 1460, 952, 230]`, short readable 1–2 line phrases synced tightly to spoken timing, never covering faces or `PAMALI LERENG` field-note slips.

## Audio craft & mandatory quality gate

- **Audio & SFX discipline:** Lock every SFX cue (tape transport clicks, tracking glitches, low bass emphasis, mountain wind/crickets/footsteps) and the ultra-restrained nocturnal bed in `video/sound_design.json` to measured word/motion times. Verify quiet scene seams with `audio_boundaries.py` and `librosa` vocal-band SNR (`>= 3.0 dB`, severe `<-3 dB` masking `< 0.30 s`) via `sound_design.py --export`.
- **Mandatory craft gate (`CONTRACT.json`):** Every episode passes headless DOM anti-slop & `readcheck` verification (`dom_lint.py` — `craft.dom_lint: true`, with diegetic HUD rendered in Canvas or marked `data-board-chrome` and non-caption text exposed via `window.TEXTS(t)`), independent 7-dimension jury review with every dimension `>= 7.0/10` (`craft.rubric_min_score: 7.0`), and a concrete `wow_upgrade` entry in `video/REVIEW.md` (`craft.require_wow_fix: true`).

## Deliverables & Google Drive archive

- Every completed episode delivers:
  1. Verified master video (`exports/<slug>.mp4`),
  2. **Freshly authored** `1080 x 1920` Option A (*Forensic NightShot Tape Frame*) thumbnail (`video/thumbnail.html` -> `exports/thumbnail.png` — never a raw video-frame grab), and
  3. `CONTENT_PACKAGE.md` formatted for the configured destination accounts in `../../ACCOUNTS.json` (including the concise fiction-rooted disclosure line).
- In the terminal `drive_upload` stage, upload `exports/*` (including `thumbnail.png`) and `CONTENT_PACKAGE.md` to Google Drive under `<Root>/kaset-pendaki/<slug>/` via `gdrive.py sync <slug> --graceful`, recording the synced file list and folder URL in `EPISODE.md`. Publishing to social platforms is manual from those uploaded deliverables.

## Open fields

- Default destination accounts in `../../ACCOUNTS.json` (`schema_version: 2`, currently `[]` until target channels are configured).
- Optional dedicated storyteller voice ID in `../../AUDIO.json` (currently `null`, inheriting root default `CwhRBWXzGAHq8TQ4Fs17`).
