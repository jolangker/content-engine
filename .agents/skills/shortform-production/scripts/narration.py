"""Generate timed narration via voiceover provider adapters (Fish Audio, ElevenLabs) and reuse verified recordings."""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

_SCRIPTS_DIR = str(Path(__file__).resolve().parent)
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)
import env_loader
import tracker_db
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
DEFAULT_CHAPTER_PAUSE_S = 1.6
MAX_CHAPTER_PAUSE_S = 10.0
CHAPTER_ID_RE = re.compile(r'^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$')
STITCH_SAMPLE_RATE = 44100


def is_chaptered_request(request: dict) -> bool:
    return isinstance(request, dict) and request.get('chapters') is not None


def _validate_pause(value: object, label: str) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        raise ValueError(f'{label} must be a finite number between 0 and {MAX_CHAPTER_PAUSE_S:g} seconds')
    if not (0.0 <= float(value) <= MAX_CHAPTER_PAUSE_S):
        raise ValueError(f'{label} must be between 0 and {MAX_CHAPTER_PAUSE_S:g} seconds')
    return float(value)


def _validate_chapters(request: dict) -> tuple[list[tuple[str, str, float | None]], float]:
    if request.get('lines') is not None:
        raise ValueError('Specify either lines (single take) or chapters (segmented long-form), not both')
    raw_chapters = request.get('chapters')
    if not isinstance(raw_chapters, list) or not raw_chapters:
        raise ValueError('chapters must be a nonempty list of {"id", "text"} objects')
    default_pause = (
        DEFAULT_CHAPTER_PAUSE_S
        if request.get('chapter_pause_s') is None
        else _validate_pause(request.get('chapter_pause_s'), 'chapter_pause_s')
    )
    seen_ids: set[str] = set()
    parsed: list[tuple[str, str, float | None]] = []
    for index, entry in enumerate(raw_chapters):
        if not isinstance(entry, dict):
            raise ValueError(f'Chapter at index {index} must be an object with id and text')
        ch_id = entry.get('id')
        if not isinstance(ch_id, str) or not CHAPTER_ID_RE.fullmatch(ch_id):
            raise ValueError(f'Invalid chapter id {ch_id!r}; use letters, digits, hyphens, or underscores')
        if ch_id in seen_ids:
            raise ValueError(f'Duplicate chapter id {ch_id!r}')
        seen_ids.add(ch_id)
        text = entry.get('text')
        if not isinstance(text, str) or not text.strip():
            raise ValueError(f'Chapter {ch_id!r} must have nonempty spoken text')
        pause_after = None
        if entry.get('pause_after_s') is not None:
            pause_after = _validate_pause(entry['pause_after_s'], f'chapters[{ch_id}].pause_after_s')
        parsed.append((ch_id, text, pause_after))
    return parsed, default_pause


def read_env(root: Path) -> dict[str, str]:
    return env_loader.read_env(root)


def board_audio_path(root: Path, board: str) -> Path:
    entry = tracker_db.get_board(root, board)
    if entry is None:
        raise ValueError(f'Expected one registered board for {board!r}')
    folder = (root / entry['path']).resolve()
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
    try:
        tracker = tracker_db.load_registry(root)
    except tracker_db.TrackerConfigError:
        return None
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


def _resolve_request_adapter_and_voice(request: dict, root: Path, *, board: str | None = None):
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
    return adapter, voice


def chapter_generation_payloads(
    request: dict, root: Path, *, board: str | None = None
) -> tuple[dict, list[tuple[str, dict, float | None]]]:
    """Validate a chapter-segmented request and return (master_payload, [(chapter_id, payload, pause_after_s), ...])."""
    adapter, voice = _resolve_request_adapter_and_voice(request, root, board=board)
    chapters, default_pause = _validate_chapters(request)
    base_request = {k: v for k, v in request.items() if k not in ('chapters', 'chapter_pause_s', 'lines')}
    chapter_entries: list[tuple[str, dict, float | None]] = []
    for ch_id, text, pause_after in chapters:
        single_req = {**base_request, 'lines': [{'id': 'narration', 'text': text}]}
        ch_payload = adapter.build_payload(single_req, voice)
        chapter_entries.append((ch_id, ch_payload, pause_after))
    shared_meta = {k: v for k, v in chapter_entries[0][1].items() if k != 'text'}
    master_payload = {
        **shared_meta,
        'mode': 'chapters',
        'chapter_pause_s': default_pause,
        'chapters': [
            {
                'id': ch_id,
                'request_sha256': fingerprint(ch_payload),
                'text': ch_payload['text'],
                **({'pause_after_s': pause_after} if pause_after is not None else {}),
            }
            for ch_id, ch_payload, pause_after in chapter_entries
        ],
    }
    return master_payload, chapter_entries


def generation_payload(request: dict, root: Path, *, board: str | None = None) -> dict:
    if is_chaptered_request(request):
        master_payload, _ = chapter_generation_payloads(request, root, board=board)
        return master_payload
    adapter, voice = _resolve_request_adapter_and_voice(request, root, board=board)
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
    if provider:
        inferred_provider = provider
    elif transport.startswith('fish_audio'):
        inferred_provider = 'fish_audio'
    elif transport.startswith('elevenlabs'):
        inferred_provider = 'elevenlabs'
    else:
        inferred_provider = DEFAULT_PROVIDER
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


def audio_stream_info(path: Path) -> tuple[int, int]:
    """Return (sample_rate, channels) of an audio recording via ffprobe."""
    if not shutil.which('ffprobe'):
        raise ValueError('Install ffprobe to inspect narration audio streams')
    probe = subprocess.run(
        ['ffprobe', '-v', 'error', '-select_streams', 'a:0',
         '-show_entries', 'stream=sample_rate,channels', '-of', 'json', str(path)],
        capture_output=True, text=True, check=True,
    )
    streams = json.loads(probe.stdout).get('streams') or []
    if not streams:
        return STITCH_SAMPLE_RATE, 1
    sr = int(streams[0].get('sample_rate') or STITCH_SAMPLE_RATE)
    ch = int(streams[0].get('channels') or 1)
    return max(8000, sr), max(1, min(2, ch))


def stitch_chapter_audio(
    chapters: list[tuple[Path, float]],
    dest: Path,
    *,
    sample_rate: int | None = None,
    channels: int | None = None,
) -> tuple[list[tuple[float, float]], float]:
    """Concatenate chapter MP3s with exact PCM silence gaps and encode one master MP3 atomically.

    chapters is a list of (mp3_path, pause_after_s) pairs; pause_after_s on the final chapter is ignored.
    Returns ([(start_s, duration_s), ...], total_master_duration_s).
    """
    if not chapters:
        raise ValueError('At least one chapter audio file is required for stitching')
    if not shutil.which('ffmpeg') or not shutil.which('ffprobe'):
        raise ValueError('Install ffmpeg and ffprobe before stitching chapter narration')
    detected_sr, detected_ch = audio_stream_info(chapters[0][0])
    sr = sample_rate or detected_sr
    ch = channels or detected_ch
    bytes_per_frame = 4 * ch  # f32le

    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = None
    offsets: list[tuple[float, float]] = []
    frame_cursor = 0
    try:
        with tempfile.NamedTemporaryFile(dir=dest.parent, suffix='.mp3', delete=False) as handle:
            tmp_path = Path(handle.name)
        with subprocess.Popen(
            [
                'ffmpeg', '-v', 'error', '-y',
                '-f', 'f32le', '-ar', str(sr), '-ac', str(ch), '-i', 'pipe:0',
                '-c:a', 'libmp3lame', '-b:a', '128k', str(tmp_path),
            ],
            stdin=subprocess.PIPE,
            stderr=subprocess.PIPE,
        ) as enc:
            assert enc.stdin is not None and enc.stderr is not None
            try:
                for index, (mp3_path, pause_after_s) in enumerate(chapters):
                    dec = subprocess.run(
                        [
                            'ffmpeg', '-v', 'error', '-i', str(mp3_path), '-vn',
                            '-ar', str(sr), '-ac', str(ch), '-f', 'f32le', 'pipe:1',
                        ],
                        capture_output=True,
                        check=True,
                    )
                    pcm = dec.stdout
                    n_frames = len(pcm) // bytes_per_frame
                    if n_frames <= 0:
                        raise ValueError(f'Decoded chapter audio is empty: {mp3_path}')
                    pcm = pcm[:n_frames * bytes_per_frame]
                    start_s = frame_cursor / sr
                    dur_s = n_frames / sr
                    offsets.append((start_s, dur_s))
                    enc.stdin.write(pcm)
                    frame_cursor += n_frames
                    if index < len(chapters) - 1 and pause_after_s > 0:
                        pause_frames = round(pause_after_s * sr)
                        if pause_frames > 0:
                            enc.stdin.write(bytes(pause_frames * bytes_per_frame))
                            frame_cursor += pause_frames
            finally:
                enc.stdin.close()
            err = enc.stderr.read().decode('utf-8', errors='replace')
            rc = enc.wait()
        if rc != 0:
            raise ValueError(f'FFmpeg chapter stitching failed (exit {rc}): {err.strip()}')
        tmp_path.replace(dest)
        tmp_path = None
    finally:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)
    return offsets, audio_duration(dest)


def write_metadata(video: Path, request: dict, payload: dict, summary: dict,
                   words: list[dict], duration: float, receipt: dict, alignment_info: dict | None = None,
                   *, chapters: list[dict] | None = None) -> None:
    voice_entry = {'id': 'narration', 'path': summary['path'], 'duration_s': duration, 'words': words}
    if chapters is not None:
        voice_entry['chapters'] = chapters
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
               transport: str = 'auto', chapter: str | None = None) -> dict:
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
        return resolve_take(video, root, check=True, transport=transport, chapter=chapter)
    cache = video / '.media/audio/voice'
    cache.mkdir(parents=True, exist_ok=True)
    lock = cache / '.narration.lock'
    try:
        lock.mkdir()
    except FileExistsError:
        raise ValueError(f'Narration is locked: {lock}. Check whether another run is active.') from None
    try:
        return resolve_take(video, root, mcp_receipt=mcp_receipt, audio=audio, timings=timings,
                            auto_align=auto_align, transport=transport, chapter=chapter)
    finally:
        lock.rmdir()


def _resolve_single_unit(
    video: Path,
    root: Path,
    request: dict,
    payload: dict,
    adapter,
    dest: Path,
    *,
    check: bool = False,
    mcp_receipt: Path | None = None,
    audio: Path | None = None,
    timings: Path | None = None,
    auto_align: bool = False,
    transport: str = 'auto',
) -> tuple[dict, list[dict] | None, float | None, dict | None, dict | None]:
    """Resolve, synthesize, recover, or reuse one single-take MP3 + alignment unit."""
    identity = fingerprint(payload)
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
        return {**summary, 'status': status}, None, None, None, None
    if result is not None:
        validate_asr_verification(result)
        words, duration = measured_words(result, dest)
        receipt = json.loads(receipt_path.read_text(encoding='utf-8'))
        return summary, words, duration, receipt, result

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
    return summary, words, duration, receipt, result


def _aggregate_chapter_alignment_info(chapter_results: list[tuple[str, dict]]) -> dict:
    info: dict[str, object] = {}
    methods = [r.get('alignment_method') for _, r in chapter_results if r.get('alignment_method')]
    if methods:
        info['alignment_method'] = methods[0] if len(set(methods)) == 1 else 'mixed'
    align_models = [r.get('align_model') for _, r in chapter_results if r.get('align_model')]
    if align_models:
        info['align_model'] = align_models[0]
    asr_models = [r.get('asr_model') for _, r in chapter_results if r.get('asr_model')]
    if asr_models:
        info['asr_model'] = asr_models[0]
    verifications = [
        (ch_id, r['asr_verification'])
        for ch_id, r in chapter_results
        if isinstance(r.get('asr_verification'), dict)
    ]
    if verifications:
        sims = [v['similarity'] for _, v in verifications if isinstance(v.get('similarity'), (int, float))]
        info['asr_verification'] = {
            'passed': all(v.get('passed') is not False or v.get('overridden') for _, v in verifications),
            'similarity': round(min(sims), 4) if sims else None,
            'tags_spoken': [t for _, v in verifications for t in (v.get('tags_spoken') or [])],
            'number_mismatches': [m for _, v in verifications for m in (v.get('number_mismatches') or [])],
            'chapters': [
                {'id': ch_id, 'passed': bool(v.get('passed')), 'similarity': v.get('similarity')}
                for ch_id, v in verifications
            ],
        }
    return info


def _resolve_chaptered_take(
    video: Path,
    root: Path,
    request: dict,
    *,
    check: bool = False,
    mcp_receipt: Path | None = None,
    audio: Path | None = None,
    timings: Path | None = None,
    auto_align: bool = False,
    transport: str = 'auto',
    chapter: str | None = None,
) -> dict:
    master_payload, chapter_entries = chapter_generation_payloads(
        request, root, board=production_board(video, root),
    )
    adapter = get_adapter(master_payload['provider'])
    adapter.validate_transport(transport)
    valid_chapter_ids = [ch_id for ch_id, _, _ in chapter_entries]
    if chapter is not None and chapter not in valid_chapter_ids:
        raise ValueError(f'Unknown chapter {chapter!r}; available chapters: {", ".join(valid_chapter_ids)}')
    if (timings is not None or mcp_receipt is not None or audio is not None) and chapter is None:
        raise ValueError('Chaptered requests require --chapter <id> when passing --timings or --import-mcp')

    master_identity = fingerprint(master_payload)
    voice_dir = video / '.media/audio/voice'
    master_dest = voice_dir / f'narration-{master_identity[:20]}.mp3'
    master_alignment_path = master_dest.with_suffix('.alignment.json')
    master_receipt_path = master_dest.with_suffix('.request.json')
    master_cached = cached_result(master_dest, master_identity)
    if master_cached is None and any(p.exists() for p in (master_dest, master_alignment_path, master_receipt_path)):
        raise ValueError('Incomplete or corrupt audio cache; recover or archive it before starting a new take')

    master_summary = {
        'provider': master_payload['provider'],
        'voice': master_payload['voice_id'],
        'model': master_payload['model_id'],
        'mode': 'chapters',
        'chapter_pause_s': master_payload['chapter_pause_s'],
        'request_sha256': master_identity,
        'path': master_dest.relative_to(video).as_posix(),
        'cache_hit': master_cached is not None,
    }

    if check:
        chapter_statuses = []
        for ch_id, ch_payload, _ in chapter_entries:
            if chapter is not None and ch_id != chapter:
                continue
            ch_hash = fingerprint(ch_payload)
            ch_dest = voice_dir / f'chapter-{ch_id}-{ch_hash[:20]}.mp3'
            ch_info, *_ = _resolve_single_unit(
                video, root, request, ch_payload, adapter, ch_dest,
                check=True, transport=transport,
            )
            chapter_statuses.append({
                'id': ch_id,
                'status': ch_info['status'],
                'request_sha256': ch_hash,
                'path': ch_info['path'],
                'chars': len(ch_payload['text']),
            })
        if chapter is not None:
            status = chapter_statuses[0]['status']
        elif master_cached is not None:
            status = 'cached'
        elif all(c['status'] == 'cached' for c in chapter_statuses):
            status = 'ready_to_stitch'
        else:
            resume = next((c['status'] for c in chapter_statuses if c['status'].startswith('resume_')), None)
            status = resume or next(c['status'] for c in chapter_statuses if c['status'] != 'cached')
        return {**master_summary, 'status': status, 'chapters': chapter_statuses}

    if master_cached is not None and chapter is None:
        validate_asr_verification(master_cached)
        words, duration = measured_words(master_cached, master_dest)
        receipt = json.loads(master_receipt_path.read_text(encoding='utf-8'))
        chapter_manifest = master_cached.get('chapters') or receipt.get('chapters')
        write_metadata(
            video, request, master_payload, master_summary, words, duration, receipt,
            alignment_info=master_cached, chapters=chapter_manifest,
        )
        return {
            **master_summary,
            'status': 'ready',
            'duration_s': duration,
            'words': len(words),
            'chapters': len(chapter_entries),
        }

    # Verify FFmpeg/FFprobe up front before spending any TTS credits when stitching will be needed.
    if chapter is None and (not shutil.which('ffmpeg') or not shutil.which('ffprobe')):
        raise ValueError('Install ffmpeg and ffprobe before synthesizing chaptered narration')

    if chapter is not None:
        target_entry = next(entry for entry in chapter_entries if entry[0] == chapter)
        ch_id, ch_payload, _ = target_entry
        ch_hash = fingerprint(ch_payload)
        ch_dest = voice_dir / f'chapter-{ch_id}-{ch_hash[:20]}.mp3'
        ch_summary, ch_words, ch_dur, _, _ = _resolve_single_unit(
            video, root, request, ch_payload, adapter, ch_dest,
            mcp_receipt=mcp_receipt, audio=audio, timings=timings,
            auto_align=auto_align, transport=transport,
        )
        assert ch_words is not None and ch_dur is not None
        # Check if all chapters are now cached; if not, stop cleanly after preparing this chapter.
        all_cached = all(
            cached_result(voice_dir / f'chapter-{cid}-{fingerprint(cp)[:20]}.mp3', fingerprint(cp)) is not None
            for cid, cp, _ in chapter_entries
        )
        if not all_cached:
            return {
                **ch_summary,
                'status': 'chapter_ready',
                'chapter': ch_id,
                'duration_s': ch_dur,
                'words': len(ch_words),
            }

    resolved_chapters: list[tuple[str, Path, str, list[dict], float, dict, dict, float]] = []
    default_pause = master_payload['chapter_pause_s']
    for ch_id, ch_payload, pause_after in chapter_entries:
        ch_hash = fingerprint(ch_payload)
        ch_dest = voice_dir / f'chapter-{ch_id}-{ch_hash[:20]}.mp3'
        _, ch_words, ch_dur, ch_receipt, ch_result = _resolve_single_unit(
            video, root, request, ch_payload, adapter, ch_dest,
            auto_align=auto_align, transport=transport,
        )
        assert ch_words is not None and ch_dur is not None and ch_receipt is not None and ch_result is not None
        effective_pause = default_pause if pause_after is None else pause_after
        resolved_chapters.append((ch_id, ch_dest, ch_hash, ch_words, ch_dur, ch_receipt, ch_result, effective_pause))

    offsets, master_duration = stitch_chapter_audio(
        [(ch_dest, pause_s) for _, ch_dest, _, _, _, _, _, pause_s in resolved_chapters],
        master_dest,
    )

    all_words: list[dict] = []
    chapter_manifest: list[dict] = []
    prev_start = -1.0
    prev_end = -1.0
    for (ch_id, ch_dest, ch_hash, ch_words, _, _, _, _), (start_s, decoded_dur) in zip(resolved_chapters, offsets):
        for w in ch_words:
            local_start = min(w['start'], max(0.0, decoded_dur - 0.001))
            local_end = min(w['end'], decoded_dur)
            w_start = round(max(prev_start, start_s + local_start), 4)
            w_end = round(max(prev_end, w_start + 0.001, start_s + local_end), 4)
            prev_start, prev_end = w_start, w_end
            all_words.append({
                'id': f'w{len(all_words):04d}',
                'text': w['text'],
                'start': w_start,
                'end': w_end,
            })
        chapter_manifest.append({
            'id': ch_id,
            'path': ch_dest.relative_to(video).as_posix(),
            'request_sha256': ch_hash,
            'start_s': round(start_s, 4),
            'end_s': round(start_s + decoded_dur, 4),
            'duration_s': round(decoded_dur, 6),
            'words': len(ch_words),
        })

    if not all_words:
        raise ValueError('Stitched chapters produced no spoken words')
    if all_words[-1]['start'] >= master_duration or all_words[-1]['end'] > master_duration + NATIVE_TAIL_TOLERANCE_S:
        raise ValueError('Stitched word timings exceed the master recording duration')
    all_words[-1]['end'] = round(min(all_words[-1]['end'], master_duration), 4)

    agg_info = _aggregate_chapter_alignment_info([(ch_id, ch_res) for ch_id, _, _, _, _, _, ch_res, _ in resolved_chapters])
    master_audio_sha = file_hash(master_dest)
    master_alignment = {
        'audio_sha256': master_audio_sha,
        'chapter_pause_s': default_pause,
        'chapters': chapter_manifest,
        **agg_info,
        'words': all_words,
    }
    write_json(master_alignment_path, master_alignment)

    first_receipt = resolved_chapters[0][5]
    provenance = {}
    if first_receipt.get('transport') in adapter.valid_transports():
        provenance['transport'] = first_receipt['transport']
        for key in ('api', 'cli', 'mcp'):
            if key in first_receipt:
                provenance[key] = first_receipt[key]

    master_receipt = {
        'provider': master_payload['provider'],
        'voice': master_payload['voice_id'],
        'model': master_payload['model_id'],
        'request_sha256': master_identity,
        'path': master_summary['path'],
        'chapters': chapter_manifest,
        'total_chars': sum(len(cp['text']) for _, cp, _ in chapter_entries),
        'chapter_pause_s': default_pause,
        **provenance,
        'voice_resolution': request.get('voice_resolution'),
        'payload': master_payload,
        'audio_sha256': master_audio_sha,
        'alignment_sha256': file_hash(master_alignment_path),
    }
    write_json(master_receipt_path, master_receipt)

    write_metadata(
        video, request, master_payload, master_summary, all_words, master_duration, master_receipt,
        alignment_info=master_alignment, chapters=chapter_manifest,
    )
    return {
        **master_summary,
        'status': 'ready',
        'duration_s': master_duration,
        'words': len(all_words),
        'chapters': len(chapter_entries),
    }


def resolve_take(video: Path, root: Path, *, check: bool = False, mcp_receipt: Path | None = None,
                 audio: Path | None = None, timings: Path | None = None, auto_align: bool = False,
                 transport: str = 'auto', chapter: str | None = None) -> dict:
    request = json.loads((video / 'audio_request.json').read_text(encoding='utf-8-sig'))
    if is_chaptered_request(request):
        return _resolve_chaptered_take(
            video, root, request,
            check=check, mcp_receipt=mcp_receipt, audio=audio, timings=timings,
            auto_align=auto_align, transport=transport, chapter=chapter,
        )
    if chapter is not None:
        raise ValueError('--chapter is only valid for chapter-segmented audio_request.json')
    payload = generation_payload(request, root, board=production_board(video, root))
    adapter = get_adapter(payload['provider'])
    adapter.validate_transport(transport)
    identity = fingerprint(payload)
    dest = video / '.media/audio/voice' / f'narration-{identity[:20]}.mp3'
    summary, words, duration, receipt, result = _resolve_single_unit(
        video, root, request, payload, adapter, dest,
        check=check, mcp_receipt=mcp_receipt, audio=audio, timings=timings,
        auto_align=auto_align, transport=transport,
    )
    if check:
        return summary
    assert words is not None and duration is not None and receipt is not None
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
                        help=f'Voiceover provider for --check-api (default: {DEFAULT_PROVIDER})')
    parser.add_argument('--list-providers', action='store_true',
                        help='Print registered voiceover provider adapters and exit')
    parser.add_argument('--transport', choices=('auto', 'api', 'cli'), default='auto',
                        help='Synthesis transport: auto (API key first, then CLI if supported), api, or cli')
    parser.add_argument('--import-mcp', type=Path, help='Receipt for a completed single-take MCP narration')
    parser.add_argument('--audio', type=Path, help='Downloaded MP3 for an MCP import')
    parser.add_argument('--timings', type=Path, help='Measured timing JSON bound to the saved MP3 by audio_sha256')
    parser.add_argument('--auto-align', action='store_true',
                        help='Run local ASR script check + Wav2Vec2 CTC forced alignment when native timings are absent')
    parser.add_argument('--chapter', default=None,
                        help='Target a single chapter ID in a chapter-segmented audio_request.json (e.g. for --timings or --import-mcp)')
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
                                    auto_align=args.auto_align, transport=args.transport, chapter=args.chapter)))
    except Exception as error:
        # Provider exceptions can contain request headers. Report only their class/status.
        detail = str(error) if isinstance(error, ValueError) else type(error).__name__
        print(json.dumps({'error': detail, 'status_code': getattr(error, 'status_code', None)}))
        raise SystemExit(1)


if __name__ == '__main__':
    main()
