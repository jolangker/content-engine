# Delivery Review — Kebun Karung Lipat Jahe Merah di Halaman

- **Production:** `karung-lipat-jahe-merah`
- **Board:** `budidaya-di-halaman` (Revision 12 — `editorial v10 / visual v6`)
- **Format:** `1080 × 1920`, `106.500 s` at 1× (`85.20 s` delivered at `1.25×` / `30 fps`, pitch-kept audio)
- **Author & Technical Verification:**
  - `hyperframes check --json`: `0` errors and `0` warnings across all categories (`layout`, `motion`, `contrast: 23/23 passed`, `craft: 586 samples`, `audio`).
  - `dom_lint.py`: `passed` (`11` scenes checked, `0` G5 anti-slop hits, `0` readcheck failures).
  - `audio_boundaries.py --export proof.mp4`: `passed` (all `10` integer-frame scene cuts verified quiet `<= -90.7 dBFS` in rendered MP4).
  - `sound_design.py --export proof.mp4`: `passed` (all `54/54` word-locked organic CC0/Pixabay cues waveform-matched + `librosa` STFT `median_vocal_band_snr_db: 34.77 dB`, `longest_severe_masking_s: 0.025 s`; `bgm: none`).
  - Native listening (`listening: agent`): listened natively to the raw ElevenLabs `eleven_v4` Pribs single take (`102.034 s`, `250` words) and the rendered proof mix (`proof-mix.mp3`). Zero leaked delivery tags, crisp Indonesian pronunciation (`trikoderma`, `paranet`, `bumbun`, `lima belas kilo`, `tiga ratus ribu`, `wedang`, `bikin di halaman`), dead-silent scene cuts, and word-locked organic foley subordinate to speech.
- **Revision History Across Independent Review Rounds:**
  - **Round 1 independent jury pass (`subagent`)** flagged 7 P0 defects (`s10` sky-piercing nail vector, sky-floating price card, left-jumping `"15 kg"`, missing `"belah karung"` slit action, and 4-sack drop; `s01` pre-populated seed rhizomes on Frame 0 and shallow rain-rot zoom; `s02/s04/s05/s06/s08` unapplied `v6ApplyPlane` zoom scaling & deleted neighbor sacks; `s05/s06/s08` low-contrast phone-scale problem/fix silhouettes; `s02–s08` premature `25%`-split visual/SFX repair triggers; exterior bamboo rails crossing subterranean cutaway windows; and flat tool silhouettes).
  - **Author rebuild** resolved every P0 and P1 item: fixed `v6ApplyPlane` / `v6WorldToScreen` scaling around `(tx, ty)` in `world-v6.js`; preserved the persistent 5-sack row across all 11 scenes with genuine `1.95×–3.25×` caption-safe `Camera2D` macro/close/medium framing and zero static camera holds; locked every round's visual repair and all `54` `sound_design.json` cues to exact spoken `"Kamu {verb}"` timestamps in `timing.json`; replaced diamond foliage with arching cut-paper lanceolate ginger blades; capped exterior bamboo rails cleanly at cutaway side pillars; added sculpted bottle sprayer, watering can, raising pole, mallet, bold yellow sick leaf, plump caterpillars, and drought fissures; rebuilt `s10` with a vertical peeled-flap split on Sack 5, two-arm timber gallows holding the `400 px` centered price tag clear above the `15 kg` dial and crimson harvest basket, and a cream-runner side table for the steaming *wedang* mug; and warmed the sunlit `HASIL` sky scrim on `exports/thumbnail.png`.
  - **Round 2 fresh-context independent jury pass (`subagent`)** cleared the build for delivery render (`PASS`, `0` open P0s, `19/19` judged rules passing, mean **`8.80 / 10`** across all 7 dimensions, range `8.4–9.2`).

## Gate record

composition_sha256: cd6f34f1a570636573bcc0340073b132db361bd9c5f480d07c5a28137d1821a9
independent_review: subagent
listening: agent
weakest_shot: s06, at 50.3s (tile s06 50.3s Caterpillar2x) the 1.95x medium canopy framing places lime-green caterpillars and leaf-edge bite notches over similarly hued green ginger blades near the horizon turf band, giving softer pest figure-ground separation at 360px phone width than the 3.1x-3.2x macro cutaways in s02 and s05
wow_upgrade: s10, rebuilt Month-10 harvest with vertical peeled-flap split on Sack 5 crumbling dark compost off 3 crimson rhizome tiers beside a two-arm timber gallows keeping the centered 400px Rp300.000 price tag clear above the live 15 kg dial, brimming ginger basket, and steaming wedang table (next polish target: punch s06 50.3s to a 2.8x upper-canopy macro and add a two-handed IK root-cluster pull into the s10 basket)

- rubric.style_fidelity: 8.8/10 — faithful Visual v6 lineless cut-paper planes, 4-value directional shading, AO contact shadows, cutaway-capped bamboo rails, peeled-flap s10 split sack, OKLCH weather/dusk shifts, and compliant T1 thumbnail
- rubric.concept_wow: 8.6/10 — clear 7-round causal progression turning 5 empty 50 kg sacks on a paved yard corner into a 3-tier crimson ginger harvest, vertical slit-sack 15 kg weigh-in with wedang jahe, and s11 replanted starter sack
- rubric.motion_craft: 8.5/10 — strict shot-scale and camera-move alternation (max_same_shot_run 1, zero consecutive pushes, zero static holds), >=90px caption clearance, grounded 2-bone IK tool contact, and beam-anchored tag swing
- rubric.design_typography: 9.0/10 — sculpted Bricolage Grotesque 800 cover and 1:1-safe T1 thumbnail, dead-center DM Sans 800 progressive captions over calm #633221 clay, centered beam-hung price tag, and yellow bikin di halaman? + @bikindihalaman.id
- rubric.finish_texture: 8.4/10 — tactile woven sack pleats, golden rice-husk flecks, charcoal husk ash, creamy-white fibrous roots, jagged drought fissures, layered dry-leaf mulch, dappled paranet sunbeams, and dusk fireflies
- rubric.sound_sync: 9.1/10 — 54/54 waveform-verified CC0/Pixabay organic cues locked within 0-50ms of spoken trigger words in timing.json, bgm: none, 34.77 dB median vocal-band SNR, and <= -90.7 dBFS quiet scene cuts
- rubric.technical: 9.2/10 — 1080x1920@30fps 106.50s 1x master (85.20s at 1.25x), zero hyperframes check errors/warnings, dom_lint passed (0 G5 / 0 readcheck fails), 100% boundary/cue verification, and standalone T1 thumbnail

- [pass] hook-frame: review-beats-1.jpg & review-phone-1.jpg R1C1 (s01 0.25s EmptySacks) open on 5 empty white 50 kg sacks on the paved corner with keeper folding rims under crisp 78px cover Kebun jahe merah / di halaman sendiri
- [pass] pictures-alone: all 32 tiles across review-beats-1/2.jpg tell the ordered build, 7 distinct problems/repairs, rain-resilience proof, slit-sack 15 kg weigh-in, wedang cup, and dusk wide closing cleanly with captions covered
- [pass] event-density: every scene s01-s11 executes 2-4 visible physical state changes on canvas (empty sacks -> soil -> sprouts -> rain rot; eyelet punch -> husk -> bricks -> drip; slit sack -> 15 kg dial -> beam tag -> wedang)
- [pass] motion-variety: neighbouring scenes strictly alternate both framing scale (wide, macro 3.1x, medium-wide, close 2.3x, medium 1.95x; max_same_shot_run 1) and camera movement (push, pan, pull; zero consecutive pushes)
- [pass] subject-scale: review-phone-1/2.jpg (360px) show the 5-sack garden spanning 65-70% width in wide shots and cutaway mechanisms / harvest station spanning 85-95% width in s02, s04, s05, s08, and s10
- [pass] ear-test: native listening of proof-mix.mp3 and cold read of all 250 spoken words confirm unambiguous kamu POV, clear pronoun resolution, and zero leaked tags
- [pass] build-first: s01 (0.015-9.745s) matches the single-run 4-slot hook formula (first sentence 6.425s <= 10s, Tapi at 6.649s <= 12s), starting on empty sacks (0.25s) through planted shoots (5.2s) to waterlogged rot (9.5s)
- [pass] shortfall-before-fix: s02-s08 deliver 7 distinct single-cause rounds (8.80-10.70s each at 1x) testing each fix immediately on screen with varied natural transitions and zero repeated Tapi
- [pass] same-system: all 7 cumulative upgrades (bricks, eyelets, paranet, unrolled cuffs, husk ash, cutaway-capped bamboo rails, dry-leaf mulch) persist on the same 5-sack paved corner through s09-s11
- [pass] final-job: s09 (76.20-84.30s, tiles 77.8s & 83.6s) proves the completed 5-sack setup coping cleanly with heavy rain and bright sun while 3 dense crimson rhizome tiers fill each sack before s10
- [pass] income-scene: s10 (84.30-96.60s, tiles 89.0s-96.2s) slits Sack 5 and weighs 15 kg beside the 5-sack landmark with a beam-hung 400px paper tag reading 15 kg x Rp20.000, yellow Rp300.000, and estimasi pasar lokal Des 2026 held 3.48s
- [pass] event-map: 17 physical construction, failure, repair, proof, and harvest events carry the 106.50s 1x runtime with every finished component installed visibly by the keeper
- [pass] closing-lines: s11 (97.52-104.36s) congratulates the completed red ginger sack garden and asks the consecutive bikin di halaman question with zero channel intro and zero follow CTA
- [pass] closing-signature: s11 105.9s locks #FFD44D yellow across bikin di halaman? with @bikindihalaman.id faded beneath and no in-video end card; separate exports/thumbnail.png delivers the 1:1-safe T1 Before/After diagonal split
- [pass] diorama-cutaway: all 11 scenes use lineless 2.5D cut-paper planes, 4-value directional faces, AO boot/vessel shadows, dappled paranet light, unobstructed 3-layer cutaway sacks, and grounded 2-bone IK tool interactions
- [pass] reframing: caption-safe Camera2D choreography alternates push/pan/pull with >=90px clearance above y=1380 captions, max_same_shot_run 1, and zero static holds past 3.0s
- [pass] living-world: 5-plane parallax with clouds, birds, swaying banana/lanceolate foliage, rain streaks, dappled light, dusk window glow, and fireflies stays alive while keeping #633221 deep clay calm behind captions
- [pass] event-sfx: 54/54 word-locked organic CC0/Pixabay cues verified in proof.mp4 by sound_design.py (0.0s offset, 34.77 dB vocal SNR, bgm: none) and native agent listening
- [pass] vessel-scale: decisive 5-sack row spans 65-70% width in wide views and 85-95% width in close/macro cutaways (s02, s04, s05, s08) and s10 while retaining neighbor sack and yard landmarks

- P1 · t=50.30s · s06 caterpillar canopy framing · Lime-green caterpillars over green ginger foliage at 1.95x medium scale have modest hue contrast at 360px width → punch in to ~2.8x canopy macro or darken backing silhouette on future polish · open
- P1 · t=20.40s & 86.90s · s03/s10 wide keeper stature · Keeper height in wide shots is slightly compact relative to tall sacks compared to macro cutaways → harmonize wide keeper scale closer to 1.4x sack height on future polish · open
- P1 · t=5.20s–20.40s · s01–s03 starter seed rhizome width · Month 0–1 seed rhizomes are drawn ~55% sack width for mobile legibility → start slightly narrower in s01–s03 to heighten contrast against Month-10 3-tier stacks · open
