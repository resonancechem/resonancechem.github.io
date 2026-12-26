/* Analytical Chemistry Unit 6: Thermodynamics & Electrochemistry. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const HA = { c: 'Harris, D. C.; Lucy, C. A. Quantitative Chemical Analysis, 10th ed.; W. H. Freeman: New York, 2020; Chapters 13 (Fundamentals of Electrochemistry), 14 (Electrodes and Potentiometry) and 16 (Electroanalytical Techniques: electrogravimetry and coulometry).' };
  const HV = { c: 'Harvey, D. Analytical Chemistry 2.1 (open textbook; LibreTexts), Chapter 11 "Electrochemical Methods".' };
  const SK = { c: 'Skoog, D. A.; West, D. M.; Holler, F. J.; Crouch, S. R. Fundamentals of Analytical Chemistry, 9th ed.; Cengage: Belmont, CA, 2014; Chapters 18 (Introduction to Electrochemistry), 19 (Applications of Standard Electrode Potentials), 20 (Applications of Potentiometry) and 22 (Bulk Electrolysis: Electrogravimetry and Coulometry).' };
  const OS = { c: 'OpenStax. Chemistry 2e, Chapter 16 "Thermodynamics" and Chapter 17 "Electrochemistry"; Rice University, 2019 (openstax.org).' };
  const BF = { c: 'Bard, A. J.; Faulkner, L. R.; White, H. S. Electrochemical Methods: Fundamentals and Applications, 3rd ed.; Wiley: Hoboken, NJ, 2022; Chapter 2 (Potentials and Thermodynamics of Cells).' };
  const CR = { c: 'Haynes, W. M., Ed. CRC Handbook of Chemistry and Physics, 97th ed.; CRC Press: Boca Raton, FL, 2016; "Electrochemical Series" (standard potentials at 25 \u00b0C).' };
  const pw = v => v;

  /* ---------- thermodynamics ---------- */
  const figGT = F.plot({
    w: 640, h: 300, x: [0, 1000, 200], y: [-150, 150, 50], xf: v => v, yf: v => v, xl: 'temperature (K)', yl: '\u0394G (kJ/mol)',
    curves: [{ f: T => -50 - 0.1 * T, c: F.ACC, w: 2.8 }, { f: T => 50 + 0.1 * T, c: F.ACC2, w: 2.8 }, { f: T => -50 + 0.1 * T, c: F.INK, w: 2.8, d: '8 4' }, { f: T => 50 - 0.1 * T, c: F.MUT, w: 2.8, d: '8 4' }],
    extra: (X, Y) => F.L(X(0), Y(0), X(1000), Y(0), { c: F.INK, w: 1.4 }) + F.T(X(30), Y(-105) + 4, '\u0394H < 0, \u0394S > 0: always spontaneous', { s: 11.5, a: 'start', w: 700, f: F.ACC }) + F.T(X(30), Y(105), '\u0394H > 0, \u0394S < 0: never spontaneous', { s: 11.5, a: 'start', w: 700, f: F.ACC2 }) + F.T(X(620), Y(70), '\u0394H < 0, \u0394S < 0: spontaneous at low T', { s: 11.5, a: 'start', w: 700 }) + F.T(X(620), Y(-70), '\u0394H > 0, \u0394S > 0: spontaneous at high T', { s: 11.5, a: 'start', w: 700, f: F.MUT }) + `<circle cx="${X(500)}" cy="${Y(0)}" r="4.5" fill="${F.INK}"/>`,
    label: 'Free energy change against temperature for the four sign combinations of enthalpy and entropy: negative enthalpy with positive entropy is always spontaneous, positive enthalpy with negative entropy never, and the other two cross zero at 500 K'
  });
  const figLogK = F.plot({
    w: 640, h: 280, x: [-40, 40, 10], y: [-8, 8, 2], xf: v => v, yf: v => (v > 0 ? '+' : '') + v, xl: '\u0394G\u00b0 at 25 \u00b0C (kJ/mol)', yl: 'log K',
    curves: [{ f: g => -g / 5.708, c: F.ACC, w: 3 }],
    extra: (X, Y) => F.L(X(0), Y(-7), X(0), Y(7), { c: F.MUT, w: 1.2, d: '5 4' }) + `<circle cx="${X(0)}" cy="${Y(0)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(1.5), Y(0) - 10, 'K = 1', { s: 12, a: 'start', w: 700 }) + `<circle cx="${X(27.08)}" cy="${Y(-4.744)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(27.08) - 8, Y(-4.744) + 20, 'acetic acid: K = 1.8\u00d710\u207b\u2075', { s: 12, a: 'end', w: 700 }) + F.T(X(39), Y(5.6), 'products favored', { s: 12, a: 'end', f: F.ACC, w: 700 }) + F.T(X(-39), Y(-6.4), 'reactants favored', { s: 12, a: 'start', f: F.ACC2, w: 700 }) + F.T(X(-38), Y(-1.8), 'every 5.7 kJ/mol = a factor of 10 in K', { s: 12, a: 'start', f: F.MUT }),
    label: 'Straight line of log K against standard free energy change: log K equals minus delta G degree over 5.708 kilojoules per mole at 25 degrees Celsius; K equals 1 at zero, and acetic acid with delta G degree of 27.1 has log K of minus 4.74'
  });
  LT['a6.th'] = {
    title: 'Free energy and spontaneity',
    lead: 'Why do reactions go one way and not the other? Thermodynamics answers with one quantity, the Gibbs free energy. It connects three things you have met separately: whether a reaction is spontaneous, where its equilibrium lies (K), and, in the next lessons, how much voltage a cell can deliver. This lesson builds that bridge.',
    goals: ['Use \u0394G = \u0394H \u2212 T\u0394S to predict spontaneity and the effect of temperature.', 'Relate \u0394G\u00b0 and K by \u0394G\u00b0 = \u2212RT ln K.', 'Use \u0394G = \u0394G\u00b0 + RT ln Q to predict direction under non-standard conditions.', 'Distinguish \u0394G (conditions now) from \u0394G\u00b0 (standard state).'],
    body: [
      { t: 'h', x: 'Enthalpy, entropy and free energy' },
      { t: 'p', x: `A process tends to go if it releases heat (\u0394H &lt; 0) and if it increases disorder (\u0394S &gt; 0). The two tendencies compete, and the Gibbs free energy combines them at constant temperature and pressure:${c(1)}` },
      { t: 'eq', x: '\u0394G = \u0394H \u2212 T\u0394S' },
      { t: 'p', x: `A reaction is <b>spontaneous</b> (it proceeds without outside work) if \u0394G &lt; 0, at equilibrium if \u0394G = 0, and spontaneous in the reverse direction if \u0394G &gt; 0. Spontaneous does not mean fast: diamond turning into graphite has \u0394G &lt; 0 but takes geological time.` },
      { t: 'fig', svg: figGT, cap: '<b>Figure 1.</b> The signs of \u0394H and \u0394S give four cases (here |\u0394H| = 50 kJ/mol, |\u0394S| = 0.100 kJ/mol\u00b7K). When they conflict, temperature decides, and the dashed lines cross \u0394G = 0 (dot) at T = \u0394H/\u0394S = 500 K.' },
      { t: 'p', x: `<b>Example.</b> Vaporizing water: \u0394H = +40.7 kJ/mol and \u0394S = +109 J/mol\u00b7K. At T = \u0394H/\u0394S = 40,700/109 = 373 K (100 \u00b0C) \u0394G = 0: liquid and vapor are at equilibrium. Above 373 K the entropy term wins and boiling is spontaneous.` },
      { t: 'h', x: 'Free energy and equilibrium' },
      { t: 'eq', x: '\u0394G\u00b0 = \u2212RT ln K          K = e^(\u2212\u0394G\u00b0/RT)          at 25 \u00b0C: log K = \u2212\u0394G\u00b0 / (5.708 kJ/mol)' },
      { t: 'p', x: `<b>\u0394G\u00b0</b> is the free energy change when every species is in its standard state (1 M, 1 bar). It is a fixed number for a reaction at a given T and tells you K. A negative \u0394G\u00b0 means K &gt; 1. For acetic acid ionizing, K<sub>a</sub> = 1.8 \u00d7 10<sup>\u22125</sup> gives \u0394G\u00b0 = \u2212RT ln K = \u2212(8.314)(298.15) ln(1.8 \u00d7 10<sup>\u22125</sup>) = +27.1 kJ/mol: positive, so the equilibrium lies on the side of the undissociated acid.${c(2)}` },
      { t: 'fig', svg: figLogK, cap: '<b>Figure 2.</b> Each 5.7 kJ/mol of \u0394G\u00b0 corresponds to a factor of 10 in K at 25 \u00b0C. A modest \u0394G\u00b0 of \u221220 kJ/mol already gives K = 3 \u00d7 10<sup>3</sup>.' },
      { t: 'h', x: 'Away from standard conditions' },
      { t: 'eq', x: '\u0394G = \u0394G\u00b0 + RT ln Q = RT ln (Q / K)' },
      { t: 'p', x: `\u0394G tells you what happens <i>now</i>. If Q &lt; K then \u0394G &lt; 0 and the reaction goes forward; if Q &gt; K, \u0394G &gt; 0 and it goes backward; at Q = K, \u0394G = 0 and the system is at equilibrium. This is the same Q-versus-K argument you used earlier, now with a number attached: the further Q is from K, the larger the driving force.` },
      { t: 'call', k: 'Watch out', x: '\u0394G\u00b0 is not \u0394G. A reaction with \u0394G\u00b0 &gt; 0 can still go forward if Q is small enough (that is how a poor reagent is driven to completion by removing a product). Also, keep units straight: \u0394H and \u0394G in kJ/mol, \u0394S in J/mol\u00b7K.' },
      { t: 'call', k: 'Key idea', x: '\u0394G = \u0394H \u2212 T\u0394S sets spontaneity; \u0394G\u00b0 = \u2212RT ln K ties it to equilibrium; \u0394G = RT ln(Q/K) gives the direction from where you are now.' }
    ],
    ex: [
      { q: 'A reaction has \u0394G\u00b0 = \u221220.0 kJ/mol at 25 \u00b0C. What is K?', steps: ['K = exp(20,000/(8.314 \u00d7 298.15)) = exp(8.07).'], a: 'K = 3.2 \u00d7 10<sup>3</sup>' },
      { q: 'A reaction has \u0394H = \u221292 kJ/mol and \u0394S = \u2212199 J/mol\u00b7K (like N<sub>2</sub> + 3H<sub>2</sub> \u2192 2NH<sub>3</sub> per two moles of ammonia). At what T does the sign of \u0394G change?', steps: ['Both negative: spontaneous at low T.', 'T = \u0394H/\u0394S = (\u221292,000)/(\u2212199) = 462 K.'], a: 'about 462 K; spontaneous below this (at standard conditions).' },
      { q: 'For a reaction with K = 1.0 \u00d7 10<sup>6</sup>, what is \u0394G\u00b0 at 25 \u00b0C? Is \u0394G positive or negative when Q = 100?', steps: ['\u0394G\u00b0 = \u22125.708 \u00d7 log(10<sup>6</sup>) = \u221234.2 kJ/mol.', 'Q = 100 &lt; K, so \u0394G &lt; 0.'], a: '\u0394G\u00b0 = \u221234.2 kJ/mol; \u0394G is negative (goes forward).' }
    ],
    mistakes: ['Using \u0394G\u00b0 to decide the direction when Q is not 1.', 'Mixing kJ and J when computing T\u0394S.', 'Using \u2212RT ln K with K for a different reaction direction or stoichiometry.', 'Equating "spontaneous" with "fast".', 'Forgetting that T must be in kelvin.'],
    check: [
      { q: 'Under what sign conditions is a reaction spontaneous at all temperatures?', a: '\u0394H &lt; 0 and \u0394S &gt; 0.' },
      { q: 'What is the relation between \u0394G\u00b0 and K?', a: '\u0394G\u00b0 = \u2212RT ln K (K &gt; 1 when \u0394G\u00b0 is negative).' },
      { q: 'What is \u0394G at equilibrium?', a: 'Zero (Q = K).' }
    ],
    src: [OS, HA, BF]
  };

  /* ---------- galvanic cells ---------- */
  const figCell = (() => {
    const w = 640, h = 310; let s = F.defs;
    // beakers
    s += F.R(60, 140, 150, 110, { f: F.CARD, c: F.INK, w: 2, r: 6 }) + F.R(430, 140, 150, 110, { f: F.CARD, c: F.INK, w: 2, r: 6 });
    s += F.R(62, 170, 146, 78, { f: 'var(--soft)', c: 'none', w: 0, r: 4 }) + F.R(432, 170, 146, 78, { f: 'var(--soft)', c: 'none', w: 0, r: 4 });
    // electrodes
    s += F.R(110, 100, 26, 124, { f: F.MUT, c: F.INK, w: 1.5, r: 2 }) + F.R(480, 100, 26, 124, { f: F.ACC2, c: F.INK, w: 1.5, r: 2 });
    s += F.T(123, 212, 'Zn', { s: 13, w: 700, f: '#fff' }) + F.T(493, 212, 'Cu', { s: 13, w: 700, f: '#fff' });
    s += F.T(135, 266, 'ZnSO\u2084(aq)', { s: 12, f: F.MUT }) + F.T(505, 266, 'CuSO\u2084(aq)', { s: 12, f: F.MUT });
    // wire & voltmeter
    s += `<path d="M123 100 V50 H280 M360 50 H493 V100" fill="none" stroke="${F.INK}" stroke-width="2.4"/>`;
    s += `<circle cx="320" cy="50" r="30" fill="${F.CARD}" stroke="${F.INK}" stroke-width="2"/>` + F.T(320, 56, 'V', { s: 20, w: 700 }) + F.T(320, 14, '1.10 V (standard)', { s: 12, w: 700 });
    // electron arrow
    s += `<path d="M165 40 H235" stroke="${F.ACC}" stroke-width="2.6" fill="none"/><path d="M235 40 l-9 -6 v12 z" fill="${F.ACC}"/>` + F.T(200, 30, 'e\u207b', { s: 13, w: 700, f: F.ACC });
    // salt bridge
    s += `<path d="M190 190 V120 H450 V190" fill="none" stroke="${F.INK}" stroke-width="9" stroke-linecap="round" opacity="0.18"/><path d="M190 190 V120 H450 V190" fill="none" stroke="${F.INK}" stroke-width="1.4"/>`;
    s += F.T(320, 112, 'salt bridge (KNO\u2083)', { s: 12, f: F.MUT });
    s += F.T(135, 284, 'ANODE (\u2212): oxidation', { s: 12, w: 700, f: F.MUT }) + F.T(135, 300, 'Zn \u2192 Zn\u00b2\u207a + 2e\u207b', { s: 12, w: 700 }) + F.T(505, 284, 'CATHODE (+): reduction', { s: 12, w: 700, f: F.ACC2 }) + F.T(505, 300, 'Cu\u00b2\u207a + 2e\u207b \u2192 Cu', { s: 12, w: 700 });
    s += F.T(320, 200, 'anions \u2192 anode side', { s: 11, f: F.MUT }) + F.T(320, 216, 'cations \u2192 cathode side', { s: 11, f: F.MUT });
    return F.svg(w, h, s, 'Daniell galvanic cell: a zinc electrode in zinc sulfate on the left is the anode where zinc is oxidized, a copper electrode in copper sulfate on the right is the cathode where copper ions are reduced, a salt bridge connects the two beakers, and electrons flow through the wire and voltmeter from zinc to copper giving 1.10 volts');
  })();
  const figLadder = (() => {
    const w = 640, h = 210, x0 = 30, x1 = 610, lo = -3.2, hi = 3.0, X = e => x0 + (x1 - x0) * (e - lo) / (hi - lo);
    let s = F.L(x0, 110, x1, 110, { c: F.INK, w: 2 });
    for (let e = -3; e <= 3; e += 1) s += F.L(X(e), 106, X(e), 114, { c: F.INK, w: 1.2 }) + F.T(X(e), 130, (e > 0 ? '+' : '') + e + ' V', { s: 11, f: F.MUT });
    const items = [['Li\u207a/Li', -3.04, 0], ['Zn\u00b2\u207a/Zn', -0.76, 1], ['Fe\u00b2\u207a/Fe', -0.44, 2], ['2H\u207a/H\u2082', 0.0, 0], ['Cu\u00b2\u207a/Cu', 0.34, 1], ['Ag\u207a/Ag', 0.80, 2], ['Cl\u2082/Cl\u207b', 1.36, 0], ['F\u2082/F\u207b', 2.87, 1]];
    items.forEach(([n, e, lev]) => {
      const x = X(e), y = 110 - 24 - lev * 22;
      s += F.L(x, 110, x, y + 6, { c: F.MUT, w: 1 }) + `<circle cx="${x}" cy="110" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(x, y, n + ' ' + (e > 0 ? '+' : e < 0 ? '\u2212' : '') + Math.abs(e).toFixed(2), { s: 11.5, w: 700 });
    });
    s += F.T(x0, 170, '\u2190 weaker oxidizing agent (hard to reduce)', { s: 12, a: 'start', f: F.MUT }) + F.T(x1, 170, 'stronger oxidizing agent (easy to reduce) \u2192', { s: 12, a: 'end', f: F.MUT }) + F.T(320, 192, 'standard reduction potential E\u00b0 (V vs. standard hydrogen electrode)', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Scale of standard reduction potentials from lithium at minus 3.04 volts through zinc, iron, hydrogen, copper and silver to chlorine at plus 1.36 and fluorine at plus 2.87 volts');
  })();
  LT['a6.gc'] = {
    title: 'Galvanic cells and standard potentials',
    lead: 'A galvanic (voltaic) cell turns the free energy of a redox reaction into electrical work. It does this by separating the two halves of the reaction so that electrons must travel through an external wire. The voltage of that cell is a direct measure of how strongly the reaction is driven, and so it connects directly to \u0394G and K.',
    goals: ['Identify the anode, cathode and direction of electron and ion flow.', 'Write cell notation and half-reactions.', 'Calculate E\u00b0<sub>cell</sub> from standard reduction potentials.', 'Relate E\u00b0 to \u0394G\u00b0 and K.'],
    body: [
      { t: 'h', x: 'Splitting a redox reaction' },
      { t: 'p', x: `A redox reaction like Zn + Cu<sup>2+</sup> \u2192 Zn<sup>2+</sup> + Cu transfers electrons directly when zinc is dipped in copper sulfate. In a galvanic cell the two <b>half-reactions</b> take place in separate compartments linked by a wire (for electrons) and a <b>salt bridge</b> (for ions), so the electron transfer is forced through the external circuit, where it can do work.${c(1)}` },
      { t: 'fig', svg: figCell, cap: '<b>Figure 1.</b> The Daniell cell. Oxidation occurs at the <b>anode</b> (Zn), electrons flow through the wire to the <b>cathode</b> (Cu), where reduction occurs. The salt bridge supplies counter-ions so that charge does not build up.' },
      { t: 'ul', items: [
        '<b>Anode</b>: oxidation (an ox); electrons leave. In a galvanic cell it is the negative electrode.',
        '<b>Cathode</b>: reduction (red cat); electrons arrive. It is the positive electrode in a galvanic cell.',
        'Electrons flow anode \u2192 cathode through the wire. In the solution, anions migrate toward the anode and cations toward the cathode.',
        'Cell notation lists the anode on the left: Zn(s) | Zn<sup>2+</sup>(aq) || Cu<sup>2+</sup>(aq) | Cu(s), with | a phase boundary and || the salt bridge.'] },
      { t: 'h', x: 'Standard reduction potentials' },
      { t: 'p', x: `Each half-reaction has a <b>standard reduction potential</b> E\u00b0 (volts, with 1 M concentrations or 1 bar gas) measured against the <b>standard hydrogen electrode</b>, 2H<sup>+</sup> + 2e<sup>\u2212</sup> \u21cc H<sub>2</sub>, which is defined as 0 V.${c(2)} The more positive E\u00b0, the more readily the species is reduced (the stronger the oxidizing agent).` },
      { t: 'fig', svg: figLadder, cap: '<b>Figure 2.</b> A few standard reduction potentials. The reduced form of a couple on the left (for example Zn) will reduce the oxidized form of any couple to its right (for example Cu\u00b2\u207a).' },
      { t: 'eq', x: 'E\u00b0cell = E\u00b0cathode \u2212 E\u00b0anode        (both as reduction potentials)' },
      { t: 'p', x: `Do <b>not</b> multiply E\u00b0 by the stoichiometric coefficients: potential is an intensive property (it is energy per charge). For the Daniell cell: E\u00b0<sub>cell</sub> = (+0.340) \u2212 (\u22120.763) = +1.103 V. A positive E\u00b0<sub>cell</sub> means a spontaneous cell reaction under standard conditions.` },
      { t: 'h', x: 'Voltage, free energy and K' },
      { t: 'eq', x: '\u0394G\u00b0 = \u2212nFE\u00b0          log K = nE\u00b0 / 0.05916 (25 \u00b0C)          F = 96,485 C/mol' },
      { t: 'p', x: `Here n is the number of electrons transferred in the balanced equation. For the Daniell cell (n = 2): \u0394G\u00b0 = \u22122(96,485)(1.103) = \u2212212.8 kJ/mol and log K = 2(1.103)/0.05916 = 37.3, so K = 2 \u00d7 10<sup>37</sup>: the reaction goes essentially to completion.${c(3)} The voltage is the electrical-work form of the free energy: each coulomb that passes through a potential difference E does E joules of work.` },
      { t: 'call', k: 'Watch out', x: 'Always use <i>reduction</i> potentials from the table for both halves, and subtract: E\u00b0<sub>cell</sub> = E\u00b0<sub>cathode</sub> \u2212 E\u00b0<sub>anode</sub>. When you reverse a half-reaction to make the anode, do not change the sign of the table value before subtracting; the subtraction already does it.' },
      { t: 'call', k: 'Key idea', x: 'Anode = oxidation, cathode = reduction. E\u00b0<sub>cell</sub> = E\u00b0<sub>cathode</sub> \u2212 E\u00b0<sub>anode</sub>; positive means spontaneous. \u0394G\u00b0 = \u2212nFE\u00b0 and log K = nE\u00b0/0.05916.' }
    ],
    ex: [
      { q: 'Calculate E\u00b0<sub>cell</sub> for a cell using Ag<sup>+</sup>/Ag (+0.800 V) and Cu<sup>2+</sup>/Cu (+0.340 V). Which is the cathode?', steps: ['The more positive potential is reduced: Ag<sup>+</sup> is the cathode.', 'E\u00b0<sub>cell</sub> = 0.800 \u2212 0.340.'], a: '+0.460 V; silver is the cathode, copper the anode.' },
      { q: 'What is \u0394G\u00b0 for 2Ag<sup>+</sup> + Cu \u2192 2Ag + Cu<sup>2+</sup>?', steps: ['n = 2; E\u00b0 = 0.460 V.', '\u0394G\u00b0 = \u22122(96,485)(0.460) = \u221288.8 kJ/mol.'], a: '\u221288.8 kJ/mol' },
      { q: 'What is K for the cell in example 1?', steps: ['n = 2 (2Ag<sup>+</sup> + Cu \u2192 2Ag + Cu<sup>2+</sup>).', 'log K = nE\u00b0/0.05916 = 2(0.460)/0.05916 = 15.55.'], a: 'K = 3.6 \u00d7 10<sup>15</sup>' }
    ],
    mistakes: ['Multiplying E\u00b0 by the coefficients when balancing electrons.', 'Subtracting in the wrong order (cathode minus anode).', 'Mixing up which electrode is positive (galvanic cell: cathode is +).', 'Forgetting that a negative E\u00b0<sub>cell</sub> means the reverse reaction is the spontaneous one.', 'Using the wrong n in \u0394G\u00b0 = \u2212nFE\u00b0 or log K.'],
    check: [
      { q: 'What is the purpose of a salt bridge?', a: 'It completes the circuit by letting ions migrate, keeping each half-cell electrically neutral.' },
      { q: 'In which direction do electrons flow in the external wire of a galvanic cell?', a: 'From the anode to the cathode.' },
      { q: 'Is a reaction with E\u00b0<sub>cell</sub> = +0.46 V spontaneous?', a: 'Yes (\u0394G\u00b0 &lt; 0, K &gt; 1).' }
    ],
    src: [HA, SK, CR, OS]
  };

  /* ---------- Nernst ---------- */
  const figNQ = F.plot({
    w: 640, h: 280, x: [-6, 6, 2], y: [0.9, 1.3, 0.1], xf: v => v, yf: v => v.toFixed(2), xl: 'log Q  (Q = [Zn\u00b2\u207a] / [Cu\u00b2\u207a])', yl: 'E (V)',
    curves: [{ f: x => 1.103 - 0.02958 * x, c: F.ACC, w: 3 }],
    extra: (X, Y) => `<circle cx="${X(0)}" cy="${Y(1.103)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(0.2), Y(1.103) - 14, 'Q = 1: E = E\u00b0 = 1.103 V', { s: 12, a: 'start', w: 700 }) + `<circle cx="${X(-2)}" cy="${Y(1.162)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(-2) - 8, Y(1.162) + 22, 'Q = 0.010: E = 1.162 V', { s: 12, a: 'end', w: 700 }) + F.T(X(-5.8), Y(0.98), 'slope = \u22120.0296 V per decade (n = 2)', { s: 12, a: 'start', f: F.MUT }),
    label: 'Cell potential of the zinc copper cell against the logarithm of the reaction quotient: a straight line from 1.103 volts at Q equal to 1 with slope minus 29.6 millivolts per decade of Q'
  });
  const figpH = F.plot({
    w: 640, h: 270, x: [0, 14, 2], y: [-500, 500, 250], xf: v => v, yf: v => v, xl: 'pH', yl: 'electrode potential (mV)',
    curves: [{ f: p => 59.16 * (7 - p), c: F.ACC, w: 3 }],
    extra: (X, Y) => F.L(X(0), Y(0), X(14), Y(0), { c: F.MUT, w: 1, d: '5 4' }) + [4, 7, 10].map(p => `<circle cx="${X(p)}" cy="${Y(59.16 * (7 - p))}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>`).join('') + F.T(X(4) + 8, Y(177.5) - 10, 'pH 4 buffer: +177 mV', { s: 12, a: 'start', w: 700 }) + F.T(X(7) + 8, Y(0) - 10, 'pH 7: 0 mV', { s: 12, a: 'start', w: 700 }) + F.T(X(10) - 10, Y(-177.5) + 4, 'pH 10: \u2212177 mV', { s: 12, a: 'end', w: 700 }) + F.T(X(13.8), Y(340), '59.16 mV per pH unit', { s: 12, a: 'end', f: F.MUT }),
    label: 'Idealized glass electrode response: potential falls linearly by 59.16 millivolts per pH unit, passing through 0 mV at pH 7, plus 177 mV at pH 4 and minus 177 mV at pH 10'
  });
  LT['a6.ne'] = {
    title: 'The Nernst equation',
    lead: 'Standard potentials describe 1 M solutions. Real solutions are never exactly 1 M, and the cell voltage shifts with the concentrations. The Nernst equation says how: it is \u0394G = \u0394G\u00b0 + RT ln Q rewritten in volts. It is also the equation behind every pH electrode and ion-selective electrode.',
    goals: ['Use the Nernst equation to find E for non-standard concentrations.', 'Relate E = 0 to equilibrium and to K.', 'Explain concentration cells.', 'Understand the 59 mV per decade response of potentiometric electrodes.'],
    body: [
      { t: 'h', x: 'From \u0394G to E' },
      { t: 'p', x: `Divide \u0394G = \u0394G\u00b0 + RT ln Q by \u2212nF (using \u0394G = \u2212nFE):${c(1)}` },
      { t: 'eq', x: 'E = E\u00b0 \u2212 (RT / nF) ln Q = E\u00b0 \u2212 (0.05916 / n) log Q        (25 \u00b0C)' },
      { t: 'p', x: `Q is the reaction quotient written for the cell reaction, with pure solids and liquids omitted. If Q &lt; 1 (more reactants than standard), E is greater than E\u00b0: the cell is more strongly driven. If Q &gt; 1, E falls. The factor 0.05916/n is the change in E per tenfold change in Q: 59.16 mV for n = 1, 29.58 mV for n = 2.` },
      { t: 'fig', svg: figNQ, cap: '<b>Figure 1.</b> The Daniell cell, Zn + Cu<sup>2+</sup> \u2192 Zn<sup>2+</sup> + Cu. As zinc ions build up (Q grows) the voltage falls linearly in log Q.' },
      { t: 'p', x: `<b>Example.</b> [Zn<sup>2+</sup>] = 0.010 M and [Cu<sup>2+</sup>] = 1.0 M: Q = 0.010 and E = 1.103 \u2212 (0.05916/2) log(0.010) = 1.103 + 0.0592 = 1.162 V.` },
      { t: 'h', x: 'When the cell is dead: E = 0' },
      { t: 'p', x: `As a cell discharges, Q rises until Q = K, at which point E = 0 (no driving force, no current: the battery is flat). Substituting E = 0 and Q = K gives E\u00b0 = (0.05916/n) log K, which is the same relation we derived from \u0394G\u00b0. Voltage, free energy and K are three expressions of one idea.${c(2)}` },
      { t: 'h', x: 'Concentration cells' },
      { t: 'p', x: `Even the same half-reaction on both sides can make a cell, if the concentrations differ. For two copper electrodes in 1.0 M and 0.0010 M Cu<sup>2+</sup>: E\u00b0 = 0 and E = 0 \u2212 (0.05916/2) log(0.0010/1.0) = +0.0887 V. The electrons flow so as to even out the concentrations (the dilute side is the anode, where copper dissolves). Concentration cells are the basis of biological membrane potentials and of potentiometric sensors.` },
      { t: 'h', x: 'Potentiometric electrodes' },
      { t: 'p', x: `A potentiometric sensor measures the voltage of a cell with a very small current so that the concentration is not changed. The <b>glass pH electrode</b> develops a potential across a thin glass membrane that depends on the H<sup>+</sup> activity on the two sides:${c(3)}` },
      { t: 'eq', x: 'E = K \u2212 0.05916 pH   (at 25 \u00b0C)' },
      { t: 'fig', svg: figpH, cap: '<b>Figure 2.</b> An idealized glass-electrode response. The constant K varies from electrode to electrode, so the meter is calibrated with two or three buffers (such as pH 4, 7, 10); a real electrode has a slope slightly below 59.16 mV/pH, which the calibration finds.' },
      { t: 'p', x: `<b>Ion-selective electrodes</b> follow the same law, with the slope 0.05916/z for an ion of charge z: a divalent ion changes E by 29.6 mV per tenfold change in activity. They respond to <i>activity</i>, not concentration, so an ionic strength adjustment buffer (ISAB) is added to standards and samples.` },
      { t: 'call', k: 'Watch out', x: 'Log is base 10: E = E\u00b0 \u2212 (0.05916/n) log Q, or E = E\u00b0 \u2212 (RT/nF) ln Q. Mixing ln with 0.05916 gives the wrong number. Also remember that the 0.05916 holds only at 25 \u00b0C.' },
      { t: 'call', k: 'Key idea', x: 'E = E\u00b0 \u2212 (0.05916/n) log Q. E falls as Q rises and is zero at equilibrium. Potentiometric sensors exploit the same log-concentration dependence: 59 mV per decade for n = 1.' },
      { t: 'call', k: 'In practice', x: 'A pH electrode is a Nernst-equation device. Its potential changes by 59.2 mV for each pH unit at 25 \u00b0C (the slope 0.05916/n with n = 1), which is why a meter is calibrated with two buffers and why a worn electrode shows a slope noticeably below 59 mV per pH unit.' }
    ],
    ex: [
      { q: 'A Zn|Cu cell has [Zn<sup>2+</sup>] = 1.00 M and [Cu<sup>2+</sup>] = 0.0100 M. Find E (E\u00b0 = 1.103 V).', steps: ['Q = 1.00/0.0100 = 100; log Q = 2.', 'E = 1.103 \u2212 0.02958 \u00d7 2.'], a: 'E = 1.044 V' },
      { q: 'What is E for Fe<sup>3+</sup> + e<sup>\u2212</sup> \u21cc Fe<sup>2+</sup> (E\u00b0 = 0.771 V) when [Fe<sup>3+</sup>]/[Fe<sup>2+</sup>] = 10?', steps: ['Reduction half-reaction: Q = [Fe<sup>2+</sup>]/[Fe<sup>3+</sup>] = 0.1; log Q = \u22121.', 'E = 0.771 \u2212 0.05916(\u22121).'], a: 'E = 0.830 V' },
      { q: 'A pH electrode reads +100 mV in a buffer at pH 7.00 and \u221215 mV in an unknown, with a slope of 59.16 mV/pH. What is the unknown\u2019s pH?', steps: ['The potential falls with pH: \u0394E = \u2212115 mV.', '\u0394pH = 115/59.16 = 1.94.'], a: 'pH = 7.00 + 1.94 = 8.94' }
    ],
    mistakes: ['Using ln with 0.05916 (or log with RT/nF).', 'Putting products and reactants upside down in Q.', 'Forgetting to use n for the whole balanced equation.', 'Using the Nernst equation at temperatures other than 25 \u00b0C with 0.05916.', 'Treating concentration as activity in a high-ionic-strength solution.'],
    check: [
      { q: 'What is E when a cell reaches equilibrium?', a: 'Zero (Q = K).' },
      { q: 'By how much does E change for a tenfold change in Q when n = 2?', a: 'By 29.6 mV.' },
      { q: 'Why is a pH meter calibrated with buffers?', a: 'The constant K in E = K \u2212 0.05916 pH differs between electrodes and changes with age, and the real slope may be slightly different from ideal.' }
    ],
    src: [HA, OS, SK, BF]
  };

  /* ---------- electrolysis ---------- */
  const figElec = (() => {
    const w = 640, h = 270; let s = F.defs;
    s += F.R(70, 140, 500, 110, { f: F.CARD, c: F.INK, w: 2, r: 6 }) + F.R(72, 168, 496, 80, { f: 'var(--soft)', c: 'none', w: 0, r: 4 });
    s += F.R(240, 96, 24, 130, { f: F.MUT, c: F.INK, w: 1.5, r: 2 }) + F.R(376, 96, 24, 130, { f: F.ACC2, c: F.INK, w: 1.5, r: 2 });
    s += F.T(252, 214, 'Pt', { s: 13, w: 700, f: '#fff' }) + F.T(388, 214, 'Pt', { s: 13, w: 700, f: '#fff' });
    s += `<path d="M252 96 V44 H290 M350 44 H388 V96" fill="none" stroke="${F.INK}" stroke-width="2.4"/>`;
    s += F.L(290, 36, 290, 52, { c: F.INK, w: 3 }) + F.L(310, 28, 310, 60, { c: F.INK, w: 3 }) + F.L(330, 36, 330, 52, { c: F.INK, w: 3 }) + F.L(350, 28, 350, 60, { c: F.INK, w: 3 }) + F.T(284, 24, '\u2212', { s: 16, w: 700, a: 'end' }) + F.T(356, 24, '+', { s: 14, w: 700, a: 'start' });
    s += F.T(320, 80, 'power supply', { s: 12, f: F.MUT });
    s += F.T(230, 122, '\u2212 CATHODE', { s: 12, w: 700, f: F.MUT, a: 'end' }) + F.T(410, 122, '+ ANODE', { s: 12, w: 700, f: F.ACC2, a: 'start' });
    s += F.T(230, 190, 'reduction:', { s: 11.5, f: F.MUT, a: 'end' }) + F.T(230, 206, 'Cu\u00b2\u207a + 2e\u207b \u2192 Cu', { s: 12, w: 700, a: 'end' }) + F.T(410, 190, 'oxidation:', { s: 11.5, f: F.MUT, a: 'start' }) + F.T(410, 206, '2H\u2082O \u2192 O\u2082 + 4H\u207a + 4e\u207b', { s: 12, w: 700, a: 'start' });
    s += F.T(320, 238, 'CuSO\u2084(aq)', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Electrolytic cell: a power supply forces current through two platinum electrodes in copper sulfate solution; copper ions are reduced and deposited at the negative cathode, and water is oxidized to oxygen at the positive anode');
  })();
  const figMass = F.plot({
    w: 640, h: 270, x: [0, 60, 10], y: [0, 2.5, 0.5], xf: v => v, yf: v => v.toFixed(1), xl: 'time (min) at a constant 2.00 A', yl: 'mass of copper deposited (g)',
    curves: [{ f: t => 0.039516 * t, c: F.ACC, w: 3 }],
    extra: (X, Y) => `<circle cx="${X(30)}" cy="${Y(1.1855)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.L(X(30), Y(0), X(30), Y(1.1855), { c: F.INK, w: 1.2, d: '5 4' }) + F.L(X(0), Y(1.1855), X(30), Y(1.1855), { c: F.INK, w: 1.2, d: '5 4' }) + F.T(X(31), Y(1.1855) + 20, '30.0 min: 3,600 C \u2192 1.186 g', { s: 12, a: 'start', w: 700 }) + F.T(X(2), Y(2.2), 'slope = I M / (nF) = 0.0395 g/min', { s: 12, a: 'start', f: F.MUT }),
    label: 'Mass of copper deposited against time at 2.00 amperes: a straight line with slope 0.0395 grams per minute, giving 1.186 grams after 30 minutes'
  });
  LT['a6.el'] = {
    title: 'Electrolysis',
    lead: 'A galvanic cell lets a spontaneous reaction produce current. An electrolytic cell does the reverse: an outside power supply forces current through a solution and drives a reaction that would not go on its own. In analytical chemistry that is used to plate out a metal and weigh it (electrogravimetry), to count electrons (coulometry), and, industrially, to make metals and chlorine.',
    goals: ['Contrast galvanic and electrolytic cells.', 'Use Faraday\u2019s law to relate charge, moles of electrons and mass.', 'Estimate the voltage needed for electrolysis, including overpotential.', 'Explain how electrogravimetry and coulometry are used for analysis.'],
    body: [
      { t: 'h', x: 'Galvanic versus electrolytic' },
      { t: 'tbl', head: ['', 'Galvanic cell', 'Electrolytic cell'], rows: [
        ['energy', 'releases free energy; produces current', 'needs energy; consumes current from an external source'],
        ['reaction', 'spontaneous (E<sub>cell</sub> &gt; 0)', 'driven against \u0394G &gt; 0 (E<sub>cell</sub> &lt; 0)'],
        ['cathode (reduction)', 'positive electrode', 'negative electrode'],
        ['anode (oxidation)', 'negative electrode', 'positive electrode'],
        ['same in both', 'reduction at the cathode, oxidation at the anode', 'reduction at the cathode, oxidation at the anode']] },
      { t: 'fig', svg: figElec, cap: '<b>Figure 1.</b> Electrolysis of copper sulfate. The negative electrode attracts Cu<sup>2+</sup> (reduction, the cathode); water is oxidized at the positive anode. Note that the electrode signs are the opposite of a galvanic cell, but the definitions (oxidation at the anode, reduction at the cathode) are the same.' },
      { t: 'h', x: "Faraday's law" },
      { t: 'p', x: `The amount of chemical change is proportional to the charge passed. If a constant current I (amperes = coulombs/second) flows for a time t (s), the charge is Q = It, and each mole of electrons carries F = 96,485 C:${c(1)}` },
      { t: 'eq', x: 'mol e\u207b = I t / F          mol of substance = I t / (n F)          mass = (I t / nF) \u00d7 M' },
      { t: 'p', x: `<b>Example.</b> Copper plated from Cu<sup>2+</sup> (n = 2) at 2.00 A for 30.0 min: Q = 2.00 \u00d7 1800 = 3,600 C; mol e<sup>\u2212</sup> = 3,600/96,485 = 0.0373; mol Cu = 0.0373/2 = 0.01866; mass = 0.01866 \u00d7 63.55 g/mol = 1.186 g.` },
      { t: 'fig', svg: figMass, cap: '<b>Figure 2.</b> Mass deposited is proportional to current and time. If the current efficiency is below 100% (some of the charge goes to a side reaction such as H<sub>2</sub> evolution), the mass is correspondingly less.' },
      { t: 'h', x: 'How much voltage?' },
      { t: 'p', x: `The minimum voltage is the reverse of the cell\u2019s own potential. For Cu<sup>2+</sup> reduced at the cathode (E = +0.34 V) while water is oxidized at the anode (E\u00b0 for O<sub>2</sub>/H<sub>2</sub>O = +1.23 V at pH 0), the thermodynamic minimum is 0.34 \u2212 1.23 = \u22120.89 V, so you must apply at least +0.89 V. In practice more is needed to overcome the solution resistance (the <i>IR drop</i>) and the <b>overpotential</b>, the extra voltage some electrode reactions (especially gas evolution) require because they are slow.${c(2)}` },
      { t: 'h', x: 'Using electrolysis for analysis' },
      { t: 'ul', items: [
        '<b>Electrogravimetry:</b> deposit the analyte as a metal on a weighed electrode and weigh the gain (copper in an alloy, for example). The analyte is deposited quantitatively when its concentration falls to about 10<sup>\u22126</sup> of its original value; a controlled cathode potential allows selective deposition (Cu at +0.34 V is deposited before Ni at \u22120.26 V).',
        '<b>Coulometry:</b> measure the <i>charge</i> instead of a mass. The amount of analyte is Q/(nF); no calibration curve is needed, only accurate current and time, which is why coulometry is a primary method. <b>Controlled-potential coulometry</b> electrolyzes the analyte completely; <b>coulometric titration</b> generates a titrant electrochemically at constant current (for example electrogenerated I<sub>2</sub> for the Karl Fischer titration of water).',
        'Current efficiency must be 100%: all the charge must go to the intended reaction.'] },
      { t: 'p', x: `<b>Karl Fischer example.</b> A coulometric Karl Fischer titration generates I<sub>2</sub> from I<sup>\u2212</sup>, and each mole of water consumes one mole of I<sub>2</sub> (2 mol e<sup>\u2212</sup>). If it takes 19.3 C to reach the end point, mol H<sub>2</sub>O = 19.3/(2 \u00d7 96,485) = 1.00 \u00d7 10<sup>\u22124</sup> mol = 1.80 mg of water.${c(3)}` },
      { t: 'call', k: 'Watch out', x: 'Convert time to seconds, and use the n for the specific half-reaction (Cu<sup>2+</sup> \u2192 Cu is 2, Ag<sup>+</sup> \u2192 Ag is 1). Current in mA must be converted to A.' },
      { t: 'call', k: 'Key idea', x: 'Electrolysis forces a non-spontaneous reaction with an external source. Faraday\u2019s law: mol = It/(nF). Coulometry measures analyte by charge, with no calibration needed.' }
    ],
    ex: [
      { q: 'How long does it take to deposit 1.00 g of silver from AgNO<sub>3</sub> at 0.500 A?', steps: ['mol Ag = 1.00/107.87 = 9.27 \u00d7 10<sup>\u22123</sup>; n = 1.', 'Q = nF \u00d7 mol = 9.27 \u00d7 10<sup>\u22123</sup> \u00d7 96,485 = 894 C.', 't = Q/I = 894/0.500 = 1,789 s.'], a: '1,790 s (29.8 min)' },
      { q: 'How many coulombs are needed to reduce 0.0100 mol of Cr<sup>3+</sup> to Cr metal?', steps: ['n = 3 electrons per Cr.', 'Q = 0.0100 \u00d7 3 \u00d7 96,485.'], a: '2,895 C (2.89 \u00d7 10<sup>3</sup> C)' },
      { q: 'A coulometric titration at 50.0 mA for 8.00 min is needed to titrate an acid with electrogenerated OH<sup>\u2212</sup> (1 e<sup>\u2212</sup> per OH<sup>\u2212</sup>). How many moles of acid?', steps: ['Q = 0.0500 A \u00d7 480 s = 24.0 C.', 'mol = 24.0/96,485.'], a: '2.49 \u00d7 10<sup>\u22124</sup> mol' }
    ],
    mistakes: ['Leaving time in minutes in Q = It.', 'Forgetting n (electrons per ion).', 'Reversing the electrode signs for electrolytic cells and then mislabeling anode and cathode.', 'Ignoring overpotential and IR drop when estimating the voltage.', 'Assuming 100% current efficiency when side reactions occur.'],
    check: [
      { q: 'What is deposited at the cathode of an electrolytic cell?', a: 'Species that are reduced (metals from their ions, for example).' },
      { q: 'What does 1 faraday equal?', a: '96,485 C, the charge of one mole of electrons.' },
      { q: 'Why does coulometry not need a calibration curve?', a: 'The amount of analyte follows directly from the charge and Faraday\u2019s law.' }
    ],
    src: [HA, SK, HV, BF]
  };
})();
