"""Offline unit tests for insights.py and insight_adapters (Meta Graph API + YouTube APIs)."""
from __future__ import annotations

from io import BytesIO
import json
from pathlib import Path
import sys
import tempfile
import unittest
import urllib.error
import urllib.parse

_SCRIPTS_DIR = Path(__file__).resolve().parent
_PROD_SCRIPTS_DIR = _SCRIPTS_DIR.parents[1] / 'shortform-production' / 'scripts'
for _dir in (_SCRIPTS_DIR, _PROD_SCRIPTS_DIR):
    _dir_str = str(_dir)
    if _dir_str not in sys.path:
        sys.path.insert(0, _dir_str)

import env_loader
import insights
from insight_adapters import (
    MetaInsightsAdapter,
    YouTubeInsightsAdapter,
    base as adapter_base,
    youtube as yt_mod,
)
from tracker_db import TrackerDB


class _FakeHttpResponse:
    def __init__(self, payload: dict):
        self._body = json.dumps(payload).encode('utf-8')

    def read(self) -> bytes:
        return self._body

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False


def _http_error(url: str, code: int, payload: dict) -> urllib.error.HTTPError:
    return urllib.error.HTTPError(
        url,
        code,
        'Error',
        {},
        BytesIO(json.dumps(payload).encode('utf-8')),
    )


class InsightsTests(unittest.TestCase):
    def setUp(self) -> None:
        env_loader.clear_cache()
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / 'AGENTS.md').write_text('# test\n', encoding='utf-8')

        # Create realistic budidaya-di-halaman board & production fixtures
        board_dir = self.root / 'boards' / 'budidaya-di-halaman'
        board_dir.mkdir(parents=True)
        (board_dir / 'ACCOUNTS.json').write_text(
            json.dumps(
                {
                    'schema_version': 2,
                    'accounts': [
                        {'platform': 'instagram', 'handle': 'bikindihalaman.id'},
                        {'platform': 'youtube', 'handle': 'bikindihalaman_id'},
                        {'platform': 'facebook', 'handle': 'Bangun Di Halaman'},
                    ],
                },
                indent=2,
            ),
            encoding='utf-8',
        )

        ep_dir = self.root / 'productions' / 'kolam-lele-di-halaman'
        ep_dir.mkdir(parents=True)
        (ep_dir / 'CONTENT_PACKAGE.md').write_text(
            '# Content package: Bikin Kolam Lele di Halaman\n\n'
            '## Title\n\n'
            '- **Recommended (54 chars):** Bikin Kolam Lele di Halaman dari Patok Kayu dan Terpal\n'
            '- **Alternative 1 (62 chars):** 7 Masalah Bikin Kolam Lele Terpal di Halaman\n\n'
            '## Shared caption\n\n'
            '```text\n'
            'Bikin Kolam Lele di Halaman dari Patok Kayu dan Terpal\n\n'
            'Cuma modal patok kayu dan terpal di pojok rumah, kolam lele bisa langsung jadi.\n'
            '#kolamlele #budidayalele #bikindihalaman\n'
            '```\n\n'
            '| Production slug / board | `kolam-lele-di-halaman` / `budidaya-di-halaman` |\n',
            encoding='utf-8',
        )
        (ep_dir / 'EPISODE.md').write_text(
            '# Kolam Lele di Halaman\n\n'
            '- **Board:** `budidaya-di-halaman`, revision 8\n\n'
            '### Option 2 — Biological mystery: midday heat stress at the surface\n'
            '- **Mechanism:** Observable fish distress behavior (catfish gasping at midday)\n'
            '- **Spoken line:**\n'
            '  > “Kalo kamu tancap patok kayu di pojok rumah, kamu sudah punya kolam lele. Tapi pas tengah hari lelenya megap-megap di atas.”\n\n'
            '`hook_selection: user`. On 2026-11-24 the user selected **Option 2**.\n',
            encoding='utf-8',
        )

        ep2_dir = self.root / 'productions' / 'kandang-puyuh-petelur-halaman'
        ep2_dir.mkdir(parents=True)
        (ep2_dir / 'CONTENT_PACKAGE.md').write_text(
            '# Content package: Bikin Kandang Puyuh Petelur di Halaman\n\n'
            '## Title\n\n'
            '- **Recommended:** Bikin Kandang Puyuh Petelur Bertingkat di Halaman\n\n'
            '## Shared caption\n\n'
            '```text\n'
            'Bikin Kandang Puyuh Petelur Bertingkat di Halaman\n\n'
            'Kandang puyuh rapat di pojok rumah sering bau dan telurnya pecah.\n'
            '#kandangpuyuh #ternakpuyuh #bikindihalaman\n'
            '```\n\n'
            '| Production slug / board | `kandang-puyuh-petelur-halaman` / `budidaya-di-halaman` |\n',
            encoding='utf-8',
        )
        (ep2_dir / 'EPISODE.md').write_text(
            '# Kandang Puyuh Petelur di Halaman\n\n'
            '- **Board:** `budidaya-di-halaman`, revision 8\n\n'
            '### Option 1 (Recommended) — Space/odor failure\n'
            '- **Mechanism:** Immediate ammonia smell and cracked eggs on flat mesh floor\n'
            '- **Spoken line:**\n'
            '  > “Kalo kamu susun rak kawat buat puyuh di samping rumah, hari ketiga baunya langsung nyengat.”\n\n'
            '`hook_selection: user`. Selected **Option 1**.\n',
            encoding='utf-8',
        )

        self.db_url = f'sqlite:///{(self.root / "tracker.sqlite3").as_posix()}'
        (self.root / '.env').write_text(f'TURSO_DATABASE_URL={self.db_url}\n', encoding='utf-8')

    def _open_db(self) -> TrackerDB:
        db = TrackerDB(root=self.root)
        insights.ensure_insights_schema(db)
        db.upsert_board('budidaya-di-halaman', status='approved')
        db.upsert_production(
            'kolam-lele-di-halaman',
            topic='Bikin Kolam Lele di Halaman',
            board='budidaya-di-halaman',
            stage='drive_upload',
            status='complete',
        )
        db.upsert_production(
            'kandang-puyuh-petelur-halaman',
            topic='Bikin Kandang Puyuh Petelur di Halaman',
            board='budidaya-di-halaman',
            stage='drive_upload',
            status='complete',
        )
        return db

    def test_aliased_secret_resolution_and_url_redaction(self) -> None:
        env = {
            'YOUTUBE_REFRESH_TOKEN': 'default-yt-token',
            'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN': 'specific-bikin-token',
            'META_ACCESS_TOKEN': 'your-meta-system-user-token',
        }
        val, key = adapter_base.resolve_aliased_secret(
            env,
            'YOUTUBE_REFRESH_TOKEN',
            aliases=('bikindihalaman', 'budidaya-di-halaman'),
        )
        self.assertEqual(val, 'specific-bikin-token')
        self.assertEqual(key, 'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN')

        # Placeholder is ignored
        mval, mkey = adapter_base.resolve_aliased_secret(env, 'META_ACCESS_TOKEN')
        self.assertIsNone(mval)
        self.assertIsNone(mkey)

        redacted = adapter_base.redact_url('https://graph.facebook.com/v22.0/me?access_token=SUPERSECRET&limit=10')
        self.assertNotIn('SUPERSECRET', redacted)
        self.assertIn('limit=10', redacted)

    def test_iso8601_duration_parsing(self) -> None:
        self.assertEqual(yt_mod.parse_iso8601_duration('PT1M27S'), 87.0)
        self.assertEqual(yt_mod.parse_iso8601_duration('PT59S'), 59.0)
        self.assertEqual(yt_mod.parse_iso8601_duration('PT1H2M3.5S'), 3723.5)
        self.assertIsNone(yt_mod.parse_iso8601_duration('invalid'))

    def test_end_to_end_discover_sync_match_link_and_brief(self) -> None:
        env = {
            'META_ACCESS_TOKEN': 'meta-sys-token',
            'META_API_VERSION': 'v22.0',
            'GOOGLE_CLIENT_ID': 'gcp-client-id',
            'GOOGLE_CLIENT_SECRET': 'gcp-client-secret',
            'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN': 'yt-refresh-bikin',
        }

        def fake_opener(req, timeout=30):
            url = req.full_url
            parsed = urllib.parse.urlparse(url)
            qs = urllib.parse.parse_qs(parsed.query)

            # Google OAuth token exchange
            if url == yt_mod.OAUTH_TOKEN_URL:
                return _FakeHttpResponse({'access_token': 'yt-access-123', 'expires_in': 3600})

            # Meta /me/accounts (FB Page + linked IG Business Account)
            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/me/accounts'):
                return _FakeHttpResponse(
                    {
                        'data': [
                            {
                                'id': 'fb_page_101',
                                'name': 'Bangun Di Halaman',
                                'access_token': 'fb-page-token-101',
                                'instagram_business_account': {
                                    'id': 'ig_user_202',
                                    'username': 'bikindihalaman.id',
                                    'name': 'Bikin di Halaman',
                                },
                            }
                        ]
                    }
                )

            # Instagram media list
            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/ig_user_202/media'):
                return _FakeHttpResponse(
                    {
                        'data': [
                            {
                                'id': 'ig_media_lele',
                                'caption': 'Bikin Kolam Lele di Halaman dari Patok Kayu dan Terpal\n#kolamlele #bikindihalaman',
                                'media_type': 'VIDEO',
                                'media_product_type': 'REELS',
                                'permalink': 'https://www.instagram.com/reel/IGLELE1/',
                                'timestamp': '2026-12-01T10:00:00+0000',
                                'like_count': 420,
                                'comments_count': 31,
                            },
                            {
                                'id': 'ig_media_puyuh',
                                'caption': 'Bikin Kandang Puyuh Petelur Bertingkat di Halaman\n#kandangpuyuh #bikindihalaman',
                                'media_type': 'VIDEO',
                                'media_product_type': 'REELS',
                                'permalink': 'https://www.instagram.com/reel/IGPUYUH2/',
                                'timestamp': '2026-12-02T10:00:00+0000',
                                'like_count': 80,
                                'comments_count': 5,
                            },
                        ]
                    }
                )

            # Instagram media insights (simulate HTTP 400 fallback on reels_skip_rate for puyuh)
            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/ig_media_lele/insights'):
                return _FakeHttpResponse(
                    {
                        'data': [
                            {'name': 'views', 'values': [{'value': 18500}]},
                            {'name': 'reach', 'values': [{'value': 14200}]},
                            {'name': 'likes', 'values': [{'value': 420}]},
                            {'name': 'comments', 'values': [{'value': 31}]},
                            {'name': 'shares', 'values': [{'value': 290}]},
                            {'name': 'saved', 'values': [{'value': 610}]},
                            {'name': 'ig_reels_avg_watch_time', 'values': [{'value': 64500}]},
                            {'name': 'ig_reels_video_view_total_time', 'values': [{'value': 1193250000}]},
                            {'name': 'reels_skip_rate', 'values': [{'value': 0.24}]},
                        ]
                    }
                )
            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/ig_media_puyuh/insights'):
                metric = (qs.get('metric') or [''])[0]
                if ',' in metric and 'reels_skip_rate' in metric:
                    raise _http_error(url, 400, {'error': {'message': 'Metric not ready', 'code': 100}})
                if metric == 'reels_skip_rate':
                    raise _http_error(url, 400, {'error': {'message': 'Metric not ready', 'code': 100}})
                if ',' in metric:
                    return _FakeHttpResponse(
                        {
                            'data': [
                                {'name': 'views', 'values': [{'value': 3100}]},
                                {'name': 'reach', 'values': [{'value': 2700}]},
                                {'name': 'likes', 'values': [{'value': 80}]},
                                {'name': 'comments', 'values': [{'value': 5}]},
                                {'name': 'shares', 'values': [{'value': 18}]},
                                {'name': 'saved', 'values': [{'value': 42}]},
                            ]
                        }
                    )
                if metric == 'ig_reels_avg_watch_time':
                    return _FakeHttpResponse({'data': [{'name': 'ig_reels_avg_watch_time', 'values': [{'value': 29000}]}]})
                return _FakeHttpResponse({'data': []})

            # Facebook Page reels
            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/fb_page_101/video_reels'):
                return _FakeHttpResponse(
                    {
                        'data': [
                            {
                                'id': 'fb_reel_lele',
                                'title': 'Bikin Kolam Lele di Halaman dari Patok Kayu dan Terpal',
                                'description': 'Cuma modal patok kayu dan terpal di pojok rumah #kolamlele',
                                'permalink_url': '/reel/fb_reel_lele',
                                'created_time': '2026-12-01T11:00:00+0000',
                                'length': 87.5,
                                'likes': {'summary': {'total_count': 190}},
                                'comments': {'summary': {'total_count': 12}},
                            }
                        ]
                    }
                )
            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/fb_reel_lele/video_insights'):
                return _FakeHttpResponse(
                    {
                        'data': [
                            {'name': 'blue_reels_play_count', 'values': [{'value': 9400}]},
                            {'name': 'fb_reels_replay_count', 'values': [{'value': 810}]},
                            {'name': 'post_video_view_time', 'values': [{'value': 540000000}]},
                            {'name': 'post_video_avg_time_watched', 'values': [{'value': 57500}]},
                            {'name': 'post_video_social_actions', 'values': [{'value': {'SHARE': 115}}]},
                        ]
                    }
                )

            # YouTube Data API v3: channels, playlistItems, videos
            if parsed.netloc == 'www.googleapis.com' and parsed.path.endswith('/youtube/v3/channels'):
                return _FakeHttpResponse(
                    {
                        'items': [
                            {
                                'id': 'UCbikin123',
                                'snippet': {'title': 'Bikin di Halaman', 'customUrl': '@bikindihalaman_id'},
                                'contentDetails': {'relatedPlaylists': {'uploads': 'UUbikin123'}},
                                'statistics': {'subscriberCount': '1200', 'videoCount': '18'},
                            }
                        ]
                    }
                )
            if parsed.netloc == 'www.googleapis.com' and parsed.path.endswith('/youtube/v3/playlistItems'):
                return _FakeHttpResponse(
                    {
                        'items': [
                            {'contentDetails': {'videoId': 'yt_vid_lele', 'videoPublishedAt': '2026-12-01T12:00:00Z'}},
                            {'contentDetails': {'videoId': 'yt_vid_other', 'videoPublishedAt': '2026-12-02T12:00:00Z'}},
                        ]
                    }
                )
            if parsed.netloc == 'www.googleapis.com' and parsed.path.endswith('/youtube/v3/videos'):
                return _FakeHttpResponse(
                    {
                        'items': [
                            {
                                'id': 'yt_vid_lele',
                                'snippet': {
                                    'title': 'Bikin Kolam Lele di Halaman dari Patok Kayu dan Terpal',
                                    'description': 'Cuma modal patok kayu dan terpal #kolamlele',
                                    'publishedAt': '2026-12-01T12:00:00Z',
                                },
                                'contentDetails': {'duration': 'PT1M27S'},
                                'statistics': {'viewCount': '24000', 'likeCount': '980', 'commentCount': '44'},
                            },
                            {
                                'id': 'yt_vid_other',
                                'snippet': {
                                    'title': 'Behind the scenes update singkat',
                                    'description': 'Update harian kebun',
                                    'publishedAt': '2026-12-02T12:00:00Z',
                                },
                                'contentDetails': {'duration': 'PT45S'},
                                'statistics': {'viewCount': '1500', 'likeCount': '40', 'commentCount': '2'},
                            },
                        ]
                    }
                )

            # YouTube Analytics API v2
            if parsed.netloc == 'youtubeanalytics.googleapis.com' and parsed.path.endswith('/v2/reports'):
                return _FakeHttpResponse(
                    {
                        'columnHeaders': [
                            {'name': 'video'},
                            {'name': 'views'},
                            {'name': 'estimatedMinutesWatched'},
                            {'name': 'averageViewDuration'},
                            {'name': 'averageViewPercentage'},
                            {'name': 'likes'},
                            {'name': 'comments'},
                            {'name': 'shares'},
                            {'name': 'subscribersGained'},
                        ],
                        'rows': [
                            ['yt_vid_lele', 23800, 27500, 69.3, 79.6, 975, 44, 210, 62],
                            ['yt_vid_other', 1480, 450, 18.0, 40.0, 40, 2, 4, 1],
                        ],
                    }
                )

            raise AssertionError(f'Unexpected URL in test fake_opener: {url}')

        with self._open_db() as db:
            # 1. Discover all 3 channels (IG, FB, YT) and map to budidaya-di-halaman
            disc = insights.discover_and_register_channels(
                db,
                self.root,
                env,
                board='budidaya-di-halaman',
                youtube_alias='bikindihalaman',
                opener=fake_opener,
            )
            self.assertEqual(disc['status'], 'ok')
            self.assertEqual(disc['discovered_count'], 3)
            platforms_found = {c['platform']: c for c in disc['channels']}
            self.assertEqual(set(platforms_found.keys()), {'instagram', 'facebook', 'youtube'})
            self.assertEqual(platforms_found['youtube']['token_env_key'], 'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN')
            self.assertEqual(platforms_found['instagram']['handle'], 'bikindihalaman.id')
            self.assertEqual(platforms_found['facebook']['handle'], 'Bangun Di Halaman')

            # 2. Sync posts & metrics across all 3 platforms + auto-match
            synced = insights.sync_channels(
                db,
                self.root,
                env,
                board='budidaya-di-halaman',
                opener=fake_opener,
            )
            self.assertEqual(synced['status'], 'ok')
            self.assertEqual(synced['synced_posts'], 5)
            # kolam-lele matched on IG, FB, YT + kandang-puyuh matched on IG = 4 auto-matched
            self.assertEqual(synced['auto_matched'], 4)

            # Verify IG skip rate normalization (0.24 -> 24.0%) and FB ms->s conversion
            ig_row = db.query("SELECT * FROM post_metrics WHERE post_key = 'instagram:ig_media_lele'").rows[0]
            self.assertEqual(ig_row['skip_rate_3s'], 24.0)
            self.assertEqual(ig_row['avg_watch_sec'], 64.5)
            fb_row = db.query("SELECT * FROM post_metrics WHERE post_key = 'facebook:fb_reel_lele'").rows[0]
            self.assertEqual(fb_row['views'], 9400)
            self.assertEqual(fb_row['avg_watch_sec'], 57.5)
            self.assertEqual(fb_row['shares'], 115)

            # 3. Manual link via YouTube Shorts URL is preserved across subsequent sync
            linked = insights.link_post_to_production(
                db,
                'kandang-puyuh-petelur-halaman',
                'https://www.youtube.com/shorts/yt_vid_other',
            )
            self.assertEqual(linked['post_key'], 'youtube:yt_vid_other')
            insights.sync_channels(db, self.root, env, board='budidaya-di-halaman', opener=fake_opener)
            yt_other = db.query("SELECT production_slug, match_method FROM published_posts WHERE post_key = 'youtube:yt_vid_other'").rows[0]
            self.assertEqual(yt_other['production_slug'], 'kandang-puyuh-petelur-halaman')
            self.assertEqual(yt_other['match_method'], 'manual')

            # 4. Generate Performance Brief and check hook metadata + rankings
            brief = insights.build_board_brief(db, self.root, 'budidaya-di-halaman', days=365)
            self.assertEqual(brief['status'], 'ok')
            self.assertEqual(brief['episodes_tracked'], 2)
            self.assertEqual(brief['top_episodes'][0]['production_slug'], 'kolam-lele-di-halaman')
            self.assertIn('Observable fish distress', brief['top_episodes'][0]['hook_mechanism'])
            self.assertEqual(set(brief['top_episodes'][0]['platforms'].keys()), {'instagram', 'facebook', 'youtube'})
            self.assertEqual(brief['top_episodes'][0]['platforms']['instagram']['hook_hold_3s_pct'], 76.0)

            md = insights.format_brief_markdown(brief)
            self.assertIn('Performance Brief: `budidaya-di-halaman`', md)
            self.assertIn('Kolam Lele di Halaman', md)
            self.assertIn('3s_hold=76.0%', md)
            self.assertIn('ret=79.6%', md)

    def test_brief_no_data_graceful(self) -> None:
        with self._open_db() as db:
            brief = insights.build_board_brief(db, self.root, 'budidaya-di-halaman')
            self.assertEqual(brief['status'], 'no_data')
            md = insights.format_brief_markdown(brief)
            self.assertIn('No synced insights yet', md)

    def test_discover_scans_multiple_youtube_brand_account_tokens_automatically(self) -> None:
        dua_dir = self.root / 'boards' / 'dua-dunia'
        dua_dir.mkdir(parents=True)
        (dua_dir / 'ACCOUNTS.json').write_text(
            json.dumps(
                {'schema_version': 2, 'accounts': [{'platform': 'youtube', 'handle': 'duadunia_lab'}]},
                indent=2,
            ),
            encoding='utf-8',
        )

        env = {
            'GOOGLE_CLIENT_ID': 'gcp-id',
            'GOOGLE_CLIENT_SECRET': 'gcp-secret',
            'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN': 'rt-bikin',
            'YOUTUBE_REFRESH_TOKEN_DUADUNIA': 'rt-dua',
        }

        def fake_opener(req, timeout=30):
            url = req.full_url
            if url == yt_mod.OAUTH_TOKEN_URL:
                body = req.data.decode('utf-8')
                if 'rt-bikin' in body:
                    return _FakeHttpResponse({'access_token': 'at-bikin'})
                if 'rt-dua' in body:
                    return _FakeHttpResponse({'access_token': 'at-dua'})
            auth = req.headers.get('Authorization', '')
            if auth == 'Bearer at-bikin':
                return _FakeHttpResponse(
                    {
                        'items': [
                            {
                                'id': 'UCbikin',
                                'snippet': {'title': 'Bikin di Halaman', 'customUrl': '@bikindihalaman_id'},
                                'contentDetails': {'relatedPlaylists': {'uploads': 'UUbikin'}},
                            }
                        ]
                    }
                )
            if auth == 'Bearer at-dua':
                return _FakeHttpResponse(
                    {
                        'items': [
                            {
                                'id': 'UCdua',
                                'snippet': {'title': 'Dua Dunia Lab', 'customUrl': '@duadunia_lab'},
                                'contentDetails': {'relatedPlaylists': {'uploads': 'UUdua'}},
                            }
                        ]
                    }
                )
            raise AssertionError(f'Unexpected request: {url} {auth}')

        with self._open_db() as db:
            disc = insights.discover_and_register_channels(
                db,
                self.root,
                env,
                platform='youtube',
                opener=fake_opener,
            )
            self.assertEqual(disc['status'], 'ok')
            self.assertEqual(disc['discovered_count'], 2)
            by_board = {c['board']: c for c in disc['channels']}
            self.assertEqual(by_board['budidaya-di-halaman']['token_env_key'], 'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN')
            self.assertEqual(by_board['dua-dunia']['token_env_key'], 'YOUTUBE_REFRESH_TOKEN_DUADUNIA')


if __name__ == '__main__':
    unittest.main()
