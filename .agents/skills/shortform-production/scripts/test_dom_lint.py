"""Headless Playwright tests for dom_lint.py (Gate G5 anti-slop + readcheck hold duration) and episode_qa integration."""
from __future__ import annotations

import json
from pathlib import Path
import tempfile
import unittest

from dom_lint import lint_html_dom, lint_production_dom, required_read_seconds
from episode_qa import composition_digest


class DomLintTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.prod = Path(self.temp.name) / 'productions' / 'demo'
        self.video = self.prod / 'video'
        (self.video / 'compositions').mkdir(parents=True)
        (self.video / 'verification').mkdir()
        (self.prod / 'CONTRACT.json').write_text(json.dumps({
            'schema_version': 1,
            'format': {'width': 540, 'height': 960, 'fps': 30},
            'captions': {'region': [40, 740, 460, 140]},
            'craft': {'dom_lint': True},
        }), encoding='utf-8')

    def _write_project(self, scenes: dict[str, tuple[float, str]]):
        hosts = []
        cursor = 0.0
        for sid, (dur, html) in scenes.items():
            (self.video / 'compositions' / f'{sid}.html').write_text(
                f'<template><div id="root" style="position:relative;width:540px;height:960px;background:#F6F1DD;">{html}</div></template>',
                encoding='utf-8',
            )
            hosts.append(
                f'<div id="{sid}" class="clip" data-composition-src="compositions/{sid}.html" '
                f'data-track-kind="graphics" data-start="{cursor}" data-duration="{dur}"></div>'
            )
            cursor += dur
        (self.video / 'index.html').write_text(
            f'<!doctype html><html><body><div id="root" data-composition-id="main" data-duration="{cursor}" '
            f'data-width="540" data-height="960">{"".join(hosts)}</div></body></html>',
            encoding='utf-8',
        )

    def test_required_read_seconds_scales_with_length(self):
        self.assertEqual(required_read_seconds('Katup'), 0.4)
        self.assertGreater(required_read_seconds('Air naik melewati pipa saringan bawah'), 1.8)

    def test_clean_scene_with_readable_label_and_caption_exclusion_passes(self):
        self._write_project({
            's01': (
                3.0,
                '<div style="position:absolute;left:180px;top:300px;font-size:36px;color:#202F27;">Pipa Siphon</div>'
                '<div class="caption" style="position:absolute;left:50px;top:760px;font-size:28px;">01 / 05 tidak dihitung di area caption</div>',
            ),
        })
        report = lint_production_dom(self.prod, step=0.25)
        self.assertEqual(report['status'], 'passed', report)
        self.assertEqual(report['composition_sha256'], composition_digest(self.video))

    def test_detects_corner_chrome_counter_and_unreadable_flash_text(self):
        # Add minimal inline window.__seek to flash a 6-word sentence for only 0.2s
        flash_scene = """
        <div style="position:absolute;left:16px;top:14px;font-size:18px;letter-spacing:0.12em;text-transform:uppercase;color:#111;">01 / OVERVIEW</div>
        <div id="flash" style="position:absolute;left:80px;top:400px;font-size:32px;color:#111;">Kalimat panjang ini cuma lewat sebentar sekali</div>
        <script>
          window.__seek = (t) => {
            const el = document.getElementById('flash');
            if (el) el.style.display = (t >= 0.2 && t < 0.45) ? 'block' : 'none';
          };
        </script>
        """
        self._write_project({'s01': (3.0, flash_scene)})
        report = lint_production_dom(self.prod, step=0.2)
        self.assertEqual(report['status'], 'failed')
        rules = {h['rule'] for h in report['g5_anti_slop']['hits']}
        self.assertTrue(rules & {'C1', 'C2', 'C3'}, rules)
        self.assertGreaterEqual(report['readcheck']['fail_count'], 1)

    def test_detects_pinned_non_board_pill_across_three_scenes(self):
        pill = '<div style="position:absolute;left:180px;top:220px;font-size:28px;color:#222;">Label Diam Terus</div>'
        self._write_project({'s01': (2.0, pill), 's02': (2.0, pill), 's03': (2.0, pill)})
        report = lint_production_dom(self.prod, step=0.5)
        self.assertEqual(report['status'], 'failed')
        self.assertIn('PINNED', {h['rule'] for h in report['g5_anti_slop']['hits']})

    def test_detects_micro_chrome_c5_and_meta_stamp_c8_without_false_positives(self):
        slop_scene = """
        <div style="position:absolute;left:80px;top:160px;font-size:22px;color:#222;">SYSTEM · FLOW · 2026</div>
        <div style="position:absolute;left:80px;top:230px;font-size:22px;color:#222;">PHASE — active entry</div>
        <div style="position:absolute;left:80px;top:300px;font-size:22px;color:#222;">Explore mechanism →</div>
        <div style="position:absolute;left:80px;top:370px;padding:6px 12px;border-radius:10px;background:#fff;font-size:18px;color:#222;">ILLUSTRATIVE SAMPLE</div>
        """
        self._write_project({'s01': (3.5, slop_scene)})
        report = lint_production_dom(self.prod, step=0.5)
        self.assertEqual(report['status'], 'failed')
        hits = report['g5_anti_slop']['hits']
        rules = {h['rule'] for h in hits if h['severity'] == 'FAIL'}
        self.assertIn('C5', rules, hits)
        self.assertIn('C8', rules, hits)
        c5_hits = [h for h in hits if h['rule'] == 'C5']
        self.assertEqual(len(c5_hits), 3, c5_hits)

        # Clean diagram flow arrow in the middle and normal sentence em-dash must pass.
        clean_scene = """
        <div style="position:absolute;left:120px;top:240px;font-size:32px;color:#202F27;">Air → Pipa</div>
        <div style="position:absolute;left:120px;top:320px;font-size:32px;color:#202F27;">Air naik — lalu keluar</div>
        """
        self._write_project({'s01': (4.0, clean_scene)})
        clean_report = lint_production_dom(self.prod, step=0.5)
        self.assertEqual(clean_report['status'], 'passed', clean_report)

    def test_detects_uniform_saas_card_kit_s1(self):
        cards = """
        <div style="position:absolute;left:40px;top:160px;width:460px;height:140px;background:#fff;border-radius:14px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:16px;font-size:24px;color:#222;">Kartu Satu</div>
        <div style="position:absolute;left:40px;top:330px;width:460px;height:140px;background:#fff;border-radius:14px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:16px;font-size:24px;color:#222;">Kartu Dua</div>
        <div style="position:absolute;left:40px;top:500px;width:460px;height:140px;background:#fff;border-radius:14px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:16px;font-size:24px;color:#222;">Kartu Tiga</div>
        """
        self._write_project({'s01': (3.5, cards)})
        report = lint_production_dom(self.prod, step=0.5)
        self.assertEqual(report['status'], 'failed')
        self.assertIn('S1', {h['rule'] for h in report['g5_anti_slop']['hits']}, report)

        # Captured real UI cards are exempt from S1.
        captured = cards.replace('<div style=', '<div data-ui="captured" style=')
        self._write_project({'s01': (3.5, captured)})
        cap_report = lint_production_dom(self.prod, step=0.5)
        self.assertNotIn('S1', {h['rule'] for h in cap_report['g5_anti_slop']['hits']}, cap_report)

    def test_advisory_warnings_t2_and_a1_do_not_fail_passing_scene(self):
        cream_serif = """
        <div style="position:absolute;inset:0;background:#F4F1EA;">
          <h1 style="position:absolute;left:60px;top:240px;font-family:Georgia,serif;font-size:56px;color:#1D1A17;font-style:normal;">
            Kenapa air <em style="font-style:italic;color:#D97757;">selalu</em> naik
          </h1>
        </div>
        """
        self._write_project({'s01': (4.0, cream_serif)})
        report = lint_production_dom(self.prod, step=0.5)
        self.assertEqual(report['status'], 'passed', report)
        self.assertGreaterEqual(report['g5_anti_slop']['warning_count'], 2, report)
        warn_rules = {h['rule'] for h in report['g5_anti_slop']['hits'] if h['severity'] == 'WARN'}
        self.assertEqual(warn_rules, {'A1', 'T2'}, report)

        dark_acid = """
        <div style="position:absolute;inset:0;background:#0B0B0B;">
          <div style="position:absolute;left:80px;top:260px;font-size:46px;color:#A3E635;">Tekanan Balik</div>
        </div>
        """
        self._write_project({'s01': (3.5, dark_acid)})
        dark_report = lint_production_dom(self.prod, step=0.5)
        self.assertEqual(dark_report['status'], 'passed', dark_report)
        self.assertIn('A1', {h['rule'] for h in dark_report['g5_anti_slop']['hits'] if h['severity'] == 'WARN'})

    def test_lint_html_direction_peek_scans_stages_and_ignores_outer_chrome(self):
        peek_path = Path(self.temp.name) / 'direction-peek-demo.html'
        peek_path.write_text("""<!doctype html>
<html>
<head><meta charset="utf-8"><style>
  body { margin: 0; font-family: sans-serif; background: #fff; color: #111; }
  .grid { display: flex; gap: 24px; padding: 20px; }
  .stage { position: relative; width: 270px; height: 480px; overflow: hidden; background: #1E3A5F; color: #fff; }
</style></head>
<body>
  <header>
    <div>01 / 02 · DIRECTION PEEK · DRAFT</div>
    <button>Compare all →</button>
  </header>
  <div class="grid">
    <div>
      <div class="stage" data-stage="dir-clean">
        <svg width="220" height="220" style="position:absolute;left:25px;top:90px;"><circle cx="110" cy="110" r="85" fill="#F2C14E"/></svg>
        <div style="position:absolute;left:40px;top:330px;font-size:24px;font-weight:700;">12 liter</div>
        <div class="caption" style="position:absolute;left:20px;top:410px;font-size:16px;">Air mengalir tanpa pompa</div>
      </div>
      <div class="info-strip">ILLUSTRATIVE · PROXY · SRC: brief</div>
    </div>
    <div>
      <div class="stage" data-stage="dir-slop">
        <div style="position:absolute;left:16px;top:14px;font-size:12px;">ILLUSTRATIVE SAMPLE</div>
        <div style="position:absolute;left:24px;top:80px;font-size:14px;">PHASE — mechanism</div>
        <div style="position:absolute;left:24px;top:150px;font-size:16px;">Label Satu</div>
        <div style="position:absolute;left:24px;top:200px;font-size:16px;">Label Dua</div>
        <div style="position:absolute;left:24px;top:250px;font-size:16px;">Label Tiga</div>
      </div>
    </div>
  </div>
</body>
</html>""", encoding='utf-8')
        report = lint_html_dom(peek_path, samples=2, sample_interval=0.1)
        self.assertEqual(report['mode'], 'html_stages')
        self.assertEqual(report['stage_selector'], '[data-stage]')
        self.assertEqual(report['stages_checked'], 2)
        self.assertEqual(report['status'], 'failed')
        by_stage = {}
        for h in report['g5_anti_slop']['hits']:
            by_stage.setdefault(h['scene'], set()).add(h['rule'])
        self.assertNotIn('dir-clean', by_stage, report)
        self.assertTrue({'C5', 'C8', 'B1'}.issubset(by_stage.get('dir-slop', set())), report)

    def test_lint_html_reports_canvas_only_stages(self):
        board_path = Path(self.temp.name) / 'style-board.html'
        board_path.write_text("""<!doctype html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=1200, initial-scale=1"></head>
<body>
  <div class="study-frame" style="width:300px;height:520px;"><canvas width="300" height="520"></canvas></div>
</body>
</html>""", encoding='utf-8')
        report = lint_html_dom(board_path, samples=1)
        self.assertEqual(report['status'], 'passed')
        self.assertEqual(report['mode'], 'html_stages')
        self.assertEqual(report['canvas_only_stages'], ['stage-1'])


if __name__ == '__main__':
    unittest.main()
