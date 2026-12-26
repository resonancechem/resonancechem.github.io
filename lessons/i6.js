/* Unit 6: Coordination Chemistry. Textbook lessons for Learn mode (naming, geometry and ligands, isomerism). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS = { c: 'OpenStax, Chemistry: Atoms First 2e, Section 19.2 "Coordination Chemistry of Transition Metals".', u: 'https://openstax.org/books/chemistry-atoms-first/pages/19-2-coordination-chemistry-of-transition-metals' };
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 9 (coordination chemistry).' };
  const HSH = { c: 'Housecroft, C. E.; Sharpe, A. G. Inorganic Chemistry, 5th ed.; Pearson: Harlow, 2018; Chapter 20 (d-block metal chemistry: coordination complexes).' };
  const IUP = { c: 'IUPAC. Nomenclature of Inorganic Chemistry (IUPAC Recommendations 2005, the "Red Book"); RSC Publishing: Cambridge, 2005; Chapter IR-9 (coordination compounds).' };

  /* ---------- drawing helpers ---------- */
  const lig = (x, y, t, f) => `<circle cx="${x}" cy="${y}" r="10" fill="${f || F.CARD}" stroke="${F.INK}" stroke-width="1.6"/>` + F.T(x, y + 4.5, t, { s: 10, w: 700 });
  const mc = (x, y, t) => `<circle cx="${x}" cy="${y}" r="12" fill="${F.ACC}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(x, y + 4.5, t || 'M', { s: 11, w: 700 });
  const col = t => t === 'B' ? F.ACC2 : t === 'C' ? F.SOFT : F.CARD;
  /* octahedron: labels = [top, bottom, left, right, front, back] */
  const oct = (cx, cy, s, labs) => {
    const p = [[0, -s], [0, s], [-s, 0], [s, 0], [-.55 * s, .6 * s], [.55 * s, -.6 * s]];
    let o = '';
    p.forEach((q, i) => { o += F.L(cx, cy, cx + q[0], cy + q[1], { w: i === 4 ? 3.6 : 2, d: i === 5 ? '4 3' : undefined }); });
    p.forEach((q, i) => { o += lig(cx + q[0], cy + q[1], labs[i], col(labs[i])); });
    return o + mc(cx, cy);
  };
  const cap = (x, y, a, b) => F.T(x, y, a, { s: 12, w: 700 }) + (b ? F.T(x, y + 15, b, { s: 10, f: F.MUT }) : '');

  /* ================= 1. Naming and oxidation states ================= */
  const figSphere = F.svg(640, 170,
    F.R(70, 30, 330, 84, { f: F.CARD, r: 14, w: 2 }) +
    F.T(230, 76, '[ Co(NH\u2083)\u2085Cl ]\u00b2\u207a', { s: 24, w: 700 }) +
    F.T(440, 76, '2 Cl\u207b', { s: 22, w: 700 }) +
    F.T(46, 76, '', { s: 12 }) +
    F.L(70, 130, 400, 130, { w: 2.2 }) + F.L(70, 124, 70, 136, { w: 2.2 }) + F.L(400, 124, 400, 136, { w: 2.2 }) +
    F.T(235, 152, 'coordination sphere: the complex ion (charge 2+)', { s: 11, f: F.MUT }) +
    F.T(440, 104, 'counter-ions', { s: 11, f: F.MUT }) +
    F.T(150, 22, 'metal: Co', { s: 11, w: 700 }) + F.T(305, 22, 'ligands: 5 NH\u2083 and 1 Cl\u207b', { s: 11, w: 700 }),
    'The formula [Co(NH3)5Cl]Cl2 with the square brackets marking the coordination sphere and the two chloride counter-ions outside');
  LT['i6.nm'] = {
    title: 'Naming complexes, oxidation states and d counts',
    lead: 'A coordination compound is a metal ion with a set of ligands attached by dative bonds, plus whatever ions are needed to balance the charge. Three skills come first: writing the name, finding the metal\'s oxidation state, and counting its d electrons. Everything later in the course (colour, magnetism, reactivity) is built on them.',
    goals: ['Separate the coordination sphere from counter-ions in a formula.', 'Name a complex from its formula, and write the formula from a name.', 'Find the oxidation state and the d-electron count of the metal.', 'Distinguish coordination number from oxidation state.'],
    body: [
      { t: 'h', x: 'Reading a formula' },
      { t: 'p', x: `Square brackets enclose the <b>coordination sphere</b>: the metal and the ligands bonded directly to it. Anything outside the brackets is a counter-ion.${c(1)} The metal is written first inside the brackets, then the ligands. The number of donor atoms attached to the metal is the <b>coordination number</b> (CN), which is not the same thing as the oxidation state.` },
      { t: 'fig', svg: figSphere, cap: '<b>Figure 1.</b> In [Co(NH<sub>3</sub>)<sub>5</sub>Cl]Cl<sub>2</sub>, the cobalt has CN = 6 (five N donors and one Cl). Only the Cl<sup>\u2212</sup> inside the brackets is a ligand; the two outside are counter-ions and dissolve to give free chloride (which AgNO<sub>3</sub> would precipitate).' },
      { t: 'h', x: 'Naming rules, step by step' },
      { t: 'ol', items: [
        '<b>Cation first, anion second</b>, as for any salt. Name only the complex ion\'s ligands and metal as one word.',
        '<b>Ligands first, in alphabetical order</b>, then the metal. Alphabetize by the ligand name ignoring the numerical prefixes (di, tri, tetra...).',
        '<b>Anionic ligands end in -o</b> (chlorido, bromido, cyanido, hydroxido, oxalato, sulfato). Older texts say chloro and hydroxo; both appear on exams. <b>Neutral ligands keep their names</b>, except H<sub>2</sub>O = aqua, NH<sub>3</sub> = ammine (two m\'s), CO = carbonyl, NO = nitrosyl.',
        '<b>Number prefixes</b>: di, tri, tetra, penta, hexa for simple ligands. For ligands whose names already contain a prefix, or are long (ethane-1,2-diamine, triphenylphosphine), use <b>bis, tris, tetrakis</b> and put the ligand name in parentheses.',
        '<b>The metal</b> keeps its normal name in a cation or a neutral complex (cobalt, iron, copper). In an <b>anionic</b> complex it ends in <b>-ate</b>, and several use the Latin stem: ferrate (Fe), cuprate (Cu), argentate (Ag), aurate (Au), plumbate (Pb), stannate (Sn).',
        '<b>Oxidation state</b> of the metal goes in Roman numerals in parentheses directly after the metal name, with no space.'] },
      { t: 'p', x: `These are the IUPAC conventions.${c(3)}` },
      { t: 'tbl', head: ['Formula', 'Name', 'Why'], rows: [
        ['[Co(NH<sub>3</sub>)<sub>5</sub>Cl]Cl<sub>2</sub>', 'pentaamminechloridocobalt(III) chloride', 'ammine before chlorido (a before c); cation then anion'],
        ['K<sub>3</sub>[Fe(CN)<sub>6</sub>]', 'potassium hexacyanidoferrate(III)', 'anionic complex, so ferrate; K<sup>+</sup> named first'],
        ['[Cu(en)<sub>2</sub>(H<sub>2</sub>O)<sub>2</sub>]SO<sub>4</sub>', 'diaquabis(ethane-1,2-diamine)copper(II) sulfate', 'aqua before ethane-1,2-diamine; bis because the ligand name has a prefix'],
        ['[Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>]', 'diamminedichloridoplatinum(II)', 'neutral complex, so platinum, not platinate']] },
      { t: 'h', x: 'Oxidation state: use the charges' },
      { t: 'p', x: 'The charge on the complex is the sum of the metal\'s oxidation state and the charges of the ligands. Solve for the metal:' },
      { t: 'eq', x: 'oxidation state of M = (charge of complex) \u2212 (sum of ligand charges)' },
      { t: 'p', x: 'Use the standard ligand charges: NH<sub>3</sub>, H<sub>2</sub>O, CO, en, bpy and PR<sub>3</sub> are 0; Cl<sup>\u2212</sup>, CN<sup>\u2212</sup>, OH<sup>\u2212</sup>, NO<sub>2</sub><sup>\u2212</sup> are \u22121; oxalate (ox<sup>2\u2212</sup>) and SO<sub>4</sub><sup>2\u2212</sup> are \u22122. If the complex is written with a counter-ion, the counter-ion charges tell you the complex charge: in [Co(NH<sub>3</sub>)<sub>5</sub>Cl]Cl<sub>2</sub>, two Cl<sup>\u2212</sup> outside means the complex is 2+.' },
      { t: 'h', x: 'Counting d electrons' },
      { t: 'p', x: `For a transition metal ion, the d count is the <b>group number minus the oxidation state</b>. Remember that the ns electrons are lost before the (n\u22121)d electrons when a transition metal ionises, so the ion has no s electrons in its valence shell.${c(2)}` },
      { t: 'tbl', head: ['Metal ion', 'Group', 'Oxidation state', 'd count'], rows: [
        ['Fe in [Fe(CN)<sub>6</sub>]<sup>3\u2212</sup>', '8', '+3', 'd<sup>5</sup>'],
        ['Co in [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>', '9', '+3', 'd<sup>6</sup>'],
        ['Ni in [Ni(CN)<sub>4</sub>]<sup>2\u2212</sup>', '10', '+2', 'd<sup>8</sup>'],
        ['Cu in [Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>', '11', '+2', 'd<sup>9</sup>'],
        ['Zn in [Zn(OH<sub>2</sub>)<sub>6</sub>]<sup>2+</sup>', '12', '+2', 'd<sup>10</sup>']] },
      { t: 'call', k: 'Key idea', x: 'Oxidation state is a bookkeeping charge: it tells you the d count. Coordination number is a count of donor atoms: it tells you the geometry. A complex can have CN 6 and oxidation state +2, or CN 4 and +3; the two numbers are independent.' },
      { t: 'h', x: 'Counting donor atoms for CN' },
      { t: 'p', x: `Count <b>donor atoms</b>, not ligands. Each monodentate ligand (NH<sub>3</sub>, Cl<sup>\u2212</sup>) contributes one; a bidentate ligand like en or oxalate contributes two. So [Co(en)<sub>3</sub>]<sup>3+</sup> has three ligands but CN = 6.${c(1)}` },
      { t: 'call', k: 'Key idea', x: 'Oxidation state = the charge the metal would have if every ligand left with its electrons. Add up the ligand charges, then choose the metal charge that makes the total equal the complex charge: [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> has neutral NH<sub>3</sub>, so Co is +3; [Fe(CN)<sub>6</sub>]<sup>4\u2212</sup> has six CN<sup>\u2212</sup> (\u22126), so Fe is +2. The d count is the group number minus the oxidation state (Fe: 8 \u2212 2 = 6).' }
    ],
    ex: [
      { q: 'Name K<sub>2</sub>[Ni(CN)<sub>4</sub>] and give the d count of nickel.', steps: ['Two K<sup>+</sup> means the complex is 2\u2212. Four CN<sup>\u2212</sup> contribute \u22124, so Ni = +2.', 'The complex is an anion, so the metal ends in -ate: nickelate(II). Ligand: cyanido with prefix tetra.', 'Nickel is group 10, so d count = 10 \u2212 2 = 8.'], a: 'Potassium tetracyanidonickelate(II); Ni<sup>2+</sup> is d<sup>8</sup>.' },
      { q: 'Name [Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]Cl and give the oxidation state and CN of chromium.', steps: ['One Cl<sup>\u2212</sup> outside, so the complex is 1+. Two Cl<sup>\u2212</sup> inside give \u22122, water gives 0, so Cr = +3.', 'Ligands alphabetically: aqua (a) before chlorido (c). Prefixes: tetra, di.', 'CN = 4 + 2 = 6.'], a: 'Tetraaquadichloridochromium(III) chloride; Cr is +3 (d<sup>3</sup>), CN = 6.' },
      { q: 'Write the formula of sodium hexafluoridoferrate(III).', steps: ['Hexa-fluorido: six F<sup>\u2212</sup>, total \u22126. Iron(III) is +3, so the complex is 3\u2212.', 'Three Na<sup>+</sup> balance it.'], a: 'Na<sub>3</sub>[FeF<sub>6</sub>].' }
    ],
    mistakes: ['Alphabetizing by the prefix (writing tetraammine after chlorido). Ignore di, tri, tetra when alphabetizing, but bis, tris and tetrakis (used for ligand names that already contain a number prefix) are part of the name and are not ignored.', 'Using the metal\'s plain name in an anionic complex (iron instead of ferrate).', 'Counting ligands instead of donor atoms when finding CN.', 'Including the counter-ions when summing charges for the oxidation state. Only the complex\'s own ligands count; the counter-ions tell you the complex\'s charge.', 'Spelling ammine with one m (that is the ligand NH<sub>3</sub>; amine means an organic RNH<sub>2</sub>).'],
    check: [
      { q: 'What is the oxidation state and d count of Fe in [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>?', a: '+2; iron is group 8, so d<sup>6</sup>.' },
      { q: 'What is the CN of [Co(en)<sub>2</sub>Cl<sub>2</sub>]<sup>+</sup>?', a: '6: two bidentate en (4 donors) plus two Cl<sup>\u2212</sup>.' },
      { q: 'Name [Ag(NH<sub>3</sub>)<sub>2</sub>]Cl.', a: 'Diamminesilver(I) chloride. The complex is a cation, so the metal is silver, not argentate.' }
    ],
    src: [OS, MFT, IUP]
  };

  /* ================= 2. Geometry and ligands ================= */
  const figGeo = F.svg(640, 224,
    // linear
    F.L(20, 66, 108, 66, { w: 2 }) + mc(64, 66) + lig(24, 66, 'L') + lig(104, 66, 'L') + cap(64, 130, 'linear', 'CN 2 \u00b7 [Ag(NH\u2083)\u2082]\u207a') +
    // tetrahedral
    (() => { const x = 192, y = 62; return F.L(x, y, x, y - 40, { w: 2 }) + F.L(x, y, x - 36, y + 26, { w: 2 }) + F.L(x, y, x + 20, y + 38, { w: 4 }) + F.L(x, y, x + 38, y - 10, { w: 2, d: '4 3' }) + lig(x, y - 40, 'L') + lig(x - 36, y + 26, 'L') + lig(x + 20, y + 38, 'L') + lig(x + 38, y - 10, 'L') + mc(x, y); })() +
    cap(192, 130, 'tetrahedral', 'CN 4 \u00b7 [NiCl\u2084]\u00b2\u207b') +
    // square planar
    (() => { const x = 320, y = 64; return F.L(x - 40, y, x + 40, y, { w: 2 }) + F.L(x, y - 40, x, y + 40, { w: 2 }) + lig(x - 40, y, 'L') + lig(x + 40, y, 'L') + lig(x, y - 40, 'L') + lig(x, y + 40, 'L') + mc(x, y); })() +
    cap(320, 130, 'square planar', 'CN 4 \u00b7 [Pt(NH\u2083)\u2082Cl\u2082]') +
    // TBP
    (() => { const x = 436, y = 66; return F.L(x, y, x, y - 46, { w: 2 }) + F.L(x, y, x, y + 46, { w: 2 }) + F.L(x, y, x - 44, y + 12, { w: 2 }) + F.L(x, y, x + 44, y + 12, { w: 2 }) + F.L(x, y, x + 26, y - 22, { w: 2, d: '4 3' }) + lig(x, y - 46, 'L') + lig(x, y + 46, 'L') + lig(x - 44, y + 12, 'L') + lig(x + 44, y + 12, 'L') + lig(x + 26, y - 22, 'L') + mc(x, y); })() +
    cap(436, 130, 'trigonal bipyramidal', 'CN 5 \u00b7 [Fe(CO)\u2085]') +
    // octahedral
    oct(584, 68, 46, ['L', 'L', 'L', 'L', 'L', 'L']) + cap(584, 138, 'octahedral', 'CN 6 \u00b7 [Co(NH\u2083)\u2086]\u00b3\u207a') +
    F.T(320, 184, 'Dashed bonds point away from you, heavy bonds toward you. CN 5 can also be square pyramidal.', { s: 11, f: F.MUT }) +
    F.T(320, 204, 'L = any ligand donor atom, M = metal', { s: 11, f: F.MUT }),
    'Five coordination geometries drawn with ligand positions: linear CN 2, tetrahedral CN 4, square planar CN 4, trigonal bipyramidal CN 5 and octahedral CN 6');
  const figChel = F.svg(640, 190,
    F.L(130, 90, 70, 52, { w: 2.2 }) + F.L(130, 90, 70, 128, { w: 2.2 }) + mc(130, 90) + lig(70, 52, 'N') + lig(70, 128, 'N') +
    F.T(44, 40, 'NH\u2083', { s: 11, w: 700 }) + F.T(44, 154, 'NH\u2083', { s: 11, w: 700 }) +
    F.T(110, 172, 'two monodentate ligands', { s: 12, w: 700 }) +
    F.T(215, 96, 'vs', { s: 16, f: F.MUT }) +
    F.L(290, 90, 350, 52, { w: 2.2 }) + F.L(290, 90, 350, 128, { w: 2.2 }) + F.L(350, 52, 396, 72, { w: 2.2 }) + F.L(396, 72, 396, 108, { w: 2.2 }) + F.L(396, 108, 350, 128, { w: 2.2 }) +
    mc(290, 90) + lig(350, 52, 'N') + lig(350, 128, 'N') + F.T(408, 70, 'CH\u2082', { s: 10, f: F.MUT, a: 'start' }) + F.T(408, 114, 'CH\u2082', { s: 10, f: F.MUT, a: 'start' }) +
    F.T(340, 90, '', { s: 10 }) + F.T(330, 172, 'one bidentate ligand (en)', { s: 12, w: 700 }) + F.T(344, 94, 'ring', { s: 10, f: F.ACC2, w: 700 }) +
    F.L(500, 30, 500, 150, { c: F.LINE, w: 1.2, d: '3 3' }) + F.T(560, 60, 'EDTA\u2074\u207b', { s: 14, w: 700 }) + F.T(560, 80, 'hexadentate', { s: 11, f: F.MUT }) + F.T(560, 98, '2 N + 4 O donors', { s: 11, f: F.MUT }) + F.T(560, 116, 'wraps the metal', { s: 11, f: F.MUT }) + F.T(560, 134, 'like a claw', { s: 11, f: F.MUT }),
    'Comparison of two monodentate ammonia ligands, a bidentate ethylenediamine forming a five-membered chelate ring, and hexadentate EDTA');
  LT['i6.gm'] = {
    title: 'Geometry and ligand classification',
    lead: 'The coordination number points to a shape, and the shape is the key to isomers, d-orbital splitting and colour later on. This lesson covers which shapes appear, why a metal chooses one, and how to classify ligands by the electrons they donate and the number of donor atoms.',
    goals: ['Match coordination numbers 2 to 6 to their usual geometries.', 'Explain tetrahedral versus square planar for CN 4.', 'Classify ligands as L, X or L<sub>2</sub>/X<sub>2</sub> types and by denticity.', 'Explain the chelate effect.'],
    body: [
      { t: 'h', x: 'The common geometries' },
      { t: 'p', x: `The most common coordination numbers are 2, 4 and 6.${c(1)} To a first approximation, ligands arrange themselves to minimise repulsion with one another, as in VSEPR, with d-electron effects acting on top of that.` },
      { t: 'fig', svg: figGeo, cap: '<b>Figure 1.</b> The usual shapes. Octahedral (CN 6) is by far the most common for transition-metal complexes.' },
      { t: 'ul', items: [
        '<b>CN 2, linear.</b> Almost always d<sup>10</sup> ions: Ag<sup>+</sup>, Au<sup>+</sup>, Cu<sup>+</sup>, Hg<sup>2+</sup>, as in [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> and [AuCl<sub>2</sub>]<sup>\u2212</sup>.',
        '<b>CN 4, tetrahedral.</b> The default for small metal ions with large ligands (Cl<sup>\u2212</sup>, Br<sup>\u2212</sup>) and for d<sup>0</sup>, d<sup>5</sup> (high-spin) and d<sup>10</sup> ions: [ZnCl<sub>4</sub>]<sup>2\u2212</sup>, [FeCl<sub>4</sub>]<sup>\u2212</sup>, [CoCl<sub>4</sub>]<sup>2\u2212</sup>.',
        '<b>CN 4, square planar.</b> Characteristic of d<sup>8</sup> ions with strong-field ligands, especially the 4d and 5d metals: Pd<sup>2+</sup>, Pt<sup>2+</sup>, Au<sup>3+</sup>, Rh<sup>+</sup>, Ir<sup>+</sup>, and also Ni<sup>2+</sup> with cyanide: [Ni(CN)<sub>4</sub>]<sup>2\u2212</sup>.',
        '<b>CN 5.</b> Trigonal bipyramidal and square pyramidal are close in energy and interconvert easily (Berry pseudorotation): [Fe(CO)<sub>5</sub>], [CuCl<sub>5</sub>]<sup>3\u2212</sup>.',
        '<b>CN 6, octahedral.</b> The most common; trigonal prismatic is rare.'] },
      { t: 'call', k: 'Key idea', x: 'For CN 4, ask two questions: how many d electrons, and how strong is the ligand field? A d<sup>8</sup> ion with strong-field ligands (or from the 4d or 5d series) goes square planar, because the empty d<sub>x\u00b2\u2212y\u00b2</sub> orbital makes a strong in-plane interaction possible. Everything else, and any large or bulky ligands, favours tetrahedral. Ni<sup>2+</sup> shows both: [NiCl<sub>4</sub>]<sup>2\u2212</sup> is tetrahedral and [Ni(CN)<sub>4</sub>]<sup>2\u2212</sup> is square planar.' },
      { t: 'h', x: 'Types of ligand' },
      { t: 'p', x: `A ligand is a Lewis base that donates a lone pair to the metal. Two classifications are useful.${c(2)}` },
      { t: 'p', x: '<b>By number of donor atoms (denticity).</b> Monodentate ligands bind through one atom (NH<sub>3</sub>, Cl<sup>\u2212</sup>, CO). Bidentate ligands bind through two (en, bpy, phen, oxalate, acetylacetonate). Tridentate (terpyridine, diethylenetriamine), tetradentate (porphyrins, salen-type), and hexadentate (EDTA<sup>4\u2212</sup>) continue the series. An <b>ambidentate</b> ligand can bind through more than one different atom but only uses one at a time: SCN<sup>\u2212</sup> (N or S), NO<sub>2</sub><sup>\u2212</sup> (N or O), CN<sup>\u2212</sup> (C or N).' },
      { t: 'p', x: '<b>By electron donation (the covalent bond classification).</b> Count each ligand as <b>L</b> if it donates a neutral two-electron pair (NH<sub>3</sub>, H<sub>2</sub>O, CO, PR<sub>3</sub>, en as L<sub>2</sub>) and <b>X</b> if it is a one-electron donor in the neutral-atom picture, which is the same as an anion in the ionic picture (Cl<sup>\u2212</sup>, CN<sup>\u2212</sup>, OH<sup>\u2212</sup>, alkyl). A bidentate ligand with two anionic donor atoms, like oxalate, is X<sub>2</sub>; en is L<sub>2</sub>; a mixed one like glycinate (NH<sub>2</sub>CH<sub>2</sub>COO<sup>\u2212</sup>) is LX.' },
      { t: 'tbl', head: ['Ligand', 'Donor atom(s)', 'Class', 'Denticity'], rows: [
        ['NH<sub>3</sub>, H<sub>2</sub>O, CO, PPh<sub>3</sub>', 'N, O, C, P', 'L', '1'],
        ['Cl<sup>\u2212</sup>, CN<sup>\u2212</sup>, OH<sup>\u2212</sup>', 'Cl, C, O', 'X', '1'],
        ['en, bpy, phen', 'N, N', 'L<sub>2</sub>', '2'],
        ['oxalate C<sub>2</sub>O<sub>4</sub><sup>2\u2212</sup>', 'O, O', 'X<sub>2</sub>', '2'],
        ['acac<sup>\u2212</sup>', 'O, O', 'LX', '2'],
        ['EDTA<sup>4\u2212</sup>', '2 N, 4 O', 'L<sub>2</sub>X<sub>4</sub>', '6']] },
      { t: 'h', x: 'The chelate effect' },
      { t: 'p', x: `A polydentate ligand that closes a ring with the metal is called a <b>chelating</b> ligand, and the ring is a <b>chelate ring</b>. Complexes with chelating ligands are much more stable than analogues with the same donor atoms on separate monodentate ligands.${c(2)}` },
      { t: 'fig', svg: figChel, cap: '<b>Figure 2.</b> Left and middle: two separate NH<sub>3</sub> ligands compared with one en occupying the same two sites (CH<sub>2</sub> groups complete the ring). Right: EDTA<sup>4\u2212</sup> uses six donors. One en occupies two sites. The five-membered ring (M, N, C, C, N) is nearly strain-free; five- and six-membered rings are the most stable.' },
      { t: 'p', x: 'The reason is mostly <b>entropy</b>. In the reaction' },
      { t: 'eq', x: '[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup> + 3 en \u2192 [Ni(en)<sub>3</sub>]<sup>2+</sup> + 6 NH<sub>3</sub>' },
      { t: 'p', x: `four particles on the left become seven on the right. The bond enthalpy is about the same (Ni\u2013N in both), but \u0394S is large and positive, so \u0394G is negative. The overall formation constants differ by roughly ten orders of magnitude (log \u03b2 about 8.6 for the hexaammine and 18.3 for the tris(en) complex).${c(2)} EDTA is the extreme case, which is why it is used to bind metal ions in water treatment, titrations and medicine.` },
      { t: 'call', k: 'Watch out', x: 'Chelate rings need the right size. A ligand whose donor atoms are too far apart or too close together (large or small bite angle) does not chelate well. Also, tetrahedral CN 4 and square-planar CN 4 are not the same thing: check d count and ligand strength.' },
      { t: 'call', k: 'In practice', x: 'EDTA is a hexadentate chelating ligand. Given as its calcium disodium salt it is used to treat lead poisoning: Pb<sup>2+</sup> binds EDTA more strongly than Ca<sup>2+</sup>, so lead is displaced and excreted as a water-soluble complex. EDTA is also added to foods and cleaning products to tie up trace metal ions.' }
    ],
    ex: [
      { q: 'Predict the geometry of [PtCl<sub>4</sub>]<sup>2\u2212</sup> and of [ZnCl<sub>4</sub>]<sup>2\u2212</sup>.', steps: ['Pt in [PtCl<sub>4</sub>]<sup>2\u2212</sup> is +2, group 10, so d<sup>8</sup>, and it is a 5d metal.', 'Zn in [ZnCl<sub>4</sub>]<sup>2\u2212</sup> is +2, group 12, d<sup>10</sup>. A filled d shell has no orbital preference.'], a: '[PtCl<sub>4</sub>]<sup>2\u2212</sup> is square planar; [ZnCl<sub>4</sub>]<sup>2\u2212</sup> is tetrahedral.' },
      { q: 'Classify each ligand in [Co(en)<sub>2</sub>(C<sub>2</sub>O<sub>4</sub>)]<sup>+</sup> and give the CN and oxidation state of cobalt.', steps: ['en: neutral, two N donors: L<sub>2</sub>, bidentate. Two of them give 4 donor atoms.', 'Oxalate: charge 2\u2212, two O donors: X<sub>2</sub>, bidentate. That adds 2 more donors.', 'CN = 4 + 2 = 6. Complex charge is +1, so Co = +1 \u2212 (0 + 0 \u2212 2) = +3.'], a: 'CN 6, Co(III), octahedral.' },
      { q: 'Why is [Cu(en)<sub>2</sub>]<sup>2+</sup> more stable than [Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>?', steps: ['Both have four Cu\u2013N bonds, so \u0394H is similar.', 'Substituting 4 NH<sub>3</sub> by 2 en releases 4 NH<sub>3</sub> and consumes only 2 en (net +2 particles).'], a: 'The chelate effect: the larger increase in entropy (more free molecules) makes the en complex more stable.' }
    ],
    mistakes: ['Assuming all d<sup>8</sup> four-coordinate complexes are square planar. Weak-field, small-metal ones (e.g. [NiCl<sub>4</sub>]<sup>2\u2212</sup>) are tetrahedral.', 'Labelling oxalate as L<sub>2</sub>. It is anionic at each O, so it is X<sub>2</sub> (denticity 2).', 'Confusing ambidentate (one atom at a time, either of two) with bidentate (two atoms at once).', 'Explaining the chelate effect with bond strength. It is mainly an entropy effect.'],
    check: [
      { q: 'What geometry would you expect for [Ag(CN)<sub>2</sub>]<sup>\u2212</sup>?', a: 'Linear (CN 2, d<sup>10</sup>).' },
      { q: 'Is NO<sub>2</sub><sup>\u2212</sup> bidentate or ambidentate?', a: 'Ambidentate: it can bind through N (nitro) or O (nitrito), but one at a time.' },
      { q: 'How many donor atoms does EDTA<sup>4\u2212</sup> use, and what is its denticity?', a: 'Six (two N and four carboxylate O): hexadentate.' }
    ],
    src: [OS, HSH, MFT]
  };

  /* ================= 3. Isomerism ================= */
  const O = (x, y, labs, t1, t2) => oct(x, y, 40, labs) + cap(x, y + 74, t1, t2);
  const figIso = F.svg(640, 238,
    O(80, 62, ['B', 'A', 'A', 'A', 'A', 'B'], 'cis-MA\u2084B\u2082', 'B ligands 90\u00b0 apart') +
    O(240, 62, ['B', 'B', 'A', 'A', 'A', 'A'], 'trans-MA\u2084B\u2082', 'B ligands 180\u00b0 apart') +
    O(400, 62, ['B', 'A', 'A', 'B', 'B', 'A'], 'fac-MA\u2083B\u2083', 'three B on one face') +
    O(560, 62, ['B', 'B', 'A', 'B', 'A', 'A'], 'mer-MA\u2083B\u2083', 'three B in a meridian') +
    F.T(320, 200, 'In every drawing the six positions are at 90\u00b0 or 180\u00b0 to the centre metal. A and B are two different ligands.', { s: 11, f: F.MUT }) +
    F.T(320, 218, 'dashed = away from you, heavy = toward you', { s: 11, f: F.MUT }),
    'Four octahedral isomers: cis and trans MA4B2 and fac and mer MA3B3, with B ligands highlighted in orange');
  LT['i6.so'] = {
    title: 'Isomerism in coordination compounds',
    lead: 'Isomers have the same formula but a different arrangement of atoms. Coordination compounds have more isomer types than any other family, and the ability to name the type and count the isomers is tested constantly. The trick is a short list of categories and a systematic way to count.',
    goals: ['Classify isomers as structural or stereoisomers and name the subtypes.', 'Recognise cis/trans, fac/mer and optical isomers in octahedral complexes.', 'Count the isomers of common formulas (MA<sub>4</sub>B<sub>2</sub>, MA<sub>3</sub>B<sub>3</sub>, M(AA)<sub>3</sub>, M(AA)<sub>2</sub>X<sub>2</sub>).', 'Decide whether a complex is chiral.'],
    body: [
      { t: 'h', x: 'The family tree' },
      { t: 'tbl', head: ['Type', 'What differs', 'Example'], rows: [
        ['<b>Ionization</b>', 'which ion is a ligand and which is a counter-ion', '[Co(NH<sub>3</sub>)<sub>5</sub>Br]SO<sub>4</sub> and [Co(NH<sub>3</sub>)<sub>5</sub>SO<sub>4</sub>]Br'],
        ['<b>Hydrate (solvate)</b>', 'water inside versus outside the sphere', '[Cr(OH<sub>2</sub>)<sub>6</sub>]Cl<sub>3</sub> (violet) and [Cr(OH<sub>2</sub>)<sub>5</sub>Cl]Cl<sub>2</sub>\u00b7H<sub>2</sub>O (blue-green)'],
        ['<b>Linkage</b>', 'which donor atom of an ambidentate ligand binds', '[Co(NH<sub>3</sub>)<sub>5</sub>(NO<sub>2</sub>)]<sup>2+</sup> (nitro, N) and [Co(NH<sub>3</sub>)<sub>5</sub>(ONO)]<sup>2+</sup> (nitrito, O)'],
        ['<b>Coordination</b>', 'ligands swapped between two metal centres', '[Co(NH<sub>3</sub>)<sub>6</sub>][Cr(CN)<sub>6</sub>] and [Cr(NH<sub>3</sub>)<sub>6</sub>][Co(CN)<sub>6</sub>]'],
        ['<b>Geometric</b> (stereo)', 'spatial arrangement; same connectivity', 'cis- and trans-[Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>]; fac and mer'],
        ['<b>Optical</b> (stereo)', 'non-superimposable mirror images (enantiomers)', '\u0394- and \u039b-[Co(en)<sub>3</sub>]<sup>3+</sup>']] },
      { t: 'p', x: `Ionization, hydrate, linkage and coordination isomers are <b>structural (constitutional)</b> isomers: the bonds themselves are different. Geometric and optical isomers are <b>stereoisomers</b>: the same bonds in a different 3D arrangement.${c(1)}` },
      { t: 'call', k: 'Key idea', x: 'To classify a pair, ask in order: (1) Are the same atoms bonded to the metal? If not, it is structural; then find out what moved (the counter-ion, a water, which donor atom, or a ligand between metals). (2) If yes, are they mirror images that will not superimpose (optical), or just different arrangements (geometric)?' },
      { t: 'h', x: 'Geometric isomers' },
      { t: 'p', x: `In an octahedron, two ligands are either 90\u00b0 apart (<b>cis</b>) or 180\u00b0 apart (<b>trans</b>). When there are three of each of two ligands, either all three sit on the corners of one triangular face (<b>fac</b>, facial) or lie around the metal in a plane that cuts through it (<b>mer</b>, meridional, with two of the three trans to each other).${c(2)}` },
      { t: 'fig', svg: figIso, cap: '<b>Figure 1.</b> Octahedral geometric isomers. MA<sub>4</sub>B<sub>2</sub> has two (cis, trans). MA<sub>3</sub>B<sub>3</sub> has two (fac, mer). Square-planar MA<sub>2</sub>B<sub>2</sub> also has cis and trans forms (cisplatin is cis-[Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>]).' },
      { t: 'h', x: 'Optical isomers' },
      { t: 'p', x: `A complex is chiral if it has no mirror plane and no centre of inversion (no improper rotation axis). The classic case is a tris-chelate such as [Co(en)<sub>3</sub>]<sup>3+</sup>, which looks like a three-bladed propeller; the two enantiomers are labelled \u0394 (right-handed twist) and \u039b (left-handed).${c(2)} cis-[M(AA)<sub>2</sub>X<sub>2</sub>] is also chiral, but its trans isomer has a mirror plane and is not. Enantiomers have identical properties except for their interaction with plane-polarised light (equal and opposite rotation) and with other chiral molecules.` },
      { t: 'h', x: 'Counting isomers' },
      { t: 'p', x: 'Count geometric arrangements first, then check each for chirality (does it have a mirror image that does not superimpose?). A is a monodentate ligand, AA a symmetric bidentate.' },
      { t: 'tbl', head: ['Formula', 'Geometric isomers', 'Total stereoisomers'], rows: [
        ['octahedral MA<sub>5</sub>B', '1', '1'],
        ['octahedral MA<sub>4</sub>B<sub>2</sub>', '2 (cis, trans)', '2'],
        ['octahedral MA<sub>3</sub>B<sub>3</sub>', '2 (fac, mer)', '2'],
        ['octahedral M(AA)<sub>3</sub>', '1', '2 (\u0394, \u039b)'],
        ['octahedral M(AA)<sub>2</sub>X<sub>2</sub>', '2 (cis, trans)', '3 (trans + cis pair)'],
        ['octahedral MA<sub>2</sub>B<sub>2</sub>C<sub>2</sub>', '5', '6 (one geometric isomer is chiral)'],
        ['square planar MA<sub>2</sub>B<sub>2</sub>', '2', '2'],
        ['square planar MABCD', '3', '3'],
        ['tetrahedral MA<sub>2</sub>B<sub>2</sub>', '1', '1'],
        ['tetrahedral MABCD', '1', '2 (chiral)']] },
      { t: 'p', x: 'Counting trick for MA<sub>2</sub>B<sub>2</sub>C<sub>2</sub>: first pick where the two A\'s go (trans or cis), then place B and C in the remaining positions. This gives the five geometric isomers; only one of them (all three pairs cis) lacks a mirror plane, so it exists as two enantiomers, for six stereoisomers in total.' },
      { t: 'call', k: 'Watch out', x: 'A tetrahedral complex with only two kinds of ligand (MA<sub>2</sub>B<sub>2</sub>) has no cis/trans isomers: every pair of ligand positions is 109.5\u00b0 apart. Cis/trans needs a square plane or an octahedron.' }
    ],
    ex: [
      { q: 'Classify the isomer pair [Co(NH<sub>3</sub>)<sub>5</sub>Cl]Br and [Co(NH<sub>3</sub>)<sub>5</sub>Br]Cl.', steps: ['The donor atoms on the metal differ: Cl versus Br inside the sphere.', 'The ligand and counter-ion have swapped places.'], a: 'Ionization isomers. (Adding Ag<sup>+</sup> precipitates AgBr from the first and AgCl from the second.)' },
      { q: 'How many stereoisomers does [Co(en)<sub>2</sub>Cl<sub>2</sub>]<sup>+</sup> have?', steps: ['Treat en as AA, giving M(AA)<sub>2</sub>X<sub>2</sub>. The two Cl can be trans or cis: 2 geometric isomers.', 'trans has a mirror plane: achiral, 1 isomer.', 'cis has no mirror plane and exists as \u0394 and \u039b: 2 isomers.'], a: '3 stereoisomers (trans, \u0394-cis, \u039b-cis).' },
      { q: 'Is fac-[Co(NH<sub>3</sub>)<sub>3</sub>Cl<sub>3</sub>] chiral?', steps: ['Three NH<sub>3</sub> on one face, three Cl on the opposite face.', 'A mirror plane passes through the metal and one NH<sub>3</sub> and one Cl, swapping the other two of each.'], a: 'No, it is achiral (it has mirror planes), as is mer.' }
    ],
    mistakes: ['Calling [Co(NH<sub>3</sub>)<sub>5</sub>(NO<sub>2</sub>)]<sup>2+</sup> and [Co(NH<sub>3</sub>)<sub>5</sub>(ONO)]<sup>2+</sup> ionization isomers; the metal\u2013donor atom changes, so they are linkage isomers.', 'Forgetting that cis-M(AA)<sub>2</sub>X<sub>2</sub> is chiral. People count 2 isomers instead of 3.', 'Looking for cis/trans in tetrahedral complexes.', 'Counting a pair twice after rotating the same molecule. Rotate one drawing in your head (or on paper) to see whether it matches before calling it new.'],
    check: [
      { q: 'How many geometric isomers does square-planar [Pt(NH<sub>3</sub>)(py)ClBr] have?', a: 'Three (MABCD in a square plane).' },
      { q: 'Name the isomer type: [Cr(OH<sub>2</sub>)<sub>6</sub>]Cl<sub>3</sub> and [Cr(OH<sub>2</sub>)<sub>5</sub>Cl]Cl<sub>2</sub>\u00b7H<sub>2</sub>O.', a: 'Hydrate (solvate) isomers: water inside versus outside the coordination sphere.' },
      { q: 'What is the difference between \u0394 and \u039b in [Co(en)<sub>3</sub>]<sup>3+</sup>?', a: 'They are enantiomers: mirror-image propellers with opposite handedness.' }
    ],
    src: [OS, MFT, HSH]
  };
})();
