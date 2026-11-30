/**
 * motion-kit.js — Deterministic, frame-seekable choreography, reactive signals,
 * caption-safe 2D camera rig, spline/polygon morphing, secondary physics, 2-bone IK,
 * and tactile lighting passes for HyperFrames Canvas 2D and SVG compositions.
 *
 * Contract: Pure function of explicit time `t` and deterministic seeds.
 * Zero Math.random(), zero wall-clock timers, zero inter-frame mutable state.
 * Safe for out-of-order, backward, parallel, and repeated HyperFrames seeks.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MotionKit = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. Deterministic PRNG, Math & Measured Easings
  // ---------------------------------------------------------------------------

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function lerp(a, b, p) {
    return a + (b - a) * p;
  }

  function span(t, start, end) {
    if (end <= start) return t >= start ? 1 : 0;
    return clamp01((t - start) / (end - start));
  }

  function logZoom(scaleStart, scaleEnd, progress) {
    const p = clamp01(progress);
    if (scaleStart <= 0 || scaleEnd <= 0) return lerp(scaleStart, scaleEnd, p);
    return scaleStart * Math.pow(scaleEnd / scaleStart, p);
  }

  function hashSeed(input) {
    const str = String(input);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = (typeof seed === 'string' ? hashSeed(seed) : seed) >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const EASE = {
    linear: (p) => clamp01(p),
    smooth: (p) => {
      const u = clamp01(p);
      return u * u * (3 - 2 * u);
    },
    'sine.in': (p) => 1 - Math.cos((clamp01(p) * Math.PI) / 2),
    'sine.out': (p) => Math.sin((clamp01(p) * Math.PI) / 2),
    'sine.inOut': (p) => -(Math.cos(Math.PI * clamp01(p)) - 1) / 2,
    'power2.in': (p) => {
      const u = clamp01(p);
      return u * u;
    },
    'power2.out': (p) => {
      const u = clamp01(p);
      return 1 - (1 - u) * (1 - u);
    },
    'power2.inOut': (p) => {
      const u = clamp01(p);
      return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    },
    'power3.in': (p) => {
      const u = clamp01(p);
      return u * u * u;
    },
    'power3.out': (p) => 1 - Math.pow(1 - clamp01(p), 3),
    'power3.inOut': (p) => {
      const u = clamp01(p);
      return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    },
    'power4.in': (p) => Math.pow(clamp01(p), 4),
    'power4.out': (p) => 1 - Math.pow(1 - clamp01(p), 4),
    'quint.out': (p) => 1 - Math.pow(1 - clamp01(p), 5),
    'expo.in': (p) => {
      const u = clamp01(p);
      return u === 0 ? 0 : Math.pow(2, 10 * u - 10);
    },
    'expo.out': (p) => {
      const u = clamp01(p);
      return u === 1 ? 1 : 1 - Math.pow(2, -10 * u);
    },
    'expo.inOut': (p) => {
      const u = clamp01(p);
      if (u === 0 || u === 1) return u;
      return u < 0.5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2;
    },
    'back.out': (p) => {
      const u = clamp01(p);
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
    },
  };

  function ease(nameOrFn, p) {
    if (typeof nameOrFn === 'function') return nameOrFn(clamp01(p));
    const fn = EASE[nameOrFn || 'linear'] || EASE.linear;
    return fn(clamp01(p));
  }

  // ---------------------------------------------------------------------------
  // 2. Perceptual OKLCH Color Mixing (avoids muddy RGB midpoints)
  // ---------------------------------------------------------------------------

  function _parseHex(hex) {
    let h = String(hex || '#000000').trim().replace(/^#/, '');
    if (h.length === 3 || h.length === 4) {
      h = h
        .split('')
        .map((c) => c + c)
        .join('');
    }
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    const a = h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return [r, g, b, a];
  }

  function _srgbToLinear(c) {
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }

  function _linearToSrgb(c) {
    const v = clamp01(c);
    return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  }

  function _rgbToOklch(r, g, b) {
    const lr = _srgbToLinear(r);
    const lg = _srgbToLinear(g);
    const lb = _srgbToLinear(b);
    const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
    const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
    const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const C = Math.hypot(A, B);
    const H = C < 1e-6 ? 0 : Math.atan2(B, A);
    return [L, C, H];
  }

  function _oklchToRgb(L, C, H) {
    const A = C * Math.cos(H);
    const B = C * Math.sin(H);
    const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
    const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
    const s_ = L - 0.0894841775 * A - 1.291485548 * B;
    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;
    const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
    return [_linearToSrgb(lr), _linearToSrgb(lg), _linearToSrgb(lb)];
  }

  function _byteHex(v) {
    return Math.round(clamp01(v) * 255)
      .toString(16)
      .padStart(2, '0');
  }

  function lerpOklch(hexA, hexB, progress) {
    const p = clamp01(progress);
    const a = _parseHex(hexA);
    const b = _parseHex(hexB);
    const [L1, C1, H1] = _rgbToOklch(a[0], a[1], a[2]);
    const [L2, C2, H2] = _rgbToOklch(b[0], b[1], b[2]);

    const L = lerp(L1, L2, p);
    const C = lerp(C1, C2, p);
    let H;
    if (C1 < 1e-4) {
      H = H2;
    } else if (C2 < 1e-4) {
      H = H1;
    } else {
      let dH = H2 - H1;
      while (dH > Math.PI) dH -= Math.PI * 2;
      while (dH < -Math.PI) dH += Math.PI * 2;
      H = H1 + dH * p;
    }

    const [r, g, bl] = _oklchToRgb(L, C, H);
    const alpha = lerp(a[3], b[3], p);
    if (alpha < 0.998) {
      return `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(bl * 255)},${+alpha.toFixed(3)})`;
    }
    return `#${_byteHex(r)}${_byteHex(g)}${_byteHex(bl)}`;
  }

  // ---------------------------------------------------------------------------
  // 3. Closed-Form Springs, Reactive Tracks & Impulse Trains
  // ---------------------------------------------------------------------------

  function springAt(t, t0, opts) {
    const o = opts || {};
    const from = o.from !== undefined ? o.from : 0;
    const to = o.to !== undefined ? o.to : 1;
    const dt = t - (t0 || 0);
    if (dt <= 0) return from;
    const zeta = o.zeta !== undefined ? o.zeta : 0.8;
    const omega = o.omega !== undefined ? o.omega : 16.0;
    const v0 = o.velocity || 0;
    const x0 = from - to;
    let disp;
    if (Math.abs(zeta - 1.0) < 1e-4) {
      disp = (x0 + (v0 + omega * x0) * dt) * Math.exp(-omega * dt);
    } else if (zeta < 1.0) {
      const wd = omega * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta));
      const A = x0;
      const B = (v0 + zeta * omega * x0) / wd;
      disp = Math.exp(-zeta * omega * dt) * (A * Math.cos(wd * dt) + B * Math.sin(wd * dt));
    } else {
      const s = Math.sqrt(zeta * zeta - 1);
      const r1 = -omega * (zeta - s);
      const r2 = -omega * (zeta + s);
      const c2 = (v0 - r1 * x0) / (r2 - r1);
      const c1 = x0 - c2;
      disp = c1 * Math.exp(r1 * dt) + c2 * Math.exp(r2 * dt);
    }
    return to + disp;
  }

  /**
   * Sum closed-form damped impulse responses over a schedule of hit timestamps.
   * Each event can be a number `t0` or `{ t, amp, omega, zeta, maxAge }`.
   */
  function impulseTrain(t, events, opts) {
    const o = opts || {};
    const defAmp = o.amp !== undefined ? o.amp : 1.0;
    const defOmega = o.omega !== undefined ? o.omega : 26.0;
    const defZeta = o.zeta !== undefined ? o.zeta : 0.42;
    const defMaxAge = o.maxAge !== undefined ? o.maxAge : 0.85;
    let total = 0;
    if (!events || !events.length) return 0;
    for (let i = 0; i < events.length; i++) {
      const ev = typeof events[i] === 'number' ? { t: events[i] } : events[i];
      const dt = t - ev.t;
      const maxAge = ev.maxAge !== undefined ? ev.maxAge : defMaxAge;
      if (dt <= 0 || dt > maxAge) continue;
      const amp = ev.amp !== undefined ? ev.amp : defAmp;
      const omega = ev.omega !== undefined ? ev.omega : defOmega;
      const zeta = ev.zeta !== undefined ? ev.zeta : defZeta;
      const wd = omega * Math.sqrt(Math.max(0.05, 1 - Math.min(0.99, zeta) * Math.min(0.99, zeta)));
      total += amp * Math.exp(-zeta * omega * dt) * Math.sin(wd * dt);
    }
    return total;
  }

  function _interpValue(a, b, p, useLog) {
    if (typeof a === 'number' && typeof b === 'number') {
      return useLog ? logZoom(a, b, p) : lerp(a, b, p);
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      const len = Math.min(a.length, b.length);
      const out = new Array(len);
      for (let i = 0; i < len; i++) out[i] = lerp(a[i], b[i], p);
      return out;
    }
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      const out = {};
      const keys = Object.keys(a);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        if (typeof a[k] === 'number' && typeof b[k] === 'number') {
          out[k] = lerp(a[k], b[k], p);
        } else {
          out[k] = p < 0.5 ? a[k] : b[k];
        }
      }
      return out;
    }
    return p < 0.5 ? a : b;
  }

  /**
   * Keyframed deterministic track: returns a seekable signal function `fn(t)` with
   * `.velocity(t)` and `.derive(mapper)` (Motion Canvas signal ergonomics, zero state).
   */
  function track(keyframes, opts) {
    const o = opts || {};
    const sorted = (keyframes || []).slice().sort((a, b) => a.t - b.t);
    const fn = function (t) {
      if (!sorted.length) return 0;
      if (t <= sorted[0].t) return sorted[0].v;
      const last = sorted[sorted.length - 1];
      if (t >= last.t) return last.v;
      for (let i = 0; i < sorted.length - 1; i++) {
        const k0 = sorted[i];
        const k1 = sorted[i + 1];
        if (t >= k0.t && t <= k1.t) {
          const raw = span(t, k0.t, k1.t);
          const p = ease(k1.ease !== undefined ? k1.ease : o.ease || 'power2.inOut', raw);
          return _interpValue(k0.v, k1.v, p, Boolean(k1.log || o.log));
        }
      }
      return last.v;
    };
    fn.velocity = function (t, dt) {
      const h = dt || 1 / 60;
      const v1 = fn(t + h * 0.5);
      const v0 = fn(t - h * 0.5);
      if (typeof v1 === 'number' && typeof v0 === 'number') return (v1 - v0) / h;
      if (Array.isArray(v1) && Array.isArray(v0)) {
        return v1.map((x, i) => (x - v0[i]) / h);
      }
      return 0;
    };
    fn.derive = function (mapper) {
      return computed([fn], mapper);
    };
    return fn;
  }

  function signal(valOrFn) {
    const fn = typeof valOrFn === 'function' ? valOrFn : () => valOrFn;
    fn.derive = (mapper) => computed([fn], mapper);
    return fn;
  }

  function computed(deps, mapper) {
    const fn = function (t) {
      const args = new Array(deps.length);
      for (let i = 0; i < deps.length; i++) args[i] = deps[i](t);
      return mapper.apply(null, args.concat([t]));
    };
    fn.derive = (nextMapper) => computed([fn], nextMapper);
    return fn;
  }

  // ---------------------------------------------------------------------------
  // 4. Caption-Safe 2D Virtual Camera Rig
  // ---------------------------------------------------------------------------

  function velocityHandoff(t, opts) {
    const o = opts || {};
    const tCut = o.tCut || 0;
    const dur = Math.max(0.05, o.duration || 0.35);
    const vx = o.vx || 0;
    const vy = o.vy || 0;
    const mode = o.direction || 'in'; // 'out' accelerates into tCut, 'in' decelerates from tCut

    if (mode === 'out') {
      const u = span(t, tCut - dur, tCut);
      if (u <= 0) return { dx: 0, dy: 0, p: 0 };
      const p = EASE['power2.in'](u);
      // Integrate velocity ramp: travel = 0.5 * v * dur * p
      return { dx: vx * dur * 0.5 * p, dy: vy * dur * 0.5 * p, p };
    }
    const u = span(t, tCut, tCut + dur);
    if (u >= 1) return { dx: 0, dy: 0, p: 1 };
    const p = EASE['expo.out'](u);
    const rem = 1 - p;
    return { dx: -vx * dur * 0.35 * rem, dy: -vy * dur * 0.35 * rem, p };
  }

  function createCamera2D(opts) {
    const o = opts || {};
    const worldW = o.worldWidth || o.width || 1080;
    const worldH = o.worldHeight || o.height || 1920;
    const cx = worldW * 0.5;
    const cy = worldH * 0.5;
    const captionRegion = o.captionRegion || null; // { x, y, width, height } in world units
    const safeMargin = o.safeMargin !== undefined ? o.safeMargin : 18;
    const keyframes = (o.keyframes || [{ t: 0, x: cx, y: cy, zoom: 1, rot: 0 }])
      .slice()
      .sort((a, b) => a.t - b.t);
    const shakes = o.shakes || [];

    function _sampleBase(t) {
      if (keyframes.length === 1 || t <= keyframes[0].t) {
        const k = keyframes[0];
        return {
          x: k.x !== undefined ? k.x : cx,
          y: k.y !== undefined ? k.y : cy,
          zoom: k.zoom !== undefined ? k.zoom : 1,
          rot: k.rot || 0,
          focusBottomY: k.focusBottomY,
        };
      }
      const last = keyframes[keyframes.length - 1];
      if (t >= last.t) {
        return {
          x: last.x !== undefined ? last.x : cx,
          y: last.y !== undefined ? last.y : cy,
          zoom: last.zoom !== undefined ? last.zoom : 1,
          rot: last.rot || 0,
          focusBottomY: last.focusBottomY,
        };
      }
      for (let i = 0; i < keyframes.length - 1; i++) {
        const k0 = keyframes[i];
        const k1 = keyframes[i + 1];
        if (t >= k0.t && t <= k1.t) {
          const raw = span(t, k0.t, k1.t);
          const p = ease(k1.ease || 'power2.inOut', raw);
          const fb0 = k0.focusBottomY;
          const fb1 = k1.focusBottomY;
          return {
            x: lerp(k0.x !== undefined ? k0.x : cx, k1.x !== undefined ? k1.x : cx, p),
            y: lerp(k0.y !== undefined ? k0.y : cy, k1.y !== undefined ? k1.y : cy, p),
            zoom: logZoom(k0.zoom !== undefined ? k0.zoom : 1, k1.zoom !== undefined ? k1.zoom : 1, p),
            rot: lerp(k0.rot || 0, k1.rot || 0, p),
            focusBottomY: fb0 !== undefined && fb1 !== undefined ? lerp(fb0, fb1, p) : fb1 !== undefined ? fb1 : fb0,
          };
        }
      }
      return { x: cx, y: cy, zoom: 1, rot: 0, focusBottomY: undefined };
    }

    function _sampleShake(t) {
      let sx = 0,
        sy = 0,
        sr = 0;
      for (let i = 0; i < shakes.length; i++) {
        const s = shakes[i];
        const dt = t - s.t;
        const maxAge = s.maxAge !== undefined ? s.maxAge : 0.7;
        if (dt <= 0 || dt > maxAge) continue;
        const decay = s.decay !== undefined ? s.decay : 14;
        const freq = s.freq !== undefined ? s.freq : 36;
        const env = Math.exp(-decay * dt);
        const seed = hashSeed(s.seed !== undefined ? s.seed : i + 17);
        const phX = (seed % 628) / 100;
        const phY = ((seed >>> 8) % 628) / 100;
        const amp = s.amp || 0;
        sx += amp * env * Math.sin(freq * dt + phX);
        sy += amp * env * Math.cos(freq * 1.13 * dt + phY);
        sr += (s.rotAmp || 0) * env * Math.sin(freq * 0.9 * dt + phX);
      }
      return { sx, sy, sr };
    }

    function sample(t) {
      const b = _sampleBase(t);
      let camY = b.y;
      let clamped = false;

      // Auto-clamp camY so focusBottomY never drops into captionRegion.y - safeMargin
      const focusBottomY = b.focusBottomY !== undefined ? b.focusBottomY : o.focusBottomY;
      if (captionRegion && focusBottomY !== undefined && b.zoom > 0) {
        const maxAllowedScreenY = captionRegion.y - safeMargin;
        const projectedY = cy + (focusBottomY - camY) * b.zoom;
        if (projectedY > maxAllowedScreenY) {
          camY = focusBottomY - (maxAllowedScreenY - cy) / b.zoom;
          clamped = true;
        }
      }

      const sh = _sampleShake(t);
      const h = 1 / 60;
      const bNext = _sampleBase(t + h * 0.5);
      const bPrev = _sampleBase(t - h * 0.5);
      return {
        x: b.x,
        y: camY,
        zoom: b.zoom,
        rot: b.rot,
        shakeX: sh.sx,
        shakeY: sh.sy,
        shakeRot: sh.sr,
        clamped,
        vx: (bNext.x - bPrev.x) / h,
        vy: (bNext.y - bPrev.y) / h,
      };
    }

    function apply(ctx, t, parallaxFactor) {
      const f = parallaxFactor !== undefined ? parallaxFactor : 1.0;
      const c = typeof t === 'number' ? sample(t) : t;
      const z = 1 + (c.zoom - 1) * f;
      const tx = lerp(cx, c.x, f);
      const ty = lerp(cy, c.y, f);
      const sx = (c.shakeX || 0) * Math.min(1, f);
      const sy = (c.shakeY || 0) * Math.min(1, f);
      const rot = ((c.rot || 0) + (c.shakeRot || 0)) * Math.min(1, f);
      ctx.translate(cx + sx, cy + sy);
      if (Math.abs(rot) > 1e-6) ctx.rotate(rot);
      ctx.scale(z, z);
      ctx.translate(-tx, -ty);
      return c;
    }

    function worldToScreen(wx, wy, t, parallaxFactor) {
      const f = parallaxFactor !== undefined ? parallaxFactor : 1.0;
      const c = typeof t === 'number' ? sample(t) : t;
      const z = 1 + (c.zoom - 1) * f;
      const tx = lerp(cx, c.x, f);
      const ty = lerp(cy, c.y, f);
      const sx = (c.shakeX || 0) * Math.min(1, f);
      const sy = (c.shakeY || 0) * Math.min(1, f);
      const rot = ((c.rot || 0) + (c.shakeRot || 0)) * Math.min(1, f);
      const lx = (wx - tx) * z;
      const ly = (wy - ty) * z;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      return [cx + sx + lx * cosR - ly * sinR, cy + sy + lx * sinR + ly * cosR];
    }

    return { sample, apply, worldToScreen, worldWidth: worldW, worldHeight: worldH };
  }

  // ---------------------------------------------------------------------------
  // 5. Splines, Knots & Deterministic Polygon Morphing
  // ---------------------------------------------------------------------------

  function _catmullRom(p0, p1, p2, p3, u, tension) {
    const t = tension !== undefined ? tension : 0.5;
    const u2 = u * u;
    const u3 = u2 * u;
    const m1x = t * (p2[0] - p0[0]);
    const m1y = t * (p2[1] - p0[1]);
    const m2x = t * (p3[0] - p1[0]);
    const m2y = t * (p3[1] - p1[1]);
    const h00 = 2 * u3 - 3 * u2 + 1;
    const h10 = u3 - 2 * u2 + u;
    const h01 = -2 * u3 + 3 * u2;
    const h11 = u3 - u2;
    return [
      h00 * p1[0] + h10 * m1x + h01 * p2[0] + h11 * m2x,
      h00 * p1[1] + h10 * m1y + h01 * p2[1] + h11 * m2y,
    ];
  }

  function createSpline(knots, opts) {
    const o = opts || {};
    const closed = Boolean(o.closed);
    const tension = o.tension !== undefined ? o.tension : 0.5;
    const samplesPerSeg = Math.max(6, o.samplesPerSeg || 18);
    const pts = (knots || []).map((k) => [k[0], k[1]]);

    const dense = [];
    const cumLen = [0];
    if (pts.length >= 2) {
      const segCount = closed ? pts.length : pts.length - 1;
      for (let i = 0; i < segCount; i++) {
        const idx = (k) => {
          if (closed) return (k + pts.length) % pts.length;
          return clamp(k, 0, pts.length - 1);
        };
        const p0 = pts[idx(i - 1)];
        const p1 = pts[idx(i)];
        const p2 = pts[idx(i + 1)];
        const p3 = pts[idx(i + 2)];
        const steps = i === segCount - 1 ? samplesPerSeg : samplesPerSeg - 1;
        for (let s = 0; s <= steps; s++) {
          if (i > 0 && s === 0) continue;
          const u = s / samplesPerSeg;
          const pt = _catmullRom(p0, p1, p2, p3, u, tension);
          if (dense.length) {
            const prev = dense[dense.length - 1];
            cumLen.push(cumLen[cumLen.length - 1] + Math.hypot(pt[0] - prev[0], pt[1] - prev[1]));
          }
          dense.push(pt);
        }
      }
    } else if (pts.length === 1) {
      dense.push(pts[0]);
    }

    const totalLength = cumLen[cumLen.length - 1] || 0;

    function pointAt(u) {
      if (!dense.length) return [0, 0];
      if (dense.length === 1 || totalLength <= 1e-6) return dense[0].slice();
      const target = clamp01(u) * totalLength;
      let lo = 0;
      let hi = cumLen.length - 1;
      while (lo < hi - 1) {
        const mid = (lo + hi) >> 1;
        if (cumLen[mid] <= target) lo = mid;
        else hi = mid;
      }
      const segLen = Math.max(1e-6, cumLen[hi] - cumLen[lo]);
      const f = clamp01((target - cumLen[lo]) / segLen);
      return [lerp(dense[lo][0], dense[hi][0], f), lerp(dense[lo][1], dense[hi][1], f)];
    }

    function tangentAt(u) {
      const du = 0.004;
      const a = pointAt(clamp01(u - du));
      const b = pointAt(clamp01(u + du));
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      return [dx / len, dy / len, Math.atan2(dy, dx)];
    }

    function slice(start, end, stepPx) {
      const s0 = clamp01(start !== undefined ? start : 0);
      const s1 = clamp01(end !== undefined ? end : 1);
      if (s1 <= s0 || totalLength <= 1e-6) return [];
      const segLen = totalLength * (s1 - s0);
      const step = Math.max(2, stepPx || 5);
      const count = Math.max(2, Math.ceil(segLen / step) + 1);
      const out = new Array(count);
      for (let i = 0; i < count; i++) {
        out[i] = pointAt(lerp(s0, s1, i / (count - 1)));
      }
      return out;
    }

    function drawRange(ctx, start, end, drawOpts) {
      const d = drawOpts || {};
      const seg = slice(start, end, d.stepPx || 4);
      if (seg.length < 2) return;
      ctx.save();
      if (d.opacity !== undefined) ctx.globalAlpha *= d.opacity;
      ctx.strokeStyle = d.stroke || d.color || '#172B3B';
      ctx.lineWidth = d.lineWidth || d.width || 3;
      ctx.lineCap = d.lineCap || 'round';
      ctx.lineJoin = d.lineJoin || 'round';
      if (d.dash) ctx.setLineDash(d.dash);
      ctx.beginPath();
      ctx.moveTo(seg[0][0], seg[0][1]);
      for (let i = 1; i < seg.length; i++) ctx.lineTo(seg[i][0], seg[i][1]);
      ctx.stroke();
      if (d.arrow && seg.length >= 2) {
        const tip = seg[seg.length - 1];
        const prev = seg[seg.length - 2];
        const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
        const sz = d.arrowSize || (d.lineWidth || 3) * 3.2;
        ctx.setLineDash([]);
        ctx.fillStyle = d.stroke || d.color || '#172B3B';
        ctx.beginPath();
        ctx.moveTo(tip[0], tip[1]);
        ctx.lineTo(tip[0] - sz * Math.cos(ang - 0.48), tip[1] - sz * Math.sin(ang - 0.48));
        ctx.lineTo(tip[0] - sz * Math.cos(ang + 0.48), tip[1] - sz * Math.sin(ang + 0.48));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    return { totalLength, pointAt, tangentAt, slice, drawRange };
  }

  function _polygonSignedArea(poly) {
    let area = 0;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      area += (poly[j][0] + poly[i][0]) * (poly[j][1] - poly[i][1]);
    }
    return area * 0.5;
  }

  function resamplePolygon(poly, count) {
    const n = Math.max(3, count || 48);
    if (!poly || poly.length < 3) return [];
    // Normalize winding to clockwise in canvas Y-down coordinates so morphs never flip inside out
    let pts = poly.map((p) => [p[0], p[1]]);
    if (_polygonSignedArea(pts) < 0) pts.reverse();

    // Rotate starting vertex to topmost-leftmost so correspondence is canonical
    let startIdx = 0;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i][1] < pts[startIdx][1] - 1e-4 || (Math.abs(pts[i][1] - pts[startIdx][1]) <= 1e-4 && pts[i][0] < pts[startIdx][0])) {
        startIdx = i;
      }
    }
    pts = pts.slice(startIdx).concat(pts.slice(0, startIdx));

    const closed = pts.concat([pts[0]]);
    const cum = [0];
    for (let i = 1; i < closed.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(closed[i][0] - closed[i - 1][0], closed[i][1] - closed[i - 1][1]));
    }
    const total = cum[cum.length - 1] || 1;
    const out = new Array(n);
    let seg = 0;
    for (let k = 0; k < n; k++) {
      const target = (total * k) / n;
      while (seg < cum.length - 2 && cum[seg + 1] < target) seg++;
      const segLen = Math.max(1e-6, cum[seg + 1] - cum[seg]);
      const f = clamp01((target - cum[seg]) / segLen);
      out[k] = [
        +(lerp(closed[seg][0], closed[seg + 1][0], f)).toFixed(2),
        +(lerp(closed[seg][1], closed[seg + 1][1], f)).toFixed(2),
      ];
    }
    return out;
  }

  function morphPolygon(polyA, polyB, progress, opts) {
    const o = opts || {};
    const p = ease(o.ease || 'power2.inOut', clamp01(progress));
    const samples = o.samples || 48;
    const a = resamplePolygon(polyA, samples);
    const b = resamplePolygon(polyB, samples);
    const len = Math.min(a.length, b.length);
    const out = new Array(len);
    for (let i = 0; i < len; i++) {
      out[i] = [+(lerp(a[i][0], b[i][0], p)).toFixed(2), +(lerp(a[i][1], b[i][1], p)).toFixed(2)];
    }
    return out;
  }

  function polygonToSvgPath(poly) {
    if (!poly || poly.length < 3) return '';
    const parts = [`M ${poly[0][0]} ${poly[0][1]}`];
    for (let i = 1; i < poly.length; i++) parts.push(`L ${poly[i][0]} ${poly[i][1]}`);
    parts.push('Z');
    return parts.join(' ');
  }

  function drawPolygon(ctx, poly, opts) {
    if (!poly || poly.length < 3) return;
    const o = opts || {};
    ctx.save();
    if (o.opacity !== undefined) ctx.globalAlpha *= o.opacity;
    ctx.beginPath();
    ctx.moveTo(poly[0][0], poly[0][1]);
    for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]);
    ctx.closePath();
    if (o.fill) {
      ctx.fillStyle = o.fill;
      ctx.fill();
    }
    if (o.stroke) {
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.lineWidth || 2;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 6. Cartoon Physics, Secondary Motion & 2-Bone Analytic IK
  // ---------------------------------------------------------------------------

  /**
   * Anticipation pullback followed by decisive launch (and optional damped spring settle).
   */
  function anticipateThenMove(t, opts) {
    const o = opts || {};
    const t0 = o.t0 || 0;
    const dur = Math.max(0.05, o.duration || 0.55);
    const from = o.from !== undefined ? o.from : 0;
    const to = o.to !== undefined ? o.to : 1;
    const delta = to - from;
    const antiFrac = clamp(o.anticipateFrac !== undefined ? o.anticipateFrac : 0.24, 0.05, 0.45);
    const pullBack = o.pullBack !== undefined ? o.pullBack : 0.14;
    const u = span(t, t0, t0 + dur);
    if (u <= 0) return from;
    if (u < antiFrac) {
      const p = EASE['sine.inOut'](u / antiFrac);
      return from - delta * pullBack * p;
    }
    const launchStart = from - delta * pullBack;
    if (o.springZeta !== undefined) {
      const dtLaunch = t - (t0 + dur * antiFrac);
      return springAt(dtLaunch, 0, {
        from: launchStart,
        to,
        zeta: o.springZeta,
        omega: o.springOmega || 18,
      });
    }
    const pLaunch = ease(o.ease || 'expo.out', (u - antiFrac) / (1 - antiFrac));
    return lerp(launchStart, to, pLaunch);
  }

  /**
   * Seek-safe follow-through lag: evaluates a pure time function over a short trailing window.
   * Great for ears, tails, foliage tips, sleeves, or dangling props without frame history.
   */
  function laggedFollowThrough(valueFn, t, opts) {
    const o = opts || {};
    const lag = o.lag !== undefined ? o.lag : 0.09;
    const samples = Math.max(2, o.samples || 5);
    const decay = o.decay !== undefined ? o.decay : 2.2;
    const vNow = valueFn(t);

    if (typeof vNow === 'number') {
      let sum = 0;
      let wSum = 0;
      for (let i = 0; i < samples; i++) {
        const f = i / (samples - 1);
        const w = Math.exp(-decay * f);
        sum += valueFn(t - lag * (0.25 + 0.75 * f)) * w;
        wSum += w;
      }
      return sum / (wSum || 1);
    }
    if (Array.isArray(vNow)) {
      const out = new Array(vNow.length).fill(0);
      let wSum = 0;
      for (let i = 0; i < samples; i++) {
        const f = i / (samples - 1);
        const w = Math.exp(-decay * f);
        const sampleVal = valueFn(t - lag * (0.25 + 0.75 * f));
        for (let k = 0; k < out.length; k++) out[k] += sampleVal[k] * w;
        wSum += w;
      }
      for (let k = 0; k < out.length; k++) out[k] /= wSum || 1;
      return out;
    }
    return vNow;
  }

  /**
   * Area-preserving squash & stretch driven by instantaneous velocity (vx, vy).
   */
  function squashStretch(vx, vy, opts) {
    const o = opts || {};
    const speed = Math.hypot(vx || 0, vy || 0);
    const refSpeed = Math.max(1, o.refSpeed || 420);
    const maxStretch = o.maxStretch !== undefined ? o.maxStretch : 0.28;
    const stretch = 1 + maxStretch * (1 - Math.exp(-speed / refSpeed));
    const squash = 1 / stretch;
    return {
      scaleX: stretch,
      scaleY: squash,
      angle: speed > 1e-3 ? Math.atan2(vy, vx) : 0,
      speed,
    };
  }

  /**
   * Deterministic motion-smear trail: draws trailing ghost samples before the crisp hero draw at `t`.
   */
  function drawSmearArc(ctx, drawFn, t, opts) {
    const o = opts || {};
    const steps = Math.max(1, o.steps || 3);
    const spanSec = o.spanSec !== undefined ? o.spanSec : 0.065;
    const maxAlpha = o.maxAlpha !== undefined ? o.maxAlpha : 0.32;
    for (let i = steps; i >= 1; i--) {
      const f = i / steps;
      const sampleT = t - spanSec * f;
      ctx.save();
      ctx.globalAlpha *= maxAlpha * (1 - f * 0.75);
      drawFn(ctx, sampleT, f);
      ctx.restore();
    }
    drawFn(ctx, t, 0);
  }

  /**
   * Exact analytic 2-bone inverse kinematics for arms, legs, linkages, and levers.
   * bendDir = 1 or -1 selects the elbow/knee bend side.
   */
  function solveIK2Bone(root, target, len1, len2, bendDir) {
    const rx = root[0],
      ry = root[1];
    const tx = target[0],
      ty = target[1];
    const dx = tx - rx;
    const dy = ty - ry;
    const rawDist = Math.hypot(dx, dy);
    const minDist = Math.abs(len1 - len2) + 1e-4;
    const maxDist = len1 + len2 - 1e-4;
    const dist = clamp(rawDist, minDist, maxDist);
    const baseAngle = Math.atan2(dy, dx);

    const cosA = clamp((len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist), -1, 1);
    const side = bendDir === -1 ? -1 : 1;
    const angle1 = baseAngle + side * Math.acos(cosA);
    const jx = rx + Math.cos(angle1) * len1;
    const jy = ry + Math.sin(angle1) * len1;
    const angle2 = Math.atan2(ty - jy, tx - jx);
    const ex = jx + Math.cos(angle2) * len2;
    const ey = jy + Math.sin(angle2) * len2;

    return {
      root: [rx, ry],
      joint: [jx, jy],
      end: [ex, ey],
      angle1,
      angle2,
      reached: rawDist <= len1 + len2 + 1e-3 && rawDist >= Math.abs(len1 - len2) - 1e-3,
    };
  }

  // ---------------------------------------------------------------------------
  // 7. Tactile Lighting & Finish Helpers (Canvas 2D)
  // ---------------------------------------------------------------------------

  /**
   * Grounded ambient-occlusion contact shadow that tightens/darkens near contact (height -> 0)
   * and widens/softens as an object lifts away from its surface.
   */
  function drawContactShadow(ctx, x, y, rx, ry, opts) {
    const o = opts || {};
    const height = Math.max(0, o.height || 0);
    const maxHeight = Math.max(1, o.maxHeight || 120);
    const lift = clamp01(height / maxHeight);
    const alpha = (o.alpha !== undefined ? o.alpha : 0.34) * (1 - lift * 0.72);
    if (alpha <= 0.005) return;
    const sRx = Math.max(1, rx * (1 + lift * 0.45));
    const sRy = Math.max(1, ry * (1 + lift * 0.35));
    const rgb = o.rgb || '18, 14, 24';

    ctx.save();
    ctx.translate(x, y);
    if (o.rotation) ctx.rotate(o.rotation);
    ctx.scale(1, sRy / sRx);
    const grad = ctx.createRadialGradient(0, 0, sRx * 0.12, 0, 0, sRx);
    grad.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
    grad.addColorStop(0.58, `rgba(${rgb}, ${(alpha * 0.48).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, sRx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * Deterministic dappled light / paranet shade bands for living-world depth & atmosphere.
   */
  function drawDappledLight(ctx, bounds, opts) {
    const o = opts || {};
    const bx = bounds.x || 0;
    const by = bounds.y || 0;
    const bw = bounds.w || bounds.width || 400;
    const bh = bounds.h || bounds.height || 400;
    const count = Math.max(2, o.count || 7);
    const angle = ((o.angleDeg !== undefined ? o.angleDeg : -28) * Math.PI) / 180;
    const alpha = o.alpha !== undefined ? o.alpha : 0.14;
    const t = o.time || 0;
    const drift = o.drift !== undefined ? o.drift : 6;
    const rand = mulberry32(o.seed !== undefined ? o.seed : 'dappled-light');
    const color = o.color || '#FFF4C2';

    ctx.save();
    ctx.beginPath();
    ctx.rect(bx, by, bw, bh);
    ctx.clip();
    ctx.translate(bx + bw * 0.5, by + bh * 0.5);
    ctx.rotate(angle);
    if (o.composite) ctx.globalCompositeOperation = o.composite;

    const diag = Math.hypot(bw, bh);
    for (let i = 0; i < count; i++) {
      const f = (i + 0.5) / count - 0.5;
      const jitter = (rand() - 0.5) * (diag / count) * 0.45;
      const bandW = (diag / count) * (0.34 + rand() * 0.28);
      const sway = Math.sin(t * (0.9 + rand() * 0.6) + i * 1.7) * drift;
      const cx = f * diag + jitter + sway;
      const grad = ctx.createLinearGradient(cx - bandW, 0, cx + bandW, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, color);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = alpha * (0.7 + rand() * 0.45);
      ctx.fillStyle = grad;
      ctx.fillRect(cx - bandW, -diag * 0.6, bandW * 2, diag * 1.2);
    }
    ctx.restore();
  }

  /**
   * Crisp diagonal metallic/glass specular sheen sweeping across a rectangular or polygonal surface.
   */
  function drawSpecularSweep(ctx, region, progress, opts) {
    const p = clamp01(progress);
    if (p <= 0 || p >= 1) return;
    const o = opts || {};
    const bandWidth = o.bandWidth || 22;
    const alpha = (o.alpha !== undefined ? o.alpha : 0.55) * Math.sin(p * Math.PI);
    const angle = ((o.angleDeg !== undefined ? o.angleDeg : -32) * Math.PI) / 180;

    let minX = 1e9,
      minY = 1e9,
      maxX = -1e9,
      maxY = -1e9;
    ctx.save();
    ctx.beginPath();
    if (Array.isArray(region)) {
      for (let i = 0; i < region.length; i++) {
        const pt = region[i];
        if (i === 0) ctx.moveTo(pt[0], pt[1]);
        else ctx.lineTo(pt[0], pt[1]);
        minX = Math.min(minX, pt[0]);
        minY = Math.min(minY, pt[1]);
        maxX = Math.max(maxX, pt[0]);
        maxY = Math.max(maxY, pt[1]);
      }
      ctx.closePath();
    } else {
      minX = region.x;
      minY = region.y;
      maxX = region.x + (region.w || region.width);
      maxY = region.y + (region.h || region.height);
      ctx.rect(minX, minY, maxX - minX, maxY - minY);
    }
    ctx.clip();

    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const diag = Math.hypot(maxX - minX, maxY - minY) + bandWidth * 2;
    const offset = lerp(-diag * 0.55, diag * 0.55, p);

    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const grad = ctx.createLinearGradient(offset - bandWidth, 0, offset + bandWidth, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.45, `rgba(255,255,255,${(alpha * 0.85).toFixed(3)})`);
    grad.addColorStop(0.55, `rgba(255,255,255,${alpha.toFixed(3)})`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(offset - bandWidth, -diag, bandWidth * 2, diag * 2);
    ctx.restore();
  }

  return {
    clamp,
    clamp01,
    lerp,
    span,
    logZoom,
    hashSeed,
    mulberry32,
    EASE,
    ease,
    lerpOklch,
    springAt,
    impulseTrain,
    track,
    signal,
    computed,
    velocityHandoff,
    createCamera2D,
    createSpline,
    resamplePolygon,
    morphPolygon,
    polygonToSvgPath,
    drawPolygon,
    anticipateThenMove,
    laggedFollowThrough,
    squashStretch,
    drawSmearArc,
    solveIK2Bone,
    drawContactShadow,
    drawDappledLight,
    drawSpecularSweep,
  };
});
