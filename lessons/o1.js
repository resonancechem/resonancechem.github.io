/* Orgo I, Foundations: textbook lessons for Learn mode (bonding and orbitals, functional groups, nomenclature, isomers and unsaturation, physical properties). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OSB = { c: 'OpenStax, Organic Chemistry (McMurry), Section 1.6 "sp3 Hybrid Orbitals and the Structure of Methane", and neighbouring sections of Chapter 1 (sp2 and sp hybrids, molecular orbital theory, formal charge).', u: 'https://openstax.org/books/organic-chemistry/pages/1-6-sp3-hybrid-orbitals-and-the-structure-of-methane' };
  const OSG = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 3 "Organic Compounds: Alkanes and Their Stereochemistry" (functional groups, alkane nomenclature) and Chapter 2 "Polar Covalent Bonds; Acids and Bases".' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapters 1 to 4 (bonding, structure, nomenclature, intermolecular forces).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapters 2 and 4 (structure and drawing; bonding and orbitals).' };
  const IUP = { c: 'IUPAC. Nomenclature of Organic Chemistry: IUPAC Recommendations and Preferred Names 2013 (the "Blue Book"); Favre, H. A.; Powell, W. H., Eds.; RSC: Cambridge, 2014.' };
  const CRC = { c: 'Haynes, W. M., Ed. CRC Handbook of Chemistry and Physics, 97th ed.; CRC Press: Boca Raton, 2016 (boiling points, bond lengths, bond energies).' };

  const el = (x, y, up) => `<line x1="${x}" y1="${y + (up ? 8 : -8)}" x2="${x}" y2="${y + (up ? -8 : 8)}" stroke="${F.INK}" stroke-width="1.8"/><polygon points="${x},${y + (up ? -9 : 9)} ${x - 3.6},${y + (up ? -3 : 3)} ${x + 3.6},${y + (up ? -3 : 3)}" fill="${F.INK}"/>`;
  const slot = (x, y, occ) => F.L(x - 14, y, x + 14, y, { w: 2.4 }) + (occ >= 1 ? el(occ === 2 ? x - 5 : x, y - 9, true) : '') + (occ === 2 ? el(x + 5, y - 9, false) : '');
  const lobe = (cx, cy, rx, ry, f, o) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" fill-opacity="${o || 0.55}" stroke="${F.INK}" stroke-width="1.4"/>`;

  /* ================= 1. Bonding and orbitals ================= */
  const figHyb = (() => {
    let s = F.defs;
    // ground state
    s += F.T(90, 16, 'ground state', { s: 12, w: 700 }) + slot(90, 100, 2) + F.T(30, 104, '2s', { s: 11, a: 'end' });
    [-30, 0, 30].forEach((d, i) => { s += slot(90 + d, 52, i < 2 ? 1 : 0).replace(/x1="[\d.]+" y1="52"/, m => m); });
    s += F.T(30, 56, '2p', { s: 11, a: 'end' });
    s += `<path d="M150 76 L190 76" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>` + F.T(170, 66, 'promote', { s: 10, f: F.MUT });
    // promoted
    s += F.T(270, 16, 'promoted', { s: 12, w: 700 }) + slot(270, 100, 1) + F.T(210, 104, '2s', { s: 11, a: 'end' });
    [-30, 0, 30].forEach(d => { s += slot(270 + d, 52, 1); });
    s += F.T(210, 56, '2p', { s: 11, a: 'end' });
    s += `<path d="M330 76 L370 76" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>` + F.T(350, 66, 'mix', { s: 10, f: F.MUT });
    // sp3
    s += F.T(500, 16, 'four sp\u00b3 hybrids', { s: 12, w: 700 });
    [-81, -27, 27, 81].forEach(d => { s += slot(500 + d, 76, 1); });
    s += F.T(500, 112, 'equal energy, each 25% s and 75% p', { s: 11, f: F.MUT });
    return F.svg(640, 140, s, 'Hybridization of carbon: the 2s and three 2p orbitals mix to give four equal sp3 hybrid orbitals, each with one electron');
  })();
  const figPi = (() => {
    let s = '';
    // two C with sp2 sigma overlap and p pi lobes
    s += lobe(255, 84, 26, 13, F.ACC, .5) + lobe(345, 84, 26, 13, F.ACC, .5) + F.L(225, 84, 375, 84, { w: 1.2, c: F.MUT, d: '3 3' });
    s += `<circle cx="215" cy="84" r="14" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(215, 89, 'C', { s: 12, w: 700 }) + `<circle cx="385" cy="84" r="14" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(385, 89, 'C', { s: 12, w: 700 });
    s += lobe(215, 42, 16, 22, F.ACC2, .5) + lobe(385, 42, 16, 22, F.ACC2, .5) + lobe(215, 126, 16, 22, F.ACC2, .5) + lobe(385, 126, 16, 22, F.ACC2, .5);
    s += `<path d="M231 36 Q300 12 369 36" fill="none" stroke="${F.ACC2}" stroke-width="2.4"/>` + `<path d="M231 132 Q300 156 369 132" fill="none" stroke="${F.ACC2}" stroke-width="2.4"/>`;
    s += F.T(300, 10, '\u03c0 (side-on overlap of p orbitals, above and below)', { s: 11, w: 700 });
    s += F.T(540, 56, 'one \u03c3 + one \u03c0', { s: 13, w: 700 }) + F.T(540, 74, '= a C=C double bond', { s: 12 }) + F.T(540, 104, 'green lobes: \u03c3 (on the axis)', { s: 11 }) + F.T(540, 122, 'rust lobes: \u03c0 (above and below)', { s: 11 });
    return F.svg(640, 160, s, 'Ethene double bond: a sigma bond from head-on overlap of sp2 orbitals along the axis and a pi bond from side-on overlap of p orbitals above and below the plane');
  })();
  LT['found.bond'] = {
    title: 'Bonding and orbitals: why carbon has the shapes it does',
    lead: 'Almost everything about an organic molecule, its shape, its polarity, even where it reacts, follows from how the carbon atoms are bonded. This lesson builds the small toolkit you need for the rest of the course: hybridization, \u03c3 and \u03c0 bonds, polarity, formal charge and how to read a skeletal drawing.',
    goals: ['Assign sp\u00b3, sp\u00b2 or sp to any carbon, nitrogen or oxygen and predict the bond angle.', 'Count \u03c3 and \u03c0 bonds and lone pairs in a structure.', 'Predict bond polarity from electronegativity.', 'Calculate formal charge and read condensed and skeletal structures.'],
    body: [
      { t: 'h', x: 'Carbon makes four bonds, in three shapes' },
      { t: 'p', x: `A carbon atom has four valence electrons (2s\u00b2 2p\u00b2) and almost always makes four bonds. Ground-state carbon has only two half-filled orbitals, so to explain four equal bonds we mix the 2s and the 2p orbitals into new <b>hybrid orbitals</b> of equal energy that point to the corners of a tetrahedron.${c(1)} Mixing one s and three p orbitals gives four <b>sp\u00b3</b> orbitals; the superscript counts how many of each atomic orbital are blended, not how many electrons they hold.` },
      { t: 'fig', svg: figHyb, cap: '<b>Figure 1.</b> Making four sp\u00b3 hybrids. One electron is promoted from 2s to 2p, then the four orbitals mix and become four equivalent half-filled hybrids. Bond formation releases more energy than the promotion costs.' },
      { t: 'p', x: 'Which orbitals mix depends on how many groups surround the atom. Count the <b>electron domains</b> (attached atoms plus lone pairs): four domains is sp\u00b3, three is sp\u00b2, two is sp. The unmixed p orbitals are left over to form \u03c0 bonds.' },
      { t: 'mols', items: [{ s: 'C', c: 'methane<br>sp\u00b3, 109.5\u00b0' }, { s: 'C=C', c: 'ethene<br>sp\u00b2, 120\u00b0' }, { s: 'C#C', c: 'ethyne<br>sp, 180\u00b0' }], w: 150, h: 100, cap: '<b>Figure 2.</b> The three carbon geometries. Each unmixed p orbital becomes a \u03c0 bond: sp\u00b2 carbon has one, sp carbon has two.' },
      { t: 'tbl', head: ['', 'sp\u00b3', 'sp\u00b2', 'sp'], rows: [
        ['domains on the atom', '4', '3', '2'],
        ['geometry and angle', 'tetrahedral, 109.5\u00b0', 'trigonal planar, 120\u00b0', 'linear, 180\u00b0'],
        ['character', '25% s', '33% s', '50% s'],
        ['\u03c0 bonds', '0', '1', '2'],
        ['C\u2013C bond length (pm)', '154 (ethane)', '134 (ethene)', '120 (ethyne)'],
        ['C\u2013C bond energy (kJ/mol)', 'about 347', 'about 614 (C=C)', 'about 839 (C\u2261C)'],
        ['C\u2013H pK<sub>a</sub>', 'about 50', 'about 44', 'about 25']] },
      { t: 'p', x: `More s character means the electrons sit closer to the nucleus, so bonds from sp carbon are shorter, and its C\u2013H bond is much more acidic (the conjugate base keeps the lone pair in a low-energy, high-s orbital).${c(4)} You will use that last fact again in the alkyne unit.` },
      { t: 'h', x: '\u03c3 bonds and \u03c0 bonds' },
      { t: 'p', x: `A <b>\u03c3 bond</b> forms by head-on overlap along the line joining the nuclei; every single bond is a \u03c3 bond, and rotation around it is free. A <b>\u03c0 bond</b> forms by side-on overlap of two parallel p orbitals above and below the bond axis. It is weaker and, because rotating would break the overlap, it locks the geometry. A double bond is one \u03c3 plus one \u03c0; a triple bond is one \u03c3 plus two \u03c0.${c(1)}` },
      { t: 'fig', svg: figPi, cap: '<b>Figure 3.</b> The double bond in ethene. The \u03c3 bond lies along the C\u2013C axis; the \u03c0 bond is a pair of lobes above and below the molecular plane. Electrons in \u03c0 bonds are held less tightly, so \u03c0 bonds are the usual site of reaction.' },
      { t: 'p', x: 'The same hybridization logic applies to every atom, not just carbon. In ammonia the nitrogen has three bonds and a lone pair (four domains), so it is sp\u00b3 and pyramidal. In an amide, the nitrogen lone pair is delocalised into the C=O \u03c0 system, which flattens nitrogen to sp\u00b2. A useful shortcut: <b>an atom whose lone pair is conjugated with a \u03c0 bond is sp\u00b2.</b>' },
      { t: 'h', x: 'Polarity and electronegativity' },
      { t: 'p', x: `Electronegativity measures how strongly an atom pulls on shared electrons. On the Pauling scale: H 2.1, C 2.5, N 3.0, O 3.5, F 4.0, Cl 3.0, Br 2.8, I 2.5.${c(2)} A bond between atoms with different electronegativities is <b>polar</b>; the more electronegative atom carries a partial negative charge (\u03b4\u2212) and the other a partial positive (\u03b4+). C\u2013H bonds are treated as nonpolar (\u0394EN = 0.4), while C\u2013O (1.0) and C\u2013N (0.5) are polar, which is why carbonyl carbons are electrophilic.` },
      { t: 'h', x: 'Formal charge' },
      { t: 'eq', x: 'formal charge = (valence electrons) \u2212 (nonbonding electrons) \u2212 (number of bonds)' },
      { t: 'p', x: 'Neutral atoms in their usual bonding patterns: C has 4 bonds, N has 3 bonds and 1 lone pair, O has 2 bonds and 2 lone pairs, H and halogens have 1 bond. Departures from these give charges: N with 4 bonds is +1 (ammonium), O with 3 bonds is +1 (hydronium), O with 1 bond and 3 lone pairs is \u22121 (alkoxide, hydroxide), C with 3 bonds and no lone pair is +1 (carbocation), with a lone pair is \u22121 (carbanion).' },
      { t: 'h', x: 'Reading and writing structures' },
      { t: 'ul', items: ['<b>Condensed:</b> CH<sub>3</sub>CH<sub>2</sub>OH lists atoms in order; parentheses group repeating pieces, (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>3</sub>.', '<b>Skeletal (bond-line):</b> every vertex and every line end is a carbon; hydrogens on carbon are not drawn but are present to make four bonds; heteroatoms and the hydrogens on them are drawn.', 'Count hydrogens by completing four bonds: a vertex with two lines has two hydrogens, one with three lines has one.'] },
      { t: 'call', k: 'Key idea', x: 'Count domains, get the shape. Count bonds, get the formal charge. Compare electronegativities, get the polarity. Those three habits answer most of the introductory questions in the course.' }
    ],
    ex: [
      { q: 'Give the hybridization and bond angle of each carbon in propene, CH<sub>2</sub>=CH\u2013CH<sub>3</sub>.', steps: ['The CH<sub>2</sub> carbon has a double bond: 3 domains (two H, one C counted as one domain), so sp\u00b2, 120\u00b0.', 'The middle CH is also a double-bond carbon: sp\u00b2.', 'The CH<sub>3</sub> has four single bonds: sp\u00b3, 109.5\u00b0.'], a: 'C1 sp\u00b2, C2 sp\u00b2, C3 sp\u00b3.' },
      { q: 'How many \u03c3 and \u03c0 bonds are in propyne, HC\u2261C\u2013CH<sub>3</sub>?', steps: ['Every connection between two atoms has exactly one \u03c3 bond: the C\u2261C (1), the C\u2013C (1) and four C\u2013H (4) make 6 \u03c3 bonds.', 'The triple bond has two more bonds, both \u03c0.'], a: '6 \u03c3 bonds and 2 \u03c0 bonds.' },
      { q: 'Find the formal charge on nitrogen in [CH<sub>3</sub>NH<sub>3</sub>]<sup>+</sup>.', steps: ['N has 5 valence electrons, 0 nonbonding, 4 bonds.', '5 \u2212 0 \u2212 4 = +1.'], a: '+1.' }
    ],
    mistakes: ['Saying sp\u00b3 means three electrons. It means one s and three p orbitals mixed.', 'Counting a double bond as two domains. A double or triple bond is a single domain for geometry.', 'Forgetting lone pairs when counting domains (the oxygen in water and alcohols is sp\u00b3).', 'Treating C\u2013H as polar. It is close to nonpolar for most purposes.', 'Miscounting hydrogens on skeletal structures. Every carbon must end up with four bonds.'],
    check: [
      { q: 'What is the hybridization of the nitrogen in an amide, R\u2013C(=O)\u2013NH<sub>2</sub>?', a: 'sp\u00b2: the lone pair is conjugated with the C=O \u03c0 bond, so nitrogen is planar.' },
      { q: 'Why is the C\u2261C bond shorter than the C=C bond?', a: 'It has more bonds between the carbons and the carbons are sp-hybridised (more s character, tighter orbitals).' },
      { q: 'What is the formal charge on O in H<sub>3</sub>O<sup>+</sup>?', a: '+1 (6 \u2212 2 \u2212 3).' }
    ],
    src: [OSB, OSG, CL, CRC]
  };

  /* ================= 2. Functional groups ================= */
  LT['found.fg'] = {
    title: 'Functional groups: the parts of a molecule that react',
    lead: 'A functional group is a small, recognisable arrangement of atoms that behaves the same way wherever it appears. Once you can spot them instantly, you can read a molecule the way a chemist does: ignore the hydrocarbon backbone, find the groups, and predict what will happen.',
    goals: ['Name and draw the major functional groups.', 'Tell similar groups apart (ester vs ether, amide vs amine, ketone vs aldehyde).', 'List the groups in a polyfunctional molecule.', 'Know the rough order in which groups outrank each other in naming.'],
    body: [
      { t: 'p', x: `The carbon skeleton of an alkane is chemically dull: C\u2013C and C\u2013H bonds are strong and nonpolar. Reactivity lives in the <b>functional groups</b>, which contain \u03c0 bonds or heteroatoms (O, N, halogens, S).${c(1)}` },
      { t: 'mols', items: [
        { s: 'CCO', c: 'alcohol<br>R\u2013OH' }, { s: 'COC', c: 'ether<br>R\u2013O\u2013R' }, { s: 'CC=O', c: 'aldehyde<br>RCHO' }, { s: 'CC(C)=O', c: 'ketone<br>R\u2013CO\u2013R' },
        { s: 'CC(=O)O', c: 'carboxylic acid<br>RCOOH' }, { s: 'CC(=O)OC', c: 'ester<br>RCOOR' }, { s: 'CC(=O)N', c: 'amide<br>RCONH\u2082' }, { s: 'CC(=O)Cl', c: 'acid chloride<br>RCOCl' },
        { s: 'CC(=O)OC(C)=O', c: 'anhydride<br>(RCO)\u2082O' }, { s: 'CCN', c: 'amine<br>R\u2013NH\u2082' }, { s: 'CC#N', c: 'nitrile<br>R\u2013C\u2261N' }, { s: 'CC=NC', c: 'imine<br>C=N' },
        { s: 'C=CC', c: 'alkene<br>C=C' }, { s: 'CC#C', c: 'alkyne<br>C\u2261C' }, { s: 'c1ccccc1', c: 'arene<br>benzene ring' }, { s: 'CCBr', c: 'alkyl halide<br>R\u2013X' }, { s: 'CCS', c: 'thiol<br>R\u2013SH' }],
        w: 128, h: 92, cap: '<b>Figure 1.</b> The functional groups in this course, each shown in its simplest form. R means any carbon group.' },
      { t: 'h', x: 'How to tell look-alikes apart' },
      { t: 'p', x: 'Most mistakes come from one atom being in a slightly different place. Work from the carbonyl, C=O, since so many groups contain it:' },
      { t: 'tbl', head: ['If the carbonyl carbon is attached to...', 'it is a...', 'Quick test'], rows: [
        ['H (and one carbon)', 'aldehyde', 'C=O at the end of a chain'],
        ['two carbons', 'ketone', 'C=O in the middle of a chain'],
        ['OH', 'carboxylic acid', 'C(=O)\u2013OH'],
        ['O\u2013C', 'ester', 'C(=O)\u2013O\u2013C; an ether oxygen next to a C=O'],
        ['N', 'amide', 'C(=O)\u2013N; the nitrogen is not basic'],
        ['Cl, Br', 'acid halide', 'the most reactive carbonyl'],
        ['O\u2013C(=O)', 'anhydride', 'two carbonyls sharing one O']] },
      { t: 'ul', items: [
        '<b>Alcohol vs ether:</b> an alcohol has O\u2013H; an ether has O between two carbons and no H on O.',
        '<b>Amine vs amide:</b> an amide has a C=O on the nitrogen. An amine does not, and is a base.',
        '<b>Ester vs ether:</b> an ester has C=O next to the oxygen.',
        '<b>Alkyne vs nitrile:</b> both are triple bonds, but a nitrile has the nitrogen as one end.',
        '<b>Phenol</b> is an OH directly on a benzene ring; it is a different group from an alcohol.'] },
      { t: 'p', x: 'Amines and alcohols are further classed as <b>primary, secondary or tertiary</b> by how many carbons are attached to the nitrogen or to the carbon bearing the OH (see the isomers lesson).' },
      { t: 'h', x: 'Polyfunctional molecules' },
      { t: 'p', x: 'Real molecules, such as drugs and natural products, carry several groups. Do not read them left to right: scan for the <b>C=O</b> first, decide which carbonyl type it is by its neighbours, then look for N, O and halogen atoms, then for C=C bonds and rings.' },
      { t: 'mols', items: [{ s: 'CC(=O)Oc1ccccc1C(=O)O', c: 'aspirin: ester, carboxylic acid, arene' }, { s: 'CC(=O)Nc1ccc(O)cc1', c: 'paracetamol: amide, phenol, arene' }, { s: 'NCC(=O)O', c: 'glycine: amine, carboxylic acid' }], w: 190, h: 130, cap: '<b>Figure 2.</b> Three familiar molecules. Find the C=O first and classify it from its neighbours.' },
      { t: 'h', x: 'Priority when naming (preview)' },
      { t: 'p', x: `When a molecule has more than one group, IUPAC names it as the group that ranks highest and treats the others as prefixes.${c(4)} The order you need most often is: carboxylic acid > anhydride > ester > acid halide > amide > nitrile > aldehyde > ketone > alcohol > amine > alkene > alkyne > ether and halide (these two are always prefixes). Lesson 3 uses this.` },
      { t: 'call', k: 'Key idea', x: 'Reactivity lives in the functional group. Find the group, and you know whether the molecule is acidic, basic, nucleophilic or electrophilic, and which reaction family from this course applies.' }
    ],
    ex: [
      { q: 'Name every functional group in CH<sub>3</sub>C(=O)OCH<sub>2</sub>CH<sub>3</sub> and in CH<sub>3</sub>OCH<sub>2</sub>CH<sub>2</sub>OH.', steps: ['The first has C=O attached to an O\u2013C: an ester (ethyl acetate). The O alone is part of the ester, not a separate ether.', 'The second has O between two carbons (ether) and an OH on a carbon (alcohol).'], a: 'Ethyl acetate: ester only. 2-Methoxyethanol: ether and alcohol.' },
      { q: 'Classify the groups in CH<sub>2</sub>=CH\u2013CH<sub>2</sub>\u2013C(=O)\u2013NH<sub>2</sub> and CH<sub>3</sub>CH<sub>2</sub>\u2013C\u2261N.', steps: ['First: an alkene and an amide (C=O on N).', 'Second: a nitrile, not an alkyne.'], a: 'Alkene + amide; nitrile.' },
      { q: 'Which group is highest priority in HO\u2013CH<sub>2</sub>\u2013CH<sub>2</sub>\u2013COOH?', steps: ['The molecule has an alcohol and a carboxylic acid; the acid ranks above the alcohol.'], a: 'Carboxylic acid; the alcohol is named as a hydroxy prefix.' }
    ],
    mistakes: ['Calling an ester an ether (the C=O is the giveaway).', 'Calling an amide an amine. The amide nitrogen is attached to a carbonyl.', 'Missing the group hidden in a ring (a cyclic ester is a lactone, a cyclic amide is a lactam).', 'Treating a benzene ring as a normal alkene. Aromatic rings are far less reactive toward addition.'],
    check: [
      { q: 'What separates an aldehyde from a ketone?', a: 'An aldehyde has H on the carbonyl carbon; a ketone has two carbons.' },
      { q: 'Is CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> an amine or an amide?', a: 'An amine (no C=O on the nitrogen).' },
      { q: 'Name the group in R\u2013C\u2261N.', a: 'A nitrile (cyano group).' }
    ],
    src: [OSG, KL, CL, IUP]
  };

  /* ================= 3. Nomenclature ================= */
  LT['found.name'] = {
    title: 'Nomenclature: naming compounds from structure and structure from names',
    lead: 'A good IUPAC name is a compact description: it tells you the longest carbon chain, what hangs off it and where. Learn the rules once and you can name almost any compound, and draw one from a name without seeing it.',
    goals: ['Name alkanes, cycloalkanes, alkenes, alkynes, alkyl halides and alcohols.', 'Choose the parent chain and numbering direction correctly.', 'Alphabetize substituents and use di-, tri-, tetra- properly.', 'Draw a structure from its name.'],
    body: [
      { t: 'h', x: 'The skeleton: counting carbons' },
      { t: 'tbl', head: ['C', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: [['stem', 'meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec']] },
      { t: 'p', x: `The suffix shows the main group: <b>-ane</b> (all single bonds), <b>-ene</b> (a double bond), <b>-yne</b> (a triple bond), <b>-ol</b> (alcohol), <b>-al</b> (aldehyde), <b>-one</b> (ketone), <b>-oic acid</b> (carboxylic acid).${c(1)} A ring gets the prefix <b>cyclo-</b>.` },
      { t: 'h', x: 'Naming a substituted alkane, step by step' },
      { t: 'ol', items: [
        '<b>Find the parent chain:</b> the longest continuous carbon chain (not always drawn straight). If two chains tie, choose the one with more substituents.',
        '<b>Number</b> the chain from the end that gives the <i>lowest number at the first point of difference</i> for the substituents.',
        '<b>Name each substituent</b> as an alkyl or halo prefix: methyl, ethyl, propyl, isopropyl, tert-butyl; fluoro, chloro, bromo, iodo.',
        '<b>Alphabetize</b> the substituents (ignore the numerical prefixes di, tri, tetra, and also ignore sec- and tert-, but isopropyl is alphabetized under i). Write each locant before its name, join with hyphens, and write the parent name last as one word.',
        '<b>Use di-, tri-, tetra-</b> for repeated substituents, and repeat the number for each: 2,2-dimethyl, 2,3,4-trimethyl.'] },
      { t: 'mols', items: [{ s: 'CC(C)C(C)CC', c: '2,3-dimethylpentane' }, { s: 'CCC(CC)C(C)C', c: '3-ethyl-2-methylpentane' }, { s: 'CC(C)(C)CC(C)C', c: '2,2,4-trimethylpentane' }, { s: 'ClC1CCCCC1C', c: '1-chloro-2-methylcyclohexane' }], w: 150, h: 105, cap: '<b>Figure 1.</b> Four named examples. In 3-ethyl-2-methylpentane the longest chain is five carbons even though the molecule has eight: the ethyl and methyl groups are substituents, and every possible path through the molecule has at most five carbons.' },
      { t: 'call', k: 'Watch out', x: 'The longest chain may bend around corners on the page. Trace every possible path. Also number first by lowest locants as a set, then break any tie by alphabetical order (the substituent that comes first alphabetically gets the lower number).' },
      { t: 'h', x: 'Alkenes, alkynes and rings' },
      { t: 'ul', items: [
        'The parent chain must <b>contain the double or triple bond</b>, even if it is not the longest chain.',
        'Number from the end nearest the multiple bond; give the bond the lowest locant, written before the suffix: <b>pent-2-ene</b> (the older style, 2-pentene, still appears).',
        'In a ring, the double bond takes positions 1 and 2, and other substituents then get the lowest numbers: 1-methylcyclohexene, 3-bromocyclohexene.',
        'Alkenes with a stereo descriptor: (<i>E</i>)- or (<i>Z</i>)- goes in front of the name (see the stereochemistry unit).'] },
      { t: 'mols', items: [{ s: 'CC=CC(C)C', c: '4-methylpent-2-ene' }, { s: 'CC#CC(C)C', c: '4-methylpent-2-yne' }, { s: 'CC1=CCCCC1', c: '1-methylcyclohexene' }], w: 150, h: 100, cap: '<b>Figure 2.</b> The multiple bond gets the lowest number even when a substituent would otherwise be lower.' },
      { t: 'h', x: 'Alcohols, halides and priority' },
      { t: 'p', x: `For an <b>alcohol</b>, drop the final \u201ce\u201d of the alkane and add <b>-ol</b>; the OH gets the lowest number, which outranks any other substituent: <b>4-methylpentan-2-ol</b>. Halogens are only ever prefixes (<b>2-bromobutane</b>), so the halide never takes numbering priority over a main group. When there are several groups, the highest-priority one becomes the suffix and the rest become prefixes: hydroxy, oxo, amino, halo.${c(2)}` },
      { t: 'mols', items: [{ s: 'CC(C)CC(O)C', c: '4-methylpentan-2-ol' }, { s: 'CC(Br)CC', c: '2-bromobutane' }, { s: 'OCCC(=O)O', c: '3-hydroxypropanoic acid' }], w: 150, h: 100, cap: '<b>Figure 3.</b> In the acid, COOH outranks OH, so it is the suffix and OH is the hydroxy prefix.' },
      { t: 'h', x: 'Common groups you must know' },
      { t: 'tbl', head: ['Name', 'Structure', 'Note'], rows: [
        ['isopropyl', '\u2013CH(CH<sub>3</sub>)<sub>2</sub>', 'alphabetized under i'],
        ['isobutyl', '\u2013CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>', 'under i'],
        ['<i>sec</i>-butyl', '\u2013CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub>', 'alphabetized under b'],
        ['<i>tert</i>-butyl', '\u2013C(CH<sub>3</sub>)<sub>3</sub>', 'under b'],
        ['vinyl / allyl', '\u2013CH=CH<sub>2</sub> / \u2013CH<sub>2</sub>CH=CH<sub>2</sub>', 'common names kept'],
        ['phenyl / benzyl', '\u2013C<sub>6</sub>H<sub>5</sub> / \u2013CH<sub>2</sub>C<sub>6</sub>H<sub>5</sub>', '']] },
      { t: 'h', x: 'Drawing from a name' },
      { t: 'p', x: 'Reverse the steps. Read the parent (e.g. hexane = six carbons), write the chain, add each substituent at its number, then fill in hydrogens to make four bonds on each carbon. Check by re-naming your drawing.' }
    ],
    ex: [
      { q: 'Name CH<sub>3</sub>CH(CH<sub>3</sub>)CH(CH<sub>2</sub>CH<sub>3</sub>)CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>.', steps: ['Two different six-carbon chains tie (one ends in the methyl branch, one in the ethyl branch). Choose the chain with more substituents: through the CH<sub>3</sub>CH(CH<sub>3</sub>) end. Hexane, with the ethyl as a branch.', 'Number from the left, so the methyl gets 2 (from the right it would be 5): methyl at 2, ethyl at 3.', 'Alphabetical: ethyl then methyl.'], a: '3-ethyl-2-methylhexane.' },
      { q: 'Draw 2,2,4-trimethylpentane and count its carbons.', steps: ['Five-carbon chain.', 'Two methyls on C2, one on C4.', '5 + 3 = 8 carbons.'], a: 'C<sub>8</sub>H<sub>18</sub>, (CH<sub>3</sub>)<sub>3</sub>CCH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub> (\u201cisooctane\u201d).' },
      { q: 'Name Br\u2013CH<sub>2</sub>CH<sub>2</sub>CH(OH)CH<sub>3</sub>.', steps: ['Parent: butane, with the OH as the suffix (alcohol outranks halide).', 'Number to give OH the lowest number: C1 is the CH<sub>3</sub> end, OH on C2, Br on C4.'], a: '4-bromobutan-2-ol.' }
    ],
    mistakes: ['Numbering from the end nearest the first substituent when the main group should decide.', 'Choosing the chain that looks straight, rather than the longest.', 'Alphabetizing by the prefix di or tri (dimethyl goes under m).', 'Leaving out locants for repeated groups (it is 2,2-dimethyl, not 2-dimethyl).', 'Forgetting that halides and ethers are never the suffix.'],
    check: [
      { q: 'Which gets alphabetical priority: ethyl or methyl?', a: 'Ethyl (e before m).' },
      { q: 'Does \u201cdimethyl\u201d alphabetize under d or m?', a: 'Under m (ignore multiplying prefixes).' },
      { q: 'What suffix does an aldehyde get?', a: '-al (the carbonyl carbon is C1).' }
    ],
    src: [IUP, OSG, KL]
  };

  /* ================= 4. Isomers and unsaturation ================= */
  LT['found.iso'] = {
    title: 'Isomers and degrees of unsaturation',
    lead: 'The same molecular formula can describe many different molecules. This lesson gives you two skills: counting the rings and \u03c0 bonds hidden in a formula, and systematically listing the constitutional isomers that fit it.',
    goals: ['Calculate the degrees of unsaturation (DoU) from a molecular formula.', 'Decide whether two structures are constitutional isomers.', 'List all the isomers of a small formula without missing any.', 'Classify carbons as primary, secondary, tertiary or quaternary, and alcohols, amines and halides likewise.'],
    body: [
      { t: 'h', x: 'Degrees of unsaturation' },
      { t: 'p', x: `A saturated acyclic hydrocarbon has the formula C<sub>n</sub>H<sub>2n+2</sub>. Each ring or \u03c0 bond removes two hydrogens. The <b>degree of unsaturation</b> (DoU, also called IHD) counts rings plus \u03c0 bonds.${c(1)}` },
      { t: 'eq', x: 'DoU = ( 2C + 2 + N \u2212 H \u2212 X ) \u00f7 2' },
      { t: 'p', x: 'C, H, N and X (halogens) are counted from the formula; oxygen and sulfur do not matter. Each halogen counts like a hydrogen; each nitrogen adds one hydrogen\u2019s worth. A triple bond counts as 2, a double as 1, a ring as 1; a benzene ring is 4 (three \u03c0 bonds and one ring).' },
      { t: 'tbl', head: ['Formula', 'DoU', 'Meaning'], rows: [
        ['C<sub>6</sub>H<sub>14</sub>', '0', 'saturated, no rings'],
        ['C<sub>6</sub>H<sub>12</sub>', '1', 'one ring or one C=C'],
        ['C<sub>6</sub>H<sub>10</sub>', '2', 'two rings, a ring + C=C, two C=C, or one C\u2261C'],
        ['C<sub>6</sub>H<sub>6</sub>', '4', 'benzene: 3 C=C + 1 ring'],
        ['C<sub>3</sub>H<sub>6</sub>O', '1', 'a C=O or a C=C or a ring (acetone, propanal, allyl alcohol, oxetane...)'],
        ['C<sub>4</sub>H<sub>9</sub>NO<sub>2</sub>', '1', 'N adds one H-equivalent: (8 + 2 + 1 \u2212 9)/2 = 1']] },
      { t: 'h', x: 'Constitutional isomers' },
      { t: 'p', x: `<b>Constitutional (structural) isomers</b> have the same molecular formula but different connectivity.${c(2)} They come in three flavours: <b>skeletal</b> (different carbon chain), <b>positional</b> (same chain, group in a different place) and <b>functional-group</b> isomers (different groups altogether). Stereoisomers, which differ only in 3D arrangement, are a separate topic.` },
      { t: 'mols', items: [{ s: 'CCCC', c: 'butane' }, { s: 'CC(C)C', c: '2-methylpropane<br>(skeletal isomer)' }, { s: 'CCO', c: 'ethanol' }, { s: 'COC', c: 'dimethyl ether<br>(functional-group isomer)' }], w: 140, h: 95, cap: '<b>Figure 1.</b> C<sub>4</sub>H<sub>10</sub> has two isomers; C<sub>2</sub>H<sub>6</sub>O has two. Isomers can have very different properties: ethanol boils at 78 \u00b0C, dimethyl ether at \u221224 \u00b0C.' },
      { t: 'p', x: 'To decide whether two drawings are isomers: (1) compute each molecular formula; if they differ, stop. (2) If the formulas match and the connectivity differs, they are constitutional isomers; if the connectivity is the same, they are the same molecule or stereoisomers.' },
      { t: 'h', x: 'Listing isomers without missing any' },
      { t: 'p', x: 'Work systematically: use the DoU to decide what kinds of structure are possible, then start with the longest chain and move groups one position at a time, then shorten the chain by one carbon and repeat. Cross out duplicates by checking whether the molecule is the same read backwards.' },
      { t: 'tbl', head: ['Formula', 'Number of constitutional isomers', 'List'], rows: [
        ['C<sub>4</sub>H<sub>10</sub>', '2', 'butane, 2-methylpropane'],
        ['C<sub>5</sub>H<sub>12</sub>', '3', 'pentane, 2-methylbutane, 2,2-dimethylpropane'],
        ['C<sub>6</sub>H<sub>14</sub>', '5', 'hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane, 2,3-dimethylbutane'],
        ['C<sub>3</sub>H<sub>8</sub>O', '3', 'propan-1-ol, propan-2-ol, methoxyethane'],
        ['C<sub>4</sub>H<sub>9</sub>Br', '4', '1-bromobutane, 2-bromobutane, 1-bromo-2-methylpropane, 2-bromo-2-methylpropane'],
        ['C<sub>4</sub>H<sub>10</sub>O', '7', '4 alcohols and 3 ethers']] },
      { t: 'h', x: 'Primary, secondary, tertiary, quaternary' },
      { t: 'p', x: 'A carbon is classed by the number of <i>carbons</i> bonded to it: <b>primary (1\u00b0)</b> has one, <b>secondary (2\u00b0)</b> two, <b>tertiary (3\u00b0)</b> three, <b>quaternary (4\u00b0)</b> four. Alcohols, amines and alkyl halides are classed differently: an alcohol or halide takes the class of the carbon it sits on; an amine is classed by the number of carbons on <i>nitrogen</i> (primary RNH<sub>2</sub>, secondary R<sub>2</sub>NH, tertiary R<sub>3</sub>N).' },
      { t: 'mols', items: [{ s: 'CC(C)CC(C)(C)C', c: '2,2,4-trimethylpentane: five 1\u00b0 carbons, one 2\u00b0, one 3\u00b0, one 4\u00b0' }, { s: 'CC(C)(C)O', c: 'tert-butanol: a 3\u00b0 alcohol' }, { s: 'CCNCC', c: 'diethylamine: a 2\u00b0 amine' }], w: 160, h: 105, cap: '<b>Figure 2.</b> Classification: a carbon is classed by how many carbons it is bonded to, an alcohol by the carbon bearing the OH, and an amine by how many carbons are on nitrogen. These classes control reactivity, for example how fast an alkyl halide reacts by S<sub>N</sub>1 or E2.' }
    ],
    ex: [
      { q: 'Find the DoU of C<sub>8</sub>H<sub>10</sub> and suggest a structure.', steps: ['DoU = (2\u00d78 + 2 \u2212 10) \u00f7 2 = 4.', 'Four degrees fits a benzene ring (3 \u03c0 bonds + 1 ring).'], a: 'DoU = 4; for instance ethylbenzene or a xylene.' },
      { q: 'Are CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH and CH<sub>3</sub>CH(OH)CH<sub>3</sub> isomers?', steps: ['Both are C<sub>3</sub>H<sub>8</sub>O.', 'The OH is on C1 in one and C2 in the other: different connectivity.'], a: 'Yes, positional (constitutional) isomers.' },
      { q: 'Find the DoU of C<sub>5</sub>H<sub>9</sub>Br and decide what it could contain.', steps: ['Treat Br like H: (2\u00d75 + 2 \u2212 9 \u2212 1) \u00f7 2 = 1.'], a: 'DoU = 1: one ring or one C=C (for example 1-bromocyclopentane or bromopentene).' }
    ],
    mistakes: ['Counting oxygen in the DoU formula. It does not change the hydrogen count of a saturated molecule.', 'Forgetting to count halogens as hydrogens, and nitrogen as +1.', 'Treating different drawings of the same molecule (rotated, flipped) as new isomers.', 'Confusing primary, secondary and tertiary for amines (classed by carbons on N) with alcohols (classed by the carbon bearing OH).', 'Counting a triple bond as 1 degree instead of 2.'],
    check: [
      { q: 'What is the DoU of C<sub>6</sub>H<sub>12</sub>O<sub>2</sub>?', a: '1.' },
      { q: 'How many constitutional isomers does pentane (C<sub>5</sub>H<sub>12</sub>) have in total?', a: 'Three.' },
      { q: 'How is a secondary alcohol defined?', a: 'The carbon bearing the OH is attached to two other carbons.' }
    ],
    src: [KL, CL, OSG]
  };

  /* ================= 5. Physical properties ================= */
  const figBP = F.bars([36, 35, 75, 117, 141], ['pentane', 'diethyl ether', 'butanal', 'butan-1-ol', 'propanoic acid'], { ymax: 160, ticks: 4, dec: 0, vdec: 0, sub: ['72 g/mol', '74', '72', '74', '74'], ylabel: 'boiling point (\u00b0C)', label: 'Bar chart of boiling points of five compounds of similar molar mass: pentane 36, diethyl ether 35, butanal 75, butan-1-ol 117 and propanoic acid 141 degrees Celsius' });
  LT['found.props'] = {
    title: 'Physical properties: intermolecular forces, boiling points and solubility',
    lead: 'Why does ethanol boil 100 degrees higher than its isomer dimethyl ether? Why do oil and water not mix? The answers are all attractions between molecules, and you can predict them by asking which of a short list of forces each molecule can use.',
    goals: ['List the intermolecular forces and rank them in strength.', 'Predict which of two compounds has the higher boiling point.', 'Predict whether a compound dissolves in water or in hexane.', 'Explain trends with chain length and branching.'],
    body: [
      { t: 'h', x: 'Four kinds of attraction between molecules' },
      { t: 'tbl', head: ['Force', 'Who has it', 'Strength'], rows: [
        ['<b>London dispersion</b>', 'every molecule; grows with surface area and polarizability', 'weak individually, large in big molecules'],
        ['<b>Dipole\u2013dipole</b>', 'polar molecules (C=O, C\u2013X, C\u2013O)', 'moderate'],
        ['<b>Hydrogen bonding</b>', 'an H on N, O or F attracted to a lone pair on N, O or F', 'strong (about 10 to 40 kJ/mol)'],
        ['<b>Ion\u2013dipole / ionic</b>', 'salts and charged species in polar solvents', 'strongest']] },
      { t: 'p', x: `All molecules have dispersion forces, momentary dipoles that induce one another. Alkanes have only these.${c(1)} Hydrogen bonding is not a bond but a special, particularly strong dipole\u2013dipole attraction: it needs a hydrogen on N, O or F (a strongly polarised, exposed H) and a lone pair on another N, O or F.` },
      { t: 'h', x: 'Boiling points' },
      { t: 'p', x: `A liquid boils when its molecules have enough energy to escape each other, so stronger attractions give a higher boiling point. To compare two compounds, first compare which forces each can use, and if those are equal compare size and shape.${c(2)}` },
      { t: 'fig', svg: figBP, cap: '<b>Figure 1.</b> Five compounds of nearly the same molar mass but different forces. Pentane has only dispersion forces and diethyl ether adds a weak dipole; butanal is polar (dipole\u2013dipole); butan-1-ol hydrogen-bonds; the acid hydrogen-bonds strongly, in cyclic dimers.' },
      { t: 'ul', items: [
        '<b>Same functional group, longer chain:</b> the boiling point goes up (more surface area, more dispersion): methane \u2212162 \u00b0C, pentane 36 \u00b0C, decane 174 \u00b0C.',
        '<b>Branching lowers the boiling point</b> of isomers, because a compact molecule has less surface contact: pentane 36 \u00b0C, 2-methylbutane 28 \u00b0C, 2,2-dimethylpropane 9.5 \u00b0C.',
        '<b>Trend with functional group</b> at similar molar mass: alkane \u2248 ether < aldehyde, ketone < alcohol < carboxylic acid. Amides are higher still (an N\u2013H and a C=O).',
        '<b>Alcohol vs the same isomer ether:</b> ethanol (78 \u00b0C) has O\u2013H hydrogen bonding; dimethyl ether (\u221224 \u00b0C) has none.',
        '<b>Tertiary amines and ethers</b> have no N\u2013H or O\u2013H, so they cannot hydrogen-bond to themselves, but they can accept hydrogen bonds from water.'] },
      { t: 'h', x: 'Solubility: like dissolves like' },
      { t: 'p', x: `A compound dissolves when its attraction to the solvent compensates for breaking its own attractions and the solvent\u2019s. <b>Polar</b> compounds (alcohols, acids, amines, small carbonyls) dissolve in polar solvents such as water because they can hydrogen-bond; <b>nonpolar</b> compounds (alkanes, alkyl halides, ethers with long chains) dissolve in nonpolar solvents such as hexane.${c(3)}` },
      { t: 'p', x: 'For compounds with one polar group, a rule of thumb: <b>about five carbons or fewer per polar group</b> keeps the compound water-soluble. Methanol, ethanol and propanol mix with water in any proportion; butan-1-ol dissolves about 7 g per 100 mL; 1-hexanol dissolves only about 0.6 g per 100 mL; 1-decanol is practically insoluble. Branching helps solubility: tert-butanol is fully miscible, unlike its isomer butan-1-ol.' },
      { t: 'p', x: 'Ionic species dissolve in water by <b>ion\u2013dipole</b> forces, which is why a carboxylic acid dissolves in aqueous base (it becomes a carboxylate salt) and an amine dissolves in aqueous acid (it becomes an ammonium salt). This is the basis of acid\u2013base extraction in the lab.' },
      { t: 'call', k: 'Key idea', x: 'List the forces each molecule can use (dispersion, dipole\u2013dipole, H-bond donor and acceptor, ions). More and stronger forces mean a higher boiling point; matching polarity to the solvent means solubility.' },
      { t: 'call', k: 'Watch out', x: 'A hydrogen bond needs an H <i>on</i> N, O or F. An ether or a ketone can accept a hydrogen bond (from water) but cannot donate one, so they do not hydrogen-bond to themselves. Do not use molar mass as the main predictor when the functional groups differ.' }
    ],
    ex: [
      { q: 'Which has the higher boiling point: 1-propanol or methoxyethane (both C<sub>3</sub>H<sub>8</sub>O)?', steps: ['1-propanol has O\u2013H and hydrogen bonds to itself.', 'Methoxyethane is an ether: dipole\u2013dipole only.'], a: '1-Propanol (97 \u00b0C versus 7 \u00b0C).' },
      { q: 'Rank pentane, 2-methylbutane and 2,2-dimethylpropane by boiling point.', steps: ['All have the same forces (dispersion) and formula.', 'More branching means a more compact shape, less surface contact, and a lower boiling point.'], a: 'Pentane (36 \u00b0C) > 2-methylbutane (28 \u00b0C) > 2,2-dimethylpropane (9.5 \u00b0C).' },
      { q: 'Which is more soluble in water: butan-1-ol or decan-1-ol?', steps: ['Both have one OH.', 'Decanol has ten carbons, a large nonpolar tail.'], a: 'Butan-1-ol.' }
    ],
    mistakes: ['Saying hydrogen bonding occurs for any molecule that contains hydrogen. It needs H on N, O or F.', 'Ranking by molar mass when the functional groups differ.', 'Forgetting that branching lowers the boiling point of isomers.', 'Assuming ethers are insoluble. Small ethers accept hydrogen bonds from water and dissolve moderately.', 'Treating \u201clike dissolves like\u201d as a law: a long chain with an OH is still mostly hydrocarbon.'],
    check: [
      { q: 'Which has the higher boiling point, ethanol or ethanal (acetaldehyde)?', a: 'Ethanol (78 \u00b0C vs 20 \u00b0C): it can hydrogen-bond.' },
      { q: 'Why is a carboxylic acid more soluble in NaOH solution than in water?', a: 'It is converted to its carboxylate salt, an ion, which dissolves by ion\u2013dipole interactions.' },
      { q: 'Why do alkanes have low boiling points?', a: 'Only weak London dispersion forces act between nonpolar molecules.' }
    ],
    src: [KL, OSG, CRC]
  };
})();
