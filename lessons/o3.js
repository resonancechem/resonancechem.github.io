/* Orgo I, Stereochemistry & Conformations: textbook lessons for Learn mode (chirality, R/S, E/Z, relationships, conformations). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS5 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 5 "Stereochemistry at Tetrahedral Centers" (enantiomers, chirality centers, sequence rules for R/S, diastereomers, meso compounds).' };
  const OS7 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 7 "Alkenes: Structure and Reactivity" (cis-trans isomerism and the E,Z designation).' };
  const OS34 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 3 "Organic Compounds: Alkanes and Their Stereochemistry" (conformations of ethane and butane) and Chapter 4 "Organic Compounds: Cycloalkanes and Their Stereochemistry" (ring strain, chair cyclohexane, axial and equatorial bonds, monosubstituted and disubstituted cyclohexanes).' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapter 4 (Alkanes and Cycloalkanes, conformations) and Chapter 5 (Stereoisomerism).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapter 14 (Stereochemistry) and Chapter 16 (Conformational Analysis).' };
  const CIP = { c: 'Cahn, R. S.; Ingold, C.; Prelog, V. Specification of Molecular Chirality. Angew. Chem. Int. Ed. Engl. 1966, 5, 385-415.' };
  const EW = { c: 'Eliel, E. L.; Wilen, S. H. Stereochemistry of Organic Compounds; Wiley: New York, 1994 (conformational energies and A-values).' };
  const HI = { c: 'Hirsch, J. A. Table of Conformational Energies, 1967. Top. Stereochem. 1967, 1, 199-222.' };

  /* ---------- drawing helpers ---------- */
  const wedge = (x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * 4.5, ny = dx / L * 4.5; return `<polygon points="${x0},${y0} ${x1 + nx},${y1 + ny} ${x1 - nx},${y1 - ny}" fill="${F.INK}"/>`; };
  const dash = (x0, y0, x1, y1) => { let s = ''; const n = 6, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), px = -dy / L, py = dx / L; for (let i = 1; i <= n; i++) { const t = i / n, x = x0 + dx * t, y = y0 + dy * t, w = 1 + 4.2 * t; s += F.L(x - px * w, y - py * w, x + px * w, y + py * w, { w: 1.6 }); } return s; };
  const lab = (x, y, t, o = {}) => F.T(x, y + 5, t, Object.assign({ s: 15, w: 700 }, o));
  const curve = (x1, y1, cx, cy, x2, y2, col) => `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${col || F.ACC2}" stroke-width="2.4" marker-end="url(#lar)" style="color:${col || F.ACC2}"/>`;

  /* ================= 1. Chirality ================= */
  const tet = (cx, cy, m) => { // m = +1 normal, -1 mirrored
    const P = d => [cx + m * d[0], cy + d[1]];
    const br = P([-26, -46]), cl = P([-40, 26]), f = P([44, -14]), h = P([30, 38]);
    let s = F.L(cx, cy, br[0], br[1], { w: 2.4 }) + F.L(cx, cy, cl[0], cl[1], { w: 2.4 }) + wedge(cx, cy, f[0], f[1]) + dash(cx, cy, h[0], h[1]);
    s += lab(br[0] + m * -6, br[1] - 8, 'Br') + lab(cl[0] + m * -12, cl[1] + 12, 'Cl') + lab(f[0] + m * 14, f[1] - 3, 'F') + lab(h[0] + m * 10, h[1] + 14, 'H');
    return s;
  };
  const figMirror = (() => {
    let s = F.defs + tet(170, 98, 1) + tet(470, 98, -1);
    s += F.L(320, 20, 320, 176, { c: F.MUT, w: 1.6, d: '6 5' }) + F.T(320, 14, 'mirror', { s: 12, f: F.MUT, i: 1 });
    s += F.T(170, 178, 'CHBrClF', { s: 13, w: 700 }) + F.T(470, 178, 'its mirror image', { s: 13, w: 700 });
    s += F.T(320, 196, 'Rotate one any way you like: the two never line up. They are enantiomers.', { s: 12, f: F.MUT });
    return F.svg(640, 204, s, 'Bromochlorofluoromethane drawn with a wedge and a dash, next to its mirror image across a dashed mirror line; the two cannot be superimposed');
  })();
  LT['stereo.chir'] = {
    title: 'Chirality: handedness in molecules',
    lead: 'Your hands are mirror images that cannot be stacked on top of each other, and so are some molecules. This single idea, called chirality, decides how drugs fit receptors, why one carvone smells of spearmint and its mirror image of caraway, and why half of the questions on a stereochemistry exam are really just "is it chiral?"',
    goals: ['Define chiral, achiral, stereocenter and enantiomer.', 'Find every stereocenter in a structure, including ones in rings.', 'Decide whether a molecule is chiral by looking for a plane of symmetry.', 'Draw the enantiomer of a molecule.'],
    body: [
      { t: 'h', x: 'Chiral and achiral' },
      { t: 'p', x: `A molecule is <b>chiral</b> if it cannot be superimposed on its mirror image; it is <b>achiral</b> if it can.${c(1)} The two mirror-image forms of a chiral molecule are <b>enantiomers</b>. Enantiomers are the same in every physical property (melting point, boiling point, solubility, spectra) except two: they rotate plane-polarized light by equal amounts in opposite directions, and they react differently with other chiral things, such as enzymes and receptors, which are themselves chiral.` },
      { t: 'fig', svg: figMirror, cap: '<b>Figure 1.</b> A carbon with four different groups. The left and right molecules are mirror images. Swapping any two groups on the stereocenter converts one into the other.' },
      { t: 'h', x: 'Stereocenters' },
      { t: 'p', x: `The usual cause of chirality is a <b>stereocenter</b> (also called a chirality center or stereogenic center): an sp<sup>3</sup> carbon bonded to <b>four different groups</b>.${c(1)} "Different" means different all the way out, not just at the first atom. The two ring paths from a ring carbon count as different groups if the ring is not symmetric about that carbon.` },
      { t: 'mols', items: [{ s: 'C[C@H](O)CC', c: 'butan-2-ol<br>1 stereocenter: chiral' }, { s: 'CC(C)O', c: 'propan-2-ol<br>two CH<sub>3</sub>: achiral' }, { s: 'CCC(O)CC', c: 'pentan-3-ol<br>two ethyls: achiral' }, { s: 'C[C@H]1CCCC(=O)C1', c: '3-methylcyclohexanone<br>ring paths differ: chiral' }], w: 150, h: 100, cap: '<b>Figure 2.</b> Test each sp<sup>3</sup> carbon with four different groups. Propan-2-ol and pentan-3-ol each have a carbon that carries two identical groups, so it is not a stereocenter.' },
      { t: 'p', x: `<b>Quick screen.</b> A carbon cannot be a stereocenter if it is sp<sup>2</sup> or sp, has two or more hydrogens, or carries two identical groups (CH<sub>3</sub> and CH<sub>3</sub>, or the two arms of a symmetric ring). Check what is left.` },
      { t: 'h', x: 'Symmetry settles it' },
      { t: 'p', x: `The most reliable test for chirality is symmetry. A molecule with an internal <b>plane of symmetry</b> (or a center of inversion) is achiral, because its mirror image is just itself. A molecule can contain stereocenters and still be achiral if those stereocenters cancel; these are the <b>meso</b> compounds you will meet in the Relationships lesson. Conversely, a few molecules are chiral with no stereocenter at all (twisted biaryls, allenes), but those are rare in Orgo I.${c(3)}` },
      { t: 'h', x: 'Drawing the enantiomer' },
      { t: 'p', x: `There are two quick ways. <b>(1) Reflect:</b> redraw the molecule as seen in a mirror, flipping every wedge to a dash and every dash to a wedge (or redraw it flipped left to right). <b>(2) Invert every stereocenter:</b> swap two substituents at each one. For a molecule with several stereocenters you must do this at <i>every</i> center; inverting only some gives a diastereomer, not an enantiomer.` },
      { t: 'p', x: `A 1:1 mixture of enantiomers is a <b>racemic mixture</b> (racemate); it is optically inactive because the rotations cancel. Whether a pure enantiomer rotates light to the right (+, dextrorotatory) or left (\u2212, levorotatory) is measured, not predicted from the structure, and it has no simple connection to R or S.` },
      { t: 'call', k: 'Key idea', x: 'Chiral means "has a non-superimposable mirror image." The stereocenter is a clue, not the definition. Always finish by asking whether the molecule has a plane of symmetry.' },
      { t: 'call', k: 'In practice', x: 'Ibuprofen is sold as a racemic mixture, but only the (S)-enantiomer is the strong anti-inflammatory; the body converts part of the (R)-form into the (S)-form. Esomeprazole is the pure (S)-enantiomer of omeprazole, sold as its own drug. The two mirror-image forms of a drug can differ in activity, metabolism and side effects.' }
    ],
    ex: [
      { q: 'How many stereocenters does 2-chlorobutane (CH<sub>3</sub>CHClCH<sub>2</sub>CH<sub>3</sub>) have?', steps: ['C1 is CH<sub>3</sub>: three H, not a stereocenter. C4 is CH<sub>3</sub>: same.', 'C3 is CH<sub>2</sub>: two H, not a stereocenter.', 'C2 has H, Cl, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>: four different groups.'], a: 'One (C2), so 2-chlorobutane is chiral.' },
      { q: 'Is 1,2-dimethylcyclohexane (cis) chiral?', steps: ['Both ring carbons carrying CH<sub>3</sub> are stereocenters.', 'In the cis isomer the molecule has an internal mirror plane through the midpoint of the C1\u2013C2 bond (in the flat drawing).'], a: 'No. The cis isomer is meso (achiral) despite having two stereocenters. The trans isomer is chiral.' },
      { q: 'Draw the enantiomer of (S)-butan-2-ol.', steps: ['Invert the one stereocenter by swapping two substituents (or flip the wedge and dash).', 'The descriptor changes from S to R.'], a: '(R)-butan-2-ol, drawn with the OH and H wedge/dash exchanged.' }
    ],
    mistakes: ['Calling any carbon with a chlorine a stereocenter. It needs four <i>different</i> groups.', 'Forgetting that ring carbons can be stereocenters.', 'Believing that a molecule with stereocenters must be chiral. Meso compounds are not.', 'Inverting only one of several stereocenters and calling the result the enantiomer. That is a diastereomer.', 'Assuming R means (+) and S means (\u2212). There is no such link.'],
    check: [
      { q: 'What is a stereocenter?', a: 'An atom (usually sp<sup>3</sup> carbon) bonded to four different groups, such that swapping two of them gives a different stereoisomer.' },
      { q: 'Name two properties in which enantiomers differ.', a: 'The sign of optical rotation, and the way they interact with other chiral molecules (enzymes, receptors, chiral reagents).' },
      { q: 'Why is a racemic mixture optically inactive?', a: 'Equal amounts of the two enantiomers rotate light by equal and opposite angles, so the net rotation is zero.' }
    ],
    src: [OS5, KL, CL]
  };

  /* ================= 2. R and S ================= */
  const prio = (cx, cy, sRight) => {
    // three substituents toward the viewer (top, lower right, lower left), H pointing away
    const ang = { top: -90, lr: 30, ll: 150 }, pt = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const place = sRight ? { 1: 'top', 2: 'll', 3: 'lr' } : { 1: 'top', 2: 'lr', 3: 'll' };
    const atoms = { 1: 'Br', 2: 'Cl', 3: 'F' };
    let s = dash(cx, cy, cx, cy + 28);
    [1, 2, 3].forEach(k => {
      const a = ang[place[k]], q = pt(a, 54), l = pt(a, 66);
      s += F.L(cx, cy, q[0], q[1], { w: 2.6 });
      const txt = atoms[k] + ' (' + k + ')';
      if (place[k] === 'top') s += F.T(l[0], l[1] - 2, txt, { s: 15, w: 700 });
      else s += F.T(l[0] + (place[k] === 'lr' ? 2 : -2), l[1] + 12, txt, { s: 15, w: 700, a: place[k] === 'lr' ? 'start' : 'end' });
    });
    s += F.T(cx, cy + 62, 'H (4), pointing away', { s: 12, f: F.MUT });
    const arc = (a1, a2, cw) => { const p1 = pt(a1, 38), p2 = pt(a2, 38); return `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A38 38 0 0 ${cw ? 1 : 0} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${F.ACC2}" stroke-width="2.6" marker-end="url(#lar)" style="color:${F.ACC2}"/>`; };
    const order = [ang[place[1]], ang[place[2]], ang[place[3]]];
    const cw = !sRight;
    s += cw ? arc(-75, 5, true) + arc(55, 125, true) : arc(-105, 175, false) + arc(125, 55, false);
    return s;
  };
  const figRS = (() => {
    let s = F.defs + prio(170, 104, false) + prio(470, 104, true);
    s += F.T(170, 16, 'clockwise: R', { s: 15, w: 700, f: F.ACC2 }) + F.T(470, 16, 'counterclockwise: S', { s: 15, w: 700, f: F.ACC2 });
    s += F.T(320, 202, 'View with the lowest priority (4) pointing away from you, then trace 1 \u2192 2 \u2192 3.', { s: 12, f: F.MUT });
    return F.svg(640, 212, s, 'Two views of a stereocenter with the lowest-priority group H pointing away: when priorities 1 to 3 run clockwise the center is R, counterclockwise S');
  })();
  LT['stereo.cip'] = {
    title: 'R and S: naming the three-dimensional arrangement',
    lead: 'Every stereocenter needs a name that tells you which way the groups are arranged, or two enantiomers would have the same name. The Cahn-Ingold-Prelog (CIP) system gives each stereocenter a label, R or S, using a ranking of the four groups and one simple look. The ranking is the hard part; the look takes two seconds.',
    goals: ['Rank the four groups on a stereocenter using CIP priority rules.', 'Assign R or S from a wedge-dash drawing, including when the lowest-priority group points toward you.', 'Draw a structure from a name such as (2S,3R)-.', 'Recognise that swapping two groups on a stereocenter changes R to S.'],
    body: [
      { t: 'h', x: 'Step 1: rank the four groups' },
      { t: 'ol', items: [
        '<b>Compare the atoms directly attached to the stereocenter.</b> Higher atomic number wins: I > Br > Cl > S > P > F > O > N > C > H.',
        '<b>If there is a tie, move outward:</b> compare the <i>sets</i> of atoms attached to each tied atom, highest first, and stop at the first difference. (O,C,H) beats (C,C,H) beats (C,H,H) beats (H,H,H).',
        '<b>Multiple bonds count as duplicates:</b> C=O is treated as a carbon bonded to (O, O); a C=C carbon is treated as bonded to (C, C); a C\u2261C carbon as (C, C, C).',
        '<b>Isotopes break remaining ties:</b> deuterium outranks hydrogen.'] },
      { t: 'p', x: `Always compare <i>point by point</i>, set against set, rather than adding things up. Work outward one sphere at a time, following the highest-ranked branch first.${c(3)}` },
      { t: 'tbl', head: ['Group', 'First atom', 'Set on that atom', 'Rank'], rows: [
        ['\u2013OH', 'O', '(H)', 'beats every C group'],
        ['\u2013CH(OH)CH<sub>3</sub>', 'C', '(O, C, H)', 'beats \u2013CH<sub>2</sub>OH (O,H,H)'],
        ['\u2013CH<sub>2</sub>OH', 'C', '(O, H, H)', 'beats \u2013CH<sub>2</sub>CH<sub>3</sub> (C,H,H)'],
        ['\u2013CH=O', 'C', '(O, O, H)', 'beats \u2013CH<sub>2</sub>OH (O,H,H)'],
        ['\u2013COOH', 'C', '(O, O, O)', 'beats \u2013CHO (O,O,H)'],
        ['\u2013CH<sub>3</sub>', 'C', '(H, H, H)', 'beats only H']] },
      { t: 'h', x: 'Step 2: look with the lowest priority pointing away' },
      { t: 'p', x: `Orient the molecule so the lowest-priority group (4, usually H) points directly away from you. Trace a path from group 1 to 2 to 3. <b>Clockwise is R</b> (Latin <i>rectus</i>, right); <b>counterclockwise is S</b> (<i>sinister</i>, left).${c(1)}` },
      { t: 'fig', svg: figRS, cap: '<b>Figure 1.</b> The two enantiomers of CHBrClF. Br (1) > Cl (2) > F (3) > H (4). In the left drawing the path 1 \u2192 2 \u2192 3 runs clockwise (R); in the mirror image it runs counterclockwise (S).' },
      { t: 'h', x: 'When the lowest priority is toward you' },
      { t: 'p', x: `On a wedge-dash drawing the hydrogen is often on a wedge (toward you) or sitting in the plane. Do not rotate the molecule in your head; use a shortcut: <b>read the 1 \u2192 2 \u2192 3 direction as drawn, then reverse the answer</b> if the lowest priority points toward you. Swapping any two groups reverses a label, which gives a second shortcut: if the lowest priority is in a plane position, swap it with the dash group, read the direction, and reverse.` },
      { t: 'mols', items: [{ s: 'C[C@@H](O)CC', c: '(R)-butan-2-ol<br>OH > CH<sub>2</sub>CH<sub>3</sub> > CH<sub>3</sub> > H' }, { s: 'C[C@H](O)CC', c: '(S)-butan-2-ol' }, { s: 'N[C@@H](C)C(=O)O', c: '(S)-alanine<br>NH<sub>2</sub> > COOH > CH<sub>3</sub> > H' }, { s: 'C[C@@H](N)C(=O)O', c: '(R)-alanine' }], w: 150, h: 100, cap: '<b>Figure 2.</b> Mirror-image pairs get opposite labels. In alanine the nitrogen (atomic number 7) outranks the carbons, and the carboxyl carbon (O,O,O) outranks the methyl carbon (H,H,H).' },
      { t: 'h', x: 'Going the other way: draw from a name' },
      { t: 'p', x: `To draw (2<i>S</i>)-butan-2-ol: sketch the skeleton, put H on a dash at C2, place the other three groups, rank them, trace 1 \u2192 2 \u2192 3, and check the direction. If it is wrong, swap two groups (or flip the dash to a wedge). With a compound such as (2<i>S</i>,3<i>R</i>)-, handle one center at a time. Note that the locants (2 and 3) say <i>which</i> carbon each letter belongs to.` },
      { t: 'call', k: 'Key idea', x: 'R and S describe arrangement, not shape, direction of optical rotation, or any physical property. The same compound can switch from R to S when you replace a substituent, because priorities can change even if the three-dimensional shape does not.' }
    ],
    ex: [
      { q: 'Rank the groups on the stereocenter of CH<sub>3</sub>\u2013CH(OH)\u2013CH<sub>2</sub>CH<sub>3</sub>.', steps: ['The four attached atoms are O, C, C and H, so OH is 1 and H is 4.', 'The two carbons tie at the first atom: CH<sub>3</sub> is (H,H,H) and CH<sub>2</sub>CH<sub>3</sub> is (C,H,H).', '(C,H,H) beats (H,H,H).'], a: 'OH (1) > CH<sub>2</sub>CH<sub>3</sub> (2) > CH<sub>3</sub> (3) > H (4).' },
      { q: 'A stereocenter has priorities 1, 2, 3 running clockwise as drawn, but the H is on a wedge toward you. What is it?', steps: ['As drawn, the direction is clockwise, which would be R.', 'The lowest priority points toward the viewer, so reverse.'], a: 'S.' },
      { q: 'Rank the substituents of the stereocenter in 2-hydroxypropanal, CH<sub>3</sub>\u2013CH(OH)\u2013CHO.', steps: ['Atoms: O, C (CHO), C (CH<sub>3</sub>), H.', 'OH is 1. CHO is (O,O,H), CH<sub>3</sub> is (H,H,H): CHO beats CH<sub>3</sub>.'], a: 'OH > CHO > CH<sub>3</sub> > H.' }
    ],
    mistakes: ['Ranking by size or number of carbons rather than atomic number at the first point of difference.', 'Adding up atomic numbers over a whole branch. Compare set against set, highest first.', 'Forgetting duplicate atoms on double bonds.', 'Reading the direction without checking where the lowest priority points.', 'Assuming (R) is always the "natural" enantiomer or always dextrorotatory.'],
    check: [
      { q: 'Which has higher priority, \u2013CH<sub>2</sub>Cl or \u2013CH<sub>2</sub>OH?', a: '\u2013CH<sub>2</sub>Cl: both carbons are (X,H,H) and Cl outranks O at the next point of difference.' },
      { q: 'How is a C=O carbon treated in the sequence rules?', a: 'As if the carbon had two oxygens attached: (O, O, X).' },
      { q: 'What happens to the label if you swap two groups on a stereocenter?', a: 'It reverses (R becomes S, S becomes R).' }
    ],
    src: [CIP, OS5, KL]
  };

  /* ================= 3. E and Z ================= */
  const figEZ = (() => {
    const alk = (cx, cy, same, label) => {
      let s = F.L(cx - 30, cy, cx + 30, cy, { w: 2.6 }) + F.L(cx - 30, cy + 4, cx + 30, cy + 4, { w: 2.6 });
      const tl = [cx - 58, cy - 38], bl = [cx - 58, cy + 42], tr = [cx + 58, cy - 38], br = [cx + 58, cy + 42];
      s += F.L(cx - 30, cy, tl[0], tl[1], { w: 2.4 }) + F.L(cx - 30, cy + 4, bl[0], bl[1], { w: 2.4 }) + F.L(cx + 30, cy, tr[0], tr[1], { w: 2.4 }) + F.L(cx + 30, cy + 4, br[0], br[1], { w: 2.4 });
      // left top is high (1), right: same side => top is high
      s += lab(tl[0] - 6, tl[1] - 12, 'high', { s: 12, f: F.ACC2 }) + lab(bl[0] - 6, bl[1] + 20, 'low', { s: 12, f: F.MUT });
      s += lab(tr[0] + 8, (same ? tr[1] : br[1]) + (same ? -12 : 20), 'high', { s: 12, f: F.ACC2 }) + lab(tr[0] + 8, (same ? br[1] : tr[1]) + (same ? 20 : -12), 'low', { s: 12, f: F.MUT });
      s += F.T(cx, cy + 82, label, { s: 15, w: 700 });
      return s;
    };
    return F.svg(640, 168, alk(170, 60, true, 'Z (zusammen: together)') + alk(470, 60, false, 'E (entgegen: opposite)') + F.T(320, 160, '', {}), 'Two alkenes: when the higher-priority group on each carbon is on the same side the alkene is Z, on opposite sides it is E');
  })();
  LT['stereo.ezs'] = {
    title: 'E and Z: naming alkene geometry',
    lead: 'A C=C double bond does not rotate, so the groups on it are locked on the same side or on opposite sides. Cis and trans work when each carbon carries one matching group; E and Z work for every alkene because they use the CIP ranking you just learned. The job is to rank the two groups on each carbon and see whether the winners sit together.',
    goals: ['Recognise when an alkene has E/Z (cis/trans) isomers.', 'Rank the two groups on each alkene carbon with the CIP rules.', 'Assign E or Z and draw an alkene from its name.', 'Predict which isomer is more stable.'],
    body: [
      { t: 'h', x: 'Why alkenes have geometric isomers' },
      { t: 'p', x: `A \u03c0 bond forms by side-on overlap of parallel p orbitals. Twisting one end by 90\u00b0 would break the overlap, which costs about 260 kJ/mol, so at room temperature the two ends cannot rotate and the groups stay put.${c(1)} An alkene has E/Z isomers only if <b>each carbon of the double bond carries two different groups</b>. If either carbon has two identical groups (as in propene, CH<sub>3</sub>CH=CH<sub>2</sub>, or 2-methylbut-2-ene), there is only one possible shape.` },
      { t: 'h', x: 'Assigning E and Z' },
      { t: 'ol', items: [
        'Look at one alkene carbon at a time. Rank its two substituents with the CIP rules (higher atomic number at the first point of difference). Call the winner "high."',
        'Do the same for the other carbon.',
        'If the two "high" groups are on the <b>same side</b> of the double bond, the alkene is <b>Z</b> (German <i>zusammen</i>, together). If they are on <b>opposite sides</b>, it is <b>E</b> (<i>entgegen</i>, opposite).'] },
      { t: 'fig', svg: figEZ, cap: '<b>Figure 1.</b> Same procedure for every alkene: rank within each carbon, then see whether the winners are together (Z) or apart (E). The two substituents on one carbon are never compared with each other across the double bond.' },
      { t: 'mols', items: [{ s: 'C/C=C/C', c: '(E)-but-2-ene<br>trans' }, { s: 'C/C=C\\C', c: '(Z)-but-2-ene<br>cis' }, { s: 'Br/C(Cl)=C/C', c: '(E)-1-bromo-1-chloropropene<br>Br > Cl; CH<sub>3</sub> > H' }, { s: 'C/C(CC)=C/C', c: '(Z)-3-methylpent-2-ene<br>ethyl > methyl; CH<sub>3</sub> > H' }], w: 150, h: 95, cap: '<b>Figure 2.</b> For but-2-ene, E is trans and Z is cis. In the other two examples the CIP rules are doing real work: in the third, bromine outranks chlorine; in the fourth, the ethyl group outranks the methyl on the same carbon.' },
      { t: 'p', x: `<b>Cis/trans versus E/Z.</b> Cis and trans compare two <i>identical</i> (or analogous) groups, so they fail when a carbon has no obvious match, as in 1-bromo-1-chloropropene. E/Z never fails. They often agree but do not have to: for a given molecule, cis could be E or Z depending on the priorities.` },
      { t: 'h', x: 'Which isomer is more stable?' },
      { t: 'p', x: `In an acyclic alkene the larger groups prefer to be far apart. The Z (cis) isomer pushes them to the same side and suffers steric strain, so <b>E is usually more stable</b>. For but-2-ene the difference is about 4 kJ/mol (1 kcal/mol); for bulkier groups it is larger.${c(1)} This is why elimination reactions give mostly the E alkene when a choice exists. In rings smaller than eight carbons the cis alkene is the only possibility; <i>trans</i>-cyclooctene is the smallest stable trans cycloalkene.` },
      { t: 'call', k: 'Key idea', x: 'E/Z is the same exercise as R/S: rank by CIP, then look. The only twist is that you rank <i>within each carbon</i> and then compare the winners across the bond.' }
    ],
    ex: [
      { q: 'Name the geometry: Cl on C1 and H on C1; CH<sub>3</sub> on C2 and Br on C2, with Cl and Br on the same side.', steps: ['C1: Cl (17) vs H (1): Cl is high.', 'C2: Br (35) vs C (6): Br is high.', 'Cl and Br are on the same side.'], a: 'Z.' },
      { q: 'Does 2-methylbut-2-ene, (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>, have E/Z isomers?', steps: ['One alkene carbon carries two methyl groups: identical.'], a: 'No. A carbon with two identical groups gives only one shape.' },
      { q: 'Assign E or Z to CH<sub>3</sub>CH<sub>2</sub>\u2013CH=CH\u2013CH(CH<sub>3</sub>)<sub>2</sub> drawn with the two alkyl groups on opposite sides.', steps: ['C3 side: the ethyl carbon (C) outranks H, so ethyl is high.', 'C4 side: the isopropyl carbon (C) outranks H, so isopropyl is high.', 'High groups are on opposite sides.'], a: 'E (the trans isomer).' }
    ],
    mistakes: ['Comparing groups on opposite carbons with each other before ranking within each carbon.', 'Using cis/trans when the carbons carry different sets of groups.', 'Assuming cis always means Z. It does only if the two "high" priorities are also the cis pair.', 'Giving E/Z for a carbon that has two identical substituents.', 'Forgetting that E/Z also applies to C=N and N=N bonds.'],
    check: [
      { q: 'What do the letters Z and E stand for?', a: 'Zusammen (together) and entgegen (opposite): the relation of the two higher-priority groups.' },
      { q: 'Which is usually more stable, (E)- or (Z)-but-2-ene?', a: '(E): the two methyl groups are far apart and do not clash.' },
      { q: 'Why can\u2019t the double bond rotate?', a: 'Rotation would break the \u03c0 bond, which requires roughly 260 kJ/mol.' }
    ],
    src: [OS7, KL, CIP]
  };

  /* ================= 4. Relationships ================= */
  const figFlow = (() => {
    const box = (x, y, w, h, t, f, tc) => F.R(x, y, w, h, { f: f || F.CARD, c: F.INK, w: 1.6, r: 7 }) + (Array.isArray(t) ? t : [t]).map((l, i, arr) => F.T(x + w / 2, y + h / 2 + 5 + (i - (arr.length - 1) / 2) * 16, l, { s: 12.5, f: tc || F.INK })).join('');
    const arr = (x1, y1, x2, y2, t, tx, ty) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${F.INK}" stroke-width="1.8" marker-end="url(#lar)" fill="none" style="color:${F.INK}"/>` + (t ? F.T(tx, ty, t, { s: 11.5, f: F.ACC2, w: 700 }) : '');
    let s = F.defs;
    s += box(220, 6, 200, 36, 'Same molecular formula?') + arr(220, 24, 164, 24, 'no', 192, 18) + box(10, 6, 150, 36, 'not isomers', F.SOFT);
    s += arr(320, 42, 320, 64, 'yes', 340, 58) + box(220, 64, 200, 36, 'Same connectivity?') + arr(220, 82, 194, 82, 'no', 207, 76) + box(10, 64, 180, 36, 'constitutional isomers', F.SOFT);
    s += arr(320, 100, 320, 122, 'yes', 340, 116) + box(220, 122, 200, 36, ['Superimposable?']) + arr(220, 140, 184, 140, 'yes', 202, 134) + box(10, 122, 170, 36, 'the same compound', F.SOFT);
    s += arr(320, 158, 320, 180, 'no', 336, 174) + box(190, 180, 260, 44, ['Mirror images?', '(every stereocenter inverted)']);
    s += arr(260, 224, 214, 250, 'yes', 226, 240) + box(110, 250, 170, 34, 'enantiomers', F.ACC, '#fff');
    s += arr(380, 224, 426, 250, 'no', 418, 240) + box(340, 250, 170, 34, 'diastereomers', F.ACC2, '#fff');
    return F.svg(560, 292, s, 'Flow chart for the relationship between two molecules: different formula means not isomers; different connectivity means constitutional isomers; superimposable means the same compound; mirror images are enantiomers; otherwise diastereomers');
  })();
  LT['stereo.rel'] = {
    title: 'Relationships: enantiomers, diastereomers, meso and counting',
    lead: 'Once a molecule has more than one stereocenter, there are more than two stereoisomers, and the question "how are these two related?" becomes a real skill. This lesson gives you a decision procedure for naming the relationship, a way to recognise meso compounds, and a formula that counts stereoisomers without drawing them all.',
    goals: ['Decide whether two structures are identical, enantiomers, diastereomers or constitutional isomers.', 'Recognise a meso compound.', 'Count the maximum and actual number of stereoisomers.', 'Use R/S labels to name the relationship quickly.'],
    body: [
      { t: 'h', x: 'The relationship tree' },
      { t: 'p', x: `<b>Stereoisomers</b> have the same connectivity but different three-dimensional arrangements. They split into two kinds: <b>enantiomers</b> (non-superimposable mirror images) and <b>diastereomers</b> (stereoisomers that are not mirror images).${c(1)}` },
      { t: 'fig', svg: figFlow, cap: '<b>Figure 1.</b> Follow the questions from the top. Diastereomers include cis/trans alkenes and ring isomers as well as molecules with several stereocenters.' },
      { t: 'h', x: 'Using R and S' },
      { t: 'p', x: `With R/S labels you rarely need to draw anything. Compare the labels center by center, with the same numbering. <b>If every center is opposite, the molecules are enantiomers. If some are the same and some opposite, they are diastereomers. If all are the same, they are the same compound</b> (assuming the connectivity is the same). So (2<i>R</i>,3<i>R</i>) and (2<i>S</i>,3<i>S</i>) are enantiomers, while (2<i>R</i>,3<i>R</i>) and (2<i>R</i>,3<i>S</i>) are diastereomers.` },
      { t: 'h', x: 'Meso compounds' },
      { t: 'p', x: `A <b>meso compound</b> has stereocenters but is achiral because it has an internal plane of symmetry (or an inversion center): one half of the molecule is the mirror image of the other.${c(2)} The stereocenters come in matched pairs with opposite labels, so a meso compound with two centers is (<i>R</i>,<i>S</i>). It is optically inactive and is its own mirror image.` },
      { t: 'mols', items: [{ s: 'O[C@H](C(=O)O)[C@H](O)C(=O)O', c: '(2<i>S</i>,3<i>S</i>)-tartaric acid' }, { s: 'O[C@@H](C(=O)O)[C@@H](O)C(=O)O', c: '(2<i>R</i>,3<i>R</i>)-tartaric acid<br>enantiomer of the first' }, { s: 'O[C@H](C(=O)O)[C@@H](O)C(=O)O', c: '(2<i>R</i>,3<i>S</i>), meso<br>diastereomer of both' }], w: 170, h: 110, cap: '<b>Figure 2.</b> The three stereoisomers of tartaric acid. The first two are a pair of enantiomers; the meso form is achiral and is a diastereomer of each of them. In the eclipsed conformation it has a mirror plane that bisects the central C\u2013C bond.' },
      { t: 'h', x: 'Counting stereoisomers' },
      { t: 'eq', x: 'maximum number of stereoisomers = 2^n    (n = number of stereocenters + stereogenic double bonds)' },
      { t: 'p', x: `This is an upper limit. When a molecule can have meso forms, the true number is smaller, because a meso compound is its own mirror image and so is counted once instead of as a pair. For 2,3-dibromobutane, n = 2 gives a maximum of 4, but the (2<i>R</i>,3<i>S</i>) and (2<i>S</i>,3<i>R</i>) structures are the same meso compound, so there are <b>3</b> stereoisomers. A molecule whose two ends are identical (like tartaric acid or 2,3-dibromobutane) can have meso forms; one whose ends differ (like 2,3-dibromopentane) cannot, so it has the full 2<sup>n</sup>.` },
      { t: 'tbl', head: ['Compound', 'Stereocenters', 'Max (2^n)', 'Actual', 'Why'], rows: [
        ['2-bromobutane', '1', '2', '2', 'one enantiomeric pair'],
        ['2,3-dibromopentane', '2', '4', '4', 'ends differ: no meso'],
        ['2,3-dibromobutane', '2', '4', '3', 'one meso form'],
        ['1,2-dimethylcyclohexane', '2', '4', '3', 'cis is meso; trans is a pair'],
        ['2,3,4-trichloropentane', '3', '8', '4', 'ends identical: meso forms exist'],
        ['4-methylhex-2-ene', '1 + 1 double bond', '4', '4', 'E/Z and R/S multiply']] },
      { t: 'call', k: 'Key idea', x: 'Name the relationship by the <i>fewest questions</i>: same connectivity? mirror images? Then label centers R/S and compare. For counting, start from 2<sup>n</sup> and subtract for meso forms.' }
    ],
    ex: [
      { q: 'What is the relationship between (2<i>R</i>,3<i>S</i>)-2,3-dichloropentane and (2<i>S</i>,3<i>R</i>)-2,3-dichloropentane?', steps: ['Same connectivity.', 'Both centers differ in label: they are mirror images.', 'The molecule has different ends (CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>), so it cannot be meso.'], a: 'Enantiomers.' },
      { q: 'How many stereoisomers does 2,3,4-tribromopentane have?', steps: ['n = 3 gives 2<sup>3</sup> = 8 as the maximum.', 'The ends of the chain are identical, so meso forms exist (the molecule can have a mirror plane through C3).', 'Working through the combinations gives two meso compounds plus one pair of enantiomers.'], a: '4 stereoisomers (2 meso compounds and one pair of enantiomers).' },
      { q: 'Are (2<i>R</i>,3<i>R</i>)-tartaric acid and meso-tartaric acid enantiomers?', steps: ['Only C3 differs between R,R and R,S; not every center is inverted.'], a: 'No, they are diastereomers (different melting points, different solubilities).' }
    ],
    mistakes: ['Calling diastereomers "enantiomers" because both are stereoisomers.', 'Inverting only one of two centers and expecting the mirror image.', 'Using 2<sup>n</sup> blindly when the molecule has a symmetric structure and meso forms.', 'Forgetting that cis/trans alkene pairs are diastereomers.', 'Concluding a molecule is chiral because it has stereocenters, without checking for a mirror plane.'],
    check: [
      { q: 'Are enantiomers different in boiling point?', a: 'No, identical in all physical properties except optical rotation and interactions with chiral things.' },
      { q: 'Do diastereomers have different physical properties?', a: 'Yes: different melting points, boiling points and solubilities, so they can be separated by ordinary methods.' },
      { q: 'What is the label pair of a two-center meso compound?', a: '(R,S) (equivalently S,R), because the two halves mirror each other.' }
    ],
    src: [OS5, KL, CL]
  };

  /* ================= 5. Conformations ================= */
  const newman = (cx, cy, front, back, o = {}) => {
    const R = 30, E = 56, off = o.off || 0;
    let s = '';
    const pt = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    // back bonds
    back.forEach(g => { const a = g.a + off, p = pt(a, R), q = pt(a, E), l = pt(a, E + 12); s += F.L(p[0], p[1], q[0], q[1], { w: 2.2 }) + F.T(l[0], l[1] + 4, g.t, { s: 11, w: 700, f: g.t === 'H' ? F.INK : F.ACC2 }); });
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${F.CARD}" stroke="${F.INK}" stroke-width="2.2"/>`;
    front.forEach(g => { const q = pt(g.a, E), l = pt(g.a, E + 12); s += F.L(cx, cy, q[0], q[1], { w: 2.8 }) + F.T(l[0], l[1] + 4, g.t, { s: 11, w: 700, f: g.t === 'H' ? F.INK : F.ACC2 }); });
    return s;
  };
  const G = (angles, tops) => angles.map((a, i) => ({ a, t: tops[i] }));
  const figEthane = (() => {
    const fr = G([-90, 30, 150], ['H', 'H', 'H']);
    let s = newman(110, 84, fr, G([90, 210, 330], ['H', 'H', 'H']));
    s += newman(330, 84, fr, G([-90, 30, 150], ['H', 'H', 'H']), { off: 22 });
    s += F.T(110, 170, 'staggered', { s: 14, w: 700 }) + F.T(110, 188, 'lowest energy', { s: 11, f: F.MUT });
    s += F.T(330, 170, 'eclipsed', { s: 14, w: 700 }) + F.T(330, 188, '+12 kJ/mol (2.9 kcal/mol)', { s: 11, f: F.MUT });
    s += F.T(520, 84, 'Looking down the C\u2013C bond:', { s: 12, f: F.MUT }) + F.T(520, 102, 'front carbon = lines meeting', { s: 12, f: F.MUT }) + F.T(520, 118, 'at the centre; back carbon =', { s: 12, f: F.MUT }) + F.T(520, 134, 'lines from the circle edge', { s: 12, f: F.MUT });
    return F.svg(640, 200, s, 'Newman projections of ethane: staggered conformation with hydrogens 60 degrees apart, and eclipsed conformation 12 kilojoules per mole higher');
  })();
  const figBut = (() => {
    const fr = G([-90, 30, 150], ['CH\u2083', 'H', 'H']);
    const items = [
      { b: G([90, -30, 210], ['CH\u2083', 'H', 'H']), n: 'anti', e: '0' },
      { b: G([-30, 90, 210], ['CH\u2083', 'H', 'H']), n: 'gauche', e: '+3.8' },
      { b: G([30, 150, 270], ['CH\u2083', 'H', 'H']), n: 'eclipsed', e: '+16' },
      { b: G([-90, 30, 150], ['CH\u2083', 'H', 'H']), n: 'fully eclipsed', e: '+19' }
    ];
    let s = '';
    items.forEach((it, i) => { const x = 85 + i * 155; s += newman(x, 78, fr, it.b, { off: it.n.includes('eclipsed') ? 22 : 0 }) + F.T(x, 176, it.n, { s: 13, w: 700 }) + F.T(x, 194, it.e + ' kJ/mol', { s: 11.5, f: F.MUT }); });
    return F.svg(640, 204, s, 'Four Newman projections of butane looking down the C2 to C3 bond: anti at 0 kilojoules per mole, gauche at 3.8, eclipsed at 16 and fully eclipsed at 19');
  })();
  const figProfile = (() => {
    const w = 640, h = 270, pl = 60, pr = 20, pt = 34, pb = 56, W = w - pl - pr, H = h - pt - pb;
    const X = a => pl + W * a / 360, Y = e => pt + H - H * e / 22;
    const keys = [[0, 19], [60, 3.8], [120, 16], [180, 0], [240, 16], [300, 3.8], [360, 19]];
    const E = a => { for (let i = 0; i < 6; i++) if (a >= keys[i][0] && a <= keys[i + 1][0]) { const t = (a - keys[i][0]) / 60; return keys[i][1] + (keys[i + 1][1] - keys[i][1]) * (1 - Math.cos(Math.PI * t)) / 2; } return 0; };
    let s = F.L(pl, pt, pl, pt + H, { c: F.MUT, w: 1.3 }) + F.L(pl, pt + H, w - pr, pt + H, { c: F.MUT, w: 1.3 });
    [0, 5, 10, 15, 20].forEach(e => { s += F.L(pl, Y(e), w - pr, Y(e), { c: F.LINE, w: 1, d: '3 4' }) + F.T(pl - 8, Y(e) + 4, e, { a: 'end', s: 12, f: F.MUT }); });
    let d = ''; for (let a = 0; a <= 360; a += 5) d += (a ? 'L' : 'M') + X(a).toFixed(1) + ' ' + Y(E(a)).toFixed(1);
    s += `<path d="${d}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
    const nm = { 0: 'fully eclipsed', 60: 'gauche', 120: 'eclipsed', 180: 'anti', 240: 'eclipsed', 300: 'gauche', 360: 'fully eclipsed' };
    keys.forEach(([a, e]) => { const lo = [60, 180, 300].includes(a); s += `<circle cx="${X(a)}" cy="${Y(e)}" r="5.5" fill="${lo ? F.ACC : F.ACC2}" stroke="${F.INK}" stroke-width="1.3"/>` + F.T(X(a), pt + H + 18, a + '\u00b0', { s: 12 }) + F.T(X(a), pt + H + 36, nm[a], { s: 10, f: F.MUT, a: a === 0 ? 'start' : a === 360 ? 'end' : 'middle' }); });
    s += F.T(X(0) + 30, Y(19) - 6, '19', { s: 12, w: 700 }) + F.T(X(60), Y(3.8) - 10, '3.8', { s: 12, w: 700 }) + F.T(X(120), Y(16) - 9, '16', { s: 12, w: 700 }) + F.T(X(180), Y(0) - 10, '0', { s: 12, w: 700 });
    s += `<text transform="translate(16 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${F.MUT}" text-anchor="middle">energy (kJ/mol)</text>` + F.T(pl + W / 2, 18, 'dihedral angle between the two CH\u2083 groups', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Energy profile for rotation about the central bond of butane: minima at anti (0) and gauche (3.8 kilojoules per mole), maxima at the eclipsed forms (16 and 19)');
  })();
  const figRing = F.bars([115, 110, 26, 0, 26, 40], ['C\u2083', 'C\u2084', 'C\u2085', 'C\u2086', 'C\u2087', 'C\u2088'], { ymax: 120, ticks: 3, dec: 0, vdec: 0, sub: ['cyclopropane', 'cyclobutane', 'cyclopentane', 'cyclohexane', 'cycloheptane', 'cyclooctane'], ylabel: 'total ring strain (kJ/mol)', hi: [3], label: 'Bar chart of total ring strain in kilojoules per mole: cyclopropane 115, cyclobutane 110, cyclopentane 26, cyclohexane 0, cycloheptane 26, cyclooctane 40' });
  /* 3D chair projected to screen (with a small skew so that front and back atoms separate) */
  const chair = (cx, cy, sc, flip, o = {}) => {
    const T = 24 * Math.PI / 180, A = [];
    for (let i = 0; i < 6; i++) { const ph = (60 * i) * Math.PI / 180, x = Math.cos(ph), d = Math.sin(ph), z = (i % 2 ? -1 : 1) * 0.27 * flip; A.push({ x, d, z, ph, up: z > 0 }); }
    const scr = (x, d, z) => [cx + sc * (x + 0.2 * d), cy - sc * (z * Math.cos(T) + d * Math.sin(T))];
    A.forEach(a => { [a.X, a.Y] = scr(a.x, a.d, a.z); });
    const mid = [A.reduce((t, a) => t + a.X, 0) / 6, A.reduce((t, a) => t + a.Y, 0) / 6];
    let s = '';
    const bonds = [...Array(6)].map((_, i) => [i, (i + 1) % 6]).sort((p, q) => (A[q[0]].d + A[q[1]].d) - (A[p[0]].d + A[p[1]].d));
    bonds.forEach(([i, j]) => { const near = (A[i].d + A[j].d) < 0; s += F.L(A[i].X, A[i].Y, A[j].X, A[j].Y, { w: near ? 3.8 : 2.4 }); });
    A.forEach((a, i) => {
      const axv = [a.X, a.Y + (a.up ? -1 : 1) * sc * 0.78];
      // equatorial: parallel to the ring bond once removed, pointing away from the ring
      const p = A[(i + 1) % 6], q = A[(i + 2) % 6];
      let vx = q.X - p.X, vy = q.Y - p.Y; const L = Math.hypot(vx, vy); vx /= L; vy /= L;
      if ((vx * (a.X - mid[0]) + vy * (a.Y - mid[1])) < 0) { vx = -vx; vy = -vy; }
      const eqv = [a.X + vx * sc * 0.62, a.Y + vy * sc * 0.62];
      const only = o.only && o.only.find(q2 => q2.i === i);
      if (!o.only || o.showAll) s += F.L(a.X, a.Y, axv[0], axv[1], { c: F.ACC2, w: 2.2 }) + F.L(a.X, a.Y, eqv[0], eqv[1], { c: F.ACC, w: 2.2 });
      if (only) { const v = only.type === 'ax' ? axv : eqv; s += F.L(a.X, a.Y, v[0], v[1], { c: only.type === 'ax' ? F.ACC2 : F.ACC, w: 3 }) + F.T(v[0] + (only.type === 'eq' ? (vx > 0 ? 16 : -16) : 0), v[1] + (only.type === 'ax' ? (a.up ? -7 : 16) : 5), only.t, { s: 12.5, w: 700 }); }
    });
    return s;
  };
  const figChairAE = (() => {
    let s = chair(180, 120, 92, 1);
    s += F.T(180, 32, '', {});
    s += F.L(330, 60, 360, 60, { c: F.ACC2, w: 3 }) + F.T(370, 64, 'axial (6): vertical, alternating up and down', { s: 12, a: 'start' });
    s += F.L(330, 96, 360, 96, { c: F.ACC, w: 3 }) + F.T(370, 100, 'equatorial (6): outward, near the ring plane,', { s: 12, a: 'start' }) + F.T(370, 118, 'tilted slightly away from its axial partner', { s: 12, a: 'start' });
    s += F.T(330, 152, 'Axial positions alternate up, down, up, down.', { s: 12, a: 'start', f: F.MUT });
    return F.svg(660, 212, s, 'A cyclohexane chair with its six axial bonds drawn vertical and six equatorial bonds drawn roughly in the plane of the ring');
  })();
  const figFlipMe = (() => {
    let s = F.defs + chair(120, 120, 80, 1, { only: [{ i: 0, type: 'ax', t: 'CH\u2083' }], showAll: false }) + chair(430, 120, 80, -1, { only: [{ i: 0, type: 'eq', t: 'CH\u2083' }], showAll: false });
    s += F.T(275, 118, '\u21cc', { s: 40 }) + F.T(275, 144, 'ring flip', { s: 12, f: F.MUT });
    s += F.T(120, 224, 'CH\u2083 axial', { s: 14, w: 700 }) + F.T(120, 242, 'less stable: 1,3-diaxial clash', { s: 12, f: F.MUT });
    s += F.T(430, 224, 'CH\u2083 equatorial', { s: 14, w: 700 }) + F.T(430, 242, 'about 95% at 25 \u00b0C (A-value 1.74 kcal/mol)', { s: 12, f: F.MUT });
    return F.svg(640, 254, s, 'Two chair conformations of methylcyclohexane related by a ring flip: the axial methyl on the left suffers 1,3-diaxial interactions; after the flip the methyl is equatorial and more stable');
  })();
  LT['stereo.conf'] = {
    title: 'Conformations: Newman projections, ring strain and chairs',
    lead: 'Single bonds rotate, so a molecule is never frozen in one shape. Conformations are the shapes you get by rotating about single bonds, and their energy differences (a few kJ/mol) decide which shape a molecule prefers, how fast rings flip, and which face of a ring a reagent attacks. This lesson covers acyclic conformations with Newman projections and then the chair, the single most important shape in the course.',
    goals: ['Draw and name staggered, eclipsed, anti and gauche conformations using Newman projections.', 'Estimate the strain energy of a conformation by adding up torsional and steric costs.', 'Draw a chair cyclohexane with axial and equatorial positions.', 'Predict the more stable chair of a substituted cyclohexane using A-values.'],
    body: [
      { t: 'h', x: 'Newman projections: looking down a bond' },
      { t: 'p', x: `A <b>Newman projection</b> views a molecule along one C\u2013C bond. The front carbon is the point where three lines meet; the rear carbon is the circle with three lines coming out from behind. The angle between a front bond and a rear bond is the <b>dihedral (torsion) angle</b>. A conformation with a 60\u00b0 angle is <b>staggered</b>; with a 0\u00b0 angle it is <b>eclipsed</b>.${c(1)}` },
      { t: 'fig', svg: figEthane, cap: '<b>Figure 1.</b> Ethane. The staggered conformation is the stable one. The eclipsed form costs about 12 kJ/mol: roughly 4 kJ/mol for each of three H/H eclipsing interactions (torsional strain). In eclipsed drawings the rear bonds are shown slightly rotated so that both carbons stay visible; the true dihedral angle is 0\u00b0.' },
      { t: 'h', x: 'Butane: gauche and anti' },
      { t: 'p', x: `Adding methyl groups on the central bond introduces <b>steric strain</b> (atoms trying to occupy the same space). In butane the lowest-energy conformation is <b>anti</b>, with the two methyls 180\u00b0 apart. The <b>gauche</b> conformation, with the methyls 60\u00b0 apart, is 3.8 kJ/mol (0.9 kcal/mol) higher because of steric repulsion. Add up the costs of each eclipsing pair: H/H eclipsed 4.0 kJ/mol, H/CH<sub>3</sub> eclipsed 6.0, CH<sub>3</sub>/CH<sub>3</sub> eclipsed 11.${c(1)}` },
      { t: 'fig', svg: figBut, cap: '<b>Figure 2.</b> Four butane conformations, with the front carbon\u2019s CH<sub>3</sub> at the top. Fully eclipsed: 11 + 4 + 4 = 19 kJ/mol. Eclipsed at 120\u00b0: 6 + 6 + 4 = 16 kJ/mol. (Rear bonds in eclipsed drawings are shown slightly rotated so they stay visible.)' },
      { t: 'fig', svg: figProfile, cap: '<b>Figure 3.</b> Energy of butane as the central bond rotates. Anti is the global minimum, gauche is a local minimum 3.8 kJ/mol higher, and the barriers are the eclipsed forms. At room temperature rotation is fast, and about 70% of molecules are anti.' },
      { t: 'h', x: 'Ring strain' },
      { t: 'p', x: `Small rings are strained because their bond angles are forced far from 109.5\u00b0 (angle strain), their C\u2013H bonds eclipse (torsional strain), and some ring atoms crowd each other (steric strain). Strain energy is measured from heats of combustion.${c(1)} Cyclopropane and cyclobutane are very strained; cyclopentane is slightly puckered to reduce eclipsing; cyclohexane, in its chair form, has none.` },
      { t: 'fig', svg: figRing, cap: '<b>Figure 4.</b> Total strain energy of the cycloalkanes. Cyclohexane is the reference at zero because the chair has bond angles of about 111\u00b0, close to tetrahedral, and all bonds staggered.' },
      { t: 'h', x: 'The chair' },
      { t: 'p', x: `The chair conformation of cyclohexane has every C\u2013C bond staggered and angles near tetrahedral. Each carbon has two bonds to hydrogens (or substituents): one <b>axial</b> (parallel to the ring axis, straight up or down) and one <b>equatorial</b> (pointing outward, roughly in the plane of the ring). Axial bonds alternate up and down around the ring, so adjacent carbons have axial bonds on opposite faces.${c(1)}` },
      { t: 'fig', svg: figChairAE, cap: '<b>Figure 5.</b> The chair with all twelve positions. Equatorial bonds are parallel to ring bonds once removed (each equatorial bond is parallel to two ring bonds).' },
      { t: 'p', x: `A <b>ring flip</b> converts one chair into the other and swaps every axial position with an equatorial one. Axial groups are crowded by the two other axial groups on the same face, on the carbons two positions away (C3 and C5 relative to C1: <b>1,3-diaxial interactions</b>), so most substituents prefer the equatorial position. The preference is quantified by the <b>A-value</b>, the free energy difference between axial and equatorial.${c(5)}` },
      { t: 'fig', svg: figFlipMe, cap: '<b>Figure 6.</b> Methylcyclohexane. The equatorial conformer is favoured by 1.74 kcal/mol (7.3 kJ/mol), which at 25 \u00b0C corresponds to K = 19, so about 95% equatorial.' },
      { t: 'tbl', head: ['Substituent', 'A-value (kcal/mol)', 'A-value (kJ/mol)'], rows: [
        ['F', '0.15', '0.6'], ['Cl', '0.43', '1.8'], ['Br', '0.38', '1.6'], ['OH', '0.9', '3.8'], ['CH<sub>3</sub>', '1.74', '7.3'], ['CH<sub>2</sub>CH<sub>3</sub>', '1.79', '7.5'],
        ['CH(CH<sub>3</sub>)<sub>2</sub>', '2.15', '9.0'], ['C(CH<sub>3</sub>)<sub>3</sub>', 'about 4.9', 'about 20.5'], ['C<sub>6</sub>H<sub>5</sub>', '2.8', '11.7']] },
      { t: 'p', x: `A-values are roughly additive for groups on different carbons. The tert-butyl group is so large that it essentially locks the ring: it is equatorial more than 99.9% of the time. For disubstituted rings: <b>1,2-trans, 1,3-cis and 1,4-trans can be diequatorial</b>; <b>1,2-cis, 1,3-trans and 1,4-cis always have one group axial and one equatorial</b>. When the two chairs differ, the larger group goes equatorial.${c(4)}` },
      { t: 'call', k: 'Key idea', x: 'Equilibrium between chairs: K = e<sup>A/RT</sup>, where A is the A-value, G(axial) \u2212 G(equatorial); each 1.4 kcal/mol (5.7 kJ/mol) is a factor of 10 at room temperature. Count the A-values of the axial groups in each chair and the chair with the smaller total wins.' }
    ],
    ex: [
      { q: 'Which butane conformation is highest in energy, and by how much?', steps: ['The fully eclipsed one has CH<sub>3</sub>/CH<sub>3</sub> and two H/H eclipsing interactions.', '11 + 4 + 4 = 19 kJ/mol above anti.'], a: 'Fully eclipsed, 19 kJ/mol above the anti conformation.' },
      { q: 'trans-1,4-Dimethylcyclohexane: which chair is more stable and by how much?', steps: ['Trans-1,4 can be diequatorial or diaxial.', 'Diaxial puts two CH<sub>3</sub> axial: 2 \u00d7 1.74 = 3.5 kcal/mol.', 'Diequatorial has no axial penalty.'], a: 'Diequatorial, by about 3.5 kcal/mol (14.6 kJ/mol); essentially all molecules are diequatorial.' },
      { q: 'cis-1-tert-butyl-4-methylcyclohexane: which group is axial in the favoured chair?', steps: ['Cis-1,4 means one axial and one equatorial in either chair.', 'Option A: t-Bu axial, CH<sub>3</sub> equatorial: cost 4.9. Option B: t-Bu equatorial, CH<sub>3</sub> axial: cost 1.74.'], a: 'The methyl is axial and the tert-butyl equatorial (favoured by about 3.2 kcal/mol).' }
    ],
    mistakes: ['Mixing up which carbon is front and which is back in a Newman projection.', 'Calling gauche "eclipsed". Gauche is staggered; the methyls are 60\u00b0 apart, not 0\u00b0.', 'Drawing the ring flip as only a rotation of the drawing: the axial and equatorial positions must swap.', 'Putting both substituents equatorial in a cis-1,2 or cis-1,4 ring. It is impossible.', 'Forgetting that the big group (higher A-value) decides the favoured chair.'],
    check: [
      { q: 'Why is the anti conformation of butane more stable than gauche?', a: 'The two methyl groups are as far apart as possible, so there is no steric repulsion (gauche costs 3.8 kJ/mol).' },
      { q: 'Why does cyclohexane have no strain?', a: 'In the chair, all bond angles are near 109.5\u00b0 and every C\u2013C bond is staggered.' },
      { q: 'What causes the axial preference to be unfavourable?', a: '1,3-Diaxial interactions between the axial group and the two axial hydrogens on the same face.' }
    ],
    src: [OS34, KL, CL, EW, HI]
  };
})();
