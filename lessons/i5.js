/* Unit 5: Acids and Bases. Textbook lessons for Learn mode (Bronsted acids, Lewis acids and bases, hard-soft theory). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS141 = { c: 'OpenStax, Chemistry 2e, Section 14.1 "Br\u00f8nsted-Lowry Acids and Bases".', u: 'https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases' };
  const OS152 = { c: 'OpenStax, Chemistry 2e, Section 15.2 "Lewis Acids and Bases".', u: 'https://openstax.org/books/chemistry-2e/pages/15-2-lewis-acids-and-bases' };
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 6 (acid-base and donor-acceptor chemistry).' };
  const HSH = { c: 'Housecroft, C. E.; Sharpe, A. G. Inorganic Chemistry, 5th ed.; Pearson: Harlow, 2018; Chapter 7 (acids, bases and ions in aqueous solution).' };
  const PE63 = { c: 'Pearson, R. G. Hard and Soft Acids and Bases. J. Am. Chem. Soc. 1963, 85, 3533-3539.' };
  const PE88 = { c: 'Pearson, R. G. Absolute Electronegativity and Hardness: Application to Inorganic Chemistry. Inorg. Chem. 1988, 27, 734-740.' };

  const atom = (x, y, r, f, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || F.CARD}" stroke="${F.INK}" stroke-width="1.7"/>` + (t ? F.T(x, y + 4.5, t, { s: 11, w: 700 }) : '');
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${F.INK}"/>`;

  /* ================= 1. Bronsted acids ================= */
  const figScale = (() => {
    const x = v => 50 + (v + 10) * 27.5, y0 = 118;
    let s = F.L(40, y0, 610, y0, { w: 2.2 });
    for (let v = -10; v <= 10; v += 2) s += F.L(x(v), y0, x(v), y0 + 6, { w: 1.4 }) + F.T(x(v), y0 + 22, v < 0 ? '\u2212' + Math.abs(v) : v, { s: 11 });
    s += F.T(325, y0 + 86, 'pKa  (smaller = stronger acid)', { s: 12, f: F.MUT });
    // Pauling bands: pKa about 8 - 5p
    [[3, -7, 'p = 3'], [2, -2, 'p = 2'], [1, 3, 'p = 1'], [0, 8, 'p = 0']].forEach(([p, m, t]) => {
      s += F.R(x(m - 2.5), 40, 5 * 27.5, 90, { f: p % 2 ? F.SOFT : F.CARD, r: 0, w: 1 }).replace('<rect', '<rect opacity=".55"') + F.T(x(m), 54, t, { s: 12, w: 700 }) + F.T(x(m), 68, 'about ' + (m < 0 ? '\u2212' + Math.abs(m) : m), { s: 10, f: F.MUT });
    });
    [['HClO\u2084', -8, 0], ['H\u2082SO\u2084', -3, 1], ['HNO\u2083', -1.4, 0], ['HClO\u2082', 2.0, 1], ['H\u2083PO\u2084', 2.2, 0], ['HOCl', 7.5, 0], ['B(OH)\u2083', 9.2, 1]].forEach(([n, v, dn]) => {
      s += `<circle cx="${x(v)}" cy="${y0}" r="6" fill="${F.ACC2}" stroke="${F.INK}" stroke-width="1.5"/>` + F.L(x(v), y0 - (dn ? -6 : 6), x(v), dn ? y0 + 0 : y0 - 22, { c: F.MUT, w: 1 }) + (dn ? '' : F.T(x(v), y0 - 26, n, { s: 12, w: 700 }));
      if (dn) s += F.T(x(v), y0 + 62, n, { s: 12, w: 700 }) + F.L(x(v), y0 + 6, x(v), y0 + 50, { c: F.MUT, w: 1, d: '2 3' });
    });
    return F.svg(640, 230, s, 'A pKa scale from minus 10 to 10 showing oxoacids grouped by Pauling rule p equals 0, 1, 2, 3 with HOCl, boric acid, H3PO4, HClO2, HNO3, H2SO4 and HClO4');
  })();
  const figAq = F.bars([14.2, 11.4, 5.0], ['Na\u207a', 'Mg\u00b2\u207a', 'Al\u00b3\u207a'], { ymax: 16, ticks: 4, dec: 0, vdec: 1, sub: ['1+, 102 pm', '2+, 72 pm', '3+, 54 pm'], ylabel: 'pKa of [M(OH\u2082)\u2099]\u1d4f\u207a', label: 'Bar chart of aqua ion pKa: Na+ 14.2, Mg2+ 11.4, Al3+ 5.0, showing acidity rising with charge density' });
  const ox = (() => {
    const names = ['Na\u2082O', 'MgO', 'Al\u2082O\u2083', 'SiO\u2082', 'P\u2084O\u2081\u2080', 'SO\u2083', 'Cl\u2082O\u2087'], tags = ['strongly basic', 'basic', 'amphoteric', 'weakly acidic', 'acidic', 'strongly acidic', 'strongly acidic'];
    let s = '';
    names.forEach((n, i) => {
      const x = 14 + i * 88, f = i < 2 ? F.ACC : i === 2 ? F.SOFT : F.ACC2, op = i === 3 ? 0.4 : i < 2 ? (i ? 0.55 : 0.85) : i === 2 ? 1 : i === 4 ? 0.65 : 0.85;
      s += F.R(x, 36, 80, 56, { f, r: 6, w: 1.6 }).replace('<rect', `<rect fill-opacity="${op}"`).replace(`fill="${f}"`, `fill="${f}"`) + F.T(x + 40, 70, n, { s: 15, w: 700 }) + F.T(x + 40, 112, tags[i], { s: 10, f: F.MUT }) + F.T(x + 40, 28, 'Na Mg Al Si P S Cl'.split(' ')[i], { s: 11, f: F.MUT });
    });
    s += F.L(30, 138, 610, 138, { w: 2 }) + `<polygon points="610,138 600,133 600,143" fill="${F.INK}"/>` + F.T(60, 158, 'basic', { s: 12, w: 700, a: 'start' }) + F.T(580, 158, 'acidic', { s: 12, w: 700, a: 'end' }) + F.T(320, 158, 'oxide character as the element becomes more electronegative', { s: 11, f: F.MUT });
    return F.svg(640, 172, s, 'Row of period 3 oxides from strongly basic Na2O through amphoteric Al2O3 to strongly acidic Cl2O7');
  })();
  LT['i5.br'] = {
    title: 'Br\u00f8nsted acids: what makes an acid strong',
    lead: 'A Br\u00f8nsted acid is a proton donor, and its strength depends on how easily it lets go of H\u207a. Almost every trend in this lesson comes down to one question: after the proton leaves, how stable is what is left behind?',
    goals: ['Use Ka, pKa, pH and conjugate pairs fluently.', 'Explain strength trends for binary acids across a period and down a group.', 'Apply Pauling\'s rules to estimate the pKa of an oxoacid.', 'Explain why metal aqua ions are acidic and why oxides are acidic, basic or amphoteric.'],
    body: [
      { t: 'h', x: 'Proton transfer and conjugate pairs' },
      { t: 'p', x: `A Br\u00f8nsted acid donates a proton and a Br\u00f8nsted base accepts one. Every acid HA has a <b>conjugate base</b> A\u207b left after it loses H\u207a, and every base has a conjugate acid.${c(1)} The strength of an acid is measured by its equilibrium with water:` },
      { t: 'eq', x: 'HA + H<sub>2</sub>O \u21cc H<sub>3</sub>O<sup>+</sup> + A<sup>\u2212</sup> &nbsp;&nbsp; K<sub>a</sub> = [H<sub>3</sub>O<sup>+</sup>][A<sup>\u2212</sup>] \u00f7 [HA] &nbsp;&nbsp; pK<sub>a</sub> = \u2212log K<sub>a</sub>' },
      { t: 'p', x: `A stronger acid has a larger K<sub>a</sub> and a <i>smaller</i> pK<sub>a</sub>. An acid and its conjugate base are linked by K<sub>a</sub> \u00d7 K<sub>b</sub> = K<sub>w</sub> (10<sup>\u221214</sup> at 25 \u00b0C), so pK<sub>a</sub> + pK<sub>b</sub> = 14. The strongest acid that can exist in water is H<sub>3</sub>O<sup>+</sup>: anything stronger (HCl, HClO<sub>4</sub>) simply protonates water completely. This is the <b>levelling effect</b>.${c(1)}` },
      { t: 'call', k: 'Key idea', x: 'Strong acid = stable conjugate base. To compare acids, compare the stability of their conjugate bases: the more the negative charge is spread out or held by a more electronegative atom, the stronger the acid.' },
      { t: 'h', x: 'Binary acids HX' },
      { t: 'ul', items: [
        '<b>Across a period</b>, acidity rises with the electronegativity of X, because the conjugate base holds the negative charge better. Roughly: CH<sub>4</sub> (pK<sub>a</sub> about 50) < NH<sub>3</sub> (about 36) < H<sub>2</sub>O (15.7) < HF (3.2).',
        '<b>Down a group</b>, acidity rises even though electronegativity falls, because the H\u2013X bond gets longer and weaker: HF (H\u2013F 570 kJ/mol) is a weak acid, while HCl, HBr and HI (432, 366, 298 kJ/mol) are strong acids. Bond strength beats electronegativity here, and the large anion also spreads its charge over more volume.'] },
      { t: 'p', x: `The same two ideas (bond strength, charge stability) work for H<sub>2</sub>S being a stronger acid than H<sub>2</sub>O (pK<sub>a</sub> 7.0 against 15.7).${c(2)}` },
      { t: 'h', x: 'Oxoacids and Pauling\'s rules' },
      { t: 'p', x: `An oxoacid is written (HO)<sub>m</sub>EO<sub>p</sub>, with m OH groups and p extra \u201coxo\u201d oxygen atoms on the central atom E. Each oxo group pulls electron density away from E and delocalises the charge in the conjugate base. Pauling noticed the pattern, now called <b>Pauling's rules</b>:${c(2)}` },
      { t: 'ol', items: ['pK<sub>a</sub> \u2248 8 \u2212 5p. Each extra oxo group makes the acid stronger by about 5 pK<sub>a</sub> units.', 'Successive pK<sub>a</sub> values of a polyprotic acid rise by about 5 units each time (pK<sub>a1</sub>, pK<sub>a2</sub> = pK<sub>a1</sub> + 5, and so on).'] },
      { t: 'fig', svg: figScale, cap: '<b>Figure 1.</b> The pK<sub>a</sub> scale with oxoacids grouped by p. Here p is the number of oxygens not bonded to H. The shaded bands show Pauling\'s estimate 8 \u2212 5p (\u00b12.5). B(OH)<sub>3</sub> is really a Lewis acid (it adds OH<sup>\u2212</sup>), so it only roughly fits. The measured value for HClO<sub>4</sub> is somewhere from \u22128 to \u221210, since no solvent can measure such strong acids accurately.' },
      { t: 'tbl', head: ['p', 'Type', 'Examples (pK<sub>a</sub>)', 'Strength'], rows: [
        ['0', '(HO)<sub>m</sub>E', 'HOCl (7.5), B(OH)<sub>3</sub> (9.2), Si(OH)<sub>4</sub> (9.8)', 'weak'],
        ['1', '(HO)<sub>m</sub>EO', 'H<sub>3</sub>PO<sub>4</sub> (2.1), HNO<sub>2</sub> (3.3), H<sub>2</sub>SO<sub>3</sub> (1.8)', 'moderate'],
        ['2', '(HO)<sub>m</sub>EO<sub>2</sub>', 'H<sub>2</sub>SO<sub>4</sub> (\u22123), HNO<sub>3</sub> (\u22121.4), HClO<sub>3</sub> (\u22121)', 'strong'],
        ['3', 'HOEO<sub>3</sub>', 'HClO<sub>4</sub> (about \u22128 or lower)', 'very strong']] },
      { t: 'p', x: 'For phosphoric acid, O=P(OH)<sub>3</sub>, p = 1, so pK<sub>a1</sub> is estimated as 8 \u2212 5 = 3 (measured 2.1). The second and third steps are estimated at 8 and 13 (measured 7.2 and 12.4). Not exact, but within about one unit. Note that H<sub>3</sub>PO<sub>3</sub> and H<sub>3</sub>PO<sub>2</sub> contain P\u2013H bonds that do not ionise, so you must count only O\u2013H groups when you apply m.' },
      { t: 'h', x: 'Aqua ions: acids built from water' },
      { t: 'p', x: `A metal cation in water is surrounded by water molecules. The metal pulls electron density from the coordinated oxygen, which makes the O\u2013H bonds more polar, so the coordinated water can lose a proton:${c(2)}` },
      { t: 'eq', x: '[M(OH<sub>2</sub>)<sub>n</sub>]<sup>z+</sup> + H<sub>2</sub>O \u21cc [M(OH)(OH<sub>2</sub>)<sub>n\u22121</sub>]<sup>(z\u22121)+</sup> + H<sub>3</sub>O<sup>+</sup>' },
      { t: 'fig', svg: figAq, cap: '<b>Figure 2.</b> A lower pK<sub>a</sub> means a stronger acid, so acidity rises from left to right. The higher the charge and the smaller the ion, the more acidic its aqua ion. Radii are Shannon six-coordinate values. Aqueous Al<sup>3+</sup> is about as acidic as acetic acid.' },
      { t: 'p', x: 'Charge density (charge divided by radius) is a good first guide. Transition-metal ions are somewhat more acidic than their charge density suggests because of orbital covalency: Fe<sup>3+</sup> has pK<sub>a</sub> 2.2, more acidic than the smaller Al<sup>3+</sup>.' },
      { t: 'h', x: 'Oxides: basic, amphoteric or acidic' },
      { t: 'p', x: `Oxides of metals on the left of the table dissolve to give OH\u207b and are basic. Oxides of nonmetals dissolve to give oxoacids and are acidic. In between, <b>amphoteric</b> oxides (BeO, Al<sub>2</sub>O<sub>3</sub>, ZnO, SnO, PbO) dissolve in both acid and base.${c(2)} Within one element, a higher oxidation state is more acidic: CrO is basic, Cr<sub>2</sub>O<sub>3</sub> amphoteric, CrO<sub>3</sub> acidic.` },
      { t: 'fig', svg: ox, cap: '<b>Figure 3.</b> Oxide character across period 3. Basic oxides react with acids, acidic oxides with bases, and amphoteric oxides with both.' }
    ],
    ex: [
      { q: 'Rank HClO, HClO<sub>2</sub>, HClO<sub>3</sub> and HClO<sub>4</sub> from weakest to strongest and estimate each pK<sub>a</sub> with Pauling\'s rule.', steps: ['Write each as (HO)ClO<sub>p</sub>: p = 0, 1, 2, 3.', 'pK<sub>a</sub> \u2248 8 \u2212 5p: 8, 3, \u22122, \u22127.'], a: 'HClO < HClO<sub>2</sub> < HClO<sub>3</sub> < HClO<sub>4</sub>, with estimated pK<sub>a</sub> 8, 3, \u22122, \u22127 (measured 7.5, 2.0, about \u22121, below \u22128).' },
      { q: 'Calculate the pH of 0.10 M HF (K<sub>a</sub> = 6.8 \u00d7 10<sup>\u22124</sup>).', steps: ['Set up: K<sub>a</sub> = x\u00b2 \u00f7 (0.10 \u2212 x).', 'The 5% shortcut x \u2248 \u221a(K<sub>a</sub>C) = 8.2 \u00d7 10<sup>\u22123</sup> is 8% of 0.10, so it is not safe. Solve the quadratic: x\u00b2 + K<sub>a</sub>x \u2212 K<sub>a</sub>C = 0.', 'x = [\u2212K<sub>a</sub> + \u221a(K<sub>a</sub>\u00b2 + 4K<sub>a</sub>C)] \u00f7 2 = [\u22126.8 \u00d7 10<sup>\u22124</sup> + 0.0165] \u00f7 2 = 7.9 \u00d7 10<sup>\u22123</sup>.', 'pH = \u2212log(7.9 \u00d7 10<sup>\u22123</sup>).'], a: 'pH \u2248 2.10.' },
      { q: 'Which is more acidic in water, [Fe(OH<sub>2</sub>)<sub>6</sub>]<sup>3+</sup> or [Fe(OH<sub>2</sub>)<sub>6</sub>]<sup>2+</sup>? Why?', steps: ['Same metal, same ligands, different charge.', 'The higher charge on Fe<sup>3+</sup> (and its smaller radius) polarises the O\u2013H bonds more.'], a: 'The Fe<sup>3+</sup> complex (pK<sub>a</sub> about 2.2) is far more acidic than the Fe<sup>2+</sup> complex (about 9.5).' }
    ],
    mistakes: ['Saying a larger pK<sub>a</sub> means a stronger acid. It means weaker.', 'Using electronegativity alone to explain HF < HCl. Bond strength and anion size dominate down a group.', 'Counting O\u2013H groups wrongly: p counts only the oxygens that are not bonded to H (P\u2013H hydrogens do not ionise).', 'Treating pK<sub>a</sub> values below about \u22121.7 in water as meaningful. The levelling effect hides them.'],
    check: [
      { q: 'Why is HI a stronger acid than HF even though F is more electronegative?', a: 'The H\u2013I bond is much longer and weaker than H\u2013F (298 versus 570 kJ/mol), and I\u207b spreads its charge over a large volume, so loss of H\u207a is easy.' },
      { q: 'Estimate pK<sub>a1</sub> of H<sub>2</sub>SO<sub>4</sub> and pK<sub>a2</sub> using Pauling\'s rules.', a: 'H<sub>2</sub>SO<sub>4</sub> = (HO)<sub>2</sub>SO<sub>2</sub>, p = 2: pK<sub>a1</sub> \u2248 \u22122, pK<sub>a2</sub> \u2248 +3 (measured about \u22123 and 2.0).' },
      { q: 'Classify these oxides: Na<sub>2</sub>O, SO<sub>3</sub>, ZnO.', a: 'Na<sub>2</sub>O basic, SO<sub>3</sub> acidic, ZnO amphoteric.' }
    ],
    src: [OS141, HSH, MFT]
  };

  /* ================= 2. Lewis acids and bases ================= */
  const figAdd = F.svg(640, 190, F.defs +
    // BF3
    F.L(90, 90, 90, 44, { w: 2.6 }) + F.L(90, 90, 52, 114, { w: 2.6 }) + F.L(90, 90, 128, 114, { w: 2.6 }) + atom(90, 44, 11, F.CARD, 'F') + atom(52, 114, 11, F.CARD, 'F') + atom(128, 114, 11, F.CARD, 'F') + atom(90, 90, 13, F.ACC, 'B') +
    F.T(90, 160, 'BF\u2083 (Lewis acid)', { s: 12, w: 700 }) + F.T(90, 176, 'empty p orbital on B', { s: 10, f: F.MUT }) + F.T(176, 98, '+', { s: 26 }) +
    // NH3
    F.L(262, 90, 262, 90, { w: 1 }) + F.L(262, 90, 288, 54, { w: 2.6 }) + F.L(262, 90, 296, 110, { w: 2.6 }) + F.L(262, 90, 270, 128, { w: 2.6 }) + atom(288, 54, 9, F.CARD, 'H') + atom(296, 110, 9, F.CARD, 'H') + atom(270, 128, 9, F.CARD, 'H') + atom(262, 90, 13, F.ACC2, 'N') + dot(244, 83) + dot(244, 95) +
    F.T(262, 160, 'NH\u2083 (Lewis base)', { s: 12, w: 700 }) + F.T(262, 176, 'lone pair on N', { s: 10, f: F.MUT }) +
    `<path d="M240 84 Q 168 20 104 78" fill="none" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>` + F.T(172, 36, 'electron pair donated', { s: 10, f: F.MUT }) +
    F.T(352, 98, '\u2192', { s: 30 }) +
    // adduct
    F.L(450, 90, 530, 90, { c: F.ACC2, w: 4 }) + F.L(450, 90, 424, 60, { w: 2.6 }) + F.L(450, 90, 424, 120, { w: 2.6 }) + F.L(450, 90, 450, 138, { w: 2.6 }) + atom(424, 60, 11, F.CARD, 'F') + atom(424, 120, 11, F.CARD, 'F') + atom(450, 138, 11, F.CARD, 'F') + atom(450, 90, 13, F.ACC, 'B') + F.T(466, 80, '\u2212', { s: 12, w: 700 }) +
    F.L(530, 90, 558, 56, { w: 2.6 }) + F.L(530, 90, 562, 112, { w: 2.6 }) + F.L(530, 90, 540, 130, { w: 2.6 }) + atom(558, 56, 9, F.CARD, 'H') + atom(562, 112, 9, F.CARD, 'H') + atom(540, 130, 9, F.CARD, 'H') + atom(530, 90, 13, F.ACC2, 'N') +
    F.T(490, 160, 'F\u2083B\u2013NH\u2083 adduct', { s: 12, w: 700 }) + F.T(490, 176, 'new coordinate (dative) bond', { s: 10, f: F.MUT }),
    'A lone pair on ammonia nitrogen is donated into the empty orbital on boron in BF3 to form the F3B-NH3 adduct with a new coordinate bond');
  const figBX = F.svg(640, 150,
    [['BF\u2083', 70, 'strong \u03c0 donation from F', 'weakest acid'], ['BCl\u2083', 320, 'weaker \u03c0 donation', 'stronger acid'], ['BBr\u2083', 570, 'weakest \u03c0 donation', 'strongest acid']].map(m => F.R(m[1] - 56, 20, 112, 40, { f: F.CARD, r: 8, w: 1.8 }) + F.T(m[1], 47, m[0], { s: 16, w: 700 }) + F.T(m[1], 82, m[2], { s: 11, f: F.MUT }) + F.T(m[1], 100, m[3], { s: 11, w: 700 })).join('') +
    F.defs + F.L(130, 40, 250, 40, { w: 2 }) + `<polygon points="260,40 250,35 250,45" fill="${F.INK}"/>` + F.L(380, 40, 500, 40, { w: 2 }) + `<polygon points="510,40 500,35 500,45" fill="${F.INK}"/>` + F.T(320, 132, 'Lewis acidity toward a given base increases', { s: 12, f: F.MUT }),
    'BF3 BCl3 BBr3 in order of increasing Lewis acidity as pi donation from the halogen decreases');
  LT['i5.lw5'] = {
    title: 'Lewis acids and bases',
    lead: 'G. N. Lewis defined acids and bases by what electrons do, not by protons. This turns acid-base chemistry into the general story of how two species share an electron pair, and it covers coordination compounds, catalysis and organic reactions as well.',
    goals: ['Define Lewis acid, Lewis base and adduct and identify them in reactions.', 'Recognise the main classes of Lewis acid.', 'Predict relative adduct stability from electronic and steric factors.', 'Explain why BF<sub>3</sub> is a weaker Lewis acid than BCl<sub>3</sub>.'],
    body: [
      { t: 'h', x: 'The definition' },
      { t: 'p', x: `A <b>Lewis base</b> is an electron-pair <i>donor</i>. A <b>Lewis acid</b> is an electron-pair <i>acceptor</i>. They combine to make an <b>adduct</b>, joined by a <b>coordinate (dative) bond</b>, a covalent bond in which both electrons came from the base.${c(1)} The curved arrow in Figure 1 always starts at the electron pair and ends at the atom that receives it.` },
      { t: 'fig', svg: figAdd, cap: '<b>Figure 1.</b> The classic adduct. The boron in BF<sub>3</sub> has only six valence electrons and an empty p orbital, which accepts the lone pair from ammonia. Boron changes from planar (sp<sup>2</sup>) to tetrahedral (sp<sup>3</sup>) in the adduct.' },
      { t: 'p', x: `Every Br\u00f8nsted acid-base reaction is also a Lewis reaction: H\u207a is the Lewis acid and the base donates a pair to it. The Lewis idea is wider because it does not need H\u207a at all.${c(1)}` },
      { t: 'h', x: 'Kinds of Lewis acid' },
      { t: 'tbl', head: ['Kind', 'Why it accepts a pair', 'Examples'], rows: [
        ['small cations', 'positive charge and empty orbitals', 'H<sup>+</sup>, Li<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup>, Fe<sup>3+</sup>, all metal ions in complexes'],
        ['electron-deficient molecules', 'incomplete octet, empty p orbital', 'BF<sub>3</sub>, BCl<sub>3</sub>, AlCl<sub>3</sub>, GaCl<sub>3</sub>'],
        ['expanded-octet acceptors', 'central atom can take more than 8 electrons', 'SiF<sub>4</sub> + 2F<sup>\u2212</sup> \u2192 SiF<sub>6</sub><sup>2\u2212</sup>; PF<sub>5</sub>; SnCl<sub>4</sub>'],
        ['multiple-bonded molecules', 'an acceptor atom with a low-lying \u03c0* orbital', 'CO<sub>2</sub> (C accepts OH<sup>\u2212</sup>), SO<sub>2</sub>, SO<sub>3</sub>'],
        ['electron-poor carbocations', 'empty p orbital on carbon', 'CH<sub>3</sub><sup>+</sup>, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>']] },
      { t: 'p', x: 'Lewis bases are anything with an available lone pair or a \u03c0 bond: NH<sub>3</sub>, amines, phosphines (PR<sub>3</sub>), H<sub>2</sub>O, ethers, halide ions, CN<sup>\u2212</sup> and CO.' },
      { t: 'h', x: 'What decides the strength of an adduct?' },
      { t: 'ol', items: [
        '<b>Electronics.</b> A good acid has a low-lying empty orbital and a good base has a high-energy lone pair. More electronegative or more electron-withdrawing groups on a base reduce its donor strength.',
        '<b>Sterics.</b> Bulky groups near the donor or acceptor atom keep them apart. Toward the small proton, methylamines get more basic as methyl groups are added, but toward the bulky Lewis acid B(CH<sub>3</sub>)<sub>3</sub> trimethylamine forms a weaker adduct than dimethylamine. This steric clash is called B-strain.',
        '<b>Reorganisation.</b> The acid and base change shape on forming the bond (BF<sub>3</sub> goes from planar to pyramidal). Easy reorganisation helps.',
        '<b>Hardness match.</b> Hard acids prefer hard bases, soft prefer soft (next lesson).'] },
      { t: 'h', x: 'A surprising trend: BF\u2083 < BCl\u2083 < BBr\u2083' },
      { t: 'p', x: `Fluorine is the most electronegative element, so you would expect BF<sub>3</sub> to be the strongest acid of the boron trihalides. Experiment says the opposite: toward most bases the acidity is BF<sub>3</sub> < BCl<sub>3</sub> < BBr<sub>3</sub>.${c(2)} One explanation is <b>\u03c0 donation</b>: a filled fluorine 2p orbital overlaps well with boron's empty 2p orbital (both are 2p, similar size), partly filling the acceptor orbital and reducing the acidity. The larger Cl 3p and Br 4p orbitals overlap less well with the small B 2p, so there is less filling. A second factor is the energy needed to bend the BX<sub>3</sub> unit from planar to pyramidal when it forms an adduct. Neither explanation settles the question, which is still discussed. Use the experimental order.` },
      { t: 'fig', svg: figBX, cap: '<b>Figure 2.</b> Boron trihalide acidity. This is the experimental order; the \u03c0-donation story is the traditional explanation, and the energy cost of bending BX<sub>3</sub> to pyramidal also matters. Do not use electronegativity alone to predict Lewis acidity.' },
      { t: 'h', x: 'Frustrated Lewis pairs' },
      { t: 'p', x: `If both the acid and the base are very bulky (for example B(C<sub>6</sub>F<sub>5</sub>)<sub>3</sub> and P(<i>t</i>-Bu)<sub>3</sub>), they cannot reach each other to form an adduct. Such \u201cfrustrated\u201d pairs have a free acid and free base in solution, which together can split H<sub>2</sub> and do metal-free catalysis.` },
      { t: 'call', k: 'Watch out', x: 'Do not confuse a Lewis acid with a Br\u00f8nsted acid. BF<sub>3</sub> has no protons at all and is a strong Lewis acid. And do not read the arrow backwards: it starts at the lone pair.' }
    ],
    ex: [
      { q: 'Identify the Lewis acid and base: (a) Al<sup>3+</sup> + 6 H<sub>2</sub>O \u2192 [Al(OH<sub>2</sub>)<sub>6</sub>]<sup>3+</sup>; (b) CO<sub>2</sub> + OH<sup>\u2212</sup> \u2192 HCO<sub>3</sub><sup>\u2212</sup>; (c) SnCl<sub>4</sub> + 2 Cl<sup>\u2212</sup> \u2192 [SnCl<sub>6</sub>]<sup>2\u2212</sup>.', steps: ['Find the species that supplies a lone pair: that is the base.', 'The species that receives the pair and forms a new bond is the acid.'], a: '(a) acid Al<sup>3+</sup>, base H<sub>2</sub>O. (b) acid CO<sub>2</sub> (the carbon), base OH<sup>\u2212</sup>. (c) acid SnCl<sub>4</sub>, base Cl<sup>\u2212</sup>.' },
      { q: 'Which forms the more stable adduct with B(CH<sub>3</sub>)<sub>3</sub>: NH<sub>3</sub> or N(CH<sub>2</sub>CH<sub>3</sub>)<sub>3</sub> (triethylamine)?', steps: ['Triethylamine is the stronger base toward H<sup>+</sup>, which is small.', 'B(CH<sub>3</sub>)<sub>3</sub> is much larger, and three ethyl groups on N crowd it.'], a: 'NH<sub>3</sub>. Steric repulsion (B-strain) weakens the triethylamine adduct.' },
      { q: 'Explain why AlCl<sub>3</sub> exists as the dimer Al<sub>2</sub>Cl<sub>6</sub> in the gas phase.', steps: ['A monomer AlCl<sub>3</sub> has 6 electrons around Al and an empty p orbital.', 'A lone pair on Cl of another AlCl<sub>3</sub> can donate into it.'], a: 'Each Al acts as a Lewis acid toward a bridging Cl lone pair of the other, so every Al ends up with an octet and tetrahedral geometry.' }
    ],
    mistakes: ['Drawing the arrow from the acid to the base. It starts at the lone pair and points to the acceptor.', 'Predicting BF<sub>3</sub> is the strongest boron halide acid from electronegativity alone.', 'Forgetting steric effects when comparing the strength of related bases.', 'Assuming a Lewis acid must contain a proton.'],
    check: [
      { q: 'Is NH<sub>3</sub> a Lewis acid, a Lewis base, or both?', a: 'A Lewis base (the lone pair on N). It does not have a low-lying empty orbital to accept a pair.' },
      { q: 'What is the new bond called when a base donates both electrons?', a: 'A coordinate (dative) bond. Once formed it is the same as any other covalent bond.' },
      { q: 'What happens to the geometry of boron when BF<sub>3</sub> forms an adduct?', a: 'Planar trigonal (sp<sup>2</sup>) changes to tetrahedral (sp<sup>3</sup>).' }
    ],
    src: [OS152, MFT, HSH]
  };

  /* ================= 3. Hard-soft ================= */
  const cell = (x, y, w, h, ttl, lines, f) => F.R(x, y, w, h, { f: f || F.CARD, r: 6, w: 1.6 }) + F.T(x + w / 2, y + 20, ttl, { s: 13, w: 700 }) + lines.map((l, i) => F.T(x + w / 2, y + 40 + i * 17, l, { s: 11 })).join('');
  const figHS = F.svg(640, 250, F.defs +
    F.T(110, 18, 'Lewis acids', { s: 12, w: 700, f: F.MUT }) + F.T(110, 150, 'Lewis bases', { s: 12, w: 700, f: F.MUT }) +
    cell(14, 26, 196, 104, 'hard', ['H\u207a, Li\u207a, Na\u207a, Mg\u00b2\u207a, Ca\u00b2\u207a', 'Al\u00b3\u207a, Cr\u00b3\u207a, Fe\u00b3\u207a, Ti\u2074\u207a', 'BF\u2083, AlCl\u2083, CO\u2082'], F.ACC) .replace('<rect', '<rect fill-opacity=".35"') +
    cell(222, 26, 196, 104, 'borderline', ['Fe\u00b2\u207a, Co\u00b2\u207a, Ni\u00b2\u207a', 'Cu\u00b2\u207a, Zn\u00b2\u207a, Pb\u00b2\u207a', 'SO\u2082, B(CH\u2083)\u2083'], F.SOFT) +
    cell(430, 26, 196, 104, 'soft', ['Cu\u207a, Ag\u207a, Au\u207a, Hg\u00b2\u207a', 'Pd\u00b2\u207a, Pt\u00b2\u207a, Cd\u00b2\u207a', 'BH\u2083, I\u2082'], F.ACC2).replace('<rect', '<rect fill-opacity=".35"') +
    cell(14, 158, 196, 84, 'hard', ['F\u207b, OH\u207b, H\u2082O, O\u00b2\u207b, NH\u2083', 'CO\u2083\u00b2\u207b, SO\u2084\u00b2\u207b, Cl\u207b'], F.ACC).replace('<rect', '<rect fill-opacity=".35"') +
    cell(222, 158, 196, 84, 'borderline', ['Br\u207b, N\u2083\u207b, NO\u2082\u207b', 'pyridine, SCN\u207b (N end)'], F.SOFT) +
    cell(430, 158, 196, 84, 'soft', ['I\u207b, S\u00b2\u207b, R\u2082S, PR\u2083', 'CN\u207b, CO, H\u207b, SCN\u207b (S end)'], F.ACC2).replace('<rect', '<rect fill-opacity=".35"'),
    'Grid of hard, borderline and soft Lewis acids and bases with examples');
  const figHard = F.bars([7.0, 4.7, 4.2, 3.7], ['F\u207b', 'Cl\u207b', 'Br\u207b', 'I\u207b'], { ymax: 8, ticks: 4, dec: 0, vdec: 1, sub: ['hardest', '', '', 'softest'], ylabel: 'absolute hardness \u03b7 (eV)', label: 'Bar chart of absolute hardness: F- 7.0, Cl- 4.7, Br- 4.2 and I- 3.7 electron volts' });
  const swap = F.svg(640, 190, F.defs +
    F.R(20, 22, 110, 44, { f: F.ACC, r: 8 }).replace('<rect', '<rect fill-opacity=".35"') + F.T(75, 42, 'Li\u207a', { s: 15, w: 700 }) + F.T(75, 58, 'small, hard', { s: 10, f: F.MUT }) +
    F.R(150, 22, 110, 44, { f: F.ACC2, r: 8 }).replace('<rect', '<rect fill-opacity=".35"') + F.T(205, 42, 'I\u207b', { s: 15, w: 700 }) + F.T(205, 58, 'large, soft', { s: 10, f: F.MUT }) +
    F.R(20, 110, 110, 44, { f: F.ACC2, r: 8 }).replace('<rect', '<rect fill-opacity=".35"') + F.T(75, 130, 'Cs\u207a', { s: 15, w: 700 }) + F.T(75, 146, 'large, relatively soft', { s: 10, f: F.MUT }) +
    F.R(150, 110, 110, 44, { f: F.ACC, r: 8 }).replace('<rect', '<rect fill-opacity=".35"') + F.T(205, 130, 'F\u207b', { s: 15, w: 700 }) + F.T(205, 146, 'small, hard', { s: 10, f: F.MUT }) +
    F.T(140, 92, 'LiI + CsF', { s: 13, w: 700 }) + F.T(330, 92, '\u2192', { s: 36 }) + F.T(330, 120, 'favoured', { s: 11, f: F.MUT }) +
    F.R(390, 22, 230, 44, { f: F.ACC, r: 8 }).replace('<rect', '<rect fill-opacity=".35"') + F.T(505, 42, 'LiF', { s: 15, w: 700 }) + F.T(505, 58, 'hard\u2013hard: ionic, high lattice energy', { s: 10, f: F.MUT }) +
    F.R(390, 110, 230, 44, { f: F.ACC2, r: 8 }).replace('<rect', '<rect fill-opacity=".35"') + F.T(505, 130, 'CsI', { s: 15, w: 700 }) + F.T(505, 146, 'soft\u2013soft: polarisable, good overlap', { s: 10, f: F.MUT }) +
    F.T(505, 92, 'LiF + CsI', { s: 13, w: 700 }),
    'Metathesis LiI plus CsF goes to LiF plus CsI because hard pairs with hard and soft with soft');
  LT['i5.hs'] = {
    title: 'Hard and soft acids and bases (HSAB)',
    lead: 'Strength alone cannot explain which acid prefers which base. Ralph Pearson added a second property, hardness, and one short rule: <b>hard likes hard, soft likes soft</b>. It organises an enormous amount of inorganic chemistry, from why minerals occur where they do to which end of a ligand binds a metal.',
    goals: ['Define hard and soft in terms of size, charge and polarisability.', 'Classify common acids and bases.', 'Use HSAB to predict the direction of a metathesis reaction and the binding mode of an ambidentate ligand.', 'Explain why metals appear in nature as oxides or sulfides.'],
    body: [
      { t: 'h', x: 'What hard and soft mean' },
      { t: 'p', x: `<b>Hard</b> species are small, highly charged and not easily distorted (low polarisability). Their frontier orbitals are far apart in energy. <b>Soft</b> species are large, have low charge and are easily distorted (high polarisability), and their frontier orbitals lie close together.${c(1)} Pearson later made this quantitative with the <b>absolute hardness</b> \u03b7 = (IE \u2212 EA) \u00f7 2, half the gap between ionization energy and electron affinity.${c(2)}` },
      { t: 'fig', svg: figHS, cap: `<b>Figure 1.</b> A working classification. Borderline species do not follow the rule strongly. Classification is based on Pearson's lists.${c(1)}` },
      { t: 'p', x: 'Look at the pattern in the table. Hard acids are small, high-charge cations (Al<sup>3+</sup>, Ti<sup>4+</sup>, Mg<sup>2+</sup>) and hard bases are small, electronegative donors, mainly O and F. Soft acids are large, low-charge, heavy-metal cations at the right of the d-block (Cu<sup>+</sup>, Ag<sup>+</sup>, Hg<sup>2+</sup>, Pt<sup>2+</sup>), and soft bases have large, polarisable donor atoms (I<sup>\u2212</sup>, S, P).' },
      { t: 'fig', svg: figHard, cap: `<b>Figure 2.</b> Absolute hardness of the halide ions (eV, rounded). Hardness drops sharply from F\u207b to Cl\u207b and then more gently as the ion gets larger.${c(2)}` },
      { t: 'h', x: 'The rule and why it works' },
      { t: 'p', x: `The HSAB principle says: <i>hard acids bind preferentially to hard bases, and soft acids to soft bases.</i> The product of a hard\u2013hard pair is held mainly by electrostatic attraction (ionic bonding). A soft\u2013soft pair is held mainly by orbital overlap (covalent bonding), which works best between large, diffuse, similarly-energetic orbitals.${c(1)} The rule is a qualitative guide for equilibria, not a calculation.` },
      { t: 'h', x: 'Metathesis: predicting the direction' },
      { t: 'p', x: 'In a double exchange AB + CD \u21cc AD + CB, the side where hard pairs with hard and soft with soft is favoured. The LiI + CsF example is standard:' },
      { t: 'fig', svg: swap, cap: '<b>Figure 3.</b> LiI + CsF \u2192 LiF + CsI. Li<sup>+</sup> (small, hard) pairs with F<sup>\u2212</sup> (small, hard), leaving the large, relatively soft Cs<sup>+</sup> to pair with large soft I<sup>\u2212</sup>. (Size matching and lattice energy also favour this side.)' },
      { t: 'h', x: 'Where HSAB appears' },
      { t: 'ul', items: [
        '<b>Geochemistry.</b> Hard metals (Mg, Ca, Al, Ti) occur as oxides, carbonates and silicates, with hard O-donor anions: MgCO<sub>3</sub>, Al<sub>2</sub>O<sub>3</sub>, CaSiO<sub>3</sub>. Soft and borderline metals (Cu, Ag, Hg, Cd, Pb, Zn) occur as sulfides: HgS (cinnabar), PbS (galena), ZnS (sphalerite), Cu<sub>2</sub>S. This is the Goldschmidt lithophile versus chalcophile classification.',
        '<b>Ambidentate ligands.</b> Thiocyanate, SCN<sup>\u2212</sup>, can bind through N (hard end) or S (soft end). Hard Cr<sup>3+</sup> and Fe<sup>3+</sup> give M\u2013NCS complexes; soft Pt<sup>2+</sup>, Pd<sup>2+</sup> and Hg<sup>2+</sup> give M\u2013SCN.',
        '<b>Toxicity and chelation.</b> Soft Hg<sup>2+</sup> and Cd<sup>2+</sup> bind the soft thiolate sulfur in proteins; soft S-donor chelators can pull them out.',
        '<b>Solubility.</b> AgF dissolves in water but AgI does not, even though Ag\u207a is the same: the soft\u2013soft Ag\u2013I pairing gives a much more covalent, less soluble solid.'] },
      { t: 'call', k: 'Watch out', x: 'Hard does not mean strong. Hardness is about the <i>type</i> of interaction, not how large the bond energy is. Also, HSAB works for comparing partners for the same species; the rule is a trend, and a few real compounds break it.' }
    ],
    ex: [
      { q: 'Predict the direction: AgF + LiI \u21cc AgI + LiF?', steps: ['Classify: Ag<sup>+</sup> soft, I<sup>\u2212</sup> soft; Li<sup>+</sup> hard, F<sup>\u2212</sup> hard.', 'The right side pairs soft\u2013soft (AgI) and hard\u2013hard (LiF).'], a: 'Favoured to the right: the AgI + LiF side. (Indeed AgI is very insoluble.)' },
      { q: 'Through which atom does SCN<sup>\u2212</sup> bind to Pd<sup>2+</sup>? To Al<sup>3+</sup>?', steps: ['Pd<sup>2+</sup> is a soft acid, and S is the soft donor atom.', 'Al<sup>3+</sup> is a hard acid, and N is the harder donor atom.'], a: 'Pd<sup>2+</sup>: S-bound (thiocyanato-S). Al<sup>3+</sup>: N-bound (isothiocyanato).' },
      { q: 'Why is mercury found as HgS and aluminium as Al<sub>2</sub>O<sub>3</sub> (bauxite)?', steps: ['Hg<sup>2+</sup> is soft and S<sup>2\u2212</sup> is soft.', 'Al<sup>3+</sup> is hard and O<sup>2\u2212</sup> is hard.'], a: 'Soft Hg<sup>2+</sup> pairs with soft S<sup>2\u2212</sup>; hard Al<sup>3+</sup> with hard O<sup>2\u2212</sup>.' }
    ],
    mistakes: ['Equating hard with strong or soft with weak.', 'Applying HSAB to a single species without a comparison. It only ranks partners.', 'Forgetting that charge and size both matter: a large cation with a high charge can still be hard.', 'Ignoring borderline species, where the rule is weak.'],
    check: [
      { q: 'What properties make an ion soft?', a: 'Large size, low charge and high polarisability (frontier orbitals close in energy).' },
      { q: 'Which is the softer base, F<sup>\u2212</sup> or I<sup>\u2212</sup>?', a: 'I<sup>\u2212</sup>. It is larger and more polarisable (\u03b7 about 3.7 eV versus 7.0 eV).' },
      { q: 'Why does Cu occur mostly as sulfide ores, while Ca occurs as carbonate?', a: 'Cu<sup>+</sup> and Cu<sup>2+</sup> are soft or borderline and pair with S<sup>2\u2212</sup>; Ca<sup>2+</sup> is hard and pairs with the hard O-donor carbonate.' }
    ],
    src: [PE63, PE88, MFT]
  };
})();
