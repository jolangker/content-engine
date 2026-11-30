# Lab Koby — Editorial Framework v2

Status: approved (`editorial v2`).

## Purpose and audience

Short-form Indonesian motion explainers for curious general viewers who wonder why everyday sensations in their own body—and everyday chemical or physical phenomena right around them—behave the way they do. Instead of a lecturer standing beside bullet points, **Koby** (the board's recurring elastic mascot) physically experiences the trigger, symptom, or experiment first, then guides the viewer inside the cellular, neural, molecular, or physical mechanism behind it.

The viewer should feel two things in every episode: immediate recognition (*"I have felt or seen that exact thing"*) and crisp causal clarity (*"now I can picture the exact chain that caused it—and what changes it"*).

## Scope and pillar boundaries

Episodes cover two connected pillars where Koby can act as the live test subject:

1. **Pillar A — Body, Brain & Everyday Reflexes:** Familiar physiological sensations and quirks (*brain freeze* from iced drinks, pins-and-needles *paresthesia*, hiccups, *hypnic jerk* when falling asleep, why spicy capsaicin makes the nose run, why afternoon coffee masks sleepiness without adding energy).
2. **Pillar B — Everyday Kitchen, Household & Micro-Science:** Tangible everyday reactions and micro-physics that Koby directly tests or triggers (why slicing onions makes eyes flood with tears, how soap micelles pry grease off a plate, why popcorn kernels pop or stay unpopped, why ice is slippery, how baking soda or wet-cloth darkening works).

### Non-overlap with sibling boards

- Pure mechanical hardware disassemblies (springs, gears, pawls, valves without a mascot test subject) belong to `di-balik-benda`.
- Couple communication and relationship psychology belong to `ruang-di-antara`.
- Backyard cultivation and aquaculture builds belong to `budidaya-di-halaman`.
- Twin-world policy simulations (`dua-dunia`), exponential doubling (`what-if-berlipat`), parables (`bukan-tapi`), horror folklore (`kaset-pendaki`), and English scam forensics (`scam-autopsy`) remain on their own boards.

## Story shape

| Beat | Share of runtime | What happens |
| --- | --- | --- |
| 1. Symptom / Experiment Hook | First 5–8 s (`0–12%`) | Cold open in Frame 0: Koby is already mid-action experiencing the phenomenon on a rich real-world stage. No channel greeting. Spoken hook question lands within `5.0 s`; first visible motion occurs within `0.5 s` (contract max `1.0 s`). |
| 2. Surface Trigger & False Guess | `12–28%` | Show the immediate physical trigger (knife crushing onion tissue, cold hitting palate, grease repelling water), introduce **Koby** by name naturally on screen (if not already named in Beat 1), and briefly surface what people usually assume is happening. |
| 3. Dark-Flip Mechanism Dive | `28–76%` | Smooth cross-composited transition into the dark cutaway card (`#161229`). Unpack 2–3 linked causal steps at cellular, molecular, or anatomical scale (`80–90%` stage occupancy, 3-layer cutaway depth), with `darkMode` Koby reacting or pointing inside the scene. |
| 4. Actionable Test or Physical Fix | `76–90%` | Transition smoothly back to the warm real-world stage to show one concrete physical consequence, test, or counter-move that proves the mechanism (optionally naming **Koby** again as he tests the fix). |
| 5. Causal Payoff & Smooth CTA | Final 6–8 s (`90–100%`) | Deliver one crisp closing answer to the opening hook question, then immediately bridge into a natural 1-line smooth CTA weaving consecutive **`Lab Koby`** (rotating among the three approved closing patterns below). Never use generic "like/follow/subscribe" prompts. |

## Duration, pace, and storyboard craft

- **Runtime & scenes:** Episodes run **55–90 seconds** at `1.0x` (`30 fps`), typically **12–16 scenes** averaging `4.0–6.0 seconds` per scene, with internal action/expression shifts every `1.5–3.0 seconds`. Spoken Indonesian runs naturally at roughly `2.3–2.7 words per second` (`130–235 words` per episode; always budget against Afri's measured speaking pace via `episode_qa.py --budget`).
- **One sentence, one visible event:** Follow `script-craft.md`—every spoken sentence names a concrete physical change shown while it is spoken, and every scene longer than ~19 words lists explicit beat shifts in `STORYBOARD.md`.
- **Storyboard craft lint (`storyboard_lint.py --strict`):** Every `STORYBOARD.md` frame names concrete physical objects/actions (no abstract placeholders), alternates `shot` labels (`max_same_shot_run <= 2`), respects camera punctuation (`max_push_streak <= 2`, snap-zoom accents `<= 1/3` of scenes), and keeps non-caption on-screen copy `<= 8` words with numbers matching `SCRIPT.md`.

## Voice and language

- **Language:** Conversational, lively everyday Indonesian. Choose either casual `lu/kita` or warm `kamu/kita` per episode and keep pronouns 100% consistent from first word to last; never mix `Anda`, `kamu`, and `lu` in the same script.
- **Narrator role:** An energetic, young, curious lab partner (*suara anak muda yang exciting*) narrating what is happening to Koby with upbeat enthusiasm while unpacking the science clearly—never stiff textbook Indonesian, never flat newsreader delivery, and never talking down to the viewer.
- **Technical terms:** Show the physical action first, then name at most 1–2 essential scientific terms per episode (e.g., *reseptor adenosin*, *misel*, *kelenjar lakrimal*) paired immediately with plain Indonesian meaning. Avoid unspoken English/scientific acronyms inside art labels when a visual icon or plain Indonesian word reads faster.
- **Voice configuration:** Configured in [AUDIO.json](AUDIO.json) with **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz`, `model_id`: `eleven_v4`), verified by native listening.

## Mascot mention & smooth closing CTA

To make sure viewers immediately notice and remember **Koby** while driving organic comments without retention drop-off:

- **Natural `"Koby"` mention cadence (`2–3×` per episode):**
  1. **Opening (`S01` or `S02`, mandatory `1×`):** Name **Koby** naturally while he is experiencing the trigger/symptom (e.g., *"Kayak Koby sekarang nih—dikiranya lidah lagi kebakar beneran..."*). Keep the cold open free of greetings (*never* "Halo guys, ketemu lagi sama Koby").
  2. **Physical test (`S11–S13`, optional `1×`):** Refer to **Koby** once when returning to the real-world stage to test the physical fix (e.g., *"Begitu Koby teguk susu..."*).
  3. **Closing CTA (`S14`, mandatory `1×`):** Close with consecutive **`Lab Koby`** (plus optional `"Koby"` earlier in the line). Referring to Koby in the third person keeps the viewer pronoun (`kamu/kita` or `lu/kita`) 100% consistent.
- **Rotatable smooth closing CTA (anti-cliché):** Immediately after the causal payoff line, add one short, organic closing prompt rotating across these three patterns so episodes stay fresh, always weaving consecutive **`Lab Koby`**:
  1. **Next-Experiment Request:** *"Nah, habis ini eksperimen apa lagi yang seru buat kita tes di **Lab Koby**?"* / *"Menurutmu, kejadian sehari-hari apa lagi yang wajib kita bedah di **Lab Koby**?"*
  2. **Relatable Check + Prompt:** *"Kamu juga dulu refleks kayak Koby, kan? Rasa penasaran apa lagi nih yang mau kita bongkar di **Lab Koby**?"*
  3. **Playful Mascot Sign-Off:** *"Untung Koby selamat hari ini—besok kita kasih eksperimen apa lagi nih di **Lab Koby**?"*
- **Strict exclusions:** Never use spoken *"jangan lupa like, komen, follow, subscribe"* prompts. On the final closing line (~last 2 s), hold the `#FFB82E` caption highlight across both words of **`Lab Koby`** through the end of the line and softly fade in the configured account handle from `ACCOUNTS.json` beneath the caption (see [frame.md](frame.md#6-cartoon--anime-impact-effects-centered-captions-and-audio)).

## Sourcing, audio craft, and quality gate

- **Scientific verification:** Every physiological, chemical, or physical mechanism stated in an episode script must be verified during production research against peer-reviewed literature, established university/clinical references, or standard chemistry/physics handbooks. Episodes explain everyday mechanisms for curiosity and never diagnose illnesses or prescribe clinical cures.
- **Audio & SFX discipline:** Lock every SFX cue in `video/sound_design.json` to measured word/motion times; verify quiet scene cut boundaries (`audio_boundaries.py`), cue presence, and `librosa` vocal-band SNR (`>= 3.0 dB`, severe `<-3 dB` masking `< 0.30 s`) via `sound_design.py --export`. Under `bgm: null`, give `5–6.5 s` scenes at least `2` tactile foley/impact accents in natural quiet pockets while keeping speech crisp.
- **Mandatory craft gate (`CONTRACT.json`):** Every episode passes headless DOM anti-slop & read-time verification (`dom_lint.py` — `craft.dom_lint: true`), independent 7-dimension jury review with every dimension `>= 7.0/10` (`craft.rubric_min_score: 7.0`), and a concrete `wow_upgrade` entry in `video/REVIEW.md` (`craft.require_wow_fix: true`).

## Worked illustrative example

*"Kenapa ngiris bawang bikin mata langsung banjir?"* — Frame 0 opens asymmetrically in Koby's sunlit kitchen: Koby in a chef apron slices a red onion on a wooden board (knife blade glinting via specular sweep and motion smear) and immediately wells up with trembling tears. Rather than cutting abruptly, an opaque circular portal dives logarithmically (`T01`) into the dark core of the sliced onion, revealing 3-layer ruptured hexagonal plant cells flexing via damped impulse springs as vacuole fluid and enzymes burst into volatile sulfur gas. A velocity-handoff camera tracks upward (`T04`) alongside the rising gas molecules along tapered spline trails to a 3-layer anatomical cross-section of the cornea and tear film, where OKLCH color shifts show mild irritating acid triggering the pink lacrimal gland to pump a protective tear flush. A falling tear drop match-cuts (`T07`/`T09`) into a cold bowl of ice water on the kitchen counter, showing why chilling the onion first slows the enzyme reaction so Koby can chop tear-free.

## Deliverables and archive

- Every completed episode delivers the verified master video (`exports/<slug>.mp4`), a **freshly authored** `1080 × 1920` Variant B (*Big-Face Reaction Close-Up*) thumbnail (`video/thumbnail.html` → `exports/thumbnail.png` via `boards/lab-koby/export-thumbnail.py` per [frame.md](frame.md#7-episode-thumbnail--google-drive-deliverable-variant-b--big-face-reaction) — never a raw video-frame grab), and `CONTENT_PACKAGE.md`.
- At the end of `content_package`, archive `exports/*` (including `thumbnail.png`) and `CONTENT_PACKAGE.md` to Google Drive under `lab-koby/<slug>/` via `gdrive.py sync <slug> --graceful`, recording the synced file list and folder URL in `EPISODE.md`.

## Open fields

- Default publishing accounts in `ACCOUNTS.json` (currently empty until the user connects target channels).
