/* Analytical Chemistry Unit 4: Chromatography & Separations. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const HA = { c: 'Harris, D. C.; Lucy, C. A. Quantitative Chemical Analysis, 10th ed.; W. H. Freeman: New York, 2020; Chapters 22 (Chromatographic Separations), 23 (Gas Chromatography), 24 (High-Performance Liquid Chromatography) and 25 (Chromatography and Capillary Electrophoresis).' };
  const HV = { c: 'Harvey, D. Analytical Chemistry 2.1 (open textbook; LibreTexts), Chapter 12 "Chromatographic and Electrophoretic Methods".' };
  const SK = { c: 'Skoog, D. A.; Holler, F. J.; Crouch, S. R. Principles of Instrumental Analysis, 7th ed.; Cengage: Boston, 2018; Chapters 26 (Introduction to Chromatographic Separations), 27 (Gas Chromatography), 28 (High-Performance Liquid Chromatography) and 30 (Capillary Electrophoresis).' };
  const VD = { c: 'van Deemter, J. J.; Zuiderweg, F. J.; Klinkenberg, A. Longitudinal Diffusion and Resistance to Mass Transfer as Causes of Nonideality in Chromatography. Chem. Eng. Sci. 1956, 5, 271-289.' };
  const SN = { c: 'Snyder, L. R.; Kirkland, J. J.; Dolan, J. W. Introduction to Modern Liquid Chromatography, 3rd ed.; Wiley: Hoboken, NJ, 2010; Chapters 2 and 6.' };
  const gs = (t, m, s) => Math.exp(-0.5 * ((t - m) / s) ** 2);
  const noY = { yf: () => '' };

  /* ---------- the chromatogram ---------- */
  const tM = 1.0, t1 = 4.0, t2 = 4.7, sg = 0.13;
  const figChrom = F.plot(Object.assign({ w: 640, h: 300, x: [0, 7, 1], y: [0, 1.25, 0.25], xl: 'time (min)', yl: 'detector signal' }, noY, {
    curves: [{ f: t => 0.55 * gs(t, tM, 0.07) + 1.0 * gs(t, t1, sg) + 0.8 * gs(t, t2, sg), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => {
      let s = '';
      s += F.L(X(tM), Y(0.55) - 6, X(tM), Y(0.55) - 22, { c: F.INK, w: 1 });
      s += F.T(X(tM), Y(0.55) - 28, 'unretained peak', { s: 11.5, w: 700 });
      s += F.L(X(0), Y(1.15), X(tM), Y(1.15), { c: F.INK, w: 1.4 }) + F.L(X(0), Y(1.12), X(0), Y(1.18), { c: F.INK, w: 1.4 }) + F.L(X(tM), Y(1.12), X(tM), Y(1.18), { c: F.INK, w: 1.4 }) + F.T(X(tM / 2), Y(1.15) - 6, 'tM', { s: 12, w: 700 });
      s += F.L(X(t1), Y(0), X(t1), Y(1.0), { c: F.MUT, w: 1, d: '4 4' }) + F.L(X(t2), Y(0), X(t2), Y(0.8), { c: F.MUT, w: 1, d: '4 4' });
      s += F.L(X(0.02), Y(1.07), X(t1), Y(1.07), { c: F.INK, w: 1.4 }) + F.L(X(t1), Y(1.04), X(t1), Y(1.1), { c: F.INK, w: 1.4 }) + F.T(X(2.5), Y(1.07) - 6, 'tR1 = 4.0', { s: 12, w: 700 });
      s += F.T(X(t2) + 8, Y(0.8) - 14, 'tR2 = 4.7', { s: 12, a: 'start', w: 700 }) ;
      s += F.L(X(t1 - 2 * sg), Y(0) + 14, X(t1 + 2 * sg), Y(0) + 14, { c: F.INK, w: 1.6 }) + F.T(X(t1), Y(0) + 30, 'w = 4\u03c3', { s: 11.5, w: 700 });
      return s;
    },
    label: 'Chromatogram with an unretained peak at tM = 1.0 min and two retained peaks at 4.0 and 4.7 minutes, with retention time, dead time and baseline peak width labeled'
  }));
  const figTime = (() => {
    const w = 640, h = 150, x0 = 40, x1 = 600, tm = 1.2, tr = 7.8, X = t => x0 + (x1 - x0) * t / 9;
    let s = '';
    s += F.R(X(0), 40, X(tm) - X(0), 40, { f: F.ACC2, c: F.INK, w: 1.2, r: 0 }) + F.T((X(0) + X(tm)) / 2, 66, 'tM', { s: 14, f: '#fff', w: 700 });
    s += F.R(X(tm), 40, X(tr) - X(tm), 40, { f: F.ACC, c: F.INK, w: 1.2, r: 0 }) + F.T((X(tm) + X(tr)) / 2, 66, 'time stuck in the stationary phase = 6.6 min', { s: 13, f: '#fff', w: 700 });
    s += F.L(X(0), 98, X(tr), 98, { c: F.INK, w: 1.5 }) + F.L(X(0), 92, X(0), 104, { c: F.INK, w: 1.5 }) + F.L(X(tr), 92, X(tr), 104, { c: F.INK, w: 1.5 }) + F.T((X(0) + X(tr)) / 2, 120, 'tR = 7.8 min total', { s: 13, w: 700 });
    s += F.T(X(0), 30, 'in mobile phase', { s: 11.5, a: 'start', f: F.MUT }) + F.T(x1, 142, 'k = 6.6 / 1.2 = 5.5', { s: 13, a: 'end', w: 700 });
    return F.svg(w, h, s, 'Stacked bar showing the retention time 7.8 minutes split into 1.2 minutes in the mobile phase and 6.6 minutes in the stationary phase, so the retention factor k equals 5.5');
  })();
  LT['a4.cb'] = {
    title: 'The chromatogram: retention and selectivity',
    lead: 'Chromatography separates a mixture because its components spend different amounts of time stuck to a stationary phase while a mobile phase carries them along. The chromatogram is the record of that race. Learning to read it, and to put numbers on retention and selectivity, is the starting point for everything else in separations.',
    goals: ['Identify t<sub>M</sub>, t<sub>R</sub>, peak width and baseline on a chromatogram.', 'Calculate the retention factor k and the selectivity \u03b1.', 'Explain retention as a time split between the two phases.', 'Predict how changing k and \u03b1 changes a separation.'],
    body: [
      { t: 'h', x: 'How a separation works' },
      { t: 'p', x: `A sample is injected onto a column packed with (or coated with) a <b>stationary phase</b>, while a <b>mobile phase</b> (a gas or a liquid) flows through. A compound that likes the stationary phase is held back; one that prefers the mobile phase moves ahead. A detector at the outlet records the signal against time, producing peaks.${c(1)}` },
      { t: 'fig', svg: figChrom, cap: '<b>Figure 1.</b> A chromatogram. The first small peak is an <b>unretained</b> compound that never sticks, so it emerges at the dead time t<sub>M</sub>. The other peaks are retained longer. Each peak is roughly Gaussian with baseline width w = 4\u03c3.' },
      { t: 'h', x: 'What is measured' },
      { t: 'ul', items: [
        '<b>Dead time t<sub>M</sub></b> (also t<sub>0</sub>): the time for an unretained species to pass through the column.',
        '<b>Retention time t<sub>R</sub></b>: from injection to the <i>top</i> of a peak.',
        '<b>Adjusted retention time</b> t\u2032<sub>R</sub> = t<sub>R</sub> \u2212 t<sub>M</sub>: the time actually spent in the stationary phase.',
        '<b>Peak width</b>: w at the baseline (w = 4\u03c3) or w<sub>1/2</sub> at half height (w<sub>1/2</sub> = 2.355\u03c3).'] },
      { t: 'h', x: 'Retention factor, k' },
      { t: 'eq', x: 'k = (tR \u2212 tM) / tM = t\u2032R / tM = time in stationary phase / time in mobile phase' },
      { t: 'p', x: `Every molecule spends t<sub>M</sub> in the mobile phase, and an extra t\u2032<sub>R</sub> stuck to the stationary phase, so tR = (1 + k) tM, and k is the time spent in the stationary phase divided by the time in the mobile phase.${c(2)} It does not depend on flow rate or column length. A good working range is about 1 &lt; k &lt; 10 (2 to 5 is a comfortable target): below 1, peaks crowd near t<sub>M</sub> and cannot separate; above 10, runs become long and peaks broad.` },
      { t: 'fig', svg: figTime, cap: '<b>Figure 2.</b> Retention time split into time in the mobile phase and the stationary phase. The ratio is the retention factor.' },
      { t: 'h', x: 'Selectivity, \u03b1' },
      { t: 'eq', x: '\u03b1 = k\u2082 / k\u2081 = (tR2 \u2212 tM) / (tR1 \u2212 tM)       (\u03b1 \u2265 1)' },
      { t: 'p', x: `The <b>selectivity factor</b> (separation factor) compares two peaks: it is the ratio of their retention factors, with the more retained peak on top. If \u03b1 = 1 the two compounds are not separated by this column at all, no matter how good it is; the further \u03b1 is above 1, the easier the separation. \u03b1 is changed by changing the <i>chemistry</i>: a different stationary phase, mobile-phase composition, pH or temperature.` },
      { t: 'p', x: `From Figure 1: peak 1 has k<sub>1</sub> = (4.0 \u2212 1.0)/1.0 = 3.0; peak 2 has k<sub>2</sub> = (4.7 \u2212 1.0)/1.0 = 3.7, so \u03b1 = 3.7/3.0 = 1.23.` },
      { t: 'call', k: 'Key idea', x: 'k says how long a peak is held; \u03b1 says how differently two peaks are held. Both are properties of the chemistry. How sharp the peaks are is a separate matter (the next lessons).' }
    ],
    ex: [
      { q: 'An unretained compound emerges at 1.20 min, and an analyte at 7.80 min. What is k?', steps: ['t\u2032<sub>R</sub> = 7.80 \u2212 1.20 = 6.60 min.', 'k = 6.60/1.20 = 5.50.'], a: 'k = 5.50' },
      { q: 'A second analyte elutes at 8.60 min on the same column. What is \u03b1 relative to the first?', steps: ['k<sub>2</sub> = (8.60 \u2212 1.20)/1.20 = 6.17.', '\u03b1 = 6.17/5.50.'], a: '\u03b1 = 1.12' },
      { q: 'Two compounds have \u03b1 = 1.00 on a column. Can they be resolved by making the column longer?', steps: ['\u03b1 = 1 means the two peaks have the same retention.', 'A longer column delays both equally, so they still overlap.'], a: 'No. A different stationary or mobile phase is needed.' }
    ],
    mistakes: ['Measuring t<sub>R</sub> from the start of a peak instead of its maximum.', 'Forgetting to subtract t<sub>M</sub> in k and \u03b1.', 'Putting the less-retained peak on top in \u03b1.', 'Thinking k depends on flow rate (it does not; t<sub>R</sub> does).', 'Trying to fix \u03b1 = 1 with more plates.'],
    check: [
      { q: 'What does k = 3 mean?', a: 'The compound spends three times as long in the stationary phase as in the mobile phase.' },
      { q: 'What is the dead time?', a: 'The time for an unretained species to travel through the column.' },
      { q: 'What is the ideal range of k?', a: 'About 1 to 10.' }
    ],
    src: [HA, HV, SK]
  };

  /* ---------- efficiency & resolution ---------- */
  const panel = (x0, y0, w, h, sep, title) => {
    const s0 = 0.1, m = 0.5; const f = x => Math.exp(-0.5 * ((x - m) / s0) ** 2) + 0.8 * Math.exp(-0.5 * ((x - m - sep) / s0) ** 2);
    const pts = []; for (let i = 0; i <= 160; i++) { const xx = -0.2 + 1.8 * i / 160; pts.push([x0 + (w * (xx + 0.2) / 1.8), y0 + h - 8 - (h - 34) * f(xx) / 1.0]); }
    let s = F.R(x0, y0, w, h, { f: F.CARD, c: F.LINE, w: 1, r: 8 });
    s += `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${F.ACC}" stroke-width="2.6"/>`;
    s += F.L(x0 + 6, y0 + h - 8, x0 + w - 6, y0 + h - 8, { c: F.INK, w: 1 }) + F.T(x0 + w / 2, y0 + 20, title, { s: 13, w: 700 });
    return s;
  };
  const figRs = (() => {
    const w = 640, h = 190; let s = '';
    // sep in units where sigma=0.1; Rs = sep / (4*0.1)=sep/0.4 for equal widths
    s += panel(10, 8, 200, 170, 0.3, 'Rs = 0.75');
    s += panel(220, 8, 200, 170, 0.4, 'Rs = 1.0');
    s += panel(430, 8, 200, 170, 0.6, 'Rs = 1.5');
    return F.svg(w, h, s, 'Three pairs of peaks drawn with the same width: at resolution 0.75 they overlap with a deep valley, at 1.0 they overlap with a shallow valley, and at 1.5 they are separated to the baseline');
  })();
  const figNRs = F.bars([1.0, 1.41, 2.0, 2.83], ['N = 2,500', 'N = 5,000', 'N = 10,000', 'N = 20,000'], { ymax: 3, ticks: 3, dec: 0, vdec: 2, ylabel: 'Rs relative to N = 2,500 (= 1)', hi: [2], label: 'Bar chart of relative resolution against plate number: 1.00 at 2,500 plates, 1.41 at 5,000, 2.00 at 10,000, and 2.83 at 20,000; resolution grows with the square root of N' });
  LT['a4.ef'] = {
    title: 'Efficiency and resolution',
    lead: 'Retention (k) and selectivity (\u03b1) decide where peaks <i>sit</i>. Efficiency decides how <i>wide</i> they are. Resolution combines all three into one number: can you tell the two peaks apart? The famous resolution equation shows exactly which dial to turn, and how much it buys you.',
    goals: ['Calculate plate number N and plate height H from a peak.', 'Calculate resolution R<sub>s</sub> from retention times and widths.', 'Use R<sub>s</sub> \u2265 1.5 as the baseline criterion.', 'Use the resolution equation to decide what to change.'],
    body: [
      { t: 'h', x: 'Plate number and plate height' },
      { t: 'p', x: `A column behaves as if it were made of many small equilibrium stages, called <b>theoretical plates</b>. The more plates, the narrower the peaks for a given retention time. From a single peak:${c(1)}` },
      { t: 'eq', x: 'N = 16 (tR / w)\u00b2  =  5.54 (tR / w\u00bd)\u00b2          H = L / N' },
      { t: 'p', x: `<b>H</b> is the plate height (length of column per plate); a smaller H is a better column. For a peak at t<sub>R</sub> = 7.80 min with w = 0.40 min on a 25.0 cm column: N = 16 (7.80/0.40)<sup>2</sup> = 6,084 plates and H = 250 mm/6,084 = 0.041 mm = 41 \u00b5m.` },
      { t: 'h', x: 'Resolution' },
      { t: 'eq', x: 'Rs = 2 (tR2 \u2212 tR1) / (w1 + w2)  =  \u0394tR / average peak width' },
      { t: 'p', x: `Resolution measures how far apart two peaks are in units of their width. R<sub>s</sub> = 1.5 is the usual criterion for <b>baseline resolution</b> (for equal-size peaks, an overlap of about 0.1%); R<sub>s</sub> = 1.0 gives about 2% overlap, adequate only for rough work.${c(2)}` },
      { t: 'fig', svg: figRs, cap: '<b>Figure 1.</b> The same two peaks at three resolutions. At 0.75 there is a deep valley; at 1.0 a shallow one; at 1.5 they reach the baseline.' },
      { t: 'p', x: `<b>Example:</b> peaks at 7.80 and 8.60 min with widths 0.40 and 0.44 min: R<sub>s</sub> = 2(0.80)/(0.84) = 1.90. Baseline resolved.` },
      { t: 'h', x: 'The resolution equation' },
      { t: 'eq', x: 'Rs = (\u221aN / 4) \u00b7 ((\u03b1 \u2212 1) / \u03b1) \u00b7 (k / (1 + k))' },
      { t: 'p', x: `Here k is the retention factor of the later peak (or the average of the pair). Three factors, three knobs:${c(3)}` },
      { t: 'ul', items: [
        '<b>Efficiency (\u221aN):</b> add plates with a longer column or smaller particles. But R<sub>s</sub> grows only as \u221aN, so doubling resolution needs four times the plates.',
        '<b>Selectivity ((\u03b1 \u2212 1)/\u03b1):</b> change the chemistry. This is by far the most powerful knob: raising \u03b1 from 1.05 to 1.10 roughly doubles resolution without any extra plates.',
        '<b>Retention (k/(1 + k)):</b> increase k up to about 5 (a working range is 1 < k < 10); beyond that the factor barely changes (k = 5: 0.83; k = 20: 0.95) while the run gets much longer.'] },
      { t: 'fig', svg: figNRs, cap: '<b>Figure 2.</b> Resolution rises with \u221aN. Quadrupling the plates (2,500 to 10,000, highlighted) doubles resolution; the next doubling to 20,000 gives only a further 41%.' },
      { t: 'p', x: `<b>How many plates do you need?</b> Rearranged for baseline resolution, N = 16 R<sub>s</sub><sup>2</sup> (\u03b1/(\u03b1 \u2212 1))<sup>2</sup> ((1 + k)/k)<sup>2</sup>. For R<sub>s</sub> = 1.5, \u03b1 = 1.05, k = 5: N = 16 \u00d7 2.25 \u00d7 441 \u00d7 1.44 = 22,900 plates. At \u03b1 = 1.10 (everything else the same), the requirement falls to 6,300 plates, about 3.6 times fewer: it is cheaper to change the chemistry than the column.` },
      { t: 'call', k: 'Key idea', x: 'R<sub>s</sub> \u2265 1.5 for baseline separation. Retention (k) gets peaks off the dead time, selectivity (\u03b1) separates them, and efficiency (N) narrows them. Fix \u03b1 first.' },
      { t: 'call', k: 'In practice', x: 'In a drug purity test by HPLC, the main peak must be separated from its impurities. Many pharmacopoeial methods require a resolution of at least about 2.0 between the closest pair, because a small impurity peak sitting on the tail of a large one cannot be measured accurately.' }
    ],
    ex: [
      { q: 'A peak has t<sub>R</sub> = 12.5 min and baseline width w = 0.50 min on a 30.0 cm column. Find N and H.', steps: ['N = 16 (12.5/0.50)<sup>2</sup> = 16 \u00d7 625 = 10,000.', 'H = 300 mm/10,000 = 0.030 mm.'], a: 'N = 10,000; H = 30 \u00b5m' },
      { q: 'Two peaks at 10.2 and 10.8 min have widths 0.50 and 0.52 min. What is R<sub>s</sub>? Is baseline resolution achieved?', steps: ['R<sub>s</sub> = 2(0.6)/(1.02) = 1.18.', '1.18 < 1.5.'], a: 'R<sub>s</sub> = 1.18, not baseline resolved.' },
      { q: 'If R<sub>s</sub> = 1.0 with a 15 cm column, what length (same packing) gives R<sub>s</sub> = 1.5?', steps: ['R<sub>s</sub> \u221d \u221aN \u221d \u221aL.', '(1.5/1.0)<sup>2</sup> = 2.25 times the length.'], a: '2.25 \u00d7 15 cm = 34 cm (and the run is 2.25 times longer)' }
    ],
    mistakes: ['Using half-height width with the 16(t/w)<sup>2</sup> formula (use 5.54 with w<sub>1/2</sub>).', 'Expecting doubled resolution from doubled column length (only \u221a2).', 'Mixing up peak width units (all in minutes, or all in length).', 'Trying to fix poor selectivity with a longer column.', 'Pushing k far above 10.'],
    check: [
      { q: 'What R<sub>s</sub> is needed for baseline resolution?', a: 'About 1.5.' },
      { q: 'How many more plates do you need to double the resolution?', a: 'Four times as many.' },
      { q: 'Which factor in the resolution equation is usually the most effective to change?', a: 'The selectivity \u03b1 (change the stationary or mobile phase).' }
    ],
    src: [HA, SK, HV]
  };

  /* ---------- van Deemter ---------- */
  const A1 = 5, B1 = 10, C1 = 2.5;
  const H1 = u => A1 + B1 / u + C1 * u;
  const figVD = F.plot({
    w: 640, h: 300, x: [0, 8, 1], y: [0, 40, 10], xl: 'linear velocity u (mm/s)', yl: 'plate height H (\u00b5m)',
    curves: [{ f: u => Math.max(u, 0.01) < 0.25 ? NaN : H1(u), c: F.INK, w: 3 }, { f: u => A1, c: F.MUT, w: 1.6, d: '6 4' }, { f: u => u < 0.25 ? NaN : B1 / u, c: F.ACC2, w: 1.8 }, { f: u => C1 * u, c: F.ACC, w: 1.8 }],
    extra: (X, Y) => `<circle cx="${X(2)}" cy="${Y(15)}" r="5" fill="${F.INK}"/>` + F.T(X(2) + 8, Y(15) - 24, 'optimum: u = 2 mm/s,', { s: 12, a: 'start', w: 700 }) + F.T(X(2) + 8, Y(15) - 10, 'H = 15 \u00b5m', { s: 12, a: 'start', w: 700 }) + F.T(X(7.9), Y(H1(7.9)) - 10, 'H = A + B/u + Cu', { s: 12, a: 'end', w: 700 }) + F.T(X(7.9), Y(5) - 5, 'A', { s: 12, a: 'end', f: F.MUT, w: 700 }) + F.T(X(0.6), Y(25), 'B/u', { s: 12, a: 'start', f: F.ACC2, w: 700 }) + F.T(X(7.9), Y(C1 * 7.9) + 18, 'Cu', { s: 12, a: 'end', f: F.ACC, w: 700 }),
    label: 'Van Deemter plot of plate height against linear velocity: the A term is constant, the B over u term falls with velocity, the C times u term rises, and their sum has a minimum of 15 micrometers at 2 millimeters per second'
  });
  const Hp = (A, B, C) => u => (u < 0.3 ? NaN : A + B / u + C * u);
  const figDp = F.plot({
    w: 640, h: 280, x: [0, 10, 2], y: [0, 40, 10], xl: 'linear velocity u (mm/s)', yl: 'plate height H (\u00b5m)',
    curves: [{ f: Hp(5, 10, 2.5), c: F.ACC2, w: 2.8 }, { f: Hp(2, 10, 0.4), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.T(X(8), Y(Hp(5, 10, 2.5)(8)) - 8, '5 \u00b5m particles', { s: 12, a: 'end', w: 700, f: F.ACC2 }) + F.T(X(9.7), Y(Hp(2, 10, 0.4)(9.7)) - 8, '2 \u00b5m particles', { s: 12, a: 'end', w: 700, f: F.ACC }) + F.T(X(5), Y(35), 'smaller particles: lower H and a much flatter right-hand side', { s: 12, f: F.MUT }),
    label: 'Two van Deemter curves: 5 micrometer particles have a minimum plate height of 15 micrometers at 2 millimeters per second and rise steeply, while 2 micrometer particles have a minimum of 6 micrometers at 5 millimeters per second and a much flatter right-hand side'
  });
  LT['a4.vd'] = {
    title: 'The van Deemter equation',
    lead: 'A peak broadens as it travels down the column, and the way it broadens depends on how fast you push the mobile phase. The van Deemter equation breaks the broadening into three physical causes. It explains why there is an optimum flow rate and why a modern column is packed with tiny particles.',
    goals: ['Name the three contributions to plate height (A, B and C terms) and their physical origin.', 'Predict how each term changes with linear velocity.', 'Find the optimum velocity and minimum plate height.', 'Explain why smaller particles and thinner films improve efficiency.'],
    body: [
      { t: 'h', x: 'Three causes of band broadening' },
      { t: 'eq', x: 'H = A + B/u + C u' },
      { t: 'ul', items: [
        '<b>A: multiple paths (eddy diffusion).</b> Molecules take paths of different lengths around packed particles, so some arrive early and some late. A depends on particle size and packing quality (A \u2248 2\u03bbd<sub>p</sub>) and <i>does not depend on flow</i>. An open tubular capillary column has no packing, so A = 0.',
        '<b>B/u: longitudinal diffusion.</b> The band spreads by diffusion along the column axis, in both directions from its center. The slower the flow, the more time there is for it to spread, so this term is large at low velocity and falls as 1/u. B is proportional to the diffusion coefficient of the solute in the mobile phase, so it is much larger in a gas than in a liquid.',
        '<b>Cu: mass transfer between phases.</b> A molecule has to diffuse into and out of the stationary phase. At high flow, the mobile phase carries some molecules ahead before others have time to catch up, so the band spreads. C grows with the <i>square</i> of the particle size (or film thickness) and falls with faster diffusion.'] },
      { t: 'p', x: `The terms were first combined by van Deemter and co-workers in 1956.${c(4)} Adding them gives a curve with a minimum.` },
      { t: 'fig', svg: figVD, cap: '<b>Figure 1.</b> Illustrative values A = 5 \u00b5m, B = 10 \u00b5m\u00b7mm/s, C = 2.5 \u00b5m\u00b7s/mm. At low velocity diffusion (B/u) dominates; at high velocity mass transfer (Cu) dominates. The minimum is where the two are equal in size.' },
      { t: 'h', x: 'The optimum' },
      { t: 'p', x: `Setting dH/du = 0 gives u<sub>opt</sub> = \u221a(B/C) and H<sub>min</sub> = A + 2\u221a(BC). With the values above, u<sub>opt</sub> = \u221a(10/2.5) = 2.0 mm/s and H<sub>min</sub> = 5 + 2\u221a(25) = 15 \u00b5m. For a 25 cm column that is N = 250,000/15 = 16,700 plates at best. Running at 6 mm/s gives H = 5 + 1.7 + 15 = 21.7 \u00b5m, so N falls to 11,500 but the run is three times faster.` },
      { t: 'p', x: `In practice analysts often run somewhat above u<sub>opt</sub> to save time, accepting a small loss of efficiency. How costly this is depends on the C term, which is why modern columns try to make C small.${c(1)}` },
      { t: 'h', x: 'Why particle size matters' },
      { t: 'p', x: `Smaller particles reduce A (shorter path differences) and, since C grows as d<sub>p</sub><sup>2</sup>, reduce C dramatically. The curve drops and its right side becomes much flatter, so you can run fast without losing efficiency. That is the reason for sub-2 \u00b5m particles in UHPLC, and for core-shell (superficially porous) particles, which also shorten the diffusion path. The price is pressure: backpressure scales roughly as 1/d<sub>p</sub><sup>2</sup>, so UHPLC needs pumps rated to 1000 bar or more.${c(3)}` },
      { t: 'fig', svg: figDp, cap: '<b>Figure 2.</b> Smaller particles: lower minimum H, a faster optimum velocity, and a flatter curve at high flow. (Illustrative values: A \u221d d<sub>p</sub>, C \u221d d<sub>p</sub><sup>2</sup>.)' },
      { t: 'call', k: 'Watch out', x: 'In gas chromatography the B term is large (diffusion in gas is fast), so the optimum velocity is higher than in liquid chromatography, and a good choice of carrier gas (H<sub>2</sub> or He instead of N<sub>2</sub>) matters because it has a flat curve at high flow.' },
      { t: 'call', k: 'Key idea', x: 'H = A + B/u + Cu. The minimum plate height is at u = \u221a(B/C). To get more plates: shrink the particles, thin the film, and pick the right flow rate.' }
    ],
    ex: [
      { q: 'For A = 5 \u00b5m, B = 10 \u00b5m\u00b7mm/s and C = 2.5 \u00b5m\u00b7s/mm, what are u<sub>opt</sub> and H<sub>min</sub>?', steps: ['u<sub>opt</sub> = \u221a(B/C) = \u221a4 = 2.0 mm/s.', 'H<sub>min</sub> = 5 + 2\u221a(10 \u00d7 2.5) = 5 + 10 = 15 \u00b5m.'], a: '2.0 mm/s and 15 \u00b5m' },
      { q: 'What is H at 6.0 mm/s, and how many plates does a 25.0 cm column give?', steps: ['H = 5 + 10/6 + 2.5 \u00d7 6 = 5 + 1.67 + 15 = 21.7 \u00b5m.', 'N = 250,000 \u00b5m/21.7 \u00b5m.'], a: 'H = 21.7 \u00b5m; N \u2248 11,500' },
      { q: 'Which term gets worse when a mobile-phase flow rate is raised well above the optimum?', steps: ['B/u falls, A is constant, Cu grows.'], a: 'The C (mass transfer) term.' }
    ],
    mistakes: ['Thinking A depends on flow rate.', 'Forgetting that B/u dominates at low flow and Cu at high flow.', 'Using the optimum of one column for another with different particles.', 'Thinking smaller particles have no costs (pressure rises sharply).', 'Reading H as bigger = better (smaller H means more plates).'],
    check: [
      { q: 'Which van Deemter term has no dependence on flow velocity?', a: 'A (multiple path/eddy diffusion).' },
      { q: 'Why does an open tubular GC column give such high efficiency?', a: 'There is no packing, so A = 0 and the diffusion paths are short; the column is also very long (often 30 m), which adds plates.' },
      { q: 'What is the effect of halving the particle size on the C term?', a: 'It falls by about a factor of four (C \u221d d<sub>p</sub><sup>2</sup>).' }
    ],
    src: [HA, HV, SK, VD]
  };

  /* ---------- types of chromatography ---------- */
  const logk = (a, b) => phi => a - b * phi;
  const figRP = F.plot({
    w: 640, h: 280, x: [0, 0.8, 0.2], y: [-0.5, 2.5, 0.5], xf: v => Math.round(v * 100) + '%', yf: v => v.toFixed(1), xl: 'organic modifier in the mobile phase (% methanol)', yl: 'log k',
    curves: [{ f: logk(1.8, 2.8), c: F.ACC2, w: 2.8 }, { f: logk(2.4, 3.2), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.L(X(0.5), Y(-0.5), X(0.5), Y(2.5), { c: F.MUT, w: 1.2, d: '5 4' }) + F.T(X(0.3), Y(logk(1.8, 2.8)(0.3)) - 12, 'more polar solute', { s: 12, a: 'start', w: 700, f: F.ACC2 }) + F.T(X(0.04), Y(logk(2.4, 3.2)(0.04)) - 10, 'less polar solute', { s: 12, a: 'start', w: 700, f: F.ACC }) + F.T(X(0.52), Y(2.3), 'at 50%: polar k = 2.5, less polar 6.3', { s: 12, a: 'start', f: F.MUT }),
    label: 'Retention in reversed-phase HPLC: log k decreases linearly as the percent organic modifier in the mobile phase increases, and the less polar solute is always more retained than the more polar solute'
  });
  const figElute = (() => {
    const w = 640, h = 190, x0 = 50, x1 = 610, y0 = 150, hgt = 110;
    const X = t => x0 + (x1 - x0) * t / 10;
    const peak = (m, s, a) => { let p = []; for (let i = 0; i <= 140; i++) { const t = i / 14; p.push([X(t), y0 - hgt * a * Math.exp(-0.5 * ((t - m) / s) ** 2)]); } return p; };
    let all = []; for (let i = 0; i <= 140; i++) { const t = i / 14; all.push([X(t), y0 - hgt * (0.9 * Math.exp(-0.5 * ((t - 2.2) / 0.22) ** 2) + 0.7 * Math.exp(-0.5 * ((t - 4.6) / 0.28) ** 2) + 0.55 * Math.exp(-0.5 * ((t - 8.0) / 0.4) ** 2))]); }
    let s = `<polyline points="${all.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${F.ACC}" stroke-width="2.6"/>` + F.L(x0, y0, x1, y0, { c: F.INK, w: 1.2 });
    s += F.T(X(2.2), 28, 'polar:', { s: 12, w: 700, f: F.ACC2 }) + F.T(X(2.2), 44, 'elutes first', { s: 12, f: F.MUT }) + F.T(X(4.6), 52, 'intermediate', { s: 12, f: F.MUT }) + F.T(X(8.0), 70, 'nonpolar:', { s: 12, w: 700, f: F.ACC2 }) + F.T(X(8.0), 86, 'elutes last', { s: 12, f: F.MUT });
    s += F.T((x0 + x1) / 2, 178, 'time', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Reversed-phase chromatogram with three peaks: the most polar compound elutes first, an intermediate compound next, and the most nonpolar compound elutes last');
  })();
  LT['a4.tc'] = {
    title: 'Types of chromatography',
    lead: 'All chromatography works by differential retention, but the <i>kind</i> of interaction that holds a molecule back varies. The nature of the sample, volatile or not, charged or neutral, small or huge, decides which kind to use. This lesson maps the main families so that you can match a method to a problem.',
    goals: ['Choose between gas and liquid chromatography for a sample.', 'Describe how reversed-phase HPLC separates compounds and how to change retention.', 'Identify the interaction behind ion-exchange, size-exclusion and affinity separations.', 'Explain gradient elution.'],
    body: [
      { t: 'h', x: 'Gas versus liquid' },
      { t: 'p', x: `In <b>gas chromatography (GC)</b> the mobile phase is an inert gas (He, H<sub>2</sub>, N<sub>2</sub>) and the sample must be volatile and thermally stable; compounds are separated mostly by boiling point and by interaction with a liquid stationary phase coated inside a long capillary column, heated in an oven.${c(1)} In <b>high-performance liquid chromatography (HPLC)</b> the mobile phase is a liquid pushed through a packed column at high pressure, so it handles non-volatile, polar, ionic or fragile samples, which includes most pharmaceuticals, proteins and environmental pollutants.` },
      { t: 'h', x: 'Reversed-phase HPLC' },
      { t: 'p', x: `The most widely used mode. The stationary phase is <b>nonpolar</b> (silica with bonded C18 chains) and the mobile phase is <b>polar</b> (water mixed with methanol or acetonitrile). Nonpolar solutes are pushed out of the water and into the C18 layer, so they are retained more; polar solutes stay in the mobile phase and elute first.${c(2)}` },
      { t: 'fig', svg: figElute, cap: '<b>Figure 1.</b> Elution order in reversed-phase HPLC follows polarity: the most polar compound comes out first.' },
      { t: 'p', x: `Retention is controlled by the <b>solvent strength</b>: more organic modifier makes the mobile phase less polar, so solutes prefer it and k falls. Over a useful range log k is nearly linear in the fraction of organic solvent \u03c6:` },
      { t: 'eq', x: 'log k = log kw \u2212 S \u03c6        (kw = k in pure water, S = a constant for the solute)' },
      { t: 'fig', svg: figRP, cap: '<b>Figure 2.</b> Illustrative reversed-phase retention data. Adding 10% more methanol typically cuts k by a factor of about 2. To get a good separation, adjust \u03c6 until 1 &lt; k &lt; 10 for all peaks.' },
      { t: 'p', x: `If the sample contains compounds with very different polarity, no single \u03c6 works: early peaks crowd together while late peaks take forever. <b>Gradient elution</b> raises the organic fraction during the run, so every peak elutes with a good k and a sharp shape. <b>Isocratic</b> elution (constant composition) is simpler and fine when the sample is a narrow family of compounds.` },
      { t: 'h', x: 'The other modes' },
      { t: 'tbl', head: ['Mode', 'Separates by', 'Stationary phase', 'Typical analytes'], rows: [
        ['reversed-phase (RP-HPLC)', 'hydrophobicity', 'C18 on silica', 'most small molecules, drugs, peptides'],
        ['normal-phase', 'polarity (polar solutes retained)', 'bare silica or polar bonded phase', 'isomers, lipids, organic-soluble compounds'],
        ['ion-exchange', 'charge', 'resin with fixed + or \u2212 groups', 'ions, amino acids, proteins, nucleotides'],
        ['size-exclusion (gel filtration)', 'molecular size (large molecules exit first)', 'porous beads, no chemical interaction', 'polymers, proteins'],
        ['affinity', 'specific binding (specific binding)', 'immobilized ligand or antibody', 'one protein from a mixture'],
        ['gas chromatography', 'volatility and interaction with the phase', 'liquid film in a capillary column', 'volatile organics, solvents, fragrances']] },
      { t: 'p', x: `<b>Ion-exchange</b> columns bind ions of opposite charge and release them as the ionic strength increases, or as the pH shifts to neutralize the analyte or the resin. <b>Size-exclusion</b> is unusual: there is no attraction at all; small molecules enter the pores and take a longer path, so large molecules elute <i>first</i>, and every solute elutes between the void volume (fully excluded, the largest) and the void volume plus the pore volume (smallest), so the k scale used in other modes does not apply.${c(3)}` },
      { t: 'call', k: 'Watch out', x: 'In reversed-phase, a stronger mobile phase means less polar (more organic solvent). In normal-phase, stronger means more polar. Always ask which phase is polar.' },
      { t: 'call', k: 'Key idea', x: 'Pick the mode by what makes your analytes different: volatility (GC), hydrophobicity (RP-HPLC), charge (ion-exchange), size (SEC), or a specific binding site (affinity). Tune k with solvent strength.' }
    ],
    ex: [
      { q: 'A sample contains benzoic acid, toluene and phenol. In reversed-phase HPLC with 50% methanol buffered at pH 7, predict a likely elution order.', steps: ['Toluene is the most nonpolar (no polar group), so it is retained longest.', 'At pH 7 benzoic acid is ionized, so it is the most polar and elutes first; phenol (neutral) is next.'], a: 'Benzoic acid (ionized), phenol, toluene. (At pH 2.5 benzoic acid is neutral and would elute after phenol.)' },
      { q: 'Retention of an analyte at 40% methanol is k = 12. Using log k falling by 0.3 per 10% added methanol, what is k at 60%?', steps: ['A change of +20% is 2 \u00d7 0.3 = 0.6 in log k.', 'k = 12 \u00d7 10<sup>\u22120.6</sup> = 12 \u00d7 0.251.'], a: 'k \u2248 3.0' },
      { q: 'Which technique would you choose to separate a mixture of proteins by their sizes?', steps: ['Size is the property of interest.'], a: 'Size-exclusion chromatography (largest elute first).' }
    ],
    mistakes: ['Assuming polar compounds are retained longer in reversed-phase.', 'Trying GC on a non-volatile or thermally unstable analyte.', 'Reversing the elution order in size-exclusion.', 'Using ionic samples at a pH where they are neutral (or the reverse) without noticing.', 'Not using a gradient for a wide polarity range.'],
    check: [
      { q: 'What is the stationary phase in the most common reversed-phase column?', a: 'Silica with bonded C18 (octadecyl) chains, which is nonpolar.' },
      { q: 'What does gradient elution do?', a: 'Raises solvent strength during the run so that strongly retained compounds elute sooner and in sharper peaks.' },
      { q: 'In size-exclusion, which molecules elute first?', a: 'The largest ones (they cannot enter the pores).' }
    ],
    src: [HA, SN, SK, HV]
  };

  /* ---------- capillary electrophoresis ---------- */
  const figCap = (() => {
    const w = 640, h = 256; let s = F.defs;
    s += F.R(60, 96, 520, 40, { f: F.CARD, c: F.INK, w: 2, r: 20 });
    s += F.R(20, 70, 70, 56, { f: 'var(--soft)', c: F.INK, w: 1.2, r: 6 }) + F.T(55, 56, 'inlet vial', { s: 12, w: 700 }) + F.T(55, 104, '+ anode', { s: 12, w: 700, f: F.ACC2 });
    s += F.R(550, 70, 70, 56, { f: 'var(--soft)', c: F.INK, w: 1.2, r: 6 }) + F.T(585, 56, 'outlet vial', { s: 12, w: 700 }) + F.T(585, 104, '\u2212 cathode', { s: 12, w: 700, f: F.ACC });
    s += F.R(460, 86, 14, 60, { f: 'none', c: F.INK, w: 1.6, r: 2 }) + F.T(467, 78, 'detector', { s: 12, w: 700 });
    s += F.L(90, 116, 550, 116, { c: F.MUT, w: 1.4, d: '2 5' });
    const arrow = (x1, x2, y, col, t) => F.L(x1, y, x2, y, { c: col, w: 3 }) + `<path d="M${x2} ${y} l-9 -6 v12 z" fill="${col}"/>` + F.T(x2 + 12, y + 4, t, { s: 12, w: 700, f: col, a: 'start' });
    s += arrow(100, 240, 170, F.INK, 'EOF (and neutral molecules): to the cathode');
    s += arrow(100, 296, 202, F.ACC, 'cation: EOF + migration, fastest');
    s += arrow(100, 184, 234, F.ACC2, 'anion: migration opposes EOF, slowest');
    s += F.T(320, 18, 'high voltage across a fused-silica capillary (25 to 30 kV)', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Capillary electrophoresis setup: a fused silica capillary connects an inlet vial at the anode and an outlet vial at the cathode with a detector near the outlet; the electroosmotic flow carries everything toward the cathode, cations migrate fastest, neutral species move with the flow, and anions are slowest');
  })();
  const figEph = F.plot(Object.assign({ w: 640, h: 250, x: [0, 8, 1], y: [0, 1.2, 0.5], xl: 'migration time (min)', yl: 'detector signal' }, noY, {
    curves: [{ f: t => 1.0 * gs(t, 2.86, 0.07) + 0.8 * gs(t, 4.0, 0.09) + 0.9 * gs(t, 6.67, 0.14), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.T(X(2.86), Y(1.0) - 8, 'cation', { s: 12, w: 700 }) + F.T(X(4.0), Y(0.8) - 8, 'neutral', { s: 12, w: 700 }) + F.T(X(6.67), Y(0.9) - 8, 'anion', { s: 12, w: 700 }),
    label: 'Electropherogram showing three peaks in order of migration: the cation at 2.86 minutes, a neutral marker at 4.0 minutes and the anion at 6.67 minutes'
  }));
  LT['a4.ce'] = {
    title: 'Capillary electrophoresis',
    lead: 'Capillary electrophoresis (CE) separates ions with an electric field instead of a stationary phase. The peaks are extremely sharp, hundreds of thousands of plates, and a run takes minutes with nanoliters of sample. The key to reading a CE experiment is understanding a surprising fact: in an ordinary fused-silica capillary the whole solution flows toward the cathode, even anions.',
    goals: ['Describe electrophoretic mobility and what controls it.', 'Explain electroosmotic flow (EOF) and its direction.', 'Predict migration order and calculate migration time.', 'Explain why CE gives so many plates.'],
    body: [
      { t: 'h', x: 'Electrophoretic mobility' },
      { t: 'p', x: `An ion in an electric field E feels a force proportional to its charge q and is slowed by viscous drag from the solution, so it quickly reaches a steady velocity v = \u03bc<sub>ep</sub>E. The <b>electrophoretic mobility</b> \u03bc<sub>ep</sub> = q/(6\u03c0\u03b7r) grows with charge and falls with the size r of the ion and the viscosity \u03b7 of the solution.${c(1)} Small, highly charged ions move fastest; large or weakly charged ones move slowly; neutral molecules have \u03bc<sub>ep</sub> = 0. The field is E = V/L<sub>t</sub>, the voltage divided by the total length of the capillary.` },
      { t: 'h', x: 'Electroosmotic flow' },
      { t: 'p', x: `The inner wall of a fused-silica capillary carries Si\u2013O<sup>\u2212</sup> groups above about pH 3. These attract a layer of cations from the buffer; when the field is on, that layer is pulled toward the cathode and drags the whole column of liquid with it. This <b>electroosmotic flow (EOF)</b> has a flat, plug-like profile (unlike the parabolic profile of pressure-driven flow), which is a key reason for CE\u2019s narrow peaks. Its speed is described by the mobility \u03bc<sub>eof</sub>.${c(2)}` },
      { t: 'fig', svg: figCap, cap: '<b>Figure 1.</b> A CE experiment. EOF is usually stronger than the electrophoretic motion of the ions, so all species are swept toward the detector at the cathode. Observed velocity: v = (\u03bc<sub>ep</sub> + \u03bc<sub>eof</sub>)E.' },
      { t: 'h', x: 'Migration order and time' },
      { t: 'eq', x: '\u03bcapp = \u03bcep + \u03bceof        t = Ld Lt / (\u03bcapp V)' },
      { t: 'p', x: `Here L<sub>d</sub> is the length from the inlet to the detector and L<sub>t</sub> the total length. Cations have \u03bc<sub>ep</sub> &gt; 0 (toward the cathode, adding to the EOF) and arrive first. Neutral species move at exactly the EOF and arrive next as one unseparated band. Anions have \u03bc<sub>ep</sub> &lt; 0 (toward the anode, against the EOF) and arrive last, provided the EOF is stronger than their own migration.` },
      { t: 'fig', svg: figEph, cap: '<b>Figure 2.</b> A schematic electropherogram (not to scale) in migration order: cation, neutral, anion. A neutral marker is often added to measure the EOF.' },
      { t: 'p', x: `<b>Numbers:</b> L<sub>t</sub> = 60.0 cm, L<sub>d</sub> = 50.0 cm, V = 25.0 kV, \u03bc<sub>eof</sub> = 5.0 \u00d7 10<sup>\u22124</sup> cm<sup>2</sup>/(V\u00b7s). Neutral: t = (50)(60)/(5.0 \u00d7 10<sup>\u22124</sup> \u00d7 25,000) = 240 s = 4.00 min. A cation with \u03bc<sub>ep</sub> = +2.0 \u00d7 10<sup>\u22124</sup> has \u03bc<sub>app</sub> = 7.0 \u00d7 10<sup>\u22124</sup>, t = 171 s (2.86 min). An anion with \u03bc<sub>ep</sub> = \u22122.0 \u00d7 10<sup>\u22124</sup> has \u03bc<sub>app</sub> = 3.0 \u00d7 10<sup>\u22124</sup>, t = 400 s (6.67 min).` },
      { t: 'h', x: 'Why so many plates?' },
      { t: 'p', x: `In CE there is no stationary phase and no packing, so there is no A term and no mass-transfer term; the flat EOF profile also avoids the parabolic broadening of pressure-driven flow. In the ideal limit the only source of broadening is longitudinal diffusion (injection-plug length, Joule heating and wall adsorption add to it in practice), giving N = \u03bc<sub>app</sub>VL<sub>d</sub>/(2DL<sub>t</sub>). For the anion above with D = 1.0 \u00d7 10<sup>\u22125</sup> cm<sup>2</sup>/s: N = (3.0 \u00d7 10<sup>\u22124</sup>)(25,000)(50.0)/(2 \u00d7 1.0 \u00d7 10<sup>\u22125</sup> \u00d7 60.0) = 3.1 \u00d7 10<sup>5</sup> plates. A higher voltage gives more plates (the analyte has less time to diffuse), until Joule heating becomes a problem.${c(3)}` },
      { t: 'call', k: 'Watch out', x: 'The migration order depends on the EOF. In a capillary with a coated wall or at low pH where the EOF is weak, anions may not reach the detector at the cathode at all (if their migration is faster than the EOF). Always check the direction of the EOF.' },
      { t: 'call', k: 'Key idea', x: 'Observed mobility is the sum of electrophoretic mobility and EOF. With normal EOF the order is cations, neutrals, anions. Narrow peaks come from the absence of a stationary phase and the flat flow profile.' }
    ],
    ex: [
      { q: 'A neutral marker appears at 4.00 min in a capillary with L<sub>d</sub> = 50.0 cm, L<sub>t</sub> = 60.0 cm and V = 25.0 kV. What is \u03bc<sub>eof</sub>?', steps: ['t = L<sub>d</sub>L<sub>t</sub>/(\u03bc V), so \u03bc = (50.0)(60.0)/(240 s \u00d7 25,000 V).', '\u03bc = 3000/6.0 \u00d7 10<sup>6</sup> = 5.0 \u00d7 10<sup>\u22124</sup>.'], a: '5.0 \u00d7 10<sup>\u22124</sup> cm<sup>2</sup>/(V\u00b7s)' },
      { q: 'List in order of migration (first to last): an anion, a neutral molecule and a cation, in a capillary with normal EOF.', steps: ['Cations add to EOF; neutrals travel with EOF; anions oppose it.'], a: 'Cation, neutral, anion.' },
      { q: 'What happens to the migration time if the voltage is doubled?', steps: ['t \u221d 1/V.'], a: 'It is halved (and the plate count rises, until heating limits it).' }
    ],
    mistakes: ['Thinking anions cannot reach the cathode detector.', 'Expecting neutral molecules to be separated from each other.', 'Using only \u03bc<sub>ep</sub> and forgetting the EOF.', 'Using L<sub>t</sub> where L<sub>d</sub> is needed (or the reverse).', 'Believing a higher voltage always improves a separation (Joule heating).'],
    check: [
      { q: 'What causes the electroosmotic flow?', a: 'Cations in the buffer layer near the negatively charged silica wall are pulled toward the cathode and drag the liquid along.' },
      { q: 'Why does CE have such narrow peaks?', a: 'No stationary phase or packing, a flat EOF profile, and longitudinal diffusion is the only major broadening.' },
      { q: 'What is the migration order in normal CE?', a: 'Cations, neutrals, then anions.' }
    ],
    src: [HA, SK, HV, VD]
  };
})();
