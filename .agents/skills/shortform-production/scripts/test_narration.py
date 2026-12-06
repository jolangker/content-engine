"""Regression checks for voice selection and stale/corrupt audio reuse; no API calls."""
import base64
import json
import os
import copy
import shutil
import subprocess
from io import BytesIO
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import urllib.error

import tracker_db
from narration import (
    api_response, cached_result, chapter_generation_payloads, check_api_key, file_hash, fingerprint,
    generation_payload, measured_words, merge_supplemental_audio, resolve_api_key, resolve_voice,
    synthesize, words_from_alignment,
)


class NarrationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.db_url = f'sqlite:///{(self.root / "tracker.sqlite3").as_posix()}'
        with tracker_db.open_tracker(self.root, db_url=self.db_url) as db:
            db.init_schema()
        (self.root / '.env').write_text(
            f'ELEVENLABS_VOICE_ID="zephlyn-id" # selected voice\nTURSO_DATABASE_URL={self.db_url}\n',
            encoding='utf-8',
        )
        self.request = {'provider': 'elevenlabs', 'voice': 'zephlyn-id', 'tts_model': 'eleven_v4', 'lang': 'id',
                        'voice_resolution': {'source': 'project_env'}, 'lines': [{'id': 'narration', 'text': '[calm] Halo lo.'}]}

    def configure_board(self, voice='board-voice', provider='elevenlabs'):
        folder = self.root / 'boards/example'
        folder.mkdir(parents=True, exist_ok=True)
        config = folder / 'AUDIO.json'
        data = {'schema_version': 1, 'voice_id': voice}
        if provider is not None:
            data['provider'] = provider
        config.write_text(json.dumps(data), encoding='utf-8')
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

    def test_board_voice_wins_over_root_and_shell(self):
        self.configure_board(' board-voice ')
        (self.root / '.env').write_text(f'TURSO_DATABASE_URL={self.db_url}\n', encoding='utf-8')
        with patch.dict(os.environ, {'ELEVENLABS_VOICE_ID': 'shell-voice'}):
            voice, resolution = resolve_voice(self.root, board='example', provider='elevenlabs')
        self.assertEqual(voice, 'board-voice')
        self.assertEqual(resolution, {'source': 'board_config', 'board': 'example',
                                     'path': 'boards/example/AUDIO.json', 'key': 'voice_id'})
        self.request.update(board='example', voice=voice, voice_resolution=resolution)
        self.assertEqual(generation_payload(self.request, self.root)['voice_id'], voice)

    def test_unset_board_voice_inherits_root(self):
        for value in (None, '', '  '):
            with self.subTest(value=value):
                self.configure_board(value)
                self.assertEqual(
                    resolve_voice(self.root, board='example', provider='elevenlabs'),
                    resolve_voice(self.root, provider='elevenlabs'),
                )
        config = self.configure_board()
        config.write_text('{"schema_version": 1}', encoding='utf-8')
        self.assertEqual(
            resolve_voice(self.root, board='example', provider='elevenlabs'),
            resolve_voice(self.root, provider='elevenlabs'),
        )
        config.unlink()
        self.assertEqual(
            resolve_voice(self.root, board='example', provider='elevenlabs'),
            resolve_voice(self.root, provider='elevenlabs'),
        )
        self.request['board'] = 'example'
        self.assertEqual(generation_payload(self.request, self.root)['voice_id'], 'zephlyn-id')

    def test_invalid_board_configuration_does_not_silently_use_root(self):
        config = self.configure_board()
        for content in ('broken json', '[]', '{}', '{"schema_version": true}',
                        '{"schema_version": 2}', '{"schema_version": 1, "voice_id": 42}',
                        '{"schema_version": 1, "voice_id": "your-fish-audio-voice-id"}',
                        '{"schema_version": 1, "provider": "elevenlabs", "voice_id": "your-elevenlabs-voice-id"}'):
            with self.subTest(content=content), self.assertRaises(ValueError):
                config.write_text(content, encoding='utf-8')
                resolve_voice(self.root, board='example')
        with self.assertRaisesRegex(ValueError, 'registered board'):
            resolve_voice(self.root, board='unknown', provider='elevenlabs')

    def test_episode_override_wins_over_board(self):
        self.configure_board()
        self.assertEqual(resolve_voice(self.root, 'episode-voice', 'User choice', board='example'),
                         ('episode-voice', {'source': 'episode_override', 'reason': 'User choice'}))
        self.request.update(board='example', voice='episode-voice',
                            voice_resolution={'source': 'episode_override', 'reason': 'User choice'})
        self.assertEqual(generation_payload(self.request, self.root)['voice_id'], 'episode-voice')

    def test_changed_board_voice_and_provenance_reject_stale_requests(self):
        self.configure_board()
        voice, resolution = resolve_voice(self.root, board='example')
        self.request.update(board='example', voice=voice, voice_resolution=resolution)
        self.configure_board('changed-board-voice')
        with self.assertRaisesRegex(ValueError, 'prepare the request again'):
            generation_payload(self.request, self.root)
        self.configure_board(None)
        with self.assertRaisesRegex(ValueError, 'prepare the request again'):
            generation_payload(self.request, self.root)
        self.configure_board('zephlyn-id')
        self.request.update(voice='zephlyn-id', voice_resolution={'source': 'project_env'})
        with self.assertRaisesRegex(ValueError, 'Voice source changed'):
            generation_payload(self.request, self.root)

    def test_board_provenance_must_match_and_have_context(self):
        self.configure_board()
        voice, resolution = resolve_voice(self.root, board='example')
        self.request.update(voice=voice, voice_resolution=resolution)
        with self.assertRaisesRegex(ValueError, 'requires a board slug'):
            generation_payload(self.request, self.root)
        self.request['board'] = 'example'
        self.request['voice_resolution'] = {**resolution, 'path': 'wrong/AUDIO.json'}
        with self.assertRaisesRegex(ValueError, 'Voice source changed'):
            generation_payload(self.request, self.root)

    def test_check_uses_registered_board_and_preserves_completed_audio(self):
        self.configure_board(None)
        video = self.root / 'productions/episode/video'
        video.mkdir(parents=True)
        request_path = video / 'audio_request.json'
        request_path.write_text(json.dumps(self.request), encoding='utf-8')
        meta_path = video / 'audio_meta.json'
        meta_path.write_text('{"voice_id": "historical-voice"}', encoding='utf-8')
        old_meta = meta_path.read_bytes()
        self.assertEqual(synthesize(video, self.root, check=True)['voice'], 'zephlyn-id')
        self.configure_board('board-voice')
        with self.assertRaisesRegex(ValueError, 'Voice source changed'):
            synthesize(video, self.root, check=True)
        voice, resolution = resolve_voice(self.root, board='example')
        self.request.update(voice=voice, voice_resolution=resolution)
        request_path.write_text(json.dumps(self.request), encoding='utf-8')
        self.assertEqual(synthesize(video, self.root, check=True)['voice'], 'board-voice')
        self.assertEqual(meta_path.read_bytes(), old_meta)
        self.assertFalse((video / '.media').exists())
        self.request['board'] = 'another-board'
        request_path.write_text(json.dumps(self.request), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'registered production board'):
            synthesize(video, self.root, check=True)

    def test_project_file_wins_over_inherited_shell(self):
        with patch.dict(os.environ, {'ELEVENLABS_VOICE_ID': 'old-shell-voice'}):
            self.assertEqual(resolve_voice(self.root, provider='elevenlabs')[0], 'zephlyn-id')

    def test_stale_request_fails_before_generation(self):
        self.request['voice'] = 'brian-id'
        with self.assertRaisesRegex(ValueError, 'prepare the request again'):
            generation_payload(self.request, self.root)

    def test_missing_voice_fails_instead_of_falling_back(self):
        (self.root / '.env').write_text('ELEVENLABS_VOICE_ID=\n', encoding='utf-8')
        with self.assertRaises(ValueError):
            resolve_voice(self.root, provider='elevenlabs')

    def test_explicit_override_needs_recorded_reason(self):
        self.request['voice'] = 'episode-voice'
        self.request['voice_resolution'] = {'source': 'episode_override'}
        with self.assertRaises(ValueError):
            generation_payload(self.request, self.root)
        self.request['voice_resolution']['reason'] = 'User requested a character voice for this episode'
        self.assertEqual(generation_payload(self.request, self.root)['voice_id'], 'episode-voice')

    def test_identity_changes_when_any_audible_input_changes(self):
        payload = generation_payload(self.request, self.root)
        original = fingerprint(payload)
        for key, replacement in [('voice_id', 'other'), ('model_id', 'other'), ('text', '[serious] Halo lo.'),
                                 ('language_code', 'en'), ('output_format', 'mp3_22050_32'), ('seed', 42)]:
            self.assertNotEqual(original, fingerprint({**payload, key: replacement}))

    def test_cache_requires_identity_and_both_file_hashes(self):
        dest = self.root / 'voice.mp3'
        dest.write_bytes(b'original-audio')
        alignment = dest.with_suffix('.alignment.json')
        alignment.write_text('{"alignment": {}}', encoding='utf-8')
        self.assertIsNone(cached_result(dest, 'request-a'))
        receipt = dest.with_suffix('.request.json')
        record = {'request_sha256': 'request-a', 'audio_sha256': file_hash(dest), 'alignment_sha256': file_hash(alignment)}
        receipt.write_text(json.dumps(record), encoding='utf-8')
        self.assertIsNotNone(cached_result(dest, 'request-a'))
        self.assertIsNone(cached_result(dest, 'request-b'))
        dest.write_bytes(b'changed-audio')
        self.assertIsNone(cached_result(dest, 'request-a'))
        dest.write_bytes(b'original-audio')
        alignment.write_text('{"alignment": "changed"}', encoding='utf-8')
        self.assertIsNone(cached_result(dest, 'request-a'))

    def test_voice_regeneration_preserves_other_audio_and_invalidates_cue_review(self):
        original = {'sfx': [{'id': 'observation'}], 'bgm': {'path': 'bed.wav'}, 'bgm_pending': False,
                    'voices': [{'path': 'old.wav'}]}
        (self.root / 'audio_meta.json').write_text(json.dumps(original), encoding='utf-8')
        plan = self.root / 'sound_design.json'
        plan.write_text('{"decisions": {"sfx": "use"}}', encoding='utf-8')
        result = merge_supplemental_audio(self.root, {'voices': [{'path': 'new.wav'}], 'sfx': [], 'bgm': None})
        self.assertEqual(result['sfx'], original['sfx'])
        self.assertEqual(result['bgm'], original['bgm'])
        self.assertEqual(result['voices'][0]['path'], 'new.wav')
        self.assertTrue(result['sound_design']['needs_revalidation'])
        self.assertEqual(plan.read_text(), '{"decisions": {"sfx": "use"}}')

    def test_tags_do_not_become_caption_words(self):
        text = '[calm] Halo lo.'
        alignment = {'characters': list(text), 'character_start_times_seconds': [i / 10 for i in range(len(text))],
                     'character_end_times_seconds': [(i + 1) / 10 for i in range(len(text))]}
        words = words_from_alignment({'alignment': alignment})
        self.assertEqual([word['text'] for word in words], ['Halo', 'lo.'])
        self.assertEqual(words[0]['start'], .7)

    def test_invalid_normalized_alignment_uses_valid_raw_alignment(self):
        raw = {'characters': ['Halo', ' ', '[quiet]', 'lo.'],
               'character_start_times_seconds': [0, .4, .5, .8],
               'character_end_times_seconds': [.4, .5, .8, 1.2]}
        words = words_from_alignment({'normalized_alignment': {'characters': ['broken']}, 'alignment': raw})
        self.assertEqual([(w['text'], w['start'], w['end']) for w in words], [('Halo', 0, .4), ('lo.', .8, 1.2)])

    def test_invalid_native_timing_requires_same_audio_recovery(self):
        for start, end in [(-1, 1), (1, 0), (float('nan'), 1), (0, float('inf')), (True, 1), (0, 0)]:
            with self.subTest(start=start, end=end), self.assertRaisesRegex(ValueError, 'without resynthesis'):
                words_from_alignment({'alignment': {'characters': ['Halo'],
                    'character_start_times_seconds': [start], 'character_end_times_seconds': [end]}})

    @patch('narration.audio_duration', return_value=1.0)
    def test_caps_only_small_native_final_word_overshoot(self, probe):
        for starts, ends, valid in [
            ([0.1, 0.5, 0.6], [0.4, 0.5, 1.081], True),
            ([0.1, 0.5, 0.6], [0.4, 0.5, 1.101], False),
            ([0.1, 0.5, 1.01], [0.4, 0.5, 1.081], False),
            ([0.1, 0.5, 0.6], [1.01, 1.03, 1.081], False),
        ]:
            native = {'alignment': {'characters': ['Halo', ' ', 'lo.'],
                      'character_start_times_seconds': starts, 'character_end_times_seconds': ends}}
            with self.subTest(starts=starts, ends=ends):
                if valid:
                    words, _ = measured_words(native, self.root / 'take.mp3')
                    self.assertEqual(words[-1]['end'], 1.0)
                else:
                    with self.assertRaisesRegex(ValueError, 'exceed'):
                        measured_words(native, self.root / 'take.mp3')

    def test_project_rejects_other_models_before_synthesis(self):
        self.request['tts_model'] = 'eleven_multilingual_v2'
        with self.assertRaisesRegex(ValueError, 'eleven_v4'):
            generation_payload(self.request, self.root)

    def prepare_mcp_import(self):
        video = self.root / 'video'
        video.mkdir()
        (video / 'audio_request.json').write_text(json.dumps(self.request), encoding='utf-8')
        source = video / 'download.mp3'
        source.write_bytes(b'mcp-audio')
        receipt = {'request_sha256': fingerprint(generation_payload(self.request, self.root)),
                   'tool': 'creative_generate_speech', 'arguments': {'model_id': 'eleven_v4',
                   'voice_id': 'zephlyn-id', 'prompt': self.request['lines'][0]['text'], 'generations_count': 1},
                   'flow_id': 'flow-1', 'node_id': 'node-1', 'session_ids': ['session-1'],
                   'generation_id': 'take-1', 'audio_sha256': file_hash(source),
                   'response': {'media': [{'generation_id': 'take-1', 'kind': 'audio',
                                'model_id': 'eleven_v4', 'voice': {'voice_id': 'zephlyn-id'},
                                'url': 'https://example.invalid/temporary-signed-url'}]}}
        run = video / 'audio_mcp_run.json'
        run.write_text(json.dumps(receipt), encoding='utf-8')
        timings = video / 'timings.json'
        timings.write_text(json.dumps({'audio_sha256': file_hash(source), 'words': [
            {'text': 'Halo', 'start': .1, 'end': .5}, {'text': 'lo.', 'start': .6, 'end': .9}]}), encoding='utf-8')
        return video, source, run, timings, receipt

    @patch('narration.run_cli')
    def test_check_cache_miss_is_read_only(self, cli):
        video, *_ = self.prepare_mcp_import()
        result = synthesize(video, self.root, check=True)
        self.assertEqual(result['status'], 'awaiting_cli')
        self.assertFalse((video / '.media').exists())
        self.assertFalse((video / 'audio_meta.json').exists())
        cli.assert_not_called()

    @patch('narration.cli_launcher', return_value=['elevenlabs'])
    @patch('narration.run_cli')
    @patch('narration.shutil.which', return_value='ffprobe')
    @patch('narration.audio_duration', return_value=1.0)
    def test_cli_generation_records_provenance_and_reuses_cache(self, probe, which, cli, launcher):
        video, *_ = self.prepare_mcp_import()
        text = '[calm] Halo “lo”.\nBaris kedua & 100%.'
        self.request['lines'][0]['text'] = text
        self.request['seed'] = 42
        self.request['voice_settings'] = {'stability': .5}
        (video / 'audio_request.json').write_text(json.dumps(self.request), encoding='utf-8')
        audio = b'cli-audio'
        raw_alignment = {'characters': ['[calm]', ' ', 'Halo', ' ', '“lo”.', '\n', 'Baris', ' ', 'kedua', ' ', '&', ' ', '100%.'],
                         'character_start_times_seconds': [i * .05 for i in range(13)],
                         'character_end_times_seconds': [(i + 1) * .05 for i in range(13)]}
        cli.side_effect = ['elevenlabs 1.12.2\n', json.dumps({
            'audio_base64': base64.b64encode(audio).decode(), 'alignment': raw_alignment})]
        result = synthesize(video, self.root)
        self.assertEqual(result['status'], 'ready')
        self.assertEqual(result['words'], 6)
        self.assertEqual((video / result['path']).read_bytes(), audio)
        args = cli.call_args.args[1]
        self.assertEqual(args[:2], ['text-to-speech', 'convert_with_timestamps'])
        for expected in ('--voice-id=zephlyn-id', '--model-id=eleven_v4', '--language-code=id',
                         '--output-format=mp3_44100_128', f'--text={text}', '--seed=42',
                         '--voice-settings={"stability": 0.5}', '--no-retry', '--no-extract'):
            self.assertIn(expected, args)
        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertEqual(meta['tts_transport'], 'elevenlabs_cli')
        self.assertEqual(meta['cli']['version'], 'elevenlabs 1.12.2')
        self.assertTrue(synthesize(video, self.root)['cache_hit'])
        self.assertEqual(cli.call_count, 2)

    @patch('narration.cli_response')
    @patch('narration.shutil.which', return_value='ffprobe')
    @patch('narration.audio_duration', return_value=1.0)
    def test_cli_alignment_recovery_uses_same_take(self, probe, which, cli):
        video, _, _, timings, legacy = self.prepare_mcp_import()
        audio = b'cli-audio'
        cli.return_value = {'cli': {'version': 'elevenlabs 1.12.2'},
                            'request_sha256': legacy['request_sha256'],
                            'response': {'audio_base64': base64.b64encode(audio).decode()}}
        with self.assertRaisesRegex(ValueError, 'Saved CLI take'):
            synthesize(video, self.root)
        result = synthesize(video, self.root, check=True)
        self.assertEqual(result['status'], 'resume_cli')
        dest = video / result['path']
        self.assertEqual(dest.read_bytes(), audio)
        with self.assertRaisesRegex(ValueError, 'different audio'):
            synthesize(video, self.root, timings=timings)
        recovered = json.loads(timings.read_text(encoding='utf-8'))
        recovered['audio_sha256'] = file_hash(dest)
        timings.write_text(json.dumps(recovered), encoding='utf-8')
        self.assertEqual(synthesize(video, self.root, timings=timings)['status'], 'ready')
        self.assertFalse(dest.with_suffix('.cli-response.json').exists())
        cli.assert_called_once()

    def test_mcp_receipt_requires_explicit_single_take(self):
        video, source, run, timings, original = self.prepare_mcp_import()
        for count in (None, 0, 2, True, 1.0):
            receipt = copy.deepcopy(original)
            if count is None:
                receipt['arguments'].pop('generations_count')
            else:
                receipt['arguments']['generations_count'] = count
            run.write_text(json.dumps(receipt), encoding='utf-8')
            with self.subTest(count=count), self.assertRaisesRegex(ValueError, 'generations_count=1'):
                synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
            self.assertEqual(list((video / '.media/audio/voice').iterdir()), [])

    @patch('narration.audio_duration', return_value=1.0)
    def test_import_then_reuse_preserves_mix_and_stable_mcp_provenance(self, probe):
        video, source, run, timings, receipt = self.prepare_mcp_import()
        (video / 'audio_meta.json').write_text(json.dumps({'sfx': [{'id': 'click'}], 'bgm': None}), encoding='utf-8')
        result = synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
        self.assertEqual(result['status'], 'ready')
        self.assertEqual(result['words'], 2)
        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertEqual(meta['tts_transport'], 'elevenlabs_mcp')
        self.assertEqual(meta['mcp']['generation_id'], 'take-1')
        self.assertEqual(meta['sfx'], [{'id': 'click'}])
        cache_receipt = (video / result['path']).with_suffix('.request.json')
        self.assertNotIn('temporary-signed-url', cache_receipt.read_text(encoding='utf-8'))
        run.unlink()
        source.unlink()
        timings.unlink()
        reused = synthesize(video, self.root)
        self.assertTrue(reused['cache_hit'])
        self.assertEqual(reused['status'], 'ready')

    @patch('narration.audio_duration', return_value=1.0)
    def test_invalid_mcp_receipts_preserve_metadata_and_do_not_create_cache(self, probe):
        video, source, run, timings, original = self.prepare_mcp_import()
        meta = video / 'audio_meta.json'
        meta.write_text('{"voice_id": "historical"}', encoding='utf-8')
        for field, value in [('request_sha256', 'wrong'), ('audio_sha256', 'wrong'),
                             ('generation_id', 'missing'), ('flow_id', ''),
                             ('arguments', {'model_id': 'other'}),
                             ('response', {'media': [{'generation_id': 'take-1', 'kind': 'audio',
                                                     'voice': {'voice_id': 'wrong'}}]})]:
            receipt = copy.deepcopy(original)
            receipt[field] = value
            run.write_text(json.dumps(receipt), encoding='utf-8')
            with self.subTest(field=field), self.assertRaises(ValueError):
                synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
            self.assertEqual(meta.read_text(encoding='utf-8'), '{"voice_id": "historical"}')
            self.assertEqual(list((video / '.media/audio/voice').iterdir()), [])

    @patch('narration.audio_duration', return_value=.8)
    def test_import_rejects_timing_for_another_file_or_beyond_duration(self, probe):
        video, source, run, timings, receipt = self.prepare_mcp_import()
        with self.assertRaisesRegex(ValueError, 'exceed'):
            synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
        data = json.loads(timings.read_text(encoding='utf-8'))
        data['audio_sha256'] = 'another-file'
        timings.write_text(json.dumps(data), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'different audio'):
            synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
        self.assertEqual(list((video / '.media/audio/voice').iterdir()), [])

    def test_word_arrays_reject_invalid_timing_and_unspoken_tags(self):
        for word in [{'text': '[calm]', 'start': 0, 'end': .5},
                     {'text': 'Halo', 'start': -.1, 'end': .5},
                     {'text': 'Halo', 'start': 0, 'end': float('nan')},
                     {'text': 'Halo', 'start': True, 'end': 2}]:
            with self.subTest(word=word), self.assertRaises(ValueError):
                words_from_alignment({'words': [word]})

    def test_partial_import_and_corrupt_cache_do_not_advertise_generation(self):
        video, source, run, timings, receipt = self.prepare_mcp_import()
        with self.assertRaisesRegex(ValueError, 'requires'):
            synthesize(video, self.root, mcp_receipt=run)
        run.unlink()
        identity = receipt['request_sha256']
        dest = video / '.media/audio/voice' / f'narration-{identity[:20]}.mp3'
        dest.parent.mkdir(parents=True)
        dest.write_bytes(b'incomplete-but-preserved')
        with self.assertRaisesRegex(ValueError, 'Incomplete or corrupt'):
            synthesize(video, self.root, check=True)
        self.assertEqual(dest.read_bytes(), b'incomplete-but-preserved')

    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'Requires local FFmpeg tools')
    def test_real_mp3_import_probe_and_legacy_cache_reuse(self):
        video, source, run, timings, receipt = self.prepare_mcp_import()
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i',
                        'anullsrc=r=44100:cl=mono', '-t', '1', '-b:a', '128k', str(source)], check=True)
        receipt['audio_sha256'] = file_hash(source)
        run.write_text(json.dumps(receipt), encoding='utf-8')
        alignment = json.loads(timings.read_text(encoding='utf-8'))
        alignment['audio_sha256'] = file_hash(source)
        timings.write_text(json.dumps(alignment), encoding='utf-8')
        result = synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
        self.assertGreater(result['duration_s'], .9)
        self.assertEqual(result['status'], 'ready')
        dest = video / result['path']
        # Reconstruct the historical SDK receipt/alignment shape with the same identity.
        native = {'alignment': {'characters': ['Halo', ' ', 'lo.'],
                  'character_start_times_seconds': [.1, .5, .6],
                  'character_end_times_seconds': [.5, .6, .9]}}
        align_path = dest.with_suffix('.alignment.json')
        align_path.write_text(json.dumps(native), encoding='utf-8')
        legacy = {'request_sha256': receipt['request_sha256'], 'audio_sha256': file_hash(dest),
                  'alignment_sha256': file_hash(align_path)}
        dest.with_suffix('.request.json').write_text(json.dumps(legacy), encoding='utf-8')
        reused = synthesize(video, self.root)
        self.assertTrue(reused['cache_hit'])
        self.assertEqual(reused['words'], 2)

    @patch('narration.audio_duration', return_value=1.0)
    def test_rejects_failed_asr_verification_and_records_passing_provenance(self, probe):
        video, source, run, timings, _ = self.prepare_mcp_import()
        bad = json.loads(timings.read_text(encoding='utf-8'))
        bad['asr_verification'] = {'passed': False, 'similarity': 0.72, 'tags_spoken': [{'tag': '[calm]'}], 'number_mismatches': []}
        timings.write_text(json.dumps(bad), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'ASR script verification failed'):
            synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)

        good = json.loads(timings.read_text(encoding='utf-8'))
        good['alignment_method'] = 'ctc_wav2vec2_forced'
        good['align_model'] = 'indonesian-nlp/wav2vec2-large-xlsr-indonesian'
        good['asr_verification'] = {'passed': True, 'similarity': 0.99, 'tags_spoken': [], 'number_mismatches': []}
        timings.write_text(json.dumps(good), encoding='utf-8')
        res = synthesize(video, self.root, mcp_receipt=run, audio=source, timings=timings)
        self.assertEqual(res['status'], 'ready')
        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertEqual(meta['voices'][0]['alignment_method'], 'ctc_wav2vec2_forced')
        self.assertTrue(meta['voices'][0]['asr_verification']['passed'])

    @patch('narration.run_auto_alignment')
    @patch('narration.audio_duration', return_value=1.0)
    def test_mcp_import_supports_auto_align_without_manual_timings_file(self, probe, auto_align):
        video, source, run, _, _ = self.prepare_mcp_import()
        auto_align.return_value = {
            'audio_sha256': file_hash(source),
            'alignment_method': 'ctc_wav2vec2_forced',
            'asr_verification': {'passed': True, 'similarity': 1.0, 'tags_spoken': [], 'number_mismatches': []},
            'words': [{'text': 'Halo', 'start': 0.1, 'end': 0.45}, {'text': 'lo.', 'start': 0.5, 'end': 0.9}],
        }
        res = synthesize(video, self.root, mcp_receipt=run, audio=source, auto_align=True)
        self.assertEqual(res['status'], 'ready')
        self.assertEqual(res['words'], 2)
        auto_align.assert_called_once()

    def test_resolve_api_key_reads_project_env_and_ignores_placeholders_and_shell(self):
        with patch.dict(os.environ, {'ELEVENLABS_API_KEY': 'shell-secret'}):
            self.assertIsNone(resolve_api_key(self.root, provider='elevenlabs'))
            for raw in ('ELEVENLABS_API_KEY=\n', 'ELEVENLABS_API_KEY=your-elevenlabs-api-key\n'):
                (self.root / '.env').write_text(f'ELEVENLABS_VOICE_ID=zephlyn-id\n{raw}', encoding='utf-8')
                self.assertIsNone(resolve_api_key(self.root, provider='elevenlabs'))
            (self.root / '.env').write_text('ELEVENLABS_VOICE_ID=zephlyn-id\nELEVENLABS_API_KEY="sk-live-secret"\n',
                                            encoding='utf-8')
            self.assertEqual(resolve_api_key(self.root, provider='elevenlabs'), 'sk-live-secret')

    def test_check_api_key_verifies_without_leaking_secret(self):
        (self.root / '.env').write_text('ELEVENLABS_VOICE_ID=zephlyn-id\nELEVENLABS_API_KEY=sk-secret-value\n',
                                        encoding='utf-8')
        seen = {}

        class FakeResp:
            def __init__(self, body: bytes):
                self._body = body

            def read(self):
                return self._body

            def __enter__(self):
                return self

            def __exit__(self, *exc):
                return False

        def fake_open(req, timeout=15):
            seen['url'] = req.full_url
            seen['method'] = req.get_method()
            seen['key'] = req.get_header('Xi-api-key')
            return FakeResp(b'{"subscription": {"tier": "creator"}}')

        result = check_api_key(self.root, provider='elevenlabs', opener=fake_open)
        self.assertEqual(result, {'status': 'ok', 'transport': 'elevenlabs_api', 'tier': 'creator'})
        self.assertEqual(seen['url'], 'https://api.elevenlabs.io/v1/user')
        self.assertEqual(seen['method'], 'GET')
        self.assertEqual(seen['key'], 'sk-secret-value')

        def fake_401(req, timeout=15):
            raise urllib.error.HTTPError(req.full_url, 401, 'Unauthorized', {}, BytesIO(b'{"detail":"sk-secret-value"}'))

        with self.assertRaises(ValueError) as ctx:
            check_api_key(self.root, provider='elevenlabs', opener=fake_401)
        self.assertIn('HTTP 401', str(ctx.exception))
        self.assertNotIn('sk-secret-value', str(ctx.exception))

    def test_api_response_request_shape_and_error_handling(self):
        payload = generation_payload({**self.request, 'seed': 7, 'voice_settings': {'stability': 0.5}}, self.root)
        captured = {}

        class FakeResp:
            def __init__(self, body: bytes):
                self._body = body

            def read(self):
                return self._body

            def __enter__(self):
                return self

            def __exit__(self, *exc):
                return False

        def fake_open(req, timeout=180):
            captured['url'] = req.full_url
            captured['key'] = req.get_header('Xi-api-key')
            captured['body'] = json.loads(req.data.decode('utf-8'))
            return FakeResp(json.dumps({'audio_base64': base64.b64encode(b'mp3').decode()}).encode('utf-8'))

        saved = api_response(payload, 'sk-top-secret', opener=fake_open)
        self.assertEqual(
            captured['url'],
            'https://api.elevenlabs.io/v1/text-to-speech/zephlyn-id/with-timestamps?output_format=mp3_44100_128',
        )
        self.assertEqual(captured['key'], 'sk-top-secret')
        self.assertEqual(captured['body'], {
            'text': '[calm] Halo lo.',
            'model_id': 'eleven_v4',
            'language_code': 'id',
            'voice_settings': {'stability': 0.5},
            'seed': 7,
        })
        self.assertEqual(saved['request_sha256'], fingerprint(payload))
        self.assertNotIn('sk-top-secret', json.dumps(saved))

    @patch('narration.cli_response')
    @patch('narration.api_response')
    @patch('narration.shutil.which', return_value='ffprobe')
    @patch('narration.audio_duration', return_value=1.0)
    def test_api_key_has_priority_over_cli_and_reuses_cache(self, probe, which, api_mock, cli_mock):
        (self.root / '.env').write_text('ELEVENLABS_VOICE_ID=zephlyn-id\nELEVENLABS_API_KEY=sk-valid-key\n',
                                        encoding='utf-8')
        video, *_ = self.prepare_mcp_import()
        self.assertEqual(synthesize(video, self.root, check=True)['status'], 'awaiting_api')
        self.assertEqual(synthesize(video, self.root, check=True, transport='cli')['status'], 'awaiting_cli')

        audio = b'api-audio'
        raw_alignment = {'characters': ['[calm]', ' ', 'Halo', ' ', 'lo.'],
                         'character_start_times_seconds': [0.0, 0.1, 0.2, 0.5, 0.6],
                         'character_end_times_seconds': [0.1, 0.2, 0.5, 0.6, 0.9]}
        identity = fingerprint(generation_payload(self.request, self.root))
        api_mock.return_value = {
            'api': {'endpoint': '/v1/text-to-speech/{voice_id}/with-timestamps'},
            'request_sha256': identity,
            'response': {'audio_base64': base64.b64encode(audio).decode(), 'alignment': raw_alignment},
        }
        result = synthesize(video, self.root)
        self.assertEqual(result['status'], 'ready')
        self.assertEqual(result['words'], 2)
        self.assertEqual((video / result['path']).read_bytes(), audio)
        api_mock.assert_called_once()
        cli_mock.assert_not_called()

        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertEqual(meta['tts_transport'], 'elevenlabs_api')
        self.assertEqual(meta['api']['endpoint'], '/v1/text-to-speech/{voice_id}/with-timestamps')
        self.assertNotIn('sk-valid-key', (video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertTrue(synthesize(video, self.root)['cache_hit'])
        api_mock.assert_called_once()

    @patch('narration.api_response')
    @patch('narration.shutil.which', return_value='ffprobe')
    @patch('narration.audio_duration', return_value=1.0)
    def test_api_alignment_recovery_uses_same_take(self, probe, which, api_mock):
        (self.root / '.env').write_text('ELEVENLABS_VOICE_ID=zephlyn-id\nELEVENLABS_API_KEY=sk-valid-key\n',
                                        encoding='utf-8')
        video, _, _, timings, legacy = self.prepare_mcp_import()
        audio = b'api-audio-no-timing'
        api_mock.return_value = {
            'api': {'endpoint': '/v1/text-to-speech/{voice_id}/with-timestamps'},
            'request_sha256': legacy['request_sha256'],
            'response': {'audio_base64': base64.b64encode(audio).decode()},
        }
        with self.assertRaisesRegex(ValueError, 'Saved API take'):
            synthesize(video, self.root)
        check_res = synthesize(video, self.root, check=True)
        self.assertEqual(check_res['status'], 'resume_api')
        dest = video / check_res['path']
        self.assertEqual(dest.read_bytes(), audio)
        recovered = json.loads(timings.read_text(encoding='utf-8'))
        recovered['audio_sha256'] = file_hash(dest)
        timings.write_text(json.dumps(recovered), encoding='utf-8')
        self.assertEqual(synthesize(video, self.root, timings=timings)['status'], 'ready')
        self.assertFalse(dest.with_suffix('.api-response.json').exists())
        api_mock.assert_called_once()

    def _make_mp3_bytes(self, duration_s: float = 1.0, freq: int = 440) -> bytes:
        tmp = self.root / f'tone_{freq}_{duration_s}.mp3'
        subprocess.run(
            ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i',
             f'sine=frequency={freq}:sample_rate=44100:duration={duration_s}',
             '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '128k', str(tmp)],
            check=True,
        )
        return tmp.read_bytes()

    def test_chaptered_payload_validation_and_fingerprint(self):
        base = {
            'provider': 'elevenlabs',
            'voice': 'zephlyn-id',
            'tts_model': 'eleven_v4',
            'lang': 'en',
            'voice_resolution': {'source': 'project_env'},
            'chapter_pause_s': 1.6,
            'chapters': [
                {'id': 'ch01', 'text': '[calm] Act one.'},
                {'id': 'ch02', 'text': '[serious] Act two.'},
            ],
        }
        master, entries = chapter_generation_payloads(base, self.root)
        self.assertEqual(master['mode'], 'chapters')
        self.assertEqual(master['chapter_pause_s'], 1.6)
        self.assertEqual([cid for cid, _, _ in entries], ['ch01', 'ch02'])
        ch1_hash = fingerprint(entries[0][1])

        # Mutating ch02 changes master hash while keeping ch01 hash identical for cache reuse.
        edited = copy.deepcopy(base)
        edited['chapters'][1]['text'] = '[serious] Act two revised.'
        master2, entries2 = chapter_generation_payloads(edited, self.root)
        self.assertNotEqual(fingerprint(master), fingerprint(master2))
        self.assertEqual(fingerprint(entries2[0][1]), ch1_hash)
        self.assertNotEqual(fingerprint(entries2[1][1]), fingerprint(entries[1][1]))

        # Changing pause changes master hash without invalidating chapter takes.
        paused = {**base, 'chapter_pause_s': 0.8}
        master3, entries3 = chapter_generation_payloads(paused, self.root)
        self.assertNotEqual(fingerprint(master), fingerprint(master3))
        self.assertEqual(fingerprint(entries3[0][1]), ch1_hash)

        # Reject invalid shapes.
        for bad, pattern in [
            ({**base, 'lines': [{'id': 'narration', 'text': 'both'}]}, 'not both'),
            ({**base, 'chapters': []}, 'nonempty list'),
            ({**base, 'chapters': [{'id': 'ch01', 'text': 'a'}, {'id': 'ch01', 'text': 'b'}]}, 'Duplicate chapter'),
            ({**base, 'chapters': [{'id': '../escape', 'text': 'a'}]}, 'Invalid chapter id'),
            ({**base, 'chapters': [{'id': 'ch01', 'text': '   '}]}, 'nonempty spoken text'),
            ({**base, 'chapter_pause_s': -0.5}, 'between 0 and'),
            ({**base, 'chapter_pause_s': True}, 'finite number'),
            ({**base, 'chapters': [{'id': 'ch01', 'text': 'a', 'pause_after_s': 15}]}, 'between 0 and'),
        ]:
            with self.subTest(pattern=pattern), self.assertRaisesRegex(ValueError, pattern):
                generation_payload(bad, self.root)

    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'Requires local FFmpeg tools')
    @patch('narration.api_response')
    def test_elevenlabs_chapter_synthesis_stitching_and_partial_cache_reuse(self, api_mock):
        (self.root / '.env').write_text(
            f'ELEVENLABS_VOICE_ID=zephlyn-id\nELEVENLABS_API_KEY=sk-valid-key\nTURSO_DATABASE_URL={self.db_url}\n',
            encoding='utf-8',
        )
        video = self.root / 'video'
        video.mkdir()
        req = {
            'provider': 'elevenlabs',
            'voice': 'zephlyn-id',
            'tts_model': 'eleven_v4',
            'lang': 'en',
            'voice_resolution': {'source': 'project_env'},
            'chapter_pause_s': 1.0,
            'chapters': [
                {'id': 'ch01', 'text': '[calm] Act one.'},
                {'id': 'ch02', 'text': '[serious] Act two.'},
            ],
        }
        (video / 'audio_request.json').write_text(json.dumps(req), encoding='utf-8')

        check_before = synthesize(video, self.root, check=True)
        self.assertEqual(check_before['status'], 'awaiting_api')
        self.assertEqual([c['status'] for c in check_before['chapters']], ['awaiting_api', 'awaiting_api'])
        self.assertFalse((video / '.media').exists())

        mp3_a = self._make_mp3_bytes(1.0, freq=440)
        mp3_b = self._make_mp3_bytes(1.0, freq=660)

        def fake_api(payload, api_key):
            txt = payload['text']
            if 'one.' in txt:
                raw_align = {
                    'characters': ['[calm]', ' ', 'Act', ' ', 'one.'],
                    'character_start_times_seconds': [0.0, 0.05, 0.10, 0.45, 0.50],
                    'character_end_times_seconds': [0.05, 0.10, 0.45, 0.50, 0.90],
                }
                audio_bytes = mp3_a
            else:
                word2 = 'revised.' if 'revised.' in txt else 'two.'
                raw_align = {
                    'characters': ['[serious]', ' ', 'Act', ' ', word2],
                    'character_start_times_seconds': [0.0, 0.05, 0.10, 0.45, 0.50],
                    'character_end_times_seconds': [0.05, 0.10, 0.45, 0.50, 0.90],
                }
                audio_bytes = mp3_b
            return {
                'api': {'endpoint': '/v1/text-to-speech/{voice_id}/with-timestamps'},
                'request_sha256': fingerprint(payload),
                'response': {'audio_base64': base64.b64encode(audio_bytes).decode(), 'alignment': raw_align},
            }

        api_mock.side_effect = fake_api

        res = synthesize(video, self.root)
        self.assertEqual(res['status'], 'ready')
        self.assertEqual(res['mode'], 'chapters')
        self.assertEqual(res['chapters'], 2)
        self.assertEqual(res['words'], 4)
        self.assertAlmostEqual(res['duration_s'], 3.0, delta=0.15)
        self.assertEqual(api_mock.call_count, 2)

        meta = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        voice_entry = meta['voices'][0]
        self.assertEqual([w['text'] for w in voice_entry['words']], ['Act', 'one.', 'Act', 'two.'])
        self.assertEqual([w['id'] for w in voice_entry['words']], ['w0000', 'w0001', 'w0002', 'w0003'])
        self.assertEqual(len(voice_entry['chapters']), 2)
        self.assertAlmostEqual(voice_entry['chapters'][1]['start_s'], 2.0, delta=0.1)
        self.assertGreater(voice_entry['words'][2]['start'], 1.9)

        # Full cache hit performs zero TTS calls.
        reused = synthesize(video, self.root)
        self.assertTrue(reused['cache_hit'])
        self.assertEqual(api_mock.call_count, 2)

        # Editing only ch02 reuses ch01 from cache and calls TTS only once.
        req['chapters'][1]['text'] = '[serious] Act revised.'
        (video / 'audio_request.json').write_text(json.dumps(req), encoding='utf-8')
        check_partial = synthesize(video, self.root, check=True)
        self.assertEqual([c['status'] for c in check_partial['chapters']], ['cached', 'awaiting_api'])
        updated = synthesize(video, self.root)
        self.assertEqual(updated['status'], 'ready')
        self.assertEqual(api_mock.call_count, 3)
        meta2 = json.loads((video / 'audio_meta.json').read_text(encoding='utf-8'))
        self.assertEqual([w['text'] for w in meta2['voices'][0]['words']], ['Act', 'one.', 'Act', 'revised.'])

        # Zero pause between chapters still produces strictly monotonic word timings.
        req['chapter_pause_s'] = 0.0
        (video / 'audio_request.json').write_text(json.dumps(req), encoding='utf-8')
        self.assertEqual(synthesize(video, self.root, check=True)['status'], 'ready_to_stitch')
        zero_pause = synthesize(video, self.root)
        self.assertEqual(zero_pause['status'], 'ready')
        self.assertEqual(api_mock.call_count, 3)  # stitched purely from cached chapters
        self.assertAlmostEqual(zero_pause['duration_s'], 2.0, delta=0.15)
        align_saved = json.loads((video / zero_pause['path']).with_suffix('.alignment.json').read_text(encoding='utf-8'))
        self.assertEqual(len(words_from_alignment(align_saved)), 4)


if __name__ == '__main__':
    unittest.main()
