# Lab Koby — Editorial Framework v1

Status: approved (`editorial v1`).

## Purpose and audience

Short-form Indonesian motion explainers for curious general viewers who wonder why everyday sensations in their own body—and everyday chemical or physical phenomena right around them—behave the way they do. Instead of a lecturer standing beside bullet points, **Koby** (the board's recurring elastic mascot) physically experiences the trigger, symptom, or experiment first, then guides the viewer inside the cellular, neural, molecular, or physical mechanism behind it.

The viewer should feel two things in every episode: immediate recognition (*"I have felt or seen that exact thing"*) and crisp causal clarity (*"now I can picture the exact chain that caused it—and what changes it"*).

## Scope and pillar boundaries

Episodes cover two connected pillars where Koby can act as the live test subject:

1. **Pillar A — Body, Brain & Everyday Reflexes:** Familiar physiological sensations and quirks (*brain freeze* from iced drinks, pins-and-needles *paresthesia*, hiccups, *hypnic jerk* when falling asleep, why spicy capsaicin makes the nose run, why afternoon coffee masks sleepiness without adding energy).
2. **Pillar B — Everyday Kitchen, Household & Micro-Science:** Tangible everyday reactions and micro-physics that Koby directly tests or triggers (why slicing onions makes eyes flood with tears, how soap micelles pry grease off a plate, why ice is slippery, how antiperspirant or baking soda works, why wet clothes look darker).

### Non-overlap with sibling boards

- Pure mechanical hardware disassemblies (springs, gears, pawls, valves without a mascot test subject) belong to `di-balik-benda`.
- Couple communication and relationship psychology belong to `ruang-di-antara`.
- Backyard cultivation and aquaculture builds belong to `budidaya-di-halaman`.
- Twin-world policy simulations (`dua-dunia`), exponential doubling (`what-if-berlipat`), parables (`bukan-tapi`), and English scam forensics (`scam-autopsy`) remain on their own boards.

## Story shape

| Beat | Share of runtime | What happens |
| --- | --- | --- |
| 1. Symptom / Experiment Hook | First 5–8 s (`0–12%`) | Cold open in Frame 0: Koby is already mid-action experiencing the phenomenon on a rich real-world stage. No channel greeting. Spoken hook question lands within 5 s; first motion occurs within 0.5 s. |
| 2. Surface Trigger & False Guess | `12–28%` | Show the immediate physical trigger (knife crushing onion tissue, cold hitting palate, grease repelling water), introduce **Koby** by name naturally on screen (if not already named in Beat 1), and briefly surface what people usually assume is happening. |
| 3. Dark-Flip Mechanism Dive | `28–76%` | Smooth spatial transition into the dark cutaway card (`#161229`). Unpack 2–3 linked causal steps at cellular, molecular, or anatomical scale (80–90% stage occupancy), with Koby reacting or pointing inside the scene. |
| 4. Actionable Test or Physical Fix | `76–90%` | Transition smoothly back to the warm real-world stage to show one concrete physical consequence, test, or counter-move that proves the mechanism (optionally naming **Koby** again as he tests the fix). |
| 5. Causal Payoff & Smooth CTA | Final 6–8 s (`90–100%`) | Deliver one crisp closing answer to the opening hook question, then immediately bridge into a natural 1-line smooth CTA weaving consecutive **`Lab Koby`** (rotating among the three approved closing patterns below). Never use generic "like/follow/subscribe" prompts. |

## Duration and pace

Episodes run **55–90 seconds** at `1.0x` (`30 fps`), typically **12–16 scenes** averaging `4.0–6.0 seconds` per scene, with internal action/expression shifts every `1.5–3.0 seconds`. Spoken Indonesian runs naturally at roughly `2.3–2.7 words per second` (`130–235 words` per episode).

## Voice and language

- **Language:** Conversational, lively everyday Indonesian. Choose either casual `lu/kita` or warm `kamu/kita` per episode and keep pronouns 100% consistent from first word to last; never mix `Anda`, `kamu`, and `lu` in the same script.
- **Narrator role:** An energetic, young, curious lab partner (*suara anak muda yang exciting*) narrating what is happening to Koby with upbeat enthusiasm while unpacking the science clearly—never stiff textbook Indonesian, never flat newsreader delivery, and never talking down to the viewer.
- **Technical terms:** Show the physical action first, then name at most 1–2 essential scientific terms per episode (e.g., *reseptor adenosin*, *misel*, *kelenjar lakrimal*) paired immediately with plain Indonesian meaning.
- **Voice configuration:** Configured in [AUDIO.json](AUDIO.json) with **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz`, `model_id`: `eleven_v4`), an upbeat young Jakarta-accented Indonesian narrator verified by native listening.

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
- **Strict exclusions:** Never use spoken *"jangan lupa like, komen, follow, subscribe"* prompts. On the final closing line (~last 2 s), hold the `#FFB82E` caption highlight across both words of **`Lab Koby`** through the end of the line and softly fade in the configured account handle from [ACCOUNTS.json](ACCOUNTS.json) beneath the caption (see [frame.md](frame.md#6-cartoon--anime-impact-effects-centered-captions-and-audio)).

## Sourcing and medical/scientific accuracy

- Every physiological, chemical, or physical mechanism stated in an episode script must be verified during production research against peer-reviewed literature, established university/clinical references, or standard chemistry/physics handbooks.
- Episodes explain everyday mechanisms for curiosity and general understanding; they never diagnose illnesses, prescribe treatments, or promise clinical cures.
- All copy and numbers on the style board and pilot preview are illustrative demonstrations of the format; each production verifies its own claims from scratch.

## Worked illustrative example

*"Kenapa ngiris bawang bikin mata langsung banjir?"* — Frame 0 opens asymmetrically in Koby's kitchen: Koby in a chef apron slices a red onion on a wooden board and immediately wells up with trembling tears. Rather than cutting abruptly, the camera dives logarithmically (`T01`) into the dark core of the sliced onion, revealing ruptured hexagonal plant cells mixing vacuole fluid and enzymes to release volatile sulfur gas. The camera tracks upward (`T04`) alongside the rising gas molecules to an anatomical cross-section of the cornea and tear film, where the gas forms mild irritating acid and triggers the pink lacrimal gland to pump a protective tear flush. A falling tear drop match-cuts (`T07`/`T09`) into a cold bowl of ice water on the kitchen counter, showing why chilling the onion first slows the enzyme reaction so Koby can chop tear-free.

## Deliverables and archive

- Every completed episode delivers the verified master video (`exports/<slug>.mp4`), a **freshly authored** `1080 × 1920` Variant B (*Big-Face Reaction Close-Up*) thumbnail (`video/thumbnail.html` → `exports/thumbnail.png` via `boards/lab-koby/export-thumbnail.py` per [frame.md](frame.md#7-episode-thumbnail--google-drive-deliverable-variant-b--big-face-reaction) — never a raw video-frame grab), and `CONTENT_PACKAGE.md`.
- At the end of `content_package`, archive `exports/*` (including `thumbnail.png`) and `CONTENT_PACKAGE.md` to Google Drive under `lab-koby/<slug>/` via `gdrive.py sync <slug> --graceful`, recording the synced file list and folder URL in `EPISODE.md`.

## Open fields

- Default publishing accounts in [ACCOUNTS.json](ACCOUNTS.json) (currently empty until the user connects target channels).
