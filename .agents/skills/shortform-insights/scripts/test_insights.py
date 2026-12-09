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

    def test_brief_includes_formula_breakdown_qualified_outliers_and_diagnosis(self) -> None:
        # Add recorded formula tag to kolam-lele EPISODE.md and create 4 IG posts so median-multiple outliers qualify
        ep_path = self.root / 'productions' / 'kolam-lele-di-halaman' / 'EPISODE.md'
        ep_path.write_text(
            ep_path.read_text(encoding='utf-8') + '\n- **Formula:** `premature-build-turn`\n',
            encoding='utf-8',
        )
        with self._open_db() as db:
            insights.ensure_insights_schema(db)
            db.upsert_board('budidaya-di-halaman', status='approved')
            db.upsert_production('kolam-lele-di-halaman', topic='Kolam Lele', board='budidaya-di-halaman', stage='drive_upload', status='complete')
            db.upsert_production('kandang-puyuh-petelur-halaman', topic='Kandang Puyuh', board='budidaya-di-halaman', stage='drive_upload', status='complete')
            ch = insights.upsert_channel(db, board='budidaya-di-halaman', platform='instagram', handle='bikindihalaman.id', external_id='ig_1')

            samples = [
                ('p1', 'kolam-lele-di-halaman', 'Bikin Kolam Lele', 45000, 18.0, 22.0),     # 3s hold = 78%, outlier
                ('p2', 'kandang-puyuh-petelur-halaman', 'Bikin Kandang Puyuh', 3000, 42.0, 16.0),  # 3s hold = 58% -> hook_leak
                ('p3', None, 'Bukan Kurang Oksigen — Ini Masalah Kolam', 10000, 25.0, 19.0),
                ('p4', None, '7 Perbaikan Filter Tetes Halaman', 11000, 24.0, 20.0),
            ]
            for pid, slug, title, views, skip_3s, watch_s in samples:
                post = adapter_base.PostRecord(
                    platform='instagram',
                    external_post_id=pid,
                    handle='bikindihalaman.id',
                    title=title,
                    caption=title,
                    permalink=f'https://instagram.com/reel/{pid}',
                    published_at='2026-12-01T10:00:00Z',
                    duration_sec=80.0,
                    metrics=adapter_base.MetricSnapshot(
                        views=views,
                        likes=int(views * 0.04),
                        shares=int(views * 0.01),
                        saves=int(views * 0.02),
                        avg_watch_sec=watch_s,
                        skip_rate_3s=skip_3s,
                    ),
                )
                insights.store_post_and_snapshot(
                    db,
                    post,
                    channel_id=ch['id'],
                    board='budidaya-di-halaman',
                    production_slug=slug,
                    match_method='manual' if slug else None,
                    match_score=1.0 if slug else None,
                )

            brief = insights.build_board_brief(db, self.root, 'budidaya-di-halaman', days=90)
            self.assertEqual(brief['status'], 'ok')
            self.assertTrue(brief['formula_breakdown'])
            self.assertTrue(brief['outliers'])
            self.assertEqual(brief['outliers'][0]['production_slug'], 'kolam-lele-di-halaman')
            self.assertGreaterEqual(brief['outliers'][0]['multiple'], 3.0)
            bottom_diag = brief['bottom_episodes'][0]['diagnosis']
            self.assertIn('hook_leak', bottom_diag)
            md = insights.format_brief_markdown(brief)
            self.assertIn('### Hook & Title Formula Breakdown', md)
            self.assertIn('### Outliers (>= 1.5x Platform Median)', md)
            self.assertIn('Premature Build -> Turn', md)

    def test_retention_csv_maps_cliffs_to_timing_json_and_srt(self) -> None:
        prod = self.root / 'productions' / 'kolam-lele-di-halaman'
        (prod / 'video').mkdir(parents=True, exist_ok=True)
        (prod / 'video' / 'timing.json').write_text(
            json.dumps({
                'duration_s': 60.0,
                'scenes': [
                    {'id': 's01', 'start': 0.0, 'end': 10.0},
                    {'id': 's02', 'start': 10.0, 'end': 35.0},
                    {'id': 's03', 'start': 35.0, 'end': 60.0},
                ],
                'words': [
                    {'text': 'Kalo', 'start': 0.2, 'end': 0.5},
                    {'text': 'pipa', 'start': 23.0, 'end': 23.6},
                    {'text': 'filter', 'start': 23.7, 'end': 24.4},
                    {'text': 'tersumbat', 'start': 24.5, 'end': 25.2},
                ],
            }),
            encoding='utf-8',
        )
        csv_path = self.root / 'retention.csv'
        # Percentage X-axis (0..100%) on a 60s video -> sharp cliff at 40% (24.0s)
        csv_lines = [
            'Position (%),Audience retention (%)',
            '0,100',
            '10,88',
            '20,85',
            '30,83',
            '40,82',
            '45,66',
            '60,64',
            '80,61',
            '100,58',
        ]
        csv_path.write_text('\n'.join(csv_lines), encoding='utf-8')
        rep = insights.analyze_retention_csv(csv_path, production_dir=prod)
        self.assertEqual(rep['hook_verdict'], 'healthy')
        self.assertTrue(rep['cliffs'])
        self.assertEqual(rep['cliffs'][0]['at_seconds'], 24.0)
        self.assertEqual(rep['cliffs'][0]['scene_id'], 's02')
        self.assertIn('pipa filter tersumbat', rep['cliffs'][0]['spoken'])
        md = insights.format_retention_markdown(rep)
        self.assertIn('s02', md)
        self.assertIn('pipa filter tersumbat', md)

    def test_competitor_outliers_multi_platform_skips_thin_channels(self) -> None:
        collected = self.root / 'swipe.json'
        collected.write_text(
            json.dumps([
                {'channel': 'kebun_mini', 'platform': 'instagram', 'title': 'Bukan kurang pupuk — ini penyebab daun menguning', 'views': 240000},
                {'channel': 'kebun_mini', 'platform': 'instagram', 'title': 'Cara siram cabai pagi hari', 'views': 40000},
                {'channel': 'kebun_mini', 'platform': 'instagram', 'title': 'Panen bayam polibag', 'views': 50000},
                {'channel': 'kebun_mini', 'platform': 'instagram', 'title': 'Media tanam sekam bakar', 'views': 45000},
                {'channel': 'tiny_tiktok', 'platform': 'tiktok', 'title': 'Why routers slow down?', 'views': 999999},
                {'channel': 'tiny_tiktok', 'platform': 'tiktok', 'title': 'Another clip', 'views': 100},
            ]),
            encoding='utf-8',
        )
        rep = insights.analyze_competitor_outliers(collected, min_multiple=2.0)
        self.assertEqual(len(rep['outliers']), 1)
        self.assertEqual(rep['outliers'][0]['platform'], 'instagram')
        self.assertEqual(rep['outliers'][0]['formula_id'], 'negation-myth-buster')
        self.assertGreaterEqual(rep['outliers'][0]['multiple'], 5.0)
        self.assertEqual(len(rep['skipped_thin_channels']), 1)
        self.assertEqual(rep['skipped_thin_channels'][0]['channel'], 'tiny_tiktok')

    def test_comments_sync_and_list_across_ig_fb_and_youtube_api_key(self) -> None:
        env = {
            'META_ACCESS_TOKEN': 'meta-sys-token',
            'META_API_VERSION': 'v22.0',
            'YOUTUBE_API_KEY': 'yt-api-key-secret',
        }
        calls: list[str] = []

        def fake_opener(req, timeout=30):
            url = req.full_url
            parsed = urllib.parse.urlparse(url)
            qs = urllib.parse.parse_qs(parsed.query)
            calls.append(f'{parsed.netloc}{parsed.path}')

            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/me/accounts'):
                return _FakeHttpResponse(
                    {
                        'data': [
                            {'id': 'fb_page_101', 'name': 'Bangun Di Halaman', 'access_token': 'fb-page-token-101'}
                        ]
                    }
                )

            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/ig_media_lele/comments'):
                if 'after' not in qs:
                    return _FakeHttpResponse(
                        {
                            'data': [
                                {
                                    'id': 'ig_c1',
                                    'username': 'admilshay',
                                    'text': 'Perangkap kuning apaan?',
                                    'timestamp': '2026-12-01T12:00:00+0000',
                                    'like_count': 2,
                                    'hidden': False,
                                    'replies': {
                                        'data': [
                                            {
                                                'id': 'ig_r1',
                                                'username': 'andirsya25',
                                                'text': '@admilshay yellow sticky trap kak',
                                                'timestamp': '2026-12-01T12:30:00+0000',
                                                'like_count': 3,
                                            }
                                        ]
                                    },
                                }
                            ],
                            'paging': {'cursors': {'after': 'cur2'}, 'next': 'https://graph.facebook.com/next'},
                        }
                    )
                return _FakeHttpResponse(
                    {
                        'data': [
                            {
                                'id': 'ig_c2',
                                'username': 'ceinezya',
                                'text': 'Coba versi galon bekas',
                                'timestamp': '2026-12-02T08:00:00+0000',
                                'like_count': 1,
                            }
                        ]
                    }
                )

            if parsed.netloc == 'graph.facebook.com' and parsed.path.endswith('/fb_reel_lele/comments'):
                self.assertEqual(req.headers.get('Authorization'), 'Bearer fb-page-token-101')
                return _FakeHttpResponse(
                    {
                        'data': [
                            {
                                'id': 'fb_c1',
                                'message': 'Tidak semudah itu ferguso',
                                'created_time': '2026-12-01T14:00:00+0000',
                                'like_count': 15,
                                'comment_count': 1,
                                'comments': {
                                    'data': [
                                        {
                                            'id': 'fb_r1',
                                            'from': {'id': 'pg1', 'name': 'Kebun Buah'},
                                            'message': 'Betul, harga pengepul beda tiap daerah',
                                            'created_time': '2026-12-01T15:00:00+0000',
                                            'like_count': 4,
                                        }
                                    ]
                                },
                            }
                        ]
                    }
                )

            if parsed.netloc == 'www.googleapis.com' and parsed.path.endswith('/youtube/v3/commentThreads'):
                self.assertEqual(qs.get('key'), ['yt-api-key-secret'])
                self.assertIsNone(req.headers.get('Authorization'))
                return _FakeHttpResponse(
                    {
                        'items': [
                            {
                                'id': 'yt_t1',
                                'snippet': {
                                    'totalReplyCount': 1,
                                    'topLevelComment': {
                                        'id': 'yt_c1',
                                        'snippet': {
                                            'authorDisplayName': 'Petani Halaman',
                                            'textOriginal': 'Request kandang kambing pisah urin bang!',
                                            'likeCount': 9,
                                            'publishedAt': '2026-12-02T09:00:00Z',
                                        },
                                    },
                                },
                                'replies': {
                                    'comments': [
                                        {
                                            'id': 'yt_r1',
                                            'snippet': {
                                                'authorDisplayName': 'Warga Kebun',
                                                'textOriginal': 'Setuju banget ini!',
                                                'likeCount': 2,
                                                'publishedAt': '2026-12-02T09:30:00Z',
                                            },
                                        }
                                    ]
                                },
                            }
                        ]
                    }
                )

            raise AssertionError(f'Unexpected URL in comment test fake_opener: {url}')

        with self._open_db() as db:
            ch_ig = insights.upsert_channel(db, board='budidaya-di-halaman', platform='instagram', handle='bikindihalaman.id', external_id='ig_user_202', token_env_key='META_ACCESS_TOKEN')
            ch_fb = insights.upsert_channel(db, board='budidaya-di-halaman', platform='facebook', handle='Bangun Di Halaman', external_id='fb_page_101', token_env_key='META_ACCESS_TOKEN')
            ch_yt = insights.upsert_channel(db, board='budidaya-di-halaman', platform='youtube', handle='bikindihalaman_id', external_id='UCbikin123', token_env_key='YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN')

            seed_posts = [
                (ch_ig['id'], 'instagram', 'ig_media_lele', 'bikindihalaman.id', 'kolam-lele-di-halaman', 18500, 3),
                (ch_ig['id'], 'instagram', 'ig_media_zero', 'bikindihalaman.id', 'kandang-puyuh-petelur-halaman', 900, 0),
                (ch_fb['id'], 'facebook', 'fb_reel_lele', 'Bangun Di Halaman', 'kolam-lele-di-halaman', 9400, 2),
                (ch_yt['id'], 'youtube', 'yt_vid_lele', 'bikindihalaman_id', 'kolam-lele-di-halaman', 24000, 2),
            ]
            for cid, plat, ext_id, handle, slug, views, cmt_cnt in seed_posts:
                insights.store_post_and_snapshot(
                    db,
                    adapter_base.PostRecord(
                        platform=plat,
                        external_post_id=ext_id,
                        handle=handle,
                        title=f'Post {ext_id}',
                        caption=f'Caption {ext_id}',
                        permalink=f'https://example.com/{plat}/{ext_id}',
                        published_at='2026-12-01T10:00:00Z',
                        duration_sec=80.0,
                        metrics=adapter_base.MetricSnapshot(views=views, comments=cmt_cnt),
                    ),
                    channel_id=cid,
                    board='budidaya-di-halaman',
                    production_slug=slug,
                    match_method='manual',
                    match_score=1.0,
                )

            res = insights.sync_comments(
                db,
                self.root,
                env,
                board='budidaya-di-halaman',
                since_days=365,
                opener=fake_opener,
            )
            self.assertEqual(res['status'], 'ok')
            self.assertEqual(res['posts_checked'], 3)
            self.assertEqual(res['posts_skipped_zero'], 1)
            self.assertEqual(res['top_level_synced'], 4)
            self.assertEqual(res['replies_synced'], 3)
            self.assertEqual(res['comments_synced'], 7)

            # Re-sync is idempotent (no duplicates in post_comments)
            insights.sync_comments(db, self.root, env, board='budidaya-di-halaman', since_days=365, opener=fake_opener)
            total_rows = db.query('SELECT COUNT(*) AS n FROM post_comments').rows[0]['n']
            self.assertEqual(total_rows, 7)

            listed = insights.list_comments(db, board='budidaya-di-halaman')
            self.assertEqual(listed['status'], 'ok')
            self.assertEqual(listed['total_posts'], 3)
            self.assertEqual(listed['total_top_level'], 4)
            self.assertEqual(listed['total_replies'], 3)
            self.assertEqual(listed['total_comments'], 7)
            self.assertEqual(set(listed['by_platform'].keys()), {'instagram', 'facebook', 'youtube'})

            # Single-post filter & --no-replies
            yt_only = insights.list_comments(db, post_ref='youtube:yt_vid_lele', include_replies=False)
            self.assertEqual(yt_only['total_comments'], 1)
            self.assertEqual(yt_only['posts'][0]['comments'][0]['author'], 'Petani Halaman')

            md = insights.format_comments_markdown(listed)
            self.assertIn('Perangkap kuning apaan?', md)
            self.assertIn('yellow sticky trap kak', md)
            self.assertIn('Tidak semudah itu ferguso', md)
            self.assertIn('Request kandang kambing pisah urin bang!', md)

    def test_youtube_comments_handles_disabled_and_insufficient_scope_gracefully(self) -> None:
        env = {
            'GOOGLE_CLIENT_ID': 'gcp-id',
            'GOOGLE_CLIENT_SECRET': 'gcp-secret',
            'YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN': 'rt-legacy-readonly',
        }
        mode = {'error': 'scope'}

        def fake_opener(req, timeout=30):
            url = req.full_url
            if url == yt_mod.OAUTH_TOKEN_URL:
                return _FakeHttpResponse({'access_token': 'at-readonly'})
            if 'commentThreads' in url:
                if mode['error'] == 'scope':
                    raise _http_error(
                        url,
                        403,
                        {'error': {'code': 403, 'message': 'Request had insufficient authentication scopes.'}},
                    )
                raise _http_error(
                    url,
                    403,
                    {
                        'error': {
                            'code': 403,
                            'message': 'The video identified by the videoId parameter has disabled comments.',
                            'errors': [{'reason': 'commentsDisabled'}],
                        }
                    },
                )
            raise AssertionError(f'Unexpected URL: {url}')

        yt = YouTubeInsightsAdapter(env, opener=fake_opener)
        with self.assertRaises(adapter_base.InsightsAdapterError) as ctx:
            yt.fetch_youtube_comments('yt_vid_1', token_env_key='YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN')
        self.assertIn('YOUTUBE_API_KEY', str(ctx.exception))
        self.assertIn('youtube.force-ssl', str(ctx.exception))

        # commentsDisabled returns an empty list rather than crashing sync
        mode['error'] = 'disabled'
        self.assertEqual(
            yt.fetch_youtube_comments('yt_vid_1', token_env_key='YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN'),
            [],
        )

        # Verify API key redaction in URL error formatting
        redacted = adapter_base.redact_url('https://www.googleapis.com/youtube/v3/commentThreads?videoId=abc&key=SUPER_SECRET_KEY')
        self.assertNotIn('SUPER_SECRET_KEY', redacted)
        self.assertIn('videoId=abc', redacted)

    def test_brief_includes_cached_audience_comment_signals_and_filters_spam(self) -> None:
        with self._open_db() as db:
            ch_ig = insights.upsert_channel(db, board='budidaya-di-halaman', platform='instagram', handle='bikindihalaman.id', external_id='ig_1')
            ch_fb = insights.upsert_channel(db, board='budidaya-di-halaman', platform='facebook', handle='Bangun Di Halaman', external_id='fb_1')

            insights.store_post_and_snapshot(
                db,
                adapter_base.PostRecord(
                    platform='instagram',
                    external_post_id='ig_p1',
                    handle='bikindihalaman.id',
                    title='Bikin Kolam Lele di Halaman',
                    caption='Bikin Kolam Lele di Halaman',
                    permalink='https://instagram.com/reel/ig_p1',
                    published_at='2026-12-01T10:00:00Z',
                    duration_sec=80.0,
                    metrics=adapter_base.MetricSnapshot(views=20000, likes=800, comments=10),
                ),
                channel_id=ch_ig['id'],
                board='budidaya-di-halaman',
                production_slug='kolam-lele-di-halaman',
                match_method='manual',
                match_score=1.0,
            )
            insights.store_post_and_snapshot(
                db,
                adapter_base.PostRecord(
                    platform='facebook',
                    external_post_id='fb_p1',
                    handle='Bangun Di Halaman',
                    title='Bikin Kandang Puyuh Petelur',
                    caption='Bikin Kandang Puyuh Petelur',
                    permalink='https://facebook.com/reel/fb_p1',
                    published_at='2026-12-02T10:00:00Z',
                    duration_sec=80.0,
                    metrics=adapter_base.MetricSnapshot(views=50000, likes=1200, comments=25),
                ),
                channel_id=ch_fb['id'],
                board='budidaya-di-halaman',
                production_slug='kandang-puyuh-petelur-halaman',
                match_method='manual',
                match_score=1.0,
            )

            # Empty post_comments -> comment_signals is None and caveat mentions comments sync
            brief_empty = insights.build_board_brief(db, self.root, 'budidaya-di-halaman', days=365)
            self.assertIsNone(brief_empty['comment_signals'])
            self.assertTrue(any('comments sync' in c for c in brief_empty['caveats']))

            # Seed realistic mix of organic comments + repeat-author spam + URL spam + tag-a-friend
            ig_comments = [
                adapter_base.CommentRecord(platform='instagram', external_post_id='ig_p1', external_comment_id='c_q1', author='admilshay', text='Perangkap kuning apaan?', like_count=2, published_at='2026-12-02T10:00:00Z'),
                adapter_base.CommentRecord(platform='instagram', external_post_id='ig_p1', external_comment_id='c_req1', author='ceinezya', text='Coba versi galon bekas dong', like_count=3, published_at='2026-12-02T11:00:00Z'),
            ] + [
                adapter_base.CommentRecord(platform='instagram', external_post_id='ig_p1', external_comment_id=f'c_sp{i}', author='zaa_putra2s', text='qqqqQ', like_count=0, published_at='2026-12-02T12:00:00Z')
                for i in range(6)
            ]
            fb_comments = [
                adapter_base.CommentRecord(platform='facebook', external_post_id='fb_p1', external_comment_id='fb_obj1', author=None, text='Tidak semudah itu ferguso, harga pakan mahal', like_count=27, reply_count=8, published_at='2026-12-03T10:00:00Z'),
                adapter_base.CommentRecord(platform='facebook', external_post_id='fb_p1', external_comment_id='fb_req1', author=None, text='Bikin aviari mini untuk burung', like_count=1, published_at='2026-12-03T11:00:00Z'),
                adapter_base.CommentRecord(platform='facebook', external_post_id='fb_p1', external_comment_id='fb_url', author='SpamShop', text='https://s.shopee.co.id/abc123', like_count=0, published_at='2026-12-03T12:00:00Z'),
                adapter_base.CommentRecord(platform='facebook', external_post_id='fb_p1', external_comment_id='fb_tag', author=None, text='Royan Barokah', like_count=0, published_at='2026-12-03T12:05:00Z'),
            ]
            insights.store_comments(db, 'instagram:ig_p1', ig_comments)
            insights.store_comments(db, 'facebook:fb_p1', fb_comments)

            brief = insights.build_board_brief(db, self.root, 'budidaya-di-halaman', days=365)
            cs = brief['comment_signals']
            self.assertIsNotNone(cs)
            self.assertEqual(cs['total_comments'], 12)
            self.assertEqual(cs['filtered_noise'], 8)
            self.assertEqual(cs['organic_comments'], 4)
            self.assertEqual(len(cs['topic_requests']), 2)
            self.assertEqual(len(cs['questions']), 1)
            self.assertEqual(len(cs['objections_and_economics']), 1)

            md = insights.format_brief_markdown(brief)
            self.assertIn('### Audience Comment Signals (cached)', md)
            self.assertIn('Coba versi galon bekas dong', md)
            self.assertIn('Perangkap kuning apaan?', md)
            self.assertIn('Tidak semudah itu ferguso, harga pakan mahal', md)
            self.assertNotIn('qqqqQ', md)
            self.assertNotIn('s.shopee.co.id', md)
            self.assertNotIn('Royan Barokah', md)


if __name__ == '__main__':
    unittest.main()
