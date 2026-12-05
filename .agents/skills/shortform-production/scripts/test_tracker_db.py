"""Offline unit tests for tracker_db.py (SQLite backend, Turso Hrana HTTP v2 protocol, claims, migration)."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
from io import BytesIO
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import urllib.error

import env_loader
import tracker_db
from tracker_db import (
    ClaimConflictError,
    NotFoundError,
    TrackerConfigError,
    TrackerDB,
    TrackerDBError,
    _TursoHttpBackend,
    main,
)


class _FakeHttpResponse:
    def __init__(self, payload: dict):
        self._body = json.dumps(payload).encode('utf-8')

    def read(self) -> bytes:
        return self._body

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False


class TrackerDBTests(unittest.TestCase):
    def setUp(self) -> None:
        env_loader.clear_cache()
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / 'AGENTS.md').write_text('# test root\n', encoding='utf-8')
        self.db_file = self.root / 'tracker.sqlite3'
        self.db_url = f'sqlite:///{self.db_file.as_posix()}'
        (self.root / '.env').write_text(f'TURSO_DATABASE_URL={self.db_url}\n', encoding='utf-8')

    def _open(self) -> TrackerDB:
        db = TrackerDB(root=self.root)
        db.init_schema()
        return db

    def test_config_resolution_errors_and_placeholders(self) -> None:
        (self.root / '.env').write_text(
            'TURSO_DATABASE_URL=libsql://your-db-your-org.turso.io\nTURSO_AUTH_TOKEN=your-turso-auth-token\n',
            encoding='utf-8',
        )
        with self.assertRaisesRegex(TrackerConfigError, 'TURSO_DATABASE_URL'):
            TrackerDB(root=self.root)

        (self.root / '.env').write_text(
            'TURSO_DATABASE_URL=libsql://real-db-org.turso.io\nTURSO_AUTH_TOKEN=your-turso-auth-token\n',
            encoding='utf-8',
        )
        with self.assertRaisesRegex(TrackerConfigError, 'TURSO_AUTH_TOKEN'):
            TrackerDB(root=self.root)

    def test_boards_and_productions_crud_and_health(self) -> None:
        with self._open() as db:
            health = db.health_check()
            self.assertTrue(health['schema_ready'])
            self.assertEqual(health['counts'], {'boards': 0, 'productions': 0, 'active_claims': 0})

            b = db.upsert_board('budidaya-di-halaman', status='approved')
            self.assertEqual(b['path'], 'boards/budidaya-di-halaman')
            self.assertEqual(db.get_board('budidaya-di-halaman')['status'], 'approved')

            p = db.upsert_production(
                'kolam-lele-test',
                topic='Backyard catfish pond',
                board='budidaya-di-halaman',
                stage='brief',
                status='in_progress',
            )
            self.assertEqual(p['path'], 'productions/kolam-lele-test')
            self.assertFalse(p['claim_active'])

            # Standalone episode with board=None is valid.
            standalone = db.upsert_production(
                'standalone-test',
                topic='Standalone topic',
                board=None,
                stage='script',
                status='awaiting_review',
            )
            self.assertIsNone(standalone['board'])

            # Unregistered board fails cleanly.
            with self.assertRaises(NotFoundError):
                db.upsert_production(
                    'bad-board-ep',
                    topic='Bad board',
                    board='missing-board',
                    stage='brief',
                    status='in_progress',
                )

    def test_atomic_claim_conflict_expiry_heartbeat_and_release(self) -> None:
        t0 = datetime(2026, 12, 5, 10, 0, 0, tzinfo=timezone.utc)
        t_plus_30m = t0 + timedelta(minutes=30)
        t_plus_4h = t0 + timedelta(hours=4)

        with self._open() as db:
            db.upsert_board('budidaya-di-halaman', status='approved')

            # Agent A atomically claims a brand-new slug.
            claimed = db.claim_production(
                'kolam-nila-baru',
                owner='agent-a',
                topic='Backyard tilapia pond',
                board='budidaya-di-halaman',
                ttl_minutes=120,
                now=t0,
            )
            self.assertEqual(claimed['claimed_by'], 'agent-a')
            self.assertTrue(claimed['claim_active'])
            self.assertEqual(claimed['claim_expires_at'], '2026-12-05T12:00:00Z')

            # Agent B attempting to claim the same new slug fails with ClaimConflictError.
            with self.assertRaises(ClaimConflictError) as ctx:
                db.claim_production(
                    'kolam-nila-baru',
                    owner='agent-b',
                    topic='Duplicate tilapia pond',
                    board='budidaya-di-halaman',
                    now=t_plus_30m,
                )
            self.assertIn('already exists', str(ctx.exception))

            # Agent B attempting --resume while Agent A holds an active lock also fails.
            with self.assertRaises(ClaimConflictError) as ctx2:
                db.claim_production('kolam-nila-baru', owner='agent-b', resume=True, now=t_plus_30m)
            self.assertIn('agent-a', str(ctx2.exception))

            # Agent B cannot update while Agent A holds the lock.
            with self.assertRaises(ClaimConflictError):
                db.update_production('kolam-nila-baru', stage='script', owner='agent-b', now=t_plus_30m)

            # Agent A extends claim with heartbeat.
            hb = db.heartbeat_production('kolam-nila-baru', owner='agent-a', ttl_minutes=60, now=t_plus_30m)
            self.assertEqual(hb['claim_expires_at'], '2026-12-05T11:30:00Z')

            # Agent B cannot heartbeat or release Agent A's lock without --force.
            with self.assertRaises(ClaimConflictError):
                db.heartbeat_production('kolam-nila-baru', owner='agent-b', now=t_plus_30m)
            with self.assertRaises(ClaimConflictError):
                db.release_production('kolam-nila-baru', owner='agent-b', now=t_plus_30m)

            # After TTL expires (t_plus_4h), Agent B can atomically take over via --resume.
            taken = db.claim_production('kolam-nila-baru', owner='agent-b', resume=True, ttl_minutes=90, now=t_plus_4h)
            self.assertEqual(taken['claimed_by'], 'agent-b')
            self.assertTrue(taken['claim_active'])

            # Updating to stage=drive_upload, status=complete auto-releases the claim.
            done = db.update_production(
                'kolam-nila-baru',
                stage='drive_upload',
                status='complete',
                owner='agent-b',
                now=t_plus_4h,
            )
            self.assertIsNone(done['claimed_by'])
            self.assertFalse(done['claim_active'])

            # Re-locking and explicit release works cleanly.
            relocked = db.claim_production('kolam-nila-baru', owner='agent-c', resume=True, now=t_plus_4h)
            self.assertEqual(relocked['claimed_by'], 'agent-c')
            released = db.release_production('kolam-nila-baru', owner='agent-c', now=t_plus_4h)
            self.assertIsNone(released['claimed_by'])

    def test_migrate_from_json_is_idempotent_and_verified(self) -> None:
        sample = {
            'boards': [
                {'slug': 'lab-koby', 'status': 'approved', 'path': 'boards/lab-koby'},
                {'slug': 'scam-autopsy', 'status': 'draft', 'path': 'boards/scam-autopsy'},
            ],
            'productions': [
                {
                    'slug': 'kopi-dan-utang-kantuk',
                    'topic': 'Why coffee blocks adenosine',
                    'board': 'lab-koby',
                    'stage': 'content_package',
                    'status': 'complete',
                    'path': 'productions/kopi-dan-utang-kantuk',
                },
                {
                    'slug': 'standalone-demo',
                    'topic': 'No board demo',
                    'board': None,
                    'stage': 'publishing',
                    'status': 'complete',
                    'path': 'productions/standalone-demo',
                },
            ],
        }
        src = self.root / 'legacy-tracker.json'
        src.write_text(json.dumps(sample, indent=2), encoding='utf-8')

        with TrackerDB(root=self.root) as db:
            dry = db.migrate_from_json(src, dry_run=True)
            self.assertEqual(dry['status'], 'dry_run')
            self.assertEqual(dry['boards_count'], 2)
            self.assertEqual(dry['productions_count'], 2)

            report = db.migrate_from_json(src)
            self.assertEqual(report['status'], 'ok')
            self.assertTrue(report['verified'])
            self.assertEqual(report['boards_migrated'], 2)
            self.assertEqual(report['productions_migrated'], 2)

            # Re-running migration is idempotent.
            report2 = db.migrate_from_json(src)
            self.assertEqual(report2['status'], 'ok')
            reg = db.load_registry()
            self.assertEqual(len(reg['boards']), 2)
            self.assertEqual(len(reg['productions']), 2)
            self.assertEqual([p['slug'] for p in reg['productions']], ['kopi-dan-utang-kantuk', 'standalone-demo'])

    def test_turso_http_v2_pipeline_protocol_and_errors(self) -> None:
        captured: dict = {}

        def fake_open(req, timeout=20):
            captured['url'] = req.full_url
            captured['auth'] = req.get_header('Authorization')
            captured['body'] = json.loads(req.data.decode('utf-8'))
            return _FakeHttpResponse({
                'baton': None,
                'results': [
                    {'type': 'ok', 'response': {'type': 'execute', 'result': {'cols': [], 'rows': [], 'affected_row_count': 0}}},
                    {
                        'type': 'ok',
                        'response': {
                            'type': 'execute',
                            'result': {
                                'cols': [{'name': 'slug'}, {'name': 'cnt'}, {'name': 'note'}],
                                'rows': [[
                                    {'type': 'text', 'value': 'lab-koby'},
                                    {'type': 'integer', 'value': '42'},
                                    {'type': 'null'},
                                ]],
                                'affected_row_count': 0,
                            },
                        },
                    },
                    {'type': 'ok', 'response': {'type': 'close'}},
                ],
            })

        backend = _TursoHttpBackend('libsql://content-engine-muhth.turso.io', 'super-secret-token', opener=fake_open)
        results = backend.execute_many([('SELECT slug, cnt, note FROM demo WHERE id = ? AND flag = ?', (7, None))])

        self.assertEqual(captured['url'], 'https://content-engine-muhth.turso.io/v2/pipeline')
        self.assertEqual(captured['auth'], 'Bearer super-secret-token')
        stmt_req = captured['body']['requests'][1]['stmt']
        self.assertEqual(stmt_req['args'], [{'type': 'integer', 'value': '7'}, {'type': 'null'}])
        self.assertEqual(results[0].rows, [{'slug': 'lab-koby', 'cnt': 42, 'note': None}])

        # Auth error never leaks token.
        def fake_401(req, timeout=20):
            raise urllib.error.HTTPError(req.full_url, 401, 'Unauthorized', {}, BytesIO(b'invalid token'))

        backend_401 = _TursoHttpBackend('libsql://demo.turso.io', 'secret-xyz', opener=fake_401)
        with self.assertRaises(TrackerDBError) as ctx:
            backend_401.execute_many([('SELECT 1', ())])
        self.assertNotIn('secret-xyz', str(ctx.exception))
        self.assertIn('401', str(ctx.exception))

        # SQL error inside Hrana response surfaces cleanly.
        def fake_sql_err(req, timeout=20):
            return _FakeHttpResponse({
                'results': [
                    {'type': 'ok', 'response': {'type': 'execute', 'result': {'cols': [], 'rows': []}}},
                    {'type': 'error', 'error': {'code': 'SQLITE_CONSTRAINT', 'message': 'FOREIGN KEY constraint failed'}},
                ]
            })

        backend_err = _TursoHttpBackend('https://demo.turso.io', 'tok', opener=fake_sql_err)
        with self.assertRaisesRegex(TrackerDBError, 'FOREIGN KEY'):
            backend_err.execute_many([('INSERT INTO productions ...', ())])

    def test_cli_end_to_end_and_conflict_exit_code(self) -> None:
        def run_cli(*argv: str) -> tuple[int, str, str]:
            out = io.StringIO()
            err = io.StringIO()
            with patch('sys.stdout', out), patch('sys.stderr', err):
                code = main(['--root', str(self.root), *argv])
            return code, out.getvalue(), err.getvalue()

        code, out, _ = run_cli('init', '--json')
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(out)['status'], 'ok')

        code, out, _ = run_cli('boards', 'upsert', 'lab-koby', '--status', 'approved', '--json')
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(out)['slug'], 'lab-koby')

        code, out, _ = run_cli(
            'claim', 'es-batu-mengapung',
            '--owner', 'devin-run-1',
            '--board', 'lab-koby',
            '--topic', 'Why ice floats on liquid water',
            '--json',
        )
        self.assertEqual(code, 0)
        self.assertTrue(json.loads(out)['claim_active'])

        # Duplicate claim exits with code 2.
        code, out, _ = run_cli(
            'claim', 'es-batu-mengapung',
            '--owner', 'devin-run-2',
            '--board', 'lab-koby',
            '--topic', 'Duplicate',
            '--json',
        )
        self.assertEqual(code, 2)
        self.assertEqual(json.loads(out)['error'], 'claim_conflict')

        # Update to complete auto-releases claim.
        code, out, _ = run_cli(
            'productions', 'update', 'es-batu-mengapung',
            '--stage', 'drive_upload',
            '--status', 'complete',
            '--owner', 'devin-run-1',
            '--json',
        )
        self.assertEqual(code, 0)
        self.assertFalse(json.loads(out)['claim_active'])

        # Export JSON works cleanly.
        code, out, _ = run_cli('export-json')
        self.assertEqual(code, 0)
        exported = json.loads(out)
        self.assertEqual(len(exported['boards']), 1)
        self.assertEqual(len(exported['productions']), 1)


if __name__ == '__main__':
    unittest.main()
