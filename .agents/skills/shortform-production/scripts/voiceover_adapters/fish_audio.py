"""Fish Audio voiceover provider adapter (REST API /v1/tts)."""
from __future__ import annotations

import base64
import json
from pathlib import Path
import urllib.error
import urllib.request

from .base import USER_AGENT, VoiceoverAdapter, atomic_write, fingerprint

FISH_AUDIO_API_BASE = 'https://api.fish.audio'
FISH_AUDIO_API_KEY_PLACEHOLDERS = frozenset({'', 'your-fish-audio-api-key', 'your-fish-api-key'})
FISH_AUDIO_VOICE_ID_PLACEHOLDERS = frozenset({'', 'your-fish-audio-voice-id', 'your-fish-voice-id'})
FISH_AUDIO_MODELS = ('s3-pro-free', 's3-pro', 'drama-3', 's2.1-pro', 's2-pro')
FISH_AUDIO_LATENCIES = ('normal', 'balanced', 'low')
FISH_AUDIO_VOICE_SETTING_KEYS = frozenset({
    'temperature',
    'top_p',
    'prosody',
    'chunk_length',
    'min_chunk_length',
    'repetition_penalty',
    'condition_on_previous_chunks',
    'max_new_tokens',
    'early_stop_threshold',
})


class FishAudioAdapter(VoiceoverAdapter):
    name = 'fish_audio'
    default_model = 's3-pro-free'
    supported_models = FISH_AUDIO_MODELS
    api_key_env_keys = ('FISH_AUDIO_API_KEY', 'FISH_API_KEY')
    voice_id_env_keys = ('FISH_AUDIO_VOICE_ID', 'FISH_VOICE_ID')
    api_key_placeholders = FISH_AUDIO_API_KEY_PLACEHOLDERS
    voice_id_placeholders = FISH_AUDIO_VOICE_ID_PLACEHOLDERS
    supports_native_alignment = False
    supported_transports = ('auto', 'api')
    supports_mcp_import = False

    def valid_transports(self) -> tuple[str, ...]:
        return ('fish_audio_api',)

    def check_api_key(self, env: dict[str, str], *, timeout: int = 15, opener=None) -> dict:
        api_key = self.resolve_api_key(env)
        if not api_key:
            raise ValueError('Set FISH_AUDIO_API_KEY in the project root .env')
        req = urllib.request.Request(
            f'{FISH_AUDIO_API_BASE}/wallet/self/api-credit',
            headers={
                'Authorization': f'Bearer {api_key}',
                'Accept': 'application/json',
                'User-Agent': USER_AGENT,
            },
            method='GET',
        )
        open_fn = opener or urllib.request.urlopen
        try:
            with open_fn(req, timeout=timeout) as resp:
                raw = resp.read().decode('utf-8', errors='replace')
        except urllib.error.HTTPError as exc:
            if exc.code in (401, 403):
                raise ValueError(
                    f'Fish Audio API key check failed (HTTP {exc.code}). Check FISH_AUDIO_API_KEY in .env.'
                ) from None
            raise ValueError(f'Fish Audio API key check failed (HTTP {exc.code})') from None
        except urllib.error.URLError:
            raise ValueError('Fish Audio API key check failed (network error)') from None
        try:
            data = json.loads(raw) if raw.strip() else {}
        except json.JSONDecodeError:
            data = {}
        return {
            'status': 'ok',
            'provider': self.name,
            'transport': 'fish_audio_api',
            'balance_status': data.get('balance_status') if isinstance(data, dict) else None,
            'credit': data.get('credit') if isinstance(data, dict) else None,
        }

    def build_payload(self, request: dict, voice: str) -> dict:
        model_id = request.get('tts_model')
        if not isinstance(model_id, str) or model_id not in self.supported_models:
            allowed = ', '.join(self.supported_models)
            raise ValueError(f'Fish Audio requires tts_model to be one of: {allowed} (recommended: {self.default_model})')
        lines = request.get('lines', [])
        if len(lines) != 1 or lines[0].get('id') != 'narration' or not lines[0].get('text', '').strip():
            raise ValueError('Use one nonempty full-script line with id=narration')
        if request.get('speed', 1) != 1:
            raise ValueError('Keep narration at native speed')
        latency = request.get('latency', 'normal')
        if latency not in FISH_AUDIO_LATENCIES:
            raise ValueError(f'Fish Audio latency must be one of: {", ".join(FISH_AUDIO_LATENCIES)}')
        if model_id == 's3-pro-free' and latency == 'low':
            raise ValueError('Fish Audio s3-pro-free does not support latency="low"')
        normalize = request.get('normalize', True)
        if not isinstance(normalize, bool):
            raise ValueError('Fish Audio normalize must be a boolean')
        payload: dict[str, object] = {
            'provider': self.name,
            'voice_id': voice,
            'model_id': model_id,
            'text': lines[0]['text'],
            'language_code': request.get('lang', 'id'),
            'output_format': 'mp3_44100_128',
            'latency': latency,
            'normalize': normalize,
        }
        if 'voice_settings' in request:
            settings = request['voice_settings']
            if not isinstance(settings, dict):
                raise ValueError('Fish Audio voice_settings must be an object')
            unknown = set(settings) - FISH_AUDIO_VOICE_SETTING_KEYS
            if unknown:
                raise ValueError(f'Unsupported Fish Audio voice_settings keys: {", ".join(sorted(unknown))}')
            prosody = settings.get('prosody')
            if isinstance(prosody, dict) and prosody.get('speed', 1) != 1:
                raise ValueError('Keep narration at native speed')
            payload['voice_settings'] = settings
        return payload

    def api_response(self, payload: dict, api_key: str, *, timeout: int = 180, opener=None) -> dict:
        body: dict[str, object] = {
            'text': payload['text'],
            'reference_id': payload['voice_id'],
            'format': 'mp3',
            'sample_rate': 44100,
            'mp3_bitrate': 128,
            'latency': payload.get('latency', 'normal'),
            'normalize': payload.get('normalize', True),
        }
        if payload.get('language_code') is not None:
            body['language'] = payload['language_code']
        voice_settings = payload.get('voice_settings')
        if isinstance(voice_settings, dict):
            for key, value in voice_settings.items():
                body[key] = value
        req = urllib.request.Request(
            f'{FISH_AUDIO_API_BASE}/v1/tts',
            data=json.dumps(body, ensure_ascii=False).encode('utf-8'),
            headers={
                'Authorization': f'Bearer {api_key}',
                'Content-Type': 'application/json',
                'Accept': 'audio/mpeg',
                'model': str(payload['model_id']),
                'User-Agent': USER_AGENT,
            },
            method='POST',
        )
        open_fn = opener or urllib.request.urlopen
        try:
            with open_fn(req, timeout=timeout) as resp:
                raw_audio = resp.read()
        except urllib.error.HTTPError as exc:
            if exc.code in (401, 403):
                raise ValueError(
                    f'Fish Audio API authentication or access failed (HTTP {exc.code}). '
                    'Check FISH_AUDIO_API_KEY in .env and voice access.'
                ) from None
            if exc.code == 402:
                raise ValueError('Fish Audio API credit insufficient (HTTP 402). Check wallet balance.') from None
            if exc.code == 422:
                raise ValueError('Fish Audio API request validation failed (HTTP 422)') from None
            raise ValueError(f'Fish Audio API text-to-speech failed (HTTP {exc.code})') from None
        except urllib.error.URLError:
            raise ValueError('Fish Audio API text-to-speech failed (network error)') from None
        if not raw_audio:
            raise ValueError('Fish Audio API returned empty audio')
        return {
            'api': {'endpoint': '/v1/tts', 'model': payload['model_id']},
            'response': {
                'audio_base64': base64.b64encode(raw_audio).decode('ascii'),
                'format': 'mp3',
            },
            'request_sha256': fingerprint(payload),
        }

    def pending_paths(self, dest: Path) -> dict[str, Path]:
        return {
            'fish_audio_api': dest.with_suffix('.api-response.json'),
        }

    def check_status(self, dest: Path, env: dict[str, str], *, transport: str = 'auto') -> str:
        self.validate_transport(transport)
        pending = self.pending_paths(dest)
        if pending['fish_audio_api'].is_file():
            return 'resume_api'
        return 'awaiting_api'

    def recover_saved_take(
        self,
        pending: Path,
        dest: Path,
        identity: str,
        timings: Path | None,
        timings_loader,
        *,
        transport: str,
    ) -> tuple[dict, dict]:
        saved = json.loads(pending.read_text(encoding='utf-8'))
        if saved.get('request_sha256') != identity:
            raise ValueError(f'Saved API response belongs to a different request: {pending}')
        response = saved['response']
        try:
            audio = base64.b64decode(response['audio_base64'], validate=True)
        except (TypeError, KeyError, ValueError):
            raise ValueError(f'Fish Audio API response contains no usable audio: {pending}') from None
        if not audio:
            raise ValueError(f'Fish Audio API response contains empty audio: {pending}')
        if dest.is_file():
            if dest.read_bytes() != audio:
                raise ValueError(f'Pending API response does not match existing audio: {dest}')
        else:
            atomic_write(dest, audio)
        result = timings_loader(timings, dest) if timings else {}
        return result, {'transport': 'fish_audio_api', 'api': saved['api']}
