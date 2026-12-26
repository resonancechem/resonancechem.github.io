/* Unit 2: Bonding. Textbook lessons for Learn mode (VSEPR, Lewis structures, MO theory). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS74 = { c: 'OpenStax, Chemistry 2e, Section 7.4 "Formal Charges and Resonance".', u: 'https://openstax.org/books/chemistry-2e/pages/7-4-formal-charges-and-resonance' };
  const OS76 = { c: 'OpenStax, Chemistry 2e, Section 7.6 "Molecular Structure and Polarity".', u: 'https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity' };
  const OS84 = { c: 'OpenStax, Chemistry 2e, Section 8.4 "Molecular Orbital Theory".', u: 'https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory' };
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapters 3 and 5.' };
  const GIL = { c: 'Gillespie, R. J.; Hargittai, I. The VSEPR Model of Molecular Geometry; Allyn and Bacon: Boston, 1991.' };
  const HUH = { c: 'Huheey, J. E.; Keiter, E. A.; Keiter, R. L. Inorganic Chemistry: Principles of Structure and Reactivity, 4th ed.; HarperCollins: New York, 1993 (typical bond lengths and energies).' };

  /* ---- small drawing helpers (inside this file only) ---- */
  const atom = (x, y, r, t, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || F.CARD}" stroke="${F.INK}" stroke-width="1.7"/>` + (t ? F.T(x, y + 5, t, { s: 12, w: 600 }) : '');
  /* geometry glyph: centre (cx,cy), ligands [{x,y,k}] with k '', 'w' (toward you, drawn bold) or 'd' (away, dashed) */
  const geom = (cx, cy, lig) => lig.map(l => {
    const x2 = cx + l.x, y2 = cy + l.y;
    if (l.k === 'w') return `<polygon points="${cx},${cy} ${x2 - 6},${y2 - 2} ${x2 + 6},${y2 + 2}" fill="${F.INK}" stroke="${F.INK}" stroke-width="1"/>`;
    return F.L(cx, cy, x2, y2, { w: 2.4, d: l.k === 'd' ? '4 4' : '' });
  }).join('') + lig.map(l => atom(cx + l.x, cy + l.y, 8, '', F.ACC2)).join('') + atom(cx, cy, 10, '', F.ACC);

  /* ================= 1. VSEPR ================= */
  const g5 = [
    ['linear', '2 domains', '180\u00b0', [{ x: -40, y: 0 }, { x: 40, y: 0 }]],
    ['trigonal planar', '3 domains', '120\u00b0', [{ x: 0, y: -40 }, { x: -36, y: 22 }, { x: 36, y: 22 }]],
    ['tetrahedral', '4 domains', '109.5\u00b0', [{ x: 0, y: -42 }, { x: -38, y: 16 }, { x: 32, y: 24, k: 'w' }, { x: 30, y: -14, k: 'd' }]],
    ['trigonal bipyramidal', '5 domains', '90\u00b0 and 120\u00b0', [{ x: 0, y: -42 }, { x: 0, y: 42 }, { x: -40, y: 6 }, { x: 24, y: 26, k: 'w' }, { x: 32, y: -6, k: 'd' }]],
    ['octahedral', '6 domains', '90\u00b0', [{ x: 0, y: -42 }, { x: 0, y: 42 }, { x: -42, y: 2 }, { x: 42, y: 2 }, { x: -20, y: 24, k: 'w' }, { x: 20, y: -16, k: 'd' }]]
  ];
  const figGeom = F.svg(640, 190, g5.map((g, i) => {
    const cx = 64 + i * 128, cy = 62;
    const nm = g[0].split(' ');
    return geom(cx, cy, g[3]) + F.T(cx, 128, nm[0], { s: 12, w: 600 }) + (nm[1] ? F.T(cx, 144, nm[1], { s: 12, w: 600 }) : '') + F.T(cx, nm[1] ? 162 : 146, g[1] + ', ' + g[2], { s: 10, f: F.MUT });
  }).join(''), 'The five electron-domain geometries: linear, trigonal planar, tetrahedral, trigonal bipyramidal and octahedral');
  const figAng = F.bars([109.5, 107, 104.5], ['CH\u2084', 'NH\u2083', 'H\u2082O'], { ymin: 100, ymax: 112, ticks: 4, vdec: 1, dec: 0, sub: ['0 lone pairs', '1 lone pair', '2 lone pairs'], ylabel: 'H\u2013X\u2013H angle (degrees)', label: 'Bar chart of bond angles for methane 109.5, ammonia 107 and water 104.5 degrees' });
  LT['i2.vs'] = {
    title: 'VSEPR: predicting the shapes of molecules',
    lead: 'Valence shell electron pair repulsion (VSEPR) theory is a single idea: regions of electron density around a central atom repel each other, so they arrange themselves as far apart as possible. Count the regions, and the shape follows.',
    goals: ['Count electron domains on a central atom from a Lewis structure.', 'Give the electron-domain geometry and the molecular shape, including lone-pair cases.', 'Order lone pair and bonding pair repulsions and explain distorted bond angles.', 'Decide whether a molecule is polar by adding bond dipoles as vectors.'],
    body: [
      { t: 'h', x: 'The one idea behind VSEPR' },
      { t: 'p', x: `Electron domains around a central atom repel one another, so they arrange themselves as far apart as possible. An <b>electron domain</b> (also called a region of electron density) is a bond or a lone pair. A single, double or triple bond counts as <i>one</i> domain, and so does a lone pair or a lone unpaired electron.${c(1)} The number of domains fixes the <b>electron-domain geometry</b>.` },
      { t: 'fig', svg: figGeom, cap: '<b>Figure 1.</b> The five basic geometries. Large circle: central atom; small circles: bonded atoms. Bold wedge: bond toward you. Dashed line: bond away from you. All five have no lone pairs.' },
      { t: 'h', x: 'From a Lewis structure to a shape' },
      { t: 'ol', items: ['Draw the Lewis structure and pick the central atom.', 'Count domains on the central atom: bonded atoms plus lone pairs (a multiple bond is one domain).', 'The domain count gives the electron-domain geometry (Figure 1).', 'Name the <b>molecular shape</b> from the positions of the <i>atoms only</i>. Lone pairs take up space but are not part of the shape name.'] },
      { t: 'call', k: 'Key idea', x: 'Electron-domain geometry counts everything. Molecular shape counts only atoms. Ammonia has four domains, so its electron geometry is tetrahedral, but with one lone pair its shape is trigonal pyramidal.' },
      { t: 'h', x: 'Lone pairs: the AXE table' },
      { t: 'p', x: `Chemists label a central atom <b>A</b>, bonded atoms <b>X</b> and lone pairs <b>E</b>. AX<sub>3</sub>E means three bonded atoms and one lone pair.${c(1)}` },
      { t: 'tbl', head: ['Domains', 'Type', 'Shape', 'Example'], rows: [
        ['2', 'AX<sub>2</sub>', 'linear', 'CO<sub>2</sub>, BeCl<sub>2</sub>'],
        ['3', 'AX<sub>3</sub>', 'trigonal planar', 'BF<sub>3</sub>, SO<sub>3</sub>'],
        ['3', 'AX<sub>2</sub>E', 'bent', 'SO<sub>2</sub>, O<sub>3</sub>'],
        ['4', 'AX<sub>4</sub>', 'tetrahedral', 'CH<sub>4</sub>'],
        ['4', 'AX<sub>3</sub>E', 'trigonal pyramidal', 'NH<sub>3</sub>'],
        ['4', 'AX<sub>2</sub>E<sub>2</sub>', 'bent', 'H<sub>2</sub>O'],
        ['5', 'AX<sub>5</sub>', 'trigonal bipyramidal', 'PCl<sub>5</sub>'],
        ['5', 'AX<sub>4</sub>E', 'see-saw', 'SF<sub>4</sub>'],
        ['5', 'AX<sub>3</sub>E<sub>2</sub>', 'T-shaped', 'ClF<sub>3</sub>'],
        ['5', 'AX<sub>2</sub>E<sub>3</sub>', 'linear', 'XeF<sub>2</sub>, I<sub>3</sub><sup>\u2212</sup>'],
        ['6', 'AX<sub>6</sub>', 'octahedral', 'SF<sub>6</sub>'],
        ['6', 'AX<sub>5</sub>E', 'square pyramidal', 'BrF<sub>5</sub>'],
        ['6', 'AX<sub>4</sub>E<sub>2</sub>', 'square planar', 'XeF<sub>4</sub>']] },
      { t: 'p', x: `Where do the lone pairs go? In a trigonal bipyramid there are two kinds of position: <i>axial</i> (top and bottom) and <i>equatorial</i> (around the middle). An equatorial position has two neighbours at 90\u00b0, an axial position has three. Lone pairs are bulky, so they take the equatorial positions with the fewest 90\u00b0 neighbours. That is why SF<sub>4</sub> is see-saw and ClF<sub>3</sub> is T-shaped. In an octahedron all positions are equal, so the second lone pair of AX<sub>4</sub>E<sub>2</sub> goes opposite the first, giving a square plane.${c(1)}` },
      { t: 'h', x: 'Why bond angles get squeezed' },
      { t: 'p', x: `A lone pair is held by one nucleus only, so it spreads out and takes more room than a bonding pair, which is stretched between two nuclei. The repulsion order is therefore <b>lone pair\u2013lone pair > lone pair\u2013bonding pair > bonding pair\u2013bonding pair</b>.${c(1)} Extra pressure from lone pairs pushes the bonded atoms closer together. Compare three molecules that all have four domains:` },
      { t: 'fig', svg: figAng, cap: '<b>Figure 2.</b> Each lone pair squeezes the H\u2013X\u2013H angle below the ideal tetrahedral 109.5\u00b0 (CH\u2084 is exactly tetrahedral; the NH\u2083 and H\u2082O values are approximate experimental angles). The axis starts at 100\u00b0 to make the small differences visible.' },
      { t: 'h', x: 'Polarity: add the bond dipoles' },
      { t: 'p', x: `A bond is polar when its two atoms differ in electronegativity. A <i>molecule</i> is polar only if it has at least one polar bond <b>and</b> a shape in which the bond dipoles do not cancel.${c(2)} Think of each bond dipole as an arrow pointing toward the more electronegative atom, then add the arrows. CO<sub>2</sub> has two strongly polar C=O bonds pointing in opposite directions, so the molecule is nonpolar. Water has polar O\u2013H bonds too, but it is bent, so the arrows add up and water is very polar.` },
      { t: 'call', k: 'Watch out', x: 'A symmetrical shape with <i>identical</i> outer atoms is nonpolar (CF<sub>4</sub>, BF<sub>3</sub>, SF<sub>6</sub>, XeF<sub>4</sub>). Swap one outer atom (CHF<sub>3</sub>) or add a lone pair that breaks the symmetry (NH<sub>3</sub>, SF<sub>4</sub>) and the molecule becomes polar.' },
      { t: 'call', k: 'Analogy', x: 'Imagine balloons tied to one central knot: they push apart until each is as far from the others as possible. Each balloon stands for one electron domain, and the arrangement they settle into is the electron geometry.' }
    ],
    ex: [
      { q: 'Predict the electron-domain geometry, molecular shape and polarity of SF<sub>4</sub>.', steps: ['Valence electrons: 6 (S) + 4 \u00d7 7 (F) = 34. Four S\u2013F bonds use 8; each F takes 6 more as lone pairs (24); the remaining 2 go on S.', 'Domains on S: 4 bonds + 1 lone pair = 5, so the electron geometry is trigonal bipyramidal.', 'The lone pair goes equatorial, leaving four atoms: a see-saw shape (AX<sub>4</sub>E).', 'The S\u2013F dipoles do not cancel because the lone pair breaks the symmetry.'], a: 'Trigonal bipyramidal electron geometry, see-saw shape, polar.' },
      { q: 'What is the shape of XeF<sub>4</sub>, and is it polar?', steps: ['Valence electrons: 8 + 4 \u00d7 7 = 36. Four Xe\u2013F bonds use 8. Each F takes 3 lone pairs (24 electrons). The remaining 4 electrons are 2 lone pairs on Xe.', 'Domains: 4 bonds + 2 lone pairs = 6, so octahedral electron geometry.', 'The lone pairs sit opposite each other, leaving the four F atoms in a plane: square planar.', 'Opposite Xe\u2013F dipoles cancel in pairs.'], a: 'Square planar and nonpolar.' },
      { q: 'Give the shape of the ammonium ion and the nitrite ion, NO<sub>2</sub><sup>\u2212</sup>.', steps: ['NH<sub>4</sub><sup>+</sup>: N has four bonds and no lone pairs: AX<sub>4</sub>, tetrahedral.', 'NO<sub>2</sub><sup>\u2212</sup>: N has 5 + 6 + 6 + 1 = 18 valence electrons. Two N\u2013O bonds (one double, one single, in resonance) and one lone pair on N.', 'Three domains (a double bond counts once) with one lone pair: AX<sub>2</sub>E, bent.'], a: 'NH<sub>4</sub><sup>+</sup> is tetrahedral; NO<sub>2</sub><sup>\u2212</sup> is bent with an angle slightly below 120\u00b0.' }
    ],
    mistakes: ['Counting a double bond as two domains. It is one domain.', 'Naming the shape from the electron geometry (calling NH<sub>3</sub> "tetrahedral"). The shape names only the atoms.', 'Putting lone pairs in axial positions of a trigonal bipyramid.', 'Calling a molecule polar just because it has polar bonds. Check whether the dipoles cancel.'],
    check: [
      { q: 'How many electron domains does the central atom in ClF<sub>3</sub> have, and what is the shape?', a: 'Cl has 3 bonds + 2 lone pairs = 5 domains (AX<sub>3</sub>E<sub>2</sub>), so the shape is T-shaped.' },
      { q: 'Why is the H\u2013O\u2013H angle in water smaller than the H\u2013N\u2013H angle in ammonia?', a: 'Water has two lone pairs and ammonia has one. Lone pair repulsion is stronger than bond-pair repulsion, so more lone pairs squeeze the bond angle more (104.5\u00b0 versus about 107\u00b0).' },
      { q: 'Is BF<sub>3</sub> polar? Is NF<sub>3</sub>?', a: 'BF<sub>3</sub> is trigonal planar, so the three dipoles cancel: nonpolar. NF<sub>3</sub> is trigonal pyramidal with a lone pair, so the dipoles do not cancel: polar.' }
    ],
    src: [OS76, GIL, MFT]
  };

  /* ================= 2. Lewis structures ================= */
  const bnd = (x1, y1, x2, y2, n) => {
    let s = '';
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len * 3.5, ny = dx / len * 3.5;
    if (n === 1) s = F.L(x1, y1, x2, y2, { w: 2.2 });
    if (n === 2) s = F.L(x1 + nx, y1 + ny, x2 + nx, y2 + ny, { w: 2.2 }) + F.L(x1 - nx, y1 - ny, x2 - nx, y2 - ny, { w: 2.2 });
    if (n === 1.5) s = F.L(x1, y1, x2, y2, { w: 2.2 }) + F.L(x1 + nx * 1.9, y1 + ny * 1.9, x2 + nx * 1.9, y2 + ny * 1.9, { w: 2, d: '5 4', c: F.ACC2 });
    return s;
  };
  const lp = (x, y, deg) => { const r = 24, a = deg * Math.PI / 180, nx = Math.cos(a), ny = Math.sin(a), px = -ny * 3.6, py = nx * 3.6, cx = x + nx * r, cy = y + ny * r; return `<circle cx="${cx + px}" cy="${cy + py}" r="2" fill="${F.INK}"/><circle cx="${cx - px}" cy="${cy - py}" r="2" fill="${F.INK}"/>`; };
  const lab = (x, y, el, fc, side) => `<circle cx="${x}" cy="${y}" r="14" fill="${F.CARD}"/>` + F.T(x, y + 6, el, { s: 16, w: 700 }) + (fc ? F.T(x + (side || 1) * 20, y - 14, fc, { s: 14, w: 700, f: F.ACC2 }) : '');
  const ozone = (xo, a, b, mid, dl) => {
    const x0 = xo, y0 = 40, xl = xo - 50, xr = xo + 50, yb = 96;
    const lpsL = a === 2 ? [170, 110] : [200, 150, 100], lpsR = b === 2 ? [10, 70] : [-20, 30, 80];
    return bnd(xl, yb, x0, y0, a) + bnd(x0, y0, xr, yb, b) + lp(x0, y0, -90) + lpsL.map(d => lp(xl, yb, d)).join('') + lpsR.map(d => lp(xr, yb, d)).join('') +
      lab(x0, y0, 'O', mid, 1) + lab(xl, yb, 'O', dl ? dl[0] : (a === 2 ? '' : '\u2212'), -1) + lab(xr, yb, 'O', dl ? dl[1] : (b === 2 ? '' : '\u2212'), 1);
  };
  const figOz = F.svg(640, 160,
    `<text x="14" y="86" font-size="64" fill="${F.MUT}">[</text>` + ozone(100, 2, 1, '+') + F.T(200, 82, '\u2194', { s: 26 }) + ozone(300, 1, 2, '+') + `<text x="378" y="86" font-size="64" fill="${F.MUT}">]</text>` +
    F.T(420, 82, '\u2192', { s: 26 }) + ozone(520, 1.5, 1.5, '+', ['\u03b4\u2212', '\u03b4\u2212']) +
    F.T(100, 148, 'form A', { s: 11, f: F.MUT }) + F.T(300, 148, 'form B', { s: 11, f: F.MUT }) + F.T(520, 148, 'hybrid: both bonds order 1.5', { s: 11, f: F.MUT }),
    'Two resonance forms of ozone with lone pairs and formal charges, and the hybrid with two equal bonds of order 1.5');
  const figCO = F.bars([143, 129, 122], ['C\u2013O single', 'CO\u2083\u00b2\u207b', 'C=O double'], { ymin: 110, ymax: 150, ticks: 4, vdec: 0, dec: 0, sub: ['bond order 1', 'bond order 1.33', 'bond order 2'], ylabel: 'C\u2013O bond length (pm)', label: 'Bar chart: carbon oxygen bond length is about 143 pm for a single bond, 129 pm in carbonate, 122 pm for a double bond' });
  LT['i2.lw'] = {
    title: 'Lewis structures, formal charge and resonance',
    lead: 'A Lewis structure is careful bookkeeping of valence electrons. Formal charge tells you which of several possible structures is most reasonable, and resonance tells you what to do when one structure is not enough.',
    goals: ['Draw Lewis structures from the valence electron count.', 'Calculate formal charge and use it to choose the best structure.', 'Draw resonance forms and compute fractional bond orders.', 'Recognise the three classic octet-rule exceptions.'],
    body: [
      { t: 'h', x: 'Drawing a Lewis structure' },
      { t: 'ol', items: [
        'Add up all the valence electrons. Add one for each unit of negative charge and subtract one for each unit of positive charge.',
        'Place the least electronegative atom (never H) in the middle, and join the others to it with single bonds.',
        'Give each outer atom a full octet (H gets 2) with lone pairs.',
        'Put any leftover electrons on the central atom.',
        'If the central atom has fewer than 8 electrons, turn lone pairs from outer atoms into double or triple bonds until it does.'] },
      { t: 'call', k: 'Example', x: 'SO<sub>2</sub>: 6 + 2 \u00d7 6 = 18 electrons. Two S\u2013O single bonds use 4. Give each O six more (12). The last 2 go on S. S now has only 6 electrons, so move a lone pair from one O into an S=O double bond. Result: O=S\u2013O with a lone pair on S, which can equally be drawn the other way round (resonance).' },
      { t: 'h', x: 'Formal charge' },
      { t: 'p', x: `Formal charge compares the electrons an atom <i>owns</i> in the structure with the electrons it has as a free atom. Count each lone pair electron as owned, and half of each shared electron as owned:${c(1)}` },
      { t: 'eq', x: 'formal charge = (valence electrons in the free atom) \u2212 (lone-pair electrons) \u2212 \u00bd (bonding electrons)' },
      { t: 'p', x: 'A quicker way to count: formal charge = valence electrons \u2212 nonbonding electrons \u2212 number of bonds. The formal charges in a structure always add up to the overall charge of the molecule or ion, so use that as a check.' },
      { t: 'p', x: `Formal charge is not a real charge. It is a scoring system. When you can draw several structures, the best one usually has (1) formal charges as close to zero as possible, and (2) any negative formal charge on the most electronegative atom.${c(1)}` },
      { t: 'h', x: 'Resonance' },
      { t: 'p', x: `Sometimes two or more structures with the same arrangement of atoms differ only in where the electrons are drawn. Neither is correct alone. The real molecule is a <b>resonance hybrid</b>, an average of all the contributing forms.${c(1)} The double-headed arrow means "these are two descriptions of one molecule", not a reaction, and not a molecule flipping back and forth.` },
      { t: 'fig', svg: figOz, cap: '<b>Figure 1.</b> Ozone. Dots are lone pairs: the central O has one, the double-bonded O has two and the single-bonded O has three. Check the centre atom: 6 \u2212 2 \u2212 3 = +1; the single-bonded O: 6 \u2212 6 \u2212 1 = \u22121. In the hybrid, the extra bond is shared equally, so each end carries half the negative charge (\u03b4\u2212). The O\u2013O\u2013O angle is about 117\u00b0.' },
      { t: 'p', x: 'The hybrid has a fractional <b>bond order</b>. Add up the bonds in all resonance forms for one particular pair of atoms and divide by the number of forms. For ozone each O\u2013O bond is (2 + 1) \u00f7 2 = 1.5. For carbonate, CO<sub>3</sub><sup>2\u2212</sup>, there are three forms and each C\u2013O bond is a double bond in one of them: (2 + 1 + 1) \u00f7 3 = 1.33. Experiment agrees: the bonds in ozone and carbonate are all identical and of in-between length.' },
      { t: 'fig', svg: figCO, cap: `<b>Figure 2.</b> The carbonate C\u2013O bond sits between a typical single and a typical double bond, as a bond order of 1.33 predicts. Values are typical and rounded (carbonate varies slightly with the salt). The axis starts at 110 pm.${c(4)}` },
      { t: 'h', x: 'When the octet rule fails' },
      { t: 'ul', items: [
        '<b>Odd-electron molecules</b> such as NO and NO<sub>2</sub> have an unpaired electron, so no structure can give every atom an octet.',
        '<b>Incomplete octets</b> are common for boron and beryllium. BF<sub>3</sub> has only 6 electrons around B. It is a strong Lewis acid for exactly this reason.',
        '<b>Expanded octets</b> happen for central atoms in period 3 and below (PCl<sub>5</sub>, SF<sub>6</sub>, XeF<sub>4</sub>). They have available d-level orbitals in simple models, although modern calculations show d orbitals play only a small role.'] },
      { t: 'call', k: 'Watch out', x: `For ions like sulfate, you can draw S with two S=O double bonds (all formal charges small, 12 electrons on S) or four S\u2013O single bonds (octet on S, formal charges +2 on S and \u22121 on each O). Courses differ on which to prefer. If you are not told, draw the form with S=O double bonds and small formal charges, and remember that experiment shows all four S\u2013O bonds are equal in length. Follow your instructor's convention, and always check that the formal charges add up to the ion's charge.${c(3)}` }
    ],
    ex: [
      { q: 'Find the formal charge on every atom in the nitrate ion, NO<sub>3</sub><sup>\u2212</sup>, using the structure with one N=O and two N\u2013O\u207b bonds.', steps: ['N: 5 valence electrons \u2212 0 lone-pair electrons \u2212 4 bonds = +1.', 'Double-bonded O: 6 \u2212 4 \u2212 2 = 0.', 'Each single-bonded O: 6 \u2212 6 \u2212 1 = \u22121.', 'Check: +1 + 0 \u2212 1 \u2212 1 = \u22121, the charge on the ion.'], a: 'N is +1, the double-bonded O is 0, and each single-bonded O is \u22121. The total is \u22121.' },
      { q: 'What is the N\u2013O bond order in NO<sub>3</sub><sup>\u2212</sup>?', steps: ['There are three equivalent resonance forms (the double bond can be on any of three O atoms).', 'For one N\u2013O bond: double in one form, single in two.', 'Bond order = (2 + 1 + 1) \u00f7 3.'], a: '4/3, or 1.33, for all three N\u2013O bonds.' },
      { q: 'Draw the best Lewis structure for CO<sub>2</sub> and justify it with formal charges.', steps: ['16 valence electrons: 4 + 2 \u00d7 6.', 'Single bonds with octets on O leave C with only 4 electrons, so make two double bonds: O=C=O.', 'Formal charges: C = 4 \u2212 0 \u2212 4 = 0; each O = 6 \u2212 4 \u2212 2 = 0.'], a: 'O=C=O with all formal charges zero.' }
    ],
    mistakes: ['Forgetting to adjust the electron count for the charge of an ion.', 'Treating formal charge as the real charge on an atom.', 'Drawing resonance forms that move atoms. Only electrons move between resonance forms.', 'Thinking the molecule flips between resonance forms. It is one structure that is the average.'],
    check: [
      { q: 'Why does NO (nitric oxide) break the octet rule?', a: 'NO has 11 valence electrons, an odd number, so at least one atom must be left with an unpaired electron and fewer than 8 around it.' },
      { q: 'What is the S\u2013O bond order in SO<sub>2</sub> from its two resonance forms?', a: '(2 + 1) \u00f7 2 = 1.5.' },
      { q: 'Two structures for the cyanate ion differ in formal charge: one puts \u22121 on O, the other \u22121 on N. Which is better?', a: 'The one with \u22121 on O, because O is more electronegative than N.' }
    ],
    src: [OS74, OS76, MFT, HUH]
  };

  /* ================= 3. Molecular orbital theory ================= */
  const fillBoxes = (n, k) => { const a = Array(k).fill(0); for (let i = 0; i < n; i++) { if (i < k) a[i] = 1; else a[i - k] = 3; } return a; };
  const arrows = (x, y, e, w) => {
    const up = cx => `<line x1="${cx}" y1="${y + 20}" x2="${cx}" y2="${y + 4}" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>`;
    const dn = cx => `<line x1="${cx}" y1="${y + 4}" x2="${cx}" y2="${y + 20}" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>`;
    return e === 1 ? up(x + w / 2) : e === 3 ? up(x + w / 2 - 5) + dn(x + w / 2 + 5) : '';
  };
  const row = (cx, y, e, w) => { // centred row of boxes
    const k = e.length, x0 = cx - k * w / 2; let s = '';
    e.forEach((v, i) => { s += F.R(x0 + i * w, y, w, 24, { f: F.CARD, r: 2, w: 1.6 }) + arrows(x0 + i * w, y, v, w); });
    return s;
  };
  /* levels: bottom to top [{n, deg, e}] ; sIdx = indices of 2s-derived MOs ; p count */
  const moFig = (levels, nP, label, nTitle) => {
    const w = 640, h = 372, y = i => 318 - i * 48, W = 34;
    let b = F.defs + F.L(24, 20, 24, 346, { c: F.MUT, w: 1.3 }) + `<text transform="translate(12 190) rotate(-90)" font-size="15" fill="${F.MUT}" text-anchor="middle">energy</text>`;
    const sIdx = [0, 1], pIdx = [2, 3, 4, 5];
    const ys = y(0) / 2 + y(1) / 2, yp = (y(2) + y(5)) / 2;
    const aoBox = (cx, yy, e, t) => row(cx, yy, e, 30) + F.T(cx, yy + 44, t, { s: 12 });
    const cs = [110, 530], lx = (i, side) => side === 0 ? cs[0] + 20 + (i === 'p' ? 45 : 15) : cs[1] - 20 - (i === 'p' ? 45 : 15);
    // dashed connectors
    const ctr = 320;
    levels.forEach((l, i) => {
      const half = l.deg * W / 2, yy = y(i) + 12;
      const isS = sIdx.includes(i), srcY = (isS ? ys : yp) + 12;
      b += F.L(cs[0] + (isS ? 15 : 45) + 15 + 5, srcY, ctr - half - 3, yy, { c: F.MUT, w: 1.2, d: '4 4' });
      b += F.L(cs[1] - (isS ? 15 : 45) - 15 - 5, srcY, ctr + half + 3, yy, { c: F.MUT, w: 1.2, d: '4 4' });
    });
    levels.forEach((l, i) => {
      b += row(ctr, y(i), fillBoxes(l.e, l.deg), W);
      const lx0 = ctr + l.deg * W / 2 + 8;
      b += `<text x="${lx0}" y="${y(i) + 17}" font-size="17" font-weight="700" fill="${F.INK}" stroke="${F.CARD}" stroke-width="5" paint-order="stroke" text-anchor="start">${l.n}</text>`;
    });
    // AOs
    [0, 1].forEach(s => {
      const cx = cs[s];
      b += row(cx, ys, fillBoxes(nTitle.s, 1), 30) + F.T(cx, ys + 44, '2s', { s: 12 });
      b += row(cx, yp, fillBoxes(nTitle.p, 3), 30) + F.T(cx, yp + 44, '2p', { s: 12 });
    });
    b += F.T(cs[0], 24, nTitle.a, { s: 14, w: 700 }) + F.T(cs[1], 24, nTitle.a, { s: 14, w: 700 }) + F.T(ctr, 24, nTitle.m, { s: 14, w: 700 }) + F.T(ctr, 364, nTitle.n, { s: 12, f: F.MUT, i: 1 });
    return F.svg(w, h, b, label);
  };
  const moO2 = moFig([{ n: '\u03c32s', deg: 1, e: 2 }, { n: '\u03c3*2s', deg: 1, e: 2 }, { n: '\u03c32p', deg: 1, e: 2 }, { n: '\u03c02p', deg: 2, e: 4 }, { n: '\u03c0*2p', deg: 2, e: 2 }, { n: '\u03c3*2p', deg: 1, e: 0 }], 3,
    'Molecular orbital energy diagram for O2 with two unpaired electrons in the pi star orbitals', { s: 2, p: 4, a: 'O atom', m: 'O\u2082 molecule', n: 'bond order 2, paramagnetic; no s-p mixing, so \u03c32p is below \u03c02p' });
  const moN2 = moFig([{ n: '\u03c32s', deg: 1, e: 2 }, { n: '\u03c3*2s', deg: 1, e: 2 }, { n: '\u03c02p', deg: 2, e: 4 }, { n: '\u03c32p', deg: 1, e: 2 }, { n: '\u03c0*2p', deg: 2, e: 0 }, { n: '\u03c3*2p', deg: 1, e: 0 }], 3,
    'Molecular orbital energy diagram for N2 with the pi 2p orbitals below sigma 2p and a triple bond', { s: 2, p: 3, a: 'N atom', m: 'N\u2082 molecule', n: 'bond order 3, diamagnetic; s-p mixing pushes \u03c32p above \u03c02p' });
  const lobeS = (x, y, c1, c2, node) => `<ellipse cx="${x - 22}" cy="${y}" rx="${node ? 24 : 32}" ry="${node ? 22 : 26}" fill="${c1}" fill-opacity=".55" stroke="${F.INK}" stroke-width="1.5"/>` + `<ellipse cx="${x + 22}" cy="${y}" rx="${node ? 24 : 32}" ry="${node ? 22 : 26}" fill="${c2}" fill-opacity=".55" stroke="${F.INK}" stroke-width="1.5"/>` + (node ? F.L(x, y - 36, x, y + 36, { c: F.INK, w: 1.5, d: '3 3' }) : '');
  const nuc = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${F.INK}"/>`;
  const figSig = F.svg(640, 200,
    F.orb('s', 70, 50, 0.6) + F.orb('s', 118, 50, 0.6) + nuc(70, 50) + nuc(118, 50) + F.T(94, 98, 'two 1s orbitals', { s: 11, f: F.MUT }) +
    F.L(158, 50, 214, 50, { w: 1.8 }) + `<polygon points="214,44 226,50 214,56" fill="${F.INK}"/>` +
    lobeS(330, 50, F.ACC, F.ACC, false) + nuc(308, 50) + nuc(352, 50) + F.T(330, 100, 'bonding \u03c3', { s: 13, w: 700 }) + F.T(330, 118, 'same sign: density', { s: 11, f: F.MUT }) + F.T(330, 133, 'between the nuclei', { s: 11, f: F.MUT }) +
    lobeS(520, 50, F.ACC, F.ACC2, true) + nuc(498, 50) + nuc(542, 50) + F.T(520, 100, 'antibonding \u03c3*', { s: 13, w: 700 }) + F.T(520, 118, 'opposite signs: node', { s: 11, f: F.MUT }) + F.T(520, 133, '(dashed) between nuclei', { s: 11, f: F.MUT }),
    'Combining two s orbitals in phase gives a bonding sigma orbital; out of phase gives an antibonding sigma star orbital with a node between the nuclei');
  const figE = F.bars([945, 498, 159], ['N\u2082', 'O\u2082', 'F\u2082'], { ymax: 1200, ticks: 4, dec: 0, sub: ['order 3, 110 pm', 'order 2, 121 pm', 'order 1, 141 pm'], ylabel: 'bond energy (kJ/mol)', label: 'Bar chart of bond energies for N2 945, O2 498 and F2 159 kJ per mole matching bond orders of 3, 2 and 1' });
  LT['i2.mo'] = {
    title: 'Molecular orbital theory of diatomic molecules',
    lead: 'Lewis structures cannot explain why O<sub>2</sub> is attracted to a magnet. Molecular orbital (MO) theory can. It treats electrons as spread over the whole molecule, in orbitals built by combining atomic orbitals.',
    goals: ['Explain how bonding and antibonding MOs arise from atomic orbitals.', 'Build and fill the MO diagram of any second-period homonuclear diatomic.', 'Calculate bond order and predict magnetism.', 'Explain the change in MO ordering from N<sub>2</sub> to O<sub>2</sub> (s-p mixing).'],
    body: [
      { t: 'h', x: 'Waves that add and subtract' },
      { t: 'p', x: `Atomic orbitals are waves. When two atoms approach, their orbitals overlap and combine. Add them in phase and you get a <b>bonding</b> molecular orbital with electron density piled up between the nuclei: lower in energy than the atomic orbitals. Subtract them (out of phase) and you get an <b>antibonding</b> orbital, marked with an asterisk, with a node between the nuclei: higher in energy.${c(1)} This is the <b>linear combination of atomic orbitals</b> (LCAO) idea: N atomic orbitals in, N molecular orbitals out.` },
      { t: 'fig', svg: figSig, cap: '<b>Figure 1.</b> Two 1s orbitals combine into \u03c3 and \u03c3*. Orbitals that look the same around the bond axis are called \u03c3; those with a nodal plane along the axis (from side-on p overlap) are called \u03c0.' },
      { t: 'h', x: 'Rules for building a diagram' },
      { t: 'ol', items: ['Only orbitals of similar energy and the right symmetry combine strongly. Here, 2s with 2s and 2p with 2p.', 'End-on overlap of 2p<sub>z</sub> orbitals gives \u03c3 and \u03c3*. Side-on overlap of 2p<sub>x</sub> and 2p<sub>y</sub> gives two degenerate \u03c0 orbitals and two degenerate \u03c0*.', 'Fill electrons from the bottom up with the same rules as atoms: Pauli (two per orbital, opposite spins) and Hund (spread over degenerate orbitals before pairing).', 'Count only the valence electrons. Core 1s orbitals do not take part.'] },
      { t: 'h', x: 'Bond order and magnetism' },
      { t: 'eq', x: 'bond order = \u00bd (electrons in bonding MOs \u2212 electrons in antibonding MOs)' },
      { t: 'p', x: `A bond order of zero means no bond; higher bond order means a shorter and stronger bond.${c(1)} If every electron is paired the molecule is <b>diamagnetic</b>; any unpaired electron makes it <b>paramagnetic</b>.` },
      { t: 'h', x: 'The O\u2082 diagram' },
      { t: 'p', x: `For O<sub>2</sub> the order from the bottom is \u03c32s, \u03c3*2s, \u03c32p, \u03c02p (two orbitals), \u03c0*2p (two orbitals), \u03c3*2p. The 12 valence electrons fill up to \u03c0*2p, where the last two enter separate orbitals with parallel spins (Hund's rule).` },
      { t: 'fig', svg: moO2, cap: '<b>Figure 2.</b> MO diagram of O<sub>2</sub>. The two unpaired \u03c0* electrons explain why liquid oxygen is attracted to a magnet. Dashed lines show which atomic orbitals mix.' },
      { t: 'p', x: `Bond order = (8 \u2212 4) \u00f7 2 = 2, matching the double bond of the Lewis structure. But the two unpaired electrons are something a Lewis structure cannot show, so O<sub>2</sub> is paramagnetic.${c(1)}` },
      { t: 'h', x: 'Why N\u2082 is different: s-p mixing' },
      { t: 'p', x: `In the second period, the 2s and 2p orbitals are close in energy for the lighter atoms (up to N). The \u03c32s and \u03c32p MOs then interact and push each other apart, which raises \u03c32p above the \u03c02p pair. This is called <b>s-p mixing</b>. For O<sub>2</sub> and F<sub>2</sub> the 2s-2p gap is larger, mixing is weak, and \u03c32p stays below \u03c02p.${c(1)}` },
      { t: 'fig', svg: moN2, cap: '<b>Figure 3.</b> MO diagram of N<sub>2</sub>. The \u03c02p pair lies below \u03c32p. Eight electrons are in bonding orbitals and two are in \u03c3*2s, so the bond order is (8 \u2212 2) \u00f7 2 = 3 and every electron is paired. Compare Figure 2: only the order of \u03c02p and \u03c32p has swapped.' },
      { t: 'tbl', head: ['Molecule', 'Valence e\u207b', 'Bond order', 'Unpaired e\u207b', 'Magnetism'], rows: [
        ['Li<sub>2</sub>', '2', '1', '0', 'diamagnetic'], ['Be<sub>2</sub>', '4', '0', '0', 'does not form'],
        ['B<sub>2</sub>', '6', '1', '2 (\u03c02p)', 'paramagnetic'], ['C<sub>2</sub>', '8', '2', '0', 'diamagnetic'],
        ['N<sub>2</sub>', '10', '3', '0', 'diamagnetic'], ['O<sub>2</sub>', '12', '2', '2 (\u03c0*2p)', 'paramagnetic'],
        ['F<sub>2</sub>', '14', '1', '0', 'diamagnetic'], ['Ne<sub>2</sub>', '16', '0', '0', 'does not form']] },
      { t: 'call', k: 'Key idea', x: 'B<sub>2</sub> is paramagnetic <i>because</i> of s-p mixing: with \u03c02p below \u03c32p, its last two electrons go into the degenerate \u03c02p pair, one each. Without mixing it would wrongly be diamagnetic.' },
      { t: 'h', x: 'Bond order, strength and length' },
      { t: 'fig', svg: figE, cap: `<b>Figure 4.</b> Bond energy tracks bond order across N<sub>2</sub>, O<sub>2</sub> and F<sub>2</sub> (typical tabulated values).${c(3)} Bond lengths (labelled under each bar) go the opposite way. F\u2082 is weaker than its bond order alone suggests, partly because of repulsion between lone pairs on the two small F atoms.` },
      { t: 'p', x: 'Ions work the same way. Remove or add electrons to the diagram and recount. O<sub>2</sub><sup>+</sup> loses a \u03c0* electron: bond order 2.5, one unpaired electron, a shorter and stronger bond than O<sub>2</sub>. O<sub>2</sub><sup>\u2212</sup> (superoxide) gains one: bond order 1.5, one unpaired electron. O<sub>2</sub><sup>2\u2212</sup> (peroxide) has bond order 1 and none unpaired.' }
    ],
    ex: [
      { q: 'Give the bond order and magnetism of the C<sub>2</sub> molecule.', steps: ['C has 4 valence electrons, so C<sub>2</sub> has 8.', 'Use the N<sub>2</sub>-type order (\u03c02p below \u03c32p). Fill: \u03c32s\u00b2, \u03c3*2s\u00b2, \u03c02p\u2074.', 'Bonding electrons: 2 + 4 = 6. Antibonding: 2.', 'Bond order = (6 \u2212 2) \u00f7 2 = 2. All electrons are paired.'], a: 'Bond order 2, diamagnetic. Both bonds are \u03c0 bonds, which is unusual.' },
      { q: 'Which has the shorter bond, O<sub>2</sub> or O<sub>2</sub><sup>+</sup>? Is O<sub>2</sub><sup>+</sup> paramagnetic?', steps: ['O<sub>2</sub> has 12 valence electrons, bond order 2.', 'O<sub>2</sub><sup>+</sup> has 11: remove one electron from a \u03c0*2p orbital (antibonding).', 'Bond order = (8 \u2212 3) \u00f7 2 = 2.5.', 'One \u03c0* electron remains unpaired.'], a: 'O<sub>2</sub><sup>+</sup> has the shorter bond (higher bond order, 2.5), and it is paramagnetic with one unpaired electron.' },
      { q: 'What is the HOMO of N<sub>2</sub>? Of O<sub>2</sub>?', steps: ['The HOMO is the highest occupied molecular orbital.', 'N<sub>2</sub>: filled up to \u03c32p (the \u03c02p pair is lower).', 'O<sub>2</sub>: filled up to the half-filled \u03c0*2p pair.'], a: 'N<sub>2</sub>: \u03c32p. O<sub>2</sub>: \u03c0*2p.' }
    ],
    mistakes: ['Using the O<sub>2</sub> ordering for B<sub>2</sub>, C<sub>2</sub> and N<sub>2</sub> (or the other way round). The switch happens between N<sub>2</sub> and O<sub>2</sub>.', 'Counting core electrons. Use valence electrons only.', 'Pairing electrons in \u03c0 or \u03c0* before every degenerate orbital has one.', 'Calling an antibonding electron "weak". It actively cancels a bonding electron.'],
    check: [
      { q: 'Why does the bond order of Be<sub>2</sub> equal zero?', a: 'Be<sub>2</sub> has 4 valence electrons: \u03c32s\u00b2 \u03c3*2s\u00b2. Two bonding and two antibonding electrons cancel: (2 \u2212 2) \u00f7 2 = 0.' },
      { q: 'N<sub>2</sub><sup>+</sup>: bond order and number of unpaired electrons?', a: '9 valence electrons: remove one from \u03c32p. Bond order = (7 \u2212 2) \u00f7 2 = 2.5, with 1 unpaired electron.' },
      { q: 'What experimental fact does MO theory explain for O<sub>2</sub> that the Lewis structure does not?', a: 'It is paramagnetic: two unpaired electrons sit in separate \u03c0*2p orbitals.' }
    ],
    src: [OS84, MFT, HUH]
  };
})();
