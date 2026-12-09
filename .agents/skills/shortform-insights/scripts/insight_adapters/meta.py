"""Meta Graph API adapter for Instagram Reels and Facebook Page Reels/Videos.

One Meta Business Portfolio System User Token (``META_ACCESS_TOKEN`` or
``META_ACCESS_TOKEN_<ALIAS>``) can read both Facebook Pages and their linked
Instagram Business/Creator accounts without requiring public App Review.
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Any
import urllib.parse

from .base import (
    ChannelInfo,
    CommentRecord,
    DEFAULT_HTTP_TIMEOUT,
    InsightsAdapterError,
    MetricSnapshot,
    PostRecord,
    http_json,
    resolve_aliased_secret,
    safe_float,
    safe_int,
)


DEFAULT_META_API_VERSION = 'v22.0'
META_GRAPH_BASE = 'https://graph.facebook.com'

# Graph API v22+ unified Reels insights metrics (no deprecated plays/impressions).
IG_REEL_FULL_METRICS = (
    'views',
    'reach',
    'likes',
    'comments',
    'shares',
    'saved',
    'total_interactions',
    'ig_reels_avg_watch_time',
    'ig_reels_video_view_total_time',
    'reels_skip_rate',
)
IG_REEL_CORE_METRICS = ('views', 'reach', 'likes', 'comments', 'shares', 'saved', 'total_interactions')
IG_REEL_OPTIONAL_METRICS = ('ig_reels_avg_watch_time', 'ig_reels_video_view_total_time', 'reels_skip_rate')

FB_REEL_FULL_METRICS = (
    'blue_reels_play_count',
    'fb_reels_replay_count',
    'post_video_view_time',
    'post_video_avg_time_watched',
    'post_video_social_actions',
)
FB_REEL_FALLBACK_METRICS = (
    'blue_reels_play_count',
    'post_video_view_time',
    'post_video_avg_time_watched',
)


def _normalize_skip_rate(raw_value: Any) -> float | None:
    val = safe_float(raw_value)
    if val is None:
        return None
    # Meta may report skip rate as a 0..1 ratio or 0..100 percentage.
    if 0.0 < val <= 1.0:
        return round(val * 100.0, 2)
    return round(val, 2)


def _ms_to_sec(raw_value: Any) -> float | None:
    val = safe_float(raw_value)
    if val is None:
        return None
    return round(val / 1000.0, 2)


def _parse_iso_timestamp(value: str | None) -> datetime | None:
    if not value:
        return None
    text = value.strip()
    if text.endswith('Z'):
        text = text[:-1] + '+00:00'
    # Meta sometimes omits colon in timezone offset (+0000)
    if len(text) >= 5 and text[-5] in ('+', '-') and text[-3] != ':':
        text = text[:-2] + ':' + text[-2:]
    try:
        return datetime.fromisoformat(text).astimezone(timezone.utc)
    except ValueError:
        return None


def _extract_caption_title(caption: str) -> str:
    for line in (caption or '').splitlines():
        stripped = line.strip()
        if stripped:
            return stripped[:180]
    return ''


def _parse_insights_data(payload: object) -> dict[str, Any]:
    out: dict[str, Any] = {}
    if not isinstance(payload, dict):
        return out
    items = payload.get('data')
    if not isinstance(items, list):
        return out
    for item in items:
        if not isinstance(item, dict):
            continue
        name = item.get('name')
        if not isinstance(name, str):
            continue
        values = item.get('values')
        if isinstance(values, list) and values:
            first = values[0]
            if isinstance(first, dict) and 'value' in first:
                out[name] = first['value']
        elif 'total_value' in item and isinstance(item['total_value'], dict):
            out[name] = item['total_value'].get('value')
    return out


class MetaInsightsAdapter:
    """Official Meta Graph API adapter covering both Instagram and Facebook."""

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
        version = (env.get('META_API_VERSION') or '').strip()
        if not version or version.lower().startswith('your-'):
            version = DEFAULT_META_API_VERSION
        if not version.startswith('v'):
            version = f'v{version}'
        self.api_version = version
        self._page_token_cache: dict[tuple[str, str], str] = {}

    def resolve_token(
        self,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
    ) -> tuple[str, str]:
        token, key = resolve_aliased_secret(
            self.env,
            'META_ACCESS_TOKEN',
            token_env_key=token_env_key,
            aliases=aliases,
        )
        if not token or not key:
            raise InsightsAdapterError(
                'Meta access token is not configured. Set META_ACCESS_TOKEN (or META_ACCESS_TOKEN_<ALIAS>) '
                'in Doppler or root .env.',
                platform='meta',
            )
        return token, key

    def _graph_get(
        self,
        path: str,
        access_token: str,
        params: dict[str, Any] | None = None,
        *,
        platform: str = 'meta',
    ) -> dict[str, Any]:
        query: dict[str, str] = {}
        if params:
            for k, v in params.items():
                if v is not None:
                    query[k] = str(v)
        clean_path = path.lstrip('/')
        url = f'{META_GRAPH_BASE}/{self.api_version}/{clean_path}'
        if query:
            url = f'{url}?{urllib.parse.urlencode(query)}'
        parsed = http_json(
            url,
            headers={'Authorization': f'Bearer {access_token}'},
            timeout=self.timeout,
            opener=self.opener,
            platform=platform,
        )
        if not isinstance(parsed, dict):
            raise InsightsAdapterError(
                f'Unexpected non-object response from Meta Graph API for {clean_path}',
                platform=platform,
            )
        return parsed

    def _list_pages_raw(self, access_token: str) -> list[dict[str, Any]]:
        pages: list[dict[str, Any]] = []
        params: dict[str, Any] = {
            'fields': 'id,name,access_token,instagram_business_account{id,username,name}',
            'limit': 100,
        }
        next_after: str | None = None
        for _ in range(20):
            req_params = dict(params)
            if next_after:
                req_params['after'] = next_after
            payload = self._graph_get('me/accounts', access_token, req_params, platform='meta')
            data = payload.get('data')
            if isinstance(data, list):
                for row in data:
                    if isinstance(row, dict) and row.get('id'):
                        pages.append(row)
            paging = payload.get('paging')
            cursors = paging.get('cursors') if isinstance(paging, dict) else None
            if isinstance(paging, dict) and paging.get('next') and isinstance(cursors, dict) and cursors.get('after'):
                next_after = str(cursors['after'])
            else:
                break
        return pages

    def discover_channels(
        self,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
    ) -> list[ChannelInfo]:
        token, resolved_key = self.resolve_token(token_env_key=token_env_key, aliases=aliases)
        pages = self._list_pages_raw(token)
        channels: list[ChannelInfo] = []
        for page in pages:
            page_id = str(page['id'])
            page_name = str(page.get('name') or page_id)
            channels.append(
                ChannelInfo(
                    platform='facebook',
                    handle=page_name,
                    external_id=page_id,
                    display_name=page_name,
                    token_env_key=resolved_key,
                    extra={'has_page_token': bool(page.get('access_token'))},
                )
            )
            ig = page.get('instagram_business_account')
            if isinstance(ig, dict) and ig.get('id'):
                ig_id = str(ig['id'])
                ig_username = str(ig.get('username') or ig.get('name') or ig_id)
                ig_name = str(ig.get('name') or ig_username)
                channels.append(
                    ChannelInfo(
                        platform='instagram',
                        handle=ig_username,
                        external_id=ig_id,
                        display_name=ig_name,
                        token_env_key=resolved_key,
                        extra={'linked_fb_page_id': page_id, 'linked_fb_page_name': page_name},
                    )
                )
        return channels

    def _resolve_page_token(self, user_token: str, page_id: str) -> str:
        """Derive a Page Access Token from the System User / User token when available."""
        cache_key = (user_token, str(page_id))
        if cache_key in self._page_token_cache:
            return self._page_token_cache[cache_key]
        try:
            pages = self._list_pages_raw(user_token)
            for page in pages:
                pid = str(page.get('id') or '')
                if pid and page.get('access_token'):
                    self._page_token_cache[(user_token, pid)] = str(page['access_token'])
            if cache_key in self._page_token_cache:
                return self._page_token_cache[cache_key]
        except InsightsAdapterError:
            pass
        return user_token

    def _paginate_graph(
        self,
        path: str,
        access_token: str,
        params: dict[str, Any],
        *,
        platform: str,
        limit: int = 200,
        max_pages: int = 50,
    ) -> list[dict[str, Any]]:
        rows: list[dict[str, Any]] = []
        next_after: str | None = None
        for _ in range(max_pages):
            remaining = limit - len(rows) if limit > 0 else 50
            if limit > 0 and remaining <= 0:
                break
            req_params = dict(params)
            if limit > 0:
                req_params['limit'] = min(int(params.get('limit') or 50), remaining)
            if next_after:
                req_params['after'] = next_after
            payload = self._graph_get(path, access_token, req_params, platform=platform)
            data = payload.get('data')
            if isinstance(data, list):
                for row in data:
                    if isinstance(row, dict):
                        rows.append(row)
                        if limit > 0 and len(rows) >= limit:
                            break
            if limit > 0 and len(rows) >= limit:
                break
            paging = payload.get('paging')
            cursors = paging.get('cursors') if isinstance(paging, dict) else None
            if isinstance(paging, dict) and paging.get('next') and isinstance(cursors, dict) and cursors.get('after'):
                next_after = str(cursors['after'])
            else:
                break
        return rows

    def _fetch_ig_media_insights(self, media_id: str, access_token: str) -> tuple[dict[str, Any], list[str]]:
        unavailable: list[str] = []
        try:
            payload = self._graph_get(
                f'{media_id}/insights',
                access_token,
                {'metric': ','.join(IG_REEL_FULL_METRICS)},
                platform='instagram',
            )
            return _parse_insights_data(payload), unavailable
        except InsightsAdapterError as exc:
            if exc.status not in (400, 404):
                raise

        # Fallback: fetch core metrics first, then optional Reel-specific metrics individually
        # so one unsupported metric (e.g., <48h lag or non-reel video) does not fail the sync.
        combined: dict[str, Any] = {}
        try:
            core_payload = self._graph_get(
                f'{media_id}/insights',
                access_token,
                {'metric': ','.join(IG_REEL_CORE_METRICS)},
                platform='instagram',
            )
            combined.update(_parse_insights_data(core_payload))
        except InsightsAdapterError:
            for metric in IG_REEL_CORE_METRICS:
                try:
                    p = self._graph_get(
                        f'{media_id}/insights',
                        access_token,
                        {'metric': metric},
                        platform='instagram',
                    )
                    combined.update(_parse_insights_data(p))
                except InsightsAdapterError:
                    unavailable.append(metric)

        for metric in IG_REEL_OPTIONAL_METRICS:
            try:
                p = self._graph_get(
                    f'{media_id}/insights',
                    access_token,
                    {'metric': metric},
                    platform='instagram',
                )
                combined.update(_parse_insights_data(p))
            except InsightsAdapterError:
                unavailable.append(metric)

        return combined, unavailable

    def fetch_instagram_posts(
        self,
        ig_user_id: str,
        *,
        handle: str,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
        limit: int = 25,
        since_days: int | None = 90,
        include_non_reels: bool = False,
    ) -> list[PostRecord]:
        token, _ = self.resolve_token(token_env_key=token_env_key, aliases=aliases)
        cutoff = (
            datetime.now(timezone.utc) - timedelta(days=since_days)
            if since_days is not None and since_days > 0
            else None
        )

        media_rows: list[dict[str, Any]] = []
        next_after: str | None = None
        while len(media_rows) < limit:
            page_size = min(50, max(limit - len(media_rows), 10))
            params: dict[str, Any] = {
                'fields': 'id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count',
                'limit': page_size,
            }
            if next_after:
                params['after'] = next_after
            payload = self._graph_get(f'{ig_user_id}/media', token, params, platform='instagram')
            data = payload.get('data')
            if not isinstance(data, list) or not data:
                break

            hit_cutoff = False
            for row in data:
                if not isinstance(row, dict) or not row.get('id'):
                    continue
                ts = _parse_iso_timestamp(row.get('timestamp'))
                if cutoff and ts and ts < cutoff:
                    hit_cutoff = True
                    break
                product_type = str(row.get('media_product_type') or '').upper()
                media_type = str(row.get('media_type') or '').upper()
                if not include_non_reels and product_type != 'REELS' and media_type != 'VIDEO':
                    continue
                media_rows.append(row)
                if len(media_rows) >= limit:
                    break

            if hit_cutoff or len(media_rows) >= limit:
                break
            paging = payload.get('paging')
            cursors = paging.get('cursors') if isinstance(paging, dict) else None
            if isinstance(paging, dict) and paging.get('next') and isinstance(cursors, dict) and cursors.get('after'):
                next_after = str(cursors['after'])
            else:
                break

        posts: list[PostRecord] = []
        for row in media_rows:
            media_id = str(row['id'])
            caption = str(row.get('caption') or '')
            insights, unavailable = self._fetch_ig_media_insights(media_id, token)

            views = safe_int(insights.get('views'))
            reach = safe_int(insights.get('reach'))
            likes = safe_int(insights.get('likes'))
            if likes is None:
                likes = safe_int(row.get('like_count'))
            comments = safe_int(insights.get('comments'))
            if comments is None:
                comments = safe_int(row.get('comments_count'))
            shares = safe_int(insights.get('shares'))
            saves = safe_int(insights.get('saved'))
            avg_watch_sec = _ms_to_sec(insights.get('ig_reels_avg_watch_time'))
            total_watch_sec = _ms_to_sec(insights.get('ig_reels_video_view_total_time'))
            skip_rate_3s = _normalize_skip_rate(insights.get('reels_skip_rate'))

            raw_meta = {
                'media_type': row.get('media_type'),
                'media_product_type': row.get('media_product_type'),
                'insights': insights,
            }
            if unavailable:
                raw_meta['unavailable_metrics'] = unavailable

            posts.append(
                PostRecord(
                    platform='instagram',
                    external_post_id=media_id,
                    handle=handle,
                    title=_extract_caption_title(caption),
                    caption=caption,
                    permalink=str(row.get('permalink') or ''),
                    published_at=row.get('timestamp'),
                    duration_sec=None,
                    metrics=MetricSnapshot(
                        views=views,
                        reach=reach,
                        likes=likes,
                        comments=comments,
                        shares=shares,
                        saves=saves,
                        avg_watch_sec=avg_watch_sec,
                        total_watch_sec=total_watch_sec,
                        skip_rate_3s=skip_rate_3s,
                        raw=raw_meta,
                    ),
                )
            )
        return posts

    def _fetch_fb_video_insights(self, video_id: str, page_token: str) -> tuple[dict[str, Any], list[str]]:
        unavailable: list[str] = []
        try:
            payload = self._graph_get(
                f'{video_id}/video_insights',
                page_token,
                {'metric': ','.join(FB_REEL_FULL_METRICS)},
                platform='facebook',
            )
            return _parse_insights_data(payload), unavailable
        except InsightsAdapterError as exc:
            if exc.status not in (400, 404):
                raise

        combined: dict[str, Any] = {}
        for metric in FB_REEL_FULL_METRICS:
            try:
                p = self._graph_get(
                    f'{video_id}/video_insights',
                    page_token,
                    {'metric': metric},
                    platform='facebook',
                )
                combined.update(_parse_insights_data(p))
            except InsightsAdapterError:
                unavailable.append(metric)
        return combined, unavailable

    def fetch_facebook_posts(
        self,
        page_id: str,
        *,
        handle: str,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
        limit: int = 25,
        since_days: int | None = 90,
    ) -> list[PostRecord]:
        user_token, _ = self.resolve_token(token_env_key=token_env_key, aliases=aliases)
        page_token = self._resolve_page_token(user_token, page_id)
        cutoff = (
            datetime.now(timezone.utc) - timedelta(days=since_days)
            if since_days is not None and since_days > 0
            else None
        )

        # Prefer /{page_id}/video_reels; fall back to /{page_id}/videos if video_reels is empty/unsupported.
        video_rows: list[dict[str, Any]] = []
        endpoints = (
            (f'{page_id}/video_reels', 'id,description,title,permalink_url,created_time,length,views,likes.summary(true).limit(0),comments.summary(true).limit(0)'),
            (f'{page_id}/videos', 'id,description,title,permalink_url,created_time,length,views,likes.summary(true).limit(0),comments.summary(true).limit(0)'),
        )
        for edge, fields in endpoints:
            try:
                payload = self._graph_get(edge, page_token, {'fields': fields, 'limit': min(50, limit)}, platform='facebook')
            except InsightsAdapterError as exc:
                if exc.status in (400, 404):
                    continue
                raise
            data = payload.get('data')
            if isinstance(data, list) and data:
                for row in data:
                    if not isinstance(row, dict) or not row.get('id'):
                        continue
                    ts = _parse_iso_timestamp(row.get('created_time'))
                    if cutoff and ts and ts < cutoff:
                        continue
                    video_rows.append(row)
                    if len(video_rows) >= limit:
                        break
                break

        posts: list[PostRecord] = []
        for row in video_rows:
            video_id = str(row['id'])
            description = str(row.get('description') or '')
            title = str(row.get('title') or '').strip() or _extract_caption_title(description)
            duration_sec = safe_float(row.get('length'))
            permalink = str(row.get('permalink_url') or '')
            if permalink.startswith('/'):
                permalink = f'https://www.facebook.com{permalink}'

            insights, unavailable = self._fetch_fb_video_insights(video_id, page_token)
            social_actions = insights.get('post_video_social_actions')
            shares = None
            likes_from_actions = None
            comments_from_actions = None
            if isinstance(social_actions, dict):
                shares = safe_int(social_actions.get('SHARE') or social_actions.get('share'))
                likes_from_actions = safe_int(social_actions.get('LIKE') or social_actions.get('like'))
                comments_from_actions = safe_int(social_actions.get('COMMENT') or social_actions.get('comment'))

            likes_summary = (row.get('likes') or {}).get('summary', {}) if isinstance(row.get('likes'), dict) else {}
            comments_summary = (row.get('comments') or {}).get('summary', {}) if isinstance(row.get('comments'), dict) else {}
            likes = safe_int(likes_summary.get('total_count'))
            if likes is None:
                likes = likes_from_actions
            comments = safe_int(comments_summary.get('total_count'))
            if comments is None:
                comments = comments_from_actions

            views = safe_int(insights.get('blue_reels_play_count'))
            if views is None:
                views = safe_int(row.get('views'))
            replays = safe_int(insights.get('fb_reels_replay_count'))
            avg_watch_sec = _ms_to_sec(insights.get('post_video_avg_time_watched'))
            total_watch_sec = _ms_to_sec(insights.get('post_video_view_time'))
            avg_view_pct = None
            if avg_watch_sec is not None and duration_sec and duration_sec > 0:
                avg_view_pct = round((avg_watch_sec / duration_sec) * 100.0, 2)

            raw_meta: dict[str, Any] = {'insights': insights}
            if unavailable:
                raw_meta['unavailable_metrics'] = unavailable

            posts.append(
                PostRecord(
                    platform='facebook',
                    external_post_id=video_id,
                    handle=handle,
                    title=title,
                    caption=description,
                    permalink=permalink,
                    published_at=row.get('created_time'),
                    duration_sec=duration_sec,
                    metrics=MetricSnapshot(
                        views=views,
                        likes=likes,
                        comments=comments,
                        shares=shares,
                        replays=replays,
                        avg_watch_sec=avg_watch_sec,
                        avg_view_pct=avg_view_pct,
                        total_watch_sec=total_watch_sec,
                        raw=raw_meta,
                    ),
                )
            )
        return posts

    def fetch_instagram_comments(
        self,
        media_id: str,
        *,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
        limit: int = 200,
        include_replies: bool = True,
    ) -> list[CommentRecord]:
        """Fetch top-level comments (and optional replies) for one Instagram media item."""
        token, _ = self.resolve_token(token_env_key=token_env_key, aliases=aliases)
        fields = 'id,text,username,timestamp,like_count,hidden'
        if include_replies:
            fields += ',replies.limit(50){id,text,username,timestamp,like_count}'
        raw_comments = self._paginate_graph(
            f'{media_id}/comments',
            token,
            {'fields': fields, 'limit': 50},
            platform='instagram',
            limit=limit,
        )
        records: list[CommentRecord] = []
        seen_ids: set[str] = set()
        for row in raw_comments:
            cid = str(row.get('id') or '').strip()
            if not cid or cid in seen_ids:
                continue
            seen_ids.add(cid)
            replies_obj = row.get('replies') if isinstance(row.get('replies'), dict) else {}
            inline_replies = replies_obj.get('data') if isinstance(replies_obj.get('data'), list) else []
            replies_paging = replies_obj.get('paging') if isinstance(replies_obj.get('paging'), dict) else {}
            if include_replies and replies_paging.get('next'):
                try:
                    full_replies = self._paginate_graph(
                        f'{cid}/replies',
                        token,
                        {'fields': 'id,text,username,timestamp,like_count', 'limit': 50},
                        platform='instagram',
                        limit=200,
                    )
                    if full_replies:
                        inline_replies = full_replies
                except InsightsAdapterError:
                    pass

            records.append(
                CommentRecord(
                    platform='instagram',
                    external_post_id=str(media_id),
                    external_comment_id=cid,
                    parent_comment_id=None,
                    author=str(row['username']).strip() if row.get('username') else None,
                    text=str(row.get('text') or ''),
                    like_count=safe_int(row.get('like_count')),
                    reply_count=len(inline_replies) if include_replies else None,
                    published_at=row.get('timestamp'),
                    raw={'hidden': row.get('hidden')} if row.get('hidden') is not None else {},
                )
            )
            if include_replies:
                for rep in inline_replies:
                    if not isinstance(rep, dict):
                        continue
                    rid = str(rep.get('id') or '').strip()
                    if not rid or rid in seen_ids:
                        continue
                    seen_ids.add(rid)
                    records.append(
                        CommentRecord(
                            platform='instagram',
                            external_post_id=str(media_id),
                            external_comment_id=rid,
                            parent_comment_id=cid,
                            author=str(rep['username']).strip() if rep.get('username') else None,
                            text=str(rep.get('text') or ''),
                            like_count=safe_int(rep.get('like_count')),
                            reply_count=0,
                            published_at=rep.get('timestamp'),
                            raw={},
                        )
                    )
        return records

    def fetch_facebook_comments(
        self,
        video_or_post_id: str,
        *,
        page_id: str | None = None,
        token_env_key: str | None = None,
        aliases: tuple[str | None, ...] = (),
        limit: int = 200,
        include_replies: bool = True,
    ) -> list[CommentRecord]:
        """Fetch top-level comments (and optional replies) for one Facebook Page video/reel/post."""
        user_token, _ = self.resolve_token(token_env_key=token_env_key, aliases=aliases)
        token = self._resolve_page_token(user_token, page_id) if page_id else user_token
        fields = 'id,message,from,created_time,like_count,comment_count'
        if include_replies:
            fields += ',comments.limit(50){id,message,from,created_time,like_count}'
        raw_comments = self._paginate_graph(
            f'{video_or_post_id}/comments',
            token,
            {'fields': fields, 'filter': 'toplevel', 'limit': 50},
            platform='facebook',
            limit=limit,
        )
        records: list[CommentRecord] = []
        seen_ids: set[str] = set()
        for row in raw_comments:
            cid = str(row.get('id') or '').strip()
            if not cid or cid in seen_ids:
                continue
            seen_ids.add(cid)
            author_obj = row.get('from') if isinstance(row.get('from'), dict) else {}
            author = str(author_obj['name']).strip() if author_obj.get('name') else None

            sub_obj = row.get('comments') if isinstance(row.get('comments'), dict) else {}
            inline_replies = sub_obj.get('data') if isinstance(sub_obj.get('data'), list) else []
            sub_paging = sub_obj.get('paging') if isinstance(sub_obj.get('paging'), dict) else {}
            if include_replies and sub_paging.get('next'):
                try:
                    full_replies = self._paginate_graph(
                        f'{cid}/comments',
                        token,
                        {'fields': 'id,message,from,created_time,like_count', 'limit': 50},
                        platform='facebook',
                        limit=200,
                    )
                    if full_replies:
                        inline_replies = full_replies
                except InsightsAdapterError:
                    pass

            reply_count = safe_int(row.get('comment_count'))
            if reply_count is None and include_replies:
                reply_count = len(inline_replies)

            records.append(
                CommentRecord(
                    platform='facebook',
                    external_post_id=str(video_or_post_id),
                    external_comment_id=cid,
                    parent_comment_id=None,
                    author=author,
                    text=str(row.get('message') or ''),
                    like_count=safe_int(row.get('like_count')),
                    reply_count=reply_count,
                    published_at=row.get('created_time'),
                    raw={'from_id': author_obj.get('id')} if author_obj.get('id') else {},
                )
            )
            if include_replies:
                for rep in inline_replies:
                    if not isinstance(rep, dict):
                        continue
                    rid = str(rep.get('id') or '').strip()
                    if not rid or rid in seen_ids:
                        continue
                    seen_ids.add(rid)
                    rauthor_obj = rep.get('from') if isinstance(rep.get('from'), dict) else {}
                    rauthor = str(rauthor_obj['name']).strip() if rauthor_obj.get('name') else None
                    records.append(
                        CommentRecord(
                            platform='facebook',
                            external_post_id=str(video_or_post_id),
                            external_comment_id=rid,
                            parent_comment_id=cid,
                            author=rauthor,
                            text=str(rep.get('message') or ''),
                            like_count=safe_int(rep.get('like_count')),
                            reply_count=0,
                            published_at=rep.get('created_time'),
                            raw={'from_id': rauthor_obj.get('id')} if rauthor_obj.get('id') else {},
                        )
                    )
        return records
