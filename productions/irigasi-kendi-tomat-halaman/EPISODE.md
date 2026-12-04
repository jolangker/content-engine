# Bikin Kebun Tomat Irigasi Kendi di Halaman

## Brief

- **Slug:** `irigasi-kendi-tomat-halaman`
- **Topic selection:** `topic_selection: user`. On 2026-12-03, under `--board=budidaya-di-halaman --automation=after-topic`, after exploring overseas backyard cultivation breakthroughs adaptable to Indonesia and narrowing to the most intuitive concepts for Indonesian viewers, the user selected **Irigasi Kendi Gerabah Bawah Tanah (Olla)** (buried unglazed clay-pot subsurface irrigation for a backyard tomato bed).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), and [contract](../../boards/budidaya-di-halaman/CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`) and validated with `episode_qa.py --contract`.
- **Audience and POV:** Indonesian-speaking general viewers curious about practical small-yard cultivation, addressed as `"kamu"` in casual second-person Indonesian. The viewer is the sole builder/keeper across the episode. Framed strictly as a compact household backyard bed (~2 m² with 2 buried local terracotta pots and 6 tomato plants), zero jargon, never a profit promise.
- **Format and runtime target:** Vertical 9:16 (`1080 × 1920`, `30 fps` delivered at `1.25×` from a `24 fps` 1× master). 1× composition window `90.0–112.5 s` (`72.0–90.0 s` delivered at `1.25×`). Separate `exports/thumbnail.png` (T1 Before/After Diagonal Split) delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan (inherited from board contract):**
  - Narration: `use` — board default ElevenLabs voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json) with `eleven_v4`.
  - BGM: `none` for the entire episode per board contract.
  - SFX: `use` — event-locked organic SFX from [board SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json) plus low-gain diegetic yard/rain beds subordinate to speech.
- **Affiliate mode:** `off` (not requested).
- **Execution and delivery policy:**

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user selected "Pilih Irigasi Kendi Gerabah Bawah Tanah (Olla)" on 2026-12-03
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: drive_upload
delivery: drive_upload + git_pr_handoff
```

## Destination accounts

Inherited from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and the closing handle cue (`@bikindihalaman.id` from the first listed account); social publishing is manual from the uploaded Google Drive deliverables:

- `instagram`: `@bikindihalaman.id`
- `youtube`: `@bikindihalaman_id`
- `facebook`: `Bangun Di Halaman`

## Overlap check

Checked all 25 existing `budidaya-di-halaman` entries in `TRACKER.json` and `productions/`:
- `pot-sumbu-selada` uses a small fabric-wick self-watering planter for leaf lettuce; `menara-cabai-poros-kompos` uses a vertical plastic barrel with a PVC worm-compost core for bird's eye chili; `kentang-dalam-pot` uses a container pot for potatoes.
- None covers **buried unglazed terracotta clay-pot (*olla*) subsurface irrigation** or **tomatoes (*Solanum lycopersicum*)**. Zero overlap.

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (claims C1–C9):

1. **Hook — Premature first system (`00:00–00:10.5`):** Bury a terracotta pot neck-deep in a bare backyard soil bed, fill it with water, and plant tomato seedlings around it (`C1`) → two days later, the tomato leaves still droop and wilt (`C2`).
2. **Round 1 (`00:10.5–00:19.5`):** Macro cutaway reveals the starter pot is glazed/glossy, sealing the clay pores so water cannot seep out (`C2`) → swap in an unglazed porous terracotta pot (*kendi gerabah polos tanpa glasir*) → soil tension immediately pulls a moist halo into the surrounding earth and leaves perk up (`C1`, `C2`).
3. **Round 2 (`00:19.5–00:28.5`):** Open pot neck loses water quickly to sun evaporation and invites mosquito larvae (`C3`) → cap the mouth with a snug terracotta saucer lid → water level holds and mosquitoes are blocked (`C3`).
4. **Round 3 (`00:28.5–00:37.5`):** Week 2, outer seedlings stay stunted while inner ones thrive because seepage radius stops around ~15–20 cm from the clay wall (`C4`) → move seedlings closer into the moist halo ring → roots immediately grow toward and hug the sweating terracotta (`C4`).
5. **Round 4 (`00:37.5–00:46.5`):** Midday tropical sun bakes the bare topsoil into dry cracks, draining the pot faster (`C5`) → spread dry straw/leaf mulch across the bed surface → soil stays cool and damp, stretching one refill to 4–5 days (`C5`).
6. **Round 5 (`00:46.5–00:55.5`):** Heavy tropical rain floods the flat plot and threatens root rot (`C6`) → raise the bed lip and cut a shallow perimeter drainage trench beside the bed → storm runoff drains cleanly while roots stay aerated (`C6`).
7. **Round 6 (`00:55.5–01:04.5`):** Month 2, taller fruiting tomato stems sag onto damp mulch (`C7`) → drive bamboo stakes (*ajir bambu*) beside each plant and tie stems loosely → green-to-red tomato clusters hang clean off the ground (`C7`).
8. **Round 7 (`01:04.5–01:13.5`):** Turbid well-water silt coats the inner clay wall and slows seepage (`C8`) → pour refill water through a fine cloth strainer over the pot neck → pores stay clear and seepage stays steady (`C8`).
9. **Stable system (`01:13.5–01:20.5`):** Wide proof of all 7 upgrades working together through sun and rain (`C1–C8`).
10. **Harvest & gross estimate (`01:20.5–01:32.5`):** Pick ripe red tomatoes from the 6 plants into a woven basket and weigh `10 kg` beside the finished bed; world-anchored paper price tag reads `10 kg × Rp9.800 ≈ Rp98.000` (`estimasi harga pasar Jatim / Des 2026`, conservative rounding of SISKAPERBAPO Disperindag Jawa Timur 2026-12-03 Tomat Merah Rp9.830/kg, `C9`).
11. **Golden-dusk wide closing (`01:32.5–01:41.5`):** Pull-out across the sunlit-dusk yard with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in.

## Hook options (v1 — delegated selection under active automation)

All 3 options satisfy `EDITORIAL.md#hook-pattern`, `first_sentence_max_seconds <= 10.0 s`, `"tapi"` turn by `<= 12.0 s`, and vary first verb/connector from previous board episode `kolam-lobster-di-halaman` (`susun` + `lalu`).

1. **Option 1 — Bury pot + plant tomatoes → leaves still wilt from glazed pores (Recommended & Selected)**
   - **Mechanism:** Immediate tactile action (burying a clay pot in bare soil) followed by an intuitive puzzle: the pot is full of water, yet the tomato leaves still wilt!
   - **Spoken opening:** `"Kalo kamu tanam kendi gerabah di bedengan halaman, kemudian kamu isi air dan tanam tomat di sekelilingnya, kamu sudah punya kebun irigasi kendi. Tapi dua hari kemudian, daun tomatnya tetap layu."` *(First sentence: 23 words, ~8.8 s at 2.6 wps; `"Tapi"` at ~9.2 s.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit backyard earth bed with a glossy glazed clay pot and trowel; at `0.25 s`, articulated 2-bone IK keeper lowers the pot into the hole and packs soil around its neck.
   - **On-screen line:** Opening cover (`78 px` Bricolage Grotesque 800): **Irigasi kendi** / **di halaman sendiri** (`#FFD44D` on line 2), plus progressive `46 px` DM Sans 800 captions from frame 0.
   - **Appeal & promise:** Instant visual mystery that forces the viewer to understand *why* unglazed porous clay works — the exact breakthrough behind olla irrigation.

2. **Option 2 — Open buried pot → fast evaporation & mosquitoes**
   - **Mechanism:** Practical maintenance surprise on a tropical yard.
   - **Spoken opening:** `"Kalo kamu kubur kendi tanah liat di tanah kosong, habis itu kamu isi penuh air dan tanam bibit tomat, kamu sudah punya irigasi kendi. Tapi baru seminggu, airnya habis dan penuh jentik."` *(First sentence: 23 words, ~8.8 s.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare soil corner; keeper digs and seats the unglazed pot within `0.3 s`.
   - **On-screen line:** Cover **Irigasi kendi** / **di halaman sendiri** + progressive captions.
   - **Appeal & promise:** Relatable tropical problem, though it skips the core "why unglazed terracotta sweats" aha moment at Round 1.

3. **Option 3 — Wide spacing → outer seedlings wilt**
   - **Mechanism:** Spatial radius contrast between near and far seedlings.
   - **Spoken opening:** `"Kalo kamu benamkan kendi air di tengah bedengan, setelah itu kamu tanam bibit tomat berjajar di sampingnya, kamu sudah punya kebun irigasi kendi. Tapi bibit yang paling pinggir malah kering."` *(First sentence: 22 words, ~8.5 s.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare soil bed; keeper seats pot and plants wide rows within `0.3 s`.
   - **On-screen line:** Cover **Irigasi kendi** / **di halaman sendiri** + progressive captions.
   - **Appeal & promise:** Good visual radius check, better placed as Round 3 after unglazed seepage is established.

**Selection (`agent-verified under active --automation=after-topic`):** Selected **Option 1**. It puts the core scientific breakthrough of olla irrigation (unglazed porous clay sweating via soil tension) right at Round 1, gives the strongest visual cutaway payoff, and uses fresh verb/connector (`tanam` + `kemudian`).

## Script check (v1 — agent-verified under active automation)

- **Spoken word count & budget:** **265 spoken words** (`29 + 24 + 25 + 25 + 26 + 26 + 23 + 24 + 17 + 23 + 23`). At Pribs's established pace (`~2.6–2.7 wps`), predicted narration is `~98–102 s` and 1× film is `~104 s` (delivered `~83.2 s` at `1.25×`), squarely inside the `90.0–112.5 s` 1× contract window. Re-budgeted after single-take synthesis.
- **First sentence:** 22 words (`"Kalo kamu tanam kendi di bedengan halaman, kemudian kamu isi air dan tanam tomat di sekitarnya, kamu sudah punya kebun irigasi kendi."`), predicted `~8.2 s` (`<= 10.0 s`); `"Tapi"` turn at `~8.6 s` (`<= 12.0 s`).
- **Selected hook three parts:** (1) Spoken: Option 1 verbatim; (2) Frame 0: bare sunlit backyard earth bed with glazed pot + trowel, keeper begins digging/burying pot at `0.25 s`; (3) On-screen: cover **Irigasi kendi** / **di halaman sendiri** (`78 px` Bricolage Grotesque 800) + progressive `46 px` DM Sans 800 captions.
- **Cold-read check:** Read complete 265-word spoken sequence alone without headings or cues — `"kamu"` resolves cleanly to the sole backyard builder throughout; every problem cause and fix follows logically from speech alone; zero jargon or unresolved pronouns; no channel intro or follow prompt.
- **Contract judged rules (script scope):**
  - `build-first`: **PASS** — completes all 4 slots with concrete actions on a bare bed, first version in use, observable wilt problem, ordinary punctuation.
  - `shortfall-before-fix`: **PASS** — 7 distinct single-cause rounds (glazed pores, open-neck evaporation/mosquitoes, seepage radius, sun crusting, tropical rain flooding, fruiting stem sag, silt pore clogging), each `~8.5–9.5 s`, varied natural transitions (`Tapi` used once in hook only).
  - `same-system`: **PASS** — all 7 upgrades accumulate in the same backyard tomato bed.
  - `final-job`: **PASS** — Scene 9 proves stability across sun and rain before harvest.
  - `income-scene`: **PASS** — Scene 10 weighs `10 kg` beside finished bed with `10 kg × Rp9.800 ≈ Rp98.000` (`estimasi harga pasar Jatim / Des 2026`, SISKAPERBAPO 2026-12-03), no profit promise.
  - `event-map`: **PASS** — 17 distinct construction/operating events; every finished component is added on screen.
  - `closing-lines`: **PASS** — congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero follow prompt.
  - `ear-test`: **PASS** — followable from narration alone.

## Status & next action

- `stage: drive_upload`, `status: awaiting_review`
- **Completed:** Brief, research (`SOURCES.md`), verified script (`SCRIPT.md`), Visual v6 storyboard (`storyboard` gate passed), single-take Pribs `eleven_v4` narration (`102.191 s`) + 36 organic SFX (0 BGM), HyperFrames Visual v6 composition, Round 2 independent jury review (**APPROVED**, mean `8.64/10`, 19/19 judged rules PASS, 0 P0 / 0 P1), `verification` gate (`passed`), `export` gate (`passed`), 1.25× loudnorm export (`83.58 s`, `-14.03 LUFS`, `-0.93 dBTP`), `1.25×` sidecar `.srt`, standalone T1 `exports/thumbnail.png`, and `CONTENT_PACKAGE.md`.
- **Blocked on Google Drive storage quota:** `python .agents/skills/shortform-production/scripts/gdrive.py sync irigasi-kendi-tomat-halaman` failed with `HTTP 403 storageQuotaExceeded` (`The user's Drive storage quota has been exceeded.`).
- **Next action:** Free space in Google Drive, then verify all 4 deliverables exist in `productions/irigasi-kendi-tomat-halaman/` (`exports/irigasi-kendi-tomat-halaman-1.25x.mp4`, `exports/irigasi-kendi-tomat-halaman-1.25x.srt`, `exports/thumbnail.png`, and `CONTENT_PACKAGE.md` — note `.mp4` and `.srt` are gitignored, so run from this session workspace or place the delivered files from session attachments into `exports/` before syncing; do not run `gdrive.py sync` on a fresh clone without them), rerun `python .agents/skills/shortform-production/scripts/gdrive.py sync irigasi-kendi-tomat-halaman`, confirm all 4 files uploaded, and update `TRACKER.json` status to `complete`.
