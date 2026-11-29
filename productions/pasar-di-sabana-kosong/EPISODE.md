# Episode Brief — Pasar di Sabana Kosong

- **Slug:** `pasar-di-sabana-kosong`
- **Topic:** Fictional Indonesian mountain-hiking horror rooted in Mount Lawu's *Pasar Dieng / Pasar Setan* local belief: hearing bustling market voices in a foggy empty clearing near Pos 5 and the symbolic coin-and-leaf etiquette.
- **Board:** `kaset-pendaki` (`boards/kaset-pendaki`, revision `editorial v1 / visual v1`, status `awaiting_review` — explicitly selected by user)
- **Board links:** [DIRECTION.md](../../boards/kaset-pendaki/DIRECTION.md) · [EDITORIAL.md](../../boards/kaset-pendaki/EDITORIAL.md) · [frame.md](../../boards/kaset-pendaki/frame.md)
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) (`sha256: 5995c0ab37b100327d329d754a4a25695b2d085a6207977b16576e1fec150995`, validated via `episode_qa.py --contract`)
- **Stage:** `script`
- **Status:** `awaiting_review`
- **Next action:** `review script` (`SCRIPT.md` v1 ready for user review before visual storyboard)

---

## Execution & Delivery Policy

- **Requested endpoint:** `content_package` (default full production through verified export + `CONTENT_PACKAGE.md`)
- **Delivery:** `package` (no external upload/publishing authorized)
- **Execution policy:** `default` (standard human checkpoints: hook selection, script approval, visual storyboard approval, final preview approval)
- **Publishing targets:** `[]` (inherited from [boards/kaset-pendaki/ACCOUNTS.json](../../boards/kaset-pendaki/ACCOUNTS.json) — undecided)

---

## Topic Selection & Overlap Record

- **topic_selection:** `user`
- **Selected candidate:** #2 — *Suara Ramai di Sabana Kosong (Pasar Setan)* from the 10-topic discovery shortlist for `kaset-pendaki`.
- **Overlap check:** Checked `TRACKER.json` and all folders in `productions/`. Zero existing productions on `kaset-pendaki`; completely distinct from the board's `motion-preview` pilot (*orang keenam / hitung ulang rombongan di Pos 3*).
- **Board performance analysis:** None available yet (first episode for `kaset-pendaki`).

---

## Confirmed Brief & Production Targets

- **Content purpose:** Atmospheric, respectful fictional Indonesian mountain-hiking horror told as a recovered 2000s NightShot Hi8 tape (`KASET 07 · 18 JUN 2004`) connecting a subtle on-camera anomaly back to authentic Mount Lawu *Pasar Dieng* folklore.
- **Audience & experience:** Indonesian Reels/TikTok/Shorts viewers drawn to *cerita pendakian*, Nusantara folklore, and found-footage mystery; arc from grounded curiosity → basecamp warmth → creeping foggy unease → sharp `II PAUSED` chill → quiet *rasa segan*.
- **Format:** `1080 × 1920`, `30 fps`, 9:16 vertical.
- **Language:** Natural Indonesian narration & captions (quiet campfire/basecamp storyteller tone).
- **Duration target:** `~72–82 s` (contract window `60–95 s`), `12–16` scenes (`contract: 10–18`).
- **Voice & word budget:** Inherited default voice `CwhRBWXzGAHq8TQ4Fs17` (from `boards/kaset-pendaki/AUDIO.json` `voice_id: null`). Measured pace from `episode_qa.py --budget`: `2.46 wps` (2 productions measured), `words_for_range: [139, 220]` for `60–95 s` (`175 words` → `71.2 s` narration / `75.5 s` predicted film).
- **Audio roles:** Narration (`use`, `eleven_v4`), BGM (`use`, dark nocturnal ambient bed), SFX (`use`, tape click/whir, tracking glitch, wind/crickets, subtle distant market murmur, coin clink).
- **Fictional cast (original fiction):**
  - **Dimas** (camera holder / POV)
  - **Bima** (companion hiking ahead)
  - **Mbah Suro** (basecamp elder / penjaga pos di Cetho)

---

## Hook Options (Pending User Selection)

No board performance analysis exists yet for `kaset-pendaki` (debut episode), so options are evaluated directly against the board's `CONTRACT.json` (`hook.first_sentence_max_seconds <= 4.8 s`, `first_motion <= 0.6 s`, `nightshot-hook-drop`) and `EDITORIAL.md`.

### Option 1 — Anomali Audio-Visual Langsung *(Recommended)*
- **Mechanism:** Sensory contradiction / puzzling behavior (*kontradiksi antara gambar sabana kosong dan klaim audio ramai*).
- **Spoken opening line (10 words, ~4.1 s at 2.46 wps):** *"Di sabana kosong ini, kasetnya merekam suara ratusan orang bertransaksi."*
- **Frame 0 & 0–1 s motion:** NightShot phosphor-green over-the-shoulder POV behind Dimas's headlamp beam sweeping an empty misty grass-and-stone clearing (`● REC · SP`, `NIGHTSHOT`, `18 JUN 2004 · 01:42:08`). Within `0.4 s`, Bima ahead stops abruptly and snaps his head toward the right fog bank as cold breath vapor puffs out.
- **On-screen line (muted viewing):** Tape stamp `KASET 07 · SABANA KOSONG` + caption highlight `"SUARA RATUSAN ORANG BERTRANSAKSI"`.
- **Angle & appeal:** Immediately delivers the iconic *Pasar Setan* contradiction in one glance—even muted viewers instantly feel the uncanny gap between an empty misty clearing and "ratusan orang bertransaksi".
- **Promise paid:** Explains the basecamp elder's warning about *Pasar Dieng*, shows the skeptical slip in the fog, freezes with `II PAUSED` onto the motionless figure beside the stone pile, and resolves with the symbolic coin-and-leaf rule.

### Option 2 — Bukti Fisik Terlebih Dahulu
- **Mechanism:** Result / physical artifact shown first (*objek misterius memicu rasa ingin tahu*).
- **Spoken opening line (10 words, ~4.1 s at 2.46 wps):** *"Uang koin yang dilempar ke kabut itu hilang sebelum pagi."*
- **Frame 0 & 0–1 s motion:** NightShot tight shot of a hiker's headlamp beam illuminating a flat mossy stone in the foggy grass (`● REC · SP`, `NIGHTSHOT`); within `0.3 s`, a metal coin drops and glints on the stone while the handheld beam trembles and fog drifts across the right edge.
- **On-screen line (muted viewing):** Tape stamp `KASET 07 · PASAR DIENG` + caption highlight `"KOIN YANG DILEMPAR ITU HILANG SEBELUM PAGI"`.
- **Angle & appeal:** Hooks viewers with a concrete forensic puzzle (*why throw a coin into mountain fog, and who took it before dawn?*).
- **Promise paid:** Connects the coin back to the *Pasar Dieng* symbolic-transaction belief, dramatizes the misty trail encounter, freezes `II PAUSED` on the uncanny presence near the stones, and closes at dawn with the empty flat stone and a single leaf left behind.

### Option 3 — Peringatan yang Terlanjur Dilanggar
- **Mechanism:** Tension inside a human moment (*reaksi manusia yang berubah dari meremehkan menjadi membeku*).
- **Spoken opening line (11 words, ~4.5 s at 2.46 wps):** *"Waktu kabutnya mendadak seramai pasar, satu orang justru memilih menertawakannya."*
- **Frame 0 & 0–1 s motion:** NightShot direct-flash close-up on Bima grinning nervously toward the lens in thick mist (`● REC · SP`), then within `0.5 s` his smile drops and his eyes snap wide toward something past the camera's right shoulder as cold breath fogs the frame.
- **On-screen line (muted viewing):** Tape stamp `KASET 07 · POS 5 LAWU` + caption highlight `"KABUTNYA SERAMAI PASAR, SATU ORANG MENERTAWAKANNYA"`.
- **Angle & appeal:** Relies on immediate character-led human acting and universal pamali suspense (*someone mocked the warning right before things turned quiet*).
- **Promise paid:** Cuts back to the warm amber basecamp warning, builds through the misty clearing and nervous mockery, freezes `II PAUSED` on the still presence at the edge of the flash cone, and lands on quiet respect for mountain etiquette.

### Recommendation
- **Recommended pick:** **Option 1** — cleanest visual-audio contrast in under 4.1 s, communicates the entire *Pasar Setan* premise even with sound off, and sets up both the eerie audio texture and the `II PAUSED` forensic payoff without giving away the ending's coin aftermath too early.

- **Selected hook:** **Option 1 — Anomali Audio-Visual Langsung**
  - **Spoken line (10 words, `4.07 s` at `2.46 wps`):** *"Di sabana kosong ini, kasetnya merekam suara ratusan orang bertransaksi."*
  - **Frame 0 & 0–1 s motion:** NightShot phosphor-green OTS behind Dimas's headlamp sweeping empty misty grass/stones (`● REC · SP`, `NIGHTSHOT`, `18 JUN 2004 · 01:42:08`); at `0.4 s`, Bima ahead stops abruptly and snaps his head right as breath vapor puffs out.
  - **On-screen line:** `KASET 07 · SABANA KOSONG` + caption highlight `"SUARA RATUSAN ORANG BERTRANSAKSI"`.
- **Hook selection provenance:** `user` — explicitly accepted recommended Option 1 (`"setuju"`, 2026-11-28).

---

## Script Check (`SCRIPT.md` v1)

- **Script file:** [SCRIPT.md](SCRIPT.md) (`15 scenes`, contract `10–18`)
- **Spoken word count & budget (`episode_qa.py --budget 178 --voice CwhRBWXzGAHq8TQ4Fs17`):**
  - `words`: `178` (contract `135–230`, voice `words_for_range: [139, 220]`)
  - `words_per_second`: `2.46` (`2` productions measured)
  - `narration_seconds`: `72.5 s` · `film_seconds`: `76.8 s` · `fits: true` (within `60–95 s` contract and `60–90 s` editorial target; even at slower `2.15 wps` horror delivery, stays ~`87 s` < `95 s`)
- **First sentence timing:** `10 words` → `4.07 s` predicted (`<= 4.8 s` contract `hook.first_sentence_max_seconds`)
- **Cold-read & continuity check:** **Pass.** Read all 15 sentences purely as spoken audio with zero headings or visuals:
  - Actor mapping: `Dimas` (camera operator, named S02/S03/S07/S11/S15), `Bima` (companion, named S03/S06/S07/S09/S10/S11/S15; `ia` in S06 unambiguously resolves to `Bima`), `Mbah Suro` (basecamp elder, named S03).
  - Pre-review repairs applied: replaced generic `"dua pendaki"` (S03) and `"mereka"` (S07) with explicit `"Dimas dan Bima"`; split the closing dawn aftermath into S14 (`12 words`) + S15 (`13 words`) so every scene stays between `10–14` words with one concrete visual event each.
  - Every sentence makes complete sense without on-screen copy and maps all factual/cultural references to [SOURCES.md](SOURCES.md).
- **Contract judged rules (script-relevant):**
  - `[pass] hook-frame`: S01 Frame 0 opens mid-step on Dimas's headlamp sweeping the empty misty clearing with Bima snapping his head at `0.4 s` and readable `KASET 07 · SABANA KOSONG` + caption line.
  - `[pass] pictures-alone`: 15 distinct visual beats tell the full arc silently—empty foggy clearing → warm amber elder warning → misty climb → stone clearing → nervous laugh → coin dropped on flat stone → whip-pan → `II PAUSED` crouched silhouette → `PAMALI LERENG` card → dawn stone with leaf instead of coin → silent descent.
  - `[pass] event-density`: Every scene introduces a distinct action or state change beyond captions (`10–14` words each).
  - `[pass] motion-variety`: No two consecutive scenes share a shot scale (`max_same_shot_run = 1 <= 2`, alternating OTS, close-up flash, amber medium, two-shot, amber close-up, wide ridge, OTS, medium trail, flash close-up, detail coin, whip-pan, forensic zoom, card hold, dawn detail, dawn wide).
  - `[pass] subject-scale`: Every scene stages a primary character, face, hand/coin, or bracketed anomaly at `40–65%` frame height.
  - `[pass] ear-test`: Cold-read confirmed every actor, pronoun, and pamali instruction resolves cleanly from speech alone.
  - `[pass] fictional-respectful-folklore`: Original fictional cast (`Dimas`, `Bima`, `Mbah Suro`) and tape (`KASET 07 · 18 JUN 2004`) respectfully grounded in Mount Lawu *Pasar Dieng* folklore ([SOURCES.md](SOURCES.md) S1–S4), zero fabricated real tragedies or mockery.
  - `[pass] nightshot-hook-drop`: S01 drops immediately into active NightShot trail motion with eerie audio-visual contradiction (`4.07 s <= 4.8 s`), zero vlog intro.
  - `[pass] basecamp-amber-contrast`: S03–S05 shift cleanly into warm tungsten basecamp amber light featuring Mbah Suro anchoring the *Pasar Dieng* rule before NightShot escalation.
  - `[pass] character-led-shot-variety`: Dimas, Bima (full carriers, windbreakers, beanies, headlamps), and Mbah Suro (peci, weathered jacket, sarong) carry all shots across varied scales.
  - `[pass] forensic-pause-pamali-card`: S12 glitches into `II PAUSED` + `ZOOM 2X` with red brackets on the crouched silhouette behind the stones; S13 connects it via the `PAMALI LERENG · PASAR DIENG` card.
  - `[pass] uncanny-restraint`: Presence in S12–S13 is a still, dark crouched silhouette at the shadow margin—zero gore, monsters, or screaming jumpscares.
  - `[pass] diegetic-nightshot-palette`: Trail scenes specify G1 NightShot phosphor-green with `>= 28px` IBM Plex Mono HUD; basecamp uses warm amber; epilogue uses cold pale dawn mist.
  - `[pass] lingering-closing-echo`: S14–S15 resolve with cold dawn stone/leaf aftermath and quiet respect line (*"Di gunung, sopan santun selalu menjaga langkah."*), zero follow/like/subscribe prompts.
- **Script human approval:** *(pending user review of `SCRIPT.md` v1)*
