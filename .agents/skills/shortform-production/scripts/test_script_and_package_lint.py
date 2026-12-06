"""Offline unit tests for hook-formulas.json, script_lint.py, package_lint.py, and episode_qa script/package gates."""
from __future__ import annotations

import json
from pathlib import Path
import sys
import tempfile
import unittest

_SCRIPTS_DIR = Path(__file__).resolve().parent
if str(_SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(_SCRIPTS_DIR))

import episode_qa
import package_lint
import script_lint


class FormulaBankTests(unittest.TestCase):
    def test_formula_bank_schema_and_bilingual_examples(self) -> None:
        bank = script_lint.load_formula_bank()
        self.assertEqual(bank['schema_version'], 1)
        formulas = bank['formulas']
        self.assertGreaterEqual(len(formulas), 15)
        ids = set()
        layers = set()
        for f in formulas:
            self.assertNotIn(f['id'], ids)
            ids.add(f['id'])
            self.assertIn(f['layer'], ('stop_scroll', 'retention'))
            layers.add(f['layer'])
            self.assertTrue(f.get('fails_when'))
            self.assertTrue(f.get('match_id'))
            self.assertTrue(f.get('match_en'))
            # Each example must classify cleanly to a known formula
            cls_id = script_lint.classify_formula(f['example_id'], lang='id')
            cls_en = script_lint.classify_formula(f['example_en'], lang='en')
            self.assertNotEqual(cls_id['id'], 'unclassified', f"ID example failed to classify: {f['id']}")
            self.assertNotEqual(cls_en['id'], 'unclassified', f"EN example failed to classify: {f['id']}")
        self.assertEqual(layers, {'stop_scroll', 'retention'})


class ScriptLintTests(unittest.TestCase):
    def test_weakest_link_math_and_bilingual_hooks(self) -> None:
        strong_id = script_lint.score_hook(
            'Kalo kamu tumpuk 4 boks plastik dan isi air keran, kamu sudah punya apartemen kepiting. Tapi besok paginya kepitingnya lemas.',
            first_sentence_max_seconds=10.0,
        )
        self.assertEqual(strong_id['lang'], 'id')
        self.assertEqual(strong_id['formula']['id'], 'premature-build-turn')
        vals = list(strong_id['properties'].values())
        expected_verdict = round(0.6 * (sum(vals) / len(vals)) + 0.4 * min(vals))
        self.assertEqual(strong_id['verdict'], expected_verdict)
        self.assertGreaterEqual(strong_id['verdict'], 72)

        bad_hype = script_lint.score_hook(
            'Halo teman-teman, di video kali ini kita bahas rahasia luar biasa yang wajib tahu biar auto cuan!',
        )
        rules = {i['rule'] for i in bad_hype['issues']}
        self.assertIn('throat-clearing', rules)
        self.assertIn('vague-hype', rules)
        self.assertLess(bad_hype['verdict'], strong_id['verdict'])

    def test_self_answering_curiosity_penalty_only_on_first_sentence(self) -> None:
        closed_en = script_lint.score_hook(
            'Your fish die in tap water because chlorine damages their gills right away.',
            lang='en',
        )
        open_en = script_lint.score_hook(
            'Your fish stop moving within 12 hours in tap water. Here is the one hidden culprit.',
            lang='en',
        )
        self.assertIn('self-answering-hook', {i['rule'] for i in closed_en['issues']})
        self.assertNotIn('self-answering-hook', {i['rule'] for i in open_en['issues']})
        self.assertGreater(open_en['properties']['CURIOSITY'], closed_en['properties']['CURIOSITY'])

    def test_narrative_documentary_mode_does_not_penalize_third_person(self) -> None:
        doc_hook = script_lint.score_hook(
            'In 1683, the Ottoman Empire spanned three continents — yet one siege at Vienna fractured its frontier.',
            lang='en',
            format_kind='long',
            address_mode='narrative',
        )
        self.assertEqual(doc_hook['address_mode'], 'narrative')
        self.assertGreaterEqual(doc_hook['properties']['ADDRESS'], 75)
        self.assertGreaterEqual(doc_hook['verdict'], 72)
        self.assertEqual(doc_hook['formula']['id'], 'paradox-contrast')

    def test_onscreen_duplication_and_title_mismatch_warnings(self) -> None:
        res = script_lint.score_hook(
            'Bukan kurang oksigen — pipa buang sempit bikin air kolam cepat keruh.',
            on_screen='Pipa buang sempit bikin air kolam cepat keruh',
            title='Rahasia Ternak Ayam Kampung Modern',
            lang='id',
        )
        rules = {i['rule'] for i in res['issues']}
        self.assertIn('onscreen-duplicate', rules)
        self.assertIn('title-hook-mismatch', rules)

    def test_longform_chapter_with_backtick_scene_headings_parses_scenes_and_multiscene_turn(self) -> None:
        script_md = (
            '# Script: Empire Map\n\n'
            '## Chapter 1 (`ch01`): Act I\n\n'
            '### `s01` | `macro-map` | `1279` | Est. 0:00-0:11\n'
            '- **Narration:** By 1279, Mongol armies stretched across 24 million square kilometers of Eurasia.\n'
            '- **On-screen copy:** `MONGOL EMPIRE` · `1279`\n'
            '- **Beats:** `[0.0s]` Map opens.\n\n'
            '### `s02` | `macro-map` | `1206` | Est. 0:11-0:22\n'
            '- **Narration:** Yet less than a century earlier, the steppe held barely one million nomadic herders.\n'
            '- **Beats:** `[0.0s]` Map rewinds.\n'
        )
        contract = {
            'format': {'width': 1920, 'height': 1080, 'fps': 30},
            'duration_seconds': {'min': 600, 'max': 1350},
            'narration': {'max_words_per_scene': 38},
            'hook': {'first_sentence_max_seconds': 5.0, 'turn': {'markers': ['yet', 'but'], 'max_seconds': 42.0}},
            'voice': {'lang': 'en', 'address_mode': 'narrative'},
        }
        res = script_lint.lint_script_text(script_md, contract=contract)
        self.assertEqual(res['scene_count'], 2)
        self.assertEqual(res['status'], 'passed')

    def test_episode_qa_stage_script_enforces_guardrails_without_creating_video_dir(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            prod = Path(tmp) / 'productions' / 'demo-ep'
            prod.mkdir(parents=True)
            contract = {
                'schema_version': 1,
                'board': 'budidaya-di-halaman',
                'hook': {'first_sentence_max_seconds': 10.0, 'turn': {'markers': ['tapi'], 'max_seconds': 12.0}},
                'narration': {'words': {'min': 20, 'max': 80}, 'max_words_per_scene': 35},
                'voice': {
                    'lang': 'id',
                    'address_mode': 'direct',
                    'banned_phrases': ['di video kali ini'],
                    'wont_claim': ['pasti untung'],
                },
            }
            (prod / 'CONTRACT.json').write_text(json.dumps(contract), encoding='utf-8')
            (prod / 'SCRIPT.md').write_text(
                '# Kolam Lele Mini\n\n'
                '## Scene 1 — Hook\n'
                '- **Sub-beats:** 1. Gali lubang.\n'
                '- **Narration:**\n'
                '  Kalo kamu rakit 4 patok bambu dan pasang terpal, kamu sudah punya kolam lele. Tapi besok paginya airnya surut sejengkal.\n\n'
                '## Scene 2 — Fix\n'
                '- **Sub-beats:** 1. Lapisi karung.\n'
                '- **Narration:**\n'
                '  Kamu lapisi ujung bambu dengan karung bekas. Airnya sekarang bertahan penuh.\n',
                encoding='utf-8',
            )
            verdict = episode_qa.gate(prod, 'script')
            self.assertEqual(verdict['status'], 'passed')
            # Must NEVER touch or create video/ before HyperFrames init
            self.assertFalse((prod / 'video').exists())
            self.assertTrue((prod / 'verification' / 'quality-gate-script.json').is_file())

            # Now inject a wont_claim violation and stacked CTA -> must fail voice-guardrails
            (prod / 'SCRIPT.md').write_text(
                '# Kolam Lele Mini\n\n'
                '## Scene 1 — Hook\n'
                '- **Narration:**\n'
                '  Kalo kamu rakit patok bambu dan pasang terpal, kamu sudah punya kolam lele. Tapi besok paginya airnya surut.\n\n'
                '## Scene 2 — Close\n'
                '- **Narration:**\n'
                '  Dengan cara ini kamu pasti untung besar tiap bulan. Jangan lupa like, share, dan subscribe ya!\n',
                encoding='utf-8',
            )
            bad_verdict = episode_qa.gate(prod, 'script')
            self.assertEqual(bad_verdict['status'], 'failed')
            failed_ids = {c['id'] for c in bad_verdict['checks'] if c['status'] == 'failed'}
            self.assertIn('voice-guardrails', failed_ids)
            self.assertIn('stacked-cta', {w['rule'] for w in bad_verdict['warnings']})


class PackageLintTests(unittest.TestCase):
    def test_title_cover_duplication_and_acronyms(self) -> None:
        dup = package_lint.check_title(
            'Bikin Apartemen Kepiting Bakau di Halaman Panen 5 Kg',
            cover='PANEN 5 KG KEPITING',
            platforms=['instagram', 'youtube_shorts', 'facebook'],
        )
        self.assertIn('cover-duplicate', {i['rule'] for i in dup['issues'] if i['severity'] == 'FAIL'})

        clean = package_lint.check_title(
            'Kenapa RAS dan VPN Sama-Sama Butuh 2FA?',
            cover='SATU CELAH KECIL',
            platforms=['instagram', 'youtube_shorts'],
        )
        # Technical acronyms RAS, VPN, 2FA must NOT trigger shouting
        self.assertNotIn('shouting', {i['rule'] for i in clean['issues']})
        self.assertNotIn('cover-duplicate', {i['rule'] for i in clean['issues']})
        self.assertGreaterEqual(clean['score'], 85)

    def test_youtube_chapters_validation_and_timing_extraction(self) -> None:
        good = package_lint.validate_chapters(
            '00:00 Empire Peak at Vienna\n01:15 Blocked Trade Choke-Point\n04:30 Overstretched Supply Lines\n',
            duration_s=420,
        )
        self.assertEqual(good['status'], 'passed')
        self.assertEqual(good['count'], 3)

        bad = package_lint.validate_chapters(
            '00:05 Intro\n00:10 Too Short\n',
            duration_s=15,
        )
        self.assertEqual(bad['status'], 'failed')
        rules = {i['rule'] for i in bad['issues']}
        self.assertIn('chapters-count', rules)
        self.assertIn('chapters-start', rules)
        self.assertIn('chapters-min-duration', rules)
        self.assertIn('chapters-generic-title', rules)

        with tempfile.TemporaryDirectory() as tmp:
            tpath = Path(tmp) / 'timing.json'
            tpath.write_text(json.dumps({
                'duration_s': 180,
                'chapters': [
                    {'start': 0, 'title': 'Peak Frontier'},
                    {'start': 45, 'title': 'Supply Bottleneck'},
                    {'start': 120, 'title': 'Three Root Causes'},
                ],
            }), encoding='utf-8')
            gen = package_lint.chapters_from_timing(tpath)
            self.assertEqual(gen['status'], 'passed')
            self.assertIn('00:00 Peak Frontier', gen['rendered_block'])

    def test_three_query_search_test_multi_platform(self) -> None:
        ig_res = package_lint.check_search_queries(
            ['kolam lele terpal', 'air kolam bau', 'ternak sapi perah'],
            title='Kolam Lele Terpal di Sudut Halaman',
            caption='Kolam lele terpal sering bikin air kolam bau kalau tanpa pipa buang.\n\nDetail lengkapnya...',
            cover='AIR TETAP JERNIH',
            platforms=['instagram', 'tiktok'],
        )
        self.assertEqual(ig_res['queries_checked'], 3)
        self.assertEqual(ig_res['missing_primary_count'], 1)
        self.assertTrue(ig_res['results'][0]['passed'])
        self.assertTrue(ig_res['results'][1]['passed'])
        self.assertFalse(ig_res['results'][2]['passed'])

    def test_board_title_diversity_audit_flags_monotony(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            titles = [
                'Bikin Kolam Lele di Halaman Panen 5 Kg',
                'Bikin Kolam Nila di Halaman Panen 8 Kg',
                'Bikin Kolam Belut di Halaman Panen 4 Kg',
                'Bikin Kolam Udang di Halaman Panen 3 Kg',
            ]
            for idx, title in enumerate(titles, 1):
                pdir = root / 'productions' / f'ep-{idx}'
                pdir.mkdir(parents=True)
                (pdir / 'CONTRACT.json').write_text(json.dumps({'schema_version': 1, 'board': 'yard'}), encoding='utf-8')
                (pdir / 'CONTENT_PACKAGE.md').write_text(
                    f'# Package\n\n### Recommended Title\n\n```text\n{title}\n```\n',
                    encoding='utf-8',
                )
            audit = package_lint.audit_board_titles(root, 'yard', limit=10)
            self.assertEqual(audit['audited_count'], 4)
            self.assertTrue(audit['monotony_warnings'])

    def test_episode_qa_stage_package_longform_and_shared_social(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            bdir = root / 'boards' / 'lines-of-power'
            bdir.mkdir(parents=True)
            (bdir / 'ACCOUNTS.json').write_text(
                json.dumps({'schema_version': 2, 'accounts': [{'platform': 'youtube', 'handle': 'linesofpowermaps'}]}),
                encoding='utf-8',
            )
            prod = root / 'productions' / 'ottoman-1683'
            prod.mkdir(parents=True)
            (prod / 'CONTRACT.json').write_text(json.dumps({
                'schema_version': 1,
                'board': 'lines-of-power',
                'format': {'width': 1920, 'height': 1080, 'fps': 30},
                'duration_seconds': {'min': 600, 'max': 1200},
                'voice': {'lang': 'en', 'wont_claim': ['guaranteed victory']},
                'packaging': {'require_chapters': True, 'max_cover_words': 3},
            }), encoding='utf-8')
            (prod / 'CONTENT_PACKAGE.md').write_text(
                '# Content Package — Ottoman 1683\n\n'
                '### Recommended Title\n\n'
                '```text\nWhy the 1683 Vienna Siege Broke Ottoman Expansion\n```\n\n'
                '### Description\n\n'
                '```text\n'
                'How a single supply bottleneck outside Vienna halted three centuries of Ottoman expansion across Europe.\n'
                'We trace the Danube logistics, relief coalition, and the three structural causes behind the reversal.\n\n'
                '00:00 Three Continents at Peak\n'
                '01:20 Danube Supply Bottleneck\n'
                '06:40 Relief Force at Kahlenberg\n'
                '11:10 Three Root Causes\n'
                '```\n\n'
                '### Target Search Queries\n\n'
                '- 1683 Vienna siege Ottoman\n'
                '- why Ottoman expansion stopped\n'
                '- Danube logistics Vienna siege\n\n'
                '## Thumbnail & Cover Artwork\n\n'
                '- Headline: **`THE DANUBE TRAP`**\n',
                encoding='utf-8',
            )
            verdict = episode_qa.gate(prod, 'package')
            self.assertEqual(verdict['status'], 'passed')
            self.assertEqual(verdict['platforms'], ['youtube_long'])
            self.assertEqual(verdict['chapters']['status'], 'passed')
            self.assertEqual(verdict['search_test']['missing_primary_count'], 0)


if __name__ == '__main__':
    unittest.main()
