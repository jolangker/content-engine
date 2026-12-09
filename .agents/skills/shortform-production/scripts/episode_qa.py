"""Gate a production against its contract: storyboard plan, sources, timing, review record and the rendered film."""
import argparse
from collections import deque
import hashlib
from html.parser import HTMLParser
import json
import math
from pathlib import Path
import re
import statistics
import subprocess
import sys

# Starting values for every production; a contract value replaces its default, null inherits it.
DEFAULTS = {
    'format': {'width': None, 'height': None, 'fps': None},
    # Playback rate of the delivered export against the 1x composition; durations in the contract stay 1x.
    'delivery': {'speed': 1.0},
    'duration_seconds': {'min': None, 'max': None},
    'scene_count': {'min': None, 'max': None},
    'narration': {'words': {'min': None, 'max': None}, 'max_words_per_scene': None},
    'hook': {'first_sentence_max_seconds': 5.0, 'first_motion_max_seconds': 1.0,
             'turn': {'markers': [], 'max_seconds': None}},
    'motion': {'max_static_seconds': 5.0, 'min_active_area': 0.01,
               'max_end_hold_seconds': 3.5, 'max_empty_frame_run': 3},
    'storyboard': {'max_same_shot_run': 2},
    'captions': {'region': None},
    'audio': {'narration': None, 'bgm': None, 'sfx': None,
              'loudness_lufs': {'min': -15.0, 'max': -13.0}, 'true_peak_max_dbtp': -0.5},
    'craft': {'dom_lint': False, 'rubric_min_score': None, 'require_wow_fix': False},
    'voice': {'lang': None, 'address_mode': None, 'banned_phrases': [], 'wont_claim': [], 'signature_phrases': []},
    'packaging': {'shared': None, 'platforms': [], 'require_chapters': False, 'max_title_chars': None, 'max_cover_words': 4, 'title_case': None},
    'judged': [],
}

JURY_DIMENSIONS = (
    'style_fidelity', 'concept_wow', 'motion_craft', 'design_typography',
    'finish_texture', 'sound_sync', 'technical',
)
SLOP_COUNTER_RE = re.compile(r'^\s*(?:0?\d{1,2}\s*[/—–]\s*0?\d{1,2}|(?:scene|chapter|slide|shot)\s*0?\d{1,2})\s*$', re.I)
SLOP_META_RE = re.compile(r'\b(?:\d{2,3}\s*BPM|\d{2,3}\s*FPS|(?:1920|1080)\s*[x×]\s*(?:1080|1920)|TC\s*\d{1,2}:\d{2})\b', re.I)
SLOP_VIBE_RE = re.compile(r'\b(?:good\s+(?:morning|afternoon|evening)|welcome\s+back)\b', re.I)

# Review questions every film answers, whatever its board.
STANDING = [
    {'id': 'hook-frame', 'rule': 'Frame 0 already shows the subject, result or action, with a line readable at phone size.'},
    {'id': 'pictures-alone', 'rule': 'With narration and captions covered, the beat frames still tell the story in order.'},
    {'id': 'event-density', 'rule': 'Every scene shows a new action, state change or relationship beyond its captions.'},
    {'id': 'motion-variety', 'rule': 'Neighbouring scenes differ in framing scale or kind of movement.'},
    {'id': 'subject-scale', 'rule': 'The active subject fills the usable stage at phone size.'},
    {'id': 'ear-test', 'rule': 'The narration alone is followable: every actor, pronoun and instruction resolves.'},
]

LANDSCAPE_STANDING_OVERRIDES = {
    'hook-frame': 'Frame 0 already shows the subject, result or action, with legible focal framing and typography at target viewing scale.',
    'subject-scale': 'The active subject fills the usable stage cleanly at target viewing scale.',
}

TAIL_WINDOW_SAMPLES = 300  # 60s exact trailing-hold buffer at 5 fps (~12 MB max)


def standing_rules(contract=None):
    """Return the six standing judged rules adapted to the contract's target orientation."""
    fmt = (contract or {}).get('format') or {}
    width, height = fmt.get('width'), fmt.get('height')
    is_landscape = isinstance(width, (int, float)) and isinstance(height, (int, float)) and width > height
    if not is_landscape:
        return [dict(rule) for rule in STANDING]
    return [
        {'id': rule['id'], 'rule': LANDSCAPE_STANDING_OVERRIDES.get(rule['id'], rule['rule'])}
        for rule in STANDING
    ]

CONTRACT_NOTES = ('schema_version', 'board', 'revision', 'sources', 'overrides')
REVIEWERS = ('subagent', 'worker', 'human')
LISTENERS = ('agent', 'worker', 'human', 'silent')
STAGES = ('script', 'storyboard', 'verification', 'export', 'package')
DISCLOSED = ('failed', 'overridden', 'needs_human', 'unheard')
SAMPLE_FPS = 5
ANALYSIS_WIDTH = 270
PIXEL_DELTA = 12       # grey levels; above encoder noise in a held frame
MOVING_AREA = 0.0005   # share of unmasked pixels that must differ for the picture to count as changed
FINAL_HOLD = 3.0       # a closing hold is exempt from the static limit
MAX_MASKED = 0.25      # a caption region larger than this hides the film
MIN_EVIDENCE = 12      # characters of evidence after a judged verdict
HOOK_POSES = 3         # frame 0, the first change, the three-second state
SENTENCE_END = re.compile(r'[.!?…]["\'”’)\]]*$')
HF_ID = re.compile(r'\s+data-hf-id=(?:"[^"]*"|\x27[^\x27]*\x27)')
FRAME_HEAD = re.compile(r'^#{2,3}\s*(?:Frame|Beat|Scene)\s+(\d+)\b(.*)$', re.I)
KEY_LINE = re.compile(r'^-\s*([A-Za-z_]+)\s*:\s*(.*)$')
READ_WINDOW = re.compile(r'\(\s*(\d+(?:\.\d+)?)\s*s?\s*(?:-|–|to)\s*(\d+(?:\.\d+)?)\s*s?\s*\)')


def read_json(path):
    return json.loads(Path(path).read_text(encoding='utf-8-sig'))


def digest(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


class Root(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.root = None
        self.hosts = []
        self.assets = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if self.root is None and 'data-composition-id' in a and 'data-duration' in a:
            self.root = a
        elif 'data-composition-src' in a:
            self.hosts.append(a)
        elif tag == 'script' and a.get('src'):
            self.assets.append(a['src'])
        elif tag == 'link' and a.get('rel') == 'stylesheet' and a.get('href'):
            self.assets.append(a['href'])


def load_root(video):
    parsed = Root((Path(video) / 'index.html').read_text(encoding='utf-8'))
    if parsed.root is None:
        raise ValueError('index.html needs a root composition with data-duration')
    return parsed


def is_captions(host):
    name = (host.get('id', '') + host.get('data-composition-src', '')).lower()
    return host.get('data-track-kind') == 'captions' or 'caption' in name


def composition_digest(video):
    """One hash for the root and the local files it loads, ignoring editor identity stamps."""
    video = Path(video).resolve()
    parsed = load_root(video)
    names = ['index.html', *sorted({h['data-composition-src'] for h in parsed.hosts}),
             *sorted({a for a in parsed.assets if '://' not in a})]
    h = hashlib.sha256()
    for name in names:
        path = (video / name).resolve()
        if not path.is_relative_to(video) or not path.is_file():
            raise ValueError(f'Missing/out-of-project composition file: {name}')
        data = HF_ID.sub('', path.read_text(encoding='utf-8')).encode('utf-8') if path.suffix == '.html' else path.read_bytes()
        h.update(name.encode() + b'\0' + data + b'\0')
    return h.hexdigest()


def merged(defaults, given):
    out = {}
    for key, default in defaults.items():
        value = given.get(key) if isinstance(given, dict) else None
        out[key] = merged(default, value or {}) if isinstance(default, dict) else default if value is None else value
    return out


def unknown_keys(defaults, given, prefix=''):
    extra = [prefix + k for k in given if k not in defaults]
    for key, default in defaults.items():
        if isinstance(default, dict) and isinstance(given.get(key), dict):
            extra += unknown_keys(default, given[key], f'{prefix}{key}.')
    return extra


def load_contract(folder):
    path = Path(folder) / 'CONTRACT.json'
    if not path.is_file():
        raise ValueError(f'Missing {path}: a production snapshots its contract at brief')
    raw = read_json(path)
    if raw.get('schema_version') != 1:
        raise ValueError('Expected contract schema_version 1')
    extra = unknown_keys(DEFAULTS, {k: v for k, v in raw.items() if k not in CONTRACT_NOTES})
    if extra:
        raise ValueError(f'Unknown contract fields, so their rules would not be enforced: {", ".join(extra)}')
    contract = merged(DEFAULTS, raw)
    judged = standing_rules(contract) + contract['judged']
    ids = [j.get('id', '') for j in judged]
    if len(set(ids)) != len(ids) or not all(re.fullmatch(r'[a-z0-9][a-z0-9-]*', i) and j.get('rule') for i, j in zip(ids, judged)):
        raise ValueError('Judged rules need unique lowercase ids and a rule')
    overrides = {}
    for o in raw.get('overrides', []):
        if not o.get('check') or not str(o.get('reason', '')).strip() or o.get('authority') not in ('user', 'board'):
            raise ValueError('An override needs a check id, a reason and authority user|board')
        overrides[o['check']] = o
    speed = contract['delivery']['speed']
    if isinstance(speed, bool) or not isinstance(speed, (int, float)) or not 0.25 <= speed <= 4:
        raise ValueError('delivery.speed is the export playback rate, between 0.25 and 4')
    region = contract['captions']['region']
    if region is not None and (len(region) != 4 or not all(isinstance(n, (int, float)) and n >= 0 for n in region)):
        raise ValueError('captions.region is [x, y, width, height] in delivery pixels')
    voice = contract['voice']
    if voice['lang'] not in (None, 'id', 'en'):
        raise ValueError('voice.lang must be "id", "en", or null')
    if voice['address_mode'] not in (None, 'auto', 'direct', 'narrative'):
        raise ValueError('voice.address_mode must be "auto", "direct", "narrative", or null')
    for list_field in ('banned_phrases', 'wont_claim', 'signature_phrases'):
        if not isinstance(voice[list_field], list) or not all(isinstance(x, str) for x in voice[list_field]):
            raise ValueError(f'voice.{list_field} must be a list of strings')
    pkg = contract['packaging']
    if not isinstance(pkg['platforms'], list) or not all(isinstance(x, str) for x in pkg['platforms']):
        raise ValueError('packaging.platforms must be a list of platform names')
    if pkg['max_cover_words'] is not None and (isinstance(pkg['max_cover_words'], bool) or not isinstance(pkg['max_cover_words'], int) or pkg['max_cover_words'] < 1):
        raise ValueError('packaging.max_cover_words must be a positive integer')
    if pkg['title_case'] not in (None, 'default', 'upper'):
        raise ValueError('packaging.title_case must be "default", "upper", or null')
    return contract, judged, overrides, digest(path)


def load_timing(video):
    path = Path(video) / 'timing.json'
    if not path.is_file():
        return None
    timing = read_json(path)
    if not isinstance(timing, dict) or not isinstance(timing.get('scenes'), list):
        raise ValueError('timing.json needs a scenes list with start and end')
    return timing


def passed(check, ok, measured=None, limit=None, detail=''):
    return {'id': check, 'status': 'passed' if ok else 'failed', 'measured': measured, 'limit': limit, 'detail': detail}


def skipped(check, detail):
    return {'id': check, 'status': 'skipped', 'measured': None, 'limit': None, 'detail': detail}


def within(value, low, high):
    return (low is None or value >= low) and (high is None or value <= high)


def analysis_size(width, height):
    return ANALYSIS_WIDTH, max(2, round(height * ANALYSIS_WIDTH / width / 2) * 2)


def unmasked(w, h, width, height, region):
    import numpy as np
    keep = np.ones((h, w), bool)
    if region:
        x, y, rw, rh = region
        sx, sy = w / width, h / height
        keep[max(0, int(y * sy) - 1):math.ceil((y + rh) * sy) + 1, max(0, int(x * sx) - 1):math.ceil((x + rw) * sx) + 1] = False
    return keep


def parse_storyboard(text):
    frames = []
    for line in text.splitlines():
        head = FRAME_HEAD.match(line)
        if head:
            frames.append({'number': int(head.group(1)), 'title': head.group(2).strip(' :—–-'), 'keys': {}})
        elif frames and (key := KEY_LINE.match(line)):
            frames[-1]['keys'].setdefault(key.group(1).lower(), key.group(2).strip())
    for frame in frames:
        seconds = re.match(r'\s*(\d+(?:\.\d+)?)', frame['keys'].get('duration', ''))
        frame['duration'] = float(seconds.group(1)) if seconds else None
    return frames


def still(path, w, h):
    import numpy as np
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-frames:v', '1', '-vf',
                        f'scale={w}:{h}:flags=area,format=gray', '-f', 'rawvideo', 'pipe:1'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(h, w).astype(np.int16)


def check_storyboard(video, root, contract):
    """Hold the plan to the same cadence the film is measured against later."""
    path = Path(video) / 'STORYBOARD.md'
    if not path.is_file():
        return [passed('storyboard-plan', False, detail='STORYBOARD.md is missing')]
    frames = parse_storyboard(path.read_text(encoding='utf-8'))
    if not frames:
        return [passed('storyboard-plan', False, detail='STORYBOARD.md has no "## Frame N" sections')]
    hold = contract['motion']['max_static_seconds']
    limit = contract['scene_count']
    out = [passed('scene-count', within(len(frames), limit['min'], limit['max']), len(frames), limit)]
    planned = sum(f['duration'] or 0 for f in frames)
    limit = contract['duration_seconds']
    out.append(passed('duration', all(f['duration'] for f in frames) and within(planned, limit['min'], limit['max']),
                      round(planned, 2), limit, 'Sum of the planned frame durations'))
    labels = [f['keys'].get('shot', '').lower() for f in frames]
    run = longest = 0
    for i, label in enumerate(labels):
        run = run + 1 if i and label == labels[i - 1] else 1
        longest = max(longest, run)
    limit = contract['storyboard']['max_same_shot_run']
    out.append(passed('shot-variety', all(labels) and longest <= limit, {'shots': labels, 'longest_run': longest}, limit,
                      'Every frame names its shot scale; a run of the same scale stays within the limit'))
    slow = {}
    for i, frame in enumerate(frames):
        starts = sorted(float(a) for a, _ in READ_WINDOW.findall(frame['keys'].get('reads', '')))
        end = frame['duration'] or 0
        allowed = hold + (FINAL_HOLD if i == len(frames) - 1 else 0) + .05
        gaps = [b - a for a, b in zip([0.0, *starts], [*starts, end])]
        if not starts or max(gaps[:-1], default=0) > hold + .05 or gaps[-1] > allowed:
            slow[frame['number']] = 'no timed reads' if not starts else f'{max(gaps):.1f}s with nothing new'
    out.append(passed('reads-cadence', not slow, slow, hold,
                      'Each read names a visible change and opens a window counted from the frame start'))
    boards = Path(video) / 'boards'
    width = contract['format']['width'] or int(root.get('data-width') or 1080)
    height = contract['format']['height'] or int(root.get('data-height') or 1920)
    w, h = analysis_size(width, height)
    keep = unmasked(w, h, width, height, contract['captions']['region'])

    def develops(files):
        return ((abs(still(files[-1], w, h) - still(files[0], w, h)) > 2 * PIXEL_DELTA) & keep).sum() >= contract['motion']['min_active_area'] * keep.sum()

    problems = {}
    hook = sorted((boards / 'poses').glob('hook-*.png'))
    if len(hook) < HOOK_POSES:
        problems['hook'] = f'{len(hook)} of {HOOK_POSES} poses'
    elif not develops(hook):
        problems['hook'] = 'frame 0 and the three-second pose are the same picture'
    for frame in frames:
        if (frame['duration'] or 0) > hold:
            poses = sorted((boards / 'poses').glob(f'{frame["number"]:02d}-*.png'))
            if len(poses) < 2:
                problems[frame['number']] = 'needs a start and an end pose'
            elif not develops(poses):
                problems[frame['number']] = 'start and end pose are the same picture'
    out.append(passed('poses', not problems, problems, {'hook': HOOK_POSES, 'frames_longer_than_seconds': hold},
                      'boards/poses holds hook-*.png and NN-*.png for every long frame'))
    stills = len(list((boards / 'stills').glob('*.png')))
    board_pngs = [p for p in [boards / 'storyboard.png', *sorted(boards.glob('storyboard-*.png'))] if p.is_file()]
    out.append(passed('storyboard-artifacts', stills >= len(frames) and (boards / 'storyboard.html').is_file()
                      and bool(board_pngs), {'stills': stills, 'frames': len(frames), 'board_pngs': len(board_pngs)},
                      detail='' if board_pngs else 'Requires boards/storyboard.png or multi-sheet boards/storyboard-*.png'))
    import importlib.util
    sb_spec = importlib.util.spec_from_file_location('storyboard_lint', Path(__file__).with_name('storyboard_lint.py'))
    sb_mod = importlib.util.module_from_spec(sb_spec)
    sb_spec.loader.exec_module(sb_mod)
    sb_lint = sb_mod.lint_storyboard(path, script_path=Path(video).parent / 'SCRIPT.md', strict_fields=False)
    out.append(passed('storyboard-craft', sb_lint['status'] == 'passed',
                      {'errors': sb_lint['errors'], 'warnings': sb_lint['warnings']},
                      'concrete staging, <=8w on-screen copy, script number sync, <3 consecutive pushes',
                      '; '.join(e['detail'] for e in sb_lint['errors'][:4])))
    return out


def _visible_source_texts(html_text):
    """Extract visible text chunks from composition HTML excluding script/style/defs and captured UI exemptions."""
    if 'data-allow-chrome' in html_text or 'data-ui="captured"' in html_text or "data-ui='captured'" in html_text:
        return []
    stripped = re.sub(r'<!--.*?-->', ' ', html_text, flags=re.S)
    stripped = re.sub(r'<(script|style|defs|desc|title)\b[^>]*>.*?</\1>', ' ', stripped, flags=re.S | re.I)
    chunks = [re.sub(r'\s+', ' ', m).strip() for m in re.findall(r'>([^<>]+)<', stripped)]
    return [c for c in chunks if c]


def check_sources(video, hosts):
    still_scenes = []
    slop_hits = []
    for host in hosts:
        if is_captions(host):
            continue
        scene_id = host.get('id') or host['data-composition-src']
        text = (Path(video) / host['data-composition-src']).read_text(encoding='utf-8')
        if 'data-no-timeline' in text and '<video' not in text:
            still_scenes.append(scene_id)
        for chunk in _visible_source_texts(text):
            if SLOP_COUNTER_RE.match(chunk):
                slop_hits.append(f'{scene_id}: counter "{chunk}"')
            elif SLOP_META_RE.search(chunk):
                slop_hits.append(f'{scene_id}: metadata "{chunk}"')
            elif SLOP_VIBE_RE.search(chunk):
                slop_hits.append(f'{scene_id}: vibe-ui "{chunk}"')
    out = [passed('scene-timelines', not still_scenes, still_scenes, 'every mounted scene animates or plays footage',
                  'These scenes are still poses marked data-no-timeline' if still_scenes else '')]
    out.append(passed('composition-slop', not slop_hits, slop_hits or 'clean', 'no page-chrome counters, BPM/FPS metadata or vibe-UI filler',
                      '; '.join(slop_hits[:6])))
    return out


def check_dom_lint(video, contract):
    path = Path(video) / 'verification' / 'dom-lint.json'
    required = bool(contract['craft']['dom_lint'])
    if not path.is_file():
        if required:
            return [passed('dom-lint', False, None, 'passed', 'Run dom_lint.py or pass --dom-lint to verify G5 anti-slop and readcheck')]
        return []
    report = read_json(path)
    current = composition_digest(video)
    if report.get('composition_sha256') != current:
        return [passed('dom-lint', False, report.get('composition_sha256'), current, 'dom-lint.json is stale: rerun dom_lint.py on the current composition')]
    g5_ok = report.get('g5_anti_slop', {}).get('status') == 'passed'
    read_ok = report.get('readcheck', {}).get('status') == 'passed'
    details = []
    for h in report.get('g5_anti_slop', {}).get('hits', [])[:4]:
        if h.get('severity') == 'FAIL':
            details.append(f"{h['scene']} {h['rule']}: {h['note']} ({h['text']})")
    for r in report.get('readcheck', {}).get('issues', [])[:4]:
        if r.get('severity') == 'FAIL':
            details.append(f"{r['scene']} readcheck: {r['reason']} ({r['text']})")
    return [passed('dom-lint', g5_ok and read_ok, {
        'g5_fails': report.get('g5_anti_slop', {}).get('fail_count', 0),
        'readcheck_fails': report.get('readcheck', {}).get('fail_count', 0),
    }, {'g5_fails': 0, 'readcheck_fails': 0}, '; '.join(details))]


def check_timing(root, timing, contract):
    duration = float(root['data-duration'])
    limit = contract['duration_seconds']
    out = [passed('duration', within(duration, limit['min'], limit['max']), round(duration, 3), limit)]
    if timing is None:
        note = 'timing.json is missing'
        return out + [passed('timing', False, detail=note) if contract['audio']['narration'] == 'use' else skipped('timing', note)]
    scenes, words = timing['scenes'], timing.get('words') or []
    limit = contract['scene_count']
    out.append(passed('scene-count', within(len(scenes), limit['min'], limit['max']), len(scenes), limit))
    limit = contract['narration']['words']
    out.append(passed('narration-words', within(len(words), limit['min'], limit['max']), len(words), limit))
    per_scene = {str(s.get('id', i + 1)): sum(s['start'] <= w['start'] < s['end'] for w in words)
                 for i, s in enumerate(scenes)}
    limit = contract['narration']['max_words_per_scene']
    out.append(passed('words-per-scene', limit is None or max(per_scene.values(), default=0) <= limit, per_scene, limit))
    hook = contract['hook']
    text = lambda w: str(w.get('text', w.get('word', '')))
    first_end = next((w['end'] for w in words if SENTENCE_END.search(text(w).strip())), None)
    if first_end is None:
        out.append(skipped('hook-first-sentence', 'Word timings carry no sentence punctuation'))
    else:
        out.append(passed('hook-first-sentence', first_end <= hook['first_sentence_max_seconds'], round(first_end, 2),
                          hook['first_sentence_max_seconds'], 'Seconds until the first spoken sentence ends'))
    markers = {m.lower() for m in hook['turn']['markers']}
    if markers and hook['turn']['max_seconds'] is not None:
        turn = next((w['start'] for w in words if re.sub(r'\W+', '', text(w).lower()) in markers), None)
        out.append(passed('hook-turn', turn is not None and turn <= hook['turn']['max_seconds'],
                          None if turn is None else round(turn, 2), hook['turn']['max_seconds'],
                          f'First spoken {"/".join(sorted(markers))}'))
    return out


def check_audio_roles(video, contract):
    wanted = {role: contract['audio'][role] for role in ('narration', 'bgm', 'sfx') if contract['audio'][role]}
    if not wanted:
        return skipped('audio-roles', 'The contract sets no audio roles')
    path = Path(video) / 'sound_design.json'
    if not path.is_file():
        return passed('audio-roles', False, limit=wanted, detail='sound_design.json is missing')
    actual = {role: read_json(path).get('decisions', {}).get(role, {}).get('mode') for role in wanted}
    return passed('audio-roles', actual == wanted, actual, wanted)


def check_review(video, judged, stage, contract=None):
    path = Path(video) / 'REVIEW.md'
    if not path.is_file():
        return [passed('review-record', False, detail='video/REVIEW.md is missing')]
    text = path.read_text(encoding='utf-8')

    def field(name):
        found = re.search(rf'^[-*\s]*[*`]*{name}[*`]*:[*`\s]*(.*?)[*`\s]*$', text, re.M)
        return found.group(1) if found and found.group(1) else None

    def first_word(name):
        return re.split(r'[\s,;(]', (field(name) or '').lower())[0]

    current = composition_digest(video)
    problems = []
    if field('composition_sha256') != current:
        problems.append('composition_sha256 differs from the current composition: review this version')
    if not field('weakest_shot'):
        problems.append('weakest_shot is missing')
    out = [passed('review-record', not problems, field('composition_sha256'), current, '; '.join(problems))]
    reviewer = first_word('independent_review')
    if reviewer == 'unavailable' and stage == 'verification':
        out.append({'id': 'independent-review', 'status': 'needs_human', 'measured': reviewer, 'limit': REVIEWERS,
                    'detail': 'No fresh-context reviewer: a human reviews the final preview before the delivery render'})
    else:
        out.append(passed('independent-review', reviewer in REVIEWERS, reviewer or None, REVIEWERS,
                          '' if reviewer in REVIEWERS else 'A reviewer other than the author reviews this version before delivery'))
    heard = first_word('listening')
    if heard == 'unavailable':
        out.append({'id': 'listening', 'status': 'unheard', 'measured': heard, 'limit': LISTENERS,
                    'detail': 'Nobody has heard this audio: say so at every checkpoint'})
    else:
        out.append(passed('listening', heard in LISTENERS, heard or None, [*LISTENERS, 'unavailable'],
                          '' if heard in LISTENERS else 'Record who listened to the take and the mix'))
    verdicts = {}
    for rule in judged:
        found = re.search(rf'^\s*[-*]\s*\[(pass|fail)\]\s*`?{re.escape(rule["id"])}`?(?![\w-])(.*)$', text, re.M | re.I)
        verdicts[rule['id']] = ('missing' if not found else 'no evidence' if len(found.group(2).strip(' :—–-')) < MIN_EVIDENCE
                                else found.group(1).lower())
    bad = {k: v for k, v in verdicts.items() if v != 'pass'}
    out.append(passed('judged-rules', not bad, bad or 'all pass', [r['id'] for r in judged]))
    open_p0 = re.findall(r'^\s*[-*]\s*P0\b.*\bopen\W*$', text, re.M | re.I)
    out.append(passed('open-p0', not open_p0, len(open_p0), 0))

    craft_cfg = (contract or {}).get('craft') or {}
    min_rubric = craft_cfg.get('rubric_min_score')
    require_wow = bool(craft_cfg.get('require_wow_fix'))
    rubric_scores = {}
    rubric_issues = {}
    for dim in JURY_DIMENSIONS:
        m = re.search(rf'^\s*[-*]\s*`?(?:rubric\.)?{dim}`?\s*:\s*(\d+(?:\.\d+)?)\s*/\s*10\b(.*)$', text, re.M | re.I)
        if m:
            score = float(m.group(1))
            evidence = m.group(2).strip(' :—–-·')
            rubric_scores[dim] = score
            if len(evidence) < MIN_EVIDENCE:
                rubric_issues[dim] = 'no evidence'
    if rubric_scores or min_rubric is not None or require_wow:
        floor = float(min_rubric) if min_rubric is not None else 7.0
        for dim in JURY_DIMENSIONS:
            if dim not in rubric_scores:
                rubric_issues[dim] = 'missing'
            elif rubric_scores[dim] < floor:
                rubric_issues[dim] = f'{rubric_scores[dim]}/10 < {floor}/10'
        wow = field('wow_upgrade')
        if (require_wow or any(s < 8.0 for s in rubric_scores.values())) and not (wow and len(wow.strip()) >= MIN_EVIDENCE):
            if require_wow:
                rubric_issues['wow_upgrade'] = 'missing concrete wow_upgrade fix'
        out.append(passed('jury-rubric', not rubric_issues, {'scores': rubric_scores, 'issues': rubric_issues},
                          {'dimensions': JURY_DIMENSIONS, 'min_score': floor, 'require_wow_fix': require_wow},
                          '; '.join(f'{k}: {v}' for k, v in rubric_issues.items())))
    return out


def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_format', '-show_streams', '-of', 'json', str(path)],
                       capture_output=True, text=True, encoding='utf-8', check=True)
    info = json.loads(r.stdout)
    video = next(s for s in info['streams'] if s['codec_type'] == 'video')
    num, den = video['r_frame_rate'].split('/')
    return {'width': int(video['width']), 'height': int(video['height']), 'fps': float(num) / float(den),
            'duration': float(info['format']['duration']),
            'has_audio': any(s['codec_type'] == 'audio' for s in info['streams'])}


def motion(path, info, scenes, region):
    """Sample the film with the caption region masked and measure how long each scene holds still.

    Streams frames incrementally in O(1) memory per active scene so long-form exports (10-30+ min)
    do not buffer thousands of frames in RAM.
    """
    import numpy as np
    w, h = analysis_size(info['width'], info['height'])
    keep = unmasked(w, h, info['width'], info['height'], region)
    keep_total = float(keep.sum())
    step = 1 / SAMPLE_FPS
    floor = MOVING_AREA * keep_total
    hold_from = info['duration'] - FINAL_HOLD

    def frames_differ(a, b):
        return int(((np.abs(b.astype(np.int16) - a.astype(np.int16)) > PIXEL_DELTA) & keep).sum()) >= floor

    scene_states = [
        {
            'id': str(scene.get('id', n + 1)),
            'start': scene['start'],
            'end': scene['end'],
            'limit_end': min(scene['end'], hold_from),
            'anchor_idx': None,
            'anchor_fr': None,
            'last_idx': None,
            'runs': [],
            'min_fr': None,
            'max_fr': None,
            'active_area': 0.0,
            'finalized': False,
        }
        for n, scene in enumerate(scenes)
    ]

    def finalize_scene(st):
        if st['finalized']:
            return
        if st['anchor_idx'] is None:
            st['runs'].append(0)
            st['active_area'] = 0.0
        else:
            st['runs'].append(st['last_idx'] - st['anchor_idx'])
            diff = st['max_fr'].astype(np.int16) - st['min_fr'].astype(np.int16)
            st['active_area'] = float(((diff > 2 * PIXEL_DELTA) & keep).sum() / keep_total)
        st['anchor_fr'] = None
        st['min_fr'] = None
        st['max_fr'] = None
        st['finalized'] = True

    first = None
    frame0 = None
    empty_run = longest_empty = 0
    tail = deque(maxlen=TAIL_WINDOW_SAMPLES)
    global_anchor = None
    last_global_motion_idx = 0
    total_frames = 0

    with subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(path), '-an', '-vf',
                           f'fps={SAMPLE_FPS},scale={w}:{h}:flags=area,format=gray', '-f', 'rawvideo', 'pipe:1'],
                          stdout=subprocess.PIPE) as proc:
        while len(chunk := proc.stdout.read(w * h)) == w * h:
            fr = np.frombuffer(chunk, np.uint8).reshape(h, w).copy()
            idx = total_frames
            t = idx * step
            total_frames += 1

            if idx == 0:
                frame0 = fr
                global_anchor = fr
            else:
                if first is None and frames_differ(frame0, fr):
                    first = round(t, 2)
                if frames_differ(global_anchor, fr):
                    global_anchor = fr
                    last_global_motion_idx = idx

            tail.append((idx, fr))

            vals = fr[keep]
            is_flat = vals.size > 0 and float(vals.std()) < 1.5 and int(vals.max() - vals.min()) < 8
            empty_run = empty_run + 1 if is_flat else 0
            longest_empty = max(longest_empty, empty_run)

            for st in scene_states:
                if st['finalized']:
                    continue
                if st['start'] <= t < st['limit_end']:
                    if st['anchor_idx'] is None:
                        st['anchor_idx'] = idx
                        st['anchor_fr'] = fr
                        st['last_idx'] = idx
                        st['min_fr'] = fr.copy()
                        st['max_fr'] = fr.copy()
                    else:
                        np.minimum(st['min_fr'], fr, out=st['min_fr'])
                        np.maximum(st['max_fr'], fr, out=st['max_fr'])
                        if frames_differ(st['anchor_fr'], fr):
                            st['runs'].append(idx - 1 - st['anchor_idx'])
                            st['anchor_idx'] = idx
                            st['anchor_fr'] = fr
                        st['last_idx'] = idx
                elif t >= st['limit_end']:
                    finalize_scene(st)

    if proc.returncode or total_frames < 2:
        raise ValueError(f'Could not decode frames from {path}')

    report = []
    for st in scene_states:
        finalize_scene(st)
        runs = st['runs']
        report.append({
            'id': st['id'],
            'start': round(st['start'], 2),
            'end': round(st['end'], 2),
            'longest_static_seconds': round(max(runs) * step, 1),
            'held_seconds': round(sum(r for r in runs if r * step >= 1) * step, 1),
            'active_area': round(st['active_area'], 4),
        })

    longest_empty_frames = round(longest_empty * info['fps'] / SAMPLE_FPS)

    # Measure trailing static end-hold duration (motionmaxxing G3)
    tail_list = list(tail)
    last_fr = tail_list[-1][1]
    trailing_samples = 0
    hit_change = False
    for i in range(len(tail_list) - 2, -1, -1):
        if frames_differ(tail_list[i][1], last_fr):
            hit_change = True
            break
        trailing_samples += 1
    if not hit_change and total_frames > len(tail_list):
        trailing_samples = max(trailing_samples, (total_frames - 1) - last_global_motion_idx)
    end_hold_seconds = round(trailing_samples * step, 2)

    return {
        'first_motion_seconds': first,
        'masked_share': round(float(1 - keep.mean()), 3),
        'longest_empty_frames': longest_empty_frames,
        'end_hold_seconds': end_hold_seconds,
        'scenes': report,
    }


def loudness(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-vn', '-af', 'loudnorm=print_format=json',
                        '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace', check=True)
    data = json.JSONDecoder().raw_decode(r.stderr[r.stderr.rfind('{'):])[0]
    return float(data['input_i']), float(data['input_tp'])


def fingerprint(film, region=None):
    """Measure any clip the way the gate measures a film: a reference, a motion preview, an export."""
    info = probe(film)
    measured = motion(film, info, [{'id': 'film', 'start': 0, 'end': info['duration']}], region)
    whole = measured['scenes'][0]
    out = {'file': Path(film).name, 'duration_seconds': round(info['duration'], 2), 'width': info['width'], 'height': info['height'],
           'fps': round(info['fps'], 3), 'first_motion_seconds': measured['first_motion_seconds'],
           'longest_static_seconds': whole['longest_static_seconds'],
           'held_share': round(whole['held_seconds'] / max(info['duration'] - FINAL_HOLD, 1e-9), 3),
           'caption_region_masked': bool(region)}
    if info['has_audio']:
        out['integrated_lufs'], out['true_peak_dbtp'] = loudness(film)
    return out


def check_film(film, root, hosts, timing, contract, stage):
    info = probe(film)
    # Only the delivery export is retimed; proofs play the composition at 1x.
    speed = contract['delivery']['speed'] if stage == 'export' else 1.0
    duration = float(root['data-duration']) / speed
    wanted = {k: v for k, v in contract['format'].items() if v is not None}
    actual = {'width': info['width'], 'height': info['height'], 'fps': round(info['fps'], 3)}
    problems = [f'{k} is {actual[k]}, contract says {v}' for k, v in wanted.items() if abs(actual[k] - v) > 1e-3]
    if abs(info['duration'] - duration) > 1 / info['fps'] + .05:
        problems.append(f'film runs {info["duration"]:.2f}s, composition at {speed:g}x {duration:.2f}s')
    out = [passed('film-format', not problems, {**actual, 'duration': round(info['duration'], 3)}, wanted, '; '.join(problems))]
    region = contract['captions']['region']
    if region is None and any(is_captions(h) for h in hosts):
        return out + [passed('motion-floor', False, detail='The film has a captions track: set captions.region so caption '
                             'changes stay out of the motion measurement')]
    scenes = (timing or {}).get('scenes') or [{'id': h.get('id'), 'start': float(h['data-start']),
                                             'end': float(h['data-start']) + float(h['data-duration'])}
                                            for h in hosts if not is_captions(h)] or [{'id': 'film', 'start': 0, 'end': duration * speed}]
    scenes = [{**s, 'start': s['start'] / speed, 'end': s['end'] / speed} for s in scenes]
    measured = motion(film, info, scenes, region)
    if measured['masked_share'] > MAX_MASKED:
        return out + [passed('motion-floor', False, measured['masked_share'], MAX_MASKED, 'captions.region hides too much of the frame')]
    limit = contract['motion']
    frozen = [s['id'] for s in measured['scenes'] if s['longest_static_seconds'] > limit['max_static_seconds']
              or s['active_area'] < limit['min_active_area']]
    out.append(passed('motion-floor', not frozen, measured['scenes'], limit,
                      f'Scenes holding still outside the caption region: {", ".join(frozen)}' if frozen else ''))
    first = measured['first_motion_seconds']
    out.append(passed('hook-motion', first is not None and first <= contract['hook']['first_motion_max_seconds'],
                      first, contract['hook']['first_motion_max_seconds'], 'Seconds until the picture first changes'))
    max_empty = limit['max_empty_frame_run']
    if max_empty is not None:
        out.append(passed('empty-frames', measured['longest_empty_frames'] <= max_empty,
                          measured['longest_empty_frames'], max_empty,
                          'Consecutive flat/blank frames outside caption region (motionmaxxing G2)'))
    max_end_hold = limit['max_end_hold_seconds']
    if max_end_hold is not None and not frozen:
        out.append(passed('end-hold', measured['end_hold_seconds'] <= max_end_hold,
                          measured['end_hold_seconds'], max_end_hold,
                          'Trailing unchanged end-card hold in seconds (motionmaxxing G3)'))
    if stage == 'export':
        if not info['has_audio']:
            out.append(passed('loudness', contract['audio']['narration'] == 'none', detail='The export has no audio stream'))
        else:
            integrated, peak = loudness(film)
            lufs = contract['audio']['loudness_lufs']
            ok = within(integrated, lufs['min'], lufs['max']) and peak <= contract['audio']['true_peak_max_dbtp']
            out.append(passed('loudness', ok, {'integrated_lufs': integrated, 'true_peak_dbtp': peak},
                              {**lufs, 'true_peak_max_dbtp': contract['audio']['true_peak_max_dbtp']}))
    return out


def _load_sibling_module(name):
    import importlib.util
    spec = importlib.util.spec_from_file_location(name, Path(__file__).with_name(f'{name}.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def gate(production, stage, film=None, dom_lint=False):
    production = Path(production).resolve()
    video = production / 'video'
    contract, judged, overrides, contract_sha = load_contract(production)
    verdict = {'stage': stage, 'production': production.name, 'contract_sha256': contract_sha}

    if stage == 'script':
        s_mod = _load_sibling_module('script_lint')
        s_res = s_mod.lint_production_script(production, contract)
        checks = s_res['checks']
        verdict.update(
            lang=s_res.get('lang'),
            total_words=s_res.get('total_words'),
            hook=s_res.get('hook'),
            story_loop=s_res.get('story_loop'),
            warnings=s_res.get('warnings', []),
        )
        out = production / 'verification' / 'quality-gate-script.json'
    elif stage == 'package':
        p_mod = _load_sibling_module('package_lint')
        p_res = p_mod.lint_production_package(production, contract)
        checks = p_res['checks']
        verdict.update(
            platforms=p_res.get('platforms'),
            title=p_res.get('title'),
            chapters=p_res.get('chapters'),
            search_test=p_res.get('search_test'),
            warnings=p_res.get('warnings', []),
        )
        out = (video / 'verification' / 'quality-gate-package.json') if (video / 'index.html').is_file() else (production / 'verification' / 'quality-gate-package.json')
    else:
        parsed = load_root(video)
        if stage == 'storyboard':
            checks = check_storyboard(video, parsed.root, contract)
        else:
            if stage == 'export' and not film:
                raise ValueError('--stage export needs --film pointing at the delivered file')
            film = Path(film).resolve() if film else video / 'verification' / 'proof.mp4'
            if not film.is_file():
                raise ValueError(f'No film to measure at {film}: render a draft proof or pass --film')
            if dom_lint:
                _load_sibling_module('dom_lint').lint_production_dom(production)
            timing = load_timing(video)
            checks = [*check_sources(video, parsed.hosts), *check_dom_lint(video, contract),
                      *check_timing(parsed.root, timing, contract),
                      check_audio_roles(video, contract), *check_review(video, judged, stage, contract),
                      *check_film(film, parsed.root, parsed.hosts, timing, contract, stage)]
            verdict.update(composition_sha256=composition_digest(video), film={
                'path': film.relative_to(production).as_posix() if film.is_relative_to(production) else str(film), 'sha256': digest(film)})
        out = video / 'verification' / f'quality-gate-{stage}.json'

    for check in checks:
        if check['status'] == 'failed' and check['id'] in overrides:
            check.update(status='overridden', override=overrides[check['id']])
    states = {c['status'] for c in checks}
    status = 'failed' if 'failed' in states else 'needs_human_review' if 'needs_human' in states else 'passed'
    verdict = {'status': status, **verdict, 'disclose': [c for c in checks if c['status'] in DISCLOSED], 'checks': checks}
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(verdict, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return verdict


def voice_history(root, voice):
    """Speaking rate and film/narration ratio from every production recorded with this voice."""
    rates, ratios = [], []
    for meta_path in sorted((Path(root) / 'productions').glob('*/video/audio_meta.json')):
        try:
            meta = read_json(meta_path)
            take = meta['voices'][0]
            if meta.get('voice_id') != voice or not take.get('words') or not take.get('duration_s'):
                continue
            ratio = float(load_root(meta_path.parent).root['data-duration']) / take['duration_s']
        except (KeyError, IndexError, TypeError, ValueError, OSError):
            continue
        rates.append(len(take['words']) / take['duration_s'])
        ratios.append(ratio)
    return rates, ratios


def budget(root, words, voice, production=None):
    rates, ratios = voice_history(root, voice)
    if not rates:
        raise ValueError(f'No measured narration for voice {voice}: budget again after its first take')
    rate, ratio = statistics.median(rates), statistics.median(ratios)
    out = {'voice': voice, 'productions_measured': len(rates), 'words_per_second': round(rate, 2), 'words': words,
           'narration_seconds': round(words / rate, 1), 'film_seconds': round(words / rate * ratio, 1)}
    if production:
        limit = load_contract(production)[0]['duration_seconds']
        out.update(duration_seconds=limit, fits=within(out['film_seconds'], limit['min'], limit['max']),
                   words_for_range=[None if v is None else round(v / ratio * rate) for v in (limit['min'], limit['max'])])
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--production', type=Path, help='productions/<slug>')
    parser.add_argument('--stage', choices=STAGES, help='Gate the script, storyboard plan, assembled film (draft proof), delivery export, or content package')
    parser.add_argument('--film', type=Path, help='Film to measure; defaults to video/verification/proof.mp4')
    parser.add_argument('--dom-lint', action='store_true', help='Run headless Playwright G5 anti-slop and readcheck DOM lint before gating')
    parser.add_argument('--digest', action='store_true', help='Print the composition hash a review record cites')
    parser.add_argument('--contract', type=Path, metavar='DIR', help='Validate DIR/CONTRACT.json (board or production) and print the effective rules')
    parser.add_argument('--fingerprint', type=Path, metavar='CLIP', help='Measure a reference clip, motion preview or export')
    parser.add_argument('--caption-region', metavar='X,Y,W,H', help='Caption region to mask for --fingerprint, in the clip\'s pixels')
    parser.add_argument('--budget', type=int, metavar='WORDS', help='Predict runtime for a spoken word count')
    parser.add_argument('--voice', help='Voice ID for --budget')
    parser.add_argument('--project-root', type=Path, default=Path(__file__).resolve().parents[4])
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding='utf-8')
    try:
        if args.budget is not None:
            if not args.voice:
                parser.error('--budget needs --voice')
            print(json.dumps(budget(args.project_root, args.budget, args.voice, args.production), indent=2))
        elif args.fingerprint:
            region = [float(n) for n in args.caption_region.split(',')] if args.caption_region else None
            if region is not None and len(region) != 4:
                parser.error('--caption-region takes X,Y,W,H')
            print(json.dumps(fingerprint(args.fingerprint, region), ensure_ascii=False, indent=2))
        elif args.contract:
            contract, judged, overrides, sha = load_contract(args.contract)
            print(json.dumps({'sha256': sha, **contract, 'judged': judged, 'overrides': sorted(overrides)},
                             ensure_ascii=False, indent=2))
        elif args.digest and args.production:
            print(composition_digest(args.production / 'video'))
        elif args.stage and args.production:
            verdict = gate(args.production, args.stage, args.film, dom_lint=args.dom_lint)
            print(json.dumps({k: verdict[k] for k in ('status', 'stage', 'disclose')}, ensure_ascii=False, indent=2))
            sys.exit({'passed': 0, 'failed': 1, 'needs_human_review': 2}[verdict['status']])
        else:
            parser.error('Use --production with --stage or --digest, --contract DIR, --fingerprint CLIP, or --budget with --voice')
    except (ValueError, OSError, subprocess.CalledProcessError) as error:
        print(f'episode_qa: {error}', file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
