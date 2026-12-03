"""ElevenLabs voiceover provider adapter (API key -> CLI -> MCP)."""
from __future__ import annotations

import base64
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import urllib.error
import urllib.parse
import urllib.request

from .base import USER_AGENT, VoiceoverAdapter, atomic_write, file_hash, fingerprint

ELEVENLABS_API_BASE = 'https://api.elevenlabs.io'
ELEVENLABS_API_KEY_PLACEHOLDERS = frozenset({'', 'your-elevenlabs-api-key'})
ELEVENLABS_VOICE_ID_PLACEHOLDERS = frozenset({'', 'your-elevenlabs-voice-id'})


def mcp_arguments(payload: dict) -> dict:
    """Only advertise fields supported by the connected creative speech tool."""
    if any(key in payload for key in ('voice_settings', 'seed')):
        raise ValueError(
            'creative_generate_speech does not expose voice_settings or seed; resolve these settings before generation'
        )
    return {
        'model_id': payload['model_id'],
        'voice_id': payload['voice_id'],
        'prompt': payload['text'],
        'generations_count': 1,
    }


def validate_mcp_receipt(receipt: dict, payload: dict, identity: str, source: Path) -> dict:
    if receipt.get('request_sha256') != identity or receipt.get('tool') != 'creative_generate_speech':
        raise ValueError('MCP receipt does not match this narration request')
    expected = mcp_arguments(payload)
    args = receipt.get('arguments', {})
    if type(args.get('generations_count')) is not int or args['generations_count'] != 1:
        raise ValueError('MCP speech requires explicit generations_count=1 for a single take')
    if any(args.get(key) != value for key, value in expected.items()):
        raise ValueError('MCP speech arguments differ from the prepared request')
    if set(args) - (set(expected) | {'flow_id'}):
        raise ValueError('Unsupported MCP speech arguments in receipt')
    if receipt.get('audio_sha256') != file_hash(source):
        raise ValueError('Downloaded audio does not match the MCP receipt hash')
    if not all(receipt.get(key) for key in ('flow_id', 'node_id', 'session_ids', 'generation_id')):
        raise ValueError('MCP receipt requires flow, node, sessions, and selected generation IDs')
    if args.get('flow_id') not in (None, receipt['flow_id']):
        raise ValueError('MCP speech arguments belong to a different flow')
    response = receipt.get('response', {})
    if response.get('flow_id') not in (None, receipt['flow_id']):
        raise ValueError('MCP response belongs to a different flow')
    selected = [
        item for item in response.get('media', [])
        if item.get('generation_id') == receipt['generation_id'] and item.get('kind') == 'audio'
    ]
    if len(selected) != 1:
        raise ValueError('Selected generation is not a finished audio result in the MCP response')
    media = selected[0]
    if (
        media.get('model_id') not in (None, payload['model_id'])
        or media.get('prompt') not in (None, payload['text'])
        or media.get('voice', {}).get('voice_id') not in (None, payload['voice_id'])
    ):
        raise ValueError('Selected MCP audio has a different model, text, or voice')
    # Persist stable provenance, not short-lived signed media URLs.
    return {key: receipt[key] for key in ('tool', 'arguments', 'flow_id', 'node_id', 'session_ids', 'generation_id')}


def cli_launcher() -> list[str]:
    executable = shutil.which('elevenlabs.exe' if os.name == 'nt' else 'elevenlabs')
    if executable:
        return [executable]
    if os.name == 'nt':
        shim = shutil.which('elevenlabs.cmd')
        if shim:
            folder = Path(shim).parent
            node = folder / 'node.exe'
            node = str(node) if node.is_file() else shutil.which('node.exe')
            entry = folder / 'node_modules/@elevenlabs/cli/bin/cli.js'
            # Use the npm entry point directly so cmd.exe never parses narration text.
            if node and entry.is_file():
                return [node, str(entry)]
    raise ValueError('ElevenLabs CLI not found on PATH. Install @elevenlabs/cli and run elevenlabs auth status.')


def run_cli(launcher: list[str], args: list[str], root: Path) -> str:
    proc = subprocess.run([*launcher, *args], cwd=root, capture_output=True, encoding='utf-8', errors='replace')
    if proc.returncode:
        # CLI diagnostics can contain request details. Only expose numeric error codes.
        code = re.search(r'"code"\s*:\s*(\d{3})|\bHTTP[/\s]+(\d{3})\b', proc.stderr)
        if code and (code[1] or code[2]) in ('401', '403'):
            raise ValueError(
                f'ElevenLabs CLI authentication or access failed (HTTP {code[1] or code[2]}). '
                'Check elevenlabs auth status and voice access.'
            )
        status = f'HTTP {code[1] or code[2]}' if code else f'exit {proc.returncode}'
        raise ValueError(f'ElevenLabs CLI {args[0]} failed ({status})')
    return proc.stdout


def cli_response(payload: dict, root: Path, *, launcher_fn=cli_launcher, runner_fn=run_cli) -> dict:
    launcher = launcher_fn()
    version = runner_fn(launcher, ['--version'], root).strip()
    command = 'text-to-speech convert_with_timestamps'
    args = [
        *command.split(),
        f"--voice-id={payload['voice_id']}",
        f"--model-id={payload['model_id']}",
        f"--output-format={payload['output_format']}",
        f"--text={payload['text']}",
        '--no-retry',
        '--no-extract',
        '--format',
        'raw',
    ]
    if payload['language_code'] is not None:
        args.append(f"--language-code={payload['language_code']}")
    for key in ('voice_settings', 'seed'):
        if key in payload:
            args.append(f"--{key.replace('_', '-')}={json.dumps(payload[key])}")
    try:
        response = json.loads(runner_fn(launcher, args, root))
    except json.JSONDecodeError:
        raise ValueError('ElevenLabs CLI returned invalid speech JSON') from None
    return {
        'cli': {'version': version, 'command': command},
        'response': response,
        'request_sha256': fingerprint(payload),
    }


class ElevenLabsAdapter(VoiceoverAdapter):
    name = 'elevenlabs'
    default_model = 'eleven_v4'
    supported_models = ('eleven_v4',)
    api_key_env_keys = ('ELEVENLABS_API_KEY',)
    voice_id_env_keys = ('ELEVENLABS_VOICE_ID',)
    api_key_placeholders = ELEVENLABS_API_KEY_PLACEHOLDERS
    voice_id_placeholders = ELEVENLABS_VOICE_ID_PLACEHOLDERS
    supports_native_alignment = True
    supported_transports = ('auto', 'api', 'cli')
    supports_mcp_import = True

    def valid_transports(self) -> tuple[str, ...]:
        return ('elevenlabs_api', 'elevenlabs_cli', 'elevenlabs_mcp')

    def check_api_key(self, env: dict[str, str], *, timeout: int = 15, opener=None) -> dict:
        api_key = self.resolve_api_key(env)
        if not api_key:
            raise ValueError('Set ELEVENLABS_API_KEY in the project root .env')
        req = urllib.request.Request(
            f'{ELEVENLABS_API_BASE}/v1/user',
            headers={'xi-api-key': api_key, 'Accept': 'application/json', 'User-Agent': USER_AGENT},
            method='GET',
        )
        open_fn = opener or urllib.request.urlopen
        try:
            with open_fn(req, timeout=timeout) as resp:
                raw = resp.read().decode('utf-8', errors='replace')
        except urllib.error.HTTPError as exc:
            if exc.code in (401, 403):
                raise ValueError(
                    f'ElevenLabs API key check failed (HTTP {exc.code}). Check ELEVENLABS_API_KEY in .env.'
                ) from None
            raise ValueError(f'ElevenLabs API key check failed (HTTP {exc.code})') from None
        except urllib.error.URLError:
            raise ValueError('ElevenLabs API key check failed (network error)') from None
        try:
            data = json.loads(raw) if raw.strip() else {}
        except json.JSONDecodeError:
            data = {}
        tier = (
            data.get('subscription', {}).get('tier')
            if isinstance(data, dict) and isinstance(data.get('subscription'), dict)
            else None
        )
        return {'status': 'ok', 'transport': 'elevenlabs_api', 'tier': tier}

    def build_payload(self, request: dict, voice: str) -> dict:
        if request.get('tts_model') != 'eleven_v4':
            raise ValueError('This project requires explicit provider=elevenlabs and tts_model=eleven_v4')
        lines = request.get('lines', [])
        if len(lines) != 1 or lines[0].get('id') != 'narration' or not lines[0].get('text', '').strip():
            raise ValueError('Use one nonempty full-script line with id=narration')
        if request.get('speed', 1) != 1:
            raise ValueError('Keep narration at native speed')
        return {
            'provider': self.name,
            'voice_id': voice,
            'model_id': request['tts_model'],
            'text': lines[0]['text'],
            'language_code': request.get('lang', 'id'),
            'output_format': 'mp3_44100_128',
            **({'voice_settings': request['voice_settings']} if 'voice_settings' in request else {}),
            **({'seed': request['seed']} if 'seed' in request else {}),
        }

    def api_response(self, payload: dict, api_key: str, *, timeout: int = 180, opener=None) -> dict:
        voice_id = urllib.parse.quote(payload['voice_id'], safe='')
        query = urllib.parse.urlencode({'output_format': payload['output_format']})
        url = f'{ELEVENLABS_API_BASE}/v1/text-to-speech/{voice_id}/with-timestamps?{query}'
        body: dict[str, object] = {'text': payload['text'], 'model_id': payload['model_id']}
        if payload.get('language_code') is not None:
            body['language_code'] = payload['language_code']
        for key in ('voice_settings', 'seed'):
            if key in payload:
                body[key] = payload[key]
        req = urllib.request.Request(
            url,
            data=json.dumps(body, ensure_ascii=False).encode('utf-8'),
            headers={
                'xi-api-key': api_key,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': USER_AGENT,
            },
            method='POST',
        )
        open_fn = opener or urllib.request.urlopen
        try:
            with open_fn(req, timeout=timeout) as resp:
                raw = resp.read().decode('utf-8', errors='replace')
        except urllib.error.HTTPError as exc:
            if exc.code in (401, 403):
                raise ValueError(
                    f'ElevenLabs API authentication or access failed (HTTP {exc.code}). '
                    'Check ELEVENLABS_API_KEY in .env and voice access.'
                ) from None
            raise ValueError(f'ElevenLabs API text-to-speech failed (HTTP {exc.code})') from None
        except urllib.error.URLError:
            raise ValueError('ElevenLabs API text-to-speech failed (network error)') from None
        try:
            response = json.loads(raw)
        except json.JSONDecodeError:
            raise ValueError('ElevenLabs API returned invalid speech JSON') from None
        return {
            'api': {'endpoint': '/v1/text-to-speech/{voice_id}/with-timestamps'},
            'response': response,
            'request_sha256': fingerprint(payload),
        }

    def pending_paths(self, dest: Path) -> dict[str, Path]:
        return {
            'elevenlabs_api': dest.with_suffix('.api-response.json'),
            'elevenlabs_cli': dest.with_suffix('.cli-response.json'),
        }

    def check_status(self, dest: Path, env: dict[str, str], *, transport: str = 'auto') -> str:
        self.validate_transport(transport)
        pending = self.pending_paths(dest)
        if pending['elevenlabs_api'].is_file():
            return 'resume_api'
        if pending['elevenlabs_cli'].is_file():
            return 'resume_cli'
        if transport == 'api' or (transport == 'auto' and self.resolve_api_key(env) is not None):
            return 'awaiting_api'
        return 'awaiting_cli'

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
        label = 'API' if transport == 'elevenlabs_api' else 'CLI'
        saved = json.loads(pending.read_text(encoding='utf-8'))
        if saved.get('request_sha256') != identity:
            raise ValueError(f'Saved {label} response belongs to a different request: {pending}')
        response = saved['response']
        try:
            audio = base64.b64decode(response['audio_base64'], validate=True)
        except (TypeError, KeyError, ValueError):
            raise ValueError(f'ElevenLabs {label} response contains no usable audio: {pending}') from None
        if not audio:
            raise ValueError(f'ElevenLabs {label} response contains empty audio: {pending}')
        if dest.is_file():
            if dest.read_bytes() != audio:
                raise ValueError(f'Pending {label} response does not match existing audio: {dest}')
        else:
            atomic_write(dest, audio)
        if timings:
            result = timings_loader(timings, dest)
        else:
            result = {key: response.get(key) for key in ('alignment', 'normalized_alignment')}
        if transport == 'elevenlabs_api':
            return result, {'transport': 'elevenlabs_api', 'api': saved['api']}
        return result, {'transport': 'elevenlabs_cli', 'cli': saved['cli']}
