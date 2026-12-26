/* Analytical Chemistry Unit 1: Measurement & Statistics. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const HA = { c: 'Harris, D. C.; Lucy, C. A. Quantitative Chemical Analysis, 10th ed.; W. H. Freeman: New York, 2020; Chapters 3 (Experimental Error) and 4 (Statistics).' };
  const HV = { c: 'Harvey, D. Analytical Chemistry 2.1 (open textbook; LibreTexts), Chapter 4 "Evaluating Analytical Data" and Chapter 5 "Standardizing Analytical Methods".' };
  const MM = { c: 'Miller, J. N.; Miller, J. C.; Miller, R. D. Statistics and Chemometrics for Analytical Chemistry, 7th ed.; Pearson: Harlow, 2018; Chapters 2 and 3.' };
  const RO = { c: 'Rorabacher, D. B. Statistical Treatment for Rejection of Deviant Values: Critical Values of Dixon\u2019s "Q" Parameter and Related Subrange Ratios at the 95% Confidence Level. Anal. Chem. 1991, 63, 139-146.' };
  const ST = { c: 'Student [W. S. Gosset]. The Probable Error of a Mean. Biometrika 1908, 6, 1-25.' };
  const KU = { c: 'Kragten, J. Tutorial Review: Calculating Standard Deviations and Confidence Intervals with a Universally Applicable Spreadsheet Technique. Analyst 1994, 119, 2161-2165.' };
  const g = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));

  /* ---------- errors ---------- */
  const figTargets = (() => {
    const w = 640, h = 250;
    let s = '';
    const target = (cx, cy, title, sub, dots) => {
      let t = F.T(cx, 20, title, { s: 13, w: 700 });
      [60, 42, 24, 8].forEach((r, i) => { t += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 2 ? 'var(--soft)' : F.CARD}" stroke="${F.INK}" stroke-width="1.2"/>`; });
      dots.forEach(([dx, dy]) => { t += `<circle cx="${cx + dx}" cy="${cy + dy}" r="4.4" fill="${F.ACC2}" stroke="${F.INK}" stroke-width="1"/>`; });
      t += F.T(cx, cy + 82, sub, { s: 12, f: F.MUT });
      return t;
    };
    s += target(90, 120, 'precise and accurate', 'on target', [[-4, -3], [3, -5], [0, 4], [-3, 3], [5, 1]]);
    s += target(250, 120, 'precise, not accurate', 'tight but biased', [[26, 22], [31, 20], [28, 27], [24, 26], [32, 25]]);
    s += target(410, 120, 'accurate, not precise', 'right on average', [[-30, -10], [25, 18], [-8, 32], [20, -28], [-6, -22], [14, 4]]);
    s += target(570, 120, 'neither', 'scattered, biased', [[10, 14], [44, 34], [30, -30], [50, 6], [6, 42]]);
    return F.svg(w, h, s, 'Four dart-board targets: tight cluster on the center is precise and accurate; tight cluster off center is precise but not accurate; widely scattered darts centered on the bullseye is accurate but not precise; scattered and off center is neither');
  })();
  const figReplicates = (() => {
    const w = 640, h = 190, pl = 90, pr = 30, W = w - pl - pr, min = 9.6, max = 10.6;
    const X = v => pl + W * (v - min) / (max - min);
    let s = '';
    for (let v = 9.6; v <= 10.61; v += 0.2) s += F.L(X(v), 28, X(v), 150, { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(v), 168, v.toFixed(1), { s: 12, f: F.MUT });
    s += F.L(X(10.0), 20, X(10.0), 152, { c: F.INK, w: 1.8, d: '7 4' }) + F.T(X(10.0), 14, 'true value 10.00', { s: 11.5, w: 700 });
    const row = (y, name, vals, col) => { let t = F.T(pl - 10, y + 5, name, { a: 'end', s: 13, w: 700 }); vals.forEach(v => { t += `<circle cx="${X(v)}" cy="${y}" r="4.5" fill="${col}" stroke="${F.INK}" stroke-width="1.3"/>`; }); const m = vals.reduce((a, b) => a + b) / vals.length; t += F.L(X(m), y - 20, X(m), y + 20, { c: F.INK, w: 3 }); return t; };
    s += row(68, 'Analyst A', [10.28, 10.31, 10.27, 10.30, 10.29], F.ACC2) + row(118, 'Analyst B', [9.81, 10.14, 9.93, 10.19, 9.93], F.ACC);
    s += F.T(w - pr, 186, 'bars mark each analyst\u2019s mean', { a: 'end', s: 11, f: F.MUT, i: 1 });
    return F.svg(w, h, s, 'Replicate results from two analysts against a true value of 10.00: Analyst A has five tightly grouped results near 10.29, precise but biased high; Analyst B has more scattered results whose mean is near 10.0');
  })();
  LT['a1.err'] = {
    title: 'Errors, accuracy and precision',
    lead: 'Every measurement is wrong by a little. The skill of an analytical chemist is not eliminating error (impossible) but knowing where it comes from, how large it is, and what to do about it. Sorting errors by source tells you the fix: you average away random error, but no amount of averaging fixes a systematic one.',
    goals: ['Classify an error as random, systematic or gross and name its effect on a result.', 'Distinguish accuracy from precision and read them from replicate data.', 'Choose a method for detecting systematic error.', 'Explain why replicate measurements improve precision but not accuracy.'],
    body: [
      { t: 'h', x: 'Three kinds of error' },
      { t: 'ul', items: [
        '<b>Random (indeterminate) error:</b> unpredictable variation that is equally likely to be high or low. It comes from electronic noise, small fluctuations in temperature, and the limits of reading a scale. It limits <i>precision</i> and shows up as scatter in replicates.',
        '<b>Systematic (determinate) error:</b> the same direction and about the same size every time. It comes from a miscalibrated balance, a contaminated reagent, a wrong blank, or an interference. It limits <i>accuracy</i> and is a bias in the mean.',
        '<b>Gross error:</b> an occasional large mistake such as a spilled sample, a wrong dilution or a transcribed digit. It produces outliers and is handled by repeating the work (and sometimes a statistical test, see later).'] },
      { t: 'p', x: `In the lab, many errors are a mix. A pipet that delivers 0.02 mL too little every time is systematic; the small variation from one delivery to the next is random.${c(1)}` },
      { t: 'h', x: 'Accuracy and precision' },
      { t: 'p', x: `<b>Accuracy</b> is how close the mean is to the true (or accepted) value. <b>Precision</b> is how closely replicates agree with each other. They are independent: you can be precise without being accurate, as in the second target.` },
      { t: 'fig', svg: figTargets, cap: '<b>Figure 1.</b> Four targets showing accuracy and precision. Systematic error moves the cluster off the bullseye (accuracy); random error spreads the darts (precision).' },
      { t: 'fig', svg: figReplicates, cap: '<b>Figure 2.</b> Real data are read the same way. Analyst A is precise but biased about 0.29 high, which points to a systematic error. Analyst B is scattered but centered on the truth.' },
      { t: 'h', x: 'Finding systematic error' },
      { t: 'p', x: `Because replicate scatter cannot reveal bias, you have to test for it directly. The standard checks are:${c(1)}` },
      { t: 'ol', items: [
        '<b>Analyze a standard reference material</b> of known composition (for example a NIST SRM) and compare your result with the certified value.',
        '<b>Run a blank</b> (reagent blank, method blank) to find signal that does not come from the analyte.',
        '<b>Analyze by a second, independent method</b> and compare.',
        '<b>Spike recovery:</b> add a known amount of analyte to the sample and see how much is recovered.',
        '<b>Participate in an interlaboratory comparison</b>, so that bias in your lab stands out against others.'] },
      { t: 'h', x: 'Why averaging helps some errors and not others' },
      { t: 'p', x: `Random errors average toward zero: the standard deviation of the mean falls as 1/\u221an, so four times as many replicates cut the random uncertainty in half. A systematic error is the same in every replicate, so it is untouched by averaging, and a precise but biased result is misleadingly convincing.` },
      { t: 'call', k: 'Key idea', x: 'Random error \u2192 precision (scatter), reduced by replicates. Systematic error \u2192 accuracy (bias), found by standards, blanks and second methods, not by replicates.' }
    ],
    ex: [
      { q: 'A balance reads 0.0012 g too high for every mass. Which kind of error, and does it matter more for small or large samples?', steps: ['The same size and direction each time: systematic.', 'A fixed error of 0.0012 g is a larger fraction of a small mass.'], a: 'Systematic (constant) error; relatively more serious for small samples.' },
      { q: 'Five replicate titrations give 25.31, 25.29, 25.32, 25.30, 25.30 mL, but the true value is 25.00 mL. Describe the data.', steps: ['The values agree closely (precise).', 'The mean (25.30) is 0.30 mL from the true value.'], a: 'Precise but not accurate: a systematic error, such as a mis-standardized titrant or a misread endpoint.' },
      { q: 'You obtain 85% recovery on a spiked sample. What does that suggest?', steps: ['Recovery should be near 100%.', 'If repeat spikes also give about 85%, that is a bias, not scatter.'], a: 'A systematic error (analyte loss or interference) in the method.' }
    ],
    mistakes: ['Believing that more replicates will fix a bias.', 'Using "accuracy" and "precision" as synonyms.', 'Calling every outlier a random error.', 'Assuming a precise result must be correct.', 'Forgetting the blank when the signal is small.'],
    check: [
      { q: 'Which error type limits precision?', a: 'Random (indeterminate) error.' },
      { q: 'How do you detect a systematic error?', a: 'Analyze a standard reference material, run a blank, compare with an independent method, or measure spike recovery.' },
      { q: 'By what factor does the standard deviation of the mean fall if the number of replicates is quadrupled?', a: 'By a factor of 2 (it scales as 1/\u221an).' }
    ],
    src: [HA, HV, MM]
  };

  /* ---------- significant figures ---------- */
  const figSF = (() => {
    const w = 640, h = 250;
    let s = '';
    const data = [
      ['0.003040', ['0', '.', '0', '0', '3', '0', '4', '0'], ['n', 'p', 'n', 'n', 's', 's', 's', 's'], '4 significant figures'],
      ['100.0', ['1', '0', '0', '.', '0'], ['s', 's', 's', 'p', 's'], '4 significant figures'],
      ['1200', ['1', '2', '0', '0'], ['s', 's', 'a', 'a'], '2 to 4 (ambiguous)'],
      ['0.0500', ['0', '.', '0', '5', '0', '0'], ['n', 'p', 'n', 's', 's', 's'], '3 significant figures']
    ];
    data.forEach(([nm, chars, kinds, txt], r) => {
      const y = 40 + r * 52;
      s += F.T(18, y + 8, nm, { a: 'start', s: 13, f: F.MUT, w: 600 });
      chars.forEach((ch, i) => {
        const x = 150 + i * 34, k = kinds[i], fill = k === 's' ? F.ACC : k === 'a' ? F.ACC2 : k === 'n' ? 'var(--soft)' : 'none';
        s += F.R(x, y - 18, 30, 36, { f: fill, c: F.INK, w: k === 'p' ? 0 : 1.2, r: 5 }) + F.T(x + 15, y + 7, ch, { s: 19, w: 700, f: (k === 's' || k === 'a') ? '#fff' : F.INK });
      });
      s += F.T(150 + chars.length * 34 + 14, y + 7, txt, { a: 'start', s: 13, w: 600 });
    });
    s += F.R(150, 226, 16, 16, { f: F.ACC, c: F.INK, w: 1, r: 3 }) + F.T(172, 239, 'significant', { a: 'start', s: 12 }) + F.R(260, 226, 16, 16, { f: 'var(--soft)', c: F.INK, w: 1, r: 3 }) + F.T(282, 239, 'placeholder zero', { a: 'start', s: 12 }) + F.R(500, 226, 16, 16, { f: F.ACC2, c: F.INK, w: 1, r: 3 }) + F.T(522, 239, 'ambiguous', { a: 'start', s: 12 });
    return F.svg(w, h, s, 'Four numbers with each digit marked significant, placeholder, or ambiguous: 0.003040 has four significant figures; 100.0 has four; 1200 is ambiguous; 0.0500 has three');
  })();
  LT['a1.sf'] = {
    title: 'Significant figures and calculations',
    lead: 'A number written in a lab notebook is a claim about how well you know it. "25.1" and "25.100" are different claims, and a calculation can never make a result better known than its worst input. Significant figures are the bookkeeping that keeps your claims honest.',
    goals: ['Count significant figures, including zeros.', 'Apply the addition/subtraction (decimal place) and multiplication/division (significant figure) rules.', 'Handle logarithms and antilogarithms.', 'Round correctly, and carry guard digits until the end.'],
    body: [
      { t: 'h', x: 'Counting significant figures' },
      { t: 'ol', items: [
        'All nonzero digits count.',
        'Zeros <b>between</b> nonzero digits count (1002 has 4).',
        '<b>Leading</b> zeros never count; they only place the decimal point (0.0042 has 2).',
        '<b>Trailing</b> zeros count only if there is a decimal point (1.50 has 3; 150 is ambiguous; 1.50 \u00d7 10<sup>2</sup> has 3).',
        'Exact numbers (counts, defined conversions such as 1000 mL = 1 L) have infinitely many significant figures.'] },
      { t: 'fig', svg: figSF, cap: '<b>Figure 1.</b> Each digit sorted into significant, placeholder or ambiguous. Scientific notation removes any ambiguity.' },
      { t: 'h', x: 'Arithmetic rules' },
      { t: 'tbl', head: ['Operation', 'Rule', 'Example'], rows: [
        ['addition, subtraction', 'result has as many <b>decimal places</b> as the number with the fewest', '12.11 + 0.3 + 1.234 = 13.6'],
        ['multiplication, division', 'result has as many <b>significant figures</b> as the factor with the fewest', '4.56 \u00d7 1.4 = 6.4'],
        ['log (x)', 'the number of <b>decimal places</b> in log x equals the number of significant figures in x', 'log 3.0 \u00d7 10<sup>\u22124</sup> = \u22123.52 (2 s.f. \u2192 2 decimals)'],
        ['10<sup>x</sup> (antilog)', 'the number of <b>significant figures</b> in the result equals the number of decimal places in x', '10<sup>\u22123.52</sup> = 3.0 \u00d7 10<sup>\u22124</sup>']] },
      { t: 'p', x: `The log rule is why pH values are quoted to two decimals: a [H<sup>+</sup>] with two significant figures gives a pH with two decimal places.${c(1)} The decimal part of a logarithm (the mantissa) carries the significant figures; the integer part (the characteristic) only locates the power of ten.` },
      { t: 'h', x: 'Rounding and guard digits' },
      { t: 'p', x: `Do not round intermediate results. Carry at least one extra (<b>guard</b>) digit through a multi-step calculation, then round once at the end. Rounding early makes errors accumulate. When the digit to be dropped is exactly 5, many analysts round to the nearest even digit (round-half-even) so that rounding does not bias results upward on average.` },
      { t: 'h', x: 'Mixed operations' },
      { t: 'p', x: `In a calculation that mixes addition and multiplication, track the significant figures at each step (here the difference 15.0 has three), but keep the unrounded values in the calculation and round only at the end. Example: (25.00 \u2212 10.0) \u00d7 0.1000. The difference has one decimal place (15.0, three significant figures); times 0.1000 (four) gives 1.50, three significant figures.` },
      { t: 'call', k: 'Key idea', x: 'Add/subtract: count <b>decimal places</b>. Multiply/divide: count <b>significant figures</b>. Logs: decimals in the log = sig figs in the number. Round once, at the end.' }
    ],
    ex: [
      { q: 'How many significant figures: 0.00730, 7300, 7.300 \u00d7 10<sup>3</sup>, 730.0?', steps: ['0.00730: leading zeros do not count, so 7, 3, 0 gives 3.', '7300 is ambiguous (2 to 4).', '7.300 \u00d7 10<sup>3</sup> and 730.0 have 4.'], a: '3; ambiguous (2 to 4); 4; 4.' },
      { q: 'Calculate (3.45 \u00d7 10<sup>\u22123</sup>) \u00d7 (12.0) \u00f7 (0.250) and report with the right significant figures.', steps: ['3.45 (3), 12.0 (3), 0.250 (3).', '3.45 \u00d7 12.0 = 41.4; \u00f7 0.250 = 165.6 \u00d7 10<sup>\u22123</sup> = 0.1656.', 'Three significant figures.'], a: '0.166' },
      { q: 'What is the pH when [H<sup>+</sup>] = 2.5 \u00d7 10<sup>\u22123</sup> M?', steps: ['pH = \u2212log(2.5 \u00d7 10<sup>\u22123</sup>) = 2.602.', '[H<sup>+</sup>] has 2 significant figures, so pH has 2 decimal places.'], a: 'pH = 2.60' }
    ],
    mistakes: ['Counting leading zeros as significant.', 'Rounding at every step.', 'Reporting a pH with the wrong number of decimals.', 'Applying the multiplication rule to a sum (or vice versa).', 'Treating exact numbers (conversion factors, counts) as limiting.'],
    check: [
      { q: 'Why is 1200 ambiguous?', a: 'The trailing zeros may or may not be significant. Write 1.2 \u00d7 10<sup>3</sup> or 1.200 \u00d7 10<sup>3</sup> to be clear.' },
      { q: 'How many decimal places should a pH have if [H<sup>+</sup>] = 4.70 \u00d7 10<sup>\u22125</sup>?', a: 'Three (the concentration has three significant figures): pH = 4.328.' },
      { q: 'What is a guard digit?', a: 'An extra digit carried through intermediate steps so that rounding error does not accumulate.' }
    ],
    src: [HA, HV, MM]
  };

  /* ---------- mean, s, CI ---------- */
  const figNormal = (() => {
    const m = 0, sd = 1;
    return F.plot({
      w: 640, h: 290, x: [-4, 4, 1], y: [0, 0.45, 0.1], xf: v => (v === 0 ? '\u03bc' : (v > 0 ? '+' : '\u2212') + Math.abs(v) + '\u03c3'), yf: v => v.toFixed(1), yl: 'probability density',
      fills: [{ f: x => g(x, m, sd), a: -3, b: 3, c: F.ACC, op: 0.18 }, { f: x => g(x, m, sd), a: -2, b: 2, c: F.ACC, op: 0.25 }, { f: x => g(x, m, sd), a: -1, b: 1, c: F.ACC, op: 0.35 }],
      curves: [{ f: x => g(x, m, sd), c: F.INK, w: 2.6 }],
      extra: (X, Y) => {
        let s = '';
        [[1, '68.3%'], [2, '95.4%'], [3, '99.7%']].forEach(([k, t], i) => {
          const y = 0.045 + 0.04 * (2 - i) * 0 + [0.06, 0.2, 0.34][i] * 0;
          s += F.L(X(-k), Y(0.02 + i * 0.045), X(k), Y(0.02 + i * 0.045), { c: F.INK, w: 1.4 }) + F.T(X(0), Y(0.02 + i * 0.045) - 5, '\u00b1' + k + '\u03c3: ' + t, { s: 12, w: 700 });
        });
        return s;
      }, label: 'Normal distribution curve with shaded regions: 68.3 percent of values within one standard deviation of the mean, 95.4 percent within two, 99.7 percent within three'
    });
  })();
  const tv = [12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262];
  const figCIn = F.bars(tv.map((t, i) => t / Math.sqrt(i + 2)), ['2', '3', '4', '5', '6', '7', '8', '9', '10'], { ymax: 10, ticks: 5, dec: 0, vdec: 2, xlabel: 'n (number of replicates)', ylabel: '95% CI half-width, in units of s', label: 'Bar chart of the 95 percent confidence interval half-width divided by s for n from 2 to 10: 8.98, 2.48, 1.59, 1.24, 1.05, 0.92, 0.84, 0.77, 0.72' });
  LT['a1.st'] = {
    title: 'Mean, standard deviation and confidence intervals',
    lead: 'Replicate measurements never agree exactly. A mean tells you the center of the data; a standard deviation tells you how far to trust it; a confidence interval turns that into a statement about where the true value probably lies. These three numbers appear in almost every analytical report.',
    goals: ['Compute the mean, standard deviation and relative standard deviation of replicates.', 'Explain what a normal distribution and 68-95-99.7 mean.', 'Compute a 95% confidence interval with Student\u2019s t.', 'Predict how the interval changes with n.'],
    body: [
      { t: 'h', x: 'Describing replicates' },
      { t: 'eq', x: 'mean  x\u0304 = \u03a3x\u1d62 / n          s = \u221a[ \u03a3(x\u1d62 \u2212 x\u0304)\u00b2 / (n \u2212 1) ]          RSD = (s / x\u0304) \u00d7 100%' },
      { t: 'p', x: `The <b>sample standard deviation</b> s uses n \u2212 1 (the degrees of freedom) in the denominator, because the mean was calculated from the same data and uses up one degree of freedom.${c(1)} The <b>relative standard deviation</b> (RSD, or coefficient of variation) compares scatter with the size of the measurement, so you can compare methods across different concentrations.` },
      { t: 'h', x: 'The normal distribution' },
      { t: 'p', x: `With many replicates, random errors follow a bell-shaped (<b>Gaussian</b>) distribution centered on the population mean \u03bc (which equals the true value only if there is no systematic error), with width set by the true standard deviation \u03c3. About 68% of the results fall within \u00b11\u03c3, 95% within \u00b12\u03c3 and 99.7% within \u00b13\u03c3.${c(3)}` },
      { t: 'fig', svg: figNormal, cap: '<b>Figure 1.</b> The 68-95-99.7 rule. Only about 1 result in 20 falls beyond two standard deviations.' },
      { t: 'h', x: 'Confidence intervals: from s to a statement about \u03bc' },
      { t: 'p', x: `You rarely know \u03c3; you have s from a small n. A <b>confidence interval</b> uses Student\u2019s <i>t</i> to account for that:${c(4)}` },
      { t: 'eq', x: '\u03bc  =  x\u0304  \u00b1  t s / \u221an' },
      { t: 'tbl', head: ['Degrees of freedom (n \u2212 1)', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '15', '20'], rows: [
        ['t (90%)', '6.314', '2.920', '2.353', '2.132', '2.015', '1.943', '1.895', '1.860', '1.833', '1.812', '1.753', '1.725'],
        ['t (95%)', '12.706', '4.303', '3.182', '2.776', '2.571', '2.447', '2.365', '2.306', '2.262', '2.228', '2.131', '2.086'],
        ['t (99%)', '63.657', '9.925', '5.841', '4.604', '4.032', '3.707', '3.499', '3.355', '3.250', '3.169', '2.947', '2.845']] },
      { t: 'call', k: 'Key idea', x: 'Reporting: quote s to two significant figures at most, and round the mean and the confidence interval to the same decimal place as the interval\u2019s first significant digit. For the example above, 10.10 \u00b1 0.20 (not 10.1000 \u00b1 0.1963). Keep extra digits in the calculation and round only at the end.' },
      { t: 'p', x: `A 95% confidence interval is a statement about the <i>method</i>: if you repeated the experiment many times and built an interval each time, 95% of the intervals would contain the true mean. A bigger t (more confidence or fewer replicates) gives a wider interval. Read the result as “μ lies within x̄ ± ts/√n”.` },
      { t: 'fig', svg: figCIn, cap: '<b>Figure 2.</b> How the 95% interval shrinks with the number of replicates n (bars labeled by n; half-width = t/\u221an, in units of s). Going from n = 2 to n = 4 helps a great deal; from n = 8 to n = 10 hardly at all.' },
      { t: 'call', k: 'Key idea', x: 'Quote a result as x\u0304 \u00b1 ts/\u221an (with n and the confidence level). Quadrupling n only halves the s/\u221an term, so the returns diminish.' }
    ],
    ex: [
      { q: 'Replicates: 10.12, 10.18, 10.09, 10.15, 10.11. Find the mean, s, RSD and 95% confidence interval.', steps: ['Mean = 50.65/5 = 10.13.', 'Deviations from 10.13: \u22120.01, +0.05, \u22120.04, +0.02, \u22120.02. \u03a3(x\u1d62 \u2212 x\u0304)\u00b2 = 0.0050, so s = \u221a(0.0050/4) = 0.0354.', 'RSD = 0.0354/10.13 \u00d7 100 = 0.35%.', '95% CI: t(4) = 2.776, so 2.776 \u00d7 0.0354/\u221a5 = 0.044.'], a: 'mean 10.13, s = 0.035, RSD = 0.35%, 95% CI = 10.13 \u00b1 0.04.' },
      { q: 'What fraction of measurements fall within \u00b12\u03c3 of the mean?', steps: ['Use the rule: \u00b11\u03c3 68.3%, \u00b12\u03c3 95.4%, \u00b13\u03c3 99.7%.'], a: 'About 95%.' },
      { q: 'A 95% CI from n = 4 is \u00b10.50. About how wide would it be with n = 16 (same s)?', steps: ['Half-width = t s/\u221an: for n = 4, 3.182 s/2 = 1.591 s; so s = 0.314.', 'For n = 16, t(15) = 2.131; 2.131 \u00d7 0.314/4 = 0.167.'], a: 'about \u00b10.17 (the interval narrows by a factor of three).' }
    ],
    mistakes: ['Dividing by n instead of n \u2212 1 for a sample standard deviation.', 'Using z = 1.96 for a small sample (use t).', 'Interpreting a 95% CI as "95% of the data lie inside it".', 'Confusing s with the standard deviation of the mean, s/\u221an.', 'Forgetting that RSD is a percentage of the mean.'],
    check: [
      { q: 'Why does s use n \u2212 1?', a: 'One degree of freedom was used to compute the mean from the same data.' },
      { q: 'What does a 95% CI mean?', a: 'A procedure that would capture the true mean in 95% of repetitions.' },
      { q: 'Does increasing n reduce systematic error?', a: 'No; it only narrows the interval around the (possibly biased) mean.' }
    ],
    src: [HA, HV, MM, ST]
  };

  /* ---------- tests ---------- */
  const tcurve = x => Math.pow(1 + x * x / 4, -2.5) * (0.3750 / 1) * 1.0;
  const figTTest = F.plot({
    w: 640, h: 270, x: [-5, 5, 1], y: [0, 0.4, 0.1], yf: v => v.toFixed(1), xl: 't', yl: 'probability density',
    fills: [{ f: tcurve, a: -5, b: -2.776, c: F.ACC2, op: 0.55 }, { f: tcurve, a: 2.776, b: 5, c: F.ACC2, op: 0.55 }, { f: tcurve, a: -2.776, b: 2.776, c: F.ACC, op: 0.18 }],
    curves: [{ f: tcurve, c: F.INK, w: 2.6 }],
    extra: (X, Y) => F.L(X(-2.776), Y(0), X(-2.776), Y(0.3), { c: F.INK, w: 1.6, d: '6 4' }) + F.L(X(2.776), Y(0), X(2.776), Y(0.3), { c: F.INK, w: 1.6, d: '6 4' }) + F.L(X(-2.776), Y(0), X(-2.776), Y(0.3), { c: F.INK, w: 1.6, d: '6 4' }) + F.T(X(-2.9), Y(0.25), 't = \u22122.776', { s: 12, w: 700, a: 'end' }) + F.T(X(2.9), Y(0.25), 't = 2.776', { s: 12, w: 700, a: 'start' }) + F.T(X(0), Y(0.18), 'fail to reject H\u2080', { s: 13, w: 700 }) + F.T(X(-4.2), Y(0.07), 'reject', { s: 12, f: F.ACC2, w: 700 }) + F.T(X(4.2), Y(0.07), 'reject', { s: 12, f: F.ACC2, w: 700 }) + F.T(X(0), Y(0.04), '|t| < 2.776', { s: 11.5, f: F.MUT }),
    label: 'Student t distribution with 4 degrees of freedom: the central 95 percent between minus 2.776 and plus 2.776 is the acceptance region and the two tails beyond are rejection regions for the null hypothesis'
  });
  const figQ = (() => {
    const w = 640, h = 200, pl = 60, pr = 40, W = w - pl - pr, min = 0.1025, max = 0.1068;
    const X = v => pl + W * (v - min) / (max - min);
    let s = '';
    const vals = [0.1029, 0.1030, 0.1034, 0.1036, 0.1062];
    for (let v = 0.1030; v <= 0.1065; v += 0.0005) s += F.L(X(v), 40, X(v), 128, { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(v), 146, v.toFixed(4), { s: 11, f: F.MUT });
    vals.forEach((v, i) => { s += `<circle cx="${X(v)}" cy="96" r="7" fill="${i === 4 ? F.ACC2 : F.ACC}" stroke="${F.INK}" stroke-width="1.4"/>`; });
    s += F.L(X(0.1036), 64, X(0.1062), 64, { c: F.INK, w: 1.6 }) + F.L(X(0.1036), 58, X(0.1036), 70, { c: F.INK, w: 1.6 }) + F.L(X(0.1062), 58, X(0.1062), 70, { c: F.INK, w: 1.6 }) + F.T((X(0.1036) + X(0.1062)) / 2, 54, 'gap = 0.0026', { s: 12, w: 700 });
    s += F.L(X(0.1029), 168, X(0.1062), 168, { c: F.INK, w: 1.6 }) + F.L(X(0.1029), 162, X(0.1029), 174, { c: F.INK, w: 1.6 }) + F.L(X(0.1062), 162, X(0.1062), 174, { c: F.INK, w: 1.6 }) + F.T((X(0.1029) + X(0.1062)) / 2, 190, 'range = 0.0033', { s: 12, w: 700 });
    s += F.T(X(0.1062), 82, 'suspect', { s: 12, w: 700, f: F.ACC2 });
    s += F.T(w / 2, 20, 'Q = gap / range = 0.0026 / 0.0033 = 0.79', { s: 13, w: 700 });
    return F.svg(w, h, s, 'Dot plot of five replicate molarities 0.1029, 0.1030, 0.1034, 0.1036 and 0.1062 with the suspect high value 0.1062 marked; the gap to its nearest neighbor is 0.0026 and the total range is 0.0033, so Q equals 0.79');
  })();
  LT['a1.ts'] = {
    title: 'Significance tests and outliers',
    lead: 'Is your mean really different from the certified value, or is the difference just noise? Is that odd-looking measurement a mistake or just a rare random value? Statistics gives you a way to answer both with a stated level of risk, instead of by intuition. The logic is always the same: assume nothing special is going on, and ask how surprising your data would be.',
    goals: ['State a null hypothesis and decide with a t test against a known value.', 'Explain what a significance level (confidence level) and a p value mean.', 'Apply Dixon\u2019s Q test to a suspect outlier and know when it is allowed.', 'Interpret results without overclaiming.'],
    body: [
      { t: 'h', x: 'The logic of a significance test' },
      { t: 'ol', items: [
        'State the <b>null hypothesis</b> H<sub>0</sub>: no difference (for example, the true mean equals the certified value).',
        'Compute a <b>test statistic</b> that measures how far the data are from H<sub>0</sub>, in units of expected random scatter.',
        'Compare it to a <b>critical value</b> from a table at your chosen confidence level (usually 95%).',
        'If the statistic exceeds the critical value, <b>reject</b> H<sub>0</sub>: the difference is statistically significant. Otherwise you have not shown a difference (which is not proof that there is none).'] },
      { t: 'h', x: 'The t test against a known value' },
      { t: 'eq', x: 't\u1d9c\u1d43\u02e1\u1d9c  =  |x\u0304 \u2212 \u03bc\u2080| \u221an / s' },
      { t: 'p', x: `Compare t<sub>calc</sub> with t<sub>table</sub> at n \u2212 1 degrees of freedom. If t<sub>calc</sub> > t<sub>table</sub>, the mean differs significantly from the known value (at that confidence level); that suggests a systematic error.${c(1)} Equivalent statement: the known value lies outside the confidence interval for the mean.` },
      { t: 'fig', svg: figTTest, cap: '<b>Figure 1.</b> For n = 5 (4 degrees of freedom) at 95%, the critical t is 2.776. If |t<sub>calc</sub>| falls in the shaded tails, such a result would occur less than 5% of the time by chance alone, so we reject H<sub>0</sub>.' },
      { t: 'call', k: 'Watch out', x: '"Not significantly different" does not mean "the same". With few replicates, a test may fail to detect a real bias. Reporting the confidence interval says more than a yes/no result.' },
      { t: 'h', x: 'What does 95% mean?' },
      { t: 'p', x: `The <b>p value</b> is the probability of getting a result at least this far from H<sub>0</sub> if H<sub>0</sub> were true; p < 0.05 corresponds to rejection at 95%. At the 95% confidence level you accept a 5% risk of a <b>false positive</b> (type I error): rejecting H<sub>0</sub> when it is true. Choosing 99% reduces that risk but makes it harder to detect a real difference (a <b>type II error</b>, a false negative).${c(3)}` },
      { t: 'h', x: 'Outliers: the Q test' },
      { t: 'p', x: `A value that looks too far from the rest tempts you to discard it. Dixon\u2019s <b>Q test</b> gives a rule:${c(4)}` },
      { t: 'eq', x: 'Q\u1d9c\u1d43\u02e1\u1d9c  =  gap / range  =  |suspect \u2212 nearest neighbor| / (largest \u2212 smallest)' },
      { t: 'p', x: `Reject the suspect value if Q<sub>calc</sub> > Q<sub>crit</sub> for n values at your confidence level.` },
      { t: 'tbl', head: ['n', '3', '4', '5', '6', '7', '8', '9', '10'], rows: [
        ['Q<sub>crit</sub> (90%)', '0.941', '0.765', '0.642', '0.560', '0.507', '0.468', '0.437', '0.412'],
        ['Q<sub>crit</sub> (95%)', '0.970', '0.829', '0.710', '0.625', '0.568', '0.526', '0.493', '0.466']] },
      { t: 'fig', svg: figQ, cap: '<b>Figure 2.</b> A Q test. The suspect value 0.1062 is far from the other four; Q = 0.79 exceeds Q<sub>crit</sub> = 0.710 (n = 5, 95%), so it is rejected as an outlier.' },
      { t: 'p', x: `Use the Q test sparingly: only once per data set, only for small n, and only when the suspect value is not explained by something you can check. Better still is to look for a cause in your notebook. Discarding data because they look inconvenient is bad practice; discarding data because there is a documented error is not.` },
      { t: 'call', k: 'Key idea', x: 'A t test asks whether a mean differs from a known value more than random error allows; a Q test asks whether one value is too far from the rest. In both: calculate, compare with a table, state the confidence level.' }
    ],
    ex: [
      { q: 'A certified Pb standard is 4.50 ppm. Five analyses: 4.42, 4.53, 4.46, 4.39, 4.48. Is there a systematic error at 95%?', steps: ['Mean = 4.456, s = 0.0541.', 't = |4.456 \u2212 4.50| \u00d7 \u221a5 / 0.0541 = 1.82.', 't(4, 95%) = 2.776. 1.82 < 2.776.'], a: 'No significant difference: the result is consistent with the certified value at 95%.' },
      { q: 'Replicates: 12.53, 12.56, 12.47, 12.67, 12.48. Can 12.67 be rejected by the Q test at 95%?', steps: ['Sorted: 12.47, 12.48, 12.53, 12.56, 12.67.', 'Gap = 12.67 \u2212 12.56 = 0.11; range = 0.20; Q = 0.55.', 'Q<sub>crit</sub> (n = 5, 95%) = 0.710.'], a: 'Q = 0.55 < 0.710, so 12.67 is retained.' },
      { q: 'If the t test is run at 99% instead of 95%, does it get easier or harder to call a difference significant?', steps: ['t<sub>table</sub> grows (4.604 vs 2.776 for 4 d.f.).'], a: 'Harder: you need stronger evidence to reject H<sub>0</sub>.' }
    ],
    mistakes: ['Using n instead of n \u2212 1 degrees of freedom.', 'Concluding "no bias" from a non-significant result with few replicates.', 'Applying the Q test repeatedly to the same data set.', 'Using the Q test when there is a known cause that should be documented instead.', 'Comparing Q<sub>calc</sub> with the wrong n or confidence level.'],
    check: [
      { q: 'What is the null hypothesis in a t test against a certified value?', a: 'That the true mean equals the certified value.' },
      { q: 'What is the risk of a false positive at 95% confidence?', a: '5% (a type I error).' },
      { q: 'How is Q calculated?', a: 'Gap between the suspect and its nearest neighbor divided by the total range.' }
    ],
    src: [HA, HV, MM, RO]
  };

  /* ---------- propagation ---------- */
  const figQuad = (() => {
    const w = 640, h = 230;
    let s = F.defs;
    const ox = 90, oy = 190, a = 190, b = 120;
    s += F.L(ox, oy, ox + a, oy, { w: 3, c: F.ACC }) + F.L(ox + a, oy, ox + a, oy - b, { w: 3, c: F.ACC2 }) + F.L(ox, oy, ox + a, oy - b, { w: 3.4, c: F.INK });
    s += F.T(ox + a / 2, oy + 20, 'e\u2081 = 0.30', { s: 13, w: 700, f: F.ACC }) + F.T(ox + a + 12, oy - b / 2 + 4, 'e\u2082 = 0.20', { s: 13, w: 700, f: F.ACC2, a: 'start' }) + F.T(ox + a / 2 - 22, oy - b / 2 - 10, 'e = \u221a(0.30\u00b2 + 0.20\u00b2) = 0.36', { s: 13, w: 700, a: 'end' });
    s += F.R(ox + a - 14, oy - 14, 14, 14, { c: F.INK, w: 1.2, r: 0 });
    s += F.T(410, 70, 'Independent errors add', { s: 14, w: 700, a: 'start' }) + F.T(410, 94, 'like legs of a right triangle,', { s: 13, a: 'start' }) + F.T(410, 112, 'not like a straight line:', { s: 13, a: 'start' }) + F.T(410, 140, '0.30 + 0.20 = 0.50 is too big', { s: 13, a: 'start', f: F.MUT }) + F.T(410, 160, '0.36 is the right combination', { s: 13, a: 'start', w: 700 });
    return F.svg(w, h, s, 'Right triangle with legs 0.30 and 0.20 and hypotenuse 0.36 showing that independent random uncertainties combine in quadrature, which is less than simply adding them');
  })();
  const figContrib = F.bars([0.12, 0.20, 0.23], ['volume', 'concentration', 'moles'], { ymax: 0.25, ticks: 5, dec: 2, vdec: 2, hi: [2], sub: ['0.03 / 25.00', '0.0002 / 0.1000', 'quadrature sum'], ylabel: 'relative uncertainty (%)', label: 'Bar chart of relative uncertainties in percent: volume 0.12, concentration 0.20, and the combined result for moles 0.23, the quadrature sum of the first two' });
  LT['a1.pr'] = {
    title: 'Propagation of uncertainty',
    lead: 'Most results are calculated from several measurements, and each has its own uncertainty. Propagation of uncertainty tells you how those uncertainties combine into the uncertainty of the final answer, and, just as usefully, which measurement is the one that limits you.',
    goals: ['Combine absolute uncertainties for sums and differences.', 'Combine relative uncertainties for products and quotients.', 'Handle powers, logarithms and antilogarithms.', 'Identify the dominant source of uncertainty in a calculation.'],
    body: [
      { t: 'h', x: 'Why quadrature?' },
      { t: 'p', x: `Random errors in independent measurements sometimes cancel and sometimes reinforce. On average, the combined uncertainty is found by adding in <b>quadrature</b> (square root of the sum of squares), which is smaller than a plain sum.${c(1)}` },
      { t: 'fig', svg: figQuad, cap: '<b>Figure 1.</b> Independent uncertainties combine like perpendicular vectors.' },
      { t: 'h', x: 'The rules' },
      { t: 'tbl', head: ['Operation', 'Result y', 'Uncertainty'], rows: [
        ['sum or difference', 'y = a + b, or a \u2212 b', 'e<sub>y</sub> = \u221a(e<sub>a</sub>\u00b2 + e<sub>b</sub>\u00b2) (absolute)'],
        ['product or quotient', 'y = a \u00d7 b, or a / b', 'e<sub>y</sub>/y = \u221a[(e<sub>a</sub>/a)\u00b2 + (e<sub>b</sub>/b)\u00b2] (relative)'],
        ['power', 'y = a<sup>n</sup>', 'e<sub>y</sub>/y = |n| e<sub>a</sub>/a'],
        ['logarithm', 'y = log a', 'e<sub>y</sub> = 0.4343 e<sub>a</sub>/a'],
        ['antilogarithm', 'y = 10<sup>a</sup>', 'e<sub>y</sub>/y = 2.303 e<sub>a</sub>']] },
      { t: 'p', x: `<b>Absolute</b> uncertainty has the same units as the quantity (\u00b10.03 mL). <b>Relative</b> uncertainty is the ratio (0.03/25.00 = 0.12%). For sums and differences the uncertainties that matter are absolute; for products and quotients, relative.${c(3)} A common mix-up is to add relative uncertainties in a subtraction.` },
      { t: 'h', x: 'Worked example: moles of titrant' },
      { t: 'p', x: `A volume of 25.00 \u00b1 0.03 mL of a 0.1000 \u00b1 0.0002 M solution gives moles = V \u00d7 c = 2.500 mmol. Relative uncertainties: 0.03/25.00 = 0.0012 (0.12%); 0.0002/0.1000 = 0.0020 (0.20%). Combine: \u221a(0.0012\u00b2 + 0.0020\u00b2) = 0.0023 (0.23%). So moles = 2.500 \u00b1 0.006 mmol.` },
      { t: 'fig', svg: figContrib, cap: '<b>Figure 2.</b> The concentration uncertainty (0.20%) is larger than the volume uncertainty (0.12%), so it dominates the combined 0.23%. Improving the volume measurement would barely help; improving the concentration would.' },
      { t: 'h', x: 'Logs and pH' },
      { t: 'p', x: `For pH = \u2212log[H<sup>+</sup>] with [H<sup>+</sup>] = (3.0 \u00b1 0.1) \u00d7 10<sup>\u22124</sup> M: pH = 3.52; the uncertainty is 0.4343 \u00d7 0.1/3.0 = 0.014, so pH = 3.52 \u00b1 0.01. So a pH quoted to \u00b10.01 corresponds to knowing [H<sup>+</sup>] only to about 2 to 3%, and pH is rarely meaningful beyond two decimals.` },
      { t: 'call', k: 'Key idea', x: 'Sums/differences: add <b>absolute</b> uncertainties in quadrature. Products/quotients: add <b>relative</b> uncertainties in quadrature. The largest term dominates, so improve that measurement first.' }
    ],
    ex: [
      { q: 'Find (25.00 \u00b1 0.03) \u2212 (10.00 \u00b1 0.02) mL.', steps: ['Difference: 15.00 mL.', 'Absolute, in quadrature: \u221a(0.03\u00b2 + 0.02\u00b2) = 0.036.'], a: '15.00 \u00b1 0.04 mL' },
      { q: 'Calculate the concentration c = n/V with n = 2.500 \u00b1 0.006 mmol and V = 50.00 \u00b1 0.05 mL.', steps: ['c = 0.05000 M.', 'Relative: n 0.006/2.500 = 0.24%; V 0.05/50.00 = 0.10%.', 'Quadrature: \u221a(0.24\u00b2 + 0.10\u00b2) = 0.26%; 0.26% of 0.05000 = 0.00013.'], a: '0.0500 \u00b1 0.0001 M' },
      { q: 'If [H<sup>+</sup>] = 1.0 \u00d7 10<sup>\u22123</sup> \u00b1 0.1 \u00d7 10<sup>\u22123</sup>, what is the uncertainty in pH?', steps: ['e<sub>pH</sub> = 0.4343 \u00d7 (0.1/1.0) = 0.043.'], a: 'pH = 3.00 \u00b1 0.04' }
    ],
    mistakes: ['Adding relative uncertainties for a difference.', 'Adding uncertainties linearly instead of in quadrature.', 'Forgetting the uncertainty of the factor that appears squared (it counts twice).', 'Reporting more digits of the uncertainty than are meaningful (one or two).', 'Ignoring which term dominates.'],
    check: [
      { q: 'When do you use absolute versus relative uncertainty?', a: 'Absolute for sums and differences, relative for products and quotients.' },
      { q: 'What is the uncertainty in y = a\u00b2 if a has relative uncertainty 1%?', a: '2% (relative uncertainty multiplied by the power).' },
      { q: 'Why can reducing the smaller uncertainty barely help?', a: 'In quadrature the larger term dominates the total.' }
    ],
    src: [HA, HV, MM, KU]
  };
})();
