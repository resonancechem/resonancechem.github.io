/* Unit 4: Structures of Solids. Textbook lessons for Learn mode (unit cells, ionic solids, thermodynamics, defects and bands). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS106 = { c: 'OpenStax, Chemistry 2e, Section 10.6 "Lattice Structures in Crystalline Solids".', u: 'https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids' };
  const OS75 = { c: 'OpenStax, Chemistry 2e, Section 7.5 "Strengths of Ionic and Covalent Bonds" (lattice energy and the Born-Haber cycle).', u: 'https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds' };
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 7 (the solid state).' };
  const HSH = { c: 'Housecroft, C. E.; Sharpe, A. G. Inorganic Chemistry, 5th ed.; Pearson: Harlow, 2018; Chapters 6 and 7 (bonding in solids; ionic lattices and band theory).' };
  const WST = { c: 'West, A. R. Solid State Chemistry and Its Applications, 2nd ed.; Wiley: Chichester, 2014 (defects, doping and band structure).' };
  const SHA = { c: 'Shannon, R. D. Revised Effective Ionic Radii and Systematic Studies of Interatomic Distances in Halides and Chalcogenides. Acta Cryst. A 1976, 32, 751-767.' };

  /* ---------- cube drawing helper ---------- */
  const cubeFig = (x, y, s, pts, edges = true) => {
    const dx = 0.55 * s, dy = 0.33 * s;
    const P = (i, j, k) => [x + i * s + k * dx, y + (1 - j) * s - k * dy + dy];
    let b = '';
    if (edges) {
      const E = [[0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]];
      E.forEach(e => { const a = P(e[0], e[1], e[2]), d = P(e[3], e[4], e[5]); b += F.L(a[0], a[1], d[0], d[1], { c: F.MUT, w: 1.4, d: (e[2] === 1 && e[5] === 1) || (e[0] === 0 && e[1] === 0 && e[3] === 0 && e[4] === 0) ? '3 3' : '' }); });
    }
    // draw back to front (k descending)
    pts.slice().sort((p, q) => q[2] - p[2]).forEach(p => {
      const a = P(p[0], p[1], p[2]);
      b += `<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="${p[3] || 7}" fill="${p[4] || F.ACC}" fill-opacity=".85" stroke="${F.INK}" stroke-width="1.4"/>`;
    });
    return b;
  };
  const corners = (r, f) => { const a = []; for (const i of [0, 1]) for (const j of [0, 1]) for (const k of [0, 1]) a.push([i, j, k, r, f]); return a; };
  const faces = (r, f) => [[.5, .5, 0], [.5, .5, 1], [.5, 1, .5], [.5, 0, .5], [0, .5, .5], [1, .5, .5]].map(p => [...p, r, f]);
  const edgesMid = (r, f) => [[.5, 0, 0], [.5, 1, 0], [.5, 0, 1], [.5, 1, 1], [0, .5, 0], [1, .5, 0], [0, .5, 1], [1, .5, 1], [0, 0, .5], [1, 0, .5], [0, 1, .5], [1, 1, .5]].map(p => [...p, r, f]);

  /* ================= 1. Unit cells and packing ================= */
  const figCubes = F.svg(640, 230,
    cubeFig(24, 36, 100, corners(7, F.ACC)) + F.T(94, 196, 'simple cubic', { s: 13, w: 700 }) + F.T(94, 214, '1 atom per cell', { s: 11, f: F.MUT }) +
    cubeFig(244, 36, 100, [...corners(7, F.ACC), [.5, .5, .5, 7, F.ACC]]) + F.T(314, 196, 'body-centred cubic', { s: 13, w: 700 }) + F.T(314, 214, '2 atoms per cell', { s: 11, f: F.MUT }) +
    cubeFig(464, 36, 100, [...corners(7, F.ACC), ...faces(7, F.ACC)]) + F.T(534, 196, 'face-centred cubic', { s: 13, w: 700 }) + F.T(534, 214, '4 atoms per cell', { s: 11, f: F.MUT }),
    'Simple cubic, body-centred cubic and face-centred cubic unit cells with atoms at corners, the body centre and face centres');
  const layer = (y, off, t) => { let s = F.T(30, y + 6, t, { s: 17, w: 700 }); for (let i = 0; i < 6; i++) s += `<circle cx="${70 + i * 34 + off}" cy="${y}" r="17" fill="${t === 'A' ? F.ACC : t === 'B' ? F.ACC2 : '#d9b36a'}" fill-opacity=".85" stroke="${F.INK}" stroke-width="1.4"/>`; return s; };
  const figStack = F.svg(640, 230,
    F.T(150, 22, 'hcp: ABAB...', { s: 14, w: 700 }) + layer(60, 0, 'A') + layer(92, 11, 'B') + layer(124, 0, 'A') + F.T(150, 192, 'third layer sits over the first', { s: 11, f: F.MUT }) +
    F.T(470, 22, 'ccp (fcc): ABCABC...', { s: 14, w: 700 }) + `<g transform="translate(320 0)">` + layer(60, 0, 'A') + layer(92, 11, 'B') + layer(124, 22, 'C') + `</g>` + F.T(470, 192, 'third layer sits over new holes', { s: 11, f: F.MUT }) + F.L(320, 20, 320, 205, { c: F.LINE, w: 1, d: '3 4' }),
    'Stacking sequences of close packed layers: A B A B for hexagonal close packing and A B C A B C for cubic close packing');
  const figPack = F.bars([52.4, 68, 74], ['simple cubic', 'body-centred', 'close packed'], { ymax: 100, ticks: 5, dec: 0, vdec: 1, sub: ['CN 6', 'CN 8', 'CN 12 (fcc and hcp)'], ylabel: 'packing efficiency (%)', label: 'Bar chart of packing efficiency: simple cubic 52 percent, body centred cubic 68 percent, close packed 74 percent' });
  LT['i4.uc'] = {
    title: 'Unit cells, packing and holes',
    lead: 'A crystal is one small box repeated in three dimensions. If you understand the box (the unit cell) and how to count what is inside it, you can work out the formula, the density and the coordination of any simple solid.',
    goals: ['Count the atoms in simple, body-centred and face-centred cubic cells using the sharing rule.', 'Relate edge length to atomic radius and compute packing efficiency and density.', 'Distinguish hcp from ccp stacking.', 'Count octahedral and tetrahedral holes in a close-packed array.'],
    body: [
      { t: 'h', x: 'The unit cell and the sharing rule' },
      { t: 'p', x: `The <b>unit cell</b> is the smallest repeating box that reproduces the whole crystal when stacked in every direction. In a cubic cell, an atom is shared with neighbouring cells, so only a fraction of it belongs to this cell: a <b>corner</b> atom is shared by 8 cells (counts 1/8), an <b>edge</b> atom by 4 (1/4), a <b>face</b> atom by 2 (1/2), and an atom in the <b>body</b> centre by none (counts 1).${c(1)}` },
      { t: 'fig', svg: figCubes, cap: '<b>Figure 1.</b> The three cubic cells for metals. Counting: simple cubic 8 \u00d7 1/8 = 1; body-centred 8 \u00d7 1/8 + 1 = 2; face-centred 8 \u00d7 1/8 + 6 \u00d7 1/2 = 4. All atoms are the same element. They are drawn small so you can see the positions; in a real crystal they touch.' },
      { t: 'h', x: 'Where the atoms touch' },
      { t: 'p', x: 'Atoms are touching spheres of radius r. Which atoms touch decides how the cell edge a relates to r:' },
      { t: 'tbl', head: ['Cell', 'Atoms touch along', 'Edge a', 'Coordination number', 'Examples'], rows: [
        ['simple cubic', 'cell edge', 'a = 2r', '6', 'Po (the only metal)'],
        ['body-centred cubic', 'body diagonal (4r)', 'a = 4r/\u221a3', '8', 'Fe (\u03b1), Cr, W, alkali metals'],
        ['face-centred cubic', 'face diagonal (4r)', 'a = 2\u221a2 r', '12', 'Cu, Ag, Au, Al, Ni, Pb']] },
      { t: 'p', x: `<b>Packing efficiency</b> is the fraction of the cell's volume filled by atoms: (atoms per cell \u00d7 4\u03c0r\u00b3/3) \u00f7 a\u00b3. For fcc this gives 4 \u00d7 (4\u03c0r\u00b3/3) \u00f7 (2\u221a2 r)\u00b3 = \u03c0/(3\u221a2) = 0.740. For bcc it is \u03c0\u221a3/8 = 0.680, and for simple cubic \u03c0/6 = 0.524.${c(1)}` },
      { t: 'fig', svg: figPack, cap: '<b>Figure 2.</b> The more neighbours each atom has, the less empty space is left. 74% is the maximum possible for equal spheres packed in a lattice.' },
      { t: 'h', x: 'Close packing: two ways to stack layers' },
      { t: 'p', x: `A flat layer of equal spheres packs best with each sphere touching six others. The next layer sits in the dips of the first (call the layers A and B). The third layer then has two choices: directly over the first layer, giving <b>ABAB</b> stacking and <b>hexagonal close packing</b> (hcp), or over the other set of dips, giving <b>ABCABC</b> and <b>cubic close packing</b> (ccp), which is the same structure as the face-centred cubic cell viewed along its body diagonal.${c(1)} Both have packing efficiency 74% and coordination number 12. Mg, Zn, Co and Ti are hcp; Cu, Ag, Au, Al and Ni are ccp.` },
      { t: 'fig', svg: figStack, cap: '<b>Figure 3.</b> Schematic stacking sequences, seen from the side. Layer B is shifted by one third of the sphere spacing to sit in the dips of A. In ABC stacking, C is shifted by two thirds, so it sits over the dips that A did not use. ABC stacking runs along the body diagonal of the fcc cell.' },
      { t: 'h', x: 'Holes in a close-packed array' },
      { t: 'p', x: `The gaps between close-packed spheres are where small ions sit in ionic solids. For <b>N</b> spheres there are <b>N octahedral holes</b> (each surrounded by 6 spheres) and <b>2N tetrahedral holes</b> (each surrounded by 4). A hole can hold a sphere of radius up to 0.414 r (octahedral) or 0.225 r (tetrahedral) without pushing the host spheres apart.${c(1)} In an fcc cell with 4 host atoms there are therefore 4 octahedral holes (one at the cell centre and 12 edge midpoints \u00d7 1/4 = 3) and 8 tetrahedral holes (all inside the cell).` },
      { t: 'call', k: 'Key idea', x: 'Density of a crystal: \u03c1 = (Z \u00d7 M) \u00f7 (N<sub>A</sub> \u00d7 a\u00b3), where Z is the number of formula units per cell, M the molar mass and a the edge length. Convert a from pm to cm (1 pm = 10<sup>\u221210</sup> cm) before cubing.' }
    ],
    ex: [
      { q: 'Copper is face-centred cubic with a = 361 pm. Calculate its density (M = 63.55 g/mol).', steps: ['Z = 4 atoms per fcc cell.', 'a = 361 pm = 3.61 \u00d7 10<sup>\u22128</sup> cm, so a\u00b3 = 4.70 \u00d7 10<sup>\u221223</sup> cm\u00b3.', 'Mass of cell = 4 \u00d7 63.55 \u00f7 6.022 \u00d7 10<sup>23</sup> = 4.22 \u00d7 10<sup>\u221222</sup> g.', '\u03c1 = 4.22 \u00d7 10<sup>\u221222</sup> g \u00f7 4.70 \u00d7 10<sup>\u221223</sup> cm\u00b3.'], a: '\u03c1 \u2248 8.97 g/cm\u00b3, close to the measured 8.96 g/cm\u00b3.' },
      { q: 'Find the atomic radius of tungsten (bcc, a = 316 pm).', steps: ['In bcc the atoms touch along the body diagonal, which is \u221a3 a = 4r.', 'r = \u221a3 \u00d7 316 pm \u00f7 4.'], a: 'r \u2248 137 pm.' },
      { q: 'How many tetrahedral and octahedral holes are there in a cubic close-packed array of 100 atoms?', steps: ['Octahedral holes = N = 100.', 'Tetrahedral holes = 2N = 200.'], a: '100 octahedral and 200 tetrahedral holes.' }
    ],
    mistakes: ['Counting every atom drawn on the cell as a whole atom. Corner, edge and face atoms are shared.', 'Mixing up which atoms touch: in bcc the corner atoms do not touch each other; they touch the centre atom.', 'Forgetting to convert pm to cm before cubing the edge length in a density calculation.', 'Mixing up hcp and ccp. hcp repeats every two layers (ABAB) and ccp every three (ABC).'],
    check: [
      { q: 'How many atoms are in a simple cubic, bcc and fcc cell?', a: '1, 2 and 4.' },
      { q: 'Why is the coordination number of fcc and hcp 12?', a: 'Each atom touches 6 in its own layer, 3 in the layer above and 3 in the layer below.' },
      { q: 'An fcc metal has atomic radius 144 pm. What is a?', a: 'a = 2\u221a2 r = 2.828 \u00d7 144 pm = 407 pm.' }
    ],
    src: [OS106, MFT, HSH]
  };

  /* ================= 2. Ionic solids ================= */
  const figStruct = F.svg(640, 230,
    cubeFig(40, 36, 100, [...corners(10, F.ACC2), [.5, .5, .5, 9, F.ACC]]) + F.T(110, 196, 'CsCl', { s: 14, w: 700 }) + F.T(110, 214, 'Cs\u207a in the cube centre, CN 8:8', { s: 11, f: F.MUT }) +
    cubeFig(330, 36, 100, [...corners(9, F.ACC2), ...faces(9, F.ACC2), ...edgesMid(6, F.ACC), [.5, .5, .5, 6, F.ACC]]) + F.T(400, 196, 'NaCl (rock salt)', { s: 14, w: 700 }) + F.T(400, 214, 'Cl\u207b fcc, Na\u207a in all octahedral holes, CN 6:6', { s: 11, f: F.MUT }),
    'Unit cells of caesium chloride and sodium chloride');
  const figRR = (() => {
    const x = v => 40 + (v - 0.1) / 0.95 * 560, y0 = 96;
    let s = F.L(40, y0, 600, y0, { w: 2.2 });
    [[0.155, 0.225, 'CN 3', 'trigonal'], [0.225, 0.414, 'CN 4', 'tetrahedral'], [0.414, 0.732, 'CN 6', 'octahedral'], [0.732, 1.0, 'CN 8', 'cubic']].forEach((z, i) => {
      s += F.R(x(z[0]), y0 - 34, x(z[1]) - x(z[0]), 34, { f: i % 2 ? F.SOFT : F.CARD, r: 0, w: 1.4 }) + F.T((x(z[0]) + x(z[1])) / 2, y0 - (i ? 20 : 12), z[2], { s: i ? 13 : 9, w: 700 }) + (i ? F.T((x(z[0]) + x(z[1])) / 2, y0 - 6, z[3], { s: 10, f: F.MUT }) : '');
    });
    [0.155, 0.225, 0.414, 0.732, 1.0].forEach(v => { s += F.L(x(v), y0, x(v), y0 + 8, { w: 1.5 }) + F.T(x(v) + (v === 0.155 ? -12 : v === 0.225 ? 12 : 0), y0 + 24, v.toFixed(3).replace(/0$/, ''), { s: 11 }); });
    [['ZnS', 0.33, F.ACC], ['NaCl', 0.56, F.ACC2], ['CsCl', 0.96, F.ACC]].forEach(m => { s += `<polygon points="${x(m[1])},${y0 + 2} ${x(m[1]) - 7},${y0 + 16} ${x(m[1]) + 7},${y0 + 16}" fill="${m[2]}" stroke="${F.INK}" stroke-width="1.3" transform="translate(0 30)"/>` + F.T(x(m[1]), y0 + 66, `${m[0]} ${m[1]}`, { s: 12, w: 700 }); });
    return F.svg(640, 190, s + F.T(320, 176, 'radius ratio r\u208a / r\u208b', { s: 12, f: F.MUT }), 'Number line of radius ratio from 0.155 to 1.0 with coordination number zones 3, 4, 6 and 8 and markers for ZnS, NaCl and CsCl');
  })();
  LT['i4.is'] = {
    title: 'Ionic solids: structure types and the radius ratio',
    lead: 'Most simple ionic crystals are close-packed or simple-cubic arrays of the larger ion (usually the anion) with the smaller ion tucked into the holes. Which holes it picks depends mainly on the ratio of the two radii.',
    goals: ['Identify the rock salt, CsCl, zinc blende, wurtzite and fluorite structures from the cell contents.', 'Count formula units per cell and coordination numbers.', 'Use the radius ratio to predict coordination number, and say when it fails.', 'Connect structure type to lattice energy.'],
    body: [
      { t: 'h', x: 'Anions pack, cations fill holes' },
      { t: 'p', x: `In a simple ionic structure the larger ions (normally anions) form the array and the smaller ions occupy holes. Small cations usually go into tetrahedral holes, larger ones into octahedral holes, and the largest need the cubic site of a simple-cubic array.${c(1)} Two rules always hold: the crystal is electrically neutral overall, and each ion is surrounded by as many oppositely charged ions as it can fit.` },
      { t: 'fig', svg: figStruct, cap: '<b>Figure 1.</b> CsCl (cubic site, 8:8) and NaCl (octahedral holes, 6:6). Large circles are the anions. In NaCl, 8 \u00d7 1/8 + 6 \u00d7 1/2 = 4 Cl\u207b and 12 \u00d7 1/4 + 1 = 4 Na\u207a per cell. In CsCl, 1 Cs\u207a and 8 \u00d7 1/8 = 1 Cl\u207b. CsCl is a <i>simple cubic</i> lattice with a two-ion basis, not body-centred cubic, because the centre ion differs from the corner ion.' },
      { t: 'tbl', head: ['Structure', 'Anion array', 'Cation sites', 'CN (cation : anion)', 'Formula units per cell', 'Examples'], rows: [
        ['rock salt', 'fcc', 'all octahedral holes', '6 : 6', '4', 'NaCl, MgO, LiF, AgCl'],
        ['caesium chloride', 'simple cubic', 'cube centre', '8 : 8', '1', 'CsCl, CsBr'],
        ['zinc blende (sphalerite)', 'fcc', 'half the tetrahedral holes', '4 : 4', '4', 'ZnS, CuCl, GaAs'],
        ['wurtzite', 'hcp', 'half the tetrahedral holes', '4 : 4', '2', 'ZnS (hex.), ZnO, CdS'],
        ['fluorite', 'Ca\u00b2\u207a fcc', 'F\u207b in all tetrahedral holes', '8 : 4', '4', 'CaF\u2082, UO\u2082, ZrO\u2082'],
        ['antifluorite', 'O\u00b2\u207b fcc', 'Li\u207a in all tetrahedral holes', '4 : 8', '4', 'Li\u2082O, Na\u2082O'],
        ['rutile', 'distorted hcp', 'half the octahedral holes', '6 : 3', '2', 'TiO\u2082, SnO\u2082, MgF\u2082']] },
      { t: 'p', x: `Check the zinc blende count: Zn\u00b2\u207a fills <i>half</i> of the 8 tetrahedral holes (4 of them) around 4 S\u00b2\u207b, so the formula is ZnS. In fluorite the 4 Ca\u00b2\u207a are matched with <i>all</i> 8 tetrahedral holes, giving CaF<sub>2</sub>. The coordination numbers must also balance the formula: for A<sub>m</sub>X<sub>n</sub>, m \u00d7 CN(A) = n \u00d7 CN(X). In CaF<sub>2</sub>, 1 \u00d7 8 = 2 \u00d7 4.` },
      { t: 'h', x: 'The radius ratio' },
      { t: 'p', x: `An ion is most stable with as many neighbours as possible, provided it can touch them all. Treat ions as hard spheres. A cation that is too small for a site does not touch its neighbours, and a cation that is too big would push the anions apart. Geometry gives the smallest ratio r<sub>+</sub>/r<sub>\u2212</sub> at which the anions around a cation can all touch it while touching one another: 0.225 for four neighbours, 0.414 for six, and 0.732 for eight.${c(1)}` },
      { t: 'fig', svg: figRR, cap: `<b>Figure 2.</b> Radius ratio zones. Ratios use Shannon effective ionic radii: Zn\u00b2\u207a (CN 4) 60 pm, Na\u207a 102 pm, Cs\u207a (CN 8) 174 pm, S\u00b2\u207b 184 pm, Cl\u207b 181 pm.${c(2)}` },
      { t: 'p', x: 'The rule is a guide, not a law. It is right for NaCl (0.56, octahedral), CsCl (0.96, cubic) and ZnS (0.33, tetrahedral), but fails for many compounds. LiBr has Li\u207a 76 pm and Br\u207b 196 pm, ratio 0.39, which predicts tetrahedral, yet it adopts the rock salt structure. Reasons: ions are not hard spheres, bonding has some covalent character, and when anions are large they touch each other first.' },
      { t: 'call', k: 'Watch out', x: 'Use <i>cation radius divided by anion radius</i>, always less than 1 for normal salts, and use radii for the correct coordination number (a Cs\u207a radius in CN 8 is larger than in CN 6). Do not apply the ratio to compounds that are mostly covalent.' }
    ],
    ex: [
      { q: 'Predict the coordination number of K\u207a in KCl and name the structure type. Radii: K\u207a 138 pm, Cl\u207b 181 pm.', steps: ['Ratio = 138 \u00f7 181 = 0.76.', '0.76 is just above 0.732, so the rule predicts coordination 8 (CsCl type).'], a: 'The rule predicts CN 8, but KCl really is a rock salt crystal (CN 6), because 0.76 is so close to the border. This is a good example of the limits of the rule.' },
      { q: 'How many formula units are in the unit cell of CaF<sub>2</sub>, and what are the coordination numbers?', steps: ['Ca\u00b2\u207a occupies an fcc array: 8 \u00d7 1/8 + 6 \u00d7 1/2 = 4.', 'F\u207b occupies all 8 tetrahedral holes inside the cell: 8.', '4 Ca : 8 F gives the formula CaF<sub>2</sub> and Z = 4.', 'Each F\u207b is tetrahedral (4 Ca\u00b2\u207a). Each Ca\u00b2\u207a has 8 F\u207b (cube).'], a: 'Z = 4; CN(Ca) = 8, CN(F) = 4.' },
      { q: 'Calculate the density of NaCl (rock salt, a = 564 pm, M = 58.44 g/mol).', steps: ['Z = 4 formula units per cell.', 'a\u00b3 = (5.64 \u00d7 10<sup>\u22128</sup> cm)\u00b3 = 1.794 \u00d7 10<sup>\u221222</sup> cm\u00b3.', 'Mass = 4 \u00d7 58.44 \u00f7 6.022 \u00d7 10<sup>23</sup> = 3.882 \u00d7 10<sup>\u221222</sup> g.'], a: '\u03c1 = 3.882 \u00d7 10<sup>\u221222</sup> \u00f7 1.794 \u00d7 10<sup>\u221222</sup> = 2.16 g/cm\u00b3.' }
    ],
    mistakes: ['Dividing anion by cation. The ratio is r<sub>+</sub>/r<sub>\u2212</sub> and is below 1.', 'Forgetting that the cation and anion counts must satisfy the formula (check m \u00d7 CN(A) = n \u00d7 CN(X)).', 'Treating the radius ratio as a rule that never fails.', 'Using the same ionic radius for every coordination number.'],
    check: [
      { q: 'How many Na\u207a and Cl\u207b are in the NaCl cell?', a: '4 of each.' },
      { q: 'Why is the CN of CsCl 8 but NaCl 6?', a: 'Cs\u207a is larger relative to Cl\u207b (ratio 0.96 versus 0.56), so 8 anions can touch it.' },
      { q: 'What fraction of the tetrahedral holes does Zn\u00b2\u207a occupy in zinc blende?', a: 'Half. There are 2 tetrahedral holes per S\u00b2\u207b but only 1 Zn\u00b2\u207a per S\u00b2\u207b.' }
    ],
    src: [OS106, SHA, MFT, HSH]
  };

  /* ================= 3. Thermodynamics ================= */
  const bh = (() => {
    const lv = [[0, ['Na(s)', '+ \u00bd Cl\u2082(g)']], [107, ['Na(g)', '+ \u00bd Cl\u2082(g)']], [229, ['Na(g)', '+ Cl(g)']], [725, ['Na\u207a(g) + e\u207b', '+ Cl(g)']], [376, ['Na\u207a(g)', '+ Cl\u207b(g)']], [-411, ['NaCl(s)', '']]];
    const k = 0.36, y = v => 56 + (725 - v) * k, x0 = i => 70 + i * 96, bw = 58;
    let s = F.defs;
    lv.forEach((l, i) => {
      const yy = y(l[0]), up = i === 3;
      s += F.L(x0(i), yy, x0(i) + bw, yy, { w: 3.2 });
      const ty = up ? yy - 30 : yy + 20;
      s += F.T(x0(i) + bw / 2, ty, l[1][0], { s: 10 }) + (l[1][1] ? F.T(x0(i) + bw / 2, ty + 14, l[1][1], { s: 10 }) : '') + F.T(x0(i) + bw / 2, up ? yy - 46 : ty + (l[1][1] ? 30 : 16), (l[0] > 0 ? '+' : l[0] < 0 ? '\u2212' : '') + Math.abs(l[0]), { s: 12, w: 700, f: F.ACC2 });
    });
    const steps = [['+107', 0, 1], ['+122', 1, 2], ['+496', 2, 3], ['\u2212349', 3, 4], ['\u2212787', 4, 5]];
    steps.forEach(([t, a, b], n) => {
      const xx = x0(a) + bw + 19, y1 = y(lv[a][0]), y2 = y(lv[b][0]), dirDown = y2 > y1;
      s += F.L(x0(a) + bw, y1, xx, y1, { c: F.LINE, w: 1, d: '3 3' }) + F.L(x0(b), y2, xx, y2, { c: F.LINE, w: 1, d: '3 3' }) + F.L(xx, y1, xx, y2 + (dirDown ? -8 : 8), { w: 2.2 }) + `<polygon points="${xx},${y2} ${xx - 5},${y2 + (dirDown ? -10 : 10)} ${xx + 5},${y2 + (dirDown ? -10 : 10)}" fill="${F.INK}"/>` + F.T(xx, (y1 + y2) / 2 + 4, '(' + (n + 1) + ') ' + t, { s: 11, w: 700, a: 'end' }).replace('text-anchor="end"', 'text-anchor="end"').replace(`x="${xx}"`, `x="${xx - 7}"`);
    });
    s += F.L(32, y(0), 32, y(-411) - 8, { c: F.ACC2, w: 2.8 }) + `<polygon points="32,${y(-411)} 27,${y(-411) - 10} 37,${y(-411) - 10}" fill="${F.ACC2}"/>` + `<text transform="translate(20 ${y(-200)}) rotate(-90)" font-size="15" fill="${F.INK}" text-anchor="middle">\u0394Hf = \u2212411</text>`;
    s += F.T(320, 56 + 1136 * k + 40, '(1) sublimation   (2) \u00bd bond dissociation   (3) ionization   (4) electron attachment', { s: 10, f: F.MUT }) + F.T(320, 56 + 1136 * k + 56, '(5) lattice formation (released energy U = 787)', { s: 10, f: F.MUT });
    return F.svg(640, 56 + 1136 * k + 70, s, 'Born-Haber energy level diagram for sodium chloride: numbered steps of sublimation, bond energy, ionization energy, electron affinity and lattice formation sum to the enthalpy of formation of minus 411 kilojoules per mole');
  })();
  const figLE = F.bars([1037, 926, 787, 717, 3414, 3795], ['LiF', 'NaF', 'NaCl', 'KCl', 'CaO', 'MgO'], { ymax: 4500, ticks: 5, dec: 0, sub: ['1+/1\u2212', '1+/1\u2212', '1+/1\u2212', '1+/1\u2212', '2+/2\u2212', '2+/2\u2212'], hi: [4, 5], ylabel: 'lattice energy (kJ/mol)', label: 'Bar chart of lattice energies: LiF 1037, NaF 926, NaCl 787, KCl 717, CaO 3414 and MgO 3795 kilojoules per mole' });
  LT['i4.th'] = {
    title: 'Thermodynamics of ionic solids: lattice energy and the Born-Haber cycle',
    lead: 'Why does sodium react with chlorine so violently, even though removing an electron from sodium costs energy and adding one to chlorine gives back less? The answer is the lattice energy released when the gaseous ions collapse into a crystal. The Born-Haber cycle is the bookkeeping that proves it.',
    goals: ['Define lattice energy and name each step of the Born-Haber cycle.', 'Use Hess\'s law with the cycle to calculate any one missing term.', 'Predict lattice energy trends from ionic charge and size.', 'Explain why ionic compounds form with the charges they do.'],
    body: [
      { t: 'h', x: 'What lattice energy is' },
      { t: 'p', x: `The <b>lattice energy</b> is the energy released when separated gaseous ions come together to form one mole of the solid, or (in the other convention, which the OpenStax text uses) the energy needed to break one mole of the solid into gaseous ions.${c(1)} Always check which sign convention your course uses. Here, <b>U</b> is the energy <i>released</i> on forming the lattice, so the step in the cycle is \u2212U.` },
      { t: 'p', x: `Lattice energy cannot be measured directly. It comes from a thermodynamic cycle (Hess's law), or from a Coulomb model: ions attract in proportion to the product of their charges and in inverse proportion to their separation, so${c(1)}` },
      { t: 'eq', x: 'U \u221d (z<sub>+</sub> \u00d7 z<sub>\u2212</sub>) \u00f7 (r<sub>+</sub> + r<sub>\u2212</sub>)' },
      { t: 'p', x: 'Higher charges and smaller ions give a larger lattice energy. A fuller treatment (the Born-Land\u00e9 equation) adds a Madelung constant for the geometry of the crystal and a small repulsion term.' },
      { t: 'h', x: 'The Born-Haber cycle step by step' },
      { t: 'p', x: `Form NaCl(s) from Na(s) and Cl<sub>2</sub>(g) two ways. The direct route has enthalpy of formation \u0394H<sub>f</sub> = \u2212411 kJ/mol. The long route goes through gaseous atoms and ions:` },
      { t: 'ol', items: ['<b>Sublimation</b> of Na(s) to Na(g): +107 kJ/mol.', '<b>Bond dissociation</b> of half a mole of Cl<sub>2</sub> to give Cl(g): +122 kJ/mol (half of 244).', '<b>Ionization</b> of Na(g) to Na<sup>+</sup>(g): +496 kJ/mol (first ionization energy).', '<b>Electron attachment</b> to Cl(g) to give Cl<sup>\u2212</sup>(g): \u2212349 kJ/mol (the electron affinity as an energy change).', '<b>Lattice formation</b>: Na<sup>+</sup>(g) + Cl<sup>\u2212</sup>(g) \u2192 NaCl(s): \u2212U.'] },
      { t: 'eq', x: '\u0394H<sub>f</sub> = \u0394H<sub>sub</sub> + \u00bdD + IE + EA \u2212 U' },
      { t: 'fig', svg: bh, cap: `<b>Figure 1.</b> Born-Haber cycle for NaCl, energies in kJ/mol and drawn to scale. Step numbers match the list above. The long route up and down the steps ends at the same place as the direct formation arrow on the left. Rearranged: U = 107 + 122 + 496 \u2212 349 + 411 = 787 kJ/mol released (some texts define lattice energy with the opposite sign).${c(1)}` },
      { t: 'p', x: 'Notice what the numbers say. Making the gaseous ions costs +725 \u2212 349 = +376 kJ above the elements. Only the very large lattice energy (\u2212787) pays that bill and leaves the solid 411 kJ lower than the elements.' },
      { t: 'h', x: 'Lattice energy trends' },
      { t: 'fig', svg: figLE, cap: `<b>Figure 2.</b> Lattice energies from Born-Haber analysis (values rounded; sources differ by a few percent). Doubling both charges multiplies the energy by about four to five (orange bars: 2+/2\u2212 ions). Values are the energy released on forming the lattice.${c(1)}` },
      { t: 'ul', items: ['<b>Charge matters most.</b> MgO (2+/2\u2212) has about four times the lattice energy of LiF (1+/1\u2212) at nearly the same ion separation.', '<b>Size is next.</b> Down a group, ions get bigger, r<sub>+</sub> + r<sub>\u2212</sub> increases and the lattice energy drops: LiF > NaF; NaCl > KCl.', '<b>Why charges stop where they do.</b> Making Mg<sup>3+</sup> would mean removing a core electron (third ionization energy about 7733 kJ/mol), far more than the extra lattice energy could return. That is why magnesium stops at Mg<sup>2+</sup>.'] },
      { t: 'call', k: 'Key idea', x: 'High lattice energy correlates with high melting point and hardness, and low solubility in water. MgO melts near 2850 \u00b0C while NaCl melts at 801 \u00b0C.' }
    ],
    ex: [
      { q: 'Calculate the lattice energy of KCl from these data (kJ/mol): \u0394H<sub>f</sub>(KCl) = \u2212437, \u0394H<sub>sub</sub>(K) = +89, IE(K) = +419, \u00bdD(Cl\u2013Cl) = +122, EA(Cl) = \u2212349.', steps: ['Write the cycle: \u0394H<sub>f</sub> = \u0394H<sub>sub</sub> + \u00bdD + IE + EA \u2212 U.', 'Rearrange: U = \u0394H<sub>sub</sub> + \u00bdD + IE + EA \u2212 \u0394H<sub>f</sub>.', 'U = 89 + 122 + 419 \u2212 349 \u2212 (\u2212437).', 'Add: 89 + 122 = 211; 211 + 419 = 630; 630 \u2212 349 = 281; 281 + 437 = 718.'], a: 'U \u2248 718 kJ/mol, lower than NaCl (787) because K\u207a is bigger than Na\u207a.' },
      { q: 'Which has the larger lattice energy: CaO or KF?', steps: ['CaO has ions of charge 2+/2\u2212; KF has 1+/1\u2212, a factor of 4 in the charge product.', 'Ion sizes: Ca\u00b2\u207a 100 + O\u00b2\u207b 140 = 240 pm; K\u207a 138 + F\u207b 133 = 271 pm. CaO is also slightly smaller.'], a: 'CaO is much larger (about 3400 versus 820 kJ/mol).' },
      { q: 'Rank these by lattice energy, highest first: NaF, MgO, NaCl, NaBr.', steps: ['MgO has doubled charges, so it is highest.', 'Among sodium halides, the smaller the anion the higher: F\u207b < Cl\u207b < Br\u207b.'], a: 'MgO > NaF > NaCl > NaBr.' }
    ],
    mistakes: ['Mixing up the sign convention for lattice energy (released versus required). State which you use.', 'Using the full Cl\u2082 bond energy instead of half for one mole of Cl atoms (NaCl needs \u00bd Cl\u2082).', 'Forgetting that the electron affinity step is negative energy change for Cl.', 'Forgetting ionization energies for second and third electrons when the cation is 2+ or 3+.'],
    check: [
      { q: 'Why is the Born-Haber cycle needed?', a: 'Lattice energy cannot be measured directly, but all the other steps (and the enthalpy of formation) can, so Hess\'s law gives U.' },
      { q: 'Which step is exothermic besides the final lattice formation?', a: 'Electron attachment to Cl (EA = \u2212349 kJ/mol).' },
      { q: 'Why is MgO harder and higher melting than NaCl?', a: 'Its ions carry twice the charge and Mg\u00b2\u207a is small, so the lattice energy is about five times larger.' }
    ],
    src: [OS75, HSH, MFT]
  };

  /* ================= 4. Defects and bands ================= */
  const lat = (cx, cy, mode) => {
    const sp = 30, n = 5; let s = '';
    const pos = (i, j) => [cx + (i - 2) * sp, cy + (j - 2) * sp];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const cat = (i + j) % 2 === 0, p = pos(i, j);
      const vac = (mode === 'S' && ((i === 1 && j === 1) || (i === 3 && j === 2))) || (mode === 'F' && i === 2 && j === 2);
      const r = cat ? 7 : 11;
      if (vac) s += `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${F.INK}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
      else s += `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${cat ? F.ACC : F.ACC2}" fill-opacity=".8" stroke="${F.INK}" stroke-width="1.3"/>`;
    }
    if (mode === 'F') { const a = pos(2, 2), b = [cx + 0.5 * sp, cy + 0.5 * sp]; s += F.L(a[0] + 9, a[1] + 9, b[0] - 5, b[1] - 5, { c: F.INK, w: 1.8 }) + `<polygon points="${b[0] - 3},${b[1] - 3} ${b[0] - 11},${b[1] - 6} ${b[0] - 6},${b[1] - 11}" fill="${F.INK}"/>` + `<circle cx="${b[0] + 3}" cy="${b[1] + 3}" r="5" fill="${F.ACC}" stroke="${F.INK}" stroke-width="2"/>`; }
    return s;
  };
  const figDef = F.svg(640, 220, lat(160, 100, 'S') + F.T(160, 190, 'Schottky defect', { s: 14, w: 700 }) + F.T(160, 208, 'a cation and an anion missing', { s: 11, f: F.MUT }) + lat(480, 100, 'F') + F.T(480, 190, 'Frenkel defect', { s: 14, w: 700 }) + F.T(480, 208, 'cation moved into an interstitial hole', { s: 11, f: F.MUT }) + F.L(320, 20, 320, 210, { c: F.LINE, w: 1, d: '3 4' }),
    'Two-dimensional sketch of a Schottky defect with one cation and one anion missing, and a Frenkel defect with a cation displaced to an interstitial site');
  const figBand = (() => {
    let s = '';
    // manual layout to keep heights consistent
    const panel = (x, ttl, k) => {
      let p = F.T(x + 55, 18, ttl, { s: 13, w: 700 });
      const gapH = k === 'semi' ? 16 : 56;
      if (k === 'metal') p += F.R(x, 34, 110, 136, { f: F.CARD, r: 3 }) + F.R(x, 102, 110, 68, { f: F.ACC, r: 3 }).replace('fill="', 'fill-opacity=".6" fill="') + F.T(x + 55, 70, 'empty states', { s: 11, f: F.MUT }) + F.T(x + 55, 136, 'filled states', { s: 11 }) + F.T(x + 55, 190, 'half-filled band, no gap', { s: 12, f: F.MUT });
      else {
        const cb = 34, cbH = 36, vbTop = cb + cbH + gapH, vbH = 170 - vbTop;
        p += F.R(x, cb, 110, cbH, { f: F.CARD, r: 3 }) + F.T(x + 55, cb + 22, 'conduction band', { s: 11, f: F.MUT }) + F.R(x, vbTop, 110, vbH, { f: F.ACC, r: 3 }).replace('fill="', 'fill-opacity=".6" fill="') + F.T(x + 55, vbTop + vbH / 2 + 4, 'valence band', { s: 11 }) +
          F.L(x + 125, cb + cbH, x + 125, vbTop, { w: 1.6 }) + F.L(x + 120, cb + cbH, x + 130, cb + cbH, { w: 1.6 }) + F.L(x + 120, vbTop, x + 130, vbTop, { w: 1.6 }) + F.T(x + 134, (cb + cbH + vbTop) / 2 + 5, k === 'semi' ? 'about 1 eV' : '> 3 eV', { s: 11, a: 'start', w: 700 }) + F.T(x + 55, 188, k === 'semi' ? 'small gap: can be crossed' : 'wide gap: cannot be crossed', { s: 12, f: F.MUT });
      }
      return p;
    };
    s += panel(20, 'metal', 'metal') + panel(240, 'semiconductor', 'semi') + panel(460, 'insulator', 'ins');
    return F.svg(640, 210, s, 'Band diagrams: a metal with a partly filled band, a semiconductor with a small gap between filled valence and empty conduction band, and an insulator with a wide gap');
  })();
  const figDope = (() => {
    const panel = (x, ttl, kind) => {
      let p = F.T(x + 90, 18, ttl, { s: 13, w: 700 });
      p += F.R(x, 30, 180, 40, { f: F.CARD, r: 3 }) + F.T(x + 90, 55, 'conduction band', { s: 11, f: F.MUT }) + F.R(x, 120, 180, 40, { f: F.ACC, r: 3 }).replace('fill="', 'fill-opacity=".6" fill="') + F.T(x + 90, 145, 'valence band', { s: 11 });
      if (kind === 'n') p += F.L(x + 30, 82, x + 150, 82, { w: 2.2, d: '6 3' }) + F.T(x + 90, 100, 'donor level (P)', { s: 11 }) + [0, 1, 2].map(i => `<circle cx="${x + 55 + i * 30}" cy="76" r="4" fill="${F.INK}"/>`).join('') + `<path d="M${x + 85} 72 L${x + 85} 56" fill="none" stroke="${F.INK}" stroke-width="1.6" marker-end="url(#lar)" style="color:${F.INK}"/>`;
      else p += F.L(x + 30, 108, x + 150, 108, { w: 2.2, d: '6 3' }) + F.T(x + 90, 98, 'acceptor level (B)', { s: 11 }) + `<path d="M${x + 50} 128 L${x + 50} 112" fill="none" stroke="${F.INK}" stroke-width="1.6" marker-end="url(#lar)" style="color:${F.INK}"/>` + `<circle cx="${x + 152}" cy="140" r="5" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.6"/>` + F.T(x + 152, 156, 'hole', { s: 10 });
      p += F.T(x + 90, 188, kind === 'n' ? 'extra electrons jump up easily' : 'electron promoted, hole left', { s: 11, f: F.MUT });
      return p;
    };
    return F.svg(640, 205, F.defs + panel(30, 'n-type: P in Si', 'n') + panel(430, 'p-type: B in Si', 'p'), 'Band diagrams of n-type silicon with a donor level just below the conduction band and p-type silicon with an acceptor level just above the valence band');
  })();
  const figGap = F.bars([0.67, 1.12, 1.42, 3.4, 5.5], ['Ge', 'Si', 'GaAs', 'GaN', 'diamond'], { ymax: 6, ticks: 6, dec: 0, vdec: 2, ref: { v: 3, t: 'about 3 eV: rough semiconductor / insulator cut-off' }, ylabel: 'band gap (eV)', label: 'Bar chart of band gaps: germanium 0.67, silicon 1.12, gallium arsenide 1.42, gallium nitride 3.4 and diamond 5.5 electron volts' });
  LT['i4.df'] = {
    title: 'Defects, doping and band theory',
    lead: 'Real crystals are never perfect, and the imperfections are often the interesting part: they let ions move, change colour and turn insulators into semiconductors. Band theory then explains, with one picture, why some solids are metals, some are insulators and some are in between.',
    goals: ['Distinguish Schottky, Frenkel and nonstoichiometric defects and say which solids favour each.', 'Explain metals, semiconductors and insulators using band diagrams.', 'Explain n-type and p-type doping.', 'Predict how conductivity changes with temperature.'],
    body: [
      { t: 'h', x: 'Point defects' },
      { t: 'p', x: `Above absolute zero, a crystal always contains some missing or misplaced ions. The two classic types are named after their discoverers:${c(1)}` },
      { t: 'ul', items: [
        `<b>Schottky defect:</b> a cation vacancy and an anion vacancy together, so the crystal stays electrically neutral and keeps its formula. The mass in the same volume goes down, so the density drops. Favoured when the cation and anion are similar in size and have high coordination numbers (NaCl, KCl, CsCl).`,
        `<b>Frenkel defect:</b> an ion (almost always the smaller cation) leaves its site and moves into an interstitial hole, leaving a vacancy. The density does not change. Favoured when the cation is much smaller than the anion and has low coordination (AgCl, AgBr, ZnS).`] },
      { t: 'fig', svg: figDef, cap: '<b>Figure 1.</b> Two-dimensional sketches. Large circles are anions, small circles are cations. Dashed circles mark empty sites.' },
      { t: 'p', x: `<b>Nonstoichiometric</b> compounds have a formula that is not a simple ratio, because a metal can exist in two oxidation states. Wustite, "FeO", is really Fe<sub>1\u2212x</sub>O with x about 0.05 to 0.15: some Fe\u00b2\u207a is missing and charge balance is kept by oxidizing some other Fe\u00b2\u207a to Fe\u00b3\u207a. <b>F-centres</b> (colour centres) are anion vacancies that trap an electron; heating NaCl in sodium vapour makes it yellow because of them.${c(2)} Adding a different-charge impurity also makes defects: each Ca\u00b2\u207a that replaces Na\u207a in NaCl needs a Na\u207a vacancy to keep the charge balanced, which increases ionic conductivity.` },
      { t: 'h', x: 'Band theory: from molecules to solids' },
      { t: 'p', x: `In a molecule, combining atomic orbitals gives molecular orbitals with discrete energies. In a crystal of N atoms the combination gives N closely spaced levels that merge into a continuous <b>band</b>. Different atomic orbitals make different bands, and between them there may be an energy range with no levels at all, the <b>band gap</b> E<sub>g</sub>.${c(3)} The electrons fill the bands from the bottom up, and what matters is where the top filled level is.` },
      { t: 'fig', svg: figBand, cap: '<b>Figure 2.</b> The three cases. In a metal the top band is only part-filled, so electrons can move into empty states at almost no cost. In a semiconductor or insulator the valence band is full and the conduction band is empty, so conduction needs an electron to jump the gap.' },
      { t: 'tbl', head: ['Type', 'Band picture', 'Conductivity vs temperature', 'Examples'], rows: [
        ['metal', 'partly filled band, or overlapping bands', 'falls as T rises (more lattice vibrations scatter electrons)', 'Cu, Na, Fe'],
        ['semiconductor', 'full valence band, small gap (about 0.1 to 3 eV)', 'rises rapidly as T rises (more electrons cross the gap)', 'Si, Ge, GaAs'],
        ['insulator', 'full valence band, large gap (more than about 3 eV)', 'very low at any ordinary T', 'diamond, SiO\u2082, NaCl']] },
      { t: 'fig', svg: figGap, cap: `<b>Figure 3.</b> Band gaps at room temperature (rounded). The gap is what separates semiconductor from insulator, and GaN and diamond sit on the boundary.${c(3)}` },
      { t: 'h', x: 'Doping' },
      { t: 'p', x: `A tiny amount of impurity can transform a semiconductor. Silicon has 4 valence electrons per atom. Replace one Si in a million with phosphorus (5 electrons) and each P has a spare electron that sits in a <b>donor level</b> just below the conduction band; it jumps up with very little energy. This is <b>n-type</b> (negative carriers). Replace Si with boron (3 electrons) and each B is one electron short, creating an <b>acceptor level</b> just above the valence band; electrons from the valence band fill it and leave mobile <b>holes</b>. This is <b>p-type</b> (positive carriers).${c(3)}` },
      { t: 'fig', svg: figDope, cap: '<b>Figure 4.</b> Doping adds a level inside the gap that is very close to one band, so charge carriers appear at room temperature without crossing the full gap.' },
      { t: 'call', k: 'Key idea', x: 'III\u2013V compounds such as GaAs are semiconductors because the average number of valence electrons per atom is 4, like Si or Ge (Ga 3 + As 5 = 8 over 2 atoms). The same reasoning predicts that GaAs adopts the zinc blende structure.' },
      { t: 'call', k: 'In practice', x: 'Silicon doped with a little phosphorus (one extra valence electron per P) is an n-type semiconductor; doped with boron (one fewer) it is p-type. A solar cell or a transistor is built from the junction between the two kinds.' }
    ],
    ex: [
      { q: 'Which defect would you expect in AgBr, and why?', steps: ['Ag\u207a (about 115 pm) is much smaller than Br\u207b (about 196 pm).', 'Ag\u207a has a low coordination number and can fit into interstitial sites.'], a: 'Frenkel defects (Ag\u207a displaced to an interstitial position). The density stays about the same.' },
      { q: 'Does the density of NaCl go up or down when Schottky defects form?', steps: ['A Schottky defect removes ions from the crystal without changing its volume (the lattice stays).', 'Less mass in the same volume.'], a: 'Density goes down slightly.' },
      { q: 'A sample of silicon is doped with arsenic. Which type is it, and what are the majority carriers?', steps: ['As is in group 15 (5 valence electrons), Si in group 14 (4).', 'Each As atom donates one extra electron.'], a: 'n-type, with electrons as the majority carriers.' }
    ],
    mistakes: ['Assuming any crystal with defects loses its formula: Schottky and Frenkel defects keep the stoichiometry.', 'Saying a semiconductor behaves like a metal as temperature rises. Its conductivity increases with T; a metal\'s decreases.', 'Mixing up n-type and p-type: n has extra electrons (group 15 dopant in Si); p has holes (group 13 dopant).', 'Calling an electron-deficient dopant a source of "positive charge". The material is still neutral; the carriers are holes.'],
    check: [
      { q: 'How does a Frenkel defect differ from a Schottky defect in terms of density?', a: 'Schottky lowers the density (ions leave); Frenkel does not (the ion just moves).' },
      { q: 'Why does the conductivity of silicon rise with temperature?', a: 'More electrons have enough thermal energy to jump the 1.1 eV gap, so there are more charge carriers.' },
      { q: 'Why is diamond an insulator but graphite conducts?', a: 'Diamond has a large band gap (about 5.5 eV). Graphite\'s delocalized \u03c0 bands overlap or touch, so electrons can move easily within the layers.' }
    ],
    src: [WST, HSH, MFT]
  };
})();
