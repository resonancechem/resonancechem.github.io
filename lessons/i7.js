/* Unit 7: Electronic Structure of Complexes. Textbook lessons for Learn mode (crystal field theory, spectrochemical series, spectroscopy). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS = { c: 'OpenStax, Chemistry 2e, Section 19.3 "Spectroscopic and Magnetic Properties of Coordination Compounds".', u: 'https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds' };
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 10 (coordination chemistry: bonding, including crystal field theory) and Chapter 11 (electronic spectra).' };
  const HSH = { c: 'Housecroft, C. E.; Sharpe, A. G. Inorganic Chemistry, 5th ed.; Pearson: Harlow, 2018; Chapter 20 (d-block metal chemistry: coordination complexes).' };

  /* ---------- drawing helpers ---------- */
  const el = (x, y, up) => `<line x1="${x}" y1="${y + (up ? 8 : -8)}" x2="${x}" y2="${y + (up ? -8 : 8)}" stroke="${F.INK}" stroke-width="1.8"/><polygon points="${x},${y + (up ? -9 : 9)} ${x - 3.6},${y + (up ? -3 : 3)} ${x + 3.6},${y + (up ? -3 : 3)}" fill="${F.INK}"/>`;
  const dash = (x1, y, x2) => F.L(x1, y, x2, y, { c: F.MUT, w: 1.2, d: '4 3' });
  const slot = (x, y, occ, w) => F.L(x - (w || 13), y, x + (w || 13), y, { w: 2.4 }) + (occ >= 1 ? el(occ === 2 ? x - 5 : x, y - 9, true) : '') + (occ === 2 ? el(x + 5, y - 9, false) : '');
  /* split diagram: occT[3], occE[2]; yE, yT are level heights */
  const split = (cx, yE, yT, occT, occE, lab) => {
    let s = '';
    [-30, 0, 30].forEach((d, i) => { s += slot(cx + d, yT, occT[i]); });
    [-15, 15].forEach((d, i) => { s += slot(cx + d, yE, occE[i]); });
    return s + (lab ? F.T(cx, yT + 24, lab[0], { s: 12, w: 700 }) + F.T(cx, yT + 40, lab[1], { s: 11, f: F.MUT }) : '');
  };
  const dbl = (x, y1, y2, t) => F.L(x, y1, x, y2, { w: 1.6, c: F.ACC2 }) + `<polygon points="${x},${y1} ${x - 3.5},${y1 + 7} ${x + 3.5},${y1 + 7}" fill="${F.ACC2}"/><polygon points="${x},${y2} ${x - 3.5},${y2 - 7} ${x + 3.5},${y2 - 7}" fill="${F.ACC2}"/>` + F.T(x + 8, (y1 + y2) / 2 + 4, t, { s: 12, w: 700, a: 'start' });

  /* ================= 1. Crystal field theory ================= */
  const figSplit = (() => {
    let s = '';
    // octahedral
    s += F.T(150, 20, 'octahedral', { s: 13, w: 700 });
    s += dash(20, 100, 280) + F.T(28, 94, 'barycenter', { s: 10, f: F.MUT, a: 'start' });
    [-15, 15].forEach(d => { s += F.L(150 + d - 13, 58, 150 + d + 13, 58, { w: 2.6, c: F.ACC2 }); });
    [-30, 0, 30].forEach(d => { s += F.L(150 + d - 13, 128, 150 + d + 13, 128, { w: 2.6, c: F.ACC }); });
    s += F.T(212, 62, 'eg  (+0.6 \u0394\u2092)', { s: 12, w: 700, a: 'start' }) + F.T(212, 132, 't2g  (\u22120.4 \u0394\u2092)', { s: 12, w: 700, a: 'start' }) + dbl(80, 58, 128, '\u0394\u2092');
    s += F.T(150, 168, 'eg: d(z\u00b2), d(x\u00b2\u2212y\u00b2)   t2g: d(xy), d(xz), d(yz)', { s: 10, f: F.MUT });
    // tetrahedral
    s += F.T(490, 20, 'tetrahedral', { s: 13, w: 700 });
    s += dash(360, 100, 630);
    [-15, 15].forEach(d => { s += F.L(490 + d - 13, 119, 490 + d + 13, 119, { w: 2.6, c: F.ACC2 }); });
    [-30, 0, 30].forEach(d => { s += F.L(490 + d - 13, 88, 490 + d + 13, 88, { w: 2.6, c: F.ACC }); });
    s += F.T(550, 84, 't\u2082  (+0.4 \u0394\u209c)', { s: 12, w: 700, a: 'start' }) + F.T(550, 123, 'e  (\u22120.6 \u0394\u209c)', { s: 12, w: 700, a: 'start' }) + dbl(420, 88, 119, '\u0394\u209c');
    s += F.T(490, 168, '\u0394\u209c = 4/9 \u0394\u2092 (same metal and ligand)', { s: 10, f: F.MUT });
    return F.svg(640, 184, s, 'Crystal field splitting of d orbitals: octahedral with t2g below eg by delta o, and tetrahedral with e below t2 by delta t, about four ninths as large');
  })();
  const figSpin = (() => {
    let s = '';
    const P = [[75, 'high spin', 'd\u2074', [1, 1, 1], [1, 0], '4 unpaired'], [235, 'low spin', 'd\u2074', [2, 1, 1], [0, 0], '2 unpaired'], [405, 'high spin', 'd\u2076', [2, 1, 1], [1, 1], '4 unpaired'], [565, 'low spin', 'd\u2076', [2, 2, 2], [0, 0], '0 unpaired']];
    P.forEach(([x, a, b, t, e, u]) => {
      s += F.T(x, 18, b + ' ' + a, { s: 13, w: 700 }) + split(x, 54, 112, t, e) + F.T(x, 146, u, { s: 11, f: F.MUT });
    });
    s += F.L(320, 8, 320, 150, { c: F.LINE, w: 1.2, d: '3 3' });
    return F.svg(640, 160, s, 'High-spin and low-spin electron configurations for d4 and d6 octahedral complexes, with 4, 2, 4 and 0 unpaired electrons');
  })();
  LT['i7.cft'] = {
    title: 'Crystal field theory: splitting, spin states and magnetism',
    lead: 'The five d orbitals are equal in energy in a free ion but not in a complex. Crystal field theory treats ligands as negative charges around the metal and asks how those charges push on the d electrons. That one idea explains colour, magnetism and many structural preferences.',
    goals: ['Draw the octahedral and tetrahedral splitting diagrams and label them.', 'Fill the levels for any d<sup>n</sup> ion as high-spin or low-spin.', 'Calculate the crystal field stabilization energy (CFSE) and the spin-only magnetic moment.', 'Decide high spin versus low spin by comparing \u0394 to the pairing energy P.'],
    body: [
      { t: 'h', x: 'Why the d orbitals split' },
      { t: 'p', x: `Crystal field theory (CFT) is an electrostatic model. In its pure form it treats the ligands and metal as point charges and ignores covalent bonding.${c(1)} The d orbitals point in different directions in space, so they feel the ligand charges differently. In an octahedral complex the ligands sit on the \u00b1x, \u00b1y and \u00b1z axes. Two orbitals, d<sub>z\u00b2</sub> and d<sub>x\u00b2\u2212y\u00b2</sub>, point <i>at</i> the ligands and are pushed up in energy. The other three, d<sub>xy</sub>, d<sub>xz</sub> and d<sub>yz</sub>, point <i>between</i> the ligands and stay lower.${c(1)} The upper pair is called e<sub>g</sub> and the lower three t<sub>2g</sub>. The gap between them is the <b>crystal field splitting</b>, \u0394<sub>o</sub>.` },
      { t: 'fig', svg: figSplit, cap: '<b>Figure 1.</b> Splitting of the d orbitals. The weighted average energy (barycenter) does not change: the 2 e<sub>g</sub> orbitals at +0.6\u0394 balance the 3 t<sub>2g</sub> orbitals at \u22120.4\u0394 (2 \u00d7 0.6 = 3 \u00d7 0.4). In a tetrahedron the pattern is inverted (e below t<sub>2</sub>) and smaller, because no ligand points directly at a d orbital.' },
      { t: 'call', k: 'Key idea', x: 'Octahedral: t<sub>2g</sub> at \u22120.4\u0394<sub>o</sub>, e<sub>g</sub> at +0.6\u0394<sub>o</sub>. Tetrahedral: e at \u22120.6\u0394<sub>t</sub>, t<sub>2</sub> at +0.4\u0394<sub>t</sub>, with \u0394<sub>t</sub> \u2248 4/9 \u0394<sub>o</sub>. Memorize which is which; the numbers add to zero.' },
      { t: 'h', x: 'Filling the levels: high spin or low spin' },
      { t: 'p', x: `Electrons fill the lowest levels first, with one per orbital before pairing (Hund). For d<sup>1</sup> to d<sup>3</sup> there is only one way to do it: all in t<sub>2g</sub>, unpaired. For d<sup>8</sup> to d<sup>10</sup> there is also only one way. But for <b>d<sup>4</sup> to d<sup>7</sup></b> there is a choice, and it depends on a competition:` },
      { t: 'ul', items: [
        '<b>\u0394<sub>o</sub> < P</b> (small splitting, weak-field ligands): it costs less to put an electron in the upper e<sub>g</sub> level than to pair it with another electron. Electrons spread out: <b>high spin</b>.',
        '<b>\u0394<sub>o</sub> > P</b> (large splitting, strong-field ligands): it costs less to pair electrons in t<sub>2g</sub>. Electrons pair first: <b>low spin</b>.'] },
      { t: 'p', x: `Here P is the <b>pairing energy</b>, the cost of putting two electrons in one orbital (electron repulsion plus loss of exchange energy).${c(1)}` },
      { t: 'fig', svg: figSpin, cap: '<b>Figure 2.</b> Both spin states for d<sup>4</sup> and d<sup>6</sup> in an octahedron (upper level e<sub>g</sub>, lower level t<sub>2g</sub>): d<sup>4</sup> is t<sub>2g</sub><sup>3</sup>e<sub>g</sub><sup>1</sup> (high spin, \u0394<sub>o</sub> < P) or t<sub>2g</sub><sup>4</sup> (low spin, \u0394<sub>o</sub> > P). Strong-field low-spin d<sup>6</sup> is fully paired (diamagnetic); weak-field high-spin d<sup>6</sup> has four unpaired electrons.' },
      { t: 'p', x: 'Two practical rules: (1) <b>strong-field ligands</b> (CN<sup>\u2212</sup>, CO, en) usually give low spin and weak-field ligands (halides, H<sub>2</sub>O) high spin; (2) <b>4d and 5d metals</b> almost always have large \u0394 and are low spin. Tetrahedral complexes are essentially always high spin because \u0394<sub>t</sub> is small.' },
      { t: 'h', x: 'Crystal field stabilization energy' },
      { t: 'p', x: 'Electrons in t<sub>2g</sub> are stabilised and those in e<sub>g</sub> are destabilised relative to the barycenter. The net stabilization is the CFSE:' },
      { t: 'eq', x: 'CFSE = [ \u22120.4 \u00d7 (electrons in t<sub>2g</sub>) + 0.6 \u00d7 (electrons in e<sub>g</sub>) ] \u0394<sub>o</sub> + (extra pairing energy)' },
      { t: 'p', x: 'For a quick answer, give the \u0394 coefficient and mention any extra pairs. High-spin d<sup>6</sup> (t<sub>2g</sub><sup>4</sup> e<sub>g</sub><sup>2</sup>): [4(\u22120.4) + 2(0.6)] = \u22120.4\u0394<sub>o</sub>. Low-spin d<sup>6</sup> (t<sub>2g</sub><sup>6</sup>): 6(\u22120.4) = \u22122.4\u0394<sub>o</sub>, but with two more pairs than the high-spin case, so a pairing cost of 2P must be subtracted from the gain. High-spin d<sup>5</sup> and d<sup>10</sup> have zero CFSE.' },
      { t: 'h', x: 'Magnetism' },
      { t: 'p', x: `A complex with unpaired electrons is <b>paramagnetic</b> (pulled into a magnetic field); one with none is <b>diamagnetic</b>. For first-row metals the <b>spin-only magnetic moment</b> is a good estimate:${c(3)}` },
      { t: 'eq', x: '\u03bc<sub>so</sub> = \u221a[ n(n + 2) ] \u03bc<sub>B</sub> &nbsp;&nbsp;&nbsp; (n = number of unpaired electrons, \u03bc<sub>B</sub> = Bohr magneton)' },
      { t: 'tbl', head: ['n unpaired', '0', '1', '2', '3', '4', '5'], rows: [['\u03bc<sub>so</sub> (BM)', '0', '1.73', '2.83', '3.87', '4.90', '5.92']] },
      { t: 'p', x: 'Measuring \u03bc tells you n, which tells you the spin state. For example, [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> has \u03bc about 5.2 BM (four unpaired, high spin) while [Fe(CN)<sub>6</sub>]<sup>4\u2212</sup> is diamagnetic (low spin), both d<sup>6</sup>.' },
      { t: 'h', x: 'Other geometries' },
      { t: 'p', x: `Square-planar complexes (d<sup>8</sup>, e.g. [Ni(CN)<sub>4</sub>]<sup>2\u2212</sup>, [PtCl<sub>4</sub>]<sup>2\u2212</sup>) place the in-plane d<sub>x\u00b2\u2212y\u00b2</sub> far above the others. With eight electrons, the lower four orbitals are filled and d<sub>x\u00b2\u2212y\u00b2</sub> is empty, giving a diamagnetic complex.${c(2)} For ordering, think of square planar as an octahedron with the two axial ligands removed: orbitals with a z component drop, and the in-plane d<sub>x\u00b2\u2212y\u00b2</sub> rises highest.` },
      { t: 'call', k: 'Watch out', x: 'Spin state is about <i>d<sup>n</sup> with \u0394 and P</i>, not about the oxidation state alone. Never assign high or low spin to d<sup>1</sup>\u2013d<sup>3</sup> or d<sup>8</sup>\u2013d<sup>10</sup> octahedral ions: there is only one arrangement. And remember that CFT is a model: it cannot explain why CO is a strong-field ligand, which needs \u03c0 bonding (ligand field theory).' },
      { t: 'call', k: 'Watch out', x: 'Pairing energy P is not given a number here because it varies with the metal and its charge (roughly 15,000\u201330,000 cm<sup>\u22121</sup>). The working rule: compare \u0394<sub>o</sub> with P. If \u0394<sub>o</sub> &lt; P the electrons spread out (high spin); if \u0394<sub>o</sub> &gt; P they pair (low spin). In practice use the ligand: first-row metals with weak-field ligands (H<sub>2</sub>O, halides) are high spin, with CN<sup>\u2212</sup> or CO they are low spin, and second and third row metals are almost always low spin. Tetrahedral example: \u0394<sub>t</sub> \u2248 (4/9)\u0394<sub>o</sub> is so small that tetrahedral complexes are essentially always high spin. For a d<sup>2</sup> tetrahedral ion, two electrons go in the lower e set: CFSE = 2(\u22120.6\u0394<sub>t</sub>) = \u22121.2\u0394<sub>t</sub>.' },
      { t: 'call', k: 'In practice', x: 'The red of a ruby and the green of an emerald both come from Cr<sup>3+</sup> in an octahedral oxide or silicate site. A slightly stronger ligand field in ruby (Cr<sup>3+</sup> in Al<sub>2</sub>O<sub>3</sub>) changes \u0394<sub>o</sub> and therefore which colours the d\u2013d transitions absorb.' }
    ],
    ex: [
      { q: 'Give the electron configuration, number of unpaired electrons, CFSE (in \u0394<sub>o</sub>) and \u03bc<sub>so</sub> of high-spin [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>.', steps: ['Fe<sup>2+</sup> is d<sup>6</sup>. Water is weak field, so high spin.', 'Fill: t<sub>2g</sub> \u2191\u2193 \u2191 \u2191, e<sub>g</sub> \u2191 \u2191, so t<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>, 4 unpaired.', 'CFSE = 4(\u22120.4) + 2(0.6) = \u22120.4\u0394<sub>o</sub>.', '\u03bc = \u221a(4\u00d76) = \u221a24.'], a: 't<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>, 4 unpaired, CFSE = \u22120.4\u0394<sub>o</sub>, \u03bc<sub>so</sub> = 4.90 BM.' },
      { q: 'A complex of a d<sup>7</sup> ion has \u03bc = 1.8 BM. What is the spin state and configuration?', steps: ['\u03bc of 1.73 corresponds to n = 1.', 'd<sup>7</sup> with 1 unpaired: t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>1</sup>.'], a: 'Low spin, t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>1</sup> (high-spin d<sup>7</sup> would have 3 unpaired, \u03bc 3.87).' },
      { q: 'Why is [CoF<sub>6</sub>]<sup>3\u2212</sup> paramagnetic but [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> diamagnetic?', steps: ['Both are Co<sup>3+</sup>, d<sup>6</sup>.', 'F<sup>\u2212</sup> is weak field: \u0394<sub>o</sub> < P, so high spin, 4 unpaired.', 'NH<sub>3</sub> is stronger: \u0394<sub>o</sub> > P, low spin t<sub>2g</sub><sup>6</sup>, 0 unpaired.'], a: 'Ligand field strength decides: weak-field F<sup>\u2212</sup> gives high spin; stronger NH<sub>3</sub> gives low spin.' }
    ],
    mistakes: ['Putting e<sub>g</sub> below t<sub>2g</sub> in an octahedron (that is the tetrahedral order).', 'Choosing high or low spin for d<sup>1</sup>\u2013d<sup>3</sup> or d<sup>8</sup>\u2013d<sup>10</sup> octahedral ions.', 'Forgetting that the 4d and 5d metals are nearly always low spin.', 'Using \u221a(n(n+2)) with the number of d electrons instead of the number of <i>unpaired</i> electrons.', 'Forgetting the pairing energy: the CFSE coefficient alone does not tell you which spin state is lower.'],
    check: [
      { q: 'What is the CFSE of a high-spin d<sup>5</sup> octahedral ion?', a: 'Zero: 3(\u22120.4) + 2(0.6) = 0.' },
      { q: 'Which is larger for the same metal and ligand, \u0394<sub>o</sub> or \u0394<sub>t</sub>?', a: '\u0394<sub>o</sub>: \u0394<sub>t</sub> \u2248 4/9 \u0394<sub>o</sub>.' },
      { q: 'How many unpaired electrons are in low-spin d<sup>5</sup>?', a: 'One (t<sub>2g</sub><sup>5</sup>), \u03bc = 1.73 BM.' }
    ],
    src: [OS, HSH, MFT]
  };

  /* ================= 2. Spectrochemical series ================= */
  const figSeries = (() => {
    const L = ['I\u207b', 'Br\u207b', 'Cl\u207b', 'F\u207b', 'H\u2082O', 'ox\u00b2\u207b', 'NH\u2083', 'en', 'bpy', 'NO\u2082\u207b', 'CN\u207b', 'CO'];
    let s = '';
    L.forEach((t, i) => {
      const x = 28 + i * 52;
      s += F.R(x - 24, 34, 48, 34, { f: F.ACC2, r: 6, w: 1.4 }).replace('<rect', `<rect fill-opacity="${(0.12 + i * 0.07).toFixed(2)}"`) + F.T(x, 56, t, { s: 13, w: 700 });
    });
    s += F.defs + F.L(20, 92, 610, 92, { w: 2 }) + `<polygon points="616,92 606,87 606,97" fill="${F.INK}"/>` +
      F.T(30, 114, 'weak field, small \u0394, tends to high spin', { s: 11, w: 700, a: 'start' }) + F.T(610, 114, 'strong field, large \u0394, tends to low spin', { s: 11, w: 700, a: 'end' }) +
      F.T(330, 146, 'Donor atoms: I, Br, Cl, F, O, O, N, N, N, N, C, C. Halides are \u03c0 donors; CN\u207b and CO are \u03c0 acceptors.', { s: 10, f: F.MUT });
    return F.svg(640, 160, s, 'The spectrochemical series from weak-field iodide through chloride, water and ammonia to strong-field cyanide and carbon monoxide');
  })();
  const figCr = F.bars([15.2, 17.4, 21.6, 26.6], ['[CrF\u2086]\u00b3\u207b', '[Cr(H\u2082O)\u2086]\u00b3\u207a', '[Cr(NH\u2083)\u2086]\u00b3\u207a', '[Cr(CN)\u2086]\u00b3\u207b'], { ymin: 0, ymax: 30, ticks: 4, dec: 0, vdec: 1, ylabel: '\u0394\u2092 (1000 cm\u207b\u00b9)', label: 'Bar chart of delta o for chromium(III) complexes: fluoride 15.2, water 17.4, ammonia 21.6, cyanide 26.6 thousand wavenumbers' });
  const figJT = (() => {
    let s = '';
    s += F.T(130, 20, 'regular octahedron', { s: 12, w: 700 }) + F.T(440, 20, 'tetragonal elongation', { s: 12, w: 700 });
    // left d9: eg degenerate at 58, t2g at 126
    s += F.L(100, 58, 126, 58, { w: 2.4 }) + el(106, 49, true) + el(112, 49, false) + F.L(134, 58, 160, 58, { w: 2.4 }) + el(147, 49, true);
    [0, 1, 2].forEach(i => { s += slot(88 + i * 30, 126, 2); });
    s += F.T(205, 62, 'eg (degenerate)', { s: 11, a: 'start' }) + F.T(205, 130, 't2g', { s: 11, a: 'start' });
    s += F.T(300, 98, '\u2192', { s: 30 });
    // right: dx2-y2 up at 44, dz2 at 72 paired; dxy up at 112, dxz dyz at 136 paired
    s += slot(420, 44, 1, 16) + F.T(446, 48, 'd(x\u00b2\u2212y\u00b2)', { s: 11, a: 'start' }) + slot(420, 72, 2, 16) + F.T(446, 76, 'd(z\u00b2)', { s: 11, a: 'start' });
    s += slot(420, 112, 2, 16) + F.T(446, 116, 'd(xy)', { s: 11, a: 'start' }) + slot(404, 134, 2, 8) + slot(436, 134, 2, 8) + F.T(450, 138, 'd(xz), d(yz)', { s: 11, a: 'start' });
    s += F.T(130, 172, 'd\u2079: eg\u00b3 gives unequal occupancy', { s: 11, f: F.MUT }) + F.T(440, 172, 'the lone hole sits in d(x\u00b2\u2212y\u00b2): net energy gain', { s: 11, f: F.MUT });
    return F.svg(640, 188, s, 'Jahn-Teller distortion of a d9 octahedral complex: the degenerate eg level splits so the filled dz2 drops and the singly occupied dx2-y2 rises');
  })();
  LT['i7.sp'] = {
    title: 'What controls the size of \u0394: ligands, metal and Jahn\u2013Teller',
    lead: 'Everything in crystal field theory depends on one number, \u0394. This lesson shows how to predict whether \u0394 is large or small from the ligand and the metal, and what happens when the electronic configuration itself makes a complex distort.',
    goals: ['Order common ligands in the spectrochemical series and explain the trend.', 'Predict how metal oxidation state, row and identity change \u0394.', 'Identify which d<sup>n</sup> octahedral ions show a strong Jahn\u2013Teller distortion.', 'Use \u0394 to choose high or low spin.'],
    body: [
      { t: 'h', x: 'The spectrochemical series' },
      { t: 'p', x: `Experimentally, ligands can be ranked by how much they split the d orbitals. The ranking is the same for almost every metal, which is why it is called a series. Ligands on the left give small splittings (weak field) and those on the right give large ones (strong field).${c(1)}` },
      { t: 'fig', svg: figSeries, cap: '<b>Figure 1.</b> The spectrochemical series (increasing \u0394). Two reminders: it is based on measurements, so memorize it (sources differ slightly on H<sub>2</sub>O versus oxalate, which are close); and it is a series of <i>ligands</i>, not of donor atoms alone (SCN<sup>\u2212</sup> is weak when S-bound, stronger when N-bound).' },
      { t: 'p', x: 'The order mixes two effects. Pure \u03c3 donation (electrostatics) explains why NH<sub>3</sub> beats H<sub>2</sub>O. But <b>\u03c0 bonding</b> matters too: \u03c0 <i>donors</i> (halides, OH<sup>\u2212</sup>) put electron density into the t<sub>2g</sub> orbitals and shrink \u0394, while \u03c0 <i>acceptors</i> (CN<sup>\u2212</sup>, CO, phosphines, bpy) pull electron density out of t<sub>2g</sub> into empty ligand orbitals, lowering t<sub>2g</sub> and increasing \u0394. This is why neutral CO, with almost no charge, is at the top of the series: it is a superb \u03c0 acceptor. CFT cannot explain this without bringing in ligand-field ideas.' },
      { t: 'fig', svg: figCr, cap: '<b>Figure 2.</b> \u0394<sub>o</sub> for Cr<sup>3+</sup> with four ligands: same metal and six ligands per complex, so the ligand alone controls the gap. Values are approximate literature numbers.' },
      { t: 'h', x: 'The metal matters too' },
      { t: 'ul', items: [
        '<b>Oxidation state:</b> \u0394 increases with charge. [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> has a larger \u0394 than [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> (about 14,000 versus 10,400 cm<sup>\u22121</sup>) because the more highly charged ion is smaller and pulls ligands closer.',
        '<b>Row in the periodic table:</b> \u0394 increases going down a group, by roughly 30 to 50% from 3d to 4d and a similar step again to 5d. The bigger 4d and 5d orbitals overlap the ligands better. Hence 4d and 5d complexes are nearly all low spin.',
        '<b>Identity of the metal</b> (for the same charge and row): \u0394 increases roughly Mn<sup>2+</sup> < Ni<sup>2+</sup> < Co<sup>2+</sup> < Fe<sup>2+</sup> < V<sup>2+</sup> < Fe<sup>3+</sup> < Co<sup>3+</sup> < Mn<sup>4+</sup>. Low-charge, first-row ions have the smallest splitting.',
        '<b>Geometry and number of ligands:</b> \u0394<sub>t</sub> \u2248 4/9 \u0394<sub>o</sub>, so tetrahedral complexes are high spin.'] },
      { t: 'call', k: 'Key idea', x: 'Large \u0394 = high-charge metal, 4d/5d row, strong-field (\u03c0-acceptor or strong \u03c3-donor) ligand. Small \u0394 = low-charge 3d metal with halide or water ligands. For d<sup>4</sup>\u2013d<sup>7</sup>, large \u0394 means low spin.' },
      { t: 'h', x: 'Jahn\u2013Teller distortion' },
      { t: 'p', x: `The Jahn\u2013Teller theorem says that a non-linear molecule in a spatially degenerate electronic state will distort to remove the degeneracy and lower its energy. For octahedral complexes this means that an <b>unevenly filled e<sub>g</sub> level</b> causes a large distortion, because e<sub>g</sub> orbitals point directly at the ligands. The classic case is d<sup>9</sup> (Cu<sup>2+</sup>): the configuration t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>3</sup> has two possible ways to place the hole, so the complex elongates along one axis, giving four short and two long bonds.${c(3)}` },
      { t: 'fig', svg: figJT, cap: '<b>Figure 3.</b> Elongation lowers d<sub>z\u00b2</sub> (two electrons) and raises d<sub>x\u00b2\u2212y\u00b2</sub> (one electron), a net gain because the lower orbital holds more electrons. t<sub>2g</sub> also splits (by a smaller amount), but it is full and gives no net change. The e<sub>g</sub> pair moves up and down by equal amounts, so the net stabilization is half the e<sub>g</sub> splitting.' },
      { t: 'tbl', head: ['Configuration', 'Which level is uneven?', 'Distortion'], rows: [
        ['high-spin d<sup>4</sup> (t<sub>2g</sub><sup>3</sup>e<sub>g</sub><sup>1</sup>), low-spin d<sup>7</sup> (t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>1</sup>), d<sup>9</sup> (t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>3</sup>)', 'e<sub>g</sub>', '<b>strong</b>'],
        ['d<sup>1</sup>, d<sup>2</sup>, low-spin d<sup>4</sup>, low-spin d<sup>5</sup>, high-spin d<sup>6</sup>, high-spin d<sup>7</sup>', 't<sub>2g</sub>', 'weak (usually hard to see)'],
        ['d<sup>3</sup>, high-spin d<sup>5</sup>, low-spin d<sup>6</sup>, d<sup>8</sup>, d<sup>10</sup>', 'none (symmetric)', 'none']] },
      { t: 'p', x: 'Jahn\u2013Teller distortion explains the irregular trend in the stability of Cu<sup>2+</sup> complexes, why Cr<sup>2+</sup> and Mn<sup>3+</sup> (high-spin d<sup>4</sup>) complexes are elongated, and why [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> acts as if it has only four close water molecules.' }
    ],
    ex: [
      { q: 'Which has the larger \u0394<sub>o</sub>: [Co(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> or [Rh(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>? Why?', steps: ['Same charge, same ligand, same group.', 'Rh is 4d, Co is 3d.'], a: 'The rhodium complex; \u0394 rises down a group because the 4d orbitals overlap the ligands more.' },
      { q: 'Predict whether [Fe(CN)<sub>6</sub>]<sup>3\u2212</sup> is high or low spin, and its number of unpaired electrons.', steps: ['Fe<sup>3+</sup> is d<sup>5</sup>. CN<sup>\u2212</sup> is a very strong-field ligand.', 'Low spin: t<sub>2g</sub><sup>5</sup>, one unpaired electron.'], a: 'Low spin, 1 unpaired electron (\u03bc about 1.7 to 2.4 BM).' },
      { q: 'Will [Ni(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> show a strong Jahn\u2013Teller distortion?', steps: ['Ni<sup>2+</sup> is d<sup>8</sup>: t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>2</sup>.', 'e<sub>g</sub> is evenly half-filled (one electron in each orbital).'], a: 'No: symmetric occupation, so a regular octahedron. (Cu<sup>2+</sup>, d<sup>9</sup>, would distort strongly.)' }
    ],
    mistakes: ['Assuming the series follows charge or electronegativity (F<sup>\u2212</sup> is weaker than H<sub>2</sub>O or NH<sub>3</sub> here; CO is neutral but strongest).', 'Forgetting that \u0394 grows with oxidation state: M<sup>3+</sup> > M<sup>2+</sup> for the same metal and ligand.', 'Predicting Jahn\u2013Teller distortion for any partly filled d shell. It is strong only for uneven e<sub>g</sub> occupation.', 'Treating high-spin and low-spin as properties of the ion alone instead of the ion plus its ligands.'],
    check: [
      { q: 'Put these in order of increasing \u0394<sub>o</sub>: CN<sup>\u2212</sup>, H<sub>2</sub>O, Cl<sup>\u2212</sup>, NH<sub>3</sub>.', a: 'Cl<sup>\u2212</sup> < H<sub>2</sub>O < NH<sub>3</sub> < CN<sup>\u2212</sup>.' },
      { q: 'Why are 5d metal complexes almost always low spin?', a: 'Their large 5d orbitals overlap the ligands strongly, so \u0394 is large and exceeds the pairing energy.' },
      { q: 'Which ion should be more distorted: high-spin Mn<sup>3+</sup> or high-spin Fe<sup>3+</sup>?', a: 'Mn<sup>3+</sup> (d<sup>4</sup>, uneven e<sub>g</sub>); Fe<sup>3+</sup> (high-spin d<sup>5</sup>) is symmetric.' }
    ],
    src: [OS, HSH, MFT]
  };

  /* ================= 3. Spectroscopy ================= */
  const figSpec = (() => {
    const x = nm => 50 + (nm - 350) * 1.4;
    let s = '';
    [[380, 450, '#7a4bb0'], [450, 495, '#2f5bb0'], [495, 570, '#3f9a5a'], [570, 590, '#d8c23a'], [590, 620, '#e0862e'], [620, 750, '#c83a2e']].forEach(([a, b, col]) => { s += `<rect x="${x(a)}" y="30" width="${x(b) - x(a)}" height="12" fill="${col}"/>`; });
    s += F.T(x(415), 24, 'violet', { s: 10 }) + F.T(x(560), 24, 'green', { s: 10 }) + F.T(x(685), 24, 'red', { s: 10 });
    s += F.L(50, 150, 600, 150, { w: 2 }) + F.L(50, 60, 50, 150, { w: 2 });
    [400, 500, 600, 700].forEach(n => { s += F.L(x(n), 150, x(n), 156, { w: 1.4 }) + F.T(x(n), 172, n, { s: 11 }); });
    s += F.T(325, 192, 'wavelength (nm)', { s: 11, f: F.MUT });
    // gaussian ~ 500 nm
    let d = 'M';
    for (let n = 380; n <= 720; n += 5) { const y = 150 - 80 * Math.exp(-Math.pow((n - 500) / 55, 2)) - 6 * Math.exp(-Math.pow((n - 400) / 40, 2)); d += (n === 380 ? '' : ' L') + x(n).toFixed(1) + ' ' + y.toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="${F.ACC2}" stroke-width="2.6"/>`;
    s += F.L(x(500), 70, x(500), 150, { c: F.MUT, w: 1, d: '3 3' }) + F.T(x(500) + 70, 70, '\u03bb max about 500 nm', { s: 11, w: 700, a: 'start' }) + F.T(x(500) + 70, 86, '\u0394\u2092 = 1/\u03bb \u2248 20,000 cm\u207b\u00b9', { s: 11, a: 'start' });
    s += F.T(560, 120, 'transmits violet and red:', { s: 11, f: F.MUT, a: 'start' }).replace('x="560"', 'x="440"') + F.T(440, 136, 'absorbs blue-green, looks purple', { s: 11, w: 700, a: 'start' });
    return F.svg(640, 204, s, 'Schematic absorption spectrum of the titanium(III) hexaaqua ion with a broad peak near 500 nanometres over a strip of spectrum colours; the ion transmits violet and red and looks purple');
  })();
  LT['i7.sc'] = {
    title: 'Colour and spectroscopy of complexes',
    lead: 'Many transition-metal complexes are coloured because the gap \u0394 between d orbitals falls in the visible range. A coloured solution absorbs one colour and shows you what is left. This lesson turns that statement into numbers and explains why some complexes are pale and others vivid.',
    goals: ['Convert between wavelength, wavenumber, energy and \u0394.', 'Predict the observed colour from the absorbed colour.', 'Apply the Laporte and spin selection rules to explain intensity.', 'Distinguish d\u2013d bands from charge-transfer bands.'],
    body: [
      { t: 'h', x: 'Absorbing a photon moves an electron from t<sub>2g</sub> to e<sub>g</sub>' },
      { t: 'p', x: `In an octahedral complex, a photon with energy equal to \u0394<sub>o</sub> can promote an electron from a t<sub>2g</sub> orbital to an e<sub>g</sub> orbital. Such a <b>d\u2013d transition</b> usually occurs at visible or near-UV wavelengths. The complex absorbs that colour, and your eye sees the rest.${c(1)}` },
      { t: 'eq', x: 'E = h\u03bd = hc \u00f7 \u03bb &nbsp;&nbsp;&nbsp; \u0394<sub>o</sub> (cm<sup>\u22121</sup>) = 10<sup>7</sup> \u00f7 \u03bb (nm) &nbsp;&nbsp;&nbsp; 1 cm<sup>\u22121</sup> = 0.01196 kJ/mol' },
      { t: 'p', x: 'Chemists quote \u0394 in wavenumbers (cm<sup>\u22121</sup>) because it is directly proportional to energy. A band at 500 nm is at 10<sup>7</sup>/500 = 20,000 cm<sup>\u22121</sup>, or 239 kJ/mol. Larger \u0394 means shorter absorbed wavelength.' },
      { t: 'fig', svg: figSpec, cap: '<b>Figure 1.</b> Idealised spectrum of [Ti(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> (d<sup>1</sup>), whose single t<sub>2g</sub>\u2192e<sub>g</sub> band is near 500 nm. The band is broad because the Jahn\u2013Teller-active excited state and molecular vibrations spread the absorption.' },
      { t: 'h', x: 'From absorbed to observed colour' },
      { t: 'p', x: 'The colour you see is roughly the <b>complement</b> of the colour absorbed (the opposite colour on a colour wheel). The table gives rough pairs.' },
      { t: 'tbl', head: ['Absorbed \u03bb (nm)', 'Absorbed colour', 'Observed colour'], rows: [
        ['400 to 430', 'violet', 'yellow-green'],
        ['430 to 480', 'blue', 'yellow to orange'],
        ['480 to 500', 'blue-green', 'red'],
        ['500 to 560', 'green', 'purple / magenta'],
        ['570 to 590', 'yellow', 'blue / violet'],
        ['590 to 620', 'orange', 'blue'],
        ['620 to 700', 'red', 'blue-green / cyan']] },
      { t: 'call', k: 'Example', x: '[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> absorbs in the red/orange (about 800 nm broad band) and appears pale blue. Add ammonia to make [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>: NH<sub>3</sub> is a stronger field, \u0394 increases, the band shifts to shorter wavelength (about 600 nm, orange), and the solution turns deep blue.' },
      { t: 'p', x: 'Using the idea backward gives qualitative \u0394 trends: stronger-field ligands shift the absorption to shorter wavelength (blue shift) and change the observed colour toward the other end of the spectrum.' },
      { t: 'h', x: 'Intensity: the selection rules' },
      { t: 'p', x: `Not every transition is equally likely. Two rules govern intensity.${c(3)} The intensity is measured by the molar absorptivity \u03b5 in the Beer\u2013Lambert law, A = \u03b5bc.` },
      { t: 'ul', items: [
        '<b>Spin rule (\u0394S = 0):</b> transitions that change the number of unpaired electrons are forbidden. High-spin d<sup>5</sup> ions (Mn<sup>2+</sup>, Fe<sup>3+</sup>) have no spin-allowed d\u2013d transition, so their complexes are very pale (\u03b5 below 1 M<sup>\u22121</sup>cm<sup>\u22121</sup>). [Mn(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> is almost colourless, faint pink.',
        '<b>Laporte rule:</b> in a molecule with a centre of inversion, transitions between orbitals of the same parity (g \u2192 g) are forbidden. d\u2013d transitions are g \u2192 g, so they are Laporte-forbidden in octahedral complexes. They appear weakly (\u03b5 about 1 to 100) because vibrations briefly break the inversion symmetry. Tetrahedral complexes have no inversion centre, so their d\u2013d bands are much stronger (\u03b5 about 100 to 1000), which is why [CoCl<sub>4</sub>]<sup>2\u2212</sup> is a vivid blue and [Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> only a pale pink.'] },
      { t: 'h', x: 'Charge-transfer bands' },
      { t: 'p', x: `When an electron moves between a ligand orbital and a metal orbital, the transition is called <b>charge transfer</b> (CT). Ligand-to-metal CT (LMCT) occurs for high oxidation states and electron-rich ligands, e.g. MnO<sub>4</sub><sup>\u2212</sup> (O to Mn<sup>7+</sup>, deep purple) and CrO<sub>4</sub><sup>2\u2212</sup> (yellow). Metal-to-ligand CT (MLCT) occurs for low oxidation states with \u03c0-acceptor ligands, e.g. [Ru(bpy)<sub>3</sub>]<sup>2+</sup> (orange-red). CT bands are Laporte- and spin-allowed, so they are intense (\u03b5 about 10<sup>3</sup> to 10<sup>5</sup>). MnO<sub>4</sub><sup>\u2212</sup> has no d electrons (d<sup>0</sup>) and so no d\u2013d band at all; its colour is entirely CT.` },
      { t: 'call', k: 'Watch out', x: 'A colourless complex is not proof of no d electrons (d<sup>1</sup>\u2013d<sup>9</sup> may absorb only in the UV or weakly), but d<sup>0</sup> and d<sup>10</sup> complexes cannot have d\u2013d bands. [Zn(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> (d<sup>10</sup>) and [Ti(H<sub>2</sub>O)<sub>6</sub>]<sup>4+</sup> (d<sup>0</sup>) are colourless.' }
    ],
    ex: [
      { q: 'A complex has its d\u2013d absorption maximum at 625 nm. Calculate \u0394<sub>o</sub> in cm<sup>\u22121</sup> and kJ/mol and predict the colour.', steps: ['\u0394<sub>o</sub> = 10<sup>7</sup> \u00f7 625 = 16,000 cm<sup>\u22121</sup>.', 'Energy: 16,000 \u00d7 0.01196 = 191 kJ/mol.', '625 nm is red; the complement is blue-green.'], a: '16,000 cm<sup>\u22121</sup> = 191 kJ/mol; the solution looks blue-green (cyan).' },
      { q: 'Why is [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> pale violet, much paler than [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>?', steps: ['Fe<sup>3+</sup> is high-spin d<sup>5</sup>.', 'Every d\u2013d transition would flip a spin, so it is spin-forbidden.'], a: 'Spin-forbidden d\u2013d bands are very weak. (The yellow-brown colour seen in Fe<sup>3+</sup> solutions is mostly from hydrolysed species and charge transfer.)' },
      { q: 'Why does MnO<sub>4</sub><sup>\u2212</sup> look intensely purple although Mn(VII) is d<sup>0</sup>?', steps: ['d<sup>0</sup> means no d\u2013d transition is possible.', 'An electron can still move from O lone pairs to empty Mn d orbitals.'], a: 'The colour comes from an allowed ligand-to-metal charge transfer band, which is thousands of times more intense than a d\u2013d band.' }
    ],
    mistakes: ['Saying the complex <i>is</i> the colour it absorbs; you see the complementary colour.', 'Forgetting that \u0394<sub>o</sub> in cm<sup>\u22121</sup> is 10<sup>7</sup>/\u03bb with \u03bb in nm.', 'Treating Laporte-forbidden as completely forbidden. It is weak, not absent, because of vibronic coupling.', 'Using d\u2013d reasoning for d<sup>0</sup> or d<sup>10</sup> complexes: any colour must come from charge transfer.'],
    check: [
      { q: 'Which has the more intense d\u2013d bands, an octahedral or a tetrahedral Co<sup>2+</sup> complex?', a: 'Tetrahedral: no inversion centre, so the Laporte restriction is relaxed.' },
      { q: 'What does the spin rule forbid?', a: 'Transitions that change the total spin (\u0394S \u2260 0), such as every d\u2013d transition of a high-spin d<sup>5</sup> ion.' },
      { q: 'A solution absorbs at 450 nm. What colour will it appear?', a: 'Yellow to orange (the complement of blue).' }
    ],
    src: [OS, HSH, MFT]
  };
})();
