"""Determinism, math, camera-clamping, IK, morphing, and backward-seek pixel tests for motion-kit.js."""
from __future__ import annotations

import json
from pathlib import Path
import subprocess
import tempfile
import unittest


KIT_PATH = Path(__file__).resolve().parents[2] / 'shortform-board' / 'assets' / 'procedural-kit' / 'motion-kit.js'


class MotionKitTests(unittest.TestCase):
    def test_node_tracks_signals_camera_spline_morph_ik_oklch(self):
        js = f"""
        const MK = require({json.dumps(str(KIT_PATH))});

        // 1. Track + derived signal + impulseTrain determinism
        const pressure = MK.track([
          {{ t: 0.0, v: 0.1 }},
          {{ t: 2.0, v: 0.6, ease: 'power2.inOut' }},
          {{ t: 4.0, v: 1.0, ease: 'expo.out' }},
        ]);
        const wallFlex = pressure.derive((p, t) => p * 10 + MK.impulseTrain(t, [0.5, 1.2, 2.5], {{ amp: 6, omega: 24, zeta: 0.45 }}));
        const flexA = wallFlex(1.28);
        const flexLater = wallFlex(2.55);
        const flexB = wallFlex(1.28);
        const velMid = pressure.velocity(1.0);

        // 2. OKLCH perceptual color mix (bright cyan -> warm amber must stay vibrant, not muddy grey)
        const midColor = MK.lerpOklch('#38BDF8', '#FF5A1F', 0.5);
        const startColor = MK.lerpOklch('#38BDF8', '#FF5A1F', 0.0);
        const endColor = MK.lerpOklch('#38BDF8', '#FF5A1F', 1.0);

        // 3. Caption-safe 2D Camera Rig with logZoom & focusBottomY clamping
        const cam = MK.createCamera2D({{
          worldWidth: 540,
          worldHeight: 960,
          captionRegion: {{ x: 30, y: 690, width: 480, height: 110 }},
          safeMargin: 20,
          keyframes: [
            {{ t: 0.0, x: 270, y: 480, zoom: 1.0, focusBottomY: 540 }},
            {{ t: 2.0, x: 310, y: 420, zoom: 4.0, focusBottomY: 540, ease: 'linear' }},
          ],
          shakes: [{{ t: 1.0, amp: 8, decay: 12, freq: 35, seed: 'hit-1' }}],
        }});
        // Midpoint logZoom of 1 -> 4 with linear easing is 2.0
        const camMid = cam.sample(1.0);
        const camEnd = cam.sample(2.0);
        const projEnd = cam.worldToScreen(310, 540, 2.0, 1.0);

        // 4. Velocity handoff
        const hOut = MK.velocityHandoff(1.9, {{ tCut: 2.0, duration: 0.3, vx: 300, vy: 0, direction: 'out' }});
        const hInStart = MK.velocityHandoff(2.0, {{ tCut: 2.0, duration: 0.3, vx: 300, vy: 0, direction: 'in' }});
        const hInDone = MK.velocityHandoff(2.35, {{ tCut: 2.0, duration: 0.3, vx: 300, vy: 0, direction: 'in' }});

        // 5. Spline arc-length & slicing
        const sp = MK.createSpline([[0, 0], [100, 0], [200, 100], [300, 100]]);
        const midPt = sp.pointAt(0.5);
        const tanMid = sp.tangentAt(0.5);
        const segHalf = sp.slice(0.2, 0.7, 10);

        // 6. Polygon morphing (square -> triangle)
        const sq = [[0, 0], [100, 0], [100, 100], [0, 100]];
        const tri = [[50, 0], [100, 100], [0, 100]];
        const m0 = MK.morphPolygon(sq, tri, 0, {{ samples: 36 }});
        const m5 = MK.morphPolygon(sq, tri, 0.5, {{ samples: 36 }});
        const m1 = MK.morphPolygon(sq, tri, 1, {{ samples: 36 }});

        // 7. Anticipate, laggedFollowThrough, squashStretch, 2-bone IK
        const antiPre = MK.anticipateThenMove(0.10, {{ t0: 0, duration: 1.0, from: 0, to: 100, anticipateFrac: 0.25, pullBack: 0.15 }});
        const antiEnd = MK.anticipateThenMove(1.0, {{ t0: 0, duration: 1.0, from: 0, to: 100, anticipateFrac: 0.25, pullBack: 0.15 }});
        const leadFn = (t) => Math.max(0, t) * 100;
        const lagVal = MK.laggedFollowThrough(leadFn, 1.0, {{ lag: 0.12, samples: 5 }});
        const ss = MK.squashStretch(500, 0, {{ refSpeed: 400, maxStretch: 0.28 }});
        const ik = MK.solveIK2Bone([0, 0], [60, 0], 50, 50, 1);
        const len1Actual = Math.hypot(ik.joint[0] - ik.root[0], ik.joint[1] - ik.root[1]);
        const len2Actual = Math.hypot(ik.end[0] - ik.joint[0], ik.end[1] - ik.joint[1]);
        const endErr = Math.hypot(ik.end[0] - 60, ik.end[1] - 0);

        console.log(JSON.stringify({{
          flexDeterministic: flexA === flexB && flexA !== flexLater,
          velPositive: velMid > 0,
          oklchValid: /^#[0-9a-f]{{6}}$/i.test(midColor) && startColor.toLowerCase() === '#38bdf8' && endColor.toLowerCase() === '#ff5a1f',
          midColor,
          camMidZoom: camMid.zoom,
          camClamped: camEnd.clamped,
          captionSafe: projEnd[1] <= 670.5,
          handoffOk: hOut.dx > 0 && hInStart.dx < 0 && hInDone.dx === 0,
          splineOk: sp.totalLength > 300 && midPt[0] > 100 && midPt[0] < 200 && Math.abs(Math.hypot(tanMid[0], tanMid[1]) - 1) < 1e-3 && segHalf.length >= 4,
          morphOk: m0.length === 36 && m5.length === 36 && m1.length === 36 && JSON.stringify(m0) !== JSON.stringify(m5) && JSON.stringify(m5) !== JSON.stringify(m1),
          anticipatePulledBack: antiPre < 0 && Math.abs(antiEnd - 100) < 0.1,
          lagTrailsLead: lagVal < leadFn(1.0) && lagVal > leadFn(0.85),
          areaPreserved: Math.abs(ss.scaleX * ss.scaleY - 1.0) < 1e-6 && ss.scaleX > 1.15,
          ikAccurate: ik.reached && Math.abs(len1Actual - 50) < 1e-3 && Math.abs(len2Actual - 50) < 1e-3 && endErr < 1e-3,
        }}));
        """
        proc = subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True)
        res = json.loads(proc.stdout.strip())
        self.assertTrue(res['flexDeterministic'])
        self.assertTrue(res['velPositive'])
        self.assertTrue(res['oklchValid'], f"Unexpected OKLCH color: {res['midColor']}")
        self.assertAlmostEqual(res['camMidZoom'], 2.0, places=5)
        self.assertTrue(res['camClamped'])
        self.assertTrue(res['captionSafe'])
        self.assertTrue(res['handoffOk'])
        self.assertTrue(res['splineOk'])
        self.assertTrue(res['morphOk'])
        self.assertTrue(res['anticipatePulledBack'])
        self.assertTrue(res['lagTrailsLead'])
        self.assertTrue(res['areaPreserved'])
        self.assertTrue(res['ikAccurate'])

    def test_playwright_backward_seek_pixel_identical(self):
        from playwright.sync_api import sync_playwright

        html = f"""<!doctype html>
        <html><body style="margin:0;background:#161229;">
        <canvas id="c" width="360" height="640"></canvas>
        <script>{KIT_PATH.read_text(encoding='utf-8')}</script>
        <script>
          const ctx = document.getElementById('c').getContext('2d');
          const cam = MotionKit.createCamera2D({{
            worldWidth: 360,
            worldHeight: 640,
            captionRegion: {{ x: 20, y: 500, width: 320, height: 80 }},
            keyframes: [
              {{ t: 0.0, x: 180, y: 320, zoom: 1.0, focusBottomY: 420 }},
              {{ t: 1.5, x: 200, y: 290, zoom: 1.65, focusBottomY: 420, ease: 'power2.inOut' }},
            ],
            shakes: [{{ t: 0.75, amp: 6, decay: 12, freq: 34, seed: 'boom' }}],
          }});
          const sp = MotionKit.createSpline([[40, 260], [140, 210], [230, 310], [310, 240]]);
          const polyA = [[130, 260], [230, 260], [230, 360], [130, 360]];
          const polyB = [[180, 235], [245, 345], [115, 345]];

          window.__seek = (t) => {{
            ctx.fillStyle = MotionKit.lerpOklch('#161229', '#2B1B3D', MotionKit.span(t, 0, 1.5));
            ctx.fillRect(0, 0, 360, 640);
            ctx.save();
            cam.apply(ctx, t, 1.0);
            MotionKit.drawDappledLight(ctx, {{ x: 0, y: 0, w: 360, h: 480 }}, {{ time: t, seed: 'shade', alpha: 0.12 }});
            const lift = Math.max(0, Math.sin(t * 4) * 28);
            MotionKit.drawContactShadow(ctx, 180, 390, 56, 14, {{ height: lift, maxHeight: 80 }});
            const morphed = MotionKit.morphPolygon(polyA, polyB, MotionKit.span(t, 0.2, 1.3));
            MotionKit.drawPolygon(ctx, morphed, {{ fill: MotionKit.lerpOklch('#38BDF8', '#FFB82E', MotionKit.span(t, 0.2, 1.3)), stroke: '#191624', lineWidth: 3 }});
            MotionKit.drawSpecularSweep(ctx, morphed, MotionKit.span(t, 0.4, 1.2), {{ bandWidth: 16 }});
            sp.drawRange(ctx, 0, MotionKit.span(t, 0.1, 1.4), {{ stroke: '#C8F53B', lineWidth: 4, arrow: true }});
            const ik = MotionKit.solveIK2Bone([80, 380], [140 + Math.sin(t * 5) * 20, 310], 55, 55, -1);
            ctx.strokeStyle = '#FFFDF7';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(ik.root[0], ik.root[1]);
            ctx.lineTo(ik.joint[0], ik.joint[1]);
            ctx.lineTo(ik.end[0], ik.end[1]);
            ctx.stroke();
            ctx.restore();
          }};
        </script>
        </body></html>"""
        with tempfile.TemporaryDirectory() as td:
            page_file = Path(td) / 'scene.html'
            page_file.write_text(html, encoding='utf-8')
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                page = browser.new_page(viewport={'width': 360, 'height': 640})
                page.goto(page_file.as_uri())
                page.evaluate('window.__seek(0.85)')
                shot_first = page.screenshot()
                page.evaluate('window.__seek(1.45)')
                shot_later = page.screenshot()
                page.evaluate('window.__seek(0.15)')
                page.evaluate('window.__seek(0.85)')
                shot_reseek = page.screenshot()
                browser.close()
        self.assertNotEqual(shot_first, shot_later)
        self.assertEqual(shot_first, shot_reseek, 'Backward/out-of-order seek must produce identical pixels')


if __name__ == '__main__':
    unittest.main()
