# Setup, credentials, and troubleshooting (`shortform-insights`)

Read when setting up Meta or YouTube credentials, running `--auth=youtube:<alias>`, or diagnosing empty channel discovery or missing retention metrics.

## Architecture invariants

- **Provider-free `ACCOUNTS.json`:** `boards/<slug>/ACCOUNTS.json` stores only `platform` and `handle`. Platform IDs (`ig_user_id`, `fb_page_id`, `youtube_channel_id`) and credential key names live in Turso (`social_channels`); tokens stay in Doppler (primary) or root `.env` (fallback).
- **Direct official APIs only:** Meta Graph API `v22.0+` covers Instagram Reels and Facebook Page Reels; YouTube Data API v3 + YouTube Analytics API v2 cover YouTube Shorts and videos.

## One-time credential setup

### 1. Meta Business Portfolio (Instagram + Facebook via 1 System User token)

All Pages and Instagram Professional accounts in one Meta Business Portfolio share a single never-expiring System User token without requiring public App Review:

1. In [Meta for Developers](https://developers.facebook.com/apps/), create a **Business** app linked to your Meta Business Portfolio.
2. In [Meta Business Settings → System Users](https://business.facebook.com/settings/system-users), create or select a System User (role **Admin**), then click **Assign Assets** and grant **Insights / Full control** on:
   - Each target Facebook Page (for example `Bangun Di Halaman`).
   - Each linked Instagram Professional account (for example `bikindihalaman.id`, Business or Creator linked to its Facebook Page).
   - The Meta App.
3. Click **Generate token** (expiration: **Never**) with scopes:
   - `pages_show_list`
   - `pages_read_engagement`
   - `read_insights`
   - `instagram_basic`
   - `instagram_manage_insights`
4. Store the token in Doppler (primary) or root `.env` (fallback) as `META_ACCESS_TOKEN` (or `META_ACCESS_TOKEN_<ALIAS>` when using separate Business Portfolios).

### 2. YouTube Brand Accounts (under one or multiple Google logins)

Google OAuth binds each refresh token to the **single YouTube Brand Account selected on the account chooser screen** (`channels.list(mine=true)` returns only that selected Brand Account). Reuse the workspace GCP Desktop OAuth client (`GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` from [Google Drive upload](../../shortform-production/references/drive-archive.md)):

1. In the same Google Cloud Console project, enable both **YouTube Data API v3** and **YouTube Analytics API**.
2. Publish the OAuth consent screen to **In Production** so refresh tokens do not expire after 7 days (personal use does not require Google verification).
3. Mint one aliased refresh token per Brand Account:
   ```bash
   python .agents/skills/shortform-insights/scripts/insights.py youtube auth --alias <brand>
   ```
   Sign in with the owning Google account and click the target **YouTube Brand Account** on Google's chooser screen (not the personal profile). Verify the printed `@handle` and `channel_id`.
4. Save `YOUTUBE_REFRESH_TOKEN_<ALIAS>` in Doppler (primary) or root `.env` (fallback). Running `insights.py discover` without `--youtube-alias` scans every configured `YOUTUBE_REFRESH_TOKEN` and `YOUTUBE_REFRESH_TOKEN_*` key automatically.

## Diagnose empty discovery or missing retention

- **Meta `discover` returns 0 channels with no HTTP error:** The System User token is valid, but Pages/Instagram accounts are not yet assigned under **Meta Business Settings → System Users → `<System User>` → Assign Assets**. Assigning them activates discovery immediately without regenerating the token.
- **YouTube `sync` returns views but `avg_watch_sec` / `avg_view_pct` are empty (`—`):** Inspect `raw_json.analytics_error` in `post_metrics`. If HTTP 403 reports YouTube Analytics API disabled, enable **YouTube Analytics API** in the GCP project and rerun `insights.py sync` (no re-auth needed).
- **Instagram `reels_skip_rate` or watch time missing on a brand-new post:** Meta and YouTube Analytics retention metrics can lag up to 48 hours after publication. Rerun `sync` after 48 hours; `post_metrics` appends a fresh snapshot.
- **Unmatched manual post:** Run `insights.py match --board <slug> --apply` or link explicitly via `insights.py link <production_slug> <post_url_or_key>`.
