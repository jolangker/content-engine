"""Generate timed narration via voiceover provider adapters (ElevenLabs, Fish Audio) and reuse verified recordings."""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
import shutil
import subprocess
import sys

_SCRIPTS_DIR = str(Path(__file__).resolve().parent)
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)
import env_loader
from voiceover_adapters import (
    DEFAULT_PROVIDER,
    atomic_write,
    file_hash,
    fingerprint,
    get_adapter,
    list_adapters,
    registered_providers,
)
from voiceover_adapters.elevenlabs import (
    ELEVENLABS_API_BASE,
    ELEVENLABS_API_KEY_PLACEHOLDERS,
    cli_launcher,
    cli_response as _elevenlabs_cli_response,
    mcp_arguments,
    run_cli,
    validate_mcp_receipt,
)


NATIVE_TAIL_TOLERANCE_S = 0.1
USER_AGENT = 'content-engine/1.0'


def read_env(root: Path) -> dict[str, str]:
    return env_loader.read_env(root)


def board_audio_path(root: Path, board: str) -> Path:
    tracker = json.loads((root / 'TRACKER.json').read_text(encoding='utf-8-sig'))
    matches = [entry for entry in tracker['boards'] if entry['slug'] == board]
    if len(matches) != 1:
        raise ValueError(f'Expected one registered board for {board!r}')
    folder = (root / matches[0]['path']).resolve()
    if not folder.is_relative_to(root.resolve()) or not folder.is_dir():
        raise ValueError(f'Invalid registered board path for {board!r}')
    return folder / 'AUDIO.json'


def load_board_audio_config(root: Path, board: str) -> tuple[Path, dict | None]:
    path = board_audio_path(root, board)
    if not path.exists():
        return path, None
    config = json.loads(path.read_text(encoding='utf-8-sig'))
    if not isinstance(config, dict) or type(config.get('schema_version')) is not int or config['schema_version'] != 1:
        raise ValueError(f'Expected schema_version=1 in {path}')
    board_provider = config.get('provider')
    if board_provider is not None:
        if not isinstance(board_provider, str) or not board_provider.strip():
            raise ValueError(f'provider must be a nonempty string or null in {path}')
        get_adapter(board_provider.strip())
    tts_model = config.get('tts_model')
    if tts_model is not None:
        if not isinstance(tts_model, str) or not tts_model.strip():
            raise ValueError(f'tts_model must be a nonempty string or null in {path}')
        configured_provider = board_provider.strip() if isinstance(board_provider, str) and board_provider.strip() else DEFAULT_PROVIDER
        if tts_model.strip() not in get_adapter(configured_provider).supported_models:
            raise ValueError(
                f'Unsupported tts_model {tts_model!r} for provider {configured_provider!r} in {path}'
            )
    voice = config.get('voice_id')
    if voice is not None and not isinstance(voice, str):
        raise ValueError(f'voice_id must be a string or null in {path}')
    return path, config


def production_board(video: Path, root: Path) -> str | None:
    tracker_path = root / 'TRACKER.json'
    if not tracker_path.exists():
        return None
    tracker = json.loads(tracker_path.read_text(encoding='utf-8-sig'))
    matches = [entry for entry in tracker['productions']
               if (root / entry['path'] / 'video').resolve() == video.resolve()]
    if len(matches) > 1:
        raise ValueError('Multiple productions registered for this video directory')
    return matches[0].get('board') if matches else None


def resolve_voice(root: Path, override: str | None = None, reason: str = '', *,
                  board: str | None = None, provider: str | None = None) -> tuple[str, dict]:
    if override:
        if not reason.strip():
            raise ValueError('An episode voice override requires its user-authorized reason')
        return override, {'source': 'episode_override', 'reason': reason.strip()}
    board_provider: str | None = None
    if board is not None:
        path, config = load_board_audio_config(root, board)
        if config is not None:
            raw_provider = config.get('provider')
            board_provider = raw_provider.strip() if isinstance(raw_provider, str) and raw_provider.strip() else None
            configured_provider = board_provider or DEFAULT_PROVIDER
            if provider is not None and board_provider is not None and provider.strip() != board_provider:
                raise ValueError(
                    f'Board {board!r} AUDIO.json configures provider={board_provider!r}, '
                    f'not {provider.strip()!r}; use episode_override or update AUDIO.json'
                )
            voice = config.get('voice_id')
            if voice and voice.strip():
                effective_provider = provider.strip() if isinstance(provider, str) and provider.strip() else configured_provider
                if provider is not None and effective_provider != configured_provider:
                    raise ValueError(
                        f'Board {board!r} AUDIO.json configures voice_id for provider={configured_provider!r}, '
                        f'not {effective_provider!r}; use episode_override or update AUDIO.json'
                    )
                adapter = get_adapter(effective_provider)
                if adapter.is_placeholder_voice(voice):
                    raise ValueError(f'Replace the placeholder voice_id in {path}')
                return voice.strip(), {
                    'source': 'board_config',
                    'board': board,
                    'path': path.relative_to(root.resolve()).as_posix(),
                    'key': 'voice_id',
                }
    effective_provider = (
        provider.strip() if isinstance(provider, str) and provider.strip()
        else (board_provider or DEFAULT_PROVIDER)
    )
    adapter = get_adapter(effective_provider)
    return adapter.resolve_env_voice(read_env(root))


def generation_payload(request: dict, root: Path, *, board: str | None = None) -> dict:
    if board is not None and request.get('board') not in (None, board):
        raise ValueError('Request board differs from the registered production board')
    board = board if board is not None else request.get('board')
    raw_provider = request.get('provider')
    if not isinstance(raw_provider, str) or not raw_provider.strip():
        available = ', '.join(registered_providers())
        raise ValueError(f'Explicit voiceover provider is required ({available})')
    adapter = get_adapter(raw_provider.strip())

    resolution = request.get('voice_resolution', {'source': 'project_env'})
    if resolution.get('source') == 'episode_override':
        if not request.get('voice'):
            raise ValueError('An episode voice override requires a voice ID')
        voice, _ = resolve_voice(root, request.get('voice'), resolution.get('reason', ''), provider=adapter.name)
    elif resolution.get('source') in ('project_env', 'board_config'):
        if resolution['source'] == 'board_config' and board is None:
            raise ValueError('A board_config request requires a board slug')
        voice, expected = resolve_voice(root, board=board, provider=adapter.name)
        if (resolution['source'] != expected['source'] or
                (expected['source'] == 'board_config' and resolution != expected)):
            raise ValueError('Voice source changed; prepare the request again before synthesis')
    else:
        raise ValueError('Unknown voice_resolution source')
    if request.get('voice') != voice:
        raise ValueError('Request voice differs from the resolved voice; prepare the request again before synthesis')
    if board is not None and resolution.get('source') != 'episode_override':
        _, board_config = load_board_audio_config(root, board)
        if board_config is not None:
            board_model = board_config.get('tts_model')
            if isinstance(board_model, str) and board_model.strip() and request.get('tts_model') != board_model.strip():
                raise ValueError(
                    f'Board {board!r} AUDIO.json configures tts_model={board_model.strip()!r}, '
                    f'not {request.get("tts_model")!r}; prepare the request again or use episode_override'
                )

    return adapter.build_payload(request, voice)


def cached_result(dest: Path, identity: str) -> dict | None:
    alignment = dest.with_suffix('.alignment.json')
    receipt = dest.with_suffix('.request.json')
    if not all(p.is_file() for p in (dest, alignment, receipt)):
        return None
    try:
        meta = json.loads(receipt.read_text(encoding='utf-8'))
        if (meta.get('request_sha256') != identity or
                meta.get('audio_sha256') != file_hash(dest) or
                meta.get('alignment_sha256') != file_hash(alignment)):
            return None
        return json.loads(alignment.read_text(encoding='utf-8'))
    except (ValueError, OSError):
        return None


def words_from_alignment(result: dict) -> list[dict]:
    if 'words' in result:
        words = result['words']
        if not isinstance(words, list) or not words:
            raise ValueError('Word timings must be a nonempty list')
        cleaned, previous_start, previous_end = [], -1, -1
        for word in words:
            text, start, end = word.get('text'), word.get('start'), word.get('end')
            if (not isinstance(text, str) or not text.strip() or '[' in text or ']' in text or
                    any(isinstance(t, bool) or not isinstance(t, (int, float)) or not math.isfinite(t)
                        for t in (start, end)) or
                    start < 0 or end <= start or start < previous_start or end < previous_end):
                raise ValueError('Invalid spoken-word timing; delivery tags do not belong in captions')
            previous_start, previous_end = start, end
            cleaned.append({'id': f'w{len(cleaned):04d}', 'text': text.strip(), 'start': start, 'end': end})
        return cleaned
    for key in ('normalized_alignment', 'alignment'):
        words = _alignment_words(result.get(key))
        if words:
            for i, word in enumerate(words):
                word['id'] = f'w{i:04d}'
            return words
    raise ValueError('Native alignment is missing or invalid; transcribe this exact audio without resynthesis')


def _alignment_words(align: dict | None) -> list[dict] | None:
    if not isinstance(align, dict):
        return None
    arrays = [align.get(k) for k in ('characters', 'character_start_times_seconds', 'character_end_times_seconds')]
    if not all(isinstance(a, list) and a for a in arrays) or len({len(a) for a in arrays}) != 1:
        return None
    words, current, in_tag = [], None, False
    previous_start = previous_end = -1
    for chunk, start, end in zip(*arrays):
        if (not isinstance(chunk, str) or not chunk or
                any(isinstance(t, bool) or not isinstance(t, (int, float)) or not math.isfinite(t) for t in (start, end)) or
                start < 0 or end < start or start < previous_start or end < previous_end):
            return None
        previous_start, previous_end = start, end
        for char in chunk:
            if char == '[':
                if current:
                    words.append(current)
                current, in_tag = None, True
                continue
            if in_tag:
                if char == ']':
                    in_tag = False
                continue
            if char.isspace():
                if current:
                    words.append(current)
                current = None
            else:
                if current is None:
                    current = {'text': '', 'start': start, 'end': end}
                current['text'] += char
                current['end'] = end
    if current:
        words.append(current)
    return words if not in_tag and words and all(w['end'] > w['start'] for w in words) else None


def resolve_api_key(root: Path, *, provider: str = DEFAULT_PROVIDER) -> str | None:
    return get_adapter(provider).resolve_api_key(read_env(root))


def check_api_key(root: Path, *, provider: str = DEFAULT_PROVIDER, timeout: int = 15, opener=None) -> dict:
    return get_adapter(provider).check_api_key(read_env(root), timeout=timeout, opener=opener)


def api_response(payload: dict, api_key: str, *, timeout: int = 180, opener=None) -> dict:
    adapter = get_adapter(payload.get('provider'))
    return adapter.api_response(payload, api_key, timeout=timeout, opener=opener)


def cli_response(payload: dict, root: Path) -> dict:
    return _elevenlabs_cli_response(payload, root, launcher_fn=cli_launcher, runner_fn=run_cli)


def write_json(path: Path, data: dict) -> None:
    atomic_write(path, (json.dumps(data, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))


def audio_duration(path: Path) -> float:
    if not shutil.which('ffprobe'):
        raise ValueError('Install ffprobe to verify the narration MP3 duration')
    probe = subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration,format_name', '-of', 'json', str(path)],
        capture_output=True, text=True, check=True,
    )
    info = json.loads(probe.stdout)['format']
    duration = float(info['duration'])
    if info.get('format_name') != 'mp3' or not math.isfinite(duration) or duration <= 0:
        raise ValueError('Expected a valid MP3 recording; convert the downloaded asset locally without resynthesis')
    return duration


def validate_asr_verification(result: dict) -> None:
    check = result.get('asr_verification')
    if isinstance(check, dict) and check.get('passed') is False and not check.get('overridden'):
        raise ValueError(
            f"ASR script verification failed (similarity={check.get('similarity')}, "
            f"tags_spoken={len(check.get('tags_spoken') or [])}, "
            f"number_mismatches={len(check.get('number_mismatches') or [])}); "
            'inspect mismatches, add approved phonetic aliases, or regenerate narration'
        )


def load_timings(timings: Path, audio: Path) -> dict:
    result = json.loads(timings.read_text(encoding='utf-8-sig'))
    if result.get('audio_sha256') != file_hash(audio):
        raise ValueError('Word timings belong to a different audio file; align this exact recording')
    validate_asr_verification(result)
    return result


def run_auto_alignment(audio: Path, payload: dict, request: dict) -> dict:
    import importlib.util
    helper_path = Path(__file__).with_name('align_narration.py')
    spec = importlib.util.spec_from_file_location('align_narration', helper_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    aliases = request.get('asr_aliases') if isinstance(request.get('asr_aliases'), dict) else None
    return mod.align_audio_to_script(
        audio,
        payload['text'],
        lang=payload.get('language_code') or 'id',
        aliases=aliases,
    )


def recover_saved_take(pending: Path, dest: Path, identity: str, timings: Path | None, *,
                       transport: str = 'elevenlabs_cli', provider: str | None = None) -> tuple[dict, dict]:
    inferred_provider = provider or ('fish_audio' if transport.startswith('fish_audio') else DEFAULT_PROVIDER)
    adapter = get_adapter(inferred_provider)
    return adapter.recover_saved_take(pending, dest, identity, timings, load_timings, transport=transport)


def recover_cli_take(pending: Path, dest: Path, identity: str, timings: Path | None) -> tuple[dict, dict]:
    return recover_saved_take(pending, dest, identity, timings, transport='elevenlabs_cli', provider='elevenlabs')


def measured_words(result: dict, path: Path) -> tuple[list[dict], float]:
    words = words_from_alignment(result)
    duration = audio_duration(path)
    last = words[-1]
    if (last['start'] >= duration or (len(words) > 1 and words[-2]['end'] > duration)
            or last['end'] > duration + (0.05 if 'words' in result else NATIVE_TAIL_TOLERANCE_S)):
        raise ValueError('Word timings exceed the recording duration')
    # The native endpoint can put trailing punctuation slightly beyond the MP3.
    last['end'] = min(last['end'], duration)
    return words, duration


def write_metadata(video: Path, request: dict, payload: dict, summary: dict,
                   words: list[dict], duration: float, receipt: dict, alignment_info: dict | None = None) -> None:
    voice_entry = {'id': 'narration', 'path': summary['path'], 'duration_s': duration, 'words': words}
    if isinstance(alignment_info, dict):
        for key in ('alignment_method', 'align_model', 'asr_model', 'asr_verification'):
            if alignment_info.get(key) is not None:
                voice_entry[key] = alignment_info[key]
    meta = {
        'tts_provider': payload['provider'],
        'voice_id': payload['voice_id'],
        'tts_model': payload['model_id'],
        'voice_resolution': request.get('voice_resolution'),
        'request_sha256': summary['request_sha256'],
        'voices': [voice_entry],
        'sfx': [],
        'bgm': None,
        'bgm_pending': False,
        'total_duration_s': duration,
    }
    adapter = get_adapter(payload['provider'])
    if receipt.get('transport') in adapter.valid_transports():
        meta['tts_transport'] = receipt['transport']
        for key in ('api', 'cli', 'mcp'):
            if key in receipt:
                meta[key] = receipt[key]
    write_json(video / 'audio_meta.json', merge_supplemental_audio(video, meta))


def synthesize(video: Path, root: Path, *, check: bool = False, mcp_receipt: Path | None = None,
               audio: Path | None = None, timings: Path | None = None, auto_align: bool = False,
               transport: str = 'auto') -> dict:
    if transport not in ('auto', 'api', 'cli'):
        raise ValueError('Transport must be one of: auto, api, cli')
    importing = mcp_receipt is not None or audio is not None
    if importing and not (mcp_receipt and audio and (timings or auto_align)):
        raise ValueError('MCP import requires --import-mcp, --audio, and either --timings or --auto-align.')
    if check and (importing or timings or auto_align):
        raise ValueError('--check runs alone without import or alignment flags.')
    if timings and auto_align:
        raise ValueError('Pass either --timings or --auto-align, not both.')
    if not (video / 'audio_request.json').is_file():
        raise ValueError(f'Missing audio_request.json in {video}')
    if check:
        return resolve_take(video, root, check=True, transport=transport)
    cache = video / '.media/audio/voice'
    cache.mkdir(parents=True, exist_ok=True)
    lock = cache / '.narration.lock'
    try:
        lock.mkdir()
    except FileExistsError:
        raise ValueError(f'Narration is locked: {lock}. Check whether another run is active.') from None
    try:
        return resolve_take(video, root, mcp_receipt=mcp_receipt, audio=audio, timings=timings,
                            auto_align=auto_align, transport=transport)
    finally:
        lock.rmdir()


def resolve_take(video: Path, root: Path, *, check: bool = False, mcp_receipt: Path | None = None,
                 audio: Path | None = None, timings: Path | None = None, auto_align: bool = False,
                 transport: str = 'auto') -> dict:
    request = json.loads((video / 'audio_request.json').read_text(encoding='utf-8-sig'))
    payload = generation_payload(request, root, board=production_board(video, root))
    adapter = get_adapter(payload['provider'])
    adapter.validate_transport(transport)
    identity = fingerprint(payload)
    dest = video / '.media/audio/voice' / f'narration-{identity[:20]}.mp3'
    alignment = dest.with_suffix('.alignment.json')
    receipt_path = dest.with_suffix('.request.json')
    pending_map = adapter.pending_paths(dest)
    has_pending = any(p.is_file() for p in pending_map.values())
    result = cached_result(dest, identity)
    summary = {
        'provider': payload['provider'],
        'voice': payload['voice_id'],
        'model': payload['model_id'],
        'request_sha256': identity,
        'path': dest.relative_to(video).as_posix(),
        'cache_hit': result is not None,
    }
    if result is None and (receipt_path.exists() or
                           (not has_pending and (dest.exists() or alignment.exists()))):
        raise ValueError('Incomplete or corrupt audio cache; recover or archive it before starting a new take')
    if check:
        status = 'cached' if result is not None else adapter.check_status(dest, read_env(root), transport=transport)
        return {**summary, 'status': status}
    if result is not None:
        validate_asr_verification(result)
        words, duration = measured_words(result, dest)
        receipt = json.loads(receipt_path.read_text(encoding='utf-8'))
    else:
        pending_used: Path | None = None
        if mcp_receipt:
            if not adapter.supports_mcp_import:
                raise ValueError(f'Provider {adapter.name!r} does not support MCP import')
            if has_pending:
                raise ValueError('A saved API or CLI take already exists for this request; resume it before importing MCP audio')
            saved = json.loads(mcp_receipt.read_text(encoding='utf-8-sig'))
            provenance = {
                'transport': 'elevenlabs_mcp',
                'mcp': validate_mcp_receipt(saved, payload, identity, audio),
            }
            result = run_auto_alignment(audio, payload, request) if auto_align else load_timings(timings, audio)
            words, duration = measured_words(result, audio)
            atomic_write(dest, audio.read_bytes())
        else:
            active_transport: str | None = None
            for transport_name, pending_path in pending_map.items():
                if pending_path.is_file():
                    pending_used, active_transport = pending_path, transport_name
                    break
            if pending_used is None:
                if timings:
                    raise ValueError('--timings requires a saved API or CLI response for this request')
                if not shutil.which('ffprobe'):
                    raise ValueError('Install ffprobe before generating narration')
                api_key = resolve_api_key(root, provider=adapter.name)
                api_transport_name = f'{adapter.name}_api'
                supports_cli = 'cli' in adapter.supported_transports
                use_api = (
                    not supports_cli
                    or transport == 'api'
                    or (transport == 'auto' and api_key is not None)
                )
                if use_api:
                    if not api_key:
                        primary_env = adapter.api_key_env_keys[0]
                        raise ValueError(f'Set {primary_env} in the project root .env')
                    pending_used, active_transport = pending_map[api_transport_name], api_transport_name
                    write_json(pending_used, api_response(payload, api_key))
                else:
                    cli_transport_name = f'{adapter.name}_cli'
                    pending_used, active_transport = pending_map[cli_transport_name], cli_transport_name
                    write_json(pending_used, cli_response(payload, root))
            assert active_transport is not None
            label = 'API' if active_transport.endswith('_api') else 'CLI'
            result, provenance = recover_saved_take(
                pending_used, dest, identity, timings, transport=active_transport, provider=adapter.name,
            )
            try:
                words, duration = measured_words(result, dest)
            except ValueError as error:
                if auto_align and not timings:
                    result = run_auto_alignment(dest, payload, request)
                    words, duration = measured_words(result, dest)
                else:
                    if not adapter.supports_native_alignment and not timings:
                        raise ValueError(
                            f'Provider {adapter.name!r} does not return native word timings; '
                            f'rerun with --auto-align or align with align_narration.py and pass --timings. '
                            f'Saved {label} take: {dest}'
                        ) from None
                    raise ValueError(f'{error}. Saved {label} take: {dest}') from None
            except subprocess.CalledProcessError as error:
                raise ValueError(f'{error}. Saved {label} take: {dest}') from None
        result['audio_sha256'] = file_hash(dest)
        write_json(alignment, result)
        receipt = {
            **summary,
            **provenance,
            'voice_resolution': request.get('voice_resolution'),
            'payload': payload,
            'audio_sha256': result['audio_sha256'],
            'alignment_sha256': file_hash(alignment),
        }
        write_json(receipt_path, receipt)
        if pending_used is not None:
            pending_used.unlink(missing_ok=True)
    write_metadata(video, request, payload, summary, words, duration, receipt, alignment_info=result)
    return {**summary, 'status': 'ready', 'duration_s': duration, 'words': len(words)}


def merge_supplemental_audio(video: Path, meta: dict) -> dict:
    """Voice generation must not erase media decisions owned by sound design."""
    previous = video / 'audio_meta.json'
    if previous.exists():
        old = json.loads(previous.read_text(encoding='utf-8-sig'))
        for key in ('sfx', 'bgm', 'bgm_pending'):
            if key in old:
                meta[key] = old[key]
    if (video / 'sound_design.json').exists():
        meta['sound_design'] = {'path': 'sound_design.json', 'needs_revalidation': True}
    return meta


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--video', type=Path)
    parser.add_argument('--project-root', type=Path, default=Path(__file__).resolve().parents[4])
    parser.add_argument('--check', action='store_true', help='Inspect request and cache without generating or writing')
    parser.add_argument('--check-api', action='store_true',
                        help='Verify provider API key from Doppler/.env without spending credits')
    parser.add_argument('--provider', choices=registered_providers(), default=DEFAULT_PROVIDER,
                        help='Voiceover provider for --check-api (default: elevenlabs)')
    parser.add_argument('--list-providers', action='store_true',
                        help='Print registered voiceover provider adapters and exit')
    parser.add_argument('--transport', choices=('auto', 'api', 'cli'), default='auto',
                        help='Synthesis transport: auto (API key first, then CLI if supported), api, or cli')
    parser.add_argument('--import-mcp', type=Path, help='Receipt for a completed single-take MCP narration')
    parser.add_argument('--audio', type=Path, help='Downloaded MP3 for an MCP import')
    parser.add_argument('--timings', type=Path, help='Measured timing JSON bound to the saved MP3 by audio_sha256')
    parser.add_argument('--auto-align', action='store_true',
                        help='Run local ASR script check + Wav2Vec2 CTC forced alignment when native timings are absent')
    args = parser.parse_args()
    try:
        if args.list_providers:
            print(json.dumps({'providers': list_adapters()}, indent=2))
            return
        if args.check_api:
            print(json.dumps(check_api_key(args.project_root.resolve(), provider=args.provider)))
            return
        if not args.video:
            parser.error('--video is required unless --check-api or --list-providers is specified')
        print(json.dumps(synthesize(args.video.resolve(), args.project_root.resolve(), check=args.check,
                                    mcp_receipt=args.import_mcp, audio=args.audio, timings=args.timings,
                                    auto_align=args.auto_align, transport=args.transport)))
    except Exception as error:
        # Provider exceptions can contain request headers. Report only their class/status.
        detail = str(error) if isinstance(error, ValueError) else type(error).__name__
        print(json.dumps({'error': detail, 'status_code': getattr(error, 'status_code', None)}))
        raise SystemExit(1)


if __name__ == '__main__':
    main()
