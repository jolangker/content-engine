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
            self.assertIn('story_loop', verdict)

    def test_novelty_and_head_fake_hook_formulas_classify_bilingually(self) -> None:
        tc_id = script_lint.score_hook(
            'Telat lapor bikin denda naik 5% tiap bulan, sampai seperempat total tagihanmu.',
            lang='id',
        )
        tc_en = script_lint.score_hook(
            'Not filing costs you 5% of what you owe every month, up to a quarter of it.',
            lang='en',
        )
        hf_id = script_lint.score_hook(
            'Kamu kira masalah utamanya kurang modal — risiko terbesarnya justru salah urutan kerja.',
            lang='id',
        )
        hf_en = script_lint.score_hook(
            'You think the risk is not having the money — the bigger risk is not filing.',
            lang='en',
        )
        self.assertEqual(tc_id['formula']['id'], 'ticking-cost')
        self.assertEqual(tc_en['formula']['id'], 'ticking-cost')
        self.assertEqual(hf_id['formula']['id'], 'head-fake-contrast')
        self.assertEqual(hf_en['formula']['id'], 'head-fake-contrast')
        self.assertGreaterEqual(tc_en['properties']['STAKES'], 80)
        self.assertGreaterEqual(hf_id['verdict'], 55)
        self.assertGreaterEqual(hf_en['verdict'], 55)

    def test_story_loop_and_novelty_warnings_vs_strong_cascading_script(self) -> None:
        flat_script = (
            '# Flat Guide\n\n'
            '## Scene 1\n- **Narration:**\n'
            '  Cara mengisi formulir laporan tahunan dengan rapi di rumah setiap sore hari bersama keluarga besar agar semua arsip rumah tetap tertata rapi sepanjang musim.\n\n'
            '## Scene 2\n- **Narration:**\n'
            '  Pertama siapkan map dokumen rapi di meja kerja lalu buka berkas lampiran utama sesuai urutan abjad di folder pribadi sambil duduk tenang di ruang tamu.\n\n'
            '## Scene 3\n- **Narration:**\n'
            '  Berikutnya tuliskan identitas lengkap pada kolom atas lembar catatan lalu simpan salinan kertas di laci lemari kayu sebelah meja belajar utama di kamar depan.\n\n'
            '## Scene 4\n- **Narration:**\n'
            '  Selanjutnya periksa kembali seluruh kolom isian agar semua baris terlihat bersih rapi sebelum dikirim lewat loket layanan umum setempat pada pagi hari kerja.\n\n'
            '## Scene 5\n- **Narration:**\n'
            '  Terakhir simpan tanda terima berkas di dompet supaya mudah dicari kembali saat dibutuhkan di kemudian hari oleh anggota keluarga maupun kerabat dekat di rumah.\n\n'
            '## Scene 6\n- **Narration:**\n'
            '  Demikian langkah sederhana merapikan dokumen bulanan supaya meja kerja tetap tertata bersih dan berkas lama selalu mudah ditemukan kapan saja saat diperlukan kembali.\n'
        )
        flat_res = script_lint.lint_script_text(flat_script, contract={'voice': {'lang': 'id'}})
        flat_warns = {w['rule'] for w in flat_res['warnings']}
        self.assertGreaterEqual(flat_res['total_words'], 140)
        self.assertIn('missing-mid-rehook', flat_warns)
        self.assertIn('missing-head-fake', flat_warns)
        self.assertIn('low-novelty-proof', flat_warns)
        self.assertEqual(flat_res['story_loop']['rehook_count'], 0)

        # Silent/no-narration contract suppresses spoken story-loop advisories
        silent_res = script_lint.lint_script_text(
            flat_script,
            contract={'voice': {'lang': 'id'}, 'audio': {'narration': 'omit'}},
        )
        silent_warns = {w['rule'] for w in silent_res['warnings']}
        self.assertNotIn('missing-mid-rehook', silent_warns)
        self.assertNotIn('missing-head-fake', silent_warns)
        self.assertNotIn('low-novelty-proof', silent_warns)

        # Strong Story Loop + Illusion of Novelty script passes cleanly without story-loop warnings
        loop_script = (
            '# Tax Penalty Illusion\n\n'
            '## Scene 1 — Hook\n- **Narration:**\n'
            '  The tax penalty that hurts most is not for paying late. Remember that number — it comes back in step three.\n\n'
            '## Scene 2 — Head Fake\n- **Narration:**\n'
            '  You think the risk is not having the money ready in April. The bigger risk is failing to file the form at all.\n\n'
            '## Scene 3 — Urgency & Re-hook\n- **Narration:**\n'
            '  Not filing costs you 5% of what you owe every month, up to 25%. Wait — how does that compare to paying late?\n\n'
            '## Scene 4 — Bullseye Proof\n- **Narration:**\n'
            '  According to official IRS pages, failure to pay is only 0.5% per month — ten times smaller than not filing.\n\n'
            '## Scene 5 — Payoff\n- **Narration:**\n'
            '  Even if you cannot pay the full balance yet, filing on time cuts the monthly penalty tenfold.\n'
        )
        loop_res = script_lint.lint_script_text(loop_script, contract={'voice': {'lang': 'en'}})
        loop_warns = {w['rule'] for w in loop_res['warnings']}
        self.assertEqual(loop_res['status'], 'passed')
        self.assertNotIn('missing-mid-rehook', loop_warns)
        self.assertNotIn('missing-head-fake', loop_warns)
        self.assertNotIn('low-novelty-proof', loop_warns)
        self.assertGreaterEqual(loop_res['story_loop']['rehook_count'], 2)
        self.assertTrue(loop_res['story_loop']['novelty_signals']['contrast'])
        self.assertTrue(loop_res['story_loop']['novelty_signals']['urgency_clock'])
        self.assertTrue(loop_res['story_loop']['novelty_signals']['concrete_proof'])

    def test_longform_chapter_transition_rehook_warning(self) -> None:
        filler = 'The supply convoy moved slowly along the river valley carrying flour barrels and iron tools toward the fortress walls. ' * 4
        flat_chapters = (
            '# Longform Test\n\n'
            '## Chapter 1 (`ch01`): Arrival\n\n'
            f'### `s01` | `map` | Est. 0:00-0:30\n- **Narration:** In 1683, the army reached Vienna with 150,000 troops — yet one river bottleneck halted the push.\n\n'
            f'### `s02` | `map` | Est. 0:30-1:00\n- **Narration:** {filler}\n\n'
            '## Chapter 2 (`ch02`): Logistics\n\n'
            f'### `s03` | `map` | Est. 1:00-1:30\n- **Narration:** {filler}\n\n'
            f'### `s04` | `map` | Est. 1:30-2:00\n- **Narration:** {filler}\n\n'
            '## Chapter 3 (`ch03`): Collapse\n\n'
            f'### `s05` | `map` | Est. 2:00-2:30\n- **Narration:** {filler}\n\n'
            f'### `s06` | `map` | Est. 2:30-3:00\n- **Narration:** {filler}\n'
        )
        contract = {
            'format': {'width': 1920, 'height': 1080, 'fps': 30},
            'duration_seconds': {'min': 600, 'max': 1200},
            'voice': {'lang': 'en', 'address_mode': 'narrative'},
        }
        res_flat = script_lint.lint_script_text(flat_chapters, contract=contract)
        self.assertIn('flat-chapter-transition', {w['rule'] for w in res_flat['warnings']})
        self.assertEqual(res_flat['story_loop']['chapter_count'], 3)
        self.assertEqual(len(res_flat['story_loop']['flat_chapter_transitions']), 2)

        # Adding a re-hook at each chapter boundary clears the warning
        hooked_chapters = flat_chapters.replace(
            f'### `s02` | `map` | Est. 0:30-1:00\n- **Narration:** {filler}',
            f'### `s02` | `map` | Est. 0:30-1:00\n- **Narration:** {filler} But why did the wagons stop three miles short of the gate?',
        ).replace(
            f'### `s04` | `map` | Est. 1:30-2:00\n- **Narration:** {filler}',
            f'### `s04` | `map` | Est. 1:30-2:00\n- **Narration:** {filler} Turns out the real collapse started sixty miles upstream.',
        )
        res_hooked = script_lint.lint_script_text(hooked_chapters, contract=contract)
        self.assertNotIn('flat-chapter-transition', {w['rule'] for w in res_hooked['warnings']})
        self.assertEqual(res_hooked['story_loop']['flat_chapter_transitions'], [])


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

    def test_upper_title_case_contract_allows_all_caps_and_rejects_lowercase(self) -> None:
        # Default mode still rejects >4 all-caps words as shouting
        default_caps = package_lint.check_title(
            'TERNAK 2 KAMBING DI HALAMAN TANPA BAU! CEK KOLONGNYA',
            cover='KANDANG KAMBING ANTI BAU!',
            platforms=['instagram', 'youtube_shorts', 'facebook'],
            max_cover_words=5,
        )
        self.assertIn('shouting', {i['rule'] for i in default_caps['issues'] if i['severity'] == 'FAIL'})

        # With title_case="upper", ALL-CAPS passes cleanly and non-caps fails title-case
        upper_ok = package_lint.check_title(
            'TRIK ALAS MIRING INI BIKIN KANDANG KAMBING TETAP KERING!',
            cover='KANDANG KAMBING ANTI BAU!',
            platforms=['instagram', 'youtube_shorts', 'facebook'],
            max_cover_words=5,
            title_case='upper',
        )
        self.assertEqual([i for i in upper_ok['issues'] if i['severity'] == 'FAIL'], [])
        self.assertGreaterEqual(upper_ok['score'], 85)

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            prod = root / 'productions' / 'demo-caps'
            prod.mkdir(parents=True)
            (prod / 'CONTRACT.json').write_text(json.dumps({
                'schema_version': 1,
                'board': 'budidaya-di-halaman',
                'voice': {'lang': 'id', 'banned_phrases': ['7 perbaikan'], 'wont_claim': ['pasti untung']},
                'packaging': {
                    'shared': True,
                    'platforms': ['instagram', 'youtube_shorts', 'facebook'],
                    'max_cover_words': 5,
                    'title_case': 'upper',
                },
            }), encoding='utf-8')
            (prod / 'CONTENT_PACKAGE.md').write_text(
                '# Content Package\n\n'
                '### Recommended Title\n\n'
                '```text\n'
                'TRIK ALAS MIRING INI BIKIN 2 KAMBING HALAMAN TETAP KERING!\n'
                '```\n\n'
                '### Shared Caption\n\n'
                '```text\n'
                'TRIK ALAS MIRING INI BIKIN 2 KAMBING HALAMAN TETAP KERING!\n\n'
                'Banyak yang ragu ternak kambing di halaman gara-gara bau pesing dan kuku busuk. Di sini alas miring pemisah urin dan drum silase bikin kandang tetap kering.\n\n'
                '#bikindihalaman #kandangkambing\n'
                '```\n\n'
                '## Thumbnail & Cover Artwork\n\n'
                '- Headline: **`KANDANG KAMBING`** / **`ANTI BAU!`**\n',
                encoding='utf-8',
            )
            passed_verdict = episode_qa.gate(prod, 'package')
            self.assertEqual(passed_verdict['status'], 'passed')

            # Lowercase/Title-Case title must fail title-format when title_case="upper"
            (prod / 'CONTENT_PACKAGE.md').write_text(
                (prod / 'CONTENT_PACKAGE.md').read_text(encoding='utf-8').replace(
                    'TRIK ALAS MIRING INI BIKIN 2 KAMBING HALAMAN TETAP KERING!',
                    'Trik Alas Miring Ini Bikin 2 Kambing Halaman Tetap Kering',
                ),
                encoding='utf-8',
            )
            failed_verdict = episode_qa.gate(prod, 'package')
            self.assertEqual(failed_verdict['status'], 'failed')
            self.assertIn('title-format', {c['id'] for c in failed_verdict['checks'] if c['status'] == 'failed'})


if __name__ == '__main__':
    unittest.main()
