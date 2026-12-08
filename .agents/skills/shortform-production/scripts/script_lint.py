#!/usr/bin/env python3
"""script_lint.py - bilingual (id + en), multi-platform hook & script pre-TTS linter.

Scores hooks with a 5-property weakest-link panel (60% mean + 40% min), classifies against
references/hook-formulas.json, checks Spoken Hook <-> On-Screen Frame 0 non-duplication and
Working Title <-> Hook promise alignment, and lints full SCRIPT.md files against CONTRACT.json
voice guardrails, word budgets, scene density, and anti-throat-clearing rules.

NOTE: Heuristic scores catch structural red flags and weak drafts early; they are NOT a
virality predictor. Treat a low score as a reason to revise, never a high score as a promise.

Examples:
    python script_lint.py --hook "Bukan kurang oksigen — ini penyebab lele stres siang hari."
    python script_lint.py --hooks-file candidates.txt --title "Kolam Lele Tanpa Bau"
    python script_lint.py --production productions/apartemen-kepiting-bakau-halaman --json
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import sys
from typing import Any

HERE = Path(__file__).resolve().parent
FORMULAS_PATH = HERE.parent / 'references' / 'hook-formulas.json'

ID_MARKERS = {
    'yang', 'dan', 'di', 'ke', 'dari', 'kamu', 'kalo', 'kalau', 'ini', 'itu', 'tidak', 'nggak',
    'gak', 'ga', 'sudah', 'udah', 'bisa', 'tapi', 'bikin', 'untuk', 'dengan', 'pada', 'atau',
    'jadi', 'biar', 'buat', 'kenapa', 'mengapa', 'lo', 'gua', 'gue', 'kalian', 'padahal',
    'ternyata', 'halaman', 'air', 'rumah', 'orang', 'cara',
}
EN_MARKERS = {
    'the', 'and', 'to', 'of', 'in', 'you', 'your', 'is', 'are', 'that', 'this', 'with', 'for',
    'but', 'why', 'how', 'what', 'from', 'they', 'when', 'not', 'if', 'have', 'was', 'were',
    'actually', 'because', 'here', 'without',
}

STOPWORDS_ID = {
    'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 'dengan', 'pada', 'atau', 'adalah',
    'jadi', 'sudah', 'udah', 'akan', 'juga', 'bisa', 'dapat', 'dalam', 'oleh', 'sebagai', 'para',
    'satu', 'ada', 'lagi', 'lebih', 'masih', 'kalau', 'kalo', 'kamu', 'lo', 'gua', 'gue', 'anda',
    'kita', 'kami', 'mereka', 'dia', 'nya', 'pun', 'saja', 'aja', 'cuma', 'hanya', 'buat', 'biar',
    'agar', 'supaya', 'saat', 'pas', 'ketika', 'lalu', 'terus', 'kemudian', 'habis',
    'setelah', 'begitu', 'tapi', 'tetapi', 'namun', 'padahal', 'ternyata', 'karena', 'sebab',
}
STOPWORDS_EN = {
    'the', 'a', 'an', 'of', 'for', 'to', 'in', 'on', 'at', 'by', 'and', 'or', 'is', 'are', 'was',
    'were', 'be', 'been', 'being', 'with', 'your', 'you', 'my', 'i', 'me', 'we', 'our', 'they',
    'them', 'their', 'this', 'that', 'these', 'those', 'it', 'its', 'as', 'from', 'into', 'about',
    'if', 'then', 'than', 'so', 'just', 'here', 'there', 'when', 'where', 'while', 'but', 'yet',
    'how', 'what', 'why', 'who', 'which', 'do', 'does', 'did', 'can', 'could', 'will', 'would',
    'have', 'has', 'had', 'not', 'no', 'all', 'one', 'out', 'up', 'down', 'more', 'most', 'very',
}
ALL_STOPWORDS = STOPWORDS_ID | STOPWORDS_EN

VAGUE_EN = {
    'amazing', 'incredible', 'insane', 'crazy', 'huge', 'massive', 'game-changer', 'gamechanger',
    'secret', 'powerful', 'ultimate', 'revolutionary', 'mind-blowing', 'mindblowing', 'unbelievable',
    'epic', 'magical', 'guaranteed', 'hack', 'hacks', 'viral',
}
VAGUE_ID = {
    'luar biasa', 'mencengangkan', 'tergila', 'dahsyat', 'ajaib', 'rahasia besar', 'wajib tahu',
    'auto cuan', 'pasti cuan', 'pasti untung', 'pasti viral', 'dijamin berhasil', 'super ampuh',
    'game changer', 'mind blowing', 'anti gagal', 'rahasia sukses',
}
VAGUE_ID_SINGLE = {'dahsyat', 'ajaib', 'mencengangkan', 'tergila', 'viral', 'rahasia'}

FILLER_WORDS = {
    'basically', 'literally', 'actually', 'really', 'very', 'guys', 'hey', 'welcome', 'today',
    'video', 'subscribe', 'channel', 'halo', 'hai', 'teman-teman', 'sobat', 'guys', 'oke',
    'baiklah', 'selamat', 'datang',
}

THROAT_CLEARING_RE = re.compile(
    r'(?:'
    r'\b(?:hey|hi|hello)\s+(?:guys|everyone|everybody|friends|welcome)\b'
    r'|\bwelcome\s+back\s+to\s+(?:my|our|the)\s+(?:channel|video|show)\b'
    r'|\bin\s+today(?:\'s|s)\s+video\b'
    r'|\bbefore\s+we\s+(?:get\s+started|begin|jump\s+in|dive\s+in)\b'
    r'|\bmake\s+sure\s+(?:you\s+)?(?:like|subscribe|follow)\b'
    r'|\b(?:halo|hai)\s+(?:guys|semuanya|teman-teman|sobat|sahabat)\b'
    r'|\bselamat\s+datang\s+(?:kembali\s+)?di\s+(?:channel|kanal|video)\b'
    r'|\bdi\s+video\s+kali\s+ini\b'
    r'|\bpada\s+kesempatan\s+kali\s+ini\b'
    r'|\bsebelum\s+kita\s+(?:mulai|lanjut|bahas)\b'
    r'|\bjangan\s+lupa\s+(?:untuk\s+)?(?:like|subscribe|follow|komentar|share)\b'
    r')',
    re.I,
)

SELF_ANSWERING_EN_RE = re.compile(r'\b(?:because|so that|which means|therefore|since it is)\b', re.I)
SELF_ANSWERING_ID_RE = re.compile(r'\b(?:karena|dikarenakan|sebab|artinya|makanya|oleh karena itu)\b', re.I)

CONCRETE_RE = re.compile(
    r'(?:'
    r'\brp\.?\s?\d[\d.,]*'
    r'|\$\s?\d[\d.,]*'
    r'|\b\d+(?:[.,]\d+)?\s?(?:%|persen|percent|kg|gr|gram|grams|cm|mm|m|meter|liter|l|ml|ppt|x|k|m|rb|ribu|juta|miliar|detik|menit|jam|hari|minggu|bulan|tahun|ekor|orang|ons|seconds?|minutes?|hours?|days?|weeks?|months?|years?)\b'
    r'|\b\d{1,2}:\d{2}\s?(?:a\.?m\.?|p\.?m\.?|wib|wita|wit)?\b'
    r'|\b(?:1\d{3}|20\d{2})\b'
    r'|\b\d+\b'
    r')',
    re.I,
)

YOU_EN_RE = re.compile(r'\b(?:you|your|you\'re|youre|yourself)\b', re.I)
YOU_ID_RE = re.compile(r'\b(?:kamu|kau|mu|lo|lu|kalian|anda)\b|\b[a-z]+mu\b', re.I)

STAKE_EN_RE = re.compile(
    r'\b(?:lose|lost|wasting|waste|quit|fail|failed|fails|broke|broken|cost|costs|risk|before|'
    r'stop|never|die|dies|dying|dead|collapse|collapsed|fell|wrong|mistake|trap|scam|stolen|'
    r'missing|buffer|buffering|slow|drain|leaking|leak|but|yet|however|instead|except|without|'
    r'danger|warning|fracture|fractured|vanished|siege|shattered|destroyed|crushed|halted|overturned|'
    r'penalty|fine|owe|owes|debt|delay|interest|hurt|hurts)\b',
    re.I,
)
STAKE_ID_RE = re.compile(
    r'\b(?:rugi|gagal|mati|bocor|bau|kabur|stres|hilang|lemas|pecah|kering|surut|bahaya|ancaman|'
    r'jebakan|penipuan|salah|keliru|rusak|keruh|beracun|menyumbat|sumbat|anjlok|runtuh|kalah|'
    r'jatuh|stop|berhenti|jangan|bukan|tapi|tetapi|namun|padahal|ternyata|malah|justru|tanpa|'
    r'megap-megap|jepit|menggigit|panas|kepanasan|dingin|boros|mahal|lambat|lemot|'
    r'denda|telat|risiko|bunga|utang|tagihan|susut)\b',
    re.I,
)

CURIOSITY_EN_RE = re.compile(
    r'\b(?:why|how|what|which|when|until|before|but|yet|however|nobody|almost|except|only|'
    r'actually|hidden|real|instead|suddenly|still|never|without|turns out)\b',
    re.I,
)
CURIOSITY_ID_RE = re.compile(
    r'\b(?:kenapa|mengapa|gimana|bagaimana|apa|apakah|siapa|mana|sampai|sebelum|tapi|tetapi|'
    r'namun|padahal|ternyata|jarang|belum|bukan|cuma|hanya|satu|justru|malah|tiba-tiba|tanpa|'
    r'tersembunyi|bedanya|nyatanya)\b',
    re.I,
)

REHOOK_EN_RE = re.compile(
    r'(?:'
    r'\b(?:but|yet|however|except|instead|until|wait|worse|suddenly)\b'
    r'|\b(?:turns out|the catch|the problem is|even worse|even more|not so fast|'
    r'that(?:\'s| is) only half|here(?:\'s| is) the twist|what happens next|'
    r'remember (?:that|this)|comes back in|in step \d+|in the next)\b'
    r')',
    re.I,
)
REHOOK_ID_RE = re.compile(
    r'(?:'
    r'\b(?:tapi|tetapi|namun|padahal|ternyata|masalahnya|anehnya|justru|malah|giliran|'
    r'celakanya|sayangnya|tiba-tiba)\b'
    r'|\b(?:tunggu dulu|belum selesai|bukan cuma itu|lebih parahnya|yang lebih mengejutkan|'
    r'itu baru|ingat (?:bagian|detail|kartu|angka|tanda) ini|nanti (?:kembali|muncul)|'
    r'di tahap berikutnya|di langkah berikutnya|gara-gara itu)\b'
    r')',
    re.I,
)

HEAD_FAKE_EN_RE = re.compile(
    r'(?:'
    r'\b(?:you|most people|everyone)\s+(?:think|assume|expect|believe)\b'
    r'|\bit\s+(?:looks|seems|sounds)\s+like\b'
    r'|\bthe\s+(?:bigger|real|actual|true)\s+(?:risk|threat|cost|problem|culprit|reason)\s+is\b'
    r'|\b(?:turns out|on the contrary|the opposite)\b'
    r')',
    re.I,
)
HEAD_FAKE_ID_RE = re.compile(
    r'(?:'
    r'\b(?:kamu|lo|anda|kita|banyak orang|kebanyakan orang|siapa pun(?:\s+pasti)?)\s+(?:kira|mengira|pikir|sangka)\b'
    r'|\b(?:kelihatannya|terlihat seperti|sepintas|sekilas)\b'
    r'|\b(?:risiko|masalah|bahaya|penyebab)\s+(?:terbesarnya|sebenarnya|utamanya)\s+(?:justru|adalah|bukan)\b'
    r'|\b(?:padahal|ternyata|nyatanya|sebaliknya)\b'
    r')',
    re.I,
)

URGENCY_CLOCK_EN_RE = re.compile(
    r'(?:'
    r'\b(?:every|each|per)\s+(?:second|minute|hour|day|week|month|year|cycle)\b'
    r'|\bwithin\s+\d+\s+(?:seconds?|minutes?|hours?|days?|weeks?|months?)\b'
    r'|\b(?:the longer you wait|before it(?:\'s| is) too late|compounds?|up to a quarter)\b'
    r')',
    re.I,
)
URGENCY_CLOCK_ID_RE = re.compile(
    r'(?:'
    r'\b(?:tiap|setiap|per)\s+(?:detik|menit|jam|hari|minggu|bulan|tahun|siklus)\b'
    r'|\bdalam\s+\d+\s+(?:detik|menit|jam|hari|minggu|bulan)\b'
    r'|\b(?:makin lama|sebelum terlambat|terus bertambah|terus naik|besok paginya)\b'
    r')',
    re.I,
)

PROOF_EN_RE = re.compile(
    r'(?:'
    r'\b(?:according to|study|journal|published in|report|survey|dataset|official|source|'
    r'irs|ftc|cdc|who|fda|nasa|noaa|university|fMRI|measurement|measured|experiment|trial|receipt)\b'
    r'|\b(?:two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|hundred|thousand|million|billion|quarter|half)\s+'
    r'(?:percent|times|x|days?|weeks?|months?|years?|hours?|minutes?|seconds?|miles?|kilometers?|meters?|pounds?|kilograms?|grams?|dollars?|people|troops)\b'
    r')',
    re.I,
)
PROOF_ID_RE = re.compile(
    r'(?:'
    r'\b(?:menurut|riset|studi|penelitian|jurnal|survei|data|resmi|sumber|'
    r'bps|bmkg|bpom|kkp|kemenkeu|djp|ftc|who|universitas|pengukuran|diukur|uji coba|bukti)\b'
    r'|\b(?:dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh|belas|puluh|ratus|ribu|juta|miliar|setengah|seperempat)\s+'
    r'(?:persen|kali|kilo|kilogram|gram|liter|meter|senti|milimeter|ppt|rupiah|hari|minggu|bulan|tahun|jam|menit|detik|ekor|orang|unit)\b'
    r')',
    re.I,
)

CTA_GROUPS = {
    'like': re.compile(r'\b(?:like|jempol|tap love|pencet like)\b', re.I),
    'subscribe_follow': re.compile(r'\b(?:subscribe|follow|ikuti akun|subrek)\b', re.I),
    'comment': re.compile(r'\b(?:comment|komentar|tulis di kolom|drop a comment)\b', re.I),
    'share': re.compile(r'\b(?:share|bagikan|kirim ke)\b', re.I),
    'save': re.compile(r'\b(?:save this|bookmark|simpan video|save video)\b', re.I),
    'link': re.compile(r'\b(?:link in bio|klik link|cek keranjang|check the link)\b', re.I),
}

ABBREV_END_RE = re.compile(r'\b(?:dr|mr|mrs|ms|prof|no|st|vs|rp|u\.s|u\.k|pt|cv|jl)\.$', re.I)

FIX_GUIDE = {
    'SPECIFICITY': 'Swap vague adjectives/filler for a concrete number, named object, date, or observable physical detail.',
    'ADDRESS': 'Ground the viewer directly ("kamu"/"you") or anchor the focal actor/time/place inside the first 6 words.',
    'STAKES': 'Name the tangible cost, failure, contradiction, or observable tension so the viewer has a reason to stay.',
    'CURIOSITY': 'Keep the causal gap open in sentence 1 — cut the clause that explains "because/karena..." too early.',
    'BREVITY': 'Trim sentence 1 to fit the contract hook window (typically 8-20 words / <= first_sentence_max_seconds).',
}

_FORMULAS_CACHE: dict[str, Any] | None = None


def load_formula_bank() -> dict[str, Any]:
    global _FORMULAS_CACHE
    if _FORMULAS_CACHE is None:
        _FORMULAS_CACHE = json.loads(FORMULAS_PATH.read_text(encoding='utf-8-sig'))
    return _FORMULAS_CACHE


def tokenize(text: str) -> list[str]:
    return re.findall(r"[a-zA-Z0-9\u00C0-\u024F'%$]+(?:-[a-zA-Z0-9\u00C0-\u024F]+)*", text.lower())


def content_tokens(text: str) -> set[str]:
    out = set()
    for tok in tokenize(text):
        clean = tok.strip("'%$-")
        if len(clean) >= 2 and clean not in ALL_STOPWORDS:
            out.add(clean)
    return out


def detect_lang(text: str, hint: str | None = None) -> str:
    if hint in ('id', 'en'):
        return hint
    if hint:
        low = str(hint).lower()
        if low.startswith('id') or 'indones' in low:
            return 'id'
        if low.startswith('en') or 'english' in low:
            return 'en'
    toks = tokenize(text)
    if not toks:
        return 'id'
    id_hits = sum(1 for t in toks if t in ID_MARKERS)
    en_hits = sum(1 for t in toks if t in EN_MARKERS)
    return 'en' if en_hits > id_hits else 'id'


def extract_first_sentence(text: str) -> str:
    clean = re.sub(r'\s+', ' ', text.strip())
    if not clean:
        return ''
    # Walk punctuation boundaries, skipping decimal numbers (1.5, Rp90.000) and abbreviations.
    for m in re.finditer(r'[.!?…]+(?=["\'”’)\]]*(?:\s+|$))', clean):
        end = m.end()
        punct = m.group(0)
        if punct == '.':
            before = clean[:m.start()]
            after = clean[end:]
            if before and before[-1].isdigit() and after and after[0].isdigit():
                continue
            if ABBREV_END_RE.search(clean[:m.end()]):
                continue
        return clean[:end].strip()
    return clean


def classify_formula(text: str, lang: str = 'auto') -> dict[str, Any]:
    """Match a hook or title against references/hook-formulas.json (heuristic structural label)."""
    bank = load_formula_bank()
    resolved = detect_lang(text, None if lang == 'auto' else lang)
    best: dict[str, Any] | None = None
    best_hits = 0
    best_order = 999

    for idx, f in enumerate(bank.get('formulas', [])):
        primary = f.get(f'match_{resolved}', [])
        secondary = f.get('match_en' if resolved == 'id' else 'match_id', [])
        hits = sum(1 for p in primary if re.search(p, text, re.I))
        # Allow cross-language matches (e.g., "vs", "POV:", percentages) at lower tie-break weight
        sec_hits = sum(1 for p in secondary if re.search(p, text, re.I))
        total = hits * 2 + sec_hits
        if total > best_hits or (total == best_hits and total > 0 and idx < best_order):
            best = f
            best_hits = total
            best_order = idx

    if not best:
        return {
            'id': 'unclassified',
            'name': 'Unclassified',
            'layer': None,
            'fails_when': 'No known hook structure matched — verify this is an active hook and not a flat summary.',
            'matched_patterns': 0,
        }
    return {
        'id': best['id'],
        'name': best['name'],
        'layer': best.get('layer'),
        'fails_when': best.get('fails_when', ''),
        'matched_patterns': best_hits,
    }


def _find_vague_hits(text: str, lang: str) -> list[str]:
    low = text.lower()
    toks = set(tokenize(text))
    hits: list[str] = []
    for phrase in VAGUE_ID:
        if re.search(rf'\b{re.escape(phrase)}\b', low):
            hits.append(phrase)
    for w in VAGUE_ID_SINGLE:
        if w in toks and not any(w in h for h in hits):
            hits.append(w)
    for w in VAGUE_EN:
        if w in toks or (('-' in w or ' ' in w) and re.search(rf'\b{re.escape(w)}\b', low)):
            hits.append(w)
    return sorted(set(hits))


def _find_phrase_hits(text: str, phrases: list[str]) -> list[str]:
    low = text.lower()
    found = []
    for p in phrases or []:
        needle = str(p).strip()
        if not needle:
            continue
        if re.search(rf'(?<!\w){re.escape(needle.lower())}(?!\w)', low):
            found.append(needle)
    return found


def _specificity_score(text: str, lang: str) -> tuple[int, list[str]]:
    toks = tokenize(text)
    if not toks:
        return 0, []
    nums = len(CONCRETE_RE.findall(text))
    vague = _find_vague_hits(text, lang)
    filler = sum(1 for w in toks if w in FILLER_WORDS)
    raw_words = text.split()
    proper_nouns = sum(1 for w in raw_words[1:] if len(w) > 1 and w[:1].isupper() and not w.isupper())
    c_tokens = content_tokens(text)
    # Grounded concrete vocabulary (at least 4 content words without vague hype) earns a solid floor.
    lexical_grounding = min(22, len(c_tokens) * 3)
    score = 38 + lexical_grounding + min(34, nums * 18) + min(14, proper_nouns * 6) - len(vague) * 18 - filler * 8
    return max(0, min(100, score)), vague


def _address_score(text: str, lang: str, address_mode: str) -> tuple[int, str]:
    you_re = YOU_ID_RE if lang == 'id' else YOU_EN_RE
    any_you = YOU_ID_RE.search(text) or YOU_EN_RE.search(text)
    mode = address_mode
    if mode not in ('direct', 'narrative'):
        # Auto: direct if viewer pronoun appears, or narrative if third-person historical/observational opening.
        if any_you:
            mode = 'direct'
        elif re.match(r'^\s*(?:in|by|on|pada|di|sejak|sebuah|a|an|the)\s+(?:\d{3,4}|[A-Z])', text):
            mode = 'narrative'
        else:
            mode = 'direct'

    first_six = ' '.join(text.split()[:6])
    if mode == 'direct':
        n = len(you_re.findall(text))
        early = 30 if you_re.search(first_six) else 0
        # Slight credit for cross-language pronoun if bilingual
        if n == 0 and any_you:
            n = 1
        score = 28 + min(42, n * 22) + early
        return max(0, min(100, score)), mode

    # Narrative / 3rd-person documentary mode: reward concrete subject/actor/date/place in first 6 words.
    early_concrete = 24 if CONCRETE_RE.search(first_six) else 0
    early_content = len(content_tokens(first_six))
    early_named = 16 if any(w[:1].isupper() for w in first_six.split()[1:] if len(w) > 1) else 0
    throat = -35 if THROAT_CLEARING_RE.search(text) else 0
    score = 34 + min(32, early_content * 10) + early_concrete + early_named + throat
    return max(0, min(100, score)), mode


def _stakes_score(text: str, lang: str) -> int:
    stake_re = STAKE_ID_RE if lang == 'id' else STAKE_EN_RE
    hits = len(stake_re.findall(text))
    # Cross-check secondary regex in case of mixed-language terms (e.g. "stres", "stop")
    alt_re = STAKE_EN_RE if lang == 'id' else STAKE_ID_RE
    hits += min(1, len(alt_re.findall(text))) if hits == 0 else 0
    bonus = 14 if CONCRETE_RE.search(text) else 0
    return max(0, min(100, 24 + min(62, hits * 24) + bonus))


def _curiosity_score(text: str, lang: str) -> tuple[int, bool]:
    first = extract_first_sentence(text)
    cur_re = CURIOSITY_ID_RE if lang == 'id' else CURIOSITY_EN_RE
    stake_re = STAKE_ID_RE if lang == 'id' else STAKE_EN_RE
    self_re = SELF_ANSWERING_ID_RE if lang == 'id' else SELF_ANSWERING_EN_RE
    hits = len(cur_re.findall(text))
    q_bonus = 18 if text.strip().endswith('?') or first.endswith('?') else 0
    # Unexplained contrast turn ("... . Tapi/But <observable shortfall>" without "because/karena")
    # or an explicit Head Fake expectation flip ("You think X — the bigger risk is Y") opens a strong causal loop.
    hinge_re = re.compile(r'\b(?:tapi|tetapi|namun|padahal|ternyata|but|yet|however)\b', re.I)
    turn_m = hinge_re.search(text)
    unexplained_turn = bool(turn_m and stake_re.search(text[turn_m.end():]) and not self_re.search(text[turn_m.start():]))
    head_fake_open = bool(_has_head_fake_cue(text, lang) and not self_re.search(text))
    turn_bonus = 22 if (unexplained_turn or head_fake_open) else 0
    self_answered = bool(self_re.search(first))
    penalty = -26 if self_answered else 0
    score = 26 + min(56, hits * 18) + q_bonus + turn_bonus + penalty
    return max(0, min(100, score)), self_answered


def _brevity_score(
    text: str,
    format_kind: str = 'short',
    first_sentence_max_seconds: float | None = None,
    wps: float = 2.4,
) -> tuple[int, dict[str, Any]]:
    toks = tokenize(text)
    first = extract_first_sentence(text)
    first_words = len(tokenize(first))
    total_words = len(toks)
    if total_words == 0:
        return 0, {'total_words': 0, 'first_sentence_words': 0, 'est_first_sentence_s': 0.0}

    pace = max(1.0, float(wps or 2.4))
    est_first_s = round(first_words / pace, 2)
    est_total_s = round(total_words / pace, 2)

    cap_s = first_sentence_max_seconds
    if cap_s is None:
        cap_s = 7.0 if format_kind == 'long' else 5.0

    max_first_words = max(12, round(cap_s * pace))
    min_words = 6 if format_kind == 'short' else 8
    max_total_words = max(28 if format_kind == 'short' else 42, round((cap_s + 5.0) * pace))

    score = 100
    if total_words < min_words:
        score -= (min_words - total_words) * 12
    if first_words > max_first_words:
        score -= (first_words - max_first_words) * 7
    if total_words > max_total_words:
        score -= (total_words - max_total_words) * 4

    meta = {
        'total_words': total_words,
        'first_sentence_words': first_words,
        'est_first_sentence_s': est_first_s,
        'est_total_s': est_total_s,
        'first_sentence_max_seconds': cap_s,
        'wps': round(pace, 2),
    }
    return max(10, min(100, score)), meta


def _token_overlap(a_text: str, b_text: str) -> tuple[set[str], float]:
    a_toks = content_tokens(a_text)
    b_toks = content_tokens(b_text)
    if not a_toks or not b_toks:
        return set(), 0.0
    shared = a_toks & b_toks
    ratio = len(shared) / max(1, min(len(a_toks), len(b_toks)))
    return shared, round(ratio, 3)


def band(verdict: int) -> str:
    if verdict >= 72:
        return 'STRONG'
    if verdict >= 55:
        return 'WORKABLE'
    return 'WEAK'


def score_hook(
    hook_text: str,
    *,
    on_screen: str | None = None,
    title: str | None = None,
    lang: str = 'auto',
    format_kind: str = 'short',
    address_mode: str = 'auto',
    first_sentence_max_seconds: float | None = None,
    wps: float = 2.4,
    turn_markers: list[str] | None = None,
    turn_max_seconds: float | None = None,
    banned_phrases: list[str] | None = None,
    wont_claim: list[str] | None = None,
) -> dict[str, Any]:
    """Score a single spoken hook and evaluate optional pairing & contract guardrails."""
    clean = re.sub(r'\s+', ' ', hook_text.strip())
    resolved_lang = detect_lang(clean, None if lang == 'auto' else lang)
    spec, vague_hits = _specificity_score(clean, resolved_lang)
    addr, resolved_addr = _address_score(clean, resolved_lang, address_mode)
    stk = _stakes_score(clean, resolved_lang)
    cur, self_answered = _curiosity_score(clean, resolved_lang)
    brev, brevity_meta = _brevity_score(clean, format_kind, first_sentence_max_seconds, wps)

    parts = {
        'SPECIFICITY': spec,
        'ADDRESS': addr,
        'STAKES': stk,
        'CURIOSITY': cur,
        'BREVITY': brev,
    }
    vals = list(parts.values())
    verdict = round(0.6 * (sum(vals) / len(vals)) + 0.4 * min(vals))
    weakest = min(parts, key=parts.get)
    formula = classify_formula(clean, resolved_lang)

    issues: list[dict[str, str]] = []
    if THROAT_CLEARING_RE.search(clean):
        issues.append({
            'rule': 'throat-clearing',
            'severity': 'FAIL',
            'detail': 'Opening uses greeting/channel-intro/subscribe filler instead of entering the hook immediately.',
            'fix': 'Cut the opener and start directly on the conflict, concrete state, or question.',
        })
    for bp in _find_phrase_hits(clean, banned_phrases or []):
        issues.append({
            'rule': 'banned-phrase',
            'severity': 'FAIL',
            'detail': f'Hook contains board-banned phrase "{bp}".',
            'fix': f'Remove or rephrase "{bp}" to match the board voice.',
        })
    for wc in _find_phrase_hits(clean, wont_claim or []):
        issues.append({
            'rule': 'wont-claim',
            'severity': 'FAIL',
            'detail': f'Hook crosses board claim boundary "{wc}".',
            'fix': f'Narrow or remove "{wc}" so the hook stays within SOURCES.md.',
        })
    if self_answered:
        issues.append({
            'rule': 'self-answering-hook',
            'severity': 'WARN',
            'detail': 'First sentence explains the reason ("because/karena/...") before the viewer commits, closing the curiosity gap.',
            'fix': 'Move the explanation to sentence 2 or Beat 2; keep sentence 1 focused on the surprising result or tension.',
        })
    if vague_hits:
        issues.append({
            'rule': 'vague-hype',
            'severity': 'WARN',
            'detail': f'Vague hype phrasing detected: {", ".join(vague_hits)}.',
            'fix': 'Replace adjectives with a verifiable number, named mechanism, or observable outcome.',
        })

    cap_s = brevity_meta['first_sentence_max_seconds']
    est_first = brevity_meta['est_first_sentence_s']
    if est_first > cap_s * 1.25:
        issues.append({
            'rule': 'first-sentence-duration',
            'severity': 'FAIL',
            'detail': f'First sentence estimates {est_first}s ({brevity_meta["first_sentence_words"]} words at {brevity_meta["wps"]} wps), exceeding {cap_s}s cap.',
            'fix': 'Shorten sentence 1 or split at an earlier period so the hook lands on time.',
        })
    elif est_first > cap_s:
        issues.append({
            'rule': 'first-sentence-duration',
            'severity': 'WARN',
            'detail': f'First sentence estimates {est_first}s, slightly above {cap_s}s target.',
            'fix': 'Trim 2-4 words so the measured TTS take comfortably fits the cap.',
        })

    if turn_markers:
        toks = tokenize(clean)
        marker_set = {m.lower() for m in turn_markers}
        idx = next((i for i, tok in enumerate(toks) if tok in marker_set), None)
        if idx is None:
            issues.append({
                'rule': 'hook-turn',
                'severity': 'FAIL',
                'detail': f'Required hook turn marker ({", ".join(sorted(marker_set))}) not found in opening hook.',
                'fix': 'Include the board turn hinge in the opening hook beat.',
            })
        elif turn_max_seconds is not None:
            est_turn = round(idx / max(1.0, float(wps or 2.4)), 2)
            if est_turn > turn_max_seconds * 1.2:
                issues.append({
                    'rule': 'hook-turn',
                    'severity': 'FAIL',
                    'detail': f'Hook turn arrives around ~{est_turn}s, past contract limit {turn_max_seconds}s.',
                    'fix': 'Tighten the setup words before the turn marker.',
                })

    if on_screen and on_screen.strip():
        shared, ratio = _token_overlap(clean, on_screen)
        on_toks = content_tokens(on_screen)
        if on_toks and (len(shared) / len(on_toks)) >= 0.7 and len(shared) >= 3:
            issues.append({
                'rule': 'onscreen-duplicate',
                'severity': 'WARN',
                'detail': f'On-screen Frame 0 text duplicates spoken hook on: {", ".join(sorted(shared))}.',
                'fix': 'Use complementary words on Frame 0 so spoken line and on-screen copy reinforce rather than echo each other.',
            })

    if title and title.strip():
        shared, _ = _token_overlap(clean, title)
        # Also allow 4-char stem prefix overlap (e.g., "kepiting" vs "kepitingnya", "buffer" vs "buffering")
        if not shared:
            h_stems = {t[:4] for t in content_tokens(clean) if len(t) >= 4}
            t_stems = {t[:4] for t in content_tokens(title) if len(t) >= 4}
            if not (h_stems & t_stems):
                issues.append({
                    'rule': 'title-hook-mismatch',
                    'severity': 'WARN',
                    'detail': 'Spoken hook shares no core subject terms with the working title — viewers may bounce if the click promise is not confirmed in sentence 1.',
                    'fix': 'Echo the title subject or payoff directly in the first spoken sentence.',
                })

    return {
        'hook': clean,
        'lang': resolved_lang,
        'address_mode': resolved_addr,
        'properties': parts,
        'verdict': verdict,
        'band': band(verdict),
        'weakest': weakest,
        'weakest_fix': FIX_GUIDE[weakest],
        'formula': formula,
        'timing_estimate': brevity_meta,
        'issues': issues,
        'caveat': 'Heuristic red-flag linter calibrated for structural hygiene, not a virality predictor.',
    }


def _strip_md(text: str) -> str:
    text = re.sub(r'`([^`]+)`', r'\1', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'\1', text)
    text = re.sub(r'\*([^*]+)\*', r'\1', text)
    text = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', text)
    return re.sub(r'\s+', ' ', text).strip(' “”"\'')


def parse_script_md(text: str) -> dict[str, Any]:
    """Parse a content-engine SCRIPT.md into scenes, spoken narration, visual beat markers, and cover copy."""
    lines = text.splitlines()
    # Prefer explicit scene headings (including long-form "### `s01` | ...") over outer "## Chapter N" wrappers.
    explicit_scene_re = re.compile(
        r'^#{2,3}\s*(?:(?:Scene|Adegan|Beat)\s+([0-9]+|[IVX]+)\b|`?(s\d{1,3})`?(?=\s*[|:—–-]))(.*)$',
        re.I,
    )
    chapter_head_re = re.compile(r'^#{2,3}\s*(?:Chapter|Bab|Act)\s+([0-9]+|[IVX]+)\b(.*)$', re.I)
    has_explicit_scenes = any(explicit_scene_re.match(ln.strip()) for ln in lines)
    scene_head_re = explicit_scene_re if has_explicit_scenes else chapter_head_re

    meta_bullet_re = re.compile(r'^\s*[-*]\s*\*\*([^*:]+):?\*\*\s*(.*)$')
    narr_label_re = re.compile(r'^(?:narration|narasi|spoken|voiceover|vo|dialogue|dialog)\b', re.I)
    onscreen_label_re = re.compile(r'^on-screen(?:\s+(?:copy|line|text))?\b', re.I)
    beat_label_re = re.compile(r'(?:(?:sub-)?beats?|on\s*screen|visual|shot|camera|action|aksi|cutaway)', re.I)

    scenes: list[dict[str, Any]] = []
    cur: dict[str, Any] | None = None
    cur_chapter: str | None = None
    in_narration = False
    in_onscreen_section = False
    cover_lines: list[str] = []

    for raw in lines:
        stripped = raw.strip()
        if re.match(r'^##\s+on-screen\b', stripped, re.I):
            in_onscreen_section = True
            in_narration = False
            continue
        if has_explicit_scenes and chapter_head_re.match(stripped):
            cur_chapter = stripped.lstrip('# ').strip()
            in_onscreen_section = False
            in_narration = False
            continue
        if stripped.startswith('## ') and not scene_head_re.match(stripped):
            in_onscreen_section = False
            in_narration = False

        if in_onscreen_section:
            # Capture opening cover lines (Baris 1/2, Cover text, On-screen line) while skipping thumbnail/price tag subsections
            if re.search(r'(?:thumbnail|price tag|closing signature)', stripped, re.I):
                in_onscreen_section = False
                continue
            m_line = re.search(r'(?:baris\s*[12]|line\s*[12]|cover(?:\s+text|\s+pembuka)?|on-screen(?:\s+line)?)\s*:\s*(.+)$', stripped, re.I)
            if m_line:
                val = _strip_md(re.sub(r'\([^)]*\)', '', m_line.group(1)))
                if val and len(val.split()) <= 10:
                    cover_lines.append(val)
            continue

        m_scene = scene_head_re.match(stripped)
        if m_scene:
            if cur is not None:
                scenes.append(cur)
            raw_id = m_scene.group(1) or m_scene.group(2)
            scene_id = raw_id.lower() if str(raw_id).lower().startswith('s') else f's{raw_id}'
            cur = {
                'id': scene_id,
                'heading': stripped.lstrip('# ').strip(),
                'chapter': cur_chapter,
                'narration_lines': [],
                'on_screen': None,
                'has_visual_beats': False,
                'visual_beat_count': 0,
            }
            in_narration = False
            continue

        if cur is None:
            continue

        if stripped == '---':
            in_narration = False
            continue

        m_meta = meta_bullet_re.match(raw)
        if m_meta:
            label = m_meta.group(1).strip()
            rest = m_meta.group(2).strip()
            if narr_label_re.match(label):
                in_narration = True
                if rest:
                    cur['narration_lines'].append(_strip_md(rest))
            else:
                in_narration = False
                if onscreen_label_re.match(label) and rest and not cur.get('on_screen'):
                    cur['on_screen'] = _strip_md(rest)
                if beat_label_re.search(label):
                    cur['has_visual_beats'] = True
            continue

        if in_narration:
            if not stripped:
                continue
            if stripped.startswith('#'):
                in_narration = False
                continue
            cur['narration_lines'].append(_strip_md(stripped.lstrip('> ')))
        else:
            if re.match(r'^\s*\d+\.\s+', raw) or re.search(r'\[ON\s+SCREEN:', raw, re.I):
                cur['has_visual_beats'] = True
                cur['visual_beat_count'] += 1

    if cur is not None:
        scenes.append(cur)

    # Fallback: if scenes exist but no explicit **Narration:** labels were found, collect blockquote lines per scene.
    if scenes and not any(s['narration_lines'] for s in scenes):
        cur_idx = -1
        for raw in lines:
            stripped = raw.strip()
            if scene_head_re.match(stripped):
                cur_idx += 1
            elif cur_idx >= 0 and stripped.startswith('>'):
                scenes[cur_idx]['narration_lines'].append(_strip_md(stripped.lstrip('> ')))

    # Fallback: plain continuous script without scene headings
    if not scenes:
        paras = [p.strip() for p in re.split(r'\n\s*\n', text) if p.strip() and not p.strip().startswith('#')]
        for idx, p in enumerate(paras, 1):
            clean_p = _strip_md(p)
            if clean_p:
                scenes.append({
                    'id': f'p{idx}',
                    'heading': f'Paragraph {idx}',
                    'narration_lines': [clean_p],
                    'on_screen': None,
                    'has_visual_beats': False,
                    'visual_beat_count': 0,
                })

    for s in scenes:
        s['narration'] = re.sub(r'\s+', ' ', ' '.join(s['narration_lines'])).strip()
        s['words'] = len(tokenize(s['narration']))

    full_narration = ' '.join(s['narration'] for s in scenes if s['narration']).strip()
    opening_on_screen = ' '.join(cover_lines).strip() or (scenes[0].get('on_screen') if scenes else None)
    return {
        'scenes': scenes,
        'total_words': len(tokenize(full_narration)),
        'full_narration': full_narration,
        'opening_on_screen': opening_on_screen or None,
    }


def _extract_working_title(production_dir: Path) -> str | None:
    for fname in ('CONTENT_PACKAGE.md', 'EPISODE.md'):
        p = production_dir / fname
        if not p.is_file():
            continue
        txt = p.read_text(encoding='utf-8', errors='replace')
        m = re.search(r'(?:working\s+title|recommended\s+title|recommended)\s*[:—-]\s*\*{0,2}([^\n*`]+)', txt, re.I)
        if m:
            val = m.group(1).strip()
            if val and not val.startswith('('):
                return val
        h1 = re.search(r'^#\s+(?:Content\s+package\s*[—:-]\s*)?(.+)$', txt, re.M | re.I)
        if h1:
            return h1.group(1).strip()
    return None


def _estimate_voice_wps(production_dir: Path) -> float:
    meta = production_dir / 'video' / 'audio_meta.json'
    if meta.is_file():
        try:
            data = json.loads(meta.read_text(encoding='utf-8-sig'))
            take = (data.get('voices') or [{}])[0]
            if take.get('words') and take.get('duration_s'):
                return round(len(take['words']) / float(take['duration_s']), 2)
        except (ValueError, KeyError, TypeError, OSError):
            pass
    return 2.4


def _has_rehook_cue(text: str, lang: str) -> bool:
    if not text:
        return False
    if '?' in text:
        return True
    primary = REHOOK_ID_RE if lang == 'id' else REHOOK_EN_RE
    secondary = REHOOK_EN_RE if lang == 'id' else REHOOK_ID_RE
    return bool(primary.search(text) or secondary.search(text))


def _has_head_fake_cue(text: str, lang: str) -> bool:
    if not text:
        return False
    primary = HEAD_FAKE_ID_RE if lang == 'id' else HEAD_FAKE_EN_RE
    secondary = HEAD_FAKE_EN_RE if lang == 'id' else HEAD_FAKE_ID_RE
    return bool(primary.search(text) or secondary.search(text))


def analyze_story_loop(
    scenes: list[dict[str, Any]],
    *,
    lang: str = 'id',
    full_narration: str = '',
) -> dict[str, Any]:
    """Analyze body-script Story Loop (re-hooks, head-fake contrast, chapter handoffs) and Illusion of Novelty signals."""
    narr_scenes = [s for s in scenes if s.get('narration')]
    interior = narr_scenes[1:-1] if len(narr_scenes) >= 3 else []

    rehook_scenes: list[str] = []
    flat_run = 0
    max_flat_run = 0
    for s in interior:
        if _has_rehook_cue(s['narration'], lang) or _has_head_fake_cue(s['narration'], lang):
            rehook_scenes.append(s['id'])
            flat_run = 0
        else:
            flat_run += 1
            if flat_run > max_flat_run:
                max_flat_run = flat_run

    head_fake_scenes = [s['id'] for s in narr_scenes if _has_head_fake_cue(s['narration'], lang)]

    # Group scenes by chapter heading (preserving order) to inspect long-form chapter boundaries.
    chapter_groups: list[tuple[str, list[dict[str, Any]]]] = []
    for s in narr_scenes:
        ch = s.get('chapter')
        if not ch:
            continue
        if not chapter_groups or chapter_groups[-1][0] != ch:
            chapter_groups.append((ch, [s]))
        else:
            chapter_groups[-1][1].append(s)

    flat_chapter_transitions: list[str] = []
    if len(chapter_groups) >= 2:
        for (ch_a, scenes_a), (ch_b, scenes_b) in zip(chapter_groups, chapter_groups[1:]):
            seam_text = f"{scenes_a[-1]['narration']} {scenes_b[0]['narration']}"
            if not (_has_rehook_cue(seam_text, lang) or _has_head_fake_cue(seam_text, lang)):
                flat_chapter_transitions.append(f'{ch_a} -> {ch_b}')

    text_all = full_narration or ' '.join(s['narration'] for s in narr_scenes)
    urgency_primary = URGENCY_CLOCK_ID_RE if lang == 'id' else URGENCY_CLOCK_EN_RE
    urgency_alt = URGENCY_CLOCK_EN_RE if lang == 'id' else URGENCY_CLOCK_ID_RE
    proof_primary = PROOF_ID_RE if lang == 'id' else PROOF_EN_RE
    proof_alt = PROOF_EN_RE if lang == 'id' else PROOF_ID_RE

    has_contrast = bool(head_fake_scenes) or bool(re.search(r'\b(?:bukan|tapi|tetapi|namun|padahal|ternyata|justru|but|instead|actually|turns out|yet|however)\b', text_all, re.I))
    has_urgency_clock = bool(urgency_primary.search(text_all) or urgency_alt.search(text_all))
    has_concrete_proof = bool(CONCRETE_RE.search(text_all) or proof_primary.search(text_all) or proof_alt.search(text_all))

    return {
        'narrated_scene_count': len(narr_scenes),
        'interior_scene_count': len(interior),
        'rehook_count': len(rehook_scenes),
        'rehook_scenes': rehook_scenes,
        'max_flat_interior_run': max_flat_run,
        'head_fake_scenes': head_fake_scenes,
        'chapter_count': len(chapter_groups),
        'flat_chapter_transitions': flat_chapter_transitions,
        'novelty_signals': {
            'contrast': has_contrast,
            'urgency_clock': has_urgency_clock,
            'concrete_proof': has_concrete_proof,
        },
    }


def lint_script_text(
    script_text: str,
    *,
    contract: dict[str, Any] | None = None,
    title: str | None = None,
    on_screen: str | None = None,
    wps: float = 2.4,
) -> dict[str, Any]:
    """Lint a SCRIPT.md body against hook craft, voice guardrails, word budgets, and pacing rules."""
    contract = contract or {}
    parsed = parse_script_md(script_text)
    scenes = parsed['scenes']
    total_words = parsed['total_words']

    fmt = contract.get('format') or {}
    dur_cfg = contract.get('duration_seconds') or {}
    is_long = (
        (isinstance(fmt.get('width'), (int, float)) and isinstance(fmt.get('height'), (int, float)) and fmt['width'] > fmt['height'])
        or (isinstance(dur_cfg.get('max'), (int, float)) and dur_cfg['max'] > 180)
    )
    format_kind = 'long' if is_long else 'short'

    voice_cfg = contract.get('voice') or {}
    hook_cfg = contract.get('hook') or {}
    narr_cfg = contract.get('narration') or {}
    turn_cfg = hook_cfg.get('turn') or {}

    lang = voice_cfg.get('lang') or detect_lang(parsed['full_narration'])
    address_mode = voice_cfg.get('address_mode') or ('narrative' if is_long else 'auto')
    banned = list(voice_cfg.get('banned_phrases') or [])
    wont_claim = list(voice_cfg.get('wont_claim') or [])

    opening_scene = next((s for s in scenes if s['narration']), None)
    opening_text = opening_scene['narration'] if opening_scene else ''
    effective_on_screen = on_screen if on_screen is not None else parsed.get('opening_on_screen')

    hook_result = score_hook(
        opening_text,
        on_screen=effective_on_screen,
        title=title,
        lang=lang,
        format_kind=format_kind,
        address_mode=address_mode,
        first_sentence_max_seconds=hook_cfg.get('first_sentence_max_seconds'),
        wps=wps,
        turn_markers=None,
        turn_max_seconds=None,
        banned_phrases=banned,
        wont_claim=wont_claim,
    )

    checks: list[dict[str, Any]] = []
    warnings: list[dict[str, Any]] = []

    # 1. Non-empty spoken script
    checks.append({
        'id': 'script-nonempty',
        'status': 'passed' if total_words > 0 else 'failed',
        'measured': total_words,
        'limit': '> 0 words',
        'detail': '' if total_words > 0 else 'No spoken narration extracted from SCRIPT.md',
    })

    # 2. Hook weakest-link floor (hard fail < 45; warn 45..54)
    hook_fail_issues = [i for i in hook_result['issues'] if i['severity'] == 'FAIL']
    hook_warn_issues = [i for i in hook_result['issues'] if i['severity'] == 'WARN']
    verdict_ok = hook_result['verdict'] >= 45
    checks.append({
        'id': 'hook-panel',
        'status': 'passed' if verdict_ok else 'failed',
        'measured': {'verdict': hook_result['verdict'], 'band': hook_result['band'], 'weakest': hook_result['weakest'], 'formula': hook_result['formula']['id']},
        'limit': {'min_verdict': 45, 'target_verdict': 72},
        'detail': '' if verdict_ok else f"Weakest property {hook_result['weakest']}: {hook_result['weakest_fix']}",
    })
    if 45 <= hook_result['verdict'] < 55:
        warnings.append({'rule': 'hook-weak', 'detail': f"Hook verdict {hook_result['verdict']}/100 ({hook_result['band']}); weakest={hook_result['weakest']} — {hook_result['weakest_fix']}"})

    # Surface hook FAIL items as explicit checks
    throat_fails = [i for i in hook_fail_issues if i['rule'] == 'throat-clearing']
    checks.append({
        'id': 'throat-clearing',
        'status': 'failed' if throat_fails else 'passed',
        'measured': len(throat_fails),
        'limit': 0,
        'detail': throat_fails[0]['detail'] if throat_fails else '',
    })

    first_sent_fails = [i for i in hook_fail_issues if i['rule'] == 'first-sentence-duration']
    checks.append({
        'id': 'hook-first-sentence-est',
        'status': 'failed' if first_sent_fails else 'passed',
        'measured': hook_result['timing_estimate']['est_first_sentence_s'],
        'limit': hook_result['timing_estimate']['first_sentence_max_seconds'],
        'detail': first_sent_fails[0]['detail'] if first_sent_fails else '',
    })

    if turn_cfg.get('markers'):
        # Check turn marker across the full opening narration window (multi-scene long-form hooks span s01..s04).
        all_toks = tokenize(parsed['full_narration'])
        marker_set = {m.lower() for m in turn_cfg['markers']}
        turn_idx = next((i for i, tok in enumerate(all_toks) if tok in marker_set), None)
        max_s = turn_cfg.get('max_seconds')
        est_turn = round(turn_idx / max(1.0, float(wps or 2.4)), 2) if turn_idx is not None else None
        turn_ok = turn_idx is not None and (max_s is None or est_turn <= max_s * 1.2)
        checks.append({
            'id': 'hook-turn-est',
            'status': 'passed' if turn_ok else 'failed',
            'measured': est_turn if turn_idx is not None else 'missing',
            'limit': {'markers': turn_cfg.get('markers'), 'max_seconds': max_s},
            'detail': '' if turn_ok else (
                f'Required hook turn marker ({", ".join(sorted(marker_set))}) missing from script'
                if turn_idx is None else f'Hook turn arrives around ~{est_turn}s, past contract limit {max_s}s'
            ),
        })

    for w in hook_warn_issues:
        warnings.append({'rule': w['rule'], 'detail': w['detail']})

    # 3. Full-script voice guardrails (banned_phrases + wont_claim across ALL scenes)
    guardrail_hits: list[str] = []
    for s in scenes:
        for bp in _find_phrase_hits(s['narration'], banned):
            guardrail_hits.append(f'{s["id"]}: banned "{bp}"')
        for wc in _find_phrase_hits(s['narration'], wont_claim):
            guardrail_hits.append(f'{s["id"]}: wont_claim "{wc}"')
    checks.append({
        'id': 'voice-guardrails',
        'status': 'failed' if guardrail_hits else 'passed',
        'measured': guardrail_hits or 'clean',
        'limit': {'banned_phrases': len(banned), 'wont_claim': len(wont_claim)},
        'detail': '; '.join(guardrail_hits[:6]),
    })

    # 4. Contract total word limits
    w_lim = narr_cfg.get('words') or {}
    if w_lim.get('min') is not None or w_lim.get('max') is not None:
        ok = (w_lim.get('min') is None or total_words >= w_lim['min']) and (w_lim.get('max') is None or total_words <= w_lim['max'])
        checks.append({
            'id': 'script-words',
            'status': 'passed' if ok else 'failed',
            'measured': total_words,
            'limit': w_lim,
            'detail': '' if ok else f'Spoken word count {total_words} outside contract range {w_lim}',
        })

    # 5. Per-scene word cap & visual beat density
    max_per_scene = narr_cfg.get('max_words_per_scene')
    if max_per_scene is not None:
        over = {s['id']: s['words'] for s in scenes if s['words'] > max_per_scene}
        checks.append({
            'id': 'scene-words',
            'status': 'failed' if over else 'passed',
            'measured': over or max((s['words'] for s in scenes), default=0),
            'limit': max_per_scene,
            'detail': f'Scenes exceeding {max_per_scene} words: {over}' if over else '',
        })

    dense_unmarked = [s['id'] for s in scenes if s['words'] > 24 and not s['has_visual_beats']]
    if dense_unmarked:
        warnings.append({
            'rule': 'dense-scene-no-beats',
            'detail': f'Scenes >24 words without internal visual beat markers: {", ".join(dense_unmarked[:6])}.',
        })

    # 6. Closing single-CTA discipline
    closing_scene = next((s for s in reversed(scenes) if s['narration']), None)
    if closing_scene:
        ctas_hit = [name for name, rx in CTA_GROUPS.items() if rx.search(closing_scene['narration'])]
        if len(ctas_hit) >= 2:
            warnings.append({
                'rule': 'stacked-cta',
                'detail': f'Closing scene stacks {len(ctas_hit)} asks ({", ".join(ctas_hit)}); keep the close to one clear ask.',
            })

    # 7. Story Loop & Illusion of Novelty body-retention telemetry (advisory; skipped when narration is omitted)
    audio_cfg = contract.get('audio') or {}
    narration_omitted = str(audio_cfg.get('narration', '')).strip().lower() == 'omit'
    story_loop = analyze_story_loop(scenes, lang=lang, full_narration=parsed['full_narration'])
    if not narration_omitted:
        if story_loop['narrated_scene_count'] >= 4 and total_words >= 100 and story_loop['rehook_count'] == 0:
            warnings.append({
                'rule': 'missing-mid-rehook',
                'detail': 'No mid-script re-hook, open question, or tension turn detected across interior scenes; consider chaining a new loop before attention flattens.',
            })
        if story_loop['chapter_count'] >= 2 and total_words >= 350 and story_loop['flat_chapter_transitions']:
            warnings.append({
                'rule': 'flat-chapter-transition',
                'detail': f'Chapter handoffs without a visible re-hook/question cue: {", ".join(story_loop["flat_chapter_transitions"][:4])}.',
            })
        if story_loop['narrated_scene_count'] >= 5 and total_words >= 140 and not story_loop['novelty_signals']['contrast']:
            warnings.append({
                'rule': 'missing-head-fake',
                'detail': 'No expectation-vs-reality contrast or head-fake pivot detected across the script; check whether subverting assumption A -> B sharpens retention.',
            })
        if total_words >= 120 and not story_loop['novelty_signals']['concrete_proof']:
            warnings.append({
                'rule': 'low-novelty-proof',
                'detail': 'No concrete numbers or primary-source proof cues detected in narration (advisory; disregard on pure fictional parables or satire).',
            })

    failed = any(c['status'] == 'failed' for c in checks)
    return {
        'status': 'failed' if failed else 'passed',
        'lang': lang,
        'format': format_kind,
        'scene_count': len(scenes),
        'total_words': total_words,
        'est_narration_seconds': round(total_words / max(1.0, float(wps or 2.4)), 1),
        'hook': hook_result,
        'story_loop': story_loop,
        'checks': checks,
        'warnings': warnings,
    }


def lint_production_script(
    production_dir: Path,
    contract: dict[str, Any] | None = None,
    *,
    wps: float | None = None,
) -> dict[str, Any]:
    """Lint productions/<slug>/SCRIPT.md using its CONTRACT.json and optional EPISODE.md context."""
    production_dir = Path(production_dir).resolve()
    script_path = production_dir / 'SCRIPT.md'
    if not script_path.is_file():
        return {
            'status': 'failed',
            'checks': [{'id': 'script-file', 'status': 'failed', 'measured': None, 'limit': 'SCRIPT.md', 'detail': f'Missing {script_path}'}],
            'warnings': [],
        }
    if contract is None:
        cpath = production_dir / 'CONTRACT.json'
        if cpath.is_file():
            contract = json.loads(cpath.read_text(encoding='utf-8-sig'))
        else:
            contract = {}
    pace = wps if wps is not None else _estimate_voice_wps(production_dir)
    title = _extract_working_title(production_dir)
    return lint_script_text(
        script_path.read_text(encoding='utf-8-sig'),
        contract=contract,
        title=title,
        wps=pace,
    )


def _print_hook_report(res: dict[str, Any]) -> None:
    print(f'\n  "{res["hook"]}"')
    print(f'  {"-" * min(76, max(24, len(res["hook"])))}')
    for k, v in res['properties'].items():
        print(f'    {k:<12} {v:3d}  {"#" * (v // 5)}')
    print(f'    {"VERDICT":<12} {res["verdict"]:3d}  {res["band"]}  (lang={res["lang"]}, mode={res["address_mode"]})')
    f = res['formula']
    print(f'    formula      {f["name"]} [{f["layer"] or "none"}]')
    if f.get('fails_when'):
        print(f'    fails_when   {f["fails_when"]}')
    print(f'    weakest      {res["weakest"]} — {res["weakest_fix"]}')
    for iss in res['issues']:
        print(f'    [{iss["severity"]}] {iss["rule"]}: {iss["detail"]}')


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description='Bilingual (id + en) hook and pre-TTS script linter.')
    parser.add_argument('--hook', help='Score a single spoken hook line')
    parser.add_argument('--hooks-file', type=Path, help='Score and rank one hook per line from a file')
    parser.add_argument('--on-screen', help='Frame 0 / cover on-screen text paired with the hook')
    parser.add_argument('--title', help='Working title paired with the hook')
    parser.add_argument('--script', type=Path, help='Lint a SCRIPT.md file')
    parser.add_argument('--production', type=Path, help='Lint productions/<slug> using its SCRIPT.md and CONTRACT.json')
    parser.add_argument('--lang', choices=('auto', 'id', 'en'), default='auto')
    parser.add_argument('--format', dest='format_kind', choices=('short', 'long'), default='short')
    parser.add_argument('--address-mode', choices=('auto', 'direct', 'narrative'), default='auto')
    parser.add_argument('--wps', type=float, default=None, help='Speaking pace in words per second (default 2.4)')
    parser.add_argument('--json', action='store_true', dest='as_json', help='Emit machine-readable JSON')
    args = parser.parse_args(argv)
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')

    if args.production:
        res = lint_production_script(args.production, wps=args.wps)
        if args.as_json:
            print(json.dumps(res, ensure_ascii=False, indent=2))
        else:
            _print_hook_report(res['hook'])
            print(f'\n  SCRIPT STATUS: {res["status"].upper()} ({res["total_words"]} words, ~{res["est_narration_seconds"]}s, {res["scene_count"]} scenes)')
            sl = res.get('story_loop') or {}
            if sl:
                nov = sl.get('novelty_signals') or {}
                print(
                    f'  story_loop   rehooks={sl.get("rehook_count", 0)}/{sl.get("interior_scene_count", 0)} '
                    f'head_fakes={len(sl.get("head_fake_scenes") or [])} '
                    f'contrast={nov.get("contrast")} urgency={nov.get("urgency_clock")} proof={nov.get("concrete_proof")}'
                )
            for c in res['checks']:
                if c['status'] != 'passed':
                    print(f'    [FAIL] {c["id"]}: {c["detail"]}')
            for w in res['warnings']:
                print(f'    [WARN] {w["rule"]}: {w["detail"]}')
        return 0 if res['status'] == 'passed' else 1

    if args.script:
        res = lint_script_text(args.script.read_text(encoding='utf-8-sig'), title=args.title, on_screen=args.on_screen, wps=args.wps or 2.4)
        if args.as_json:
            print(json.dumps(res, ensure_ascii=False, indent=2))
        else:
            _print_hook_report(res['hook'])
            print(f'\n  SCRIPT STATUS: {res["status"].upper()} ({res["total_words"]} words)')
        return 0 if res['status'] == 'passed' else 1

    hooks: list[str] = []
    if args.hook:
        hooks = [args.hook]
    elif args.hooks_file:
        hooks = [l.strip() for l in args.hooks_file.read_text(encoding='utf-8-sig').splitlines() if l.strip()]
    else:
        parser.error('Provide --hook, --hooks-file, --script, or --production')

    results = [
        score_hook(
            h,
            on_screen=args.on_screen,
            title=args.title,
            lang=args.lang,
            format_kind=args.format_kind,
            address_mode=args.address_mode,
            wps=args.wps or 2.4,
        )
        for h in hooks
    ]
    results.sort(key=lambda r: -r['verdict'])

    if args.as_json:
        print(json.dumps(results[0] if len(results) == 1 else results, ensure_ascii=False, indent=2))
    else:
        for r in results:
            _print_hook_report(r)
        if len(results) > 1:
            print(f'\n  winner: "{results[0]["hook"]}" ({results[0]["verdict"]}, {results[0]["band"]})\n')
    has_fail = any(any(i['severity'] == 'FAIL' for i in r['issues']) for r in results)
    return 1 if has_fail else 0


if __name__ == '__main__':
    raise SystemExit(main())
