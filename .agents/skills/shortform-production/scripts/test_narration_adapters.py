"""Offline unit tests for voiceover provider adapters (ElevenLabs + Fish Audio); no network calls."""
from __future__ import annotations

import base64
from io import BytesIO
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch
import urllib.error

import tracker_db
from narration import (
    api_response,
    check_api_key,
    file_hash,
    fingerprint,
    generation_payload,
    resolve_api_key,
    resolve_voice,
    synthesize,
)
from voiceover_adapters import (
    DEFAULT_PROVIDER,
    ElevenLabsAdapter,
    FishAudioAdapter,
    get_adapter,
    list_adapters,
    registered_providers,
)


class _FakeResp:
    def __init__(self, body: bytes):
        self._body = body

    def read(self):
        return self._body

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False


class VoiceoverAdapterTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.db_url = f'sqlite:///{(self.root / "tracker.sqlite3").as_posix()}'
        with tracker_db.open_tracker(self.root, db_url=self.db_url) as db:
            db.init_schema()
        (self.root / '.env').write_text(
            'ELEVENLABS_VOICE_ID=el-default\n'
            'FISH_AUDIO_VOICE_ID=fish-default\n'
            'FISH_AUDIO_API_KEY=fish-secret-key\n'
            f'TURSO_DATABASE_URL={self.db_url}\n',
            encoding='utf-8',
        )
        self.fish_request = {
            'provider': 'fish_audio',
            'voice': 'fish-default',
            'tts_model': 's3-pro',
            'lang': 'id',
            'voice_resolution': {'source': 'project_env', 'key': 'FISH_AUDIO_VOICE_ID'},
            'lines': [{'id': 'narration', 'text': '[calm] Halo lo.'}],
        }

    def configure_board(self, audio_config: dict):
        folder = self.root / 'boards/example'
        folder.mkdir(parents=True, exist_ok=True)
        config = folder / 'AUDIO.json'
        config.write_text(json.dumps(audio_config), encoding='utf-8')
        with tracker_db.open_tracker(self.root, db_url=self.db_url) as db:
            db.init_schema()
            db.upsert_board('example', status='approved', path='boards/example')
            db.upsert_production(
                'episode',
                topic='Example episode',
                board='example',
                stage='audio',
                status='in_progress',
                path='productions/episode',
            )
        return config

    def test_registry_lists_elevenlabs_and_fish_audio(self):
        self.assertEqual(DEFAULT_PROVIDER, 'fish_audio')
        self.assertEqual(registered_providers(), ('elevenlabs', 'fish_audio'))
        self.assertIsInstance(get_adapter(None), FishAudioAdapter)
        self.assertIsInstance(get_adapter('elevenlabs'), ElevenLabsAdapter)
        self.assertIsInstance(get_adapter('fish_audio'), FishAudioAdapter)
        described = {item['provider']: item for item in list_adapters()}
        self.assertTrue(described['elevenlabs']['supports_native_alignment'])
        self.assertFalse(described['fish_audio']['supports_native_alignment'])
        self.assertEqual(described['fish_audio']['default_model'], 's3-pro-free')
        with self.assertRaisesRegex(ValueError, 'Unknown voiceover provider'):
            get_adapter('unknown_tts')

    def test_fish_env_resolution_aliases_and_placeholders(self):
        with patch.dict(os.environ, {'FISH_AUDIO_API_KEY': 'shell-secret', 'FISH_API_KEY': 'shell-alias'}):
            (self.root / '.env').write_text(
                'FISH_AUDIO_API_KEY=your-fish-audio-api-key\nFISH_AUDIO_VOICE_ID=your-fish-audio-voice-id\n',
                encoding='utf-8',
            )
            self.assertIsNone(resolve_api_key(self.root, provider='fish_audio'))
            with self.assertRaisesRegex(ValueError, 'FISH_AUDIO_VOICE_ID'):
                resolve_voice(self.root, provider='fish_audio')

            (self.root / '.env').write_text('FISH_API_KEY=alias-key\nFISH_VOICE_ID=alias-voice\n', encoding='utf-8')
            self.assertEqual(resolve_api_key(self.root, provider='fish_audio'), 'alias-key')
            self.assertEqual(
                resolve_voice(self.root, provider='fish_audio'),
                ('alias-voice', {'source': 'project_env', 'key': 'FISH_VOICE_ID'}),
            )

    def test_fish_check_api_key_uses_wallet_endpoint_and_never_leaks_secret(self):
        seen = {}

        def fake_open(req, timeout=15):
            seen['url'] = req.full_url
            seen['method'] = req.get_method()
            seen['auth'] = req.get_header('Authorization')
            return _FakeResp(b'{"balance_status": "normal", "credit": "12.50"}')

        result = check_api_key(self.root, provider='fish_audio', opener=fake_open)
        self.assertEqual(result, {
            'status': 'ok',
            'provider': 'fish_audio',
            'transport': 'fish_audio_api',
            'balance_status': 'normal',
            'credit': '12.50',
        })
        self.assertEqual(seen['url'], 'https://api.fish.audio/wallet/self/api-credit')
        self.assertEqual(seen['method'], 'GET')
        self.assertEqual(seen['auth'], 'Bearer fish-secret-key')

        def fake_401(req, timeout=15):
            raise urllib.error.HTTPError(
                req.full_url, 401, 'Unauthorized', {}, BytesIO(b'{"message":"fish-secret-key"}'),
            )

        with self.assertRaises(ValueError) as ctx:
            check_api_key(self.root, provider='fish_audio', opener=fake_401)
        self.assertIn('HTTP 401', str(ctx.exception))
        self.assertNotIn('fish-secret-key', str(ctx.exception))

    def test_fish_payload_validation_and_fingerprint(self):
        payload = generation_payload(self.fish_request, self.root)
        self.assertEqual(payload['provider'], 'fish_audio')
        self.assertEqual(payload['model_id'], 's3-pro')
        self.assertEqual(payload['voice_id'], 'fish-default')
        self.assertEqual(payload['latency'], 'normal')
        self.assertTrue(payload['normalize'])

        for bad_model in ('s1', 'eleven_v4', ''):
            with self.subTest(model=bad_model), self.assertRaisesRegex(ValueError, 'Fish Audio requires tts_model'):
                generation_payload({**self.fish_request, 'tts_model': bad_model}, self.root)

        with self.assertRaisesRegex(ValueError, 's3-pro-free'):
            generation_payload({**self.fish_request, 'tts_model': 's3-pro-free', 'latency': 'low'}, self.root)

        with self.assertRaisesRegex(ValueError, 'native speed'):
            generation_payload(
                {**self.fish_request, 'voice_settings': {'prosody': {'speed': 1.2}}},
                self.root,
            )

        with self.assertRaisesRegex(ValueError, 'Unsupported Fish Audio voice_settings'):
            generation_payload({**self.fish_request, 'voice_settings': {'bogus': 1}}, self.root)

        tuned = generation_payload(
            {**self.fish_request, 'voice_settings': {'temperature': 0.6, 'prosody': {'speed': 1, 'volume': 0}}},
            self.root,
        )
        self.assertNotEqual(fingerprint(payload), fingerprint(tuned))

    def test_fish_api_response_wire_format_and_errors(self):
        payload = generation_payload(
            {**self.fish_request, 'voice_settings': {'temperature': 0.65, 'top_p': 0.8}},
            self.root,
        )
        captured = {}

        def fake_open(req, timeout=180):
            captured['url'] = req.full_url
            captured['auth'] = req.get_header('Authorization')
            captured['model'] = req.get_header('Model')
            captured['body'] = json.loads(req.data.decode('utf-8'))
            return _FakeResp(b'ID3-fake-mp3-bytes')

        saved = api_response(payload, 'fish-top-secret', opener=fake_open)
        self.assertEqual(captured['url'], 'https://api.fish.audio/v1/tts')
        self.assertEqual(captured['auth'], 'Bearer fish-top-secret')
        self.assertEqual(captured['model'], 's3-pro')
        self.assertEqual(captured['body'], {
            'text': '[calm] Halo lo.',
            'reference_id': 'fish-default',
            'format': 'mp3',
            'sample_rate': 44100,
            'mp3_bitrate': 128,
            'latency': 'normal',
            'normalize': True,
            'language': 'id',
            'temperature': 0.65,
            'top_p': 0.8,
        })
        self.assertEqual(base64.b64decode(saved['response']['audio_base64']), b'ID3-fake-mp3-bytes')
        self.assertEqual(saved['request_sha256'], fingerprint(payload))
        self.assertNotIn('fish-top-secret', json.dumps(saved))

        def fake_402(req, timeout=180):
            raise urllib.error.HTTPError(req.full_url, 402, 'Payment Required', {}, BytesIO(b'{}'))

        with self.assertRaisesRegex(ValueError, 'HTTP 402'):
            api_response(payload, 'fish-top-secret', opener=fake_402)

    @patch('narration.run_auto_alignment')
    @patch('narration.api_response')
    @patch('narration.shutil.which', return_value='ffprobe')
    @patch('narration.audio_duration', return_value=1.0)
    def test_fish_synthesize_auto_align_and_cache_reuse(self, probe, which, api_mock, align_mock):
        video = self.root / 'video'
        video.mkdir()
        (video / 'audio_request.json').write_text(json.dumps(self.fish_request), encoding='utf-8')
        self.assertEqual(synthesize(video, self.root, check=True)['status'], 'awaiting_api')

        with self.assertRaisesRegex(ValueError, 'only supports transports'):
            synthesize(video, self.root, check=True, transport='cli')

        audio = b'fish-mp3-audio'
        identity = fingerprint(generation_payload(self.fish_request, self.root))
        api_mock.return_value = {
            'api': {'endpoint': '/v1/tts', 'model': 's3-pro'},
            'request_sha256': identity,
            'response': {'audio_base64': base64.b64encode(audio).decode(), 'format': 'mp3'},
        }
        align_mock.return_value = {
            'alignment_method': 'ctc_wav2vec2_forced',
            'asr_verification': {'passed': True, 'similarity': 1.0, 'tags_spoken': [], 'number_mismatches': []},
            'words': [{'text': 'Halo', 'start': 0.1, 'end': 0.45}, {'text': 'lo.', 'start': 0.5, 'end': 0.9}],
        }

        result = synthesize(video, self.root, auto_align=True)
        self.assertEqual(result['status'], 'ready')
        self.assertEqual(result['provider'], 'fish_audio')
        self.assertEqual(result['words'], 2)
        self.assertEqual((video / result['path']).read_bytes(), audio)
        api_mock.assert_called_once()
        align_mock.assert_called_once()

        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertEqual(meta['tts_provider'], 'fish_audio')
        self.assertEqual(meta['tts_transport'], 'fish_audio_api')
        self.assertEqual(meta['tts_model'], 's3-pro')
        self.assertEqual(meta['api'], {'endpoint': '/v1/tts', 'model': 's3-pro'})

        cached = synthesize(video, self.root)
        self.assertTrue(cached['cache_hit'])
        self.assertEqual(api_mock.call_count, 1)

    @patch('narration.api_response')
    @patch('narration.shutil.which', return_value='ffprobe')
    @patch('narration.audio_duration', return_value=1.0)
    def test_fish_synthesize_without_auto_align_recovers_with_timings(self, probe, which, api_mock):
        video = self.root / 'video'
        video.mkdir()
        (video / 'audio_request.json').write_text(json.dumps(self.fish_request), encoding='utf-8')
        audio = b'fish-mp3-recovery'
        identity = fingerprint(generation_payload(self.fish_request, self.root))
        api_mock.return_value = {
            'api': {'endpoint': '/v1/tts', 'model': 's3-pro'},
            'request_sha256': identity,
            'response': {'audio_base64': base64.b64encode(audio).decode(), 'format': 'mp3'},
        }

        with self.assertRaisesRegex(ValueError, 'does not return native word timings.*Saved API take'):
            synthesize(video, self.root)

        check = synthesize(video, self.root, check=True)
        self.assertEqual(check['status'], 'resume_api')
        dest = video / check['path']
        self.assertEqual(dest.read_bytes(), audio)

        timings = video / 'timings.json'
        timings.write_text(json.dumps({
            'audio_sha256': file_hash(dest),
            'words': [{'text': 'Halo', 'start': 0.1, 'end': 0.45}, {'text': 'lo.', 'start': 0.5, 'end': 0.9}],
        }), encoding='utf-8')
        ready = synthesize(video, self.root, timings=timings)
        self.assertEqual(ready['status'], 'ready')
        self.assertFalse(dest.with_suffix('.api-response.json').exists())
        api_mock.assert_called_once()

    def test_board_audio_json_provider_resolution_and_mismatch_guards(self):
        # Board configured for Fish Audio with explicit voice & tts_model enforces tts_model unless overridden
        self.configure_board({'schema_version': 1, 'provider': 'fish_audio', 'voice_id': 'fish-board', 'tts_model': 's3-pro-free'})
        voice, res = resolve_voice(self.root, board='example', provider='fish_audio')
        self.assertEqual(voice, 'fish-board')
        self.assertEqual(res['source'], 'board_config')
        board_req = {**self.fish_request, 'board': 'example', 'voice': voice, 'voice_resolution': res}
        with self.assertRaisesRegex(ValueError, "tts_model='s3-pro-free'"):
            generation_payload(board_req, self.root)
        self.assertEqual(
            generation_payload({**board_req, 'tts_model': 's3-pro-free'}, self.root)['model_id'],
            's3-pro-free',
        )
        override_req = {
            **board_req,
            'voice_resolution': {'source': 'episode_override', 'reason': 'Test paid model on one episode'},
            'tts_model': 's3-pro',
        }
        self.assertEqual(generation_payload(override_req, self.root)['model_id'], 's3-pro')
        with self.assertRaisesRegex(ValueError, "provider='fish_audio'"):
            resolve_voice(self.root, board='example', provider='elevenlabs')

        # Board configured for Fish Audio with null voice inherits FISH_AUDIO_VOICE_ID
        self.configure_board({'schema_version': 1, 'provider': 'fish_audio', 'voice_id': None})
        voice, res = resolve_voice(self.root, board='example')
        self.assertEqual(voice, 'fish-default')
        self.assertEqual(res, {'source': 'project_env', 'key': 'FISH_AUDIO_VOICE_ID'})

        # Board omitting provider defaults to Fish Audio and rejects ElevenLabs without episode_override
        self.configure_board({'schema_version': 1, 'voice_id': 'fish-board-implicit'})
        self.assertEqual(resolve_voice(self.root, board='example')[0], 'fish-board-implicit')
        with self.assertRaisesRegex(ValueError, "provider='fish_audio'"):
            resolve_voice(self.root, board='example', provider='elevenlabs')

        # Explicit ElevenLabs board with voice rejects Fish Audio without episode_override
        self.configure_board({'schema_version': 1, 'provider': 'elevenlabs', 'voice_id': 'el-board'})
        with self.assertRaisesRegex(ValueError, "provider='elevenlabs'"):
            resolve_voice(self.root, board='example', provider='fish_audio')

        # Unset board voice defaults to Fish Audio and also allows explicit ElevenLabs lookup
        self.configure_board({'schema_version': 1, 'voice_id': None})
        voice, res = resolve_voice(self.root, board='example')
        self.assertEqual(voice, 'fish-default')
        self.assertEqual(res, {'source': 'project_env', 'key': 'FISH_AUDIO_VOICE_ID'})
        voice_el, res_el = resolve_voice(self.root, board='example', provider='elevenlabs')
        self.assertEqual(voice_el, 'el-default')
        self.assertEqual(res_el, {'source': 'project_env', 'key': 'ELEVENLABS_VOICE_ID'})

        # Invalid provider or mismatched tts_model in AUDIO.json rejected
        self.configure_board({'schema_version': 1, 'provider': 'bogus', 'voice_id': None})
        with self.assertRaisesRegex(ValueError, 'Unknown voiceover provider'):
            resolve_voice(self.root, board='example')
        self.configure_board({'schema_version': 1, 'provider': 'fish_audio', 'tts_model': 'eleven_v4', 'voice_id': None})
        with self.assertRaisesRegex(ValueError, 'Unsupported tts_model'):
            resolve_voice(self.root, board='example')

    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'Requires local FFmpeg tools')
    @patch('narration.run_auto_alignment')
    @patch('narration.api_response')
    def test_fish_chapter_recovery_and_auto_align_stitching(self, api_mock, align_mock):
        video = self.root / 'video'
        video.mkdir()
        req = {
            'provider': 'fish_audio',
            'voice': 'fish-default',
            'tts_model': 's3-pro',
            'lang': 'en',
            'voice_resolution': {'source': 'project_env', 'key': 'FISH_AUDIO_VOICE_ID'},
            'chapter_pause_s': 0.5,
            'chapters': [
                {'id': 'ch01', 'text': '[calm] First chapter.'},
                {'id': 'ch02', 'text': '[serious] Second chapter.'},
            ],
        }
        (video / 'audio_request.json').write_text(json.dumps(req), encoding='utf-8')

        mp3_tmp = self.root / 'fish_tone.mp3'
        subprocess.run(
            ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=500:sample_rate=44100:duration=1.0',
             '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '128k', str(mp3_tmp)],
            check=True,
        )
        mp3_bytes = mp3_tmp.read_bytes()

        api_mock.side_effect = lambda payload, key: {
            'api': {'endpoint': '/v1/tts', 'model': 's3-pro'},
            'request_sha256': fingerprint(payload),
            'response': {'audio_base64': base64.b64encode(mp3_bytes).decode(), 'format': 'mp3'},
        }

        # Without --auto-align, ch01 saves its pending take and stops before calling ch02.
        with self.assertRaisesRegex(ValueError, 'does not return native word timings.*Saved API take'):
            synthesize(video, self.root)
        self.assertEqual(api_mock.call_count, 1)

        ch1_check = synthesize(video, self.root, check=True, chapter='ch01')
        self.assertEqual(ch1_check['status'], 'resume_api')
        ch1_mp3 = video / ch1_check['chapters'][0]['path']

        # Recover ch01 with explicit --chapter and --timings (without synthesizing ch02 yet).
        ch1_timings = video / 'ch01-timings.json'
        ch1_timings.write_text(json.dumps({
            'audio_sha256': file_hash(ch1_mp3),
            'alignment_method': 'ctc_wav2vec2_forced',
            'asr_verification': {'passed': True, 'similarity': 0.99, 'tags_spoken': [], 'number_mismatches': []},
            'words': [{'text': 'First', 'start': 0.1, 'end': 0.4}, {'text': 'chapter.', 'start': 0.5, 'end': 0.85}],
        }), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, '--chapter'):
            synthesize(video, self.root, timings=ch1_timings)
        ch1_ready = synthesize(video, self.root, chapter='ch01', timings=ch1_timings)
        self.assertEqual(ch1_ready['status'], 'chapter_ready')
        self.assertEqual(ch1_ready['chapter'], 'ch01')
        self.assertEqual(api_mock.call_count, 1)

        # Resume full synthesis with --auto-align: reuses cached ch01, synthesizes+aligns ch02, stitches master.
        align_mock.return_value = {
            'alignment_method': 'ctc_wav2vec2_forced',
            'asr_verification': {'passed': True, 'similarity': 0.96, 'tags_spoken': [], 'number_mismatches': []},
            'words': [{'text': 'Second', 'start': 0.1, 'end': 0.45}, {'text': 'chapter.', 'start': 0.5, 'end': 0.88}],
        }
        ready = synthesize(video, self.root, auto_align=True)
        self.assertEqual(ready['status'], 'ready')
        self.assertEqual(ready['words'], 4)
        self.assertEqual(api_mock.call_count, 2)
        align_mock.assert_called_once()

        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        voice_entry = meta['voices'][0]
        self.assertEqual([w['text'] for w in voice_entry['words']], ['First', 'chapter.', 'Second', 'chapter.'])
        self.assertTrue(voice_entry['asr_verification']['passed'])
        self.assertEqual(voice_entry['asr_verification']['similarity'], 0.96)
        self.assertEqual(len(voice_entry['asr_verification']['chapters']), 2)


if __name__ == '__main__':
    unittest.main()
