/* Analytical Chemistry Unit 3: Titrations & Extraction. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const HA = { c: 'Harris, D. C.; Lucy, C. A. Quantitative Chemical Analysis, 10th ed.; W. H. Freeman: New York, 2020; Chapters 7 (Let the Titrations Begin), 11 (Acid-Base Titrations) and 22 (Chromatographic Separations, section on extraction).' };
  const HV = { c: 'Harvey, D. Analytical Chemistry 2.1 (open textbook; LibreTexts), Chapter 9 "Titrimetric Methods" and Chapter 7 "Obtaining and Preparing Samples for Analysis" (liquid-liquid extraction).' };
  const SK = { c: 'Skoog, D. A.; West, D. M.; Holler, F. J.; Crouch, S. R. Fundamentals of Analytical Chemistry, 9th ed.; Cengage: Belmont, CA, 2014; Chapters 13 (Titrations in Analytical Chemistry), 14 and 16 (Applications of Neutralization Titrations).' };
  const OS = { c: 'OpenStax. Chemistry 2e, Section 14.7 "Acid-Base Titrations"; Rice University, 2019 (openstax.org).' };
  const SN = { c: 'Snyder, L. R.; Kirkland, J. J.; Dolan, J. W. Introduction to Modern Liquid Chromatography, 3rd ed.; Wiley: Hoboken, 2010; Chapter 1 (partitioning and distribution ratios).' };

  /* exact pH of a titration by charge balance (bisection) */
  const titr = (Ca, Va, Cb, Vb, Ka) => {
    const V = Va + Vb, A = Ca * Va / V, Na = Cb * Vb / V;
    const f = p => Na + Math.pow(10, -p) - Math.pow(10, p - 14) - A * Ka / (Ka + Math.pow(10, -p));
    let lo = -1, hi = 15;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  const KA = 1.8e-5, STR = 1e9;
  const weak = v => titr(0.1, 50, 0.1, v, KA), strong = v => titr(0.1, 50, 0.1, v, STR);
  const base = { w: 640, h: 300, x: [0, 70, 10], y: [0, 14, 2], xl: 'volume of 0.1000 M NaOH added (mL)', yl: 'pH' };
  const eqLine = X => 0;

  const figTwo = F.plot(Object.assign({}, base, {
    curves: [{ f: strong, c: F.ACC2, w: 2.8 }, { f: weak, c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.L(X(50), Y(0), X(50), Y(14), { c: F.MUT, w: 1.2, d: '5 4' }) + F.T(X(50) + 4, Y(0.6), 'equivalence, 50 mL', { s: 12, a: 'start', f: F.MUT }) + `<circle cx="${X(50)}" cy="${Y(7)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + `<circle cx="${X(50)}" cy="${Y(weak(50))}" r="5" fill="${F.ACC}" stroke="${F.INK}"/>` + F.T(X(46), Y(7) + 4, 'pH 7.00', { s: 12, a: 'end', w: 700, f: F.ACC2 }) + F.T(X(46), Y(weak(50)) - 8, 'pH 8.72', { s: 12, a: 'end', w: 700, f: F.ACC }) + F.T(X(20), Y(1.8), 'strong acid (HCl)', { s: 12.5, a: 'start', w: 700, f: F.ACC2 }) + F.T(X(3), Y(6.6), 'weak acid (acetic)', { s: 12.5, a: 'start', w: 700, f: F.ACC }),
    label: 'Titration curves for 50.00 mL of 0.1000 M acid with 0.1000 M NaOH: strong acid HCl starts at pH 1 and has an equivalence point at pH 7.00; acetic acid starts at pH 2.88, has a buffer region and an equivalence point at pH 8.72'
  }));
  const figRegions = F.plot(Object.assign({}, base, {
    curves: [{ f: weak, c: F.ACC, w: 3 }],
    extra: (X, Y) => {
      let s = '';
      const note = (v, p, t, dx, dy, a) => { s += `<circle cx="${X(v)}" cy="${Y(p)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(v) + dx, Y(p) + dy, t, { s: 11.5, a: a || 'start', w: 700 }); };
      note(0, weak(0), '1 (HA only): pH 2.88', 14, -14);
      note(25, weak(25), '2 (buffer): pH = pK\u2090 = 4.74', 8, 20);
      note(50, weak(50), '3 (only A\u207b): pH 8.72', -10, 4, 'end');
      note(60, weak(60), '4 (excess OH\u207b): pH 11.96', 8, 18);
      s += F.T(X(25), Y(6.8), 'buffer region: between 0 and 50 mL', { s: 11.5, a: 'middle', f: F.MUT });
      return s;
    },
    label: 'Weak acid titration curve annotated with four regions: initial pH 2.88, buffer region with pH equal to pKa at half equivalence 4.74, equivalence point at pH 8.72, and excess base after equivalence'
  }));
  LT['a3.tv'] = {
    title: 'Titration calculations',
    lead: 'A titration measures how much of an analyte is present by finding how much reagent reacts with it exactly. There are two skills here. One is the bookkeeping that turns a buret reading into a concentration or a percent. The other is predicting the whole titration curve, because the shape of the curve is what tells you whether a titration will work at all.',
    goals: ['Turn titration volumes into moles, concentrations and percent composition.', 'Standardize a titrant against a primary standard.', 'Calculate pH at the four regions of a weak-acid titration.', 'Compare strong and weak acid curves and say why the equivalence pH differs.'],
    body: [
      { t: 'h', x: 'The stoichiometric idea' },
      { t: 'p', x: `The <b>equivalence point</b> is where the amount of titrant added is exactly what the reaction stoichiometry requires. The <b>end point</b> is what you actually observe (an indicator changes color, a pH meter shows a jump). The small difference between them is the <i>titration error</i>.${c(1)} At equivalence, with a 1:1 reaction, <i>moles of titrant = moles of analyte</i>: M<sub>titrant</sub>V<sub>titrant</sub> = M<sub>analyte</sub>V<sub>analyte</sub>.` },
      { t: 'h', x: 'Standardizing the titrant' },
      { t: 'p', x: `NaOH absorbs CO<sub>2</sub> and water, so its concentration is not known from the label. It is <b>standardized</b> against a <b>primary standard</b>: a pure, stable, non-hygroscopic solid of known molar mass, such as potassium hydrogen phthalate (KHP, 204.22 g/mol). Suppose 0.5104 g of KHP needs 24.87 mL of NaOH. Moles KHP = 0.5104/204.22 = 2.499 mmol, so [NaOH] = 2.499 mmol/24.87 mL = 0.1005 M.` },
      { t: 'p', x: `<b>Analyzing a sample:</b> 25.00 mL of vinegar takes 31.20 mL of 0.1005 M NaOH to reach the phenolphthalein end point. Moles of acetic acid = 0.1005 \u00d7 31.20 = 3.136 mmol, so the concentration is 3.136/25.00 = 0.1254 M. In grams: 0.1254 mol/L \u00d7 60.05 g/mol = 7.53 g/L, which is 0.753 g per 100 mL.` },
      { t: 'h', x: 'The titration curve' },
      { t: 'p', x: `A titration curve plots pH against titrant volume. The pH near equivalence changes by several units for a tiny addition; that sharp rise is what makes the end point detectable.${c(2)}` },
      { t: 'fig', svg: figTwo, cap: '<b>Figure 1.</b> 50.00 mL of 0.1000 M acid titrated with 0.1000 M NaOH. The strong acid starts low and has a very sharp jump centered on pH 7. The weak acid starts higher, passes through a buffer region, and its equivalence point is above 7.' },
      { t: 'h', x: 'The four regions of a weak-acid titration' },
      { t: 'tbl', head: ['Region', 'What is in the flask', 'How to find the pH'], rows: [
        ['1. before any base', 'HA only', 'weak acid: x = \u221a(K<sub>a</sub>C)'],
        ['2. before equivalence', 'HA and A<sup>\u2212</sup> (a buffer)', 'do the stoichiometry, then Henderson-Hasselbalch'],
        ['3. at equivalence', 'A<sup>\u2212</sup> only (a weak base)', 'K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub>; [OH<sup>\u2212</sup>] = \u221a(K<sub>b</sub>C<sub>A</sub>) with C<sub>A</sub> diluted by the added volume'],
        ['4. after equivalence', 'A<sup>\u2212</sup> and excess OH<sup>\u2212</sup>', 'the leftover strong base sets the pH']] },
      { t: 'fig', svg: figRegions, cap: '<b>Figure 2.</b> The four regions of the table for acetic acid (K<sub>a</sub> = 1.8 \u00d7 10<sup>\u22125</sup>); the numbers mark where each applies. At exactly half of the equivalence volume the acid and conjugate base are equal, so pH = p<i>K</i><sub>a</sub>; this is a convenient way to measure a p<i>K</i><sub>a</sub> from a curve.' },
      { t: 'p', x: `<b>Worked numbers</b> (50.00 mL of 0.1000 M HA = 5.000 mmol; V<sub>eq</sub> = 50.00 mL): at 10.00 mL, 1.000 mmol A<sup>\u2212</sup> and 4.000 mmol HA remain, so pH = 4.74 + log(1.000/4.000) = 4.14. (Here pK<sub>a</sub> = 4.74 comes from K<sub>a</sub> = 1.8 \u00d7 10<sup>\u22125</sup>; some tables quote 4.76 for K<sub>a</sub> = 1.75 \u00d7 10<sup>\u22125</sup>. It is the same acid, so use the value your problem gives.) At equivalence, 5.000 mmol A<sup>\u2212</sup> is in 100.0 mL (0.0500 M), K<sub>b</sub> = 5.6 \u00d7 10<sup>\u221210</sup>, [OH<sup>\u2212</sup>] = \u221a(5.6 \u00d7 10<sup>\u221210</sup> \u00d7 0.0500) = 5.3 \u00d7 10<sup>\u22126</sup>, pH = 8.72. At 60.00 mL, 1.000 mmol of OH<sup>\u2212</sup> in 110.0 mL gives 9.09 \u00d7 10<sup>\u22123</sup> M, pOH = 2.04, pH = 11.96.` },
      { t: 'h', x: 'Strong versus weak' },
      { t: 'p', x: `For a strong acid and strong base, the equivalence pH is 7 because neither the cation nor the anion reacts with water. For a weak acid, the equivalence solution contains its conjugate base, so the pH is above 7 (for a weak base titrated with strong acid, below 7). The weaker the acid, the smaller the pH jump; below roughly K<sub>a</sub> = 10<sup>\u22128</sup> the end point is too gradual to see well. A very dilute titration also has a smaller jump.${c(3)}` },
      { t: 'call', k: 'Watch out', x: 'Before equivalence in a weak-acid titration the stoichiometry step comes first (strong base consumes HA completely), and only afterward do you use the buffer equation. Using the original concentrations will give the wrong pH.' },
      { t: 'call', k: 'Key idea', x: 'At equivalence: moles titrant = moles analyte (adjusted for stoichiometry). The pH curve is a sequence of different equilibrium problems, and the equivalence-point pH depends on what is left in the flask.' }
    ],
    ex: [
      { q: 'A 25.00 mL sample of 0.100 M HCl is titrated with 0.100 M NaOH. Find the pH after 20.00 mL, at 25.00 mL, and after 30.00 mL of titrant.', steps: ['Stoichiometry first. HCl = 25.00 mL \u00d7 0.100 M = 2.500 mmol.', 'After 20.00 mL: NaOH = 2.000 mmol, so 0.500 mmol H<sup>+</sup> is left in 45.00 mL: [H<sup>+</sup>] = 0.0111 M, pH = 1.95.', 'At 25.00 mL: exactly neutralized, only Na<sup>+</sup> and Cl<sup>\u2212</sup>, neither reacts with water, so pH = 7.00.', 'After 30.00 mL: 0.500 mmol excess OH<sup>\u2212</sup> in 55.00 mL: [OH<sup>\u2212</sup>] = 0.00909 M, pOH = 2.04, pH = 11.96.'], a: 'pH 1.95, 7.00 and 11.96 (a strong acid has no buffer region, and the curve is steepest through pH 7)' },
      { q: 'A 0.2500 g sample of KHP (204.22 g/mol) requires 24.00 mL of NaOH. What is the concentration of the NaOH?', steps: ['Moles KHP = 0.2500/204.22 = 1.224 mmol (1:1 with NaOH).', 'M = 1.224 mmol/24.00 mL = 0.05100 M.'], a: '0.05100 M' },
      { q: '25.00 mL of 0.1000 M acetic acid is titrated with 0.1000 M NaOH. What is the pH after 12.50 mL of base? (K<sub>a</sub> = 1.8 \u00d7 10<sup>\u22125</sup>)', steps: ['Initial HA = 2.500 mmol; base added = 1.250 mmol.', 'HA left = 1.250 mmol, A<sup>\u2212</sup> = 1.250 mmol: equal.', 'pH = pK<sub>a</sub> = 4.74.'], a: 'pH = 4.74 (the half-equivalence point)' },
      { q: 'For the same titration what is the pH at the equivalence point?', steps: ['V<sub>eq</sub> = 25.00 mL; total volume 50.00 mL.', '[A<sup>\u2212</sup>] = 2.500 mmol/50.00 mL = 0.0500 M.', 'K<sub>b</sub> = 5.6 \u00d7 10<sup>\u221210</sup>; [OH<sup>\u2212</sup>] = 5.3 \u00d7 10<sup>\u22126</sup>; pOH = 5.28.'], a: 'pH = 8.72' }
    ],
    mistakes: ['Forgetting to dilute (use total volume) at and after equivalence.', 'Using Henderson-Hasselbalch at equivalence or after it.', 'Assuming every equivalence point is at pH 7.', 'Skipping the stoichiometry step before the buffer calculation.', 'Not accounting for stoichiometry other than 1:1 (for example a diprotic acid).'],
    check: [
      { q: 'What is the pH at the half-equivalence point of a weak acid titration?', a: 'pH = p<i>K</i><sub>a</sub>.' },
      { q: 'Why is the equivalence point of a weak acid with strong base above pH 7?', a: 'The solution contains the conjugate base, which hydrolyzes to make OH<sup>\u2212</sup>.' },
      { q: 'What makes a good primary standard?', a: 'High purity, stable, not hygroscopic, known formula and a large molar mass (to reduce weighing error).' }
    ],
    src: [HA, HV, SK, OS]
  };

  /* ---------- indicators ---------- */
  const inds = [
    ['methyl orange', 3.1, 4.4, 'red \u2192 yellow'],
    ['methyl red', 4.4, 6.2, 'red \u2192 yellow'],
    ['bromothymol blue', 6.0, 7.6, 'yellow \u2192 blue'],
    ['phenolphthalein', 8.2, 10.0, 'colorless \u2192 pink']
  ];
  const band = (X, Y, lo, hi, col, op) => `<rect x="${X(0)}" y="${Y(hi)}" width="${X(70) - X(0)}" height="${Y(lo) - Y(hi)}" fill="${col}" fill-opacity="${op}"/>`;
  const figInd = F.plot(Object.assign({}, base, {
    curves: [{ f: weak, c: F.ACC, w: 3 }],
    extra: (X, Y) => { let s = ''; const cols = [F.ACC2, F.ACC2, F.INK, F.ACC2]; inds.forEach(([n, lo, hi], i) => { s += band(X, Y, lo, hi, [F.ACC2, F.MUT, F.ACC, F.ACC2][i], 0.16) + F.T(X(69), Y((lo + hi) / 2) + 4, n, { s: 11.5, a: 'end', w: 700 }); }); s += `<circle cx="${X(50)}" cy="${Y(weak(50))}" r="5" fill="${F.ACC}" stroke="${F.INK}"/>`; return s; },
    label: 'Acetic acid titration curve with horizontal bands showing the transition ranges of four indicators: methyl orange 3.1 to 4.4, methyl red 4.4 to 6.2, bromothymol blue 6.0 to 7.6, and phenolphthalein 8.2 to 10.0; only phenolphthalein falls in the steep part of the curve near pH 8.7'
  }));
  const pKin = 9.4;
  const figInRatio = F.plot({
    w: 640, h: 250, x: [6, 13, 1], y: [0, 1, 0.25], yf: v => v.toFixed(2), xl: 'pH', yl: 'fraction as In\u207b (colored form)',
    curves: [{ f: p => 1 / (1 + Math.pow(10, pKin - p)), c: F.ACC, w: 3 }],
    fills: [{ f: p => 1 / (1 + Math.pow(10, pKin - p)), a: pKin - 1, b: pKin + 1, c: F.ACC2, op: 0.22 }],
    extra: (X, Y) => F.L(X(pKin), Y(0), X(pKin), Y(1), { c: F.MUT, w: 1.2, d: '5 4' }) + F.T(X(pKin) + 5, Y(0.1), 'pK\u1d62\u2099 = 9.4', { s: 12, a: 'start', w: 700 }) + F.T(X(6.1), Y(0.12), 'looks colorless (HIn)', { s: 12, a: 'start', f: F.MUT }) + F.T(X(12.8), Y(0.9), 'looks pink (In\u207b)', { s: 12, a: 'end', f: F.ACC }) + F.T(X(10.5), Y(0.32), 'color changes over pK \u00b1 1', { s: 12, a: 'start', w: 700 }),
    label: 'Fraction of indicator in the colored basic form versus pH for an indicator with pK 9.4: the fraction rises from about 0.1 at pH 8.4 to 0.9 at pH 10.4, which is the visible transition range'
  });
  LT['a3.in'] = {
    title: 'Indicators',
    lead: 'Most titrations end when a few drops of dye change color. An indicator is just a weak acid whose acid and base forms have different colors, so everything you know about acid-base equilibria tells you when and why it changes. The skill is matching the indicator to the titration.',
    goals: ['Explain the color change of an indicator with HIn \u21cc H<sup>+</sup> + In<sup>\u2212</sup>.', 'Predict the transition range from p<i>K</i><sub>In</sub>.', 'Select an indicator for a given titration from the curve.', 'Estimate the titration error from a mismatch.'],
    body: [
      { t: 'h', x: 'An indicator is a weak acid with a colored conjugate base' },
      { t: 'p', x: `For HIn \u21cc H<sup>+</sup> + In<sup>\u2212</sup>, the same Henderson-Hasselbalch relation applies: pH = p<i>K</i><sub>In</sub> + log([In<sup>\u2212</sup>]/[HIn]).${c(1)} The eye sees one color when one form is at least about ten times as abundant as the other, so the color change takes place over roughly p<i>K</i><sub>In</sub> \u00b1 1 (about two pH units), and the middle color appears when pH = p<i>K</i><sub>In</sub>.` },
      { t: 'fig', svg: figInRatio, cap: '<b>Figure 1.</b> Phenolphthalein (p<i>K</i><sub>In</sub> \u2248 9.4). Below pH 8.4 the colorless acid form dominates; above 10.4 the pink base form does (observed range in the table, 8.2 to 10.0). In between, the eye sees a blend.' },
      { t: 'tbl', head: ['Indicator', 'Transition range (pH)', 'Color change (acid \u2192 base)'], rows: inds.map(([n, lo, hi, col]) => [n, lo.toFixed(1) + ' \u2013 ' + hi.toFixed(1), col]) },
      { t: 'h', x: 'Choosing an indicator' },
      { t: 'p', x: `Pick an indicator whose transition range lies within the steep part of the titration curve, that is, covering the equivalence-point pH. Then the color change happens within a drop or two of the true equivalence volume.${c(2)}` },
      { t: 'fig', svg: figInd, cap: '<b>Figure 2.</b> Titrating acetic acid with NaOH (equivalence pH 8.72). Phenolphthalein\u2019s band lies inside the jump, so it is the best match. Bromothymol blue changes a little too early, and methyl red and methyl orange change in the buffer region, so all three give a negative titration error.' },
      { t: 'ul', items: [
        '<b>Strong acid / strong base:</b> the jump covers about pH 4 to 10, so nearly any indicator in the table works.',
        '<b>Weak acid / strong base:</b> equivalence pH above 7, so use phenolphthalein.',
        '<b>Weak base / strong acid:</b> equivalence pH below 7, so use methyl red (methyl orange changes too late for a weak base).',
        'Where no indicator fits, monitor with a pH meter and locate the end point from the steepest part of the curve (the maximum of the first derivative).'] },
      { t: 'h', x: 'Practical points' },
      { t: 'ul', items: [
        'An indicator is itself an acid or a base and consumes a little titrant, so use as few drops as you can.',
        'The end point is judged by eye, which is subjective; titrating to a faint, persistent color (for example a pale pink that lasts 30 s) improves reproducibility.',
        'A <b>blank</b> titration (everything except the analyte) measures the volume needed just to change the indicator, which is then subtracted.'] },
      { t: 'call', k: 'Key idea', x: 'Choose an indicator whose pH range (roughly p<i>K</i><sub>In</sub> \u00b1 1; the table gives the observed visual ranges) lies inside the steep part of the curve, around the equivalence-point pH.' }
    ],
    ex: [
      { q: 'Which indicator suits the titration of 0.10 M NH<sub>3</sub> with 0.10 M HCl (equivalence pH near 5.3)?', steps: ['The equivalence solution is NH<sub>4</sub><sup>+</sup>, a weak acid, so the pH is below 7.', 'Methyl red (4.4 \u2013 6.2) brackets pH 5.3.'], a: 'Methyl red' },
      { q: 'An indicator has p<i>K</i><sub>In</sub> = 5.0. Over what pH range does its color change, and what is the ratio [In<sup>\u2212</sup>]/[HIn] at pH 6?', steps: ['Range \u2248 p<i>K</i><sub>In</sub> \u00b1 1 = 4.0 to 6.0.', 'log(ratio) = 6 \u2212 5 = 1, so the ratio = 10.'], a: 'pH 4 to 6; ratio 10:1 at pH 6.' },
      { q: 'Why is methyl orange a poor choice for titrating acetic acid with NaOH?', steps: ['Its range (3.1 \u2013 4.4) is far below the equivalence pH of 8.72.', 'It would change color during the buffer region, long before equivalence.'], a: 'It changes at the wrong pH, giving a large negative titration error.' }
    ],
    mistakes: ['Choosing an indicator by color preference rather than by pH range.', 'Thinking the indicator changes exactly at pH = p<i>K</i><sub>In</sub> instead of over about two units.', 'Adding too much indicator (it consumes titrant).', 'Using phenolphthalein for a weak base titrated with strong acid.', 'Confusing the equivalence point with the end point.'],
    check: [
      { q: 'Why does an indicator change color over about two pH units?', a: 'The eye notices a change when one form is about 10 times more abundant than the other (ratio 10:1 to 1:10).' },
      { q: 'What indicator would you use for a weak acid with a strong base?', a: 'Phenolphthalein (range 8.2 \u2013 10).' },
      { q: 'What does a blank titration correct for?', a: 'The volume of titrant consumed by the indicator itself and by impurities in the solvent.' }
    ],
    src: [HA, SK, OS]
  };

  /* ---------- extraction ---------- */
  const KD = 20, KAH = 6.3e-5;
  const pctExt = p => { const H = Math.pow(10, -p), D = KD * H / (H + KAH); return 100 * D / (D + 1); };
  const figExtpH = F.plot({
    w: 640, h: 270, x: [0, 10, 1], y: [0, 100, 20], yf: v => v + '%', xl: 'pH of the aqueous phase', yl: 'percent extracted into organic',
    curves: [{ f: pctExt, c: F.ACC, w: 3 }],
    extra: (X, Y) => F.L(X(4.2), Y(0), X(4.2), Y(100), { c: F.MUT, w: 1.2, d: '5 4' }) + F.T(X(4.2) + 5, Y(15), 'pK\u2090 = 4.20', { s: 12, a: 'start', w: 700 }) + F.T(X(0.2), Y(80), 'neutral HA: extracted', { s: 12, a: 'start', f: F.ACC2, w: 700 }) + F.T(X(9.9), Y(30), 'ionized A\u207b: stays in water', { s: 12, a: 'end', f: F.MUT, w: 700 }),
    label: 'Percent of a weak acid extracted into an organic solvent versus aqueous pH, equal volumes with partition coefficient 20 and pKa 4.20: about 95 percent below pH 3 falling to near 0 percent above pH 8'
  });
  const figNExt = F.bars([4.76, 0.83, 0.22, 0.032], ['1 \u00d7 50 mL', '2 \u00d7 25 mL', '3 \u00d7 16.7 mL', '5 \u00d7 10 mL'], { ymax: 5, ticks: 5, dec: 0, vdec: 2, ylabel: '% of solute left in the water', label: 'Bar chart of percent of solute remaining in the aqueous phase after extracting with 50 mL of organic solvent in one, two, three or five portions, for D equal to 20: 4.76, 0.83, 0.22, and 0.032 percent' });
  LT['a3.ex'] = {
    title: 'Liquid-liquid extraction',
    lead: 'To pull a compound out of a messy sample, shake it with a second liquid that does not mix. The solute spreads between the two phases in a ratio fixed by chemistry. Once you understand that ratio, you can predict how much you extract, how many extractions to do, and how to use pH to make an acid or base move from one phase to the other on demand.',
    goals: ['Define the partition coefficient K<sub>D</sub> and the distribution ratio D.', 'Calculate the fraction extracted in one and in multiple extractions.', 'Predict how pH changes D for an acid or base.', 'Design a separation of an acid, a base and a neutral compound.'],
    body: [
      { t: 'h', x: 'Distribution between two phases' },
      { t: 'p', x: `When a solute S is shaken between water and an immiscible organic solvent, it reaches an equilibrium S(aq) \u21cc S(org) described by the <b>partition coefficient</b>:${c(1)}` },
      { t: 'eq', x: 'KD = [S]org / [S]aq' },
      { t: 'p', x: `If the solute exists in more than one form (an acid and its conjugate base, say) the more useful quantity is the <b>distribution ratio</b> D, the <i>total</i> concentration of the solute in the organic phase divided by its total concentration in the water: D = C<sub>org</sub>/C<sub>aq</sub>. For a single neutral species, D = K<sub>D</sub>.` },
      { t: 'h', x: 'How much is extracted?' },
      { t: 'p', x: `Say V<sub>aq</sub> of aqueous solution is shaken with V<sub>org</sub> of organic solvent. The fraction left in the water after one extraction is:` },
      { t: 'eq', x: 'q = Vaq / (Vaq + D Vorg)          after n fresh extractions: q\u207f' },
      { t: 'p', x: `The fraction extracted is 1 \u2212 q<sup>n</sup>. With D = 20 and 50.0 mL of each phase, q = 50/(50 + 20 \u00d7 50) = 0.0476, so 95.2% is extracted in a single step.${c(2)}` },
      { t: 'h', x: 'Several small portions beat one large one' },
      { t: 'p', x: `The same total volume of solvent used in portions extracts more. With 50 mL of solvent in two 25 mL portions: q = (50/(50 + 20 \u00d7 25))<sup>2</sup> = (0.0909)<sup>2</sup> = 0.0083, so 99.2% is extracted. Three portions of 16.7 mL give 99.8%, and five portions of 10 mL give 99.97%. The returns diminish quickly, so two or three extractions are standard.` },
      { t: 'fig', svg: figNExt, cap: '<b>Figure 1.</b> Same volume of solvent (50 mL) in different numbers of portions. Splitting the solvent leaves much less behind in the water, but each extra step costs time.' },
      { t: 'h', x: 'The role of pH' },
      { t: 'p', x: `Charged species dissolve in water, neutral organic species prefer the organic phase. For a weak acid HA, only the neutral form partitions into the organic solvent, so D depends on how much of the acid is un-ionized:${c(3)}` },
      { t: 'eq', x: 'D = KD \u00b7 [H\u207a] / ([H\u207a] + Ka)' },
      { t: 'p', x: `With K<sub>D</sub> = 20 (an illustrative value) and K<sub>a</sub> = 6.3 \u00d7 10<sup>\u22125</sup> (benzoic acid): at pH 2, D = 19.9; at pH 4.20 (= p<i>K</i><sub>a</sub>), D = 10.0; at pH 7, D = 0.032. With equal volumes the percent extracted is 100D/(D + 1): 95.2% at pH 2, 90.9% at pH 4.20, 3.1% at pH 7.` },
      { t: 'fig', svg: figExtpH, cap: '<b>Figure 2.</b> Extraction of a weak acid depends on pH. Acidify to move it into the organic layer; make the water basic to move it back (back-extraction). Bases behave in the opposite way. The curve is 50% at pH \u2248 5.5, not at p<i>K</i><sub>a</sub>, because K<sub>D</sub> = 20 favors the organic phase; at pH = p<i>K</i><sub>a</sub>, D = K<sub>D</sub>/2 = 10.' },
      { t: 'h', x: 'Separating an acid, a base and a neutral compound' },
      { t: 'ol', items: [
        'Dissolve the mixture in an organic solvent.',
        'Shake with aqueous <b>base</b> (NaHCO<sub>3</sub> extracts carboxylic acids; a weaker acid such as a phenol needs NaOH): the acid becomes its anion and goes into the water; the base and neutral stay in the organic layer.',
        'Shake the organic layer with aqueous <b>acid</b> (for example dilute HCl): the base is protonated and goes into the water; the neutral compound stays in the organic layer.',
        'Recover each by neutralizing its aqueous layer (re-forming the neutral form) and re-extracting or filtering.'] },
      { t: 'call', k: 'Watch out', x: 'D describes the total solute, K<sub>D</sub> only one species. When the solute can ionize, always compute D at the actual pH.' },
      { t: 'call', k: 'Key idea', x: 'Fraction left = (V<sub>aq</sub>/(V<sub>aq</sub> + D V<sub>org</sub>))<sup>n</sup>. Use several small portions and adjust pH so that your compound is neutral when you want it in the organic layer.' },
      { t: 'call', k: 'In practice', x: 'Aspirin has a pK<sub>a</sub> near 3.5. In stomach acid (pH about 1.5) it is about 99% neutral, which crosses membranes easily. In the intestine (pH about 6.5) it is about 99.9% ionized and much less able to cross. The same pH and pK<sub>a</sub> comparison you used for extraction predicts how a drug is absorbed.' }
    ],
    ex: [
      { q: 'D = 5. What fraction is extracted by one 50.0 mL portion from 50.0 mL of aqueous solution?', steps: ['q = 50/(50 + 5 \u00d7 50) = 1/6 = 0.167.', 'Extracted = 1 \u2212 0.167.'], a: '83.3% extracted' },
      { q: 'With D = 5 and the same volumes, what fraction is left after two extractions with 25.0 mL portions?', steps: ['q per step = 50/(50 + 5 \u00d7 25) = 50/175 = 0.2857.', 'After two steps: 0.2857<sup>2</sup> = 0.0816.'], a: '8.2% left (91.8% extracted), versus 16.7% left with one 50 mL portion.' },
      { q: 'A carboxylic acid is dissolved in water at pH 9 and ether is added. Does the acid move into the ether? How would you extract it?', steps: ['At pH 9, well above the p<i>K</i><sub>a</sub> (about 4 to 5), the acid is ionized, so D is tiny.', 'Acidify the water to about pH 2 to convert it to the neutral HA (rule of thumb: a pH at least 2 units below the pK<sub>a</sub> makes >99% neutral HA).'], a: 'No. Acidify to pH below p<i>K</i><sub>a</sub> \u2212 2, then extract.' }
    ],
    mistakes: ['Using K<sub>D</sub> when the solute ionizes (use D at the pH).', 'Forgetting to raise the pH to extract a base (and lower it for an acid).', 'Subtracting instead of raising q to the n-th power for repeated extractions.', 'Shrinking V<sub>aq</sub> in later steps (each extraction uses the same V<sub>aq</sub> and fresh solvent, so q is the same every time).', 'Assuming one extraction is enough when D is modest.'],
    check: [
      { q: 'Why are several small extractions more efficient than one large one?', a: 'Each portion extracts a fixed fraction of what remains, so the fraction left falls as q<sup>n</sup>.' },
      { q: 'At pH equal to p<i>K</i><sub>a</sub>, what is D for an acid in terms of K<sub>D</sub>?', a: 'D = K<sub>D</sub>/2 (half the acid is neutral).' },
      { q: 'How do you recover an acid that was back-extracted into aqueous base?', a: 'Acidify the aqueous layer so that the neutral form re-forms; then extract or filter it.' }
    ],
    src: [HV, SK, SN, HA]
  };
})();
