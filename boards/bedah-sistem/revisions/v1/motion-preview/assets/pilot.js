/**
 * Deterministic frame-seekable animation controller for Bedah Sistem 17.5s Fish Audio V3 pilot.
 * Synced to Wav2Vec2 CTC forced word timings (similarity 1.0) of Fish Audio s3-pro-free V3.
 */

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const invLerp = (a, b, v) => clamp((v - a) / Math.max(0.0001, b - a), 0, 1);
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeInOutCubic = (x) => {
  const c = clamp(x);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const easeOutBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const c = clamp(x);
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
};

export function createPilotController(doc) {
  const el = (id) => doc.getElementById(id);

  function renderAt(t) {
    // ------------------------------------------------------------------
    // BEAT 1 (0.00 - 5.85s): Paradox Hook on Kertas Halus (#F7F7F8)
    // "Kenapa dua minimarket besar selalu buka bersebelahan?" (0.04-2.64s)
    // "Padahal mereka berebut pembeli yang sama." (3.28-5.09s)
    // ------------------------------------------------------------------
    el("sc1").setAttribute("opacity", t < 5.9 ? "1" : "0");
    const conv = easeOutCubic(invLerp(0.1, 1.45, t));
    el("s1-shopA").setAttribute("transform", `translate(${(280 + 364 * conv).toFixed(1)}, 480)`);
    el("s1-shopB").setAttribute("transform", `translate(${(1352 - 364 * conv).toFixed(1)}, 480)`);

    // Electric-lime highlight wipes behind "Bersebelahan" (1.85 - 2.65s)
    const hlW = 602 * easeOutCubic(invLerp(1.85, 2.62, t));
    el("s1-lime-hl").setAttribute("width", hlW.toFixed(1));
    el("s1-dist").setAttribute("opacity", easeOutCubic(invLerp(2.05, 2.6, t)).toFixed(2));

    // Coral conflict & overlapping catchment arcs on "Padahal mereka berebut..." (3.20 - 5.45s)
    const cScale = easeOutBack(invLerp(3.18, 3.65, t));
    el("s1-coral").setAttribute("transform", `translate(1480, 566) scale(${cScale.toFixed(3)})`);
    el("s1-catch").setAttribute("opacity", easeOutCubic(invLerp(3.25, 3.95, t)).toFixed(2));
    el("s1-sub").setAttribute("opacity", easeOutCubic(invLerp(3.6, 4.1, t)).toFixed(2));

    // Continuous subtle shopper dots approaching along the street
    const walk = clamp(t / 5.45, 0, 1);
    el("s1-d1").setAttribute("cx", (260 + 290 * walk).toFixed(1));
    el("s1-d2").setAttribute("cx", (420 + 185 * walk).toFixed(1));
    el("s1-d3").setAttribute("cx", (1500 - 185 * walk).toFixed(1));
    el("s1-d4").setAttribute("cx", (1660 - 290 * walk).toFixed(1));

    // ------------------------------------------------------------------
    // BEAT 2 (5.42 - 11.15s): Data Breakdown + Elevated Pure-White Curve Card
    // "Tapi riset lokasi sendiri habis ratusan juta," (5.71-8.15s)
    // "sedangkan menempel lawan jauh lebih hemat." (8.59-10.63s)
    // ------------------------------------------------------------------
    const s2Vis = t >= 5.4 && t < 11.2;
    el("sc2").setAttribute("opacity", s2Vis ? "1" : "0");
    const s2In = easeInOutCubic(invLerp(5.42, 5.82, t));
    el("sc2").setAttribute("transform", `translate(${(1920 * (1 - s2In)).toFixed(1)}, 0)`);

    // Bar 1 (Coral Riset Sendiri) synced to 5.75 - 7.45s
    const g1 = easeOutCubic(invLerp(5.75, 7.35, t));
    el("s2-b1").setAttribute("width", (890 * g1).toFixed(1));
    el("s2-t1").setAttribute("opacity", easeOutCubic(invLerp(6.15, 6.55, t)).toFixed(2));
    el("s2-n1").setAttribute("opacity", easeOutCubic(invLerp(6.25, 6.65, t)).toFixed(2));
    el("s2-n1").textContent = `Rp${Math.round(420 * g1)} Jt`;

    // Slow coral payback line draws 6.5 - 8.2s
    const ln1 = easeOutCubic(invLerp(6.5, 8.2, t));
    el("s2-line1").setAttribute("stroke-dashoffset", (600 * (1 - ln1)).toFixed(1));

    // Bar 2 (Pitch Black Nempel) synced to 8.55 - 9.45s
    const g2 = easeOutCubic(invLerp(8.55, 9.35, t));
    el("s2-b2").setAttribute("width", (332 * g2).toFixed(1));
    el("s2-t2").setAttribute("opacity", easeOutCubic(invLerp(8.85, 9.2, t)).toFixed(2));
    el("s2-n2").setAttribute("opacity", easeOutCubic(invLerp(8.9, 9.25, t)).toFixed(2));
    el("s2-n2").textContent = `Rp${Math.round(95 * g2)} Jt`;

    // Fast black payback surge draws 8.75 - 9.90s
    const ln2 = easeOutCubic(invLerp(8.75, 9.9, t));
    el("s2-line2").setAttribute("stroke-dashoffset", (680 * (1 - ln2)).toFixed(1));
    el("s2-dot").setAttribute("opacity", easeOutCubic(invLerp(9.75, 10.05, t)).toFixed(2));
    el("s2-yr").setAttribute("opacity", easeOutCubic(invLerp(9.75, 10.15, t)).toFixed(2));

    // Tilted Lime Stamp pops right on "jauh lebih hemat." (9.82s)
    const p2 = easeOutBack(invLerp(9.82, 10.25, t));
    el("s2-pill").setAttribute("transform", `translate(468, 766) rotate(-2) scale(${p2.toFixed(3)})`);
    el("s2-sub").setAttribute("opacity", easeOutCubic(invLerp(9.1, 9.55, t)).toFixed(2));

    // ------------------------------------------------------------------
    // BEAT 3 (10.75 - 12.25s): Signature B3 Split-Shutter Bumper
    // ------------------------------------------------------------------
    const s3Vis = t >= 10.75 && t <= 12.25;
    el("sc3").setAttribute("opacity", s3Vis ? "1" : "0");
    const closeP = easeOutCubic(invLerp(10.75, 11.05, t));
    const openP = easeInOutCubic(invLerp(11.9, 12.24, t));
    const shAmt = closeP * (1 - openP);
    el("s3-top").setAttribute("y", (-540 * (1 - shAmt)).toFixed(1));
    el("s3-bot").setAttribute("y", (1080 - 540 * shAmt).toFixed(1));

    const bandAlpha = easeOutCubic(invLerp(10.98, 11.16, t)) * (1 - easeOutCubic(invLerp(11.82, 11.98, t)));
    el("s3-band").setAttribute("opacity", bandAlpha.toFixed(2));
    el("s3-txt").setAttribute("opacity", bandAlpha.toFixed(2));
    const barW = 780 * easeOutCubic(invLerp(11.1, 11.55, t)) * (1 - openP);
    el("s3-bar").setAttribute("x", (960 - barW / 2).toFixed(1));
    el("s3-bar").setAttribute("width", barW.toFixed(1));

    // ------------------------------------------------------------------
    // BEAT 4 (11.75 - 14.30s): Dark-Flip Contrast (#09090B + #A3E635)
    // "Inilah Hukum Hotelling:" (12.18 - 13.29s)
    // ------------------------------------------------------------------
    const s4Vis = t >= 11.75 && t < 14.35;
    el("sc4").setAttribute("opacity", s4Vis ? "1" : "0");
    const lift4 = easeOutCubic(invLerp(12.15, 12.75, t));
    el("s4-lime").setAttribute("transform", `translate(1008, ${(292 - 36 * lift4).toFixed(1)})`);
    const m4 = easeInOutCubic(invLerp(12.25, 13.45, t));
    el("s4-meter").setAttribute("width", (582 + 340 * m4).toFixed(1));
    const pctNum = Math.round(35 + 15 * m4);
    el("s4-pct").textContent = m4 > 0.92 ? "50%+" : `${pctNum}%`;

    // ------------------------------------------------------------------
    // BEAT 5 (13.80 - 17.50s): System Mechanism Loop + 1-Formula Synthesis
    // "trafik terbukti selalu menarik pesaing ke tengah." (13.81 - 16.25s)
    // ------------------------------------------------------------------
    const s5Vis = t >= 13.78;
    el("sc5").setAttribute("opacity", s5Vis ? "1" : "0");
    const s5In = easeInOutCubic(invLerp(13.8, 14.18, t));
    el("sc5").setAttribute("transform", `translate(0, ${(1080 * (1 - s5In)).toFixed(1)})`);

    el("s5-n1").setAttribute("opacity", easeOutCubic(invLerp(13.9, 14.15, t)).toFixed(2));
    el("s5-p1").setAttribute("stroke-dashoffset", (760 * (1 - easeOutCubic(invLerp(14.0, 14.4, t)))).toFixed(1));
    el("s5-n2").setAttribute("opacity", easeOutCubic(invLerp(14.22, 14.48, t)).toFixed(2));
    el("s5-p2").setAttribute("stroke-dashoffset", (480 * (1 - easeOutCubic(invLerp(14.38, 14.72, t)))).toFixed(1));
    el("s5-n3").setAttribute("opacity", easeOutCubic(invLerp(14.55, 14.8, t)).toFixed(2));
    el("s5-p3").setAttribute("stroke-dashoffset", (480 * (1 - easeOutCubic(invLerp(14.68, 15.05, t)))).toFixed(1));

    // Closing formula slides up crisply (14.80 - 15.18s) -> >= 2.5s readable hold before 17.5s
    const fP = easeOutCubic(invLerp(14.8, 15.18, t));
    el("s5-formula").setAttribute("opacity", fP.toFixed(2));
    el("s5-formula").setAttribute("transform", `translate(0, ${(48 * (1 - fP)).toFixed(1)})`);

    // Continuously orbiting electric-lime signal dot along the top causal arc
    const pulseOn = t >= 14.45;
    el("s5-pulse").setAttribute("opacity", pulseOn ? "1" : "0");
    if (pulseOn) {
      const u = ((t - 14.45) / 1.1) % 1;
      const px = 656 + (1260 - 656) * u;
      const py = 322 - Math.sin(u * Math.PI) * 60;
      el("s5-pulse").setAttribute("cx", px.toFixed(1));
      el("s5-pulse").setAttribute("cy", py.toFixed(1));
    }
  }

  return { renderAt };
}
