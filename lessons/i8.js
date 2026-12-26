/* Unit 8: Reactions of Coordination Complexes. Textbook lessons for Learn mode (lability and mechanism, trans effect, electron transfer). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 12 (coordination chemistry: reactions and mechanisms).' };
  const HM = { c: 'Helm, L.; Merbach, A. E. Inorganic and Bioinorganic Solvent Exchange Mechanisms. Chem. Rev. 2005, 105, 1923-1959.' };
  const TA = { c: 'Taube, H. Rates and Mechanisms of Substitution in Inorganic Complexes in Solution. Chem. Rev. 1952, 50, 69-126.' };
  const BP = { c: 'Basolo, F.; Pearson, R. G. Mechanisms of Inorganic Reactions, 2nd ed.; Wiley: New York, 1967.' };
  const MA = { c: 'Marcus, R. A. Electron Transfer Reactions in Chemistry: Theory and Experiment (Nobel lecture). Angew. Chem. Int. Ed. Engl. 1993, 32, 1111-1121.' };
  const TB = { c: 'Taube, H. Electron Transfer between Metal Complexes: Retrospective (Nobel lecture). Science 1984, 226, 1028-1036.' };

  const lig = (x, y, t, f) => `<circle cx="${x}" cy="${y}" r="11" fill="${f || F.CARD}" stroke="${F.INK}" stroke-width="1.6"/>` + F.T(x, y + 4, t, { s: 10, w: 700 });
  const mc = (x, y, t, f) => `<circle cx="${x}" cy="${y}" r="13" fill="${f || F.ACC}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(x, y + 4.5, t || 'Pt', { s: 10, w: 700 });
  /* square planar: labs = [top, right, bottom, left] */
  const sq = (cx, cy, labs, central) => {
    const p = [[0, -34], [34, 0], [0, 34], [-34, 0]];
    let o = '';
    p.forEach(q => { o += F.L(cx, cy, cx + q[0], cy + q[1], { w: 2 }); });
    p.forEach((q, i) => { o += lig(cx + q[0], cy + q[1], labs[i], labs[i] === 'Cl' ? F.SOFT : F.CARD); });
    return o + mc(cx, cy, central);
  };
  const arrow = (x1, y, x2, t) => F.L(x1, y, x2, y, { w: 2 }) + `<polygon points="${x2 + 6},${y} ${x2 - 3},${y - 4.5} ${x2 - 3},${y + 4.5}" fill="${F.INK}"/>` + (t ? F.T((x1 + x2) / 2, y - 8, t, { s: 10, f: F.MUT }) : '');

  /* ================= 1. Lability and mechanism ================= */
  const prof = (x0, kind) => {
    // energy profile in a 190 x 110 box at x0, y 20..130
    const X = v => x0 + v * 190, Y = v => 130 - v * 95;
    let pts;
    if (kind === 'A') pts = [[0, .35], [.15, .35], [.3, .85], [.5, .58], [.7, .8], [.85, .2], [1, .2]];
    else if (kind === 'D') pts = [[0, .3], [.12, .3], [.28, .8], [.5, .55], [.72, .75], [.88, .15], [1, .15]];
    else pts = [[0, .3], [.2, .3], [.5, .85], [.8, .15], [1, .15]];
    let d = 'M' + X(pts[0][0]) + ' ' + Y(pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = pts[i - 1], [e, f] = pts[i], mx = (a + e) / 2;
      d += ` C${X(mx)} ${Y(b)} ${X(mx)} ${Y(f)} ${X(e)} ${Y(f)}`;
    }
    return `<path d="${d}" fill="none" stroke="${F.ACC2}" stroke-width="2.6"/>` + F.L(x0, 134, x0 + 190, 134, { w: 1.6 }) + F.L(x0, 134, x0, 22, { w: 1.6 }) + F.L(x0, Y(pts[0][1]), x0 + 190, Y(pts[0][1]), { c: F.MUT, w: 1, d: '3 3' }) + F.T(x0 + 6, 32, 'Energy', { s: 10, f: F.MUT, a: 'start' }) + F.T(x0 + 186, 128, 'progress', { s: 10, f: F.MUT, a: 'end' });
  };
  const figMech = F.svg(640, 214,
    prof(18, 'D') + prof(226, 'I') + prof(434, 'A') +
    F.T(113, 16, 'Dissociative (D)', { s: 13, w: 700 }) + F.T(321, 16, 'Interchange (I)', { s: 13, w: 700 }) + F.T(529, 16, 'Associative (A)', { s: 13, w: 700 }) +
    F.T(113, 152, 'ML\u2086 \u2192 ML\u2085 + L', { s: 11 }) + F.T(113, 168, 'five-coordinate intermediate', { s: 10, f: F.MUT }) + F.T(113, 184, 'rate independent of entering Y', { s: 10, f: F.MUT }) +
    F.T(321, 152, 'one concerted step', { s: 11 }) + F.T(321, 168, 'M\u2013L breaking and M\u2013Y forming overlap', { s: 10, f: F.MUT }) + F.T(321, 184, 'Id or Ia by which dominates', { s: 10, f: F.MUT }) +
    F.T(529, 152, 'ML\u2086 + Y \u2192 ML\u2086Y', { s: 11 }) + F.T(529, 168, 'seven-coordinate intermediate', { s: 10, f: F.MUT }) + F.T(529, 184, 'rate depends on entering Y', { s: 10, f: F.MUT }) +
    F.T(320, 206, 'dashed line = reactant energy; the intermediate sits above it', { s: 10, f: F.MUT }),
    'Energy profiles for dissociative, interchange and associative substitution: D and A have an intermediate well, I has a single barrier');
  LT['i8.lb'] = {
    title: 'Lability and substitution mechanisms',
    lead: 'Thermodynamics tells you whether a ligand substitution can happen. Kinetics tells you whether it will happen in your lifetime. Some complexes exchange ligands in a microsecond; others take days. This lesson explains which is which from the d-electron count, and the three pathways by which substitution occurs.',
    goals: ['Define labile and inert and distinguish them from stable and unstable.', 'Predict lability for any octahedral d<sup>n</sup> complex.', 'Describe the D, A and I mechanisms and their rate laws.', 'Explain why square-planar d<sup>8</sup> complexes react associatively.'],
    body: [
      { t: 'h', x: 'Labile versus inert: a kinetic idea' },
      { t: 'p', x: `Henry Taube proposed a simple split. A complex that exchanges ligands within about a minute at room temperature (0.1 M, 25 \u00b0C) is <b>labile</b>; one that takes longer is <b>inert</b>.${c(3)} This is entirely about <b>rate</b>. <b>Stable</b> and <b>unstable</b> describe thermodynamics (equilibrium constant). [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> is thermodynamically unstable in acid (it should convert to [Co(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> and NH<sub>4</sub><sup>+</sup>), yet it sits in acidic solution for days because it is inert.` },
      { t: 'p', x: `The range is huge. The rate constants for exchange of a water molecule in [M(OH<sub>2</sub>)<sub>6</sub>]<sup>n+</sup> go from about 10<sup>\u221210</sup> s<sup>\u22121</sup> for Ir<sup>3+</sup> to about 10<sup>9</sup> s<sup>\u22121</sup> for Cu<sup>2+</sup>, a span of nearly twenty orders of magnitude.${c(2)}` },
      { t: 'tbl', head: ['Aqua ion', 'd count (spin)', 'k (water exchange, s<sup>\u22121</sup>), approx.', 'Class'], rows: [
        ['[Ir(OH<sub>2</sub>)<sub>6</sub>]<sup>3+</sup>', 'd<sup>6</sup> low spin (5d)', '10<sup>\u221210</sup>', 'very inert'],
        ['[Rh(OH<sub>2</sub>)<sub>6</sub>]<sup>3+</sup>', 'd<sup>6</sup> low spin (4d)', '10<sup>\u22128</sup>', 'inert'],
        ['[Cr(OH<sub>2</sub>)<sub>6</sub>]<sup>3+</sup>', 'd<sup>3</sup>', '10<sup>\u22126</sup>', 'inert'],
        ['[Ni(OH<sub>2</sub>)<sub>6</sub>]<sup>2+</sup>', 'd<sup>8</sup>', '10<sup>4</sup>', 'labile, but among the slowest (d<sup>8</sup> is moderately slow)'],
        ['[Fe(OH<sub>2</sub>)<sub>6</sub>]<sup>2+</sup>', 'd<sup>6</sup> high spin', '10<sup>6</sup>', 'labile'],
        ['[Mn(OH<sub>2</sub>)<sub>6</sub>]<sup>2+</sup>', 'd<sup>5</sup> high spin', '10<sup>7</sup>', 'labile'],
        ['[Cu(OH<sub>2</sub>)<sub>6</sub>]<sup>2+</sup>', 'd<sup>9</sup> (Jahn\u2013Teller)', 'about 10<sup>9</sup>', 'very labile']] },
      { t: 'h', x: 'Why d electrons control the rate' },
      { t: 'p', x: `To substitute, a complex must pass through a transition state with a different geometry (five-coordinate square pyramid for dissociation, seven-coordinate pentagonal bipyramid for association). The d electrons are arranged in the best possible way in the octahedron, and in the transition state they are arranged less well. The energy lost is the <b>crystal field activation energy</b> (CFAE): the difference between the CFSE of the octahedron and that of the transition state.${c(1)}` },
      { t: 'ul', items: [
        '<b>Large CFAE gives an inert complex.</b> This is true for d<sup>3</sup> (t<sub>2g</sub><sup>3</sup>), and low-spin d<sup>4</sup>, d<sup>5</sup> and d<sup>6</sup> (t<sub>2g</sub> full or nearly full, e<sub>g</sub> empty).',
        '<b>Small or zero CFAE gives a labile complex:</b> d<sup>0</sup>, d<sup>1</sup>, d<sup>2</sup>, high-spin d<sup>4</sup> to d<sup>7</sup>, d<sup>9</sup>, d<sup>10</sup>. Electrons in the antibonding e<sub>g</sub> level weaken the metal\u2013ligand bonds directly, which helps them leave.',
        'Weak bonds also matter: Jahn\u2013Teller-distorted d<sup>9</sup> has two long, weak axial bonds; very high exchange rates for Cu<sup>2+</sup> follow.'] },
      { t: 'call', k: 'Key idea', x: 'Inert octahedral: d<sup>3</sup> and low-spin d<sup>4</sup>\u2013d<sup>6</sup>. Everything else is labile (d<sup>8</sup> is in between and moderately slow). Co<sup>3+</sup> and Cr<sup>3+</sup> complexes are the classic inert ones, which is why Werner could isolate their isomers and why Co(III) is used in mechanistic studies. Co<sup>2+</sup> (high-spin d<sup>7</sup>) is labile.' },
      { t: 'h', x: 'Three pathways for substitution' },
      { t: 'p', x: `Substituting L by Y in ML<sub>5</sub>X (X leaves) can proceed in three ways, shown as energy profiles below.${c(1)}` },
      { t: 'fig', svg: figMech, cap: '<b>Figure 1.</b> D and A have a real intermediate (a dip between two barriers); I has no intermediate. Most octahedral substitution is interchange: I<sub>d</sub> if bond breaking is more advanced in the transition state, I<sub>a</sub> if bond making is.' },
      { t: 'ul', items: [
        '<b>Dissociative (D):</b> the leaving group departs first, giving a lower-coordinate intermediate, which then picks up Y. Rate = k[ML<sub>5</sub>X], zero order in Y when the intermediate is long-lived enough to be trapped.',
        '<b>Associative (A):</b> Y bonds first, giving a higher-coordinate intermediate, then X leaves. Rate = k[ML<sub>5</sub>X][Y].',
        '<b>Interchange (I):</b> a single step in which Y enters while X leaves, starting from an outer-sphere encounter complex. The rate depends only weakly on Y for I<sub>d</sub> and more strongly for I<sub>a</sub>.'] },
      { t: 'p', x: 'Octahedral complexes are crowded around the metal (the 18-electron count is a guide for organometallics, not for aqua or halide complexes), so they prefer dissociative or I<sub>d</sub> pathways. The water exchange of first-row M<sup>2+</sup> aqua ions is I<sub>d</sub>, and its rate follows the metal\u2013water bond strength. Evidence: the rate of aquation of [Co(NH<sub>3</sub>)<sub>5</sub>X]<sup>2+</sup> depends strongly on the leaving group X (bond breaking matters) but hardly on the entering nucleophile.' },
      { t: 'h', x: 'Base hydrolysis: the conjugate-base mechanism' },
      { t: 'p', x: `Surprisingly, [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup> reacts with hydroxide far faster than it aquates (by orders of magnitude), and the rate is first order in both complex and OH<sup>\u2212</sup>. That looks associative, but the explanation is the <b>S<sub>N</sub>1CB</b> (conjugate base) mechanism: OH<sup>\u2212</sup> removes a proton from a coordinated NH<sub>3</sub>, giving the amido complex [Co(NH<sub>3</sub>)<sub>4</sub>(NH<sub>2</sub>)Cl]<sup>+</sup>. The amide is a strong \u03c0 donor, which pushes electron density onto the metal and ejects Cl<sup>\u2212</sup> quickly (dissociatively), leaving a five-coordinate intermediate that picks up water.${c(4)} It only works if the complex has N\u2013H protons, so [Co(CN)<sub>6</sub>]<sup>3\u2212</sup> and similar complexes without N\u2013H groups do not show it.` },
      { t: 'h', x: 'Square-planar complexes: associative' },
      { t: 'p', x: `Square-planar d<sup>8</sup> complexes of Pt<sup>2+</sup>, Pd<sup>2+</sup>, Au<sup>3+</sup> and Ni<sup>2+</sup> (with strong-field ligands) have 16 valence electrons and an open site above and below the plane, so an incoming ligand can approach without being blocked. They react by <b>associative</b> pathways through a five-coordinate (trigonal-bipyramidal) transition state or intermediate.${c(1)} The observed rate law has two terms:` },
      { t: 'eq', x: 'rate = ( k<sub>1</sub> + k<sub>2</sub>[Y] ) [complex]' },
      { t: 'p', x: 'The k<sub>2</sub> term is direct attack by Y. The k<sub>1</sub> term is a solvent path: water attacks first, then Y replaces water in a fast step. Pt(II) is slow enough (strong ligand-field stabilization of d<sup>8</sup>) to study by ordinary kinetics, which is why platinum complexes gave us the trans effect (next lesson).' },
      { t: 'call', k: 'Watch out', x: 'Do not call a complex \u201cstable\u201d when you mean inert. Also, 18-electron octahedral complexes cannot react by a pure associative pathway without exceeding 18 electrons, so be careful: the evidence for \u201cassociative\u201d in octahedral chemistry is usually I<sub>a</sub>, not A.' }
    ],
    ex: [
      { q: 'Which substitutes ligands faster: [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> or [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>?', steps: ['Cr<sup>3+</sup> is d<sup>3</sup>: t<sub>2g</sub><sup>3</sup>, large CFAE, inert.', 'Cr<sup>2+</sup> is high-spin d<sup>4</sup> (t<sub>2g</sub><sup>3</sup>e<sub>g</sub><sup>1</sup>): Jahn\u2013Teller distorted, e<sub>g</sub> electron, labile.'], a: '[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> by many orders of magnitude (water exchange about 10<sup>8</sup> s<sup>\u22121</sup> versus about 10<sup>\u22126</sup> s<sup>\u22121</sup>).' },
      { q: 'The rate law for substituting Cl<sup>\u2212</sup> in [PtCl<sub>4</sub>]<sup>2\u2212</sup> by NH<sub>3</sub> is rate = (k<sub>1</sub> + k<sub>2</sub>[NH<sub>3</sub>])[PtCl<sub>4</sub><sup>2\u2212</sup>]. What does this say about the mechanism?', steps: ['There is a term that depends on [NH<sub>3</sub>] (k<sub>2</sub>): the entering ligand is involved in the rate-determining step.', 'The k<sub>1</sub> term is independent of NH<sub>3</sub>: solvent (water) acts as the nucleophile.'], a: 'Associative substitution with two parallel pathways (direct attack and solvent-assisted).' },
      { q: 'Classify [Co(en)<sub>3</sub>]<sup>3+</sup> as labile or inert and explain.', steps: ['Co<sup>3+</sup> is d<sup>6</sup>; en is strong field, so low spin t<sub>2g</sub><sup>6</sup>.', 'Large CFAE; also the chelate effect makes losing a donor harder.'], a: 'Inert.' }
    ],
    mistakes: ['Using stable and inert as synonyms.', 'Classifying every d<sup>6</sup> complex as inert. Only low-spin d<sup>6</sup> is inert; high-spin d<sup>6</sup> (Fe<sup>2+</sup> aqua) is labile.', 'Saying a first-order rate law proves a D mechanism. An I<sub>d</sub> reaction often looks first order too.', 'Applying the d<sup>n</sup> rules to tetrahedral or main-group complexes, which are nearly always labile.', 'Forgetting that low-spin d<sup>7</sup> (e<sub>g</sub><sup>1</sup>, Jahn\u2013Teller) is labile.'],
    check: [
      { q: 'Why is [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> inert but [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup> labile?', a: 'Co<sup>3+</sup> is low-spin d<sup>6</sup> with a large CFAE; Co<sup>2+</sup> is high-spin d<sup>7</sup> with electrons in e<sub>g</sub>.' },
      { q: 'What is the rate law for a dissociative substitution ML<sub>5</sub>X + Y?', a: 'Rate = k[ML<sub>5</sub>X], independent of [Y].' },
      { q: 'Why do d<sup>8</sup> square-planar complexes favour an associative mechanism?', a: '16 electrons, open axial sites, and little steric blocking, so the nucleophile can add first.' }
    ],
    src: [MFT, HM, TA, BP]
  };

  /* ================= 2. Trans effect ================= */
  const figTE = (() => {
    let s = F.defs;
    const y1 = 66, y2 = 224;
    s += F.T(320, 14, 'cisplatin route', { s: 12, w: 700 }) + F.T(320, 166, 'transplatin route', { s: 12, w: 700 });
    // row 1: PtCl4 -> PtCl3(NH3) -> cis
    s += sq(70, y1, ['Cl', 'Cl', 'Cl', 'Cl']) + arrow(124, y1, 190, '+ NH\u2083, \u2212 Cl\u207b') + sq(260, y1, ['Cl', 'Cl', 'N', 'Cl']) + arrow(314, y1, 380, '+ NH\u2083, \u2212 Cl\u207b') + sq(450, y1, ['Cl', 'Cl', 'N', 'N']) + F.T(450, y1 + 56, 'cis (cisplatin)', { s: 12, w: 700 }) + F.T(70, y1 + 56, '[PtCl\u2084]\u00b2\u207b', { s: 11, w: 700 }) + F.T(260, y1 + 72, '[PtCl\u2083(NH\u2083)]\u207b', { s: 11, w: 700 }) +
      F.T(260, y1 + 56, 'Cl trans to Cl is replaced', { s: 10, f: F.MUT }) + F.T(632, y1 - 10, 'N = NH\u2083', { s: 11, f: F.MUT, a: 'end' }) + F.T(632, y1 + 6, 'trans effect:', { s: 10, f: F.MUT, a: 'end' }) + F.T(632, y1 + 20, 'Cl\u207b > NH\u2083', { s: 10, f: F.MUT, a: 'end' });
    // row 2: Pt(NH3)4 -> Pt(NH3)3Cl -> trans
    s += sq(70, y2, ['N', 'N', 'N', 'N']) + arrow(124, y2, 190, '+ Cl\u207b, \u2212 NH\u2083') + sq(260, y2, ['N', 'N', 'Cl', 'N']) + arrow(314, y2, 380, '+ Cl\u207b, \u2212 NH\u2083') + sq(450, y2, ['Cl', 'N', 'Cl', 'N']) + F.T(450, y2 + 56, 'trans (transplatin)', { s: 12, w: 700 }) + F.T(70, y2 + 56, '[Pt(NH\u2083)\u2084]\u00b2\u207a', { s: 11, w: 700 }) + F.T(260, y2 + 72, '[Pt(NH\u2083)\u2083Cl]\u207a', { s: 11, w: 700 }) +
      F.T(260, y2 + 56, 'NH\u2083 trans to Cl is replaced', { s: 10, f: F.MUT });
    return F.svg(640, 300, s, 'Two synthesis routes to platinum(II) diamminedichloride: PtCl4 plus NH3 twice gives cis, because chloride trans to chloride leaves; Pt(NH3)4 plus Cl twice gives trans, because the NH3 trans to chloride leaves');
  })();
  LT['i8.te'] = {
    title: 'The trans effect and designing syntheses',
    lead: 'In square-planar substitution, which ligand leaves depends on what sits opposite it. A ligand that makes the position across from it labile has a strong <b>trans effect</b>. Chemists use this rule to make a specific isomer: cisplatin, the anticancer drug, is made by getting the order of ligand addition right.',
    goals: ['State the trans-effect series and recall the strong directors.', 'Distinguish the trans effect (kinetic) from the trans influence (thermodynamic).', 'Plan a synthesis of cis or trans isomers of square-planar Pt(II) complexes.', 'Explain the trans effect in terms of \u03c3 donation and \u03c0 acceptance.'],
    body: [
      { t: 'h', x: 'The trans effect' },
      { t: 'p', x: `In square-planar Pt(II) chemistry, the <b>trans effect</b> is the ability of a coordinated ligand T to increase the rate at which the ligand <i>trans</i> to T is replaced.${c(1)} It was found empirically by Chernyaev in 1926. It is a <b>kinetic</b> effect. A related but different idea is the <b>trans influence</b>: how strongly T weakens the bond trans to it in the ground state (measurable as a longer bond or a lower stretching frequency). Both usually follow the same ordering.` },
      { t: 'tbl', head: ['Strong trans effect', '', '', 'Weak trans effect'], rows: [['CN<sup>\u2212</sup>, CO, C<sub>2</sub>H<sub>4</sub>, NO', '> PR<sub>3</sub>, H<sup>\u2212</sup>', '> CH<sub>3</sub><sup>\u2212</sup>, I<sup>\u2212</sup>, SCN<sup>\u2212</sup> > Br<sup>\u2212</sup> > Cl<sup>\u2212</sup>', '> NH<sub>3</sub> > OH<sup>\u2212</sup>, H<sub>2</sub>O']] },
      { t: 'p', x: 'This is a trend, not a law. Lists differ on close neighbours (for example H<sub>2</sub>O versus OH<sup>\u2212</sup>), so use it for ligands that are well apart.' },
      { t: 'h', x: 'Why it happens' },
      { t: 'p', x: `Two effects combine.${c(2)}` },
      { t: 'ul', items: [
        '<b>\u03c3 donation (trans influence).</b> Strong \u03c3 donors (H<sup>\u2212</sup>, CH<sub>3</sub><sup>\u2212</sup>, PR<sub>3</sub>) use the same metal orbital as the ligand trans to them. The more they take, the weaker the opposite bond and the easier it breaks.',
        '<b>\u03c0 acceptance.</b> \u03c0-acids (CO, CN<sup>\u2212</sup>, C<sub>2</sub>H<sub>4</sub>) drain electron density from the metal in the five-coordinate transition state. The associative pathway forms a trigonal-bipyramid with the trans-director in the equatorial plane next to the entering and leaving groups, and \u03c0 acceptors stabilise this crowded electron-rich arrangement. This lowers the activation barrier for substitution trans to them.'] },
      { t: 'h', x: 'Using the trans effect to make isomers' },
      { t: 'p', x: `The trick is to pick the order of ligand addition so that the leaving group is always the one trans to the stronger director.${c(3)}` },
      { t: 'fig', svg: figTE, cap: '<b>Figure 1.</b> Top: [PtCl<sub>4</sub>]<sup>2\u2212</sup> + NH<sub>3</sub> gives [PtCl<sub>3</sub>(NH<sub>3</sub>)]<sup>\u2212</sup>. In the second step, each Cl has a different trans partner: two are trans to Cl, one is trans to NH<sub>3</sub>. Because Cl<sup>\u2212</sup> has a stronger trans effect than NH<sub>3</sub>, a Cl trans to Cl is lost, and the new NH<sub>3</sub> ends up <b>cis</b> to the first: cisplatin. Bottom: starting from [Pt(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>, the first Cl<sup>\u2212</sup> labilises the NH<sub>3</sub> trans to it, giving <b>trans</b>-[PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] (transplatin).' },
      { t: 'p', x: 'Working rule for every step: write down which ligand sits trans to which, find the strongest trans director present, and the ligand opposite it is the one that is replaced next. If there is a tie between ligands, the product mixes isomers, so choose a route that avoids ties.' },
      { t: 'call', k: 'Example', x: 'Modern cisplatin synthesis uses [PtI<sub>4</sub>]<sup>2\u2212</sup>. Iodide has an even stronger trans effect than chloride, so NH<sub>3</sub> addition gives cis-[PtI<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] cleanly; Ag<sup>+</sup> then strips the iodide and chloride replaces it, giving a purer product than the chloride route.' },
      { t: 'call', k: 'Key idea', x: 'The trans effect applies to square planar and (less cleanly) to octahedral complexes. For cis/trans design in Pt(II): list what is trans to what in the intermediate, find the stronger trans director, and remove the ligand opposite it.' }
    ],
    ex: [
      { q: 'Design a synthesis of cis-[PtCl<sub>2</sub>(NH<sub>3</sub>)(py)] starting from [PtCl<sub>4</sub>]<sup>2\u2212</sup>.', steps: ['Add either NH<sub>3</sub> or py first; suppose NH<sub>3</sub>: [PtCl<sub>3</sub>(NH<sub>3</sub>)]<sup>\u2212</sup>.', 'Cl trans to Cl is more labile than Cl trans to NH<sub>3</sub> (Cl has a greater trans effect than NH<sub>3</sub>). py replaces a Cl that is trans to Cl, so py is cis to NH<sub>3</sub>.'], a: 'Add NH<sub>3</sub>, then py (or the reverse): the two N ligands end up cis, so cis-[PtCl<sub>2</sub>(NH<sub>3</sub>)(py)].' },
      { q: 'Make trans-[PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] from [Pt(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>.', steps: ['Add one Cl<sup>\u2212</sup>: [Pt(NH<sub>3</sub>)<sub>3</sub>Cl]<sup>+</sup>.', 'Cl has a larger trans effect than NH<sub>3</sub>, so the NH<sub>3</sub> trans to Cl leaves. The incoming Cl<sup>\u2212</sup> takes its place, trans to the first.'], a: 'Two sequential additions of Cl<sup>\u2212</sup> give the trans isomer.' },
      { q: 'Which ligand trans to it will be replaced faster: one trans to NH<sub>3</sub> or one trans to CN<sup>\u2212</sup>?', steps: ['CN<sup>\u2212</sup> is near the top of the series; NH<sub>3</sub> is near the bottom.'], a: 'The ligand trans to CN<sup>\u2212</sup> is replaced much faster.' }
    ],
    mistakes: ['Confusing the trans effect (rate) with the trans influence (ground-state bond length).', 'Thinking that the ligand with the strong trans effect itself leaves. It is the ligand <i>opposite</i> it that leaves.', 'Applying the rule to tetrahedral complexes (there is no trans position).', 'Memorizing the series as a strict ladder: neighbours (H<sub>2</sub>O, OH<sup>\u2212</sup>; Br<sup>\u2212</sup>, Cl<sup>\u2212</sup>) are close and tables differ.'],
    check: [
      { q: 'What is the difference between trans effect and trans influence?', a: 'Trans effect is about rate of substitution trans to a ligand; trans influence is about the ground-state bond weakening trans to it.' },
      { q: 'Which has the stronger trans effect: Cl<sup>\u2212</sup> or NH<sub>3</sub>?', a: 'Cl<sup>\u2212</sup>.' },
      { q: 'Why does a \u03c0-acceptor like CO have a strong trans effect?', a: 'It stabilises the electron-rich five-coordinate transition state by accepting \u03c0 density, lowering the barrier to substitution trans to it.' }
    ],
    src: [MFT, BP, TA]
  };

  /* ================= 3. Electron transfer ================= */
  const M = (x, y, t, f) => mc(x, y, t, f);
  const figET = (() => {
    let s = F.defs;
    s += F.T(160, 16, 'Inner sphere (Taube)', { s: 13, w: 700 }) + F.T(490, 16, 'Outer sphere', { s: 13, w: 700 });
    // inner: precursor Co-Cl-Cr, then e-, then Co(II) + Cr(III)Cl
    s += M(36, 74, 'Co', F.ACC) + F.L(49, 74, 74, 74, { w: 2 }) + lig(86, 74, 'Cl', F.SOFT) + F.L(98, 74, 122, 74, { w: 2 }) + M(136, 74, 'Cr', F.ACC2) + F.T(86, 104, 'bridge', { s: 10, f: F.MUT }) + F.T(86, 124, '1 precursor complex', { s: 10, w: 700 });
    s += F.T(36, 50, 'Co(III) inert', { s: 10, f: F.MUT }) + F.T(136, 50, 'Cr(II) labile', { s: 10, f: F.MUT });
    s += arrow(165, 74, 215, 'e\u207b') + F.T(190, 98, '2 electron transfer', { s: 10, w: 700 });
    s += M(250, 74, 'Co', F.ACC) + F.L(263, 74, 288, 74, { w: 2 }) + lig(300, 74, 'Cl', F.SOFT) + F.L(312, 74, 336, 74, { w: 2 }) + M(350, 74, 'Cr', F.ACC2) + F.T(250, 50, 'Co(II) labile', { s: 10, f: F.MUT }) + F.T(350, 50, 'Cr(III) inert', { s: 10, f: F.MUT }) + F.T(300, 124, '3 successor, 4 dissociation', { s: 10, w: 700 });
    // outer
    s += `<circle cx="440" cy="74" r="26" fill="none" stroke="${F.ACC}" stroke-width="2"/>` + M(440, 74, 'M', F.ACC) + `<circle cx="540" cy="74" r="26" fill="none" stroke="${F.ACC2}" stroke-width="2"/>` + M(540, 74, 'M\u2032', F.ACC2) +
      `<path d="M458 98 Q490 116 522 98" fill="none" stroke="${F.INK}" stroke-width="1.8" stroke-dasharray="4 3"/>` + F.T(490, 62, 'e\u207b tunnels', { s: 10, f: F.MUT }) + F.T(490, 132, 'both coordination spheres intact', { s: 10, w: 700 });
    s += F.T(320, 164, 'Inner sphere: after step 4 the product is [Cr(H\u2082O)\u2085Cl]\u00b2\u207a; Cl\u207b stays on the inert Cr(III), which proves the bridge.', { s: 11, f: F.MUT }) + F.T(320, 182, 'Outer sphere: no bond made or broken; ligands stay on their metals.', { s: 11, f: F.MUT });
    return F.svg(640, 192, s, 'Inner-sphere electron transfer through a bridging chloride between cobalt and chromium compared with outer-sphere electron transfer between two intact complexes');
  })();
  LT['i8.et'] = {
    title: 'Electron transfer between metal complexes',
    lead: 'Redox reactions between metal complexes are some of the simplest reactions in chemistry (one electron moves) and some of the most instructive. Henry Taube won the 1983 Nobel Prize in Chemistry for showing that there are two distinct ways it can happen, depending on whether the two metals touch.',
    goals: ['Distinguish inner-sphere from outer-sphere electron transfer.', 'Name the steps of an inner-sphere reaction and what makes a good bridging ligand.', 'Use lability and inertness to decide which mechanism is possible.', 'Explain why some self-exchange reactions are fast and others slow.'],
    body: [
      { t: 'h', x: 'Two mechanisms' },
      { t: 'p', x: `In <b>outer-sphere</b> electron transfer the two complexes come together but each keeps its full set of ligands; the electron tunnels across. In <b>inner-sphere</b> electron transfer one ligand is shared between the two metals as a bridge, and the electron passes through it.${c(1)}` },
      { t: 'fig', svg: figET, cap: '<b>Figure 1.</b> The two pathways (ammines and waters omitted). Both involve a precursor complex that forms first; in the inner-sphere route it is a covalently bridged species, in the outer-sphere route it is an association held by solvation and electrostatics.' },
      { t: 'h', x: 'Inner sphere: the Taube experiment' },
      { t: 'p', x: `The decisive evidence came from this reaction.${c(2)}` },
      { t: 'eq', x: '[Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup> + [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> \u2192 [Cr(H<sub>2</sub>O)<sub>5</sub>Cl]<sup>2+</sup> + Co<sup>2+</sup>(aq) + 5 NH<sub>4</sub><sup>+</sup>' },
      { t: 'p', x: 'Cobalt(III) is inert and chromium(II) is labile (high-spin d<sup>4</sup>). The product [Cr(H<sub>2</sub>O)<sub>5</sub>Cl]<sup>2+</sup> contains Cr(III), which is inert, so the Cl<sup>\u2212</sup> found on chromium could not have come in by ordinary substitution after the reaction. It must have been carried across while the electron moved: the chloride bridged the two metals. The sequence is:' },
      { t: 'ol', items: ['<b>Substitution:</b> the labile Cr(II) swaps a water for the bridging Cl on the Co(III) complex, forming the bridged precursor.', '<b>Electron transfer:</b> an electron passes from Cr(II) to Co(III) through the bridge, giving Cr(III) and Co(II).', '<b>Dissociation:</b> the successor complex falls apart. Cr(III) is inert and keeps the chloride; Co(II) is labile and releases it and the ammonias (which are protonated in acid).'] },
      { t: 'p', x: 'Any step can be rate-determining. If the electron transfer is slow, the rate depends on the bridging ligand. If substitution to form the bridge is slow, the rate is the substitution rate of the labile partner.' },
      { t: 'p', x: `A bridging ligand must have <b>at least two lone pairs</b> (one for each metal): halides, OH<sup>\u2212</sup>, SCN<sup>\u2212</sup>, N<sub>3</sub><sup>\u2212</sup>, CN<sup>\u2212</sup>, carboxylates, pyrazine. NH<sub>3</sub> cannot bridge (its lone pair is already used) and neither can bound CO. The reaction of Cr<sup>2+</sup> with [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup> is very fast (k about 6 \u00d7 10<sup>5</sup> M<sup>\u22121</sup>s<sup>\u22121</sup>), while with the non-bridging [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> it is many orders of magnitude slower.${c(2)}` },
      { t: 'call', k: 'Key idea', x: 'Inner-sphere needs (1) a bridging ligand with a second lone pair and (2) at least one labile partner so the bridge can form (and, in the classic test, an inert product that remembers the ligand). If both complexes are inert and nothing can bridge, the mechanism must be outer-sphere.' },
      { t: 'h', x: 'Outer sphere: what makes it fast or slow' },
      { t: 'p', x: `Because there is no bonding contact, the electron must jump while the nuclei stay put (the Franck\u2013Condon principle). Before it can jump, the metal\u2013ligand bond lengths of the two complexes must match, so both complexes must rearrange partly. The larger that rearrangement, the higher the barrier. Marcus theory turns this into numbers.${c(4)}` },
      { t: 'ul', items: [
        '<b>Little bond-length change</b> between oxidation states means a fast transfer. [Fe(CN)<sub>6</sub>]<sup>4\u2212</sup>/[Fe(CN)<sub>6</sub>]<sup>3\u2212</sup> (t<sub>2g</sub><sup>6</sup> \u2192 t<sub>2g</sub><sup>5</sup>, same orbitals) exchanges electrons in about 10<sup>3</sup> to 10<sup>4</sup> M<sup>\u22121</sup>s<sup>\u22121</sup>; [Ru(NH<sub>3</sub>)<sub>6</sub>]<sup>2+/3+</sup> about 10<sup>3</sup>.',
        '<b>Large bond-length change</b> (an electron added or removed from an antibonding e<sub>g</sub> orbital) means a slow transfer. [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+/2+</sup> is extremely slow (about 10<sup>\u22129</sup> M<sup>\u22121</sup>s<sup>\u22121</sup>) because low-spin t<sub>2g</sub><sup>6</sup> converts to high-spin t<sub>2g</sub><sup>5</sup>e<sub>g</sub><sup>2</sup> and the Co\u2013N bonds lengthen by about 20 pm.',
        '<b>Driving force</b> speeds up the transfer: the Marcus cross relation says k<sub>12</sub> \u2248 \u221a(k<sub>11</sub> k<sub>22</sub> K<sub>12</sub>), where k<sub>11</sub> and k<sub>22</sub> are the self-exchange rates and K<sub>12</sub> is the equilibrium constant (f \u2248 1).'] },
      { t: 'tbl', head: ['Self-exchange couple', 'k (M<sup>\u22121</sup>s<sup>\u22121</sup>), approx.', 'Why'], rows: [
        ['[Fe(CN)<sub>6</sub>]<sup>3\u2212/4\u2212</sup>', '10<sup>3</sup> to 10<sup>4</sup>', 'low-spin t<sub>2g</sub>, tiny bond change'],
        ['[Ru(NH<sub>3</sub>)<sub>6</sub>]<sup>3+/2+</sup>', '10<sup>3</sup>', 't<sub>2g</sub>\u2194t<sub>2g</sub>, small change'],
        ['[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+/2+</sup>', '1 to 10', 'high-spin, bond lengths differ'],
        ['[Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+/2+</sup>', '10<sup>\u22129</sup>', 'spin change and e<sub>g</sub> occupancy, large rearrangement']] },
      { t: 'call', k: 'Watch out', x: 'Inner-sphere does not mean the bridging ligand is the only thing that matters. And outer-sphere does not mean slow: some outer-sphere reactions are near diffusion-controlled. The only condition for outer-sphere is no shared ligand.' }
    ],
    ex: [
      { q: 'Classify [Ru(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup> + [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>.', steps: ['NH<sub>3</sub> has no free lone pair to act as a bridge.', 'Both complexes are inert on the timescale of the electron transfer.'], a: 'Outer sphere.' },
      { q: 'Cr<sup>2+</sup>(aq) reduces [Co(NH<sub>3</sub>)<sub>5</sub>Br]<sup>2+</sup>. Predict the chromium product.', steps: ['Br<sup>\u2212</sup> can bridge, Cr<sup>2+</sup> is labile, Co<sup>3+</sup> is inert.', 'The Br travels with the Cr; Cr(III) is inert and keeps it.'], a: '[Cr(H<sub>2</sub>O)<sub>5</sub>Br]<sup>2+</sup>.' },
      { q: 'Why is the [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+/2+</sup> self-exchange so slow?', steps: ['Co(III) is low-spin t<sub>2g</sub><sup>6</sup>; Co(II) is high-spin t<sub>2g</sub><sup>5</sup>e<sub>g</sub><sup>2</sup>.', 'The e<sub>g</sub> electrons are antibonding, so the Co\u2013N bonds are much longer in Co(II).'], a: 'A large reorganization of bond lengths and a spin change give a high barrier.' }
    ],
    mistakes: ['Saying inner-sphere requires both metals to be labile. One labile partner is enough (and the other inert one gives the proof).', 'Treating NH<sub>3</sub> or CO as possible bridging ligands.', 'Assuming outer-sphere reactions have no precursor complex.', 'Forgetting that the electron-transfer step itself is a one-electron step: Cr(II) to Cr(III) and Co(III) to Co(II).'],
    check: [
      { q: 'What did the Taube experiment prove?', a: 'That a ligand (Cl\u207b) can be transferred between metals during redox, so a bridged precursor complex exists in inner-sphere electron transfer.' },
      { q: 'Name two features of a good bridging ligand.', a: 'At least two lone pairs on different atoms (or one atom with two), and a size that can span both metals, as with halides, OH\u207b, SCN\u207b, pyrazine.' },
      { q: 'Does Marcus theory say a larger driving force speeds up electron transfer?', a: 'Yes, in the normal region: k<sub>12</sub> \u2248 \u221a(k<sub>11</sub>k<sub>22</sub>K<sub>12</sub>) rises with K<sub>12</sub>.' }
    ],
    src: [MFT, TB, BP, MA]
  };
})();
