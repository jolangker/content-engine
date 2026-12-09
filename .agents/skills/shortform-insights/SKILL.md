---
name: shortform-insights
description: Fetch, sync, link, and analyze Instagram Reels, Facebook Page Reels, and YouTube Shorts performance for a target board (`--board=<slug|all>`), including channel discovery, YouTube Brand Account OAuth setup, manual post linking, and performance briefs for topic selection and hook writing. Episode production belongs to shortform-production; board creation belongs to shortform-board.
---

# Shortform Insights

Sync official platform analytics (Meta Graph API for Instagram + Facebook, YouTube Data API v3 + YouTube Analytics API v2 for YouTube) into the shared Turso tracker database and turn measured performance into editorial decisions for a target board.

## Invocation flags

These are skill-prompt arguments, not shell flags. Parse them before running scripts or API calls; natural-language equivalents carry the same intent.

| Flag | Meaning |
| --- | --- |
| `--board=<slug\|all>` | Target board registered in the tracker DB (`tracker_db.py boards list`), or `all` for every board with configured `ACCOUNTS.json` entries. Accepts exact slug or unique display name. |
| `--sync` | Pull fresh posts and metric snapshots from platform APIs before building the brief. Default when the user asks to fetch, refresh, or update insights. |
| `--cached` | Skip live API calls and read the latest stored snapshots from Turso. |
| `--comments` | Pull or read audience comments & replies (`insights.py comments sync` / `comments list`) for a target board, platform, episode, or post. |
| `--discover` | Discover Meta (IG + FB) and YouTube channels via API, match them to `boards/<slug>/ACCOUNTS.json`, and register them in `social_channels`. |
| `--platform=<all\|instagram\|youtube\|facebook>` | Scope `discover` or `sync` to one platform (default `all`). |
| `--days=<N>` | Lookback window in days for `sync` and `brief` (default `90`). |
| `--limit=<N>` | Maximum recent posts fetched per channel during `sync` (default `25`). |
| `--link=<slug>:<url_or_post_key>` | Manually link a synced post permalink or `post_key` to a `production_slug` (manual links survive later syncs). |
| `--auth=youtube:<alias>` | Run browser OAuth 2.0 for a YouTube Brand Account to mint `YOUTUBE_REFRESH_TOKEN_<ALIAS>`. |

## Resolve the target board first

1. Validate flag names and values. Reject an empty, ambiguous, or nonexistent `--board` value before calling APIs; list valid registered boards from `python .agents/skills/shortform-production/scripts/tracker_db.py boards list`. Never silently substitute another board.
2. If `--board` is omitted (bare invocation), list registered boards that have non-empty `boards/*/ACCOUNTS.json` and ask which board (or `all`) to target.
3. For `--auth=...`, credential setup, missing tokens, or empty Meta/YouTube discovery results, read [setup and credentials](references/setup.md) before acting.

## Execute the requested branch

All commands run `python .agents/skills/shortform-insights/scripts/insights.py` (Doppler primary, root `.env` fallback via `env_loader.py`; never prints secrets and never modifies `boards/*/ACCOUNTS.json`).

| Branch | Sequence and completion criterion |
| --- | --- |
| **Auth / setup** (`--auth=youtube:<alias>` or credential setup) | Follow [setup and credentials](references/setup.md). Done when the token key is printed with confirmed channel identity or the concrete Meta/GCP setup step is handed off. |
| **Manual link** (`--link=<slug>:<ref>`) | Run `insights.py link <slug> <ref>`, then refresh the brief if requested. Done when the link returns `status: "ok"`. |
| **Cached brief only** (`--cached`, or called internally by `shortform-production` for topic/hook selection) | Run `insights.py brief --board <slug> --days <days>`. Done when benchmarks, formula breakdown, qualified outliers (`>= 1.5x` median), top/bottom episodes with diagnosis, cached **Audience Comment Signals** (when `post_comments` has stored rows), and caveats are reported honestly (including `no_data` if nothing is synced yet). |
| **Retention cliff diagnostic** (when an audience-retention CSV export is supplied) | Run `insights.py retention <retention.csv> --production productions/<slug>` (maps steepest drops directly to `video/timing.json` scene IDs and spoken lines, separating `HOOK LEAK`, `CLIFFS`, `SLIDE`, and healthy-retention packaging issues). |
| **Competitor / niche outlier swipe** (multi-platform public listings JSON) | Run `insights.py outliers <collected.json> --min 1.5` (ranks posts by multiple over each channel's own median across IG/FB/YT/TikTok, skipping channels with `< 4` posts, and tags visible title/opener formulas). |
| **Live fetch & analysis** (default for `--board=<slug\|all>` or `--sync`) | Follow the live sync sequence below. Done when every targeted channel returns `status: "ok"` (or its exact error/remediation is surfaced) and the performance readout with editorial takeaways is delivered. |
| **Audience comments sync & analysis** (`--comments`, or when asked to pull/analyze audience comments) | Run `insights.py comments sync --board <slug> --platform <platform>` (skipping sync when `--cached`), then `insights.py comments list --board <slug> --format markdown` (or `--format json`) to inspect threaded comments & replies across Instagram, Facebook, and YouTube. Done when comments are stored in `post_comments` (or exact YouTube `YOUTUBE_API_KEY` / scope remediation is surfaced) and recurring questions, objections, pricing pushback, and topic requests are summarized. |

### Live sync sequence

1. **Ensure schema and channels:** Run `insights.py channels list --board <slug>` (omit `--board` when `--board=all`). If the tables do not exist yet, run `insights.py init`. If `--discover` is set or any platform listed in `boards/<slug>/ACCOUNTS.json` is missing from `social_channels`, run `insights.py discover --board <slug> --platform <platform>`.
2. **Sync snapshots:** Run `insights.py sync --board <slug> --platform <platform> --limit <limit> --since-days <days>` (for `--board=all`, omit `--board`). Auto-matching links fetched posts to `productions/*/CONTENT_PACKAGE.md` while preserving prior manual links. When refreshing audience feedback (or `--comments` is set), also run `insights.py comments sync --board <slug> --platform <platform>` so cached **Audience Comment Signals** stay fresh for `brief` and `shortform-production`.
3. **Inspect unlinked or partial results:** If `sync` reports channel errors (for example disabled YouTube Analytics API or unassigned Meta System User assets) or missing retention metrics, inspect the diagnostic error in `raw_json` / stderr and consult [setup and credentials](references/setup.md#diagnose-empty-discovery-or-missing-retention) to give the exact fix.
4. **Generate the brief:** Run `insights.py brief --board <slug> --days <days>` (for `--board=all`, run once per synced board).

## Deliver actionable takeaways

Present the brief concisely in the workspace's conversation language:

1. **Platform benchmarks:** median views, avg watch time, retention %, 3-second hook hold (`100 - reels_skip_rate` on IG), and save+share % per platform.
2. **Hook & title formula breakdown + qualified outliers:** compare median multiples, retention, and 3s hold across recorded/classified formulas from `hook-formulas.json`, and surface `>= 1.5x` platform-median outliers (only when a platform has `>= 4` tracked posts).
3. **Top performers vs underperformers:** group linked posts by `production_slug`, pairing metrics with the episode's topic, hook formula, and concrete diagnosis (`hook_leak`, `retention_drop`, or `packaging_friction` when retention is healthy but reach is below median).
4. **Editorial signals for upcoming episodes:** call out concrete breakout thresholds (retention, 3s hold, save/share), recurring winning topic patterns, and fatigued angles.
5. **Honest caveats:** flag small sample sizes (`<5` episodes), unlinked posts, heuristic formula-classification limits (describes text structure, not causal proof of views), and newly published videos (`<48h` Meta/YouTube Analytics lag) so recent uploads are never misread as underperformers.
