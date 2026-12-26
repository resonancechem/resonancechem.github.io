/* Analytical Chemistry Unit 5: Spectroscopy & Calibration. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const HA = { c: 'Harris, D. C.; Lucy, C. A. Quantitative Chemical Analysis, 10th ed.; W. H. Freeman: New York, 2020; Chapters 4 (Statistics), 5 (Quality Assurance and Calibration Methods), 17 (Fundamentals of Spectrophotometry), 18 (Applications of Spectrophotometry), 19 (Spectrophotometers) and 21 (Atomic Spectroscopy).' };
  const HV = { c: 'Harvey, D. Analytical Chemistry 2.1 (open textbook; LibreTexts), Chapter 5 "Standardizing Analytical Methods" and Chapter 10 "Spectroscopic Methods".' };
  const SK = { c: 'Skoog, D. A.; Holler, F. J.; Crouch, S. R. Principles of Instrumental Analysis, 7th ed.; Cengage: Boston, 2018; Chapters 13 (Molecular Absorption Spectrometry), 15 (Molecular Fluorescence), 16-17 (Infrared Spectrometry) and 8-9 (Atomic Spectrometry).' };
  const LK = { c: 'Lakowicz, J. R. Principles of Fluorescence Spectroscopy, 3rd ed.; Springer: New York, 2006; Chapters 1 and 8 (Quenching of Fluorescence).' };
  const MM = { c: 'Miller, J. N.; Miller, J. C.; Miller, R. D. Statistics and Chemometrics for Analytical Chemistry, 7th ed.; Pearson: Harlow, 2018; Chapter 5 (Calibration methods in instrumental analysis: regression and correlation).' };
  const CU = { c: 'Currie, L. A. Limits for Qualitative Detection and Quantitative Determination: Application to Radiochemistry. Anal. Chem. 1968, 40, 586-593.' };
  const IC = { c: 'International Council for Harmonisation. ICH Q2(R2): Validation of Analytical Procedures; 2023 (ich.org).' };
  const HO = { c: 'Horwitz, W. Evaluation of Analytical Methods Used for Regulation of Foods and Drugs. Anal. Chem. 1982, 54, 67A-76A.' };
  const gs = (t, m, s) => Math.exp(-0.5 * ((t - m) / s) ** 2);
  const sup = n => String(n).split('').map(d => '\u207b\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[d === '-' ? 0 : +d + 1]).join('');
  const pw = v => '10' + String(v).split('').map(d => d === '-' ? '\u207b' : '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[+d]).join('');

  /* ---------- Beer's law ---------- */
  const strayObs = A => -Math.log10((Math.pow(10, -A) + 0.01) / 1.01);
  const figStray = F.plot({
    w: 640, h: 290, x: [0, 3, 0.5], y: [0, 3, 0.5], xf: v => v.toFixed(1), yf: v => v.toFixed(1), xl: 'true absorbance (ideal instrument)', yl: 'measured absorbance',
    curves: [{ f: A => A, c: F.MUT, w: 1.8, d: '6 4' }, { f: strayObs, c: F.ACC, w: 3 }],
    extra: (X, Y) => F.L(X(0), Y(2), X(3), Y(2), { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(2.9), Y(1.5), 'plateaus near 2 with 1% stray light', { s: 12, a: 'end', w: 700, f: F.ACC }) + F.T(X(0.45), Y(1.0), 'ideal: A = \u03b5bc', { s: 12, a: 'start', f: F.MUT, w: 700 }) + `<circle cx="${X(1)}" cy="${Y(strayObs(1))}" r="4.5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(1.05), Y(strayObs(1)) + 18, 'A = 1: reads 0.96', { s: 12, a: 'start', w: 700 }),
    label: 'Measured absorbance against true absorbance with 1 percent stray light: the measured curve follows the ideal line at low absorbance, reads 0.96 at true 1, and plateaus near 2'
  });
  const figErr = F.plot({
    w: 640, h: 270, x: [0, 2, 0.5], y: [0, 12, 2], xf: v => v.toFixed(1), yf: v => v + '%', xl: 'absorbance A', yl: 'relative error in concentration',
    curves: [{ f: A => A < 0.05 ? NaN : 100 * 0.434 * 0.005 / (Math.pow(10, -A) * A), c: F.ACC, w: 3 }],
    fills: [{ f: A => A < 0.05 ? 0 : 100 * 0.434 * 0.005 / (Math.pow(10, -A) * A), a: 0.1, b: 1.0, c: F.ACC2, op: 0.14 }],
    extra: (X, Y) => `<circle cx="${X(0.434)}" cy="${Y(1.358)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(0.6), Y(4.5), 'minimum at A = 0.434 (1.4%)', { s: 12, a: 'start', w: 700 }) + F.T(X(0.6), Y(7.5), 'shaded: the working range, 0.1 < A < 1', { s: 12, a: 'start', f: F.MUT }),
    label: 'Relative concentration error from a fixed 0.005 transmittance noise against absorbance: it is smallest at 1.4 percent at A equal to 0.434, about 2.7 percent at 0.1, 2.2 percent at 1.0, and rises steeply above 1.5'
  });
  LT['a5.bl'] = {
    title: "Beer's law and absorbance",
    lead: 'Absorption spectrophotometry turns a color, or the lack of light getting through a solution, into a concentration. Beer\u2019s law is the reason it works, and its limits are the reason that careful analysts work at a sensible absorbance. This lesson gives you the equation, the units, and the physics behind why it fails.',
    goals: ['Convert between transmittance and absorbance.', 'Use Beer\u2019s law A = \u03b5bc to find a concentration, molar absorptivity or path length.', 'Explain why the law is linear only in a limited range.', 'Choose a sensible absorbance range for quantitative work.'],
    body: [
      { t: 'h', x: 'Transmittance and absorbance' },
      { t: 'p', x: `A beam of power P<sub>0</sub> enters a sample and a smaller power P emerges. The <b>transmittance</b> is T = P/P<sub>0</sub> (often given as %T = 100T). The <b>absorbance</b> is a logarithmic measure:${c(1)}` },
      { t: 'eq', x: 'A = \u2212log T = log(P\u2080/P) = 2 \u2212 log(%T)' },
      { t: 'p', x: `A = 0 means all light passes (T = 100%). A = 1 means 10% passes. A = 2 means 1% passes. Absorbance is dimensionless and, unlike transmittance, it adds up: two absorbing species in one solution have A = A<sub>1</sub> + A<sub>2</sub>.` },
      { t: 'h', x: "Beer's law" },
      { t: 'eq', x: 'A = \u03b5 b c' },
      { t: 'ul', items: [
        '<b>\u03b5</b>: molar absorptivity (M<sup>\u22121</sup> cm<sup>\u22121</sup>), a property of the species at a given wavelength. A large \u03b5 means high sensitivity.',
        '<b>b</b>: path length through the sample, almost always a cuvette of 1.000 cm.',
        '<b>c</b>: concentration in mol/L.'] },
      { t: 'p', x: `Absorbance is proportional to concentration, so a plot of A against c is a straight line through the origin whose slope is \u03b5b. That is the foundation of calibration (see the lesson on calibration curves). For example, a complex with \u03b5 = 12,000 M<sup>\u22121</sup>cm<sup>\u22121</sup> gives A = 0.480 in a 1.00 cm cell: c = 0.480/(12,000 \u00d7 1.00) = 4.0 \u00d7 10<sup>\u22125</sup> M.` },
      { t: 'h', x: 'Where the law fails' },
      { t: 'ul', items: [
        '<b>Stray light.</b> A little light of the wrong wavelength reaches the detector. At high A, where little true light passes, stray light becomes a large fraction of what is measured, and A plateaus.',
        '<b>Polychromatic light.</b> If the bandwidth spans a region where \u03b5 changes rapidly, the effective \u03b5 depends on concentration. Work at an absorption maximum, where \u03b5 changes least across the band (so a finite bandwidth averages over a nearly constant \u03b5).',
        '<b>Chemistry.</b> If the absorber associates, dissociates or reacts with the solvent (for example an indicator whose form depends on pH), the species absorbing is not proportional to the total concentration.',
        '<b>High concentration.</b> Above about 10 mM, molecules interact and the refractive index changes.'] },
      { t: 'fig', svg: figStray, cap: '<b>Figure 1.</b> Effect of 1% stray light. At true A = 1 the instrument reads 0.96, but at A = 2 it reads only 1.70, and it can never exceed about 2. A calibration curve bends over and the sensitivity falls.' },
      { t: 'h', x: 'The best absorbance range' },
      { t: 'p', x: `A spectrophotometer has an essentially constant uncertainty in T (electronic noise, here \u00b10.005). A fixed error in T translates into a relative concentration error |\u0394c/c| = 0.434 \u0394T/(T \u00b7 A), which is large when A is very small (the signal is almost P<sub>0</sub>) and large when A is very large (almost no light reaches the detector). The error is smallest at A = 0.434 (T = 36.8%).${c(2)}` },
      { t: 'fig', svg: figErr, cap: '<b>Figure 2.</b> Dilute or concentrate samples so that A falls between about 0.1 and 1 (some analysts use 0.2 to 0.8). Outside it, noise (and at high A, stray light, Figure 1 above) degrades the result.' },
      { t: 'call', k: 'Watch out', x: 'The spectrophotometer measures T. Always convert: %T = 25 means A = 2 \u2212 log 25 = 0.602, not 0.25. Also, A = \u03b5bc holds for a single wavelength and a single absorbing species.' },
      { t: 'call', k: 'Key idea', x: 'A = \u2212log T = \u03b5bc. It is linear in concentration at low to moderate A; aim for 0.1 < A < 1.' },
      { t: 'call', k: 'In practice', x: 'A pharmacy lab checks a tablet with a UV assay. The tablet is dissolved and diluted to a known volume, the absorbance is read at the drug\u2019s \u03bb<sub>max</sub>, and the concentration comes from a calibration line. If A = 0.520 and the line is A = 0.104c (c in mg/L), c = 5.00 mg/L in the cuvette; multiply by the dilution factor to get the amount in the tablet.' }
    ],
    ex: [
      { q: 'A solution transmits 25.0% of the light. What is its absorbance?', steps: ['A = 2 \u2212 log(25.0) = 2 \u2212 1.398.'], a: 'A = 0.602' },
      { q: 'A = 0.350 for a solution of a dye in a 1.00 cm cell. What is %T?', steps: ['T = 10<sup>\u22120.350</sup> = 0.447.'], a: '44.7%' },
      { q: 'A 2.50 \u00d7 10<sup>\u22125</sup> M solution of a complex has A = 0.575 in a 1.00 cm cell. Find \u03b5. What is A if the path is 2.00 cm?', steps: ['\u03b5 = A/(bc) = 0.575/(1.00 \u00d7 2.50 \u00d7 10<sup>\u22125</sup>) = 2.30 \u00d7 10<sup>4</sup> M<sup>\u22121</sup>cm<sup>\u22121</sup>.', 'Doubling b doubles A: 1.15.'], a: '\u03b5 = 2.30 \u00d7 10<sup>4</sup> M<sup>\u22121</sup>cm<sup>\u22121</sup>; A = 1.15 at 2.00 cm' }
    ],
    mistakes: ['Using %T as if it were proportional to concentration.', 'Working at A above 1.5 with an ordinary spectrophotometer.', 'Reading the sample against a mismatched blank (the blank must contain everything but the analyte).', 'Forgetting the path length of non-standard cells.', 'Measuring at a wavelength on the steep side of a peak.'],
    check: [
      { q: 'What fraction of the light passes through a solution of A = 2?', a: '1% (T = 0.01).' },
      { q: 'Why is a very high absorbance unreliable?', a: 'Almost no light reaches the detector, so noise and stray light dominate.' },
      { q: 'What is the effect of stray light on the measured absorbance at high A?', a: 'It makes the measured A smaller than the true value and the curve bends toward a plateau.' }
    ],
    src: [HA, HV, SK]
  };

  /* ---------- light and energy ---------- */
  const figEM = (() => {
    const w = 640, h = 190; let s = '';
    const regions = [['radio', 'NMR', '#9fb7a2'], ['microwave', 'rotational', '#b7c9a4'], ['infrared', 'vibrations', '#d9b779'], ['visible', 'color', '#e0d97a'], ['UV', 'electronic', '#a5a0c8'], ['X-ray', 'inner shell', '#9ab0c7'], ['\u03b3-ray', 'nuclear', '#c79a9a']];
    const wd = 86, x0 = 22;
    regions.forEach(([n, u, col], i) => { const x = x0 + i * wd; s += F.R(x, 50, wd - 2, 56, { f: col, c: F.INK, w: 1, r: 0 }) + F.T(x + wd / 2 - 1, 74, n, { s: 13, w: 700 }) + F.T(x + wd / 2 - 1, 94, u, { s: 11, f: F.INK }); });
    const labs = ['> 1 m', '1 mm', '1 \u00b5m (10\u00b3 nm)', '400\u2013700 nm', '10 nm', '0.01 nm', ''];
    ['1 m', '1 mm', '700 nm', '400 nm', '10 nm', '0.01 nm'].forEach((t, i) => { s += F.T(x0 + (i + 1) * wd - 1, 124, t, { s: 11.5, f: F.MUT }); });
    s += F.L(x0, 36, x0 + 7 * wd - 2, 36, { c: F.INK, w: 1.6 }) + `<path d="M${x0 + 7 * wd - 2} 36 l-9 -5 v10 z" fill="${F.INK}"/>` + F.T(x0, 28, 'longer wavelength, lower energy', { s: 12, a: 'start', f: F.MUT }) + F.T(x0 + 7 * wd - 4, 28, 'shorter wavelength, higher energy', { s: 12, a: 'end', f: F.MUT });
    s += F.T(320, 160, 'each region of the spectrum excites a different kind of molecular or atomic motion', { s: 12, f: F.INK });
    return F.svg(w, h, s, 'Electromagnetic spectrum strip from radio waves on the left to gamma rays on the right, with the kind of transition each region causes: nuclear spin in radio waves, rotation in microwaves, vibration in the infrared, valence electrons in the visible and ultraviolet, inner-shell electrons in X-rays and nuclear changes in gamma rays');
  })();
  const figInstr = (() => {
    const w = 640, h = 140; let s = F.defs;
    const box = (x, wd, t1, t2) => F.R(x, 40, wd, 56, { f: F.CARD, c: F.INK, w: 1.5, r: 8 }) + F.T(x + wd / 2, 66, t1, { s: 13, w: 700 }) + F.T(x + wd / 2, 84, t2, { s: 11, f: F.MUT });
    s += box(10, 100, 'source', 'lamp') + box(160, 114, 'monochromator', 'picks one \u03bb') + box(320, 100, 'sample', 'cuvette') + box(466, 110, 'detector', 'PMT or diode');
    const arr = (x1, x2) => F.L(x1, 68, x2, 68, { c: F.ACC, w: 3 }) + `<path d="M${x2} 68 l-9 -6 v12 z" fill="${F.ACC}"/>`;
    s += arr(112, 158) + arr(272, 318) + arr(418, 464);
    s += F.T(295, 30, 'P\u2080', { s: 12, w: 700, f: F.ACC }) + F.T(441, 30, 'P', { s: 12, w: 700, f: F.ACC }) + F.T(320, 124, 'the instrument records P/P\u2080 = T for the sample compared with a blank', { s: 12, f: F.MUT, a: 'middle' });
    return F.svg(w, h, s, 'Block diagram of a spectrophotometer: lamp, monochromator, sample cuvette and detector in a line');
  })();
  LT['a5.ph'] = {
    title: 'Light and energy',
    lead: 'Spectroscopy works because light can be described both as a wave and as a stream of particles (photons) whose energy depends on color. A molecule can only absorb a photon whose energy matches a gap between its energy levels, so each wavelength probes a different kind of change. Before using any spectroscopic method you need the language of wavelength, frequency, energy and what each region of the spectrum does.',
    goals: ['Convert between wavelength, frequency, wavenumber and energy.', 'Match regions of the spectrum to the transitions they cause.', 'Relate absorbed color to observed color.', 'Name the parts of a spectrophotometer.'],
    body: [
      { t: 'h', x: 'The relations' },
      { t: 'eq', x: 'c = \u03bb\u03bd          E = h\u03bd = hc/\u03bb          wavenumber \u03bd\u0303 = 1/\u03bb (cm\u207b\u00b9)' },
      { t: 'p', x: `With c = 2.998 \u00d7 10<sup>8</sup> m/s and h = 6.626 \u00d7 10<sup>\u221234</sup> J s. Higher frequency, shorter wavelength and higher wavenumber all mean higher energy per photon.${c(1)} Take visible green light at 500 nm: \u03bd = c/\u03bb = 6.00 \u00d7 10<sup>14</sup> Hz; E = 3.97 \u00d7 10<sup>\u221219</sup> J per photon, which is 2.48 eV or 239 kJ/mol; and \u03bd\u0303 = 1/(500 \u00d7 10<sup>\u22127</sup> cm) = 20,000 cm<sup>\u22121</sup>. A 1700 cm<sup>\u22121</sup> infrared photon (the C=O stretch) has \u03bb = 5.9 \u00b5m and only 20 kJ/mol.` },
      { t: 'fig', svg: figEM, cap: '<b>Figure 1.</b> The electromagnetic spectrum. A photon causes a transition only if its energy equals the energy gap.' },
      { t: 'h', x: 'What each region does' },
      { t: 'tbl', head: ['Region', 'Typical \u03bb', 'Process in the sample', 'Technique'], rows: [
        ['ultraviolet-visible', '200 \u2013 800 nm', 'valence electrons jump to higher orbitals', 'UV-Vis absorption, fluorescence'],
        ['infrared', '2.5 \u2013 25 \u00b5m (4000 \u2013 400 cm<sup>\u22121</sup>)', 'bonds stretch and bend', 'IR, Raman'],
        ['microwave', 'mm \u2013 cm', 'molecules rotate', 'rotational spectroscopy'],
        ['radio', 'm', 'nuclear spins flip in a magnetic field', 'NMR'],
        ['X-ray', '0.01 \u2013 10 nm', 'inner-shell electrons are ejected', 'X-ray fluorescence (XRF)']] },
      { t: 'h', x: 'Color' },
      { t: 'p', x: `A solution that absorbs light of one color looks like its <b>complementary</b> color: a solution that absorbs blue-green around 500 nm looks red; one that absorbs yellow (580 nm) looks violet-blue; one that absorbs orange (about 600 nm) looks blue. A complex whose color is strong has a large \u03b5 at the wavelength absorbed, which is why color-forming reactions are used to make colorless metals measurable (iron with 1,10-phenanthroline, for example, gives an orange-red complex at 510 nm).` },
      { t: 'h', x: 'The spectrophotometer' },
      { t: 'fig', svg: figInstr, cap: '<b>Figure 2.</b> Light from the source passes through a monochromator (which selects one wavelength), through the sample, and onto a detector. A blank (containing everything but the analyte) is used to set A = 0.' },
      { t: 'p', x: `<b>Single-beam</b> instruments measure the blank and the sample one after the other. <b>Double-beam</b> instruments split the light between a reference and a sample cell at once, which cancels lamp drift.${c(2)} Choose the wavelength of <b>maximum absorbance</b> (\u03bb<sub>max</sub>): the sensitivity is highest and the reading is least affected by small wavelength errors.` },
      { t: 'call', k: 'Key idea', x: 'E = hc/\u03bb: shorter wavelength, bigger energy. Match the photon energy to the gap: UV-Vis for electrons, IR for vibrations, radio for nuclear spin. The color you see is the complement of the color absorbed.' }
    ],
    ex: [
      { q: 'What is the energy of a 400 nm photon in kJ/mol?', steps: ['E = hc/\u03bb = (6.626 \u00d7 10<sup>\u221234</sup>)(2.998 \u00d7 10<sup>8</sup>)/(400 \u00d7 10<sup>\u22129</sup>) = 4.97 \u00d7 10<sup>\u221219</sup> J.', 'Times N<sub>A</sub>: 4.97 \u00d7 10<sup>\u221219</sup> \u00d7 6.022 \u00d7 10<sup>23</sup> = 2.99 \u00d7 10<sup>5</sup> J/mol.'], a: '299 kJ/mol' },
      { q: 'An IR band appears at 2,900 cm<sup>\u22121</sup>. What is the wavelength?', steps: ['\u03bb = 1/(2,900 cm<sup>\u22121</sup>) = 3.45 \u00d7 10<sup>\u22124</sup> cm.'], a: '3.45 \u00b5m' },
      { q: 'A solution looks blue. Roughly what color does it absorb?', steps: ['The observed color is the complement of the absorbed one; the complement of blue is orange.'], a: 'Orange (about 600 nm).' }
    ],
    mistakes: ['Thinking a shorter wavelength has lower energy.', 'Mixing nm with cm in wavenumber calculations.', 'Forgetting to convert J/photon to kJ/mol.', 'Confusing the color absorbed with the color seen.', 'Choosing a wavelength on a steep slope instead of at \u03bb<sub>max</sub>.'],
    check: [
      { q: 'Which has more energy: a 300 nm photon or a 600 nm photon?', a: 'The 300 nm photon (twice the energy).' },
      { q: 'Which region excites molecular vibrations?', a: 'The infrared.' },
      { q: 'What is the purpose of a blank?', a: 'To set the zero of absorbance for the solvent, cell and reagents so only the analyte is measured.' }
    ],
    src: [HA, SK, HV]
  };

  /* ---------- calibration curves ---------- */
  const cx = [0, 2, 4, 6, 8, 10], cy = [0.004, 0.153, 0.301, 0.455, 0.598, 0.752];
  const cm = 0.0747, cb = 0.003667;
  const figCal = F.plot({
    w: 640, h: 300, x: [0, 10, 2], y: [0, 0.8, 0.2], xf: v => v, yf: v => v.toFixed(1), xl: 'concentration (\u00b5M)', yl: 'absorbance',
    curves: [{ f: x => cb + cm * x, c: F.ACC, w: 2.4 }],
    extra: (X, Y) => cx.map((x, i) => `<circle cx="${X(x)}" cy="${Y(cy[i])}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>`).join('') + F.L(X(0), Y(0.372), X(4.93), Y(0.372), { c: F.INK, w: 1.4, d: '5 4' }) + F.L(X(4.93), Y(0.372), X(4.93), Y(0), { c: F.INK, w: 1.4, d: '5 4' }) + F.T(X(0.2), Y(0.372) - 8, 'unknown: A = 0.372', { s: 12, a: 'start', w: 700 }) + F.T(X(4.93) + 8, Y(0.04), 'c = 4.93 \u00b5M', { s: 12, a: 'start', w: 700 }) + F.T(X(6.2), Y(0.2), 'A = 0.0747 c + 0.0037', { s: 12, a: 'start', w: 700, f: F.ACC }) + F.T(X(6.2), Y(0.15), 'sy = 0.0025, n = 6', { s: 11.5, a: 'start', f: F.MUT }),
    label: 'Calibration curve of absorbance against concentration for six standards from 0 to 10 micromolar with a least-squares line of slope 0.0747 per micromolar; an unknown with absorbance 0.372 corresponds to 4.93 micromolar'
  });
  const figRes = (() => {
    const w = 640, h = 190; let s = '';
    const panel = (x0, title, vals, note) => {
      let t = F.R(x0, 8, 300, 172, { f: F.CARD, c: F.LINE, w: 1, r: 8 }) + F.T(x0 + 150, 28, title, { s: 13, w: 700 }) + F.L(x0 + 14, 100, x0 + 286, 100, { c: F.INK, w: 1.2 });
      vals.forEach((v, i) => { t += `<circle cx="${x0 + 30 + i * 48}" cy="${100 - v * 54}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>`; });
      t += F.T(x0 + 150, 172, note, { s: 12, f: F.MUT });
      return t;
    };
    s += panel(10, 'residuals scatter randomly', [0.4, -0.6, 0.9, -0.4, 0.5, -0.8], 'linear model is fine (residuals vs. concentration)');
    s += panel(330, 'residuals follow a curve', [0.7, 0.0, -0.7, -0.7, 0.0, 0.7], 'linear model is wrong (curvature)');
    return F.svg(w, h, s, 'Two residual plots: random scatter around zero means a straight line fits, while a U-shaped pattern means the data are curved and a straight line is not appropriate');
  })();
  LT['a5.cc'] = {
    title: 'Calibration curves',
    lead: 'An instrument gives a signal, not a concentration. A calibration curve is how you turn one into the other: measure standards of known concentration, fit a line, and read the unknown from it. Statistics then tells you how good the line is, how uncertain your answer is, and how small a concentration you can detect.',
    goals: ['Build a calibration line by least-squares regression and use it to find an unknown.', 'Interpret slope, intercept and the standard error of the regression.', 'Estimate the uncertainty of an unknown from a calibration.', 'Define and compute the limit of detection and quantification.'],
    body: [
      { t: 'h', x: 'The idea' },
      { t: 'p', x: `Prepare several <b>standards</b> that span the concentration range of the unknown and are in the same solvent and matrix. Measure the signal y (absorbance, peak area, current) for each, and fit the straight line y = mx + b. The unknown is then read off by inverting the line: x = (y \u2212 b)/m.${c(1)}` },
      { t: 'fig', svg: figCal, cap: '<b>Figure 1.</b> Six standards, the least-squares line and one unknown. The unknown\u2019s absorbance 0.372 gives (0.372 \u2212 0.0037)/0.0747 = 4.93 \u00b5M.' },
      { t: 'h', x: 'Least-squares regression' },
      { t: 'p', x: `Least squares chooses m and b to minimize the sum of the squared <b>residuals</b> (vertical distances d<sub>i</sub> = y<sub>i</sub> \u2212 (mx<sub>i</sub> + b)). It assumes that the errors are in y (the signal), that x (the standard concentrations) is known exactly, and that the scatter in y is the same everywhere (<i>homoscedastic</i>). In the example above: m = 0.0747 AU/\u00b5M, b = 0.0037 AU. The scatter around the line is the <b>standard error of the regression</b>:` },
      { t: 'eq', x: 'sy = \u221a[ \u03a3(y\u1d62 \u2212 \u0177\u1d62)\u00b2 / (n \u2212 2) ]' },
      { t: 'p', x: `which here is 0.0025 AU (n \u2212 2 = 4 degrees of freedom). Uncertainties in slope and intercept follow from it: s<sub>m</sub> = s<sub>y</sub>/\u221aS<sub>xx</sub> = 0.0025/\u221a70.0 = 0.00030, and s<sub>b</sub> = s<sub>y</sub>\u221a(1/n + x\u0304\u00b2/S<sub>xx</sub>) = 0.0018, where S<sub>xx</sub> = \u03a3(x<sub>i</sub> \u2212 x\u0304)\u00b2.${c(3)}` },
      { t: 'h', x: 'Uncertainty in the unknown' },
      { t: 'eq', x: 'sx = (sy / |m|) \u221a[ 1/k + 1/n + (y \u2212 \u0233)\u00b2 / (m\u00b2 S\u2093\u2093) ]' },
      { t: 'p', x: `With k replicate readings of the unknown, n standards and the mean signal \u0233 of the standards. Here: s<sub>x</sub> = (0.0025/0.0747)\u221a(1/1 + 1/6 + 0.00007) \u2248 0.036 \u00b5M, so c = 4.93 \u00b1 0.04 \u00b5M (1 standard deviation). The uncertainty is smallest when the unknown lies near the center of the standards (the third term is zero at \u0233) and when you average several readings of the unknown (k large). Extrapolating outside the standards is dangerous.` },
      { t: 'h', x: 'Is a line the right model?' },
      { t: 'p', x: `A high correlation coefficient (r<sup>2</sup> &gt; 0.999) can still hide curvature. Plot the residuals: random scatter around zero says the line is fine; a systematic pattern means the model is wrong (for example, absorbance bending over at high concentration).` },
      { t: 'fig', svg: figRes, cap: '<b>Figure 2.</b> Residual plots. The left shows random scatter; the right shows a U-shape, which is the signature of curvature that a straight line cannot describe.' },
      { t: 'h', x: 'Detection and quantification limits' },
      { t: 'p', x: `The <b>limit of detection</b> is the smallest concentration that can be distinguished from the blank: LOD = 3 s<sub>blank</sub>/m (the signal 3 standard deviations above the blank mean converted to concentration). The <b>limit of quantification</b> is LOQ = 10 s<sub>blank</sub>/m, the smallest concentration that can be measured with acceptable precision. If you use the standard error of the regression as an estimate of noise: LOD = 3(0.0025)/0.0747 = 0.10 \u00b5M and LOQ = 0.33 \u00b5M.${c(4)} The upper end of the useful range is the <b>limit of linearity</b>, where the curve bends; together they define the <b>linear dynamic range</b>.` },
      { t: 'call', k: 'Watch out', x: 'Do not force the line through zero unless you have a reason (a blank correction can handle it). Never extrapolate beyond the highest standard; dilute the sample and re-run instead.' },
      { t: 'call', k: 'Key idea', x: 'Fit y = mx + b to standards that bracket the unknown in the same matrix, check the residuals, and report c with its uncertainty. LOD \u2248 3s/m and LOQ \u2248 10s/m.' }
    ],
    ex: [
      { q: 'With the calibration y = 0.0747x + 0.0037 (x in \u00b5M), what concentration gives A = 0.520?', steps: ['x = (0.520 \u2212 0.0037)/0.0747.'], a: '6.91 \u00b5M' },
      { q: 'A blank has a standard deviation of 0.0021 AU, and the slope is 0.0747 AU/\u00b5M. Find the LOD and LOQ.', steps: ['LOD = 3(0.0021)/0.0747 = 0.084 \u00b5M.', 'LOQ = 10(0.0021)/0.0747 = 0.28 \u00b5M.'], a: 'LOD 0.084 \u00b5M; LOQ 0.28 \u00b5M' },
      { q: 'Which unknown is determined more precisely: one with A = 0.37 or one with A = 0.74 (the calibration range is 0 to 0.75)?', steps: ['The uncertainty grows with (y \u2212 \u0233)<sup>2</sup>; \u0233 \u2248 0.37.', 'A = 0.37 is at the center, so its third term is nearly zero.'], a: 'The one at A = 0.37 (center of the calibration).' }
    ],
    mistakes: ['Extrapolating beyond the standards.', 'Relying on r<sup>2</sup> alone instead of looking at the residuals.', 'Including the blank as a standard of zero but ignoring a nonzero intercept.', 'Using standards in water for a sample in a complex matrix (see standard additions).', 'Dividing by n instead of n \u2212 2 for the regression standard error.'],
    check: [
      { q: 'Why do we use n \u2212 2 degrees of freedom for the regression?', a: 'Two parameters (m and b) were estimated from the data.' },
      { q: 'How do you reduce the uncertainty of a calibration result?', a: 'Use more standards, more replicates of the unknown, and place the unknown near the center of the standards.' },
      { q: 'What do the residuals show?', a: 'Whether the straight-line model is appropriate (random scatter) or not (a pattern).' }
    ],
    src: [HA, HV, MM, CU]
  };

  /* ---------- standard additions ---------- */
  const saf = x => 0.2013 + 0.3245 * x;
  const sam = [0, 0.4, 0.8, 1.2], say = [0.201, 0.331, 0.462, 0.590];
  const figSA = F.plot({
    w: 640, h: 290, x: [-1, 1.5, 0.5], y: [0, 0.7, 0.1], xf: v => v.toFixed(1), yf: v => v.toFixed(1), xl: 'concentration of analyte added to the solution (mg/L)', yl: 'signal',
    curves: [{ f: saf, c: F.ACC, w: 2.4 }],
    extra: (X, Y) => sam.map((x, i) => `<circle cx="${X(x)}" cy="${Y(say[i])}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>`).join('') + F.L(X(0), Y(0), X(0), Y(0.7), { c: F.INK, w: 1.2 }) + `<circle cx="${X(-0.6203)}" cy="${Y(0)}" r="6" fill="none" stroke="${F.INK}" stroke-width="2"/>` + F.T(X(-0.6203), Y(0) - 14, 'x-intercept = \u22120.620', { s: 12, w: 700 }) + F.T(X(-0.95), Y(0.56), 'diluted solution: 0.620 mg/L', { s: 12, a: 'start', f: F.MUT }) + F.T(X(-0.95), Y(0.51), '(\u00d75 = 3.10 mg/L in the sample)', { s: 12, a: 'start', f: F.MUT }) + F.T(X(0.9), Y(0.28), 'y = 0.3245x + 0.2013', { s: 12, a: 'start', w: 700, f: F.ACC }),
    label: 'Standard additions plot of signal against added analyte concentration with four points from 0 to 1.2 mg/L and a line that extrapolates back to an x-intercept of minus 0.620 mg/L'
  });
  const figMat = F.plot({
    w: 640, h: 270, x: [0, 2, 0.5], y: [0, 1, 0.2], xf: v => v.toFixed(1), yf: v => v.toFixed(1), xl: 'concentration (mg/L)', yl: 'signal',
    curves: [{ f: x => 0.5 * x, c: F.ACC2, w: 2.8 }, { f: x => 0.2013 + 0.3245 * (x - 0.6203) + 0 * x + 0.3245 * 0.6203 - 0.3245 * 0.6203, c: F.ACC, w: 2.8 }].slice(0, 1).concat([{ f: x => 0.3245 * x, c: F.ACC, w: 2.8 }]),
    extra: (X, Y) => F.T(X(1.9), Y(0.5 * 1.9) + 18, 'standards in clean water: slope 0.50', { s: 12, a: 'end', w: 700, f: F.ACC2 }) + F.T(X(1.9), Y(0.3245 * 1.9) + 32, 'same analyte in the sample matrix: slope 0.3245', { s: 12, a: 'end', w: 700, f: F.ACC }) + F.L(X(0), Y(0.2013), X(0.403), Y(0.2013), { c: F.INK, w: 1.2, d: '5 4' }) + F.L(X(0.403), Y(0.2013), X(0.403), Y(0), { c: F.INK, w: 1.2, d: '5 4' }) + F.T(X(0.43), Y(0.04), 'external calibration reads 0.40 (wrong)', { s: 12, a: 'start', w: 700 }),
    label: 'Signal against concentration for standards in clean water with slope 0.50 and the same analyte in the sample matrix with a lower slope of 0.3245: reading the sample signal 0.2013 off the water line gives 0.40 mg/L instead of the true 0.62'
  });
  LT['a5.sa'] = {
    title: 'Standard additions',
    lead: 'An external calibration assumes that the analyte gives the same signal in the standards as in your real sample. In blood, seawater, soil extract or wine that is often untrue: other components change the signal. The method of standard additions solves this by calibrating <i>inside the sample itself</i>.',
    goals: ['Explain what a matrix effect is and why it biases an external calibration.', 'Carry out the standard-additions procedure and plot.', 'Find the unknown concentration from the x-intercept and correct for dilution.', 'State the limits of the method.'],
    body: [
      { t: 'h', x: 'The problem: matrix effects' },
      { t: 'p', x: `The <b>matrix</b> is everything in the sample except the analyte. It can enhance or suppress the signal (a viscous or salty solution changes nebulization in atomic spectroscopy, an organic component may absorb or quench in fluorescence, ion-suppression in mass spectrometry), so the slope of the calibration in the real sample differs from the slope in clean standards.${c(1)}` },
      { t: 'fig', svg: figMat, cap: '<b>Figure 1.</b> The same analyte gives a smaller response in the sample matrix (slope 0.3245) than in clean water (slope 0.50). Reading the sample signal off the water curve gives 0.40 mg/L instead of the true 0.62 mg/L, an error of about \u221235%.' },
      { t: 'h', x: 'The procedure' },
      { t: 'ol', items: [
        'Take several equal aliquots of the sample.',
        'Add increasing, known amounts of standard analyte to all but one (the first gets none).',
        'Dilute every aliquot to the same final volume with the same reagents, so the matrix is identical in all.',
        'Measure the signal of each.',
        'Plot signal against the <b>added</b> concentration (in the final solution) and fit a straight line y = mx + b.',
        'Extrapolate to y = 0: the x-intercept is \u2212b/m, so the analyte concentration in the diluted sample is b/m. Correct for the dilution.'] },
      { t: 'p', x: `<b>Why it works.</b> The sample solution has signal y = k(c<sub>x</sub> + c<sub>added</sub>), with k the same sensitivity in this matrix. At zero added analyte the signal is kc<sub>x</sub>, i.e. the intercept b = kc<sub>x</sub>; the slope is k. So c<sub>x</sub>\u2032 = b/m for the diluted solution, and the original sample is c<sub>x</sub> = (dilution factor) \u00d7 c<sub>x</sub>\u2032.` },
      { t: 'p', x: `<b>Worked example.</b> Four 10.00 mL aliquots of a sample are spiked with 0, 1.00, 2.00 and 3.00 mL of a 20.0 mg/L standard and each is diluted to 50.00 mL. The added concentrations in the flasks are 0, 0.400, 0.800, 1.20 mg/L and the signals 0.201, 0.331, 0.462, 0.590. Regression gives y = 0.3245x + 0.2013. The x-intercept is \u22120.2013/0.3245 = \u22120.620, so the diluted sample is 0.620 mg/L and the original sample is 0.620 \u00d7 (50.00/10.00) = 3.10 mg/L (uncertainty about \u00b10.02 mg/L from the regression).${c(2)}` },
      { t: 'fig', svg: figSA, cap: '<b>Figure 2.</b> The standard-additions plot. The line is extrapolated backward to the x-axis; the distance from the origin to the intercept is the analyte already present.' },
      { t: 'h', x: 'Limits of the method' },
      { t: 'ul', items: [
        'The response must be linear, and it must pass through zero when there is no analyte; a background (blank) signal must be subtracted first.',
        'It corrects for <b>multiplicative</b> matrix effects (a changed slope), not for an <b>additive</b> interference (a constant extra signal from something else), which looks like analyte.',
        'It uses up more sample and effort: each sample needs its own calibration. It is therefore used when the matrix is complex or varies from sample to sample.',
        'Extrapolating means the uncertainty is larger than for an interpolated result; use at least four points, spaced so that the largest addition is about 2 to 3 times the expected amount.'] },
      { t: 'call', k: 'Watch out', x: 'Plot against the <b>concentration added to the final solution</b>, not the volume of standard added, and remember to multiply by the dilution factor at the end.' },
      { t: 'call', k: 'Key idea', x: 'Spike the sample itself so the matrix is the same everywhere. The line crosses the x-axis at \u2212b/m (a negative number); the unknown concentration is its magnitude, c<sub>x</sub> = b/m = |x-intercept|, corrected for dilution.' }
    ],
    ex: [
      { q: 'A standard-additions line is y = 0.520x + 0.130 (x in mg/L added in the final solution). What is the analyte concentration in the diluted sample?', steps: ['c = b/m = 0.130/0.520 = 0.250 mg/L.'], a: '0.250 mg/L in the final solution.' },
      { q: 'The sample in the previous question was diluted 10.00 mL to 50.00 mL. What is its concentration in the original sample?', steps: ['Multiply by 50.00/10.00 = 5.'], a: '1.25 mg/L' },
      { q: 'An external calibration with standards in water gives 0.40 mg/L for a sample whose true concentration is 0.62 mg/L. What is the percent error and what is the likely cause?', steps: ['(0.40 \u2212 0.62)/0.62 \u00d7 100 = \u221235%.', 'The matrix suppresses the sensitivity.'], a: '\u221235%; a multiplicative matrix effect' }
    ],
    mistakes: ['Mixing up volume and concentration units (if you plot against the volume of standard, convert the intercept to concentration).', 'Forgetting the dilution factor.', 'Not keeping the final volume identical for all aliquots.', 'Reading the intercept at x = 0 (the y-intercept) instead of the x-intercept.', 'Using it to correct for an additive interference.'],
    check: [
      { q: 'What does the x-intercept represent?', a: 'The (negative of the) concentration of analyte already in the diluted sample.' },
      { q: 'Why must all solutions have the same final volume?', a: 'So the matrix and its effect on the signal are the same in every solution.' },
      { q: 'Which matrix effect can standard additions not correct?', a: 'An additive (constant) interference signal.' }
    ],
    src: [HA, HV, SK, MM]
  };

  /* ---------- method validation ---------- */
  const figHor = F.plot({
    w: 640, h: 270, x: [-9, 0, 1], y: [0, 50, 10], xf: v => pw(v), yf: v => v + '%', xl: 'analyte concentration (mass fraction)', yl: 'predicted reproducibility RSD',
    curves: [{ f: x => Math.pow(2, 1 - 0.5 * x), c: F.ACC, w: 3 }],
    extra: (X, Y) => `<circle cx="${X(-6)}" cy="${Y(16)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(-6) + 8, Y(16) - 10, '1 ppm: 16%', { s: 12, a: 'start', w: 700 }) + `<circle cx="${X(-2)}" cy="${Y(4)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(-2) + 8, Y(4) - 10, '1%: 4%', { s: 12, a: 'start', w: 700 }) + `<circle cx="${X(-9)}" cy="${Y(45.25)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(-8.6), Y(45.25) - 2, '1 ppb: 45%', { s: 12, a: 'start', w: 700 }),
    label: 'Horwitz curve of predicted interlaboratory relative standard deviation against concentration: 45 percent at 1 ppb, 16 percent at 1 ppm, 4 percent at 1 percent, and 2 percent at pure material'
  });
  const figLOD = F.plot({
    w: 640, h: 260, x: [-4, 14, 2], y: [0, 0.55, 0.1], xf: v => v + '\u03c3', yf: v => '', xl: 'signal, in standard deviations of the blank above the blank mean', yl: 'probability density',
    curves: [{ f: x => 0.4 * gs(x, 0, 1), c: F.MUT, w: 2.6 }, { f: x => 0.4 * gs(x, 3, 1), c: F.ACC2, w: 2.6 }, { f: x => 0.4 * gs(x, 10, 1), c: F.ACC, w: 2.6 }],
    extra: (X, Y) => F.L(X(3), Y(0), X(3), Y(0.5), { c: F.INK, w: 1.4, d: '6 4' }) + F.T(X(3) + 6, Y(0.5), 'decision threshold = LOD signal (3\u03c3)', { s: 12, a: 'start', w: 700 }) + F.T(X(0), Y(0.4) - 8, 'blank', { s: 12, f: F.MUT, w: 700 }) + F.T(X(3) + 28, Y(0.4) - 8, 'sample at LOD', { s: 12, f: F.ACC2, w: 700 }) + F.T(X(10), Y(0.4) - 8, 'sample at LOQ (10\u03c3)', { s: 12, f: F.ACC, w: 700 }),
    label: 'Three signal distributions: the blank centered at 0, a sample at the detection limit centered at 3 standard deviations, and a sample at the quantification limit at 10 standard deviations, with a decision threshold at 3 standard deviations'
  });
  LT['a5.mv'] = {
    title: 'Method validation',
    lead: 'A result is only useful if you can show that the method that made it is fit for its purpose. Method validation is the documented experimental proof: how accurate, how precise, how selective, over what range, down to what level, and how robust. These \u201cfigures of merit\u201d are also what you quote when you compare methods.',
    goals: ['Define accuracy, precision (repeatability, reproducibility), selectivity, linearity, range, LOD, LOQ and robustness.', 'Calculate spike recovery and RSD.', 'Interpret the Horwitz trend for precision.', 'Know which tests answer which question.'],
    body: [
      { t: 'h', x: 'The figures of merit' },
      { t: 'tbl', head: ['Parameter', 'Question it answers', 'Typical test'], rows: [
        ['accuracy (trueness)', 'does the method give the true value?', 'certified reference material; spike recovery; comparison with an independent method'],
        ['precision', 'how well do repeats agree?', 'RSD of replicates: <b>repeatability</b> (same analyst, same day), <b>intermediate precision</b> (different days or analysts), <b>reproducibility</b> (different labs)'],
        ['selectivity / specificity', 'is the signal due to the analyte alone?', 'analyze blanks and samples with likely interferents added'],
        ['linearity and range', 'over what concentrations is the response proportional?', 'at least 5 standards; residual plot; r<sup>2</sup>'],
        ['LOD / LOQ', 'what is the smallest amount detected / quantified?', '3s/m and 10s/m from blank or low-level data (ICH guidance uses 3.3\u03c3/S; use whichever your method or regulator specifies, and state it)'],
        ['robustness', 'does a small change in conditions matter?', 'vary pH, temperature, flow rate or reagent slightly']] },
      { t: 'p', x: `Regulatory guidance (for pharmaceuticals, ICH Q2) lists these same parameters and says which are needed for each type of method.${c(1)}` },
      { t: 'h', x: 'Accuracy by spike recovery' },
      { t: 'p', x: `When no reference material exists, spike a known amount of analyte into a real sample and see how much comes back:` },
      { t: 'eq', x: '% recovery = (found in spiked sample \u2212 found in unspiked sample) / amount added \u00d7 100' },
      { t: 'p', x: `A sample measured 5.20 mg/L; after adding 2.00 mg/L it measured 7.12 mg/L. Recovery = (7.12 \u2212 5.20)/2.00 = 96.0%. Typical acceptance limits are 90 to 110% for trace levels, and tighter at high levels. Low recoveries signal analyte losses or suppression; high ones, contamination or interference.${c(2)}` },
      { t: 'h', x: 'Precision depends on concentration' },
      { t: 'p', x: `It is harder to be precise at trace level. The empirical <b>Horwitz equation</b> predicts the between-laboratory RSD as RSD<sub>R</sub>(%) = 2<sup>(1 \u2212 0.5 log C)</sup>, with C the concentration as a mass fraction.${c(3)} It gives about 4% at 1%, 16% at 1 ppm, and 45% at 1 ppb. A method whose reproducibility is much worse than this trend should be looked at.` },
      { t: 'fig', svg: figHor, cap: '<b>Figure 1.</b> The Horwitz curve. An empirical trend: relative uncertainty rises as the concentration falls. A HorRat (observed/predicted RSD) between about 0.5 and 2 is normally acceptable.' },
      { t: 'h', x: 'Detection limit: what the 3\u03c3 means' },
      { t: 'p', x: `The detection limit is defined from the variation of the blank. A signal 3\u03c3 above the blank mean is rarely produced by a blank alone (about 0.1% of blanks), so such a signal is declared a detection. However, a sample whose true mean sits exactly at the LOD gives a signal above the threshold only about half of the time. The quantification limit, 10\u03c3, is where the relative standard deviation of the measurement is about 10%.${c(4)}` },
      { t: 'fig', svg: figLOD, cap: '<b>Figure 2.</b> Blank, LOD and LOQ. At the LOD the distribution straddles the decision threshold; at the LOQ it is far above it.' },
      { t: 'call', k: 'Watch out', x: 'LOD and LOQ describe the <i>method</i>, including sample preparation, not just the instrument. Quote them in the units of the original sample, after any dilution or concentration steps.' },
      { t: 'call', k: 'Key idea', x: 'Validation = documented evidence of accuracy, precision, selectivity, range, detection limit and robustness for the intended use. Recovery tests accuracy; RSD tests precision; blank variation defines the LOD.' }
    ],
    ex: [
      { q: 'A blank sample measures 0.0, and a 5.00 mg/L spike is recovered as 4.62 mg/L. What is the recovery?', steps: ['(4.62 \u2212 0)/5.00 \u00d7 100.'], a: '92.4%' },
      { q: 'Six replicate analyses give a mean of 25.0 mg/L with s = 0.60 mg/L. What is the RSD and does it fit the Horwitz expectation for 25 ppm?', steps: ['RSD = 0.60/25.0 \u00d7 100 = 2.4%.', 'At 25 ppm (C = 2.5 \u00d7 10<sup>\u22125</sup>), 2<sup>(1+2.30)</sup> = 9.9%. The lab value is repeatability, which is normally about half or less of Horwitz.'], a: 'RSD 2.4%, well within the Horwitz value of about 10% (a within-lab figure should be lower).' },
      { q: 'A method has a blank standard deviation of 0.5 ng/mL (already converted to concentration units through the slope). What are the LOD and LOQ?', steps: ['LOD = 3 \u00d7 0.5 = 1.5 ng/mL.', 'LOQ = 10 \u00d7 0.5 = 5 ng/mL.'], a: 'LOD 1.5 ng/mL; LOQ 5 ng/mL' }
    ],
    mistakes: ['Calling a precise method accurate (or the reverse).', 'Computing recovery without subtracting the amount in the unspiked sample.', 'Reporting an instrument detection limit as the method detection limit.', 'Validating with pure standards only, not real samples.', 'Skipping robustness checks.'],
    check: [
      { q: 'What is the difference between repeatability and reproducibility?', a: 'Repeatability is agreement within one lab, analyst and day; reproducibility is agreement between different laboratories.' },
      { q: 'How is a spike recovery calculated?', a: '(found in spiked sample \u2212 found in unspiked sample)/amount added \u00d7 100.' },
      { q: 'Why is the RSD higher at lower concentrations?', a: 'Noise and losses become a larger fraction of the measured amount (as described by the Horwitz trend).' }
    ],
    src: [IC, HA, HO, CU]
  };

  /* ---------- fluorescence ---------- */
  const figJab = (() => {
    const w = 640, h = 300; let s = F.defs;
    const ln = (x1, x2, y, t, col) => F.L(x1, y, x2, y, { c: col || F.INK, w: 2 });
    // S0, S1, T1 levels
    s += F.L(60, 250, 230, 250, { w: 3 }) + F.L(60, 232, 230, 232, { w: 1.2, c: F.MUT }) + F.L(60, 218, 230, 218, { w: 1.2, c: F.MUT });
    s += F.T(48, 254, 'S\u2080', { s: 14, a: 'end', w: 700 });
    s += F.L(60, 100, 230, 100, { w: 3 }) + F.L(60, 84, 230, 84, { w: 1.2, c: F.MUT }) + F.L(60, 70, 230, 70, { w: 1.2, c: F.MUT });
    s += F.T(48, 104, 'S\u2081', { s: 14, a: 'end', w: 700 });
    s += F.L(300, 140, 470, 140, { w: 3 }) + F.L(300, 126, 470, 126, { w: 1.2, c: F.MUT });
    s += F.T(488, 144, 'T\u2081', { s: 14, a: 'start', w: 700 });
    const ar = (x, y1, y2, col, w) => F.L(x, y1, x, y2, { c: col, w: w || 2.6 }) + `<path d="M${x} ${y2} l${y2 > y1 ? -5 : -5} ${y2 > y1 ? -9 : 9} h10 z" fill="${col}"/>`;
    s += `<path d="M90 246 V74 m-5 10 l5 -12 l5 12" fill="none" stroke="${F.ACC}" stroke-width="2.6"/>` + F.T(90, 270, 'absorption', { s: 12, w: 700, f: F.ACC }) + F.T(90, 284, '10\u207b\u00b9\u2075 s', { s: 11, f: F.MUT });
    s += `<path d="M118 70 q8 6 0 12 q-8 6 0 12" fill="none" stroke="${F.MUT}" stroke-width="1.8"/><path d="M118 94 V98" stroke="${F.MUT}"/>` + F.T(150, 66, 'vibrational', { s: 11, f: F.MUT, a: 'start' }) + F.T(150, 80, 'relaxation (heat)', { s: 11, f: F.MUT, a: 'start' });
    s += `<path d="M170 98 V232 m-5 -10 l5 12 l5 -12" fill="none" stroke="${F.ACC2}" stroke-width="2.6"/>` + F.T(194, 180, 'fluorescence', { s: 12, w: 700, f: F.ACC2, a: 'start' }) + F.T(194, 196, '10\u207b\u2079 \u2013 10\u207b\u2077 s', { s: 11, f: F.MUT, a: 'start' }) + F.T(194, 212, 'longer \u03bb than absorbed', { s: 11, f: F.MUT, a: 'start' });
    s += `<path d="M236 100 C 262 100 262 140 296 140" fill="none" stroke="${F.INK}" stroke-width="2" stroke-dasharray="5 4"/>` + F.T(236, 158, 'intersystem', { s: 11, f: F.MUT, a: 'start' }) + F.T(236, 171, 'crossing', { s: 11, f: F.MUT, a: 'start' }) + '';
    s += `<path d="M400 142 V248 m-5 -10 l5 12 l5 -12" fill="none" stroke="${F.INK}" stroke-width="2.4"/>` + F.T(420, 200, 'phosphorescence', { s: 12, w: 700, a: 'start' }) + F.T(420, 216, '10\u207b\u00b3 \u2013 10 s (slow)', { s: 11, f: F.MUT, a: 'start' });
    s += F.T(320, 22, 'Jablonski diagram: where the energy of an absorbed photon goes', { s: 13, w: 700 });
    return F.svg(w, h, s, 'Jablonski diagram with singlet ground state S0, excited singlet S1 and triplet T1. Absorption raises the molecule from S0 to S1, vibrational relaxation drops it to the lowest vibrational level of S1, fluorescence returns it to S0 emitting a photon of longer wavelength within nanoseconds, intersystem crossing can move it to T1, and phosphorescence from T1 to S0 is much slower');
  })();
  const figSV = F.plot({
    w: 640, h: 270, x: [0, 0.02, 0.005], y: [1, 4, 1], xf: v => v.toFixed(3), yf: v => v.toFixed(0), xl: 'quencher concentration [Q] (M)', yl: 'F\u2080 / F',
    curves: [{ f: q => 1 + 150 * q, c: F.ACC, w: 2.6 }],
    extra: (X, Y) => [0, 0.004, 0.008, 0.012, 0.016, 0.02].map(q => `<circle cx="${X(q)}" cy="${Y(1 + 150 * q)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>`).join('') + F.T(X(0.0005), Y(3.6), 'F\u2080/F = 1 + KSV [Q]', { s: 13, a: 'start', w: 700 }) + F.T(X(0.0005), Y(3.3), 'slope = KSV = 150 M\u207b\u00b9', { s: 12, a: 'start', f: F.MUT }),
    label: 'Stern-Volmer plot: F0 over F is linear in quencher concentration, rising from 1 at zero quencher to 4 at 0.02 molar, with slope 150 per molar'
  });
  const figInner = F.plot({
    w: 640, h: 260, x: [0, 1, 0.2], y: [0, 1, 0.2], xf: v => v.toFixed(1), yf: v => v.toFixed(1), xl: 'absorbance of the solution at the excitation wavelength', yl: 'relative fluorescence F',
    curves: [{ f: A => 1 - Math.pow(10, -A), c: F.ACC, w: 3 }, { f: A => (2.303 * A > 1.0 ? NaN : 2.303 * A), c: F.MUT, w: 1.8, d: '6 4' }],
    extra: (X, Y) => F.T(X(0.45), Y(0.2) + 4, 'linear (A < 0.05)', { s: 12, a: 'start', f: F.MUT, w: 700 }) + F.T(X(0.6), Y(1 - Math.pow(10, -0.6)) + 22, 'F \u221d 1 \u2212 10\u207b\u1d2c bends over', { s: 12, a: 'start', f: F.ACC, w: 700 }),
    label: 'Relative fluorescence against absorbance: the true curve 1 minus ten to the minus A bends below the linear approximation 2.303 A once absorbance rises above about 0.05'
  });
  LT['a5.fl'] = {
    title: 'Fluorescence and quenching',
    lead: 'Some molecules, after absorbing a photon, re-emit part of that energy as light of a longer wavelength a few nanoseconds later. Fluorescence is extremely sensitive (single molecules have been detected) because you measure light against a dark background. This lesson covers where the light comes from, how the signal depends on concentration, and what \u201cquenching\u201d does to it.',
    goals: ['Describe absorption, relaxation, fluorescence, intersystem crossing and phosphorescence on a Jablonski diagram.', 'Explain the Stokes shift and quantum yield.', 'Relate fluorescence intensity to concentration and recognize when it stops being linear.', 'Use the Stern-Volmer equation for quenching.'],
    body: [
      { t: 'h', x: 'What happens to the absorbed energy' },
      { t: 'p', x: `A Jablonski diagram shows the electronic states (singlets S<sub>0</sub>, S<sub>1</sub> and the triplet T<sub>1</sub>) with their vibrational sublevels. A photon lifts the molecule from S<sub>0</sub> to S<sub>1</sub> in about 10<sup>\u221215</sup> s. It quickly loses vibrational energy as heat (relaxation) and sinks to the lowest vibrational level of S<sub>1</sub>. From there it can return to S<sub>0</sub> by emitting a photon (<b>fluorescence</b>), by giving up energy as heat (non-radiative decay), by crossing over to the triplet state (<b>intersystem crossing</b>), or by transferring energy to another molecule.${c(1)} Emission from T<sub>1</sub> is <b>phosphorescence</b>, which is much slower (milliseconds to seconds) because the transition is spin-forbidden.` },
      { t: 'fig', svg: figJab, cap: '<b>Figure 1.</b> Fluorescence is emitted from the lowest level of S<sub>1</sub>, so it has less energy (a longer wavelength) than the absorbed light: the <b>Stokes shift</b>. A compound that absorbs at 340 nm might emit at 450 nm, a shift of 110 nm.' },
      { t: 'h', x: 'Quantum yield and signal' },
      { t: 'p', x: `The <b>quantum yield</b> \u03a6 is the fraction of absorbed photons that are re-emitted as fluorescence (0 to 1): the fraction of molecules that choose the radiative path. The intensity is the absorbed power times \u03a6. With absorbed power P<sub>0</sub>(1 \u2212 10<sup>\u2212\u03b5bc</sup>):` },
      { t: 'eq', x: 'F = \u03a6 P\u2080 (1 \u2212 10^(\u2212\u03b5bc)) \u2248 2.303 \u03a6 P\u2080 \u03b5bc = K c       (when A < 0.05)' },
      { t: 'p', x: `So at low absorbance, fluorescence is directly proportional to concentration, and, unlike absorbance, it is proportional to the source power: a more intense source gives a stronger signal. That is why fluorescence is 10<sup>3</sup> times more sensitive than absorption for fluorescent compounds.${c(2)}` },
      { t: 'fig', svg: figInner, cap: '<b>Figure 2.</b> At higher absorbance, the sample absorbs much of the exciting light before it reaches the center of the cell (the inner-filter effect), and emission is reabsorbed. The curve flattens or even falls. Dilute so that A &lt; 0.05 at the excitation wavelength.' },
      { t: 'h', x: 'Quenching' },
      { t: 'p', x: `<b>Quenching</b> is any process that lowers fluorescence: dissolved oxygen, heavy atoms (iodide), or heavy-metal ions that provide an additional route back to the ground state. When a quencher Q collides with the excited fluorophore (dynamic quenching) the Stern-Volmer equation holds:${c(3)}` },
      { t: 'eq', x: 'F\u2080 / F = 1 + KSV [Q]' },
      { t: 'p', x: `F<sub>0</sub> is the intensity without quencher. A plot of F<sub>0</sub>/F against [Q] is a straight line with intercept 1 and slope K<sub>SV</sub>. In practice, the effect is also used for analysis (oxygen sensors) and it explains why samples should often be deoxygenated before fluorescence measurements.` },
      { t: 'fig', svg: figSV, cap: '<b>Figure 3.</b> A Stern-Volmer plot. A straight line is consistent with a single quenching mechanism; lifetime or temperature studies tell you whether it is dynamic or static.' },
      { t: 'call', k: 'Watch out', x: 'Temperature, solvent, pH and dissolved oxygen all change \u03a6. Standards and samples must be treated the same way, and the dependence on source power means calibration must be checked regularly.' },
      { t: 'call', k: 'Key idea', x: 'Fluorescence = emission at longer wavelength from S<sub>1</sub>. F \u221d c only at low absorbance. Quenching follows F<sub>0</sub>/F = 1 + K<sub>SV</sub>[Q].' }
    ],
    ex: [
      { q: 'F<sub>0</sub> = 100 and F = 40 when [Q] = 0.0100 M. Find K<sub>SV</sub>.', steps: ['F<sub>0</sub>/F = 2.5.', 'K<sub>SV</sub> = (2.5 \u2212 1)/0.0100 = 150.'], a: '150 M<sup>\u22121</sup>' },
      { q: 'With K<sub>SV</sub> = 150 M<sup>\u22121</sup>, what [Q] halves the fluorescence?', steps: ['F<sub>0</sub>/F = 2 = 1 + 150[Q].', '[Q] = 1/150.'], a: '6.7 \u00d7 10<sup>\u22123</sup> M' },
      { q: 'A dye absorbs at 340 nm and fluoresces at 450 nm. What is the Stokes shift in nm? Is the emission higher or lower in energy than the absorbed light?', steps: ['450 \u2212 340 = 110 nm.', 'A longer wavelength is lower energy.'], a: '110 nm; lower energy (some energy was lost as heat).' }
    ],
    mistakes: ['Thinking fluorescence appears at a shorter wavelength than the absorbed light.', 'Using F \u221d c at high absorbance.', 'Ignoring oxygen quenching.', 'Confusing fluorescence (fast, singlet) with phosphorescence (slow, triplet).', 'Measuring fluorescence with a poorly stable lamp without correction.'],
    check: [
      { q: 'Why is fluorescence more sensitive than absorption?', a: 'Emission is measured against a dark background, and the signal scales with source intensity.' },
      { q: 'What is quantum yield?', a: 'The fraction of absorbed photons that are emitted as fluorescence.' },
      { q: 'What does a straight Stern-Volmer plot mean?', a: 'It is consistent with a single quenching mechanism (lifetime or temperature data show whether it is dynamic or static).' }
    ],
    src: [LK, SK, HA]
  };

  /* ---------- molecular and atomic spectroscopy ---------- */
  const figIR = F.bars([2900, 2250, 1715, 1650, 1100], ['C\u2013H', 'C\u2261N', 'C=O', 'C=C', 'C\u2013O'], { ymax: 3000, ticks: 3, dec: 0, vdec: 0, ylabel: 'stretching wavenumber (cm\u207b\u00b9)', label: 'Bar chart of typical infrared stretching wavenumbers: carbon-hydrogen 2900, carbon-nitrogen triple bond 2250, carbonyl 1715, carbon-carbon double bond 1650, and carbon-oxygen single bond 1100 per centimeter' });
  const figAAS = (() => {
    const w = 640, h = 190; let s = F.defs;
    const box = (x, wd, t1, t2, y) => F.R(x, y || 60, wd, 62, { f: F.CARD, c: F.INK, w: 1.5, r: 8 }) + F.T(x + wd / 2, (y || 60) + 28, t1, { s: 13, w: 700 }) + F.T(x + wd / 2, (y || 60) + 46, t2, { s: 11, f: F.MUT });
    s += box(12, 108, 'hollow cathode', 'lamp (analyte)') + box(170, 120, 'atomizer', 'flame or furnace') + box(340, 110, 'monochromator', 'isolates one line') + box(500, 100, 'detector', 'PMT');
    const arr = (x1, x2) => F.L(x1, 91, x2, 91, { c: F.ACC, w: 3 }) + `<path d="M${x2} 91 l-9 -6 v12 z" fill="${F.ACC}"/>`;
    s += arr(122, 168) + arr(292, 338) + arr(452, 498);
    s += F.T(230, 48, 'sample: M\u207a + A\u207b \u2192 M\u2070 atoms', { s: 12, f: F.ACC2, w: 700 }) + F.T(320, 158, 'A = \u2212log(P/P\u2080) \u221d number of ground-state atoms in the light path', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Atomic absorption spectrometer: a hollow cathode lamp emits the analyte line, the beam crosses a flame or furnace that turns the sample into free atoms, a monochromator isolates the line, and a detector measures the transmitted light');
  })();
  LT['a5.as'] = {
    title: 'Molecular and atomic spectroscopy',
    lead: 'Spectroscopy for analysis comes in two broad families. <b>Molecular</b> spectroscopy looks at molecules intact, and its broad bands tell you about functional groups and concentration. <b>Atomic</b> spectroscopy first breaks the sample into free atoms; their very sharp lines tell you which elements are present and how much. Here is how they differ, how each is done, and what limits it.',
    goals: ['Distinguish molecular from atomic spectra (broad bands versus narrow lines).', 'Explain how IR absorption relates to bond strength and mass.', 'Describe atomic absorption, atomic emission and ICP methods.', 'Identify the common interferences in atomic spectroscopy.'],
    body: [
      { t: 'h', x: 'Molecular spectroscopy: bands' },
      { t: 'p', x: `A molecule has electronic, vibrational and rotational levels all at once, so one electronic transition becomes a broad band in solution (tens of nm wide) rather than a line. UV-Vis bands are used for quantitative work (Beer\u2019s law). In the <b>infrared</b>, the absorbed photons match the frequency at which a bond vibrates, which gives a fingerprint of functional groups.${c(1)}` },
      { t: 'p', x: `A bond behaves like a spring joining two masses. The vibrational frequency, written as a wavenumber, is:` },
      { t: 'eq', x: '\u03bd\u0303 = (1 / 2\u03c0c) \u221a(k / \u03bc)          \u03bc = m\u2081m\u2082 / (m\u2081 + m\u2082)' },
      { t: 'p', x: `A stiffer bond (large force constant k) and a lighter reduced mass \u03bc both raise \u03bd\u0303. For C=O with k \u2248 1200 N/m and \u03bc = (12 \u00d7 16)/(12 + 16) = 6.86 amu: \u03bd\u0303 = 1720 cm<sup>\u22121</sup> (using \u03bc in kg, 1 amu = 1.66 \u00d7 10<sup>\u221227</sup> kg, and c = 3.00 \u00d7 10<sup>10</sup> cm/s), close to the observed 1715 cm<sup>\u22121</sup>.` },
      { t: 'fig', svg: figIR, cap: '<b>Figure 1.</b> Typical IR stretching bands. Triple bonds are stiffest, double bonds next, singles weakest; bonds to hydrogen vibrate fastest because of the small mass.' },
      { t: 'p', x: `Only vibrations that change the dipole moment absorb in the IR (C=O strongly; symmetric C\u2261C hardly at all). IR is more often used for <i>identification</i> (what functional groups?) than for trace quantification, though Beer\u2019s law works for it too.` },
      { t: 'h', x: 'Atomic spectroscopy: lines' },
      { t: 'p', x: `In the gas phase an atom has no vibrations or rotations, only electronic levels, so it absorbs and emits at sharp, element-specific wavelengths (line widths \u2248 0.001 to 0.01 nm). To use them, the sample must first be <b>atomized</b> at high temperature.${c(2)}` },
      { t: 'tbl', head: ['Technique', 'What is measured', 'Atom source', 'Notes'], rows: [
        ['atomic absorption (AAS)', 'light absorbed by ground-state atoms (Beer\u2019s law)', 'flame (ppm), graphite furnace (ppb)', 'one element at a time; a lamp for each element'],
        ['atomic emission (ICP-OES)', 'light emitted by excited atoms', 'argon plasma, 6000 \u2013 10,000 K', 'many elements at once; large linear range'],
        ['ICP-MS', 'mass-to-charge of the ions', 'argon plasma plus mass spectrometer', 'ppt detection limits; isotopes']] },
      { t: 'fig', svg: figAAS, cap: '<b>Figure 2.</b> An AAS instrument. The lamp contains the same element as the analyte, so its emitted line is exactly the wavelength the atoms absorb; the monochromator only needs to isolate that single line.' },
      { t: 'p', x: `<b>Why a line source?</b> An atomic line is so narrow that a normal lamp and monochromator would see only a tiny fraction of it absorbed. A hollow-cathode lamp emits a line of the same (even narrower) width, so the instrument measures a real absorbance and Beer\u2019s law holds.` },
      { t: 'h', x: 'Interferences' },
      { t: 'ul', items: [
        '<b>Spectral:</b> another species absorbs or emits at nearly the same wavelength, or flame background and particles scatter light. Corrected by background correction (deuterium lamp or Zeeman).',
        '<b>Chemical:</b> the analyte forms a compound that does not atomize completely (phosphate with calcium forms nonvolatile Ca\u2082P\u2082O\u2087). A releasing agent (La<sup>3+</sup>) or a hotter flame (N<sub>2</sub>O\u2013acetylene) helps.',
        '<b>Ionization:</b> in a hot flame easily ionized atoms (Na, K) lose an electron, lowering the atom population. An <b>ionization suppressor</b> (excess K or Cs) provides electrons.',
        '<b>Physical (matrix):</b> viscosity or salt changes nebulization, which is where standard additions or matrix-matching are applied.'] },
      { t: 'call', k: 'Key idea', x: 'Molecules give broad bands (UV-Vis for concentration, IR for functional groups); atoms give narrow lines (AAS, ICP-OES, ICP-MS for elements). A narrow line source makes Beer\u2019s law work in AAS.' }
    ],
    ex: [
      { q: 'Which has the higher IR stretching wavenumber: C\u2013H or C\u2013D (deuterium), with the same force constant?', steps: ['\u03bd\u0303 \u221d 1/\u221a\u03bc.', '\u03bc(C\u2013H) \u2248 0.92 amu and \u03bc(C\u2013D) \u2248 1.71 amu, so C\u2013H has a higher frequency.'], a: 'C\u2013H (by a factor of \u221a(1.71/0.92) = 1.36; 2900 versus about 2130 cm<sup>\u22121</sup>).' },
      { q: 'Why do atomic spectra show lines but molecular spectra show bands?', steps: ['Atoms have only electronic levels.', 'Molecules add many vibrational and rotational sublevels, merging into bands.'], a: 'Molecules have vibrational and rotational levels that broaden each electronic transition.' },
      { q: 'You analyze calcium in blood serum by flame AAS and find that the signal is lower than expected for a phosphate-rich sample. What is the interference and a remedy?', steps: ['Phosphate forms a thermally stable compound with calcium, so fewer free atoms.', 'Add lanthanum as a releasing agent (or use a hotter flame).'], a: 'A chemical interference; add La<sup>3+</sup> or use the N<sub>2</sub>O\u2013acetylene flame.' }
    ],
    mistakes: ['Expecting a sharp IR line for a molecule in solution (the bands are broad).', 'Using a continuum lamp for AAS (it works poorly).', 'Ignoring ionization of alkali metals in hot flames.', 'Assuming ICP-OES and AAS measure the same thing (emission versus absorption).', 'Confusing the roles of the lamp (analyte-specific line source) and the monochromator.'],
    check: [
      { q: 'Why does an AAS instrument use a different lamp for each element?', a: 'The lamp emits the sharp line the analyte atoms absorb, which is required for Beer\u2019s law to work with such narrow lines.' },
      { q: 'What is an ionization suppressor?', a: 'An easily ionized element (K, Cs) added in excess to supply electrons and keep the analyte from ionizing.' },
      { q: 'How do bond strength and mass affect IR wavenumber?', a: 'Stronger bonds and lighter atoms vibrate at higher wavenumber.' }
    ],
    src: [HA, SK, HV]
  };
})();
