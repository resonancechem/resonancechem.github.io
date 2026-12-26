/* Unit 3: Symmetry. Textbook lessons for Learn mode (point groups, polarity and chirality, character tables). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 4 (symmetry and group theory).' };
  const OTT = { c: 'Symmetry @ Otterbein (Otterbein University): interactive point group examples and flow chart.', u: 'http://symmetry.otterbein.edu' };
  const URS = { c: 'LibreTexts Chemistry, "Character Tables" (Ursinus College, CHEM 322 Inorganic Chemistry, Section 4.2.3).', u: 'https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.02%3A_Representations_and_Character_Tables/4.2.03%3A_Character_Tables' };
  const COT = { c: 'Cotton, F. A. Chemical Applications of Group Theory, 3rd ed.; Wiley: New York, 1990.' };
  const CRC = { c: 'Haynes, W. M., Ed. CRC Handbook of Chemistry and Physics, 97th ed.; CRC Press: Boca Raton, 2016; "Dipole Moments".' };

  const atom = (x, y, r, f, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || F.CARD}" stroke="${F.INK}" stroke-width="1.7"/>` + (t ? F.T(x, y + 4.5, t, { s: 11, w: 700 }) : '');
  const dash = (x1, y1, x2, y2, col) => F.L(x1, y1, x2, y2, { c: col || F.ACC2, w: 2, d: '6 4' });

  /* ================= 1. Point groups ================= */
  // Panel A: C2 axis in water; B: C3 axis in NH3 viewed down the axis; C: mirror plane; D: inversion centre
  const panel = (x, title, body, note) => `<g transform="translate(${x} 0)">` + body + F.T(80, 18, title, { s: 13, w: 700 }) + F.T(80, 150, note, { s: 12, f: F.MUT }) + '</g>';
  const pA = panel(0, 'C\u2082 axis',
    dash(80, 28, 80, 118) + F.L(80, 60, 52, 96, { w: 3 }) + F.L(80, 60, 108, 96, { w: 3 }) + atom(52, 96, 9, F.CARD, 'H') + atom(108, 96, 9, F.CARD, 'H') + atom(80, 60, 11, F.ACC, 'O') +
    `<path d="M64 36 A16 7 0 0 1 96 36" fill="none" stroke="${F.INK}" stroke-width="1.5" marker-end="url(#lar)" style="color:${F.INK}"/>`, 'rotate 180\u00b0');
  const pB = panel(160, 'C\u2083 axis (view down it)',
    F.L(80, 80, 80, 40, { w: 3 }) + F.L(80, 80, 45, 100, { w: 3 }) + F.L(80, 80, 115, 100, { w: 3 }) + atom(80, 40, 9, F.CARD, 'H') + atom(45, 100, 9, F.CARD, 'H') + atom(115, 100, 9, F.CARD, 'H') + atom(80, 80, 11, F.ACC, 'N') +
    `<path d="M102 66 A24 24 0 0 1 103 94" fill="none" stroke="${F.ACC2}" stroke-width="2" marker-end="url(#lar)" style="color:${F.ACC2}"/>`, 'rotate 120\u00b0');
  const pC = panel(320, 'mirror plane \u03c3',
    F.L(80, 26, 80, 124, { c: F.ACC2, w: 2.2, d: '6 4' }) + F.L(80, 76, 40, 100, { w: 3 }) + F.L(80, 76, 120, 100, { w: 3 }) + F.L(80, 76, 80, 46, { w: 3 }) + atom(40, 100, 9, F.CARD, 'F') + atom(120, 100, 9, F.CARD, 'F') + atom(80, 46, 9, F.SOFT || F.CARD, 'Cl') + atom(80, 76, 11, F.ACC, 'B'), 'left half = right half');
  const pD = panel(480, 'inversion centre i',
    F.L(36, 40, 124, 112, { c: F.MUT, w: 1.3, d: '4 4' }) + atom(36, 40, 10, F.ACC2, 'X') + atom(124, 112, 10, F.ACC2, 'X') + atom(80, 76, 6, F.INK) + F.T(92, 80, 'i', { s: 13, w: 700, a: 'start' }) + F.L(36, 112, 124, 40, { c: F.MUT, w: 1.3, d: '4 4' }) + atom(36, 112, 10, F.ACC, 'Y') + atom(124, 40, 10, F.ACC, 'Y'), 'each atom has a twin');
  const figEl = F.svg(640, 165, F.defs + pA + pB + pC + pD, 'Four symmetry elements illustrated: a C2 rotation axis in water, a C3 axis in ammonia, a mirror plane, and an inversion centre');

  // flow chart
  const box = (x, y, w, h, t, o = {}) => F.R(x, y, w, h, { f: o.f || F.CARD, r: 8, w: 1.6 }) + F.T(x + w / 2, y + h / 2 + 5, t, { s: o.s || 12, w: o.w });
  const yes = (x1, y1, x2, y2) => F.L(x1, y1, x2, y2, { w: 1.8 }) + `<polygon points="${x2},${y2} ${x2 - 7},${y2 - 4} ${x2 - 7},${y2 + 4}" fill="${F.INK}"/>`;
  const down = (x, y1, y2) => F.L(x, y1, x, y2, { w: 1.8 }) + `<polygon points="${x},${y2} ${x - 4},${y2 - 7} ${x + 4},${y2 - 7}" fill="${F.INK}"/>`;
  const qs = [
    ['Is the molecule linear?', 'has i: D\u221eh;  no i: C\u221ev'],
    ['Two or more C\u2083 (or higher) axes?', 'cubic groups: T, Th, Td, O, Oh, I, Ih'],
    ['No rotation axis at all?', '\u03c3 only: Cs;  i only: Ci;  neither: C\u2081'],
    ['Highest C\u2099: any C\u2082 axes \u27c2 to it?', '\u03c3h: D\u2099h;  \u03c3d: D\u2099d;  neither: D\u2099'],
  ];
  let fl = F.defs;
  qs.forEach((q, i) => {
    const y = 8 + i * 74;
    fl += box(14, y, 250, 46, q[0], { s: 12, w: 600 }) + yes(264, y + 23, 316, y + 23) + F.T(290, y + 17, 'yes', { s: 10, f: F.MUT }) + box(316, y, 310, 46, q[1], { f: F.SOFT, s: 12 });
    if (i < 3) fl += down(139, y + 46, y + 74) + F.T(150, y + 66, 'no', { a: 'start', s: 10, f: F.MUT });
  });
  fl += down(139, 8 + 3 * 74 + 46, 8 + 3 * 74 + 70) + F.T(150, 8 + 3 * 74 + 66, 'no', { a: 'start', s: 10, f: F.MUT }) + box(14, 8 + 3 * 74 + 70, 612, 46, '\u03c3h: C\u2099h;  \u03c3v: C\u2099v;  S\u2082\u2099 only: S\u2082\u2099;  none of these: C\u2099', { f: F.SOFT, s: 12, w: 600 });
  const figFlow = F.svg(640, 8 + 3 * 74 + 70 + 56, fl, 'Flow chart for assigning a point group from linear, high symmetry, rotation axes, perpendicular C2 axes and mirror planes');

  const figOrd = F.bars([4, 6, 12, 24, 48], ['H\u2082O', 'NH\u2083', 'BF\u2083', 'CH\u2084', 'SF\u2086'], { ymax: 60, ticks: 5, dec: 0, sub: ['C\u2082v', 'C\u2083v', 'D\u2083h', 'Td', 'Oh'], ylabel: 'order of the group, h', label: 'Bar chart of point group order: water C2v 4, ammonia C3v 6, boron trifluoride D3h 12, methane Td 24, sulfur hexafluoride Oh 48' });

  LT['i3.pg'] = {
    title: 'Point groups: sorting molecules by their symmetry',
    lead: 'Symmetry lets you predict dipole moments, orbital shapes, IR and Raman spectra and more, without solving any equations. The first step is always the same: find the molecule\'s point group, a label for the complete set of symmetry operations that leave it looking unchanged.',
    goals: ['Identify the five kinds of symmetry element and the operation each one carries out.', 'Assign any common molecule to its point group with the flow chart.', 'Count the order of a point group and list its classes of operations.', 'Recognise the point groups of the standard shapes (linear, bent, pyramidal, tetrahedral, octahedral).'],
    body: [
      { t: 'h', x: 'Elements and operations' },
      { t: 'p', x: `A <b>symmetry operation</b> is an action (a rotation, reflection or inversion) that leaves the molecule in a position indistinguishable from where it started. The point, line or plane the operation is performed about is the <b>symmetry element</b>. All the elements of a molecule pass through one common point, the centre of the molecule, which is why these are called <i>point</i> groups.${c(1)}` },
      { t: 'tbl', head: ['Symbol', 'Element', 'Operation'], rows: [
        ['<i>E</i>', 'identity', 'do nothing. Every molecule has it.'],
        ['<i>C<sub>n</sub></i>', 'rotation axis', 'rotate by 360\u00b0/n. C<sub>2</sub> is a half turn, C<sub>3</sub> a third of a turn.'],
        ['\u03c3', 'mirror plane', 'reflect through the plane. \u03c3<sub>h</sub> is horizontal (perpendicular to the main axis), \u03c3<sub>v</sub> contains the main axis, \u03c3<sub>d</sub> is a vertical plane that bisects the angle between two C<sub>2</sub> axes.'],
        ['<i>i</i>', 'inversion centre', 'move every atom through the centre to an equal distance on the opposite side: (x, y, z) \u2192 (\u2212x, \u2212y, \u2212z).'],
        ['<i>S<sub>n</sub></i>', 'improper axis', 'rotate by 360\u00b0/n, <i>then</i> reflect through the plane perpendicular to the axis. S<sub>1</sub> is the same as \u03c3 and S<sub>2</sub> is the same as <i>i</i>.']] },
      { t: 'fig', svg: figEl, cap: '<b>Figure 1.</b> Four symmetry elements (the identity E does nothing, and the fifth kind, S<sub>n</sub>, is a rotation followed by a reflection). In each picture the operation takes the molecule to a position that cannot be told apart from the original.' },
      { t: 'call', k: 'Key idea', x: 'The <b>principal axis</b> is the C<sub>n</sub> axis with the largest n. By convention it points up (the z axis). \u03c3<sub>h</sub> is perpendicular to it; \u03c3<sub>v</sub> and \u03c3<sub>d</sub> contain it.' },
      { t: 'h', x: 'Finding the point group' },
      { t: 'p', x: `Do not try to list every operation first. Instead follow a short chain of yes or no questions.${c(1)} The chain always finishes in one of a few families, named after the elements they contain.` },
      { t: 'fig', svg: figFlow, cap: '<b>Figure 2.</b> Flow chart for point groups. Here C<sub>n</sub> means the principal axis. After you have the family, replace n with the actual order of that axis.' },
      { t: 'tbl', head: ['Point group', 'Typical examples', 'Notes'], rows: [
        ['C<sub>1</sub>', 'CHFClBr', 'no symmetry but E'],
        ['C<sub>s</sub>', 'SOCl<sub>2</sub>, HOCl', 'one mirror plane only'],
        ['C<sub>i</sub>', 'anti-1,2-dibromo-1,2-dichloroethane (staggered)', 'inversion centre only'],
        ['C<sub>2</sub>', 'H<sub>2</sub>O<sub>2</sub> (skew, gauche form)', 'only one C<sub>2</sub> axis'],
        ['C<sub>2v</sub>', 'H<sub>2</sub>O, SO<sub>2</sub>, CH<sub>2</sub>Cl<sub>2</sub>', 'C<sub>2</sub> + two \u03c3<sub>v</sub>'],
        ['C<sub>3v</sub>', 'NH<sub>3</sub>, CHCl<sub>3</sub>, PCl<sub>3</sub>', 'C<sub>3</sub> + three \u03c3<sub>v</sub>'],
        ['C<sub>\u221ev</sub>', 'HCl, CO, HCN', 'linear, no inversion centre'],
        ['D<sub>\u221eh</sub>', 'CO<sub>2</sub>, H<sub>2</sub>, acetylene', 'linear, with inversion centre'],
        ['C<sub>2h</sub>', 'trans-N<sub>2</sub>F<sub>2</sub>', 'C<sub>2</sub> + \u03c3<sub>h</sub> + i'],
        ['D<sub>3h</sub>', 'BF<sub>3</sub>, PCl<sub>5</sub>, eclipsed ethane', 'C<sub>3</sub>, three C<sub>2</sub>, \u03c3<sub>h</sub>'],
        ['D<sub>4h</sub>', 'XeF<sub>4</sub>, [PtCl<sub>4</sub>]<sup>2\u2212</sup>', 'square planar'],
        ['D<sub>6h</sub>', 'benzene', ''],
        ['D<sub>3d</sub>', 'staggered ethane', 'three \u03c3<sub>d</sub> planes'],
        ['T<sub>d</sub>', 'CH<sub>4</sub>, CCl<sub>4</sub>, [Zn(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>', 'tetrahedron'],
        ['O<sub>h</sub>', 'SF<sub>6</sub>, [Fe(CN)<sub>6</sub>]<sup>3\u2212</sup>', 'octahedron']] },
      { t: 'h', x: 'The order of a group' },
      { t: 'p', x: `The <b>order</b> h of a point group is the number of symmetry operations in it. Operations of the same kind are grouped into <b>classes</b>: for NH<sub>3</sub> (C<sub>3v</sub>) the operations are E, two C<sub>3</sub> rotations (120\u00b0 and 240\u00b0, one class) and three \u03c3<sub>v</sub> mirrors (one class), so h = 1 + 2 + 3 = 6 and there are three classes.${c(2)} Higher symmetry means a bigger group.` },
      { t: 'fig', svg: figOrd, cap: '<b>Figure 3.</b> Order of the point group for five familiar molecules. D<sub>\u221eh</sub> and C<sub>\u221ev</sub> have infinite order.' },
      { t: 'call', k: 'Watch out', x: 'A linear molecule with an inversion centre (CO<sub>2</sub>) is D<sub>\u221eh</sub>, but one without it (HCN, CO) is C<sub>\u221ev</sub>. Those two groups are the only ones with infinitely many operations, so you never find their order by counting.' }
    ],
    ex: [
      { q: 'Assign the point group of NH<sub>3</sub> and list its operations.', steps: ['Not linear. Not high symmetry (only one C<sub>3</sub>).', 'There is a rotation axis: C<sub>3</sub> through N, the principal axis.', 'Perpendicular C<sub>2</sub> axes? None.', 'No \u03c3<sub>h</sub> (the H atoms are all on one side of N). There are three \u03c3<sub>v</sub> planes, each containing N and one H.'], a: 'C<sub>3v</sub>, with operations E, 2C<sub>3</sub>, 3\u03c3<sub>v</sub>: order 6.' },
      { q: 'Assign the point group of BF<sub>3</sub> (planar, F\u2013B\u2013F angles 120\u00b0).', steps: ['Not linear; only one C<sub>3</sub> axis (through B, perpendicular to the plane).', 'Three C<sub>2</sub> axes lie in the plane, along each B\u2013F bond, perpendicular to the C<sub>3</sub>.', 'A \u03c3<sub>h</sub> exists: the molecular plane.'], a: 'D<sub>3h</sub>, order 12 (E, 2C<sub>3</sub>, 3C<sub>2</sub>, \u03c3<sub>h</sub>, 2S<sub>3</sub>, 3\u03c3<sub>v</sub>).' },
      { q: 'What is the point group of SF<sub>4</sub> (see-saw)?', steps: ['Not linear, no multiple C<sub>3</sub>.', 'One C<sub>2</sub> axis, which passes through S and bisects the two axial F\u2013S\u2013F and the two equatorial F\u2013S\u2013F angles.', 'No perpendicular C<sub>2</sub> axes, so not a D group.', 'No \u03c3<sub>h</sub>. Two vertical mirror planes: one containing the two axial F atoms and S, one containing the two equatorial F atoms and S.'], a: 'C<sub>2v</sub>.' }
    ],
    mistakes: ['Looking for the point group by memorising shapes rather than following the flow chart. A distorted or substituted molecule changes the group even if the shape name is the same (CH<sub>2</sub>Cl<sub>2</sub> is C<sub>2v</sub>, CHCl<sub>3</sub> is C<sub>3v</sub>, CH<sub>4</sub> is T<sub>d</sub>).', 'Forgetting that S<sub>n</sub> counts as a symmetry element, which matters for chirality (next lesson).', 'Confusing \u03c3<sub>v</sub> with \u03c3<sub>d</sub> (a \u03c3<sub>d</sub> bisects the C<sub>2</sub> axes; use it only to distinguish D<sub>nd</sub> from D<sub>n</sub>).', 'Ignoring hydrogen atoms or lone pairs. Use the real positions of the atoms, not the electron geometry.'],
    check: [
      { q: 'Point group of benzene and its order?', a: 'D<sub>6h</sub>, order 24 (6-fold axis, six C<sub>2</sub> axes, \u03c3<sub>h</sub>, i and more).' },
      { q: 'Point group of CO<sub>2</sub> and of HCN?', a: 'CO<sub>2</sub>: D<sub>\u221eh</sub> (has an inversion centre). HCN: C<sub>\u221ev</sub> (no inversion centre).' },
      { q: 'Which symmetry elements does the staggered form of ethane have that the eclipsed form lacks?', a: 'The staggered form (D<sub>3d</sub>) has an inversion centre and S<sub>6</sub> axis and \u03c3<sub>d</sub> planes. The eclipsed form (D<sub>3h</sub>) has \u03c3<sub>h</sub> instead.' }
    ],
    src: [OTT, MFT, COT]
  };

  /* ================= 2. Polarity and chirality ================= */
  const mark = (x, y, yes) => yes ? `<circle cx="${x}" cy="${y}" r="9" fill="${F.ACC}" fill-opacity=".6" stroke="${F.INK}" stroke-width="1.4"/><path d="M${x - 4} ${y} L${x - 1} ${y + 4} L${x + 5} ${y - 4}" fill="none" stroke="${F.INK}" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="${F.CARD}" stroke="${F.MUT}" stroke-width="1.2"/><path d="M${x - 4} ${y - 4} L${x + 4} ${y + 4} M${x + 4} ${y - 4} L${x - 4} ${y + 4}" stroke="${F.MUT}" stroke-width="1.6"/>`;
  const gr = [
    ['C\u2081', 1, 1], ['C\u209b', 1, 0], ['C\u1d62', 0, 0], ['C\u2099 (n \u2265 2)', 1, 1], ['C\u2099v', 1, 0], ['C\u2099h (n \u2265 2)', 0, 0],
    ['C\u221ev', 1, 0], ['D\u221eh', 0, 0], ['D\u2099', 0, 1], ['D\u2099h, D\u2099d', 0, 0], ['S\u2082\u2099', 0, 0], ['Td, Th, Oh, Ih', 0, 0], ['T, O, I', 0, 1]
  ];
  const tbl = (() => {
    let b = F.T(150, 22, 'point group family', { s: 12, w: 700, a: 'end' }) + F.T(330, 22, 'can be polar', { s: 12, w: 700 }) + F.T(500, 22, 'can be chiral', { s: 12, w: 700 }) + F.L(10, 32, 630, 32, { c: F.MUT, w: 1 });
    gr.forEach((r, i) => { const y = 52 + i * 28; b += F.T(150, y + 4, r[0].replace('C\u209b', 'Cs').replace('C\u1d62', 'Ci'), { s: 13, a: 'end' }) + mark(330, y, r[1]) + mark(500, y, r[2]) + (i % 2 ? '' : ''); });
    return F.svg(640, 52 + gr.length * 28, b, 'Table of point group families showing which can be polar and which can be chiral');
  })();
  // enantiomer drawing
  const tet = (cx, mir) => {
    const s = mir ? -1 : 1, cols = [F.ACC, F.ACC2, F.SOFT || F.CARD, F.CARD], lab = ['A', 'B', 'C', 'D'];
    const L = [{ x: 0, y: -44 }, { x: -s * 38, y: 18 }, { x: s * 34, y: 24, k: 'w' }, { x: s * 32, y: -12, k: 'd' }];
    let b = '';
    L.forEach(l => { const x2 = cx + l.x, y2 = 90 + l.y; b += l.k === 'w' ? `<polygon points="${cx},90 ${x2 - 6},${y2 - 2} ${x2 + 6},${y2 + 2}" fill="${F.INK}"/>` : F.L(cx, 90, x2, y2, { w: 2.4, d: l.k === 'd' ? '4 4' : '' }); });
    L.forEach((l, i) => { b += atom(cx + l.x, 90 + l.y, 11, cols[i], lab[i]); });
    return b + atom(cx, 90, 8, F.INK);
  };
  const figEnan = F.svg(640, 170, tet(170, false) + F.L(320, 20, 320, 150, { c: F.ACC2, w: 2.2, d: '7 5' }) + tet(470, true) + F.T(320, 164, 'mirror', { s: 11, f: F.MUT }) + F.T(170, 164, 'enantiomer 1', { s: 12, w: 600 }) + F.T(470, 164, 'enantiomer 2', { s: 12, w: 600 }),
    'A tetrahedral carbon with four different groups A, B, C, D and its mirror image, which cannot be superimposed');
  const figDip = F.bars([1.83, 1.85, 1.47, 0.24, 0, 0], ['HF', 'H\u2082O', 'NH\u2083', 'NF\u2083', 'CO\u2082', 'CH\u2084'], { ymax: 2.5, ticks: 5, dec: 1, vdec: 2, sub: ['C\u221ev', 'C\u2082v', 'C\u2083v', 'C\u2083v', 'D\u221eh', 'Td'], ylabel: 'dipole moment (debye)', label: 'Bar chart of gas-phase dipole moments: HF 1.83, water 1.85, ammonia 1.47, nitrogen trifluoride 0.24, carbon dioxide 0 and methane 0 debye' });
  LT['i3.pc'] = {
    title: 'What a point group tells you: polarity and chirality',
    lead: 'Two of the most useful predictions in chemistry need only the point group: whether a molecule can have a permanent dipole moment, and whether it can be chiral. No calculation, just a lookup.',
    goals: ['State the point group rule for a permanent dipole and apply it.', 'State the point group rule for chirality and apply it.', 'Identify the direction of the dipole in a polar molecule.', 'Explain why NF<sub>3</sub> is far less polar than NH<sub>3</sub> even though both are C<sub>3v</sub>.'],
    body: [
      { t: 'h', x: 'The dipole rule' },
      { t: 'p', x: `A dipole is a vector, an arrow. A symmetry operation moves the molecule into an identical position, so it must also leave the dipole arrow unchanged. An arrow can survive an operation only if it lies on the symmetry element: along a rotation axis, or in a mirror plane. An arrow cannot survive an inversion centre (which flips it), nor a mirror plane perpendicular to it, nor two rotation axes in different directions.${c(1)}` },
      { t: 'call', k: 'Key idea', x: 'A molecule can have a permanent dipole <b>only</b> if its point group is C<sub>1</sub>, C<sub>s</sub>, C<sub>n</sub> or C<sub>nv</sub>. If it has an inversion centre, a \u03c3<sub>h</sub> perpendicular to the main axis, a C<sub>2</sub> perpendicular to the main axis, or more than one C<sub>n</sub> axis of order 2 or higher, there is no dipole.' },
      { t: 'p', x: `When a dipole is allowed, it points along the C<sub>n</sub> axis for C<sub>n</sub> and C<sub>nv</sub>, and lies somewhere in the mirror plane for C<sub>s</sub>.${c(1)} Whether it is large or small depends on the electronegativities and the geometry, which the point group cannot say.` },
      { t: 'fig', svg: figDip, cap: `<b>Figure 1.</b> Gas-phase dipole moments for six molecules, labelled with their point groups. CO<sub>2</sub> and CH<sub>4</sub> are zero because their groups forbid a dipole.${c(3)} NF<sub>3</sub> is allowed but small.` },
      { t: 'p', x: 'NH<sub>3</sub> and NF<sub>3</sub> are both C<sub>3v</sub>, so both are allowed to have a dipole along the C<sub>3</sub> axis. In NH<sub>3</sub> the bond dipoles point toward N, the same end as the lone pair, so they reinforce each other. In NF<sub>3</sub> the bond dipoles point toward F, away from the lone pair end, and they largely cancel the lone pair contribution. The result is a dipole of only about 0.24 D. The point group allows the dipole; the chemistry sets its size.' },
      { t: 'h', x: 'The chirality rule' },
      { t: 'p', x: `A molecule is <b>chiral</b> if it cannot be superimposed on its mirror image. That happens exactly when the molecule has no <i>improper</i> rotation axis, meaning no S<sub>n</sub> of any order. Remember S<sub>1</sub> is a mirror plane and S<sub>2</sub> is an inversion centre, so a molecule with a mirror plane or an inversion centre is never chiral.${c(2)}` },
      { t: 'fig', svg: figEnan, cap: '<b>Figure 2.</b> A carbon with four different groups (point group C<sub>1</sub>) and its mirror image. No rotation can place one on top of the other.' },
      { t: 'call', k: 'Key idea', x: 'Chiral point groups: C<sub>1</sub>, C<sub>n</sub> and D<sub>n</sub>, plus the rare T, O and I. Any group with a \u03c3, i or S<sub>n</sub> (that is, C<sub>s</sub>, C<sub>i</sub>, C<sub>nv</sub>, C<sub>nh</sub>, D<sub>nh</sub>, D<sub>nd</sub>, S<sub>2n</sub>, T<sub>d</sub>, O<sub>h</sub>) is achiral.' },
      { t: 'p', x: 'A stereocentre is <i>not</i> required. Hydrogen peroxide in its skewed shape (C<sub>2</sub>) is chiral without any stereocentre, as is a propeller-shaped tris-chelate complex such as [Co(en)<sub>3</sub>]<sup>3+</sup> (D<sub>3</sub>). A molecule with a stereocentre can even be achiral: meso-tartaric acid has two stereocentres but also a mirror plane (or inversion centre), so it is achiral.' },
      { t: 'fig', svg: tbl, cap: '<b>Figure 3.</b> Summary: which point group families allow a permanent dipole and which allow chirality. Notice that only the C<sub>n</sub> groups (including C<sub>1</sub>) allow both.' }
    ],
    ex: [
      { q: 'Can SO<sub>3</sub> (planar, D<sub>3h</sub>) have a dipole? Can it be chiral?', steps: ['D<sub>3h</sub> contains \u03c3<sub>h</sub> and perpendicular C<sub>2</sub> axes, so it is not C<sub>n</sub> or C<sub>nv</sub>: no dipole.', 'It contains \u03c3<sub>h</sub> (and S<sub>3</sub>), so it has improper axes: achiral.'], a: 'No dipole and not chiral.' },
      { q: 'Can cis-[PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] (square planar, C<sub>2v</sub>) have a dipole? Can trans (D<sub>2h</sub>)?', steps: ['cis: C<sub>2v</sub> is a C<sub>nv</sub> group, so a dipole along the C<sub>2</sub> axis is allowed.', 'trans: D<sub>2h</sub> has an inversion centre, so no dipole.'], a: 'cis can be polar (and is); trans cannot. Both are achiral because each has mirror planes.' },
      { q: 'Is [Co(en)<sub>3</sub>]<sup>3+</sup> (D<sub>3</sub>) polar? Chiral?', steps: ['D<sub>n</sub> groups contain perpendicular C<sub>2</sub> axes, so no dipole.', 'D<sub>3</sub> has only rotation axes, no \u03c3, i or S<sub>n</sub>.'], a: 'Not polar, but chiral (it exists as \u0394 and \u039b enantiomers).' }
    ],
    mistakes: ['Assuming any molecule with polar bonds has a dipole. The point group decides, and many symmetrical molecules have none.', 'Looking for a stereocentre to decide chirality. Use the point group (no S<sub>n</sub>) instead.', 'Forgetting that a mirror plane or inversion centre alone makes a molecule achiral.', 'Predicting the dipole size from the point group. The group only says whether one is allowed.'],
    check: [
      { q: 'Which of these point groups allow a dipole: C<sub>2v</sub>, D<sub>3h</sub>, T<sub>d</sub>, C<sub>s</sub>, C<sub>3</sub>?', a: 'C<sub>2v</sub>, C<sub>s</sub> and C<sub>3</sub> only.' },
      { q: 'Why is CHFClBr chiral and polar, but CH<sub>2</sub>Cl<sub>2</sub> achiral and polar?', a: 'CHFClBr is C<sub>1</sub>: no improper axis (chiral) and no symmetry that forbids a dipole. CH<sub>2</sub>Cl<sub>2</sub> is C<sub>2v</sub>: it has mirror planes (achiral) but still allows a dipole along C<sub>2</sub>.' },
      { q: 'A molecule has point group D<sub>2d</sub>. Polar? Chiral?', a: 'Not polar (perpendicular C<sub>2</sub> axes) and not chiral (it has S<sub>4</sub> and \u03c3<sub>d</sub>).' }
    ],
    src: [MFT, COT, CRC]
  };

  /* ================= 3. Character tables ================= */
  const h2o = (cx, cy, c1, c2, s) => {
    const o = atom(cx, cy, 13, F.CARD, 'O'), hx = 40, hy = 36;
    return F.L(cx, cy, cx - hx, cy + hy, { w: 3 }) + F.L(cx, cy, cx + hx, cy + hy, { w: 3 }) + o + atom(cx - hx, cy + hy, 11, c1, s[0]) + atom(cx + hx, cy + hy, 11, c2, s[1]);
  };
  const figSalc = F.svg(640, 190,
    F.T(160, 20, 'SALC a\u2081 = 1s(A) + 1s(B)', { s: 13, w: 700 }) + h2o(160, 70, F.ACC, F.ACC, ['+', '+']) + F.T(160, 140, 'both H 1s in phase', { s: 12 }) + F.T(160, 160, 'a\u2081: unchanged by every operation', { s: 11, f: F.MUT }) +
    F.T(480, 20, 'SALC b\u2082 = 1s(A) \u2212 1s(B)', { s: 13, w: 700 }) + h2o(480, 70, F.ACC, F.ACC2, ['+', '\u2212']) + F.T(480, 140, 'H 1s out of phase', { s: 12 }) + F.T(480, 160, 'b\u2082: changes sign under C\u2082 and \u03c3(xz)', { s: 11, f: F.MUT }) + F.L(320, 20, 320, 175, { c: F.LINE, w: 1, d: '3 4' }),
    'The two symmetry adapted combinations of hydrogen 1s orbitals in water: in phase belongs to a1, out of phase belongs to b2');
  // qualitative MO diagram for water
  const lev = (x, y, w, e) => { let s = F.L(x, y, x + w, y, { w: 2.4 }); if (e) { const up = cx => `<line x1="${cx}" y1="${y - 2}" x2="${cx}" y2="${y - 16}" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>`, dn = cx => `<line x1="${cx}" y1="${y - 16}" x2="${cx}" y2="${y - 2}" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>`; s += up(x + w / 2 - 5) + dn(x + w / 2 + 5); } return s; };
  const mol = [['2b\u2082*', 40, 0], ['4a\u2081*', 80, 0], ['1b\u2081', 150, 1], ['3a\u2081', 208, 1], ['1b\u2082', 258, 1], ['2a\u2081', 320, 1]]; // [label,y,occ]
  const dl = (x1, y1, x2, y2) => F.L(x1, y1, x2, y2, { c: F.MUT, w: 1.2, d: '4 4' });
  const wm = F.defs + F.L(20, 20, 20, 345, { c: F.MUT, w: 1.3 }) + `<text transform="translate(12 190) rotate(-90)" font-size="15" fill="${F.MUT}" text-anchor="middle">energy</text>` +
    // O AOs left: 2s y 320 (a1), 2px y 160 b1, 2py y 150 b2, 2pz y 140 a1  -> spread
    lev(50, 300, 60, 0) + F.T(80, 322, 'O 2s  a\u2081', { s: 11 }) +
    lev(50, 192, 60, 0) + F.T(80, 214, 'O 2p\u2093  b\u2081', { s: 11 }) +
    lev(50, 152, 60, 0) + F.T(80, 174, 'O 2p\u1d67  b\u2082', { s: 11 }) +
    lev(50, 112, 60, 0) + F.T(80, 134, 'O 2p\u1d63  a\u2081', { s: 11 }) +
    lev(500, 216, 80, 0) + F.T(588, 220, 'a\u2081', { s: 13, w: 700, a: 'start' }) + F.T(540, 242, 'H 1s SALCs', { s: 12 }) +
    lev(500, 190, 80, 0) + F.T(588, 194, 'b\u2082', { s: 13, w: 700, a: 'start' }) +
    [['2a\u2081', 300, 1], ['1b\u2082', 258, 1], ['3a\u2081', 214, 1], ['1b\u2081', 192, 1], ['4a\u2081*', 70, 0], ['2b\u2082*', 40, 0]].map(([n, y, e]) => lev(260, y, 70, e) + `<text x="338" y="${y - 4}" font-size="16" font-weight="700" fill="${F.INK}" stroke="${F.CARD}" stroke-width="5" paint-order="stroke">${n}</text>`).join('') +
    dl(110, 300, 260, 300) + dl(110, 300, 260, 70) + dl(110, 112, 260, 214) + dl(110, 112, 260, 70) + dl(110, 112, 260, 300) +
    dl(110, 152, 260, 258) + dl(110, 152, 260, 40) + dl(500, 216, 330, 300) + dl(500, 216, 330, 214) + dl(500, 216, 330, 70) + dl(500, 190, 330, 258) + dl(500, 190, 330, 40) +
    dl(110, 192, 260, 192) + F.T(295, 340, 'H\u2082O molecular orbitals', { s: 13, w: 700 });
  const figWM = F.svg(640, 350, wm, 'Qualitative molecular orbital diagram of water built from oxygen atomic orbitals and hydrogen symmetry adapted combinations, labelled by C2v irreducible representation');
  const ctWater = '<div class="ltw"><table class="ltb"><thead><tr><th>C<sub>2v</sub></th><th><i>E</i></th><th><i>C</i><sub>2</sub></th><th>\u03c3<sub>v</sub>(xz)</th><th>\u03c3<sub>v</sub>\u2032(yz)</th><th></th><th></th></tr></thead><tbody>' +
    [['A<sub>1</sub>', 1, 1, 1, 1, 'z', 'x\u00b2, y\u00b2, z\u00b2'], ['A<sub>2</sub>', 1, 1, -1, -1, 'R<sub>z</sub>', 'xy'], ['B<sub>1</sub>', 1, -1, 1, -1, 'x, R<sub>y</sub>', 'xz'], ['B<sub>2</sub>', 1, -1, -1, 1, 'y, R<sub>x</sub>', 'yz']].map(r => '<tr>' + r.map((v, i) => `<td>${i && i < 5 ? String(v).replace('-', '\u2212') : v}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
  LT['i3.ct'] = {
    title: 'Character tables: orbitals and their symmetry labels',
    lead: 'A character table is a complete list of the ways an object can behave under the operations of its point group. Once you can read one, you can label orbitals and vibrations, and see at once which ones are allowed to combine.',
    goals: ['Read a character table: operations, irreducible representations, basis functions.', 'Label atomic orbitals with their irreducible representations.', 'Build a reducible representation and reduce it with the reduction formula.', 'Use symmetry labels to build a qualitative MO diagram for H<sub>2</sub>O or NH<sub>3</sub>.'],
    body: [
      { t: 'h', x: 'How to read a character table' },
      { t: 'p', x: `Here is the table for C<sub>2v</sub>, the point group of water.${c(1)} The top row lists one operation from each class. Each row below is an <b>irreducible representation</b> (irrep), named with a Mulliken symbol. The numbers are <b>characters</b>: +1 means a function is unchanged by the operation, \u22121 means it changes sign, and larger values such as 2 appear for degenerate pairs of functions in groups such as C<sub>3v</sub>.` },
      { t: 'html', x: ctWater },
      { t: 'ul', items: [
        '<b>A or B</b> means a one-dimensional irrep. A is symmetric (+1) under the principal rotation; B is antisymmetric (\u22121). E means two-dimensional (degenerate pair) and T means three-dimensional.',
        '<b>Subscripts 1 and 2</b> distinguish symmetric (1) from antisymmetric (2) under a C<sub>2</sub> perpendicular to the principal axis, or under \u03c3<sub>v</sub> where there is none. A subscript g or u (in groups with an inversion centre) means symmetric or antisymmetric under inversion.',
        '<b>The right-hand columns</b> tell you what transforms as each irrep: x, y, z (like p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub> orbitals), R<sub>x</sub>, R<sub>y</sub>, R<sub>z</sub> (rotations), and the quadratic functions xy, xz, yz, x\u00b2, y\u00b2, z\u00b2 (like d orbitals).'] },
      { t: 'call', k: 'Key idea', x: `An atomic orbital belongs to the irrep that lists the matching function. In C<sub>2v</sub>: s and p<sub>z</sub> and d<sub>z\u00b2</sub> are A<sub>1</sub>; p<sub>x</sub> is B<sub>1</sub>; p<sub>y</sub> is B<sub>2</sub>; d<sub>xy</sub> is A<sub>2</sub>. (Which of B<sub>1</sub> and B<sub>2</sub> goes with the xz and yz plane depends on how the molecule is placed. This lesson puts water in the yz plane.${c(2)})` },
      { t: 'h', x: 'Reducible representations and the reduction formula' },
      { t: 'p', x: 'To combine several identical orbitals (two O\u2013H bonds, three N\u2013H bonds) work with them as a set. For each operation write the <b>character of the set</b>: the number of orbitals that stay in place (and keep their sign) under that operation. An orbital that moves to a different atom contributes 0. This gives a <b>reducible representation</b>, \u0393. Then split it into irreps with the <b>reduction formula</b>:' },
      { t: 'eq', x: '<i>n</i>(irrep) = (1/<i>h</i>) \u03a3 [ (number of operations in class) \u00d7 \u03c7(\u0393) \u00d7 \u03c7(irrep) ]' },
      { t: 'p', x: `where h is the order of the group.${c(3)} The answer n tells you how many times that irrep appears in \u0393. Check by adding up the dimensions: they must equal the number of orbitals you started with.` },
      { t: 'h', x: 'Worked case: the two H 1s orbitals in water' },
      { t: 'p', x: 'Put water in the yz plane. Under E both H atoms stay: \u03c7 = 2. Under C<sub>2</sub> they swap: 0. The plane \u03c3(xz) is perpendicular to the molecular plane and cuts through O, so it also swaps the two H atoms: 0. The plane \u03c3\u2032(yz) is the molecular plane, so both H atoms stay: 2. So \u0393 = (2, 0, 0, 2). Apply the reduction formula with h = 4:' },
      { t: 'tbl', head: ['irrep', 'calculation', 'n'], rows: [
        ['A<sub>1</sub>', '(2\u00b71 + 0\u00b71 + 0\u00b71 + 2\u00b71) \u00f7 4', '1'],
        ['A<sub>2</sub>', '(2\u00b71 + 0 + 0 + 2\u00b7(\u22121)) \u00f7 4', '0'],
        ['B<sub>1</sub>', '(2\u00b71 + 0 + 0 + 2\u00b7(\u22121)) \u00f7 4', '0'],
        ['B<sub>2</sub>', '(2\u00b71 + 0 + 0 + 2\u00b71) \u00f7 4', '1']] },
      { t: 'p', x: '\u0393 = A<sub>1</sub> + B<sub>2</sub>. The two H 1s orbitals therefore form two <b>symmetry-adapted linear combinations</b> (SALCs): one in phase (a<sub>1</sub>) and one out of phase (b<sub>2</sub>).' },
      { t: 'fig', svg: figSalc, cap: '<b>Figure 1.</b> The two SALCs from the H 1s orbitals in water. Water lies in the yz plane. Phases are shown as + and \u2212. The in-phase combination is unchanged by every operation (A<sub>1</sub>).' },
      { t: 'h', x: 'From SALCs to an MO diagram' },
      { t: 'p', x: `Orbitals can combine only if they have the <b>same symmetry label</b>. On oxygen, 2s and 2p<sub>z</sub> are a<sub>1</sub>, 2p<sub>y</sub> is b<sub>2</sub> and 2p<sub>x</sub> is b<sub>1</sub>. The H SALCs are a<sub>1</sub> and b<sub>2</sub>. So the a<sub>1</sub> set (O 2s, O 2p<sub>z</sub>, H a<sub>1</sub>) mixes to make three MOs, the b<sub>2</sub> set (O 2p<sub>y</sub>, H b<sub>2</sub>) makes two, and O 2p<sub>x</sub> has no partner, so it stays as a nonbonding b<sub>1</sub> orbital.${c(1)}` },
      { t: 'fig', svg: figWM, cap: '<b>Figure 2.</b> Qualitative MO diagram of H<sub>2</sub>O (the core O 1s orbital is omitted). Only orbitals of the same symmetry are joined by a dashed line. The eight valence electrons fill 2a<sub>1</sub>, 1b<sub>2</sub>, 3a<sub>1</sub> and the nonbonding 1b<sub>1</sub>, which is the HOMO. Energies are not to scale, and the three O 2p levels (really degenerate) are drawn slightly apart for clarity.' },
      { t: 'call', k: 'Watch out', x: 'Different books use different labels and axis conventions. The set of orbitals and electron count is the same, but the labels b<sub>1</sub> and b<sub>2</sub> swap if the molecule lies in the xz plane. Always check which plane your table assumes.' },
      { t: 'h', x: 'Another example: NH\u2083 (C\u2083v)' },
      { t: 'p', x: `C<sub>3v</sub> has three classes (E, 2C<sub>3</sub>, 3\u03c3<sub>v</sub>) and irreps A<sub>1</sub> (1, 1, 1; z), A<sub>2</sub> (1, 1, \u22121; R<sub>z</sub>) and E (2, \u22121, 0; x, y). The three H 1s orbitals give \u0393 = (3, 0, 1), because C<sub>3</sub> moves every H and each \u03c3<sub>v</sub> leaves exactly one H in place. With h = 6: n(A<sub>1</sub>) = (3 + 0 + 3) \u00f7 6 = 1; n(A<sub>2</sub>) = (3 + 0 \u2212 3) \u00f7 6 = 0; n(E) = (6 + 0 + 0) \u00f7 6 = 1. So \u0393 = A<sub>1</sub> + E. N 2s and 2p<sub>z</sub> (a<sub>1</sub>) and the a<sub>1</sub> SALC combine; N 2p<sub>x</sub>, 2p<sub>y</sub> (e) combine with the e SALC pair.` }
    ],
    ex: [
      { q: 'Label the oxygen 2p orbitals in water by irrep (water in the yz plane).', steps: ['Look up the functions in the C<sub>2v</sub> table: z is A<sub>1</sub>, y is B<sub>2</sub>, x is B<sub>1</sub>.', 'p orbitals transform like x, y and z.', 'The 2s orbital is spherical, so it is unchanged by all operations: A<sub>1</sub>.'], a: '2s: a<sub>1</sub>; 2p<sub>z</sub>: a<sub>1</sub>; 2p<sub>y</sub>: b<sub>2</sub>; 2p<sub>x</sub>: b<sub>1</sub>.' },
      { q: 'Reduce \u0393 = (3, 0, 1) in C<sub>3v</sub> (E, 2C<sub>3</sub>, 3\u03c3<sub>v</sub>).', steps: ['A<sub>1</sub> (1, 1, 1): (1\u00b73\u00b71 + 2\u00b70\u00b71 + 3\u00b71\u00b71) \u00f7 6 = 1.', 'A<sub>2</sub> (1, 1, \u22121): (3 + 0 \u2212 3) \u00f7 6 = 0.', 'E (2, \u22121, 0): (1\u00b73\u00b72 + 2\u00b70\u00b7(\u22121) + 3\u00b71\u00b70) \u00f7 6 = 1.', 'Check dimensions: 1 + 2 = 3 orbitals.'], a: '\u0393 = A<sub>1</sub> + E.' },
      { q: 'In H<sub>2</sub>O, can the O 2p<sub>x</sub> (b<sub>1</sub>) orbital bond with an H 1s SALC?', steps: ['The H SALCs are a<sub>1</sub> and b<sub>2</sub>.', 'b<sub>1</sub> matches neither.'], a: 'No. It is a nonbonding orbital: it is a lone pair, and the HOMO of water.' }
    ],
    mistakes: ['Counting an orbital that has moved to another atom. Only orbitals that stay in place contribute (and 0 if it changes sign into another orbital).', 'Forgetting to multiply by the number of operations in each class in the reduction formula.', 'Mixing up the B<sub>1</sub> and B<sub>2</sub> labels without checking the plane convention.', 'Combining orbitals with different symmetry labels. Only same-label orbitals mix.'],
    check: [
      { q: 'Which irrep does a d<sub>xy</sub> orbital belong to in C<sub>2v</sub>?', a: 'A<sub>2</sub> (the table lists xy next to A<sub>2</sub>).' },
      { q: 'A set of orbitals has \u0393 = (4, 0, 0, 0) in C<sub>2v</sub>. What is it?', a: 'n(A<sub>1</sub>) = n(A<sub>2</sub>) = n(B<sub>1</sub>) = n(B<sub>2</sub>) = 4 \u00f7 4 = 1, so \u0393 = A<sub>1</sub> + A<sub>2</sub> + B<sub>1</sub> + B<sub>2</sub>.' },
      { q: 'Why does an orbital with a symmetry label not found among the partner orbitals stay nonbonding?', a: 'Orbitals of different symmetry have zero overlap: the positive and negative regions cancel, so they cannot interact.' }
    ],
    src: [URS, MFT, COT]
  };
})();
