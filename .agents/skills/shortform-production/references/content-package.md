# Content packaging

Read this guide for the `content_package` stage after verified export, or when creating or revising a package for an existing export. Store the package at `productions/<slug>/CONTENT_PACKAGE.md`.

## Establish the delivered version

Read `EPISODE.md`, the selected board's editorial and `ACCOUNTS.json` destination direction, the final script, relevant sources, and the export verification. Tie the package to the actual delivered version and filenames. Use the production's audience-facing language and account voice.

Reuse the intended platforms recorded in the brief or inherited from the board's `ACCOUNTS.json`. When no platform is specified, prepare a platform-neutral package and record that assumption; ask only if destination-specific requirements materially affect completion. Adapt copy for each confirmed destination when useful, unless the selected board's editorial guidance sets a shared package: then write one title set, description, hashtag set and keyword list used unchanged for every destination, kept within the strictest destination limit. Check current official requirements through the project's research workflow before asserting platform limits or required upload fields.

## Write the package

Treat the **title (or opening caption line on IG/FB/TikTok) and the cover/thumbnail text as ONE pairing**—different words, same promise. Repeating the same words on both wastes half the click surface.

### Write 10 titles, lint all, keep the top 3

Draft 10 title candidates across varied mechanisms (check recent board variety with `package_lint.py --audit-board <board>` so a channel does not fall into monotonous openings), lint them together with the actual cover/thumbnail text and active platforms, and keep the top 3 (1 recommended + 2 distinct alternatives):

```bash
python .agents/skills/shortform-production/scripts/package_lint.py --titles-file titles.txt --cover "<cover or thumbnail text>" --platforms <comma-list>
```

Apply platform-aware rules (for shared packages across multiple destinations, enforce the strictest active limit automatically):

- **Visual ↔ copy pairing (all platforms):** Cover/thumbnail text stays at `<= 3–4 words` so it survives feed size, and does not echo `>= 50–70%` of the title's content words.
- **Front-loading & anti-slop (all platforms):** Put the concrete subject in the first 3 words (no all-filler starts), favor a verifiable number/object/date over vague hype adjectives, keep ALL-CAPS to `<= 2` emphasis words (unless the board contract explicitly sets `packaging.title_case: "upper"` for full-CAPSLOCK titles), and honor board `voice.banned_phrases` / `voice.wont_claim`.
- **Truncation & feed folds:**
  - *YouTube Shorts & Long-Form:* report mobile feed preview (`~40 chars`—check the subject survives), target `<= 60 chars` for desktop search, never exceed `100 chars`; put the core payoff in the first 2 description lines above `...more`; keep tags to `<= 15` focused disambiguation terms.
  - *Instagram Reels, Facebook Reels & TikTok:* keep the opening caption hook line inside the feed fold (`<= 125 chars` IG/FB, `<= 100 chars` TikTok) so the hook reads before `...more`; keep hashtags concise (`3–8`).
- **3-Query Search Test (all platforms):** Include a short `### Target Search Queries` block (3 real queries a viewer would type) and verify their core words appear naturally in the **Title + top 2 description lines** (YouTube) or **caption line 1 + cover/on-screen copy** (Instagram, Facebook, TikTok).
- **YouTube Chapters (long-form 16:9 YouTube only):** Generate draft timestamps from `video/timing.json` via `package_lint.py --chapters-from productions/<slug>/video/timing.json`, retitle each entry into a crisp 3–5 word section promise, and validate YouTube's three mandatory rules (`00:00` start, `>= 3` chapters, every chapter `>= 10 s`). Skip chapters on short-form-only packages.

Keep publishable copy separate from editorial notes so it can be copied directly when uploading manually on each platform. Include:

| Field | Content |
| --- | --- |
| Title | One recommended title and two alternatives with different hooks (picked from 10 linted candidates), faithful to the video's actual promise and paired with the cover/thumbnail text. |
| Description / caption | One ready-to-paste version for each confirmed destination, or one shared/neutral version. Carry the central idea above the platform fold, useful context, chapters (YouTube long-form), and a CTA when it serves the board's purpose. Include source credits or disclosures where the production requires them. |
| Hashtags | A concise, relevant set (typically 3–8) aligned with topic and audience. Keep these separate from discovery keywords. |
| Tags / keywords | Focused topic and disambiguation phrases (`<= 15` for YouTube) in a copyable comma-separated list. Identify these as editorial keywords when the destination has no dedicated tag field. |
| Target search queries | Three concrete search queries the video should win (used by `package_lint.py` for the 3-Query Search Test). |
| Cover text | Short (`<= 3–4 words`) recommendation that complements rather than repeats the title, consistent with the existing cover or opening frame. Label an unimplemented suggestion; creating or changing cover artwork follows the accepted production scope. When the board defines a thumbnail, link its PNG (`exports/thumbnail.png`) for manual upload. |
| Delivery metadata | Production slug, board/destination accounts when known, language, intended destinations, delivered version, and relative links to video, caption files, and cover when present. Record actual video duration, dimensions/aspect ratio, format, and caption mode (burned in, sidecar, both, or none) from the file and verification evidence. |

Add a pinned comment, engagement prompt, account mentions, credits, or content notices only when supported by the content and board. When affiliate mode is active for this episode (see [affiliate](affiliate.md)), include the verified 1–3 product links (without rupiah prices) and plain Shopee affiliate disclosure inside the shared caption, add a copy-ready `### Pinned Comment` fenced block with the same product links, and verify the package with `python .agents/skills/shortform-production/scripts/affiliate.py check-package productions/<slug>/CONTENT_PACKAGE.md --expected-url <url>` before marking `content_package` complete. Never leave placeholder affiliate links in `CONTENT_PACKAGE.md`. Keep unknown optional upload settings explicitly unset. Publication date, timezone, visibility, audience designation, sponsorship, and rights declarations require actual production context or a user decision; do not invent them to fill a template.

Titles and descriptions must preserve the final script's claim boundaries. Keep research links traceable to `SOURCES.md` where factual context needs attribution. Avoid unsupported claims, unrelated trending tags, and promises that the video does not fulfill. Reuse known attribution or disclosure obligations from the production assets.

## Verify and hand off

Run the multi-platform package gate before marking `content_package` complete:

```bash
python .agents/skills/shortform-production/scripts/episode_qa.py --production productions/<slug> --stage package
```

Compare copy against the final script and exported content, verify metadata against the delivered file or recorded verification, resolve every linked delivery path, and fix any `title-cover-pair`, `voice-guardrails`, `youtube-chapters`, or affiliate failures. If a required fact is missing, obtain or verify it before marking the stage complete; optional unresolved manual-publishing choices can remain unset.

Record the delivered version, destination assumptions, and next action in `EPISODE.md`, then update the tracker to `stage: content_package`, `status: complete`.

- When `--until=content_package` (or a package-only request) is the requested endpoint, stop here without uploading to Google Drive. Present the recommended title, a short package summary, and links to the verified local video and `CONTENT_PACKAGE.md`.
- Otherwise, continue directly to the terminal `drive_upload` stage under [Google Drive upload](drive-archive.md) without another intake or permission question. In automation continuing through `drive_upload`, retain the copy and metadata internally and combine the package summary with the Google Drive folder link in the final handoff under [presentation and durable records](invocation.md#presentation-and-durable-records).
- If the run explicitly requires package review, use `awaiting_review` until that review is resolved. This stage adds no standing approval checkpoint.

For revisions, refresh only affected copy and metadata. A changed export requires checking the package against the new version; a metadata-only revision reuses valid video and audio artifacts. When the episode was already uploaded to Google Drive and Drive sync is in scope, re-run `gdrive.py sync <slug>` to update `CONTENT_PACKAGE.md` in place.
