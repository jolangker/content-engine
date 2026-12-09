"""YouTube Data API v3 + YouTube Analytics API v2 adapter.

Supports separate Google accounts per YouTube channel via aliased refresh tokens
(e.g. ``YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN``), while reusing the shared
``GOOGLE_CLIENT_ID`` / ``GOOGLE_CLIENT_SECRET`` from the workspace GCP project
(or optional ``YOUTUBE_CLIENT_ID`` / ``YOUTUBE_CLIENT_SECRET`` overrides).
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
import re
import secrets
import sys
from typing import Any
import urllib.parse
import webbrowser

from .base import (
    ChannelInfo,
    CommentRecord,
    DEFAULT_HTTP_TIMEOUT,
    InsightsAdapterError,
    MetricSnapshot,
    PostRecord,
    http_json,
    is_placeholder_value,
    normalize_env_suffix,
    resolve_aliased_secret,
    safe_float,
    safe_int,
)


OAUTH_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token'
YOUTUBE_DATA_BASE = 'https://www.googleapis.com/youtube/v3'
YOUTUBE_ANALYTICS_BASE = 'https://youtubeanalytics.googleapis.com/v2'
YOUTUBE_SCOPES = (
    'https://www.googleapis.com/auth/youtube.readonly',
    'https://www.googleapis.com/auth/youtube.force-ssl',
    'https://www.googleapis.com/auth/yt-analytics.readonly',
)
ISO_DURATION_RE = re.compile(
    r'^P(?:(?P<days>\d+)D)?(?:T(?:(?P<hours>\d+)H)?(?:(?P<minutes>\d+)M)?(?:(?P<seconds>\d+(?:\.\d+)?)S)?)?$'
)


def parse_iso8601_duration(value: str | None) -> float | None:
    """Parse ISO-8601 duration strings such as ``PT1M27S`` into seconds."""
    if not value:
        return None
    match = ISO_DURATION_RE.match(value.strip())
    if not match:
        return None
    days = float(match.group('days') or 0)
    hours = float(match.group('hours') or 0)
    minutes = float(match.group('minutes') or 0)
    seconds = float(match.group('seconds') or 0)
    total = days * 86400.0 + hours * 3600.0 + minutes * 60.0 + seconds
    return round(total, 2) if total > 0 else 0.0


def build_auth_url(client_id: str, redirect_uri: str, state: str) -> str:
    params = {
        'client_id': client_id,
        'redirect_uri': redirect_uri,
        'response_type': 'code',
        'scope': ' '.join(YOUTUBE_SCOPES),
        'access_type': 'offline',
        'prompt': 'consent select_account',
        'state': state,
    }
    return f'{OAUTH_AUTH_URL}?{urllib.parse.urlencode(params)}'


def _parse_iso_timestamp(value: str | None) -> datetime | None:
    if not value:
        return None
    text = value.strip()
    if text.endswith('Z'):
        text = text[:-1] + '+00:00'
    try:
        return datetime.fromisoformat(text).astimezone(timezone.utc)
    except ValueError:
        return None


class YouTubeInsightsAdapter:
    """Official YouTube Data API v3 + YouTube Analytics API v2 adapter."""

    def __init__(
        self,
        env: dict[str, str],
        *,
        timeout: int = DEFAULT_HTTP_TIMEOUT,
        opener=None,
    ) -> None:
        self.env = env
        self.timeout = timeout
        self.opener = opener
        self._access_token_cache: dict[str, str] = {}

    def resolve_oauth_client(
        self,
        *,
        client_id: str | None = None,
        client_secret: str | None = None,
    ) -> tuple[str, str]:
        resolved_id = (client_id or '').strip()
        resolved_secret = (client_secret or '').strip()

        if is_placeholder_value(resolved_id):
            for key in ('YOUTUBE_CLIENT_ID', 'GOOGLE_CLIENT_ID'):
                val = self.env.get(key, '').strip()
                if not is_placeholder_value(val):
                    resolved_id = val
                    break
        if is_placeholder_value(resolved_secret):
            for key in ('YOUTUBE_CLIENT_SECRET', 'GOOGLE_CLIENT_SECRET'):
                val = self.env.get(key, '').strip()
                if not is_placeholder_value(val):
                    resolved_secret = val
                    break

        if is_placeholder_value(resolved_id) or is_placeholder_value(resolved_secret):
            raise InsightsAdapterError(
                'Google OAuth client credentials are missing. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET '
                '(or YOUTUBE_CLIENT_ID / YOUTUBE_CLIENT_SECRET) in Doppler or root .env.',
                platform='youtube',
            )
        return resolved_id, resolved_secret

    def resolve_refresh_token(
        self,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
    ) -> tuple[str, str]:
        token, key = resolve_aliased_secret(
            self.env,
            'YOUTUBE_REFRESH_TOKEN',
            token_env_key=token_env_key,
            aliases=aliases,
        )
        if not token or not key:
            alias_hint = ''
            for a in aliases:
                suf = normalize_env_suffix(a)
                if suf:
                    alias_hint = f' (or YOUTUBE_REFRESH_TOKEN_{suf})'
                    break
            raise InsightsAdapterError(
                f'YouTube refresh token is not configured. Set YOUTUBE_REFRESH_TOKEN{alias_hint} '
                'in Doppler or root .env, or run `insights.py youtube auth --alias <name>`.',
                platform='youtube',
            )
        return token, key

    def exchange_token(self, form_fields: dict[str, str]) -> dict[str, Any]:
        parsed = http_json(
            OAUTH_TOKEN_URL,
            method='POST',
            form_data=form_fields,
            timeout=self.timeout,
            opener=self.opener,
            platform='youtube',
        )
        if not isinstance(parsed, dict) or not parsed.get('access_token'):
            raise InsightsAdapterError(
                'Google OAuth token response did not include an access_token',
                platform='youtube',
            )
        return parsed

    def get_access_token(
        self,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
    ) -> tuple[str, str]:
        refresh_token, resolved_key = self.resolve_refresh_token(token_env_key=token_env_key, aliases=aliases)
        if resolved_key in self._access_token_cache:
            return self._access_token_cache[resolved_key], resolved_key
        client_id, client_secret = self.resolve_oauth_client()
        token_resp = self.exchange_token(
            {
                'client_id': client_id,
                'client_secret': client_secret,
                'refresh_token': refresh_token,
                'grant_type': 'refresh_token',
            }
        )
        access_token = str(token_resp['access_token'])
        self._access_token_cache[resolved_key] = access_token
        return access_token, resolved_key

    def resolve_api_key(
        self,
        *,
        aliases: tuple[str | None, ...] = (),
    ) -> tuple[str | None, str | None]:
        """Resolve an optional YouTube Data API key (``YOUTUBE_API_KEY`` or ``GOOGLE_API_KEY``)."""
        key, env_key = resolve_aliased_secret(self.env, 'YOUTUBE_API_KEY', aliases=aliases)
        if key and env_key:
            return key, env_key
        fallback = self.env.get('GOOGLE_API_KEY', '').strip()
        if not is_placeholder_value(fallback):
            return fallback, 'GOOGLE_API_KEY'
        return None, None

    def _yt_get(
        self,
        base_url: str,
        path: str,
        access_token: str | None,
        params: dict[str, Any],
        *,
        api_key: str | None = None,
    ) -> dict[str, Any]:
        clean_params = {k: str(v) for k, v in params.items() if v is not None}
        headers: dict[str, str] | None = None
        if api_key:
            clean_params['key'] = api_key
        elif access_token:
            headers = {'Authorization': f'Bearer {access_token}'}
        url = f'{base_url}/{path.lstrip("/")}?{urllib.parse.urlencode(clean_params)}'
        parsed = http_json(
            url,
            headers=headers,
            timeout=self.timeout,
            opener=self.opener,
            platform='youtube',
        )
        if not isinstance(parsed, dict):
            raise InsightsAdapterError(f'Unexpected response from YouTube API for {path}', platform='youtube')
        return parsed

    def discover_channels_with_access_token(
        self,
        access_token: str,
        *,
        token_env_key: str,
    ) -> list[ChannelInfo]:
        payload = self._yt_get(
            YOUTUBE_DATA_BASE,
            'channels',
            access_token,
            {'part': 'snippet,contentDetails,statistics', 'mine': 'true', 'maxResults': 50},
        )
        items = payload.get('items')
        if not isinstance(items, list):
            return []

        channels: list[ChannelInfo] = []
        for item in items:
            if not isinstance(item, dict) or not item.get('id'):
                continue
            channel_id = str(item['id'])
            snippet = item.get('snippet') if isinstance(item.get('snippet'), dict) else {}
            content_details = item.get('contentDetails') if isinstance(item.get('contentDetails'), dict) else {}
            related = content_details.get('relatedPlaylists') if isinstance(content_details.get('relatedPlaylists'), dict) else {}
            stats = item.get('statistics') if isinstance(item.get('statistics'), dict) else {}

            title = str(snippet.get('title') or channel_id)
            custom_url = str(snippet.get('customUrl') or '').strip().lstrip('@')
            handle = custom_url or title
            channels.append(
                ChannelInfo(
                    platform='youtube',
                    handle=handle,
                    external_id=channel_id,
                    display_name=title,
                    token_env_key=token_env_key,
                    extra={
                        'uploads_playlist_id': related.get('uploads'),
                        'custom_url': snippet.get('customUrl'),
                        'subscriber_count': safe_int(stats.get('subscriberCount')),
                        'video_count': safe_int(stats.get('videoCount')),
                    },
                )
            )
        return channels

    def discover_channels(
        self,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
    ) -> list[ChannelInfo]:
        access_token, resolved_key = self.get_access_token(token_env_key=token_env_key, aliases=aliases)
        return self.discover_channels_with_access_token(access_token, token_env_key=resolved_key)

    def _get_uploads_playlist_id(self, access_token: str, channel_id: str) -> str:
        payload = self._yt_get(
            YOUTUBE_DATA_BASE,
            'channels',
            access_token,
            {'part': 'contentDetails', 'id': channel_id},
        )
        items = payload.get('items')
        if isinstance(items, list) and items:
            content_details = items[0].get('contentDetails') or {}
            related = content_details.get('relatedPlaylists') or {}
            uploads = related.get('uploads')
            if uploads:
                return str(uploads)
        # Standard YouTube uploads playlist convention: replace leading UC with UU
        if channel_id.startswith('UC') and len(channel_id) > 2:
            return 'UU' + channel_id[2:]
        raise InsightsAdapterError(
            f'Could not resolve uploads playlist for YouTube channel {channel_id}',
            platform='youtube',
        )

    def _fetch_analytics_by_video(
        self,
        access_token: str,
        channel_id: str,
        video_ids: list[str],
        *,
        start_date: str,
        end_date: str,
    ) -> dict[str, dict[str, Any]]:
        metrics = (
            'views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,'
            'likes,comments,shares,subscribersGained'
        )
        analytics_map: dict[str, dict[str, Any]] = {}
        # YouTube Analytics API allows up to ~200 video IDs per filter batch
        chunk_size = 150
        for idx in range(0, len(video_ids), chunk_size):
            chunk = video_ids[idx : idx + chunk_size]
            params = {
                'ids': f'channel=={channel_id}',
                'startDate': start_date,
                'endDate': end_date,
                'metrics': metrics,
                'dimensions': 'video',
                'filters': 'video==' + ','.join(chunk),
                'maxResults': len(chunk),
            }
            try:
                payload = self._yt_get(YOUTUBE_ANALYTICS_BASE, 'reports', access_token, params)
            except InsightsAdapterError as exc:
                # Retry with channel==MINE if explicit channel ID fails permission check
                if exc.status in (400, 403):
                    params['ids'] = 'channel==MINE'
                    payload = self._yt_get(YOUTUBE_ANALYTICS_BASE, 'reports', access_token, params)
                else:
                    raise

            headers = payload.get('columnHeaders') or []
            col_names = [str(h.get('name') or '') for h in headers if isinstance(h, dict)]
            rows = payload.get('rows') or []
            for row in rows:
                if not isinstance(row, list) or len(row) != len(col_names):
                    continue
                record = dict(zip(col_names, row))
                vid = str(record.get('video') or '')
                if vid:
                    analytics_map[vid] = record
        return analytics_map

    def fetch_youtube_posts(
        self,
        channel_id: str,
        *,
        handle: str,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
        uploads_playlist_id: str | None = None,
        limit: int = 25,
        since_days: int | None = 90,
    ) -> list[PostRecord]:
        access_token, _ = self.get_access_token(token_env_key=token_env_key, aliases=aliases)
        playlist_id = uploads_playlist_id or self._get_uploads_playlist_id(access_token, channel_id)
        cutoff = (
            datetime.now(timezone.utc) - timedelta(days=since_days)
            if since_days is not None and since_days > 0
            else None
        )

        # 1. List recent uploaded video IDs
        video_ids: list[str] = []
        next_page_token: str | None = None
        while len(video_ids) < limit:
            params: dict[str, Any] = {
                'part': 'contentDetails,snippet',
                'playlistId': playlist_id,
                'maxResults': min(50, limit - len(video_ids)),
            }
            if next_page_token:
                params['pageToken'] = next_page_token
            payload = self._yt_get(YOUTUBE_DATA_BASE, 'playlistItems', access_token, params)
            items = payload.get('items')
            if not isinstance(items, list) or not items:
                break

            hit_cutoff = False
            for item in items:
                if not isinstance(item, dict):
                    continue
                cd = item.get('contentDetails') if isinstance(item.get('contentDetails'), dict) else {}
                snippet = item.get('snippet') if isinstance(item.get('snippet'), dict) else {}
                vid = cd.get('videoId') or (snippet.get('resourceId') or {}).get('videoId')
                if not vid:
                    continue
                pub_str = cd.get('videoPublishedAt') or snippet.get('publishedAt')
                pub_dt = _parse_iso_timestamp(pub_str)
                if cutoff and pub_dt and pub_dt < cutoff:
                    hit_cutoff = True
                    break
                video_ids.append(str(vid))
                if len(video_ids) >= limit:
                    break

            if hit_cutoff or len(video_ids) >= limit:
                break
            next_page_token = payload.get('nextPageToken')
            if not next_page_token:
                break

        if not video_ids:
            return []

        # 2. Fetch full snippet, duration, and realtime statistics in batches of 50
        video_items: list[dict[str, Any]] = []
        for idx in range(0, len(video_ids), 50):
            chunk = video_ids[idx : idx + 50]
            payload = self._yt_get(
                YOUTUBE_DATA_BASE,
                'videos',
                access_token,
                {'part': 'snippet,contentDetails,statistics', 'id': ','.join(chunk)},
            )
            items = payload.get('items')
            if isinstance(items, list):
                video_items.extend([row for row in items if isinstance(row, dict) and row.get('id')])

        # 3. Compute analytics date window from earliest published video through today
        earliest_dt = datetime.now(timezone.utc) - timedelta(days=since_days or 365)
        for item in video_items:
            pub_dt = _parse_iso_timestamp((item.get('snippet') or {}).get('publishedAt'))
            if pub_dt and pub_dt < earliest_dt:
                earliest_dt = pub_dt
        start_date = (earliest_dt - timedelta(days=1)).strftime('%Y-%m-%d')
        end_date = datetime.now(timezone.utc).strftime('%Y-%m-%d')

        analytics_error: str | None = None
        analytics_map: dict[str, dict[str, Any]] = {}
        try:
            analytics_map = self._fetch_analytics_by_video(
                access_token,
                channel_id,
                [str(item['id']) for item in video_items],
                start_date=start_date,
                end_date=end_date,
            )
        except InsightsAdapterError as exc:
            # Keep Data API stats if Analytics API is temporarily unavailable/unenabled,
            # recording the error in raw metadata so the caller can diagnose it.
            analytics_error = str(exc)

        posts: list[PostRecord] = []
        for item in video_items:
            vid = str(item['id'])
            snippet = item.get('snippet') if isinstance(item.get('snippet'), dict) else {}
            content_details = item.get('contentDetails') if isinstance(item.get('contentDetails'), dict) else {}
            stats = item.get('statistics') if isinstance(item.get('statistics'), dict) else {}
            analytics = analytics_map.get(vid, {})

            duration_sec = parse_iso8601_duration(content_details.get('duration'))
            is_short = duration_sec is not None and duration_sec <= 180.0
            permalink = (
                f'https://www.youtube.com/shorts/{vid}'
                if is_short
                else f'https://www.youtube.com/watch?v={vid}'
            )

            data_views = safe_int(stats.get('viewCount'))
            analytics_views = safe_int(analytics.get('views'))
            views = max([v for v in (data_views, analytics_views) if v is not None], default=None)

            likes = safe_int(stats.get('likeCount'))
            if likes is None:
                likes = safe_int(analytics.get('likes'))
            comments = safe_int(stats.get('commentCount'))
            if comments is None:
                comments = safe_int(analytics.get('comments'))
            shares = safe_int(analytics.get('shares'))
            subs_gained = safe_int(analytics.get('subscribersGained'))

            avg_watch_sec = safe_float(analytics.get('averageViewDuration'))
            if avg_watch_sec is not None:
                avg_watch_sec = round(avg_watch_sec, 2)
            avg_view_pct = safe_float(analytics.get('averageViewPercentage'))
            if avg_view_pct is not None:
                avg_view_pct = round(avg_view_pct, 2)
            est_minutes = safe_float(analytics.get('estimatedMinutesWatched'))
            total_watch_sec = round(est_minutes * 60.0, 2) if est_minutes is not None else None

            raw_meta: dict[str, Any] = {
                'statistics': stats,
                'analytics': analytics,
                'is_short': is_short,
            }
            if analytics_error:
                raw_meta['analytics_error'] = analytics_error

            posts.append(
                PostRecord(
                    platform='youtube',
                    external_post_id=vid,
                    handle=handle,
                    title=str(snippet.get('title') or ''),
                    caption=str(snippet.get('description') or ''),
                    permalink=permalink,
                    published_at=snippet.get('publishedAt'),
                    duration_sec=duration_sec,
                    metrics=MetricSnapshot(
                        views=views,
                        likes=likes,
                        comments=comments,
                        shares=shares,
                        avg_watch_sec=avg_watch_sec,
                        avg_view_pct=avg_view_pct,
                        total_watch_sec=total_watch_sec,
                        subs_gained=subs_gained,
                        raw=raw_meta,
                    ),
                )
            )
        return posts

    def _yt_comment_error_reason(self, exc: InsightsAdapterError) -> str:
        body = exc.body
        if isinstance(body, dict):
            err = body.get('error')
            if isinstance(err, dict):
                errors = err.get('errors')
                if isinstance(errors, list):
                    for item in errors:
                        if isinstance(item, dict) and item.get('reason'):
                            return str(item['reason'])
                status_text = err.get('status')
                if status_text:
                    return str(status_text)
        return ''

    def _fetch_youtube_comment_replies(
        self,
        video_id: str,
        parent_id: str,
        *,
        access_token: str | None,
        api_key: str | None,
        limit: int = 200,
    ) -> list[dict[str, Any]]:
        replies: list[dict[str, Any]] = []
        next_page: str | None = None
        while len(replies) < limit:
            params: dict[str, Any] = {
                'part': 'snippet',
                'parentId': parent_id,
                'maxResults': min(100, limit - len(replies)),
                'textFormat': 'plainText',
            }
            if next_page:
                params['pageToken'] = next_page
            payload = self._yt_get(
                YOUTUBE_DATA_BASE,
                'comments',
                access_token,
                params,
                api_key=api_key,
            )
            items = payload.get('items')
            if not isinstance(items, list) or not items:
                break
            replies.extend(r for r in items if isinstance(r, dict))
            next_page = payload.get('nextPageToken')
            if not next_page:
                break
        return replies

    def fetch_youtube_comments(
        self,
        video_id: str,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
        limit: int = 200,
        include_replies: bool = True,
        prefer_api_key: bool = True,
    ) -> list[CommentRecord]:
        """Fetch top-level comment threads (and optional replies) for one YouTube video.

        Uses ``YOUTUBE_API_KEY`` / ``GOOGLE_API_KEY`` first when configured (reads all public
        comments without requiring OAuth re-authorization), falling back to OAuth
        (which requires the ``youtube.force-ssl`` scope).
        """
        api_key: str | None = None
        access_token: str | None = None
        if prefer_api_key:
            api_key, _ = self.resolve_api_key(aliases=aliases)
        if not api_key:
            access_token, _ = self.get_access_token(token_env_key=token_env_key, aliases=aliases)

        records: list[CommentRecord] = []
        seen_ids: set[str] = set()
        next_page: str | None = None
        top_fetched = 0

        while top_fetched < limit:
            params: dict[str, Any] = {
                'part': 'snippet,replies' if include_replies else 'snippet',
                'videoId': video_id,
                'maxResults': min(100, limit - top_fetched),
                'textFormat': 'plainText',
                'order': 'relevance',
            }
            if next_page:
                params['pageToken'] = next_page
            try:
                payload = self._yt_get(
                    YOUTUBE_DATA_BASE,
                    'commentThreads',
                    access_token,
                    params,
                    api_key=api_key,
                )
            except InsightsAdapterError as exc:
                reason = self._yt_comment_error_reason(exc).lower()
                msg_lower = str(exc).lower()
                if exc.status == 403 and ('commentsdisabled' in reason or 'disabled comments' in msg_lower):
                    return []
                if exc.status == 403 and (
                    'insufficient' in msg_lower
                    or 'insufficientpermissions' in reason
                    or 'permission_denied' in reason
                ):
                    raise InsightsAdapterError(
                        'YouTube commentThreads.list returned HTTP 403 (insufficient OAuth scope). '
                        'Either set YOUTUBE_API_KEY in Doppler or root .env (fastest; reads public comments '
                        'without OAuth re-auth) or re-run `insights.py youtube auth --alias <name>` to grant '
                        'the youtube.force-ssl scope.',
                        platform='youtube',
                        status=403,
                        body=exc.body,
                    ) from None
                raise

            items = payload.get('items')
            if not isinstance(items, list) or not items:
                break

            for thread in items:
                if not isinstance(thread, dict):
                    continue
                t_snip = thread.get('snippet') if isinstance(thread.get('snippet'), dict) else {}
                top_obj = t_snip.get('topLevelComment') if isinstance(t_snip.get('topLevelComment'), dict) else {}
                top_id = str(top_obj.get('id') or thread.get('id') or '').strip()
                if not top_id or top_id in seen_ids:
                    continue
                seen_ids.add(top_id)
                top_fetched += 1
                c_snip = top_obj.get('snippet') if isinstance(top_obj.get('snippet'), dict) else {}
                total_replies = safe_int(t_snip.get('totalReplyCount')) or 0

                records.append(
                    CommentRecord(
                        platform='youtube',
                        external_post_id=str(video_id),
                        external_comment_id=top_id,
                        parent_comment_id=None,
                        author=str(c_snip['authorDisplayName']).strip() if c_snip.get('authorDisplayName') else None,
                        text=str(c_snip.get('textOriginal') or c_snip.get('textDisplay') or ''),
                        like_count=safe_int(c_snip.get('likeCount')),
                        reply_count=total_replies,
                        published_at=c_snip.get('publishedAt'),
                        raw={
                            'updated_at': c_snip.get('updatedAt'),
                            'author_channel_id': (c_snip.get('authorChannelId') or {}).get('value')
                            if isinstance(c_snip.get('authorChannelId'), dict)
                            else None,
                        },
                    )
                )

                if include_replies and total_replies > 0:
                    rep_obj = thread.get('replies') if isinstance(thread.get('replies'), dict) else {}
                    rep_items = rep_obj.get('comments') if isinstance(rep_obj.get('comments'), list) else []
                    if total_replies > len(rep_items):
                        try:
                            full_reps = self._fetch_youtube_comment_replies(
                                video_id,
                                top_id,
                                access_token=access_token,
                                api_key=api_key,
                            )
                            if full_reps:
                                rep_items = full_reps
                        except InsightsAdapterError:
                            pass
                    for rep in rep_items:
                        if not isinstance(rep, dict):
                            continue
                        rid = str(rep.get('id') or '').strip()
                        if not rid or rid in seen_ids:
                            continue
                        seen_ids.add(rid)
                        rsnip = rep.get('snippet') if isinstance(rep.get('snippet'), dict) else {}
                        records.append(
                            CommentRecord(
                                platform='youtube',
                                external_post_id=str(video_id),
                                external_comment_id=rid,
                                parent_comment_id=top_id,
                                author=str(rsnip['authorDisplayName']).strip() if rsnip.get('authorDisplayName') else None,
                                text=str(rsnip.get('textOriginal') or rsnip.get('textDisplay') or ''),
                                like_count=safe_int(rsnip.get('likeCount')),
                                reply_count=0,
                                published_at=rsnip.get('publishedAt'),
                                raw={
                                    'updated_at': rsnip.get('updatedAt'),
                                    'author_channel_id': (rsnip.get('authorChannelId') or {}).get('value')
                                    if isinstance(rsnip.get('authorChannelId'), dict)
                                    else None,
                                },
                            )
                        )
                if top_fetched >= limit:
                    break

            next_page = payload.get('nextPageToken')
            if not next_page:
                break

        return records

    def run_interactive_auth(
        self,
        *,
        alias: str | None = None,
        client_id: str | None = None,
        client_secret: str | None = None,
        port: int = 0,
        no_browser: bool = False,
    ) -> int:
        try:
            resolved_id, resolved_secret = self.resolve_oauth_client(
                client_id=client_id,
                client_secret=client_secret,
            )
        except InsightsAdapterError as exc:
            print(str(exc), file=sys.stderr)
            return 1

        suffix = normalize_env_suffix(alias)
        env_key = f'YOUTUBE_REFRESH_TOKEN_{suffix}' if suffix else 'YOUTUBE_REFRESH_TOKEN'

        expected_state = secrets.token_urlsafe(24)
        received: dict[str, str | None] = {'code': None, 'state': None, 'error': None}

        class _CallbackHandler(BaseHTTPRequestHandler):
            def do_GET(self):
                parsed = urllib.parse.urlparse(self.path)
                if parsed.path != '/callback':
                    self.send_response(404)
                    self.end_headers()
                    return
                query = urllib.parse.parse_qs(parsed.query)
                received['code'] = (query.get('code') or [None])[0]
                received['state'] = (query.get('state') or [None])[0]
                received['error'] = (query.get('error') or [None])[0]
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.end_headers()
                body = (
                    '<html><body><h2>YouTube Insights authorization received</h2>'
                    '<p>You can close this tab and return to your terminal.</p></body></html>'
                )
                self.wfile.write(body.encode('utf-8'))

            def log_message(self, format, *args):
                return

        server = HTTPServer(('127.0.0.1', port), _CallbackHandler)
        actual_port = server.server_address[1]
        redirect_uri = f'http://127.0.0.1:{actual_port}/callback'
        auth_url = build_auth_url(resolved_id, redirect_uri, expected_state)

        print(
            'Open this URL in your browser, sign in with your Google account, and explicitly select '
            'the target YouTube Brand Account / channel when Google prompts "Choose an account":'
        )
        print(auth_url)
        if not no_browser:
            webbrowser.open(auth_url)

        try:
            while received['code'] is None and received['error'] is None:
                server.handle_request()
        finally:
            server.server_close()

        if received['error']:
            print(f'Authorization failed: {received["error"]}', file=sys.stderr)
            return 1
        if received['state'] != expected_state:
            print('Authorization state mismatch (possible CSRF); aborting.', file=sys.stderr)
            return 1
        if not received['code']:
            print('No authorization code returned by Google.', file=sys.stderr)
            return 1

        token_data = self.exchange_token(
            {
                'code': received['code'],
                'client_id': resolved_id,
                'client_secret': resolved_secret,
                'redirect_uri': redirect_uri,
                'grant_type': 'authorization_code',
            }
        )
        refresh_token = token_data.get('refresh_token')
        if not refresh_token:
            print(
                'Google did not return a refresh_token. Revoke prior app access at '
                'https://myaccount.google.com/permissions and rerun auth.',
                file=sys.stderr,
            )
            return 1

        # Confirm which channel was just authorized so wrong-account sign-in is caught immediately.
        discovered = []
        try:
            discovered = self.discover_channels_with_access_token(
                str(token_data['access_token']),
                token_env_key=env_key,
            )
        except InsightsAdapterError as exc:
            print(f'Note: Could not list channel metadata yet ({exc})', file=sys.stderr)

        print('\nSuccess! Store this secret in Doppler (primary) or root .env (fallback):')
        print(f'{env_key}={refresh_token}')
        if discovered:
            print('\nAuthorized YouTube channel(s) detected for this token:')
            for ch in discovered:
                print(f'  - @{ch.handle} | title="{ch.display_name}" | channel_id={ch.external_id}')
        print(
            '\nTip: If your GCP OAuth consent screen is still in "Testing" mode, add this Google account '
            'as a Test User or publish the app to "In Production" so the refresh token does not expire after 7 days.'
        )
        return 0
