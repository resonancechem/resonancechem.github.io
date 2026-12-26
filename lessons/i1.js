/* Unit 1: Periodic Table & Atomic Structure. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS3 = { c: 'OpenStax, Chemistry 2e, Section 6.3 "Development of Quantum Theory" (Rice University, CC BY 4.0).', u: 'https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory' };
  const OS4 = { c: 'OpenStax, Chemistry 2e, Section 6.4 "Electronic Structure of Atoms (Electron Configurations)".', u: 'https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations' };
  const OS5 = { c: 'OpenStax, Chemistry 2e, Section 6.5 "Periodic Variations in Element Properties".', u: 'https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties' };
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 2 (atomic structure and periodicity).' };
  const SLA = { c: 'Slater, J. C. Atomic Shielding Constants. Phys. Rev. 1930, 36, 57-64.' };
  const SLL = { c: 'LibreTexts Chemistry, "Slater\'s Rules" (Ursinus College, CHEM 322 Inorganic Chemistry).', u: 'https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/01%3A_Atomic_Structure/1.03%3A_Multi-Electron_Atoms/1.3.04%3A_Slater\'s_Rules' };
  const CLE = { c: 'Clementi, E.; Raimondi, D. L. Atomic Screening Constants from SCF Functions. J. Chem. Phys. 1963, 38, 2686-2689.' };
  const SHA = { c: 'Shannon, R. D. Revised Effective Ionic Radii and Systematic Studies of Interatomic Distances in Halides and Chalcogenides. Acta Cryst. A 1976, 32, 751-767.' };

  /* ---------- 1. Quantum numbers and orbitals ---------- */
  const nodesFig = F.radial(['1s', '2s', '3s'], { rmax: 20, nodes: { '2s': [2], '3s': [1.9, 7.1] }, label: 'Radial probability curves for 1s, 2s and 3s orbitals showing zero, one and two radial nodes' });
  const shapes = F.svg(640, 205,
    F.orb('s', 70, 70, 1.05) + F.T(70, 150, 's (l = 0)', { s: 14, w: 600 }) + F.T(70, 170, 'one orbital', { s: 12, f: F.MUT }) +
    F.orb('px', 200, 70, 1) + F.orb('py', 290, 70, 1) + F.orb('pz', 380, 70, 1) +
    F.T(200, 124, 'p\u2093', { s: 13 }) + F.T(290, 124, 'p\u1d67', { s: 13 }) + F.T(380, 124, 'p\u1d63', { s: 13 }) +
    F.T(290, 150, 'p (l = 1)', { s: 14, w: 600 }) + F.T(290, 170, 'three orbitals', { s: 12, f: F.MUT }) +
    F.orb('dxy', 500, 70, 0.9) + F.orb('dz2', 590, 70, 0.9) + F.T(500, 124, 'dxy', { s: 13 }) + F.T(590, 124, 'dz\u00b2', { s: 13 }) + F.T(320, 198, 'The two colours in each orbital are opposite signs of the wave', { s: 11, f: F.MUT, i: 1 }) + F.T(545, 150, 'd (l = 2)', { s: 14, w: 600 }) + F.T(545, 170, 'five orbitals (two shown)', { s: 12, f: F.MUT }) +
    F.L(120, 20, 120, 130, { c: F.LINE, w: 1, d: '2 4' }) + F.L(450, 20, 450, 130, { c: F.LINE, w: 1, d: '2 4' }),
    'Shapes of s, p and d orbitals: a sphere, three dumbbells along x, y and z, and d orbitals with four lobes or two lobes and a ring');
  LT['i1.qn'] = {
    title: 'Quantum numbers and the shapes of orbitals',
    lead: 'An electron in an atom is not a tiny planet on a track. It is described by a wave, and the wave has a shape, a size and an energy. Four whole-number labels, the quantum numbers, tell you everything allowed about it.',
    goals: ['Say what each of n, l, m<sub>l</sub> and m<sub>s</sub> means and list their allowed values.', 'Count the orbitals and electrons in any shell or subshell.', 'Sketch the shapes of s, p and d orbitals.', 'Find the radial, angular and total number of nodes of any orbital.'],
    body: [
      { t: 'h', x: 'Why quantum numbers exist' },
      { t: 'p', x: `When Schr\u00f6dinger solved the wave equation for the hydrogen atom, the solutions only worked for certain discrete shapes. Each allowed solution is an <b>orbital</b>: a three-dimensional wave whose square tells you where the electron is likely to be found.${c(1)} The three whole numbers that label an orbital, <i>n</i>, <i>l</i> and <i>m<sub>l</sub></i>, drop out of the mathematics. A fourth, <i>m<sub>s</sub></i>, was added because experiments showed that an electron also carries a built-in two-valued property called spin.` },
      { t: 'h', x: 'The four quantum numbers' },
      { t: 'tbl', head: ['Symbol and name', 'What it controls', 'Allowed values'], rows: [
        ['<i>n</i>, principal', 'Size and energy. Larger n means farther from the nucleus and higher energy. All orbitals with the same n form a shell.', '1, 2, 3, ...'],
        ['<i>l</i>, angular momentum', 'Shape. Orbitals with the same n and l form a subshell: l = 0 is s, 1 is p, 2 is d, 3 is f.', '0, 1, ..., n \u2212 1'],
        ['<i>m<sub>l</sub></i>, magnetic', 'Orientation in space. It picks which orbital within a subshell.', '\u2212l, ..., 0, ..., +l (2l + 1 values)'],
        ['<i>m<sub>s</sub></i>, spin', 'Which of two spin states the electron is in.', '+\u00bd or \u2212\u00bd']] },
      { t: 'call', k: 'Key idea', x: `Read the rules as a chain. Pick <i>n</i> first. That limits <i>l</i> to values below n. Your <i>l</i> then limits <i>m<sub>l</sub></i> to the range \u2212l to +l. Spin is independent of the other three.${c(1)}` },
      { t: 'h', x: 'Counting orbitals and electrons' },
      { t: 'p', x: 'Because m<sub>l</sub> runs from \u2212l to +l, a subshell contains 2l + 1 orbitals: one s, three p, five d and seven f. Each orbital holds at most two electrons, one of each spin. A subshell therefore holds 2(2l + 1) electrons, and a shell holds 2n<sup>2</sup>.' },
      { t: 'tbl', head: ['Shell', 'Subshells present', 'Orbitals in the shell (n\u00b2)', 'Electrons it holds (2n\u00b2)'], rows: [['n = 1', '1s', '1', '2'], ['n = 2', '2s, 2p', '4', '8'], ['n = 3', '3s, 3p, 3d', '9', '18'], ['n = 4', '4s, 4p, 4d, 4f', '16', '32']] },
      { t: 'call', k: 'Watch out', x: 'There is no 1p, 2d or 3f. The value l = n is never allowed, because l stops at n \u2212 1. If a question gives you l equal to or larger than n, the set of quantum numbers is impossible.' },
      { t: 'h', x: 'What the orbitals look like' },
      { t: 'p', x: `An s orbital is a sphere. A p orbital has two lobes pointing in opposite directions along an axis, with a flat plane between them where the electron is never found. The five d orbitals have four lobes (or, for d<sub>z\u00b2</sub>, two lobes and a ring). The two colours in the figure are the <b>sign</b> of the wave: it is positive in one lobe and negative in the other. The sign is not a charge. It matters later, when orbitals overlap to make bonds.${c(1)}` },
      { t: 'fig', svg: shapes, cap: '<b>Figure 1.</b> Shapes of s, p and d orbitals. Lobe colour shows the sign of the wave function. Shapes follow the standard boundary-surface pictures in general chemistry texts.' },
      { t: 'h', x: 'Nodes: places where the electron is never found' },
      { t: 'p', x: `A <b>node</b> is a place where the wave is exactly zero, so the electron has no chance of being found. Nodes come in two kinds. An <b>angular node</b> is a flat plane (or cone) that passes through the nucleus; there are exactly <i>l</i> of them. A <b>radial node</b> is a spherical shell at a fixed distance from the nucleus; there are <i>n \u2212 l \u2212 1</i> of them.${c(1)}` },
      { t: 'eq', x: 'radial nodes = <i>n</i> \u2212 <i>l</i> \u2212 1 &nbsp;&nbsp; angular nodes = <i>l</i> &nbsp;&nbsp; total nodes = <i>n</i> \u2212 1' },
      { t: 'p', x: 'Figure 2 shows how this looks for s orbitals. The curve is the probability of finding the electron in a thin shell at distance r. The 1s curve has one peak and no zeros. The 2s curve touches zero once, and the 3s curve touches zero twice: those zeros are radial nodes. Notice also that each step up in n pushes the main peak farther out, which is what "larger shell" means.' },
      { t: 'fig', svg: nodesFig, cap: '<b>Figure 2.</b> Radial probability (r\u00b2R\u00b2) for the hydrogen 1s, 2s and 3s orbitals, computed from the standard analytic radial functions (each curve encloses the same total probability, 1). Zeros of the curve are radial nodes: none for 1s, one for 2s, two for 3s.' }
    ],
    ex: [
      { q: 'Are these sets of quantum numbers allowed? (a) n = 2, l = 2, m<sub>l</sub> = 0, m<sub>s</sub> = +\u00bd. (b) n = 3, l = 1, m<sub>l</sub> = \u22122, m<sub>s</sub> = \u2212\u00bd. (c) n = 4, l = 3, m<sub>l</sub> = \u22123, m<sub>s</sub> = +\u00bd.', steps: ['Check l against n: l may be at most n \u2212 1.', 'Check m<sub>l</sub> against l: it must lie between \u2212l and +l.', 'Check m<sub>s</sub>: only +\u00bd or \u2212\u00bd.'], a: '(a) Not allowed: l = 2 is not less than n = 2. (b) Not allowed: for l = 1, m<sub>l</sub> can only be \u22121, 0 or +1. (c) Allowed: this is a 4f electron, and \u22123 is within \u22123 to +3.' },
      { q: 'How many nodes of each kind does a 4p orbital have?', steps: ['Read n and l from the name: 4p means n = 4 and l = 1.', 'Radial nodes = n \u2212 l \u2212 1 = 4 \u2212 1 \u2212 1 = 2.', 'Angular nodes = l = 1.', 'Total = n \u2212 1 = 3, which matches 2 + 1.'], a: '2 radial nodes, 1 angular node, 3 total.' },
      { q: 'How many electrons can have n = 3 and l = 2 in one atom?', steps: ['n = 3, l = 2 is the 3d subshell.', 'It has 2l + 1 = 5 orbitals (m<sub>l</sub> = \u22122, \u22121, 0, +1, +2).', 'Each orbital holds 2 electrons.'], a: '10 electrons.' }
    ],
    mistakes: ['Letting l equal n (a "2d" or "1p" orbital). l always stops at n \u2212 1.', 'Counting nodes with n instead of n \u2212 1: a 1s orbital has zero nodes, a 2s has one.', 'Treating the sign of a lobe as an electric charge. It is the sign of the wave, not of the electron.', 'Forgetting that m<sub>l</sub> has 2l + 1 values, including zero.'],
    check: [
      { q: 'What is the largest value of l when n = 5, and which subshell is it?', a: 'l = n \u2212 1 = 4, which is a g subshell. (g subshells are not occupied in any known ground-state atom, but the rule still holds.)' },
      { q: 'A 5d orbital: how many radial and angular nodes?', a: 'n = 5, l = 2. Radial = 5 \u2212 2 \u2212 1 = 2. Angular = 2. Total = 4.' },
      { q: 'How many orbitals are in the n = 4 shell, and how many electrons can it hold?', a: '4\u00b2 = 16 orbitals and 2 \u00d7 16 = 32 electrons.' }
    ],
    src: [OS3, MFT]
  };

  /* ---------- 2. Electron configurations ---------- */
  const auf = F.svg(640, 330, (() => {
    const lv = [['1s', 1, 0], ['2s', 1, 1], ['2p', 3, 2], ['3s', 1, 3], ['3p', 3, 4], ['4s', 1, 5], ['3d', 5, 6], ['4p', 3, 7], ['5s', 1, 8]];
    const y = i => 300 - i * 32;
    let b = F.defs + F.L(64, 20, 64, 316, { c: F.MUT, w: 1.4 }) + `<text transform="translate(18 170) rotate(-90)" font-size="13" fill="${F.MUT}" text-anchor="middle">orbital energy</text>`;
    const xcol = { 1: 330, 3: 330, 5: 330 };
    lv.forEach(([n, k, i]) => {
      const yy = y(i), w = 30, tot = k * w, x0 = 330 - tot / 2;
      for (let j = 0; j < k; j++) b += F.R(x0 + j * w, yy - 22, w - 2, 22, { f: F.CARD, r: 2, w: 1.5 });
      b += F.T(x0 - 14, yy - 6, n, { a: 'end', s: 15, w: 600 });
      b += F.T(x0 + tot + 14, yy - 6, k === 1 ? '2 e\u207b' : k === 3 ? '6 e\u207b' : '10 e\u207b', { a: 'start', s: 12, f: F.MUT });
    });
    b += F.T(520, 90, 'Order of filling:', { s: 13, w: 600 }) + F.T(520, 110, '1s 2s 2p 3s 3p', { s: 13 }) + F.T(520, 128, '4s 3d 4p 5s ...', { s: 13 });
    b += F.T(520, 156, '4s fills before 3d,', { s: 12, f: F.MUT }) + F.T(520, 172, 'but the diagram is', { s: 12, f: F.MUT }) + F.T(520, 188, 'a guide, not a law.', { s: 12, f: F.MUT });
    return b;
  })(), 'Energy-level diagram showing the filling order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s');
  const hund = F.boxes([
    { lab: 'C 2p\u00b2', e: [1, 1, 0], note: 'two electrons, separate boxes, parallel' },
    { lab: 'N 2p\u00b3', e: [1, 1, 1], note: 'three unpaired (the maximum)' },
    { lab: 'O 2p\u2074', e: [3, 1, 1], note: 'first pairing; two stay unpaired' },
    { lab: 'Mn\u00b2\u207a 3d\u2075', e: [1, 1, 1, 1, 1], note: 'five unpaired (neutral Mn is 4s\u00b2 3d\u2075)' }], { w: 640, label: 'Orbital box diagrams for carbon, nitrogen and oxygen 2p electrons and manganese(II) 3d electrons' });
  LT['i1.cfg'] = {
    title: 'Electron configurations of atoms and ions',
    lead: 'An electron configuration is a bookkeeping list of which orbitals hold the electrons of an atom. Once you can write one, you can predict how many unpaired electrons an atom has, what ion it forms and whether it will be magnetic.',
    goals: ['Fill orbitals in the right order using the Aufbau, Pauli and Hund rules.', 'Write full and noble-gas-shorthand configurations for atoms and ions.', 'Explain and apply the Cr and Cu exceptions.', 'Count unpaired electrons and decide paramagnetic versus diamagnetic.'],
    body: [
      { t: 'h', x: 'Three rules that build every configuration' },
      { t: 'ol', items: [
        `<b>Aufbau principle.</b> Add electrons one at a time, each into the lowest-energy orbital that has room.${c(2)}`,
        `<b>Pauli exclusion principle.</b> No two electrons in an atom can have the same four quantum numbers. In practice, an orbital holds at most two electrons, and they must have opposite spins.${c(2)}`,
        `<b>Hund's rule.</b> When several orbitals have the same energy (like the three 2p orbitals), put one electron in each before pairing any, and keep those lone electrons spin-parallel.${c(2)}`] },
      { t: 'fig', svg: auf, cap: '<b>Figure 1.</b> Approximate order of orbital energies in a many-electron atom. Each box is one orbital. Note that 4s sits below 3d. Vertical spacing is not to scale. Energies shift as the nuclear charge changes, so treat the diagram as a filling guide.' },
      { t: 'p', x: 'Why do p, d and f subshells sit above s of the same n? Electrons repel each other. An s electron has some probability of being close to the nucleus, where it feels more of the nuclear charge; a p electron has less, and a d electron less still. In a many-electron atom the energy therefore rises in the order s < p < d < f within a shell.' + c(2) + ' The next lesson, on effective nuclear charge, makes this precise.' },
      { t: 'h', x: 'Orbital box diagrams and Hund\'s rule' },
      { t: 'p', x: 'A box diagram draws each orbital as a box and each electron as an arrow. Up and down arrows are the two spin states. Look at how the 2p subshell fills from carbon to oxygen:' },
      { t: 'fig', svg: hund, cap: '<b>Figure 2.</b> Hund\'s rule in action. Electrons spread out over degenerate orbitals before pairing.' },
      { t: 'p', x: 'The reason is electrostatic: two electrons in different orbitals are, on average, farther apart than two in the same orbital, so they repel less. Spreading out also lets their spins line up, which lowers the energy a little further.' },
      { t: 'h', x: 'Writing a configuration step by step' },
      { t: 'ol', items: ['Find the number of electrons: it equals the atomic number for a neutral atom.', 'Fill 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, ... until you run out of electrons. Capacities are 2 (s), 6 (p), 10 (d) and 14 (f).', 'Write the result with the shells in order of increasing n, so 3d comes before 4s in the final answer.', 'For a shorthand, replace the filled core by the preceding noble gas in brackets.'] },
      { t: 'call', k: 'Example', x: 'Sulfur (Z = 16): 1s\u00b2 2s\u00b2 2p\u2076 3s\u00b2 3p\u2074, which is <b>[Ne] 3s\u00b2 3p\u2074</b> in shorthand. The 3p\u2074 electrons give two unpaired electrons.' },
      { t: 'h', x: 'The d-block: ions and exceptions' },
      { t: 'p', x: `When you build a neutral transition metal, 4s fills before 3d. But once the 3d orbitals are occupied they drop below 4s in energy. That is why transition-metal <i>cations lose their ns electrons first</i>, even though ns filled first.${c(2)} Iron is [Ar] 3d\u2076 4s\u00b2. Fe<sup>2+</sup> is [Ar] 3d\u2076 and Fe<sup>3+</sup> is [Ar] 3d\u2075.` },
      { t: 'call', k: 'Key idea', x: 'Remove electrons from the orbital with the <b>highest n</b> first, not from the orbital that was filled last. For a transition metal ion this means 4s before 3d. For p-block atoms, np electrons come off before ns.' },
      { t: 'p', x: `Two exceptions come up constantly. Chromium is [Ar] 3d\u2075 4s\u00b9, not 3d\u2074 4s\u00b2, and copper is [Ar] 3d\u00b9\u2070 4s\u00b9, not 3d\u2079 4s\u00b2.${c(2)} The 3d and 4s energies are very close, so a half-filled (d\u2075) or completely filled (d\u00b9\u2070) d subshell, with its extra exchange stabilisation and lower repulsion, wins. The same pattern repeats for Mo, Ag and Au. Treat the exceptions as facts to memorise, but do not extend them to every atom: most of the d-block follows the simple order.${c(3)}` },
      { t: 'h', x: 'Unpaired electrons and magnetism' },
      { t: 'p', x: 'An atom or ion with one or more unpaired electrons is <b>paramagnetic</b> and is pulled into a magnetic field. One with all electrons paired is <b>diamagnetic</b> and is weakly pushed away. Counting unpaired electrons is just reading the box diagram: Mn<sup>2+</sup> is 3d\u2075 with five unpaired electrons, so it is strongly paramagnetic, while Zn<sup>2+</sup> is 3d\u00b9\u2070 and diamagnetic.' }
    ],
    ex: [
      { q: 'Write the ground-state configuration of Fe<sup>3+</sup> and give its number of unpaired electrons.', steps: ['Fe has Z = 26: [Ar] 3d\u2076 4s\u00b2.', 'Remove electrons for the +3 charge, 4s first: the two 4s electrons leave, then one 3d electron.', 'That leaves [Ar] 3d\u2075.', 'Five electrons in five d orbitals, one each by Hund\'s rule: five unpaired.'], a: 'Fe<sup>3+</sup> = [Ar] 3d\u2075, with 5 unpaired electrons (paramagnetic).' },
      { q: 'Write the configuration of Cu and of Cu<sup>2+</sup>.', steps: ['Cu is an exception: [Ar] 3d\u00b9\u2070 4s\u00b9.', 'Cu<sup>2+</sup> loses the 4s electron first, then one 3d electron.', 'The result is [Ar] 3d\u2079.'], a: 'Cu = [Ar] 3d\u00b9\u2070 4s\u00b9. Cu<sup>2+</sup> = [Ar] 3d\u2079, with 1 unpaired electron.' },
      { q: 'How many unpaired electrons does a ground-state phosphorus atom have?', steps: ['P has Z = 15: [Ne] 3s\u00b2 3p\u00b3.', 'Three electrons in three 3p orbitals: Hund\'s rule puts one in each.'], a: '3 unpaired electrons.' }
    ],
    mistakes: ['Writing Fe<sup>2+</sup> as [Ar] 3d\u2074 4s\u00b2. The 4s electrons leave first, giving 3d\u2076.', 'Pairing electrons in a p or d subshell before every orbital has one.', 'Forgetting Cr and Cu (and Mo, Ag, Au). They borrow a 4s electron to get a half-filled or full d subshell.', 'Counting electrons for an anion by subtracting instead of adding.'],
    check: [
      { q: 'Write [noble gas] shorthand for Ni and for Ni<sup>2+</sup>.', a: 'Ni (Z = 28) is [Ar] 3d\u2078 4s\u00b2. Ni<sup>2+</sup> is [Ar] 3d\u2078, which has two unpaired electrons.' },
      { q: 'Which is diamagnetic: Zn<sup>2+</sup>, Mn<sup>2+</sup> or Cr<sup>3+</sup>?', a: 'Zn<sup>2+</sup> (3d\u00b9\u2070, all paired). Mn<sup>2+</sup> is 3d\u2075 and Cr<sup>3+</sup> is 3d\u00b3; both have unpaired electrons.' },
      { q: 'What configuration does S<sup>2\u2212</sup> have, and which noble gas does it match?', a: 'S has 16 electrons, so S<sup>2\u2212</sup> has 18: [Ne] 3s\u00b2 3p\u2076, the same as argon.' }
    ],
    src: [OS4, OS5, MFT]
  };

  /* ---------- 3. Effective nuclear charge ---------- */
  const pen = F.radial(['2s', '2p'], { rmax: 16, cols: [F.ACC, F.ACC2, F.INK], dash: ['', '6 4', '2 4'], label: 'Radial probability for 2s and 2p orbitals; the 2s curve has a small inner peak close to the nucleus' });
  const zbar = F.bars([1.30, 1.95, 2.60, 3.25, 3.90, 4.55, 5.20, 5.85], ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], { ymax: 7, ticks: 7, dec: 0, vdec: 2, ylabel: 'Z<tspan dy="5" font-size="12">eff</tspan><tspan dy="-5"> (Slater, valence electron)</tspan>', label: 'Bar chart of Slater effective nuclear charge for a valence electron across period 2, rising from 1.30 for Li to 5.85 for Ne' });
  LT['i1.zeff'] = {
    title: 'Effective nuclear charge and shielding',
    lead: 'A valence electron in sodium does not feel the full +11 of the nucleus: ten inner electrons stand in the way. The charge it actually feels is the <b>effective nuclear charge</b>, Z<sub>eff</sub>, and it explains why atoms get smaller across a period, why s orbitals lie below p, and why 4s fills before 3d.',
    goals: ['Define shielding, penetration and Z<sub>eff</sub>.', 'Use Slater\'s rules to calculate Z<sub>eff</sub> for any electron.', 'Explain why the energy order within a shell is s < p < d < f.', 'Explain the lanthanide contraction.'],
    body: [
      { t: 'h', x: 'Shielding: inner electrons get in the way' },
      { t: 'p', x: `Picture an outer electron and the nucleus with a cloud of core electrons between them. The negative core electrons cancel part of the nuclear attraction. We call this <b>shielding</b> (or screening). The charge left over is`, },
      { t: 'eq', x: 'Z<sub>eff</sub> = Z \u2212 S' },
      { t: 'p', x: `where <i>Z</i> is the atomic number and <i>S</i> is the shielding constant, the total amount of nuclear charge cancelled by the other electrons.${c(1)} For lithium, the 1s electrons feel Z<sub>eff</sub> \u2248 2.7, while the 2s electron feels only about 1.3 (self-consistent-field values).${c(2)}` },
      { t: 'h', x: 'Penetration: some orbitals get closer than others' },
      { t: 'p', x: 'Shielding is not equal for all orbitals of one shell. Figure 1 compares the 2s and 2p orbitals. The 2p curve has one peak, a little closer in than the main 2s peak but with nothing near the nucleus. The 2s curve has a small extra peak <i>very close to the nucleus</i>. That is <b>penetration</b>: a 2s electron spends some of its time inside the core, where almost nothing shields it from the nucleus.' },
      { t: 'fig', svg: pen, cap: '<b>Figure 1.</b> Radial probability of 2s (solid) and 2p (dashed) in the hydrogen atom, normalised. The small inner maximum of 2s is penetration.' },
      { t: 'call', k: 'Key idea', x: 'More penetration means less effective shielding, so a larger Z<sub>eff</sub>, so a lower (more stable) energy. Penetration order within a shell is s > p > d > f, which is exactly why the energy order is s < p < d < f.' },
      { t: 'h', x: 'Slater\'s rules: a quick way to estimate Z<sub>eff</sub>' },
      { t: 'p', x: `In 1930 John Slater proposed a set of simple counting rules that estimate the shielding constant S.${c(3)} They are crude but reliable enough to reproduce the main trends.${c(4)}` },
      { t: 'ol', items: [
        'Write the configuration in groups, in this order: (1s) (2s, 2p) (3s, 3p) (3d) (4s, 4p) (4d) (4f) (5s, 5p) ...',
        'Electrons in groups <b>to the right</b> of the electron you are studying contribute nothing.',
        'For an electron in an <b>ns or np</b> group: every other electron in the same group shields 0.35 (0.30 if the group is 1s); every electron in the shell n \u2212 1 shields 0.85; every electron in shells n \u2212 2 and lower shields 1.00.',
        'For an electron in an <b>nd or nf</b> group: every other electron in the same group shields 0.35, and every electron in a group to the left shields 1.00.',
        'Add up all the contributions to get S, then Z<sub>eff</sub> = Z \u2212 S.'] },
      { t: 'tbl', head: ['Electron of interest', 'Same group', 'Shell n \u2212 1', 'Shell n \u2212 2 and lower'], rows: [['1s', '0.30', '\u2014', '\u2014'], ['ns, np', '0.35', '0.85', '1.00'], ['nd, nf', '0.35', '1.00 (all groups to the left)', '1.00']] },
      { t: 'p', x: `Applying the rules across period 2 gives the pattern in Figure 2: each step to the right adds one proton and one same-shell electron, which shields only 0.35. So Z<sub>eff</sub> climbs by 0.65 per element. That steady rise pulls the valence electrons in, and it is the root cause of the shrinking atomic radius and growing ionization energy you will meet next.${c(5)}` },
      { t: 'fig', svg: zbar, cap: '<b>Figure 2.</b> Slater Z<sub>eff</sub> for a valence electron across period 2. For example, for O (Z = 8): S = 5 \u00d7 0.35 + 2 \u00d7 0.85 = 3.45, so Z<sub>eff</sub> = 8 \u2212 3.45 = 4.55. Self-consistent-field values (Clementi and Raimondi) show the same upward trend.' },
      { t: 'h', x: 'The lanthanide contraction' },
      { t: 'p', x: `Between La (Z = 57) and Hf (Z = 72) the 4f subshell fills. The 4f electrons are poor shielders: f orbitals are diffuse in shape, so they cancel little of the growing nuclear charge. The 5d and 6s electrons of the later elements therefore feel a larger Z<sub>eff</sub> than the usual trend predicts, and the atoms are smaller than expected.${c(5)} As a result, hafnium (Z = 72) is almost exactly the same size as zirconium (Z = 40) just above it, which is why Zr and Hf are so chemically alike and so hard to separate.` }
    ],
    ex: [
      { q: 'Use Slater\'s rules to find Z<sub>eff</sub> for a 4s electron in iron (Z = 26).', steps: ['Group the configuration: (1s\u00b2)(2s\u00b2 2p\u2076)(3s\u00b2 3p\u2076)(3d\u2076)(4s\u00b2).', 'Same group (4s, 4p): one other electron \u2192 1 \u00d7 0.35 = 0.35.', 'Shell n \u2212 1 = 3 (3s, 3p, 3d): 2 + 6 + 6 = 14 electrons \u2192 14 \u00d7 0.85 = 11.90.', 'Shells 2 and 1: 2 + 8 = 10 electrons \u2192 10 \u00d7 1.00 = 10.00.', 'S = 0.35 + 11.90 + 10.00 = 22.25, so Z<sub>eff</sub> = 26 \u2212 22.25.'], a: 'Z<sub>eff</sub> (4s) = 3.75. This matches the value Slater himself gave for iron.' + c(3) },
      { q: 'Find Z<sub>eff</sub> for a 3d electron in iron.', steps: ['Same group (3d\u2076): five other electrons \u2192 5 \u00d7 0.35 = 1.75.', 'All groups to the left: (1s\u00b2) + (2s\u00b2 2p\u2076) + (3s\u00b2 3p\u2076) = 18 electrons \u2192 18 \u00d7 1.00 = 18.00.', 'The 4s electrons are to the right: 0.', 'S = 19.75, so Z<sub>eff</sub> = 26 \u2212 19.75.'], a: 'Z<sub>eff</sub> (3d) = 6.25, much larger than for 4s. A 3d electron feels more nuclear charge, which is why 3d lies below 4s once it is occupied and why 4s electrons are lost first.' },
      { q: 'Estimate Z<sub>eff</sub> for a valence electron in nitrogen.', steps: ['N (Z = 7): (1s\u00b2)(2s\u00b2 2p\u00b3).', 'Same group: 4 others \u00d7 0.35 = 1.40.', 'Shell n \u2212 1 = 1s: 2 \u00d7 0.85 = 1.70.', 'S = 3.10.'], a: 'Z<sub>eff</sub> = 7 \u2212 3.10 = 3.90.' }
    ],
    mistakes: ['Shielding by electrons in the same group counts 0.35, not 0.85 or 1.00 (and 1s counts 0.30).', 'Counting electrons to the right of the one you are studying. They contribute zero.', 'Forgetting that d and f electrons are shielded by <i>everything</i> to their left at 1.00, not 0.85.', 'Using the whole atom\'s configuration instead of subtracting the electron of interest itself from the "same group" count.'],
    check: [
      { q: 'Why is a 2s electron lower in energy than a 2p electron in the same atom?', a: 'The 2s orbital penetrates closer to the nucleus, so it is shielded less and feels a higher Z<sub>eff</sub>. Higher Z<sub>eff</sub> means lower energy.' },
      { q: 'Use Slater\'s rules for a 3p electron in chlorine (Z = 17).', a: '(1s\u00b2)(2s\u00b2 2p\u2076)(3s\u00b2 3p\u2075). Same group: 6 \u00d7 0.35 = 2.10. Shell 2: 8 \u00d7 0.85 = 6.80. Shell 1: 2 \u00d7 1.00 = 2.00. S = 10.90, Z<sub>eff</sub> = 6.10.' },
      { q: 'Why are Zr and Hf almost the same size?', a: 'The 4f electrons added between them shield poorly, so the extra nuclear charge of Hf pulls its outer electrons in. This cancels the size increase expected from an extra shell (the lanthanide contraction).' }
    ],
    src: [OS5, CLE, SLA, SLL, MFT]
  };

  /* ---------- 4. Periodic trends ---------- */
  const arrow = (x1, y1, x2, y2, col) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" marker-end="url(#lar)" style="color:${col}"/>`;
  const trendFig = F.ptable({
    caption: '',
    arrows: arrow(40, 222, 540, 222, F.INK) + F.T(290, 244, 'across a period: Z<tspan dy="4" font-size="10">eff</tspan><tspan dy="-4"> rises, radius falls, IE and EN rise</tspan>', { s: 13 }) +
      arrow(596, 40, 596, 190, F.INK) + `<text transform="translate(624 120) rotate(90)" font-size="13" fill="${F.INK}" text-anchor="middle">down a group: radius rises, IE, EN fall</text>`,
    label: 'Periodic table with an arrow left to right for increasing ionization energy and electronegativity and decreasing radius, and an arrow down a group for the opposite'
  });
  const ie = F.line([520, 900, 801, 1086, 1402, 1314, 1681, 2081], ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], { ymin: 0, ymax: 2400, ticks: 4, ylabel: 'first ionization energy (kJ/mol)', hi: [2, 5], notes: [{ i: 2, dy: 24, text: 'B: 2p above 2s' }, { i: 5, dy: 24, text: 'O: paired 2p' }], label: 'Line chart of first ionization energy across period 2 with dips at boron and oxygen' });
  const iso = F.bars([140, 133, 102, 72, 54], ['O\u00b2\u207b', 'F\u207b', 'Na\u207a', 'Mg\u00b2\u207a', 'Al\u00b3\u207a'], { ymax: 150, ticks: 3, ylabel: 'ionic radius (pm), CN = 6', sub: ['Z = 8', 'Z = 9', 'Z = 11', 'Z = 12', 'Z = 13'], hi: [], label: 'Bar chart of ionic radii for the isoelectronic series O2-, F-, Na+, Mg2+, Al3+ decreasing from 140 to 54 picometres' });
  LT['i1.trend'] = {
    title: 'Periodic trends: radius, ionization energy and electronegativity',
    lead: 'Periodic trends are not facts to memorise. They are consequences of two ideas you already know: shells get bigger as you go down a group, and Z<sub>eff</sub> rises as you go across a period. If you can reason from those, you can predict nearly every trend question.',
    goals: ['Predict and explain trends in atomic radius, ionization energy, electron affinity and electronegativity.', 'Explain the two dips in first ionization energy across period 2.', 'Compare sizes of atoms, cations, anions and isoelectronic ions.', 'Use electronegativity differences to judge bond polarity.'],
    body: [
      { t: 'h', x: 'Two ideas explain everything' },
      { t: 'ol', items: [`<b>Down a group</b>, the valence electrons are in a shell with a larger n. They sit farther from the nucleus, and the filled inner shells shield them, so Z<sub>eff</sub> stays about the same.${c(1)}`, `<b>Across a period</b>, each step adds one proton and one electron to the same shell. The new electron shields its neighbours only 0.35, so Z<sub>eff</sub> goes up and the whole valence shell is pulled in.${c(1)}`] },
      { t: 'fig', svg: trendFig, cap: '<b>Figure 1.</b> Summary of the main periodic trends. Shading marks the s block (accent colour) and p block; the d block is unshaded. Atomic radius shows the opposite trend to ionization energy and electronegativity.' },
      { t: 'h', x: 'Atomic radius' },
      { t: 'p', x: `The radius of an atom is hard to define because the electron cloud has no hard edge. A common working definition is the <b>covalent radius</b>: half the distance between the nuclei of two identical atoms joined by a single bond.${c(1)} By this measure, the halogens grow from F (64 pm) to Cl (99 pm), Br (114 pm) and I (133 pm): each step down adds a shell.${c(1)} Radius <i>decreases</i> left to right because Z<sub>eff</sub> increases.` },
      { t: 'h', x: 'Ionic radius' },
      { t: 'p', x: `A cation is <b>smaller</b> than its atom: it has lost its outermost shell, or at least has fewer electrons repelling each other with the same nuclear charge. An anion is <b>larger</b> than its atom: more electrons, same nuclear charge, more repulsion. For example, an Al atom has a covalent radius of 118 pm but Al<sup>3+</sup> is only 54 pm (six-coordinate radii, as in the figure below).${c(1)}` },
      { t: 'p', x: `For an <b>isoelectronic series</b> (ions with the same number of electrons) the electron cloud is the same, so the only difference is the nuclear charge. More protons pull the same cloud in harder, so size falls steadily as Z rises.` },
      { t: 'fig', svg: iso, cap: `<b>Figure 2.</b> Ionic radii for five ions that all have the neon configuration (10 electrons). Values are Shannon effective ionic radii for six-coordinate ions. Same 10 electrons, more protons, smaller ion.${c(6)} The ion with the most protons is the smallest.` },
      { t: 'h', x: 'Ionization energy' },
      { t: 'p', x: `The <b>first ionization energy</b> (IE<sub>1</sub>) is the energy needed to remove the outermost electron from a gaseous atom: X(g) \u2192 X<sup>+</sup>(g) + e<sup>\u2212</sup>. It rises across a period (higher Z<sub>eff</sub> and a smaller radius hold the electron more tightly) and falls down a group (the electron is farther away).${c(1)} Successive ionization energies always increase, with a huge jump when you start removing core electrons. That jump tells you how many valence electrons an element has.` },
      { t: 'h', x: 'The two dips' },
      { t: 'p', x: 'The period 2 trend is not perfectly smooth. IE<sub>1</sub> falls from Be to B, and again from N to O. Both have a clean explanation from the quantum-number rules.' },
      { t: 'fig', svg: ie, cap: `<b>Figure 3.</b> First ionization energy across period 2 (kJ/mol; values rounded from standard tables).${c(1)} The two dips are labelled.` },
      { t: 'ul', items: ['<b>Be to B:</b> Be loses a 2s electron. B has a 2p electron outermost. A 2p electron is higher in energy and less penetrating than a 2s electron, so it is easier to remove even though B has more protons.', '<b>N to O:</b> N has three unpaired 2p electrons, one in each orbital. O must put a fourth 2p electron into an already occupied orbital. Electron\u2013electron repulsion in that doubly occupied orbital makes this electron easier to remove.'] },
      { t: 'h', x: 'Electron affinity and electronegativity' },
      { t: 'p', x: `<b>Electron affinity</b> is the energy change when a gaseous atom gains an electron. For most nonmetals it is negative (energy is released), and it generally becomes more negative toward the halogens, because a high Z<sub>eff</sub> welcomes another electron.${c(1)} <b>Electronegativity</b> (\u03c7) is a different kind of quantity: it measures how strongly an atom pulls on the electrons it shares in a bond. On Pauling's scale, fluorine is the most electronegative element at 3.98, with O at 3.44, Cl at 3.16, N at 3.04, C at 2.55 and H at 2.20.${c(7)}` },
      { t: 'p', x: 'Electronegativity follows the same overall trend as ionization energy: up and to the right, ignoring the noble gases. The <b>difference</b> in electronegativity between two bonded atoms predicts bond character. A rough guide: below about 0.4 the bond is nonpolar covalent, from about 0.4 to 1.7 it is polar covalent, and above about 1.7 it is better described as ionic. These are rules of thumb, not sharp boundaries.' },
      { t: 'call', k: 'Watch out', x: 'Do not confuse electron affinity with electronegativity. Electron affinity is the energy of gaining an electron by an isolated atom. Electronegativity is the pull on shared electrons in a bond. Also, noble gases have no electronegativity values on the usual scale because they form almost no bonds.' }
    ],
    ex: [
      { q: 'Rank Na, Mg, Al and Si by atomic radius, smallest first, and explain why.', steps: ['All four are in period 3, so they have the same shell (n = 3).', 'Going left to right, Z<sub>eff</sub> increases, so the electrons are pulled in closer.'], a: 'Si < Al < Mg < Na. Radius decreases across a period because Z<sub>eff</sub> increases.' },
      { q: 'Which has the larger radius, S<sup>2\u2212</sup> or Cl<sup>\u2212</sup>? Which has the larger radius, Cl<sup>\u2212</sup> or Br<sup>\u2212</sup>?', steps: ['S<sup>2\u2212</sup> and Cl<sup>\u2212</sup> are isoelectronic (18 electrons, like argon). S has 16 protons and Cl has 17.', 'The ion with fewer protons holds the same electron cloud less tightly, so it is bigger.', 'Cl<sup>\u2212</sup> and Br<sup>\u2212</sup> have different numbers of shells: Br<sup>\u2212</sup> has one more.'], a: 'S<sup>2\u2212</sup> is larger than Cl<sup>\u2212</sup>. Br<sup>\u2212</sup> is larger than Cl<sup>\u2212</sup>.' },
      { q: 'An element has these successive ionization energies (kJ/mol): 738, 1451, 7733, 10543. How many valence electrons does it have?', steps: ['Look for the big jump: from 1451 to 7733.', 'The jump means the third electron comes from a filled inner shell.', 'So two electrons were easy to remove before the jump.'], a: '2 valence electrons. The pattern is Mg, which is [Ne] 3s\u00b2.' },
      { q: 'Which bond is most polar: C\u2013H, C\u2013O or O\u2013H?', steps: ['Use Pauling values: H 2.20, C 2.55, O 3.44.', '\u0394\u03c7: C\u2013H = 0.35, C\u2013O = 0.89, O\u2013H = 1.24.'], a: 'O\u2013H, with the largest difference (1.24).' }
    ],
    mistakes: ['Saying a cation is bigger than its atom. Losing electrons always shrinks it.', 'Applying the simple IE trend without checking for the Be/B and N/O dips.', 'Comparing isoelectronic ions by shell number: the shell is the same, so compare nuclear charge instead.', 'Mixing up electron affinity and electronegativity, and calling a negative electron affinity "low".'],
    check: [
      { q: 'Why does ionization energy fall down a group?', a: 'The valence electron is in a higher shell, farther from the nucleus. Z<sub>eff</sub> is about the same, so the electron is held less tightly.' },
      { q: 'Put these in order of increasing radius: K<sup>+</sup>, Ca<sup>2+</sup>, Cl<sup>\u2212</sup>, S<sup>2\u2212</sup>.', a: 'All are isoelectronic with argon. More protons means smaller: Ca<sup>2+</sup> < K<sup>+</sup> < Cl<sup>\u2212</sup> < S<sup>2\u2212</sup>.' },
      { q: 'Explain the drop in first ionization energy from N to O.', a: 'O\'s fourth 2p electron must share an orbital with another electron. The extra repulsion makes it easier to remove than N\'s 2p electrons, even though O has a higher Z<sub>eff</sub>.' }
    ],
    src: [OS5, MFT, SHA, { c: 'Pauling, L. The Nature of the Chemical Bond, 3rd ed.; Cornell University Press: Ithaca, 1960 (electronegativity scale).' }]
  };
})();
