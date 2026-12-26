/* Orgo I, Acids & Bases: textbook lessons for Learn mode (pKa, equilibrium, conjugate pairs, ARIO, Lewis acids and bases, resonance). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OSB = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 2 "Polar Covalent Bonds; Acids and Bases": Sections 2.7 to 2.11 (Brønsted-Lowry acids and bases, acid and base strength, predicting acid-base reactions from pKa, organic acids and bases, Lewis acids and bases).' };
  const OSR = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 2: Sections 2.4 to 2.6 (resonance, rules for resonance forms, drawing resonance forms).' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapter 3 (Acids and Bases) and Chapter 2 (Molecular Representations, resonance).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapter 8 (Acidity, Basicity, and pKa) and Chapter 7 (Delocalization and Conjugation).' };
  const BW = { c: 'Bordwell, F. G. Equilibrium Acidities in Dimethyl Sulfoxide Solution. Acc. Chem. Res. 1988, 21, 456-463.' };
  const CRC = { c: 'Haynes, W. M., Ed. CRC Handbook of Chemistry and Physics, 97th ed.; CRC Press: Boca Raton, 2016 (dissociation constants of organic and inorganic acids).' };

  /* horizontal dot plot that can show negative values */
  const dots = (rows, o = {}) => {
    const w = o.w || 640, rh = 27, pl = o.pl || 170, pr = 56, pt = 26, pb = 36, min = o.min, max = o.max, h = pt + pb + rows.length * rh;
    const X = v => pl + (w - pl - pr) * (v - min) / (max - min);
    let s = '';
    for (let v = Math.ceil(min / o.step) * o.step; v <= max; v += o.step) s += F.L(X(v), pt - 6, X(v), h - pb + 4, { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(v), h - pb + 20, v, { s: 11, f: F.MUT });
    if (min < 0) s += F.L(X(0), pt - 6, X(0), h - pb + 4, { c: F.MUT, w: 1.4 });
    rows.forEach((r, i) => {
      const y = pt + rh * (i + 0.5);
      s += F.T(pl - 12, y + 5, r.l, { a: 'end', s: 12.5 }) + F.L(X(Math.max(min, Math.min(0, max))), y, X(r.v), y, { c: F.MUT, w: 1.4 });
      s += `<circle cx="${X(r.v)}" cy="${y}" r="6.5" fill="${r.hi ? F.ACC2 : F.ACC}" stroke="${F.INK}" stroke-width="1.3"/>` + F.T(X(r.v) + (r.v < 0 ? -12 : 12), y + 5, String(r.v).replace('-', '\u2212'), { a: r.v < 0 ? 'end' : 'start', s: 12, w: 700 });
    });
    s += F.T(w - pr, h - 4, o.xl, { a: 'end', s: 11, f: F.MUT, i: 1 });
    return F.svg(w, h, s, o.label);
  };
  const curve = (x1, y1, cx, cy, x2, y2) => `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${F.ACC2}" stroke-width="2.2" marker-end="url(#lar)" style="color:${F.ACC2}"/>`;

  const lab = (x, y, t, o = {}) => F.T(x, y + 5, t, Object.assign({ s: 15, w: 700 }, o));

  /* ================= 1. pKa ================= */
  const figLadder = dots([
    { l: 'HI', v: -10 }, { l: 'HCl', v: -7 }, { l: 'H\u2083O\u207a (hydronium)', v: -1.7 }, { l: 'HF', v: 3.2 }, { l: 'acetic acid (CH\u2083CO\u2082H)', v: 4.8, hi: 1 },
    { l: 'ammonium (NH\u2084\u207a)', v: 9.2 }, { l: 'phenol', v: 10 }, { l: 'water', v: 15.7, hi: 1 }, { l: 'ethanol', v: 16 }, { l: 'acetone (C\u2013H next to C=O)', v: 19 },
    { l: 'ethyne (terminal alkyne C\u2013H)', v: 25 }, { l: 'ammonia (NH\u2083)', v: 38 }, { l: 'ethene (vinyl C\u2013H)', v: 44 }, { l: 'ethane (alkane C\u2013H)', v: 50 }
  ], { min: -12, max: 54, step: 10, pl: 200, xl: 'pK\u2090 (more negative = stronger acid)', label: 'Dot plot of approximate pKa values from hydroiodic acid at minus 10 to alkane C-H bonds at 50' });
  LT['acid.pka'] = {
    title: 'Acid strength and pKa',
    lead: 'Half of organic chemistry is a story about protons moving: which one leaves, who takes it, and how far the reaction goes. The pKa scale puts a single number on how willing a proton is to leave, and once you can read it you can predict a surprising amount without drawing a single mechanism.',
    goals: ['Define Ka and pKa and convert between them.', 'Rank acids by pKa and say which is stronger, by how many orders of magnitude.', 'Relate acid strength to the stability of the conjugate base.', 'Recall the benchmark pKa values you will use all year.'],
    body: [
      { t: 'h', x: 'What an acid does' },
      { t: 'p', x: `A <b>Brønsted-Lowry acid</b> donates a proton (H<sup>+</sup>); a <b>Brønsted-Lowry base</b> accepts one.${c(1)} When an acid HA is dissolved in water the proton transfer is an equilibrium:` },
      { t: 'eq', x: 'HA + H\u2082O \u21cc A\u207b + H\u2083O\u207a        K\u2090 = [A\u207b][H\u2083O\u207a] / [HA]' },
      { t: 'p', x: `A large K<sub>a</sub> means the equilibrium lies to the right: the acid gives up its proton easily. Because K<sub>a</sub> values span about sixty powers of ten, chemists use the logarithmic form instead:` },
      { t: 'eq', x: 'pK\u2090 = \u2212log K\u2090        so  K\u2090 = 10^(\u2212pK\u2090)' },
      { t: 'p', x: `The minus sign matters: <b>a smaller (or more negative) pK<sub>a</sub> means a stronger acid.</b> Every step of one pK<sub>a</sub> unit is a factor of ten in K<sub>a</sub>, so an acid with pK<sub>a</sub> 4 is 100 times stronger than one with pK<sub>a</sub> 6, and a million times stronger than one with pK<sub>a</sub> 10.` },
      { t: 'fig', svg: figLadder, cap: '<b>Figure 1.</b> A working pK<sub>a</sub> ladder. Values are approximate and vary a little between sources and solvents; the order and the rough spacing are what you need to know.' + c(4) + c(5) },
      { t: 'h', x: 'Strong acid, weak conjugate base' },
      { t: 'p', x: `When HA loses its proton it becomes its <b>conjugate base</b>, A<sup>\u2212</sup>. The two are tied together: the better A<sup>\u2212</sup> is at carrying the extra negative charge, the less it needs to take the proton back, so the more readily HA lets go. In one sentence: <b>a strong acid has a weak, stable conjugate base.</b> HCl is a strong acid because Cl<sup>\u2212</sup> is a comfortable, large, stable ion; ethane is an astonishingly weak acid because the carbanion CH<sub>3</sub>CH<sub>2</sub><sup>\u2212</sup> is a terrible place to put a negative charge.` },
      { t: 'mols', items: [{ s: 'CC(=O)O', c: 'acetic acid<br>pK<sub>a</sub> 4.8' }, { s: 'CC(=O)[O-]', c: 'acetate<br>stable, delocalized charge' }, { s: 'CCO', c: 'ethanol<br>pK<sub>a</sub> 16' }, { s: 'CC[O-]', c: 'ethoxide<br>charge stuck on one O' }], w: 150, h: 100, cap: '<b>Figure 2.</b> Two O\u2013H acids. Acetic acid is about a hundred billion times stronger than ethanol (eleven pK<sub>a</sub> units) because acetate spreads its negative charge over two oxygens while ethoxide cannot.' },
      { t: 'h', x: 'Benchmarks to memorise' },
      { t: 'tbl', head: ['Acid type', 'Approx. pK\u2090', 'Notes'], rows: [
        ['strong mineral acids (HCl, HBr, HI, H\u2082SO\u2084)', '\u221210 to \u22123', 'completely dissociated in water'],
        ['protonated alcohol, protonated carbonyl', '\u22122 to \u22126', 'the cations formed in acid catalysis'],
        ['carboxylic acid', '4 to 5', 'the strongest common O\u2013H acid apart from sulfonic acids'],
        ['ammonium (R\u2013NH\u2083\u207a)', '9 to 11', 'conjugate acid of an amine'],
        ['phenol', '10', 'stabilised by the ring'],
        ['water, alcohols', '15 to 16', 'the reference point for alkoxides'],
        ['C\u2013H next to a carbonyl', '19 to 25', 'ketones about 19, esters about 25'],
        ['terminal alkyne C\u2013H', '25', 'sp carbon holds a negative charge best'],
        ['amine N\u2013H (to make amide ion)', '35 to 38', 'needs NaNH\u2082 or LDA'],
        ['alkene and alkane C\u2013H', '44 and 50', 'essentially never deprotonated by simple bases']] },
      { t: 'call', k: 'Key idea', x: 'pK<sub>a</sub> is a stability meter in disguise. Whenever you are asked "which is more acidic?", the question underneath is "which conjugate base is more stable?" The remaining lessons in this unit are the four things that make a negative charge more stable.' },
      { t: 'call', k: 'In practice', x: 'A carboxylic acid drug with a pK<sub>a</sub> of about 4.5 is mostly ionized in blood at pH 7.4: the ratio of ionized to neutral is 10<sup>7.4 \u2212 4.5</sup>, about 800 to 1. That is why such drugs are often water-soluble in blood yet need the small neutral fraction (or a transporter) to cross membranes.' }
    ],
    ex: [
      { q: 'Which is the stronger acid, HF (pK<sub>a</sub> 3.2) or acetic acid (pK<sub>a</sub> 4.8)? By what factor?', steps: ['The lower pK<sub>a</sub> is the stronger acid, so HF is stronger.', 'Difference: 4.8 \u2212 3.2 = 1.6 pK<sub>a</sub> units.', 'Factor: 10<sup>1.6</sup> \u2248 40.'], a: 'HF, about 40 times stronger.' },
      { q: 'An acid has K<sub>a</sub> = 2.5 \u00d7 10<sup>\u22126</sup>. Find its pK<sub>a</sub> and say whether it is stronger than phenol (pK<sub>a</sub> 10).', steps: ['pK<sub>a</sub> = \u2212log(2.5 \u00d7 10<sup>\u22126</sup>) = 6 \u2212 log 2.5 = 6 \u2212 0.40 = 5.6.', '5.6 is less than 10, so the acid is stronger than phenol.'], a: 'pK<sub>a</sub> \u2248 5.6; stronger than phenol by about 10<sup>4.4</sup> (about 25,000 times).' },
      { q: 'Rank from strongest to weakest acid: ethanol, ethyne, acetic acid, ethane.', steps: ['Look up each benchmark: acetic acid 4.8, ethanol 16, ethyne 25, ethane 50.', 'Smallest pK<sub>a</sub> first.'], a: 'acetic acid > ethanol > ethyne > ethane.' }
    ],
    mistakes: ['Reading pK<sub>a</sub> backwards: bigger pK<sub>a</sub> is a <i>weaker</i> acid.', 'Comparing the wrong proton. A molecule can have several acidic hydrogens; the pK<sub>a</sub> belongs to the one that leaves (in ethanol it is the O\u2013H, not a C\u2013H).', 'Treating a pK<sub>a</sub> difference of 1 as small. It is a factor of ten.', 'Mixing up the two pK<sub>a</sub> values for water: H<sub>2</sub>O acting as an acid (giving OH<sup>\u2212</sup>) is 15.7, while H<sub>3</sub>O<sup>+</sup>, the conjugate acid of water, is about \u22121.7.'],
    check: [
      { q: 'Which has the larger K<sub>a</sub>, an acid with pK<sub>a</sub> \u22123 or one with pK<sub>a</sub> 5?', a: 'pK<sub>a</sub> \u22123, by a factor of 10<sup>8</sup>.' },
      { q: 'Why is acetic acid so much stronger than ethanol?', a: 'The acetate ion delocalizes its negative charge over two oxygens; ethoxide cannot.' },
      { q: 'Which is a stronger base, Cl<sup>\u2212</sup> or CH<sub>3</sub>CH<sub>2</sub><sup>\u2212</sup>?', a: 'The ethyl carbanion: its conjugate acid (ethane, pK<sub>a</sub> 50) is a far weaker acid than HCl.' }
    ],
    src: [OSB, KL, CL, BW, CRC]
  };

  /* ================= 2. Equilibrium ================= */
  const figEnergy = (() => {
    let s = F.defs;
    s += F.T(130, 22, 'products favoured', { s: 12, w: 700 }) + F.T(440, 22, 'reactants favoured', { s: 12, w: 700 });
    // left: reactants high, products low
    s += F.L(30, 50, 100, 50, { w: 3 }) + F.T(65, 40, 'HA + B\u207b', { s: 12 }) + F.L(160, 120, 230, 120, { w: 3 }) + F.T(195, 140, 'A\u207b + HB', { s: 12 });
    s += `<path d="M105 54 L155 116" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" fill="none" style="color:${F.INK}"/>` + F.T(60, 98, '\u0394G\u00b0 < 0', { s: 12, f: F.ACC2, w: 700 });
    s += F.T(130, 164, 'HB is the weaker acid (higher pK\u2090)', { s: 11, f: F.MUT });
    // right: reactants low, products high
    s += F.L(340, 120, 410, 120, { w: 3 }) + F.T(375, 140, 'HA + B\u207b', { s: 12 }) + F.L(470, 50, 540, 50, { w: 3 }) + F.T(505, 40, 'A\u207b + HB', { s: 12 });
    s += `<path d="M415 116 L465 54" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" fill="none" style="color:${F.INK}"/>` + F.T(560, 98, '\u0394G\u00b0 > 0', { s: 12, f: F.ACC2, w: 700, a: 'end' });
    s += F.T(440, 164, 'HB is the stronger acid (lower pK\u2090)', { s: 11, f: F.MUT });
    s += F.L(285, 30, 285, 150, { c: F.LINE, w: 1.2, d: '4 4' });
    return F.svg(600, 176, s, 'Two energy level diagrams: when the product acid is weaker than the reactant acid the products are lower in free energy and are favoured; when it is stronger the reactants are favoured');
  })();
  const figZones = (() => {
    const X = v => 30 + (v + 6) * 19.5; // -6..20
    let s = '';
    s += F.R(X(-6), 40, X(0) - X(-6), 46, { f: 'var(--soft)', c: F.INK, w: 1.2, r: 0 }) + F.T((X(-6) + X(0)) / 2, 60, 'wrong direction', { s: 12, w: 700 }) + F.T((X(-6) + X(0)) / 2, 76, 'K < 1', { s: 11, f: F.MUT });
    s += F.R(X(0), 40, X(3) - X(0), 46, { f: F.ACC2, c: F.INK, w: 1.2, r: 0 }) + F.T((X(0) + X(3)) / 2, 60, 'mixture', { s: 12, w: 700, f: '#fff' }) + F.T((X(0) + X(3)) / 2, 76, 'K 1 to 10\u00b3', { s: 10, f: '#fff' });
    s += F.R(X(3), 40, X(20) - X(3), 46, { f: F.ACC, c: F.INK, w: 1.2, r: 0 }) + F.T((X(3) + X(20)) / 2, 60, 'the base works: essentially complete', { s: 12, w: 700, f: '#fff' }) + F.T((X(3) + X(20)) / 2, 76, 'K above about 10\u00b3', { s: 11, f: '#fff' });
    for (const v of [-6, 0, 3, 10, 20]) s += F.L(X(v), 86, X(v), 94, { w: 1.4 }) + F.T(X(v), 110, v, { s: 12 });
    s += F.T(X(7), 134, '\u0394pK\u2090 = pK\u2090(conjugate acid of the base) \u2212 pK\u2090(acid being deprotonated)', { s: 12, f: F.MUT });
    return F.svg(560, 150, s, 'A scale of delta pKa from minus 6 to 20: below 0 the reaction goes the wrong way, 0 to 3 gives a mixture, above 3 it goes essentially to completion');
  })();
  LT['acid.eq'] = {
    title: 'Equilibrium: which way does the proton go?',
    lead: 'Every acid-base reaction is an equilibrium, and the pKa table tells you where it settles. This lesson turns two pKa values into an equilibrium constant, a direction, and a yes-or-no answer to the question that matters in synthesis: will this base actually deprotonate that acid?',
    goals: ['Write an acid-base reaction and identify the acid on each side.', 'Compute K<sub>eq</sub> from two pK<sub>a</sub> values and decide the favoured side.', 'Judge whether a base is strong enough to deprotonate a given acid.', 'Convert a pK<sub>a</sub> difference into \u0394G\u00b0.'],
    body: [
      { t: 'h', x: 'Every acid-base reaction has two acids' },
      { t: 'p', x: `Take acetic acid and hydroxide. The proton moves from acid to base, giving acetate and water:` },
      { t: 'eq', x: 'CH\u2083CO\u2082H + OH\u207b \u21cc CH\u2083CO\u2082\u207b + H\u2082O' },
      { t: 'p', x: `Read it from the right and the reaction is the same kind of event in reverse: water (an acid) gives a proton to acetate (a base). So each side contains one acid, and the question "which way?" is really "which of those two acids is stronger?" The proton ends up on whichever base holds it more tightly, which is the same as saying that the weaker acid is the one that accumulates. Put plainly: <b>equilibrium favours the side with the weaker acid and the weaker base.</b>${c(1)}` },
      { t: 'h', x: 'The equation' },
      { t: 'p', x: `For HA + B<sup>\u2212</sup> \u21cc A<sup>\u2212</sup> + HB, the equilibrium constant is the ratio of the two acid strengths:` },
      { t: 'eq', x: 'K\u2091q = K\u2090(HA) / K\u2090(HB) = 10^( pK\u2090(HB) \u2212 pK\u2090(HA) )' },
      { t: 'p', x: `Here HA is the acid you started with and HB is the conjugate acid of the base you added. You only need the two pK<sub>a</sub> values and one subtraction: <b>products win when the acid on the right (HB) has the larger pK<sub>a</sub>.</b>` },
      { t: 'fig', svg: figEnergy, cap: '<b>Figure 1.</b> Direction follows stability. A reaction that converts a stronger acid and stronger base into a weaker acid and weaker base is downhill in free energy.' },
      { t: 'p', x: `The same difference gives the standard free energy change, since \u0394G\u00b0 = \u2212RT ln K. At 25 \u00b0C each pK<sub>a</sub> unit is worth 5.7 kJ/mol (1.4 kcal/mol): \u0394G\u00b0 \u2248 \u22125.7 \u00d7 \u0394pK<sub>a</sub> kJ/mol.${c(2)}` },
      { t: 'h', x: 'Will the base work?' },
      { t: 'p', x: `In synthesis you usually want the deprotonation to go all the way, because a half-deprotonated mixture means a half-finished reaction. A practical rule: <b>the conjugate acid of your base should be at least about 3 pK<sub>a</sub> units weaker than the acid you want to deprotonate</b> (K of 1000 or more), and the larger the gap the better. A base whose conjugate acid is <i>stronger</i> than your substrate (negative \u0394pK<sub>a</sub>) will not deprotonate the substrate completely (K is below 1), so it is the wrong choice for a reaction that needs to go to completion.` },
      { t: 'fig', svg: figZones, cap: '<b>Figure 2.</b> The "will the base work" ruler. Subtract the pK<sub>a</sub> of the acid you are deprotonating from the pK<sub>a</sub> of the conjugate acid of the base.' },
      { t: 'tbl', head: ['Base used', 'Conjugate acid (pK\u2090)', 'Can deprotonate'], rows: [
        ['NaHCO\u2083 (bicarbonate)', 'H\u2082CO\u2083 (about 6.4)', 'carboxylic acids (CO\u2082 escapes and drives the reaction); not phenols or alcohols'],
        ['NaOH, KOH', 'H\u2082O (15.7)', 'carboxylic acids, phenols; alcohols only partly (K near 1)'],
        ['NaOEt (alkoxide)', 'ethanol (16)', 'a similar range to hydroxide'],
        ['NaNH\u2082', 'NH\u2083 (38)', 'alcohols, terminal alkynes (25), ketone \u03b1-C\u2013H'],
        ['LDA (i-Pr\u2082N\u207b Li\u207a)', 'i-Pr\u2082NH (about 36)', 'ketones, esters; kinetic enolates'],
        ['n-BuLi', 'butane (about 50)', 'nearly anything with an acidic H, including alkenes and arenes']] },
      { t: 'call', k: 'Watch out', x: 'A strong base in a protic solvent is levelled: nothing stronger than the conjugate base of the solvent can survive. That is why NaNH<sub>2</sub> is used in liquid ammonia or ether and n-BuLi in ether, THF or hexane, never in water or alcohol.' }
    ],
    ex: [
      { q: 'Acetic acid (pK<sub>a</sub> 4.8) is treated with hydroxide. Which side is favoured, and by how much?', steps: ['The base is OH<sup>\u2212</sup>; its conjugate acid is H<sub>2</sub>O, pK<sub>a</sub> 15.7.', '\u0394pK<sub>a</sub> = 15.7 \u2212 4.8 = 10.9, so K = 10<sup>10.9</sup>.', '\u0394G\u00b0 \u2248 \u22125.7 \u00d7 10.9 \u2248 \u221262 kJ/mol.'], a: 'Products (acetate and water); K \u2248 10<sup>11</sup>. The base works.' },
      { q: 'Can hydroxide deprotonate a terminal alkyne (pK<sub>a</sub> 25) to give the acetylide?', steps: ['Conjugate acid of OH<sup>\u2212</sup> is water, 15.7.', '\u0394pK<sub>a</sub> = 15.7 \u2212 25 = \u22129.3, so K = 10<sup>\u22129.3</sup>.'], a: 'No. Only about one in 10<sup>9</sup> molecules would be deprotonated; use NaNH<sub>2</sub> (conjugate acid pK<sub>a</sub> 38, K = 10<sup>13</sup>).' },
      { q: 'Predict the direction of CH<sub>3</sub>CH<sub>2</sub>OH + NaNH<sub>2</sub> \u21cc CH<sub>3</sub>CH<sub>2</sub>ONa + NH<sub>3</sub>.', steps: ['Acids: ethanol (16) on the left, ammonia (38) on the right.', 'Products contain the weaker acid (ammonia), so they are favoured.', '\u0394pK<sub>a</sub> = 38 \u2212 16 = 22.'], a: 'Strongly to the right, K = 10<sup>22</sup>.' }
    ],
    mistakes: ['Subtracting in the wrong order. Use (pK<sub>a</sub> of the acid you are <i>making</i>) \u2212 (pK<sub>a</sub> of the acid you <i>started</i> with); positive means products.', 'Using the pK<sub>a</sub> of the base itself. You need the pK<sub>a</sub> of its <i>conjugate acid</i>.', 'Expecting a 1 or 2 unit gap to be "complete". It gives a mixture; synthetic chemists want at least 3 and prefer 5 or more.', 'Forgetting the solvent can interfere (water deactivates NaNH<sub>2</sub> and Grignard reagents instantly).'],
    check: [
      { q: 'Ammonia (pK<sub>a</sub> 38) is mixed with ethoxide (conjugate acid pK<sub>a</sub> 16). Which side is favoured?', a: 'The reactants: ethanol is the stronger acid, so the proton stays on ammonia\u2019s side.' },
      { q: 'What \u0394G\u00b0 corresponds to \u0394pK<sub>a</sub> = 4 at 25 \u00b0C?', a: 'About \u221223 kJ/mol (K = 10<sup>4</sup>).' },
      { q: 'Why can\u2019t you use NaOH to make an acetylide from a terminal alkyne?', a: 'Water is a much stronger acid (15.7) than the alkyne (25), so equilibrium favours free alkyne and hydroxide.' }
    ],
    src: [OSB, CL, KL]
  };

  /* ================= 3. Conjugate pairs ================= */
  LT['acid.conj'] = {
    title: 'Conjugate acids and bases: drawing the right one',
    lead: 'Drawing a conjugate acid or base looks trivial (add or remove a proton) until the molecule has several places to do it. The real skill is choosing the right place, and that choice is the same decision that organic chemistry keeps asking: where is the most available lone pair, and where is the most acidic hydrogen?',
    goals: ['Draw the conjugate base by removing the most acidic H and placing the negative charge correctly.', 'Draw the conjugate acid by adding H<sup>+</sup> to the most basic lone pair.', 'Recognise amphoteric species such as water and alcohols.', 'Explain why amides protonate on oxygen and anilines on nitrogen.'],
    body: [
      { t: 'h', x: 'The mechanical rules' },
      { t: 'ul', items: [
        '<b>Conjugate base:</b> remove H<sup>+</sup> (the hydrogen leaves <i>without</i> its bonding electrons). The atom that carried the H keeps those two electrons as a new lone pair, so the overall charge goes down by one.',
        '<b>Conjugate acid:</b> add H<sup>+</sup> to a lone pair (or occasionally a \u03c0 bond). The lone pair becomes the new N\u2013H or O\u2013H bond and the overall charge goes up by one.',
        'The molecular formula changes by exactly one H, and the two members of a pair differ by exactly one unit of charge.'] },
      { t: 'mols', items: [{ s: 'CC(=O)O', c: 'acid' }, { s: 'CC(=O)[O-]', c: 'conjugate base' }, { s: 'CN', c: 'methylamine (base)' }, { s: 'C[NH3+]', c: 'methylammonium (its conjugate acid)' }, { s: 'O', c: 'water (acid)' }, { s: '[OH-]', c: 'hydroxide' }, { s: 'O', c: 'water (base)' }, { s: '[OH3+]', c: 'hydronium' }], w: 150, h: 95, cap: '<b>Figure 1.</b> Conjugate pairs read across: acetic acid / acetate, methylammonium / methylamine, water / hydroxide, hydronium / water. Water is <b>amphoteric</b>: it can be either member of a pair.' },
      { t: 'p', x: `Many organic functional groups are amphoteric. An alcohol R\u2013OH can lose its proton (giving an alkoxide, pK<sub>a</sub> about 16) or gain one on oxygen (giving an oxonium ion R\u2013OH<sub>2</sub><sup>+</sup>, pK<sub>a</sub> about \u22122). Which role it plays depends on what it is mixed with: a strong base pulls the proton off; a strong acid puts one on.${c(1)}` },
      { t: 'h', x: 'Choosing where to take a proton off' },
      { t: 'p', x: `With several acidic hydrogens, the base removes the one with the <b>lowest pK<sub>a</sub></b>, because that is where the resulting anion is most stable. Rank the hydrogens by type using the benchmark table: carboxylic acid O\u2013H (about 5), phenol O\u2013H (10), alcohol O\u2013H (16), \u03b1-C\u2013H next to a carbonyl (19\u201325), terminal alkyne C\u2013H (25), then everything else.` },
      { t: 'mols', items: [{ s: 'OCC(=O)O', c: 'glycolic acid<br>two O\u2013H groups' }, { s: 'OCC(=O)[O-]', c: 'removing the COOH proton (pK<sub>a</sub> about 4)', }, { s: '[O-]CC(=O)O', c: 'removing the alcohol proton (pK<sub>a</sub> about 16)' }], w: 160, h: 100, cap: '<b>Figure 2.</b> Two O\u2013H hydrogens, two possible conjugate bases. A mild base removes only the carboxylic acid proton, and the carboxylate is the one you draw.' },
      { t: 'h', x: 'Choosing where to put a proton on' },
      { t: 'p', x: `A base protonates at its <b>most available lone pair</b>, which means the lone pair that is not tied up in resonance and sits in an orbital that is not too electronegative or too s-rich. Two classic cases catch students out:` },
      { t: 'ul', items: [
        '<b>Amides protonate on oxygen, not nitrogen.</b> The nitrogen lone pair is delocalized into the C=O \u03c0 system, so it is not available; protonating on O gives a cation that keeps the resonance (Figure 3).',
        '<b>Anilines protonate on nitrogen.</b> The N lone pair is partly delocalized into the ring, which weakens it as a base (anilinium pK<sub>a</sub> about 4.6, versus about 10.6 for an alkylammonium), but the ring carbons are worse choices, so the proton still goes on N.'] },
      { t: 'mols', items: [{ s: 'CC(=O)N', c: 'acetamide' }, { s: 'CC(=[OH+])N', c: 'protonated on O<br>(correct)' }, { s: 'CC(=O)[NH3+]', c: 'protonated on N<br>(wrong: lone pair is delocalized)' }, { s: 'Nc1ccccc1', c: 'aniline' }, { s: '[NH3+]c1ccccc1', c: 'anilinium' }], w: 150, h: 100, cap: '<b>Figure 3.</b> Where protons go. The carbonyl oxygen of an amide is the basic site; the N\u2013H<sub>3</sub><sup>+</sup> structure is a high-energy species that cannot be stabilised by resonance.' },
      { t: 'call', k: 'Key idea', x: 'Acid site: the hydrogen on the atom that best stabilises a negative charge. Basic site: the lone pair that is least delocalized and least electronegative. If a lone pair is conjugated with a \u03c0 bond, it is rarely the one that picks up a proton.' }
    ],
    ex: [
      { q: 'Draw the conjugate base of ethanol and the conjugate acid of ethanol.', steps: ['Base: remove the O\u2013H proton, leave the electrons on oxygen: CH<sub>3</sub>CH<sub>2</sub>O<sup>\u2212</sup>.', 'Acid: add H<sup>+</sup> to an oxygen lone pair: CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup> (oxonium, O has three bonds and +1).'], a: 'ethoxide, CH<sub>3</sub>CH<sub>2</sub>O<sup>\u2212</sup>; and ethyloxonium, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>.' },
      { q: 'Which H of 4-hydroxybenzoic acid is removed by sodium bicarbonate (conjugate acid pK<sub>a</sub> about 6.4)?', steps: ['Two O\u2013H groups: carboxylic acid (pK<sub>a</sub> about 4.5) and phenol (about 10).', 'Bicarbonate\u2019s conjugate acid has pK<sub>a</sub> about 6.4, so it can fully deprotonate only acids with pK<sub>a</sub> a few units below that.', 'The carboxylic acid (4.5) qualifies; the phenol (10) is far above 6.4 and does not.'], a: 'The carboxylic acid proton; the phenol stays protonated.' },
      { q: 'Give the conjugate acid of pyridine and say where the proton goes.', steps: ['The nitrogen lone pair lies in the plane of the ring in an sp<sup>2</sup> orbital, not part of the aromatic \u03c0 system.', 'It is therefore free to accept H<sup>+</sup> without disturbing aromaticity.'], a: 'Pyridinium (N\u2013H<sup>+</sup>, pK<sub>a</sub> about 5.2).' }
    ],
    mistakes: ['Adding an H but forgetting to raise the charge by one (or removing one and forgetting to lower it).', 'Moving the whole H\u2013X bond instead of just H<sup>+</sup>: the electrons stay behind on X.', 'Protonating the nitrogen of an amide.', 'Putting the negative charge on the wrong atom after removing a proton. The charge belongs to the atom that lost the H, then may be delocalized.'],
    check: [
      { q: 'What is the conjugate acid of NH<sub>3</sub>? Of NH<sub>2</sub><sup>\u2212</sup>?', a: 'NH<sub>4</sub><sup>+</sup> for ammonia; NH<sub>3</sub> for amide ion.' },
      { q: 'Why does the amide N lone pair not accept a proton readily?', a: 'It is delocalized into the C=O \u03c0 bond; protonating it would destroy that resonance.' },
      { q: 'How do the formulas of a conjugate pair differ?', a: 'By exactly one H and one unit of charge.' }
    ],
    src: [OSB, KL, CL]
  };

  /* ================= 4. ARIO ================= */
  const figAtom = dots([
    { l: 'CH\u2084', v: 50 }, { l: 'NH\u2083', v: 38 }, { l: 'H\u2082O', v: 15.7 }, { l: 'HF (end of row)', v: 3.2 },
    { l: 'HF (top of column)', v: 3.2, hi: 1 }, { l: 'HCl', v: -7, hi: 1 }, { l: 'HBr', v: -9, hi: 1 }, { l: 'HI', v: -10, hi: 1 }
  ], { min: -14, max: 56, step: 10, pl: 150, xl: 'pK\u2090', label: 'Dot plot: across the second row acidity rises from CH4 at 50 through NH3 at 38 and H2O at 15.7 to HF at 3.2; down the halogens it rises from HF at 3.2 to HCl at minus 7, HBr at minus 9 and HI at minus 10' });
  const figInd = F.bars([4.8, 2.9, 1.3, 0.7], ['CH\u2083CO\u2082H', 'ClCH\u2082CO\u2082H', 'Cl\u2082CHCO\u2082H', 'Cl\u2083CCO\u2082H'], { ymax: 6, ticks: 3, dec: 1, vdec: 1, sub: ['0 Cl', '1 Cl', '2 Cl', '3 Cl'], ylabel: 'pK\u2090', hi: [3], label: 'Bar chart: pKa of acetic acid is 4.8 and falls to 2.9, 1.3 and 0.7 as one, two and three chlorines are added to the alpha carbon' });
  LT['acid.ario'] = {
    title: 'Structure and acidity: Atom, Resonance, Induction, Orbital',
    lead: 'Why is one acid stronger than another? Because its conjugate base is more stable, and there are only four ways to stabilise a negative charge. Chemists remember them by the acronym ARIO: the atom carrying the charge, resonance, induction, and the orbital the charge sits in. Learn the four and, more importantly, learn the order in which to apply them.',
    goals: ['Name the four ARIO factors and apply them in order.', 'Compare acidity across a row and down a column of the periodic table.', 'Use resonance, inductive effects and hybridization to rank related acids.', 'Explain a ranking in a sentence a grader would accept.'],
    body: [
      { t: 'p', x: `Always compare <b>conjugate bases</b>, not the acids. Remove the proton in each acid, look at where the charge now sits, and ask which anion would be happier. The four factors are listed in order of importance. Compare them in that order and stop at the first one that distinguishes the two anions.${c(1)}` },
      { t: 'h', x: 'A: the atom bearing the charge' },
      { t: 'p', x: `Two periodic trends. <b>Across a row</b>, the more electronegative atom stabilises a negative charge better, so acidity rises C\u2013H < N\u2013H < O\u2013H < F\u2013H. <b>Down a column</b>, the larger atom spreads the charge over a bigger volume (the bond is also longer and weaker), so acidity rises F\u2013H < Cl\u2013H < Br\u2013H < I\u2013H. Size beats electronegativity down a group, which is why HI is stronger than HF and why thiols (R\u2013SH, pK<sub>a</sub> about 10) are more acidic than alcohols (about 16).${c(2)}` },
      { t: 'fig', svg: figAtom, cap: '<b>Figure 1.</b> Atom effects. Across the second row (top four) acidity climbs with electronegativity; down the halogen column (bottom four) it climbs with size.' },
      { t: 'h', x: 'R: resonance delocalization' },
      { t: 'p', x: `If the negative charge can be shared over two or more atoms, the anion is much more stable. This is the single biggest lever in organic acid-base chemistry. Carboxylic acids (pK<sub>a</sub> about 5) are about eleven orders of magnitude more acidic than alcohols (about 16) for exactly this reason: carboxylate spreads its charge over two oxygens. Phenol (10) beats cyclohexanol (about 16) because phenoxide shares charge with the ring carbons. The more contributors, and the more electronegative the atoms that carry the charge, the better.` },
      { t: 'mols', items: [{ s: 'CC(=O)O', c: 'acetic acid<br>pK<sub>a</sub> 4.8' }, { s: 'Oc1ccccc1', c: 'phenol<br>pK<sub>a</sub> 10' }, { s: 'OC1CCCCC1', c: 'cyclohexanol<br>pK<sub>a</sub> about 16' }, { s: 'CCO', c: 'ethanol<br>pK<sub>a</sub> 16' }], w: 150, h: 100, cap: '<b>Figure 2.</b> Resonance ranks these four O\u2013H acids: only the first two give a conjugate base with delocalized charge.' },
      { t: 'h', x: 'I: induction' },
      { t: 'p', x: `An electronegative atom (F, Cl, O, N) pulls electron density through the \u03c3 bonds toward itself, which stabilises a nearby negative charge. The effect grows with the number of such atoms and falls off quickly with distance, fading to almost nothing after three or four bonds.` },
      { t: 'fig', svg: figInd, cap: '<b>Figure 3.</b> Each chlorine on the \u03b1-carbon pulls electrons away from the carboxylate and makes the acid stronger. Distance matters too: 2-chlorobutanoic acid has pK<sub>a</sub> about 2.8, 3-chloro about 4.1 and 4-chloro about 4.5, close to plain butanoic acid (4.8).' + c(5) },
      { t: 'h', x: 'O: the orbital holding the charge' },
      { t: 'p', x: `An orbital with more s character holds its electrons closer to the nucleus, so a lone pair in an sp orbital (50% s) is more stable than in sp<sup>2</sup> (33%) or sp<sup>3</sup> (25%). That explains the C\u2013H acidities: alkane about 50, alkene about 44, alkyne about 25.${c(3)} Orbital is the weakest of the four factors but it is the only one that distinguishes C\u2013H bonds on carbons that are otherwise similar.` },
      { t: 'tbl', head: ['Factor', 'Ask', 'More acidic when'], rows: [
        ['A: atom', 'Which atom holds the charge?', 'more electronegative (across); larger (down)'],
        ['R: resonance', 'Is the charge delocalized?', 'more contributors; charge on electronegative atoms'],
        ['I: induction', 'Are electron-withdrawing atoms nearby?', 'more, closer, more electronegative'],
        ['O: orbital', 'sp, sp\u00b2 or sp\u00b3?', 'more s character']] },
      { t: 'call', k: 'Key idea', x: 'Work down the list and stop at the first factor that clearly separates the two anions (usually Atom, then Resonance, then Induction, then Orbital). ARIO is a good default, not a law, because factors can compete: ammonia (pK<sub>a</sub> 38) is a much weaker acid than ethyne (25) even though nitrogen is more electronegative than carbon, because the sp orbital of the acetylide outweighs the atom effect. If a ranking looks wrong, check the numbers.' }
    ],
    ex: [
      { q: 'Which is more acidic, CH<sub>3</sub>OH or CH<sub>3</sub>SH?', steps: ['O and S are in the same column, so compare size (the Atom factor, down a group).', 'S is larger than O, so thiolate CH<sub>3</sub>S<sup>\u2212</sup> spreads its charge over more volume than methoxide.'], a: 'CH<sub>3</sub>SH (pK<sub>a</sub> about 10 versus 15.5).' },
      { q: 'Rank: CH<sub>3</sub>CH<sub>2</sub>OH, CH<sub>3</sub>CO<sub>2</sub>H, CF<sub>3</sub>CH<sub>2</sub>OH.', steps: ['All three lose an O\u2013H, so atom is a tie.', 'Resonance: only the carboxylate delocalizes, so acetic acid is strongest.', 'Induction: three fluorines on CF<sub>3</sub>CH<sub>2</sub>O<sup>\u2212</sup> stabilise it relative to ethoxide.'], a: 'CH<sub>3</sub>CO<sub>2</sub>H (4.8) > CF<sub>3</sub>CH<sub>2</sub>OH (about 12.4) > CH<sub>3</sub>CH<sub>2</sub>OH (16).' },
      { q: 'Which C\u2013H bond is most acidic in H\u2013C\u2261C\u2013CH=CH<sub>2</sub>?', steps: ['The molecule has an sp C\u2013H (alkyne end) and sp<sup>2</sup> C\u2013H bonds (vinyl).', 'The atom is carbon in every case, so the Orbital effect decides: more s character stabilises the carbanion.'], a: 'The terminal alkyne C\u2013H (sp carbon, pK<sub>a</sub> about 25).' }
    ],
    mistakes: ['Comparing the acids instead of the conjugate bases.', 'Jumping to induction or hybridization before checking the atom and resonance, and not sanity-checking the numbers when a ranking looks odd.', 'Believing electronegativity decides acidity down a column. Size wins, which is why HI > HF.', 'Forgetting that resonance only counts if the charge can actually be delocalized onto other atoms (a sp<sup>3</sup> alcohol cannot).'],
    check: [
      { q: 'Why is phenol more acidic than cyclohexanol?', a: 'Phenoxide delocalizes its negative charge into the aromatic ring; cyclohexoxide cannot.' },
      { q: 'Which is more acidic, HCl or HF, and why?', a: 'HCl: chloride is bigger, so it spreads the negative charge over more space (atom effect, down a column).' },
      { q: 'What is the order of the four factors?', a: 'Atom, Resonance, Induction, Orbital.' }
    ],
    src: [KL, OSB, BW, CL, CRC]
  };

  /* ================= 5. Lewis ================= */
  const figLewis = (() => {
    const chg = (x, y, t) => `<circle cx="${x}" cy="${y}" r="8" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.3"/>` + F.L(x - 4, y, x + 4, y, { w: 1.8 }) + (t === '+' ? F.L(x, y - 4, x, y + 4, { w: 1.8 }) : '');
    let s = F.defs;
    // NH3 with lone pair
    s += lab(70, 100, 'H\u2083N', { s: 17 }) + `<circle cx="100" cy="86" r="2.6" fill="${F.INK}"/><circle cx="108" cy="86" r="2.6" fill="${F.INK}"/>`;
    // BF3
    s += F.L(220, 100, 220, 64, { w: 2.4 }) + F.L(220, 100, 190, 122, { w: 2.4 }) + F.L(220, 100, 250, 122, { w: 2.4 }) + lab(220, 54, 'F') + lab(180, 132, 'F') + lab(260, 132, 'F') + lab(220, 108, 'B', { s: 17 });
    s += `<path d="M106 80 Q160 26 206 92" fill="none" stroke="${F.ACC2}" stroke-width="2.4" marker-end="url(#lar)" style="color:${F.ACC2}"/>`;
    s += F.T(145, 160, 'Lewis base (donor)', { s: 12, f: F.MUT }) + F.T(220, 160, '', {});
    s += F.T(300, 100, '\u2192', { s: 34 });
    // adduct
    s += lab(370, 100, 'H\u2083N', { s: 17 }) + F.L(392, 98, 440, 98, { w: 2.4 }) + chg(402, 80, '+') + lab(452, 108, 'B', { s: 17 }) + chg(470, 86, '-');
    s += F.L(452, 98, 452, 62, { w: 2.4 }) + F.L(452, 98, 424, 124, { w: 2.4 }) + F.L(452, 98, 480, 124, { w: 2.4 }) + lab(452, 52, 'F') + lab(414, 134, 'F') + lab(492, 134, 'F');
    s += F.T(430, 160, 'adduct (new N\u2013B bond)', { s: 12, f: F.MUT }) + F.T(240, 176, 'Lewis acid (acceptor)', { s: 12, f: F.MUT });
    return F.svg(560, 190, s, 'Boron trifluoride accepting the lone pair of ammonia: a curved arrow runs from the nitrogen lone pair to boron, giving the adduct with a new N to B bond and formal charges of plus on nitrogen and minus on boron');
  })();
  LT['acid.lewis'] = {
    title: 'Lewis acids and bases: electron pairs in motion',
    lead: 'The Brønsted picture is about protons. The Lewis picture is about electrons, and it is the one that explains almost every reaction you will meet in this course: a Lewis base donates a pair of electrons to a Lewis acid, and a new bond forms. Learn to see every mechanism as that one event, repeated.',
    goals: ['Define Lewis acids and bases and identify them in a structure.', 'Draw the curved arrow from donor to acceptor and the resulting adduct.', 'Connect Lewis acid/base to nucleophile/electrophile.', 'Recognise common Lewis acids used as catalysts.'],
    body: [
      { t: 'h', x: 'The definition' },
      { t: 'p', x: `A <b>Lewis base</b> is an electron-pair <i>donor</i>. A <b>Lewis acid</b> is an electron-pair <i>acceptor</i>. When they combine, the donated pair becomes a new covalent bond (a <b>coordinate</b> or <b>dative</b> bond) and the product is called an <b>adduct</b>.${c(1)} Every Brønsted base is also a Lewis base (the lone pair that grabs H<sup>+</sup>), but the Lewis definition is broader because the acceptor does not have to be a proton.` },
      { t: 'fig', svg: figLewis, cap: '<b>Figure 1.</b> Boron trifluoride has an empty p orbital, so it accepts the lone pair from ammonia. The curved arrow starts at the lone pair (the donor) and ends at boron (the acceptor). The formal charges (N<sup>+</sup>, B<sup>\u2212</sup>) record that nitrogen has shared its pair and boron has gained one.' },
      { t: 'h', x: 'How to spot them' },
      { t: 'tbl', head: ['Lewis acids (acceptors)', 'Lewis bases (donors)'], rows: [
        ['H<sup>+</sup>, and cations such as Mg<sup>2+</sup>, Zn<sup>2+</sup>, Ag<sup>+</sup>', 'lone pairs on N, O, S, halide ions (NH<sub>3</sub>, H<sub>2</sub>O, Cl<sup>\u2212</sup>)'],
        ['incomplete octet or vacant orbitals: BF<sub>3</sub>, AlCl<sub>3</sub>, FeBr<sub>3</sub>', 'anions: HO<sup>\u2212</sup>, RO<sup>\u2212</sup>, CN<sup>\u2212</sup>, H<sup>\u2212</sup>'],
        ['carbocations (C<sup>+</sup>)', 'carbanions and organometallics: R\u2013MgBr, R\u2013Li, acetylides'],
        ['\u03b4+ carbon in C=O, C\u2013X, epoxides', '\u03c0 bonds: C=C, C\u2261C, benzene']] },
      { t: 'p', x: `A good test is to ask what the species <i>lacks</i> or <i>has</i>. A species with an empty or low-energy orbital (an empty p orbital, an antibonding \u03c3*, a \u03c0* of a carbonyl) is a Lewis acid. A species with a high-energy filled orbital (a lone pair or a \u03c0 bond) is a Lewis base.` },
      { t: 'h', x: 'Lewis terminology in organic reactions' },
      { t: 'p', x: `Organic chemists rename the same concepts according to the atom involved: a Lewis base that attacks an atom other than a proton (usually carbon) is called a <b>nucleophile</b> ("nucleus-loving"), and a Lewis acid that accepts electrons from a nucleophile is called an <b>electrophile</b> ("electron-loving"). Nucleophile and electrophile are about reaction rate and bond-making to carbon; Lewis base and acid are about thermodynamics of adduct formation. Almost every reaction in Orgo I is an electron-rich species (a nucleophile or base) attacking an electron-poor one (an electrophile).${c(2)}` },
      { t: 'mols', items: [{ s: 'CC(=O)C', c: 'acetone<br>C is the electrophile (\u03b4+)<br>O is a Lewis base' }, { s: 'C=C', c: 'ethene<br>\u03c0 bond is a Lewis base' }, { s: 'CC(C)(C)[Cl]', c: 't-butyl chloride<br>forms a carbocation, a Lewis acid' }, { s: 'CC#[C-]', c: 'propynide (an acetylide)<br>carbon is the Lewis base' }], w: 150, h: 100, cap: '<b>Figure 2.</b> Some molecules contain both kinds of site. Acetone\u2019s carbonyl carbon accepts electrons (electrophile) and its oxygen donates them (a base towards H<sup>+</sup> or a Lewis acid catalyst).' },
      { t: 'h', x: 'Lewis acids as catalysts' },
      { t: 'p', x: `A Lewis acid can activate a molecule by pulling electron density out of it. AlCl<sub>3</sub> removes chloride from an alkyl halide to make a carbocation (the key step in Friedel-Crafts reactions); FeBr<sub>3</sub> polarises Br<sub>2</sub> so it behaves like Br<sup>+</sup>; BF<sub>3</sub> and Mg<sup>2+</sup> bind a carbonyl oxygen and make the carbon more electrophilic. In every case the Lewis acid takes one pair, and the substrate becomes a stronger electrophile.${c(3)}` },
      { t: 'call', k: 'Key idea', x: 'The curved arrow always starts at the electron pair (a lone pair or a \u03c0 bond) of the Lewis base and ends at the atom of the Lewis acid that receives it. Never start an arrow at an atom, and never at a positive charge.' }
    ],
    ex: [
      { q: 'Label the Lewis acid and base in: AlCl<sub>3</sub> + Cl<sup>\u2212</sup> \u2192 AlCl<sub>4</sub><sup>\u2212</sup>.', steps: ['AlCl<sub>3</sub> has only six electrons around aluminium, so it can accept a pair.', 'Chloride has lone pairs to donate.'], a: 'AlCl<sub>3</sub> is the Lewis acid; Cl<sup>\u2212</sup> is the Lewis base. The adduct is AlCl<sub>4</sub><sup>\u2212</sup>.' },
      { q: 'In H<sub>2</sub>C=O + H<sup>+</sup>, which species is the Lewis base?', steps: ['H<sup>+</sup> has an empty 1s orbital: acid.', 'The carbonyl oxygen has two lone pairs and is the more electron-rich atom.'], a: 'The carbonyl oxygen (formaldehyde is the Lewis base; the product is H<sub>2</sub>C=OH<sup>+</sup>).' },
      { q: 'Draw the curved arrow for the reaction of ammonia with BF<sub>3</sub>.', steps: ['The donor is the nitrogen lone pair (not the N atom).', 'The acceptor is boron, which has an empty p orbital.', 'Draw the arrow from the lone pair on N to boron; N gets a + charge and B a \u2212 charge.'], a: 'One arrow from the N lone pair to B gives H<sub>3</sub>N<sup>+</sup>\u2013B<sup>\u2212</sup>F<sub>3</sub> (see Figure 1).' },
      { q: 'Is ethene a Lewis acid or base when it reacts with H<sup>+</sup>?', steps: ['The \u03c0 bond is a filled, relatively high-energy orbital.', 'It donates its pair to the proton and forms a C\u2013H bond, leaving a carbocation.'], a: 'A Lewis base (and a nucleophile).' }
    ],
    mistakes: ['Thinking Lewis acids must contain H. They need only an empty orbital.', 'Starting a curved arrow at the acceptor instead of the donor.', 'Calling every Lewis acid an electrophile: use "electrophile" when the context is bond formation at carbon and rate, "Lewis acid" when you mean the thermodynamic adduct.', 'Forgetting formal charges in adducts (N<sup>+</sup>\u2013B<sup>\u2212</sup> above).'],
    check: [
      { q: 'Why is BF<sub>3</sub> a Lewis acid?', a: 'Boron has only six valence electrons in BF<sub>3</sub> and an empty p orbital that can accept a pair.' },
      { q: 'How are "Lewis base" and "nucleophile" related?', a: 'A nucleophile is a Lewis base that is attacking an atom (usually carbon) rather than a proton or a metal.' },
      { q: 'What do the AlCl<sub>3</sub> and FeBr<sub>3</sub> in Friedel-Crafts and bromination reactions do?', a: 'They are Lewis acids that activate the electrophile by accepting a pair of electrons from a halide.' }
    ],
    src: [OSB, KL, CL]
  };

  /* ================= 6. Resonance ================= */
  const acetate = (flip, arrows) => {
    const C = [120, 92], Me = [66, 123], Oa = [120, 32], Ob = [174, 123];
    let s = F.L(C[0], C[1], Me[0], Me[1], { w: 2.4 });
    const dbl = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), nx = -dy / L * 3.5, ny = dx / L * 3.5; return F.L(p[0] + nx, p[1] + ny, q[0] + nx, q[1] + ny, { w: 2.4 }) + F.L(p[0] - nx, p[1] - ny, q[0] - nx, q[1] - ny, { w: 2.4 }); };
    const shortA = [C[0], C[1] - 8], shortB = [C[0] + 5.5, C[1] + 4], endA = [Oa[0], Oa[1] + 12], endB = [Ob[0] - 8, Ob[1] - 8];
    s += flip ? F.L(shortA[0], shortA[1], endA[0], endA[1], { w: 2.4 }) + dbl(shortB, endB) : dbl(shortA, endA) + F.L(shortB[0], shortB[1], endB[0], endB[1], { w: 2.4 });
    s += F.T(Oa[0], Oa[1] + 6, 'O', { s: 15, w: 700 }) + F.T(Ob[0], Ob[1] + 6, 'O', { s: 15, w: 700 }) + F.T(Me[0] - 14, Me[1] + 8, 'CH\u2083', { s: 13 });
    const neg = flip ? [Oa[0] + 17, Oa[1] - 10] : [Ob[0] + 15, Ob[1] + 14];
    s += `<circle cx="${neg[0]}" cy="${neg[1]}" r="7.5" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.3"/>` + F.L(neg[0] - 4, neg[1], neg[0] + 4, neg[1], { w: 1.8 });
    if (arrows) {
      if (!flip) s += curve(Ob[0] + 6, Ob[1] - 13, Ob[0] + 6, Ob[1] - 44, C[0] + 26, C[1] + 9) + curve(C[0] + 5, C[1] - 28, C[0] + 36, C[1] - 52, Oa[0] + 14, Oa[1] - 1);
    }
    return s;
  };
  const figAcetate = (() => {
    const g = (dx, flip, arrows) => `<g transform="translate(${dx} 0)">${acetate(flip, arrows)}</g>`;
    let s = F.defs + g(30, false, true) + F.T(312, 100, '\u2194', { s: 34 }) + g(340, true, false);
    s += F.T(138, 178, 'contributor A', { s: 12, f: F.MUT }) + F.T(448, 178, 'contributor B', { s: 12, f: F.MUT });
    return F.svg(620, 190, s, 'Two resonance contributors of acetate: in one the negative charge is on the lower right oxygen and the double bond is to the upper oxygen; in the other the roles swap. Curved arrows show a lone pair forming the new pi bond while the old pi bond moves onto the other oxygen.');
  })();
  const hex = (cx, cy, r, set) => {
    let s = '';
    const P = [...Array(6)].map((_, i) => [cx + r * Math.cos(Math.PI / 3 * i - Math.PI / 2), cy + r * Math.sin(Math.PI / 3 * i - Math.PI / 2)]);
    for (let i = 0; i < 6; i++) { const a = P[i], b = P[(i + 1) % 6]; s += F.L(a[0], a[1], b[0], b[1], { w: 2.4 }); if (set.includes(i)) { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 6 * -1, ny = dx / L * 6 * -1, u = 0.14; s += F.L(a[0] + dx * u - nx * 0 + nx, a[1] + dy * u + ny, b[0] - dx * u + nx, b[1] - dy * u + ny, { w: 2.4 }); } }
    return s;
  };
  const figBenz = (() => {
    let s = hex(150, 80, 50, [0, 2, 4]) + F.T(310, 90, '\u2194', { s: 34 }) + hex(470, 80, 50, [1, 3, 5]);
    s += F.T(150, 158, 'Kekul\u00e9 structure 1', { s: 12, f: F.MUT }) + F.T(470, 158, 'Kekul\u00e9 structure 2', { s: 12, f: F.MUT });
    return F.svg(620, 170, s, 'Two Kekule structures of benzene with the double bonds in the alternate positions; the real molecule is a hybrid of the two');
  })();
  LT['acid.res'] = {
    title: 'Resonance: drawing, counting and judging contributors',
    lead: 'When one Lewis structure cannot describe a molecule, you draw several and say the real molecule is a blend of them. Resonance is the most useful drawing skill in organic chemistry: it explains acidity, reactivity, stability and colour. This lesson gives you the rules for drawing the contributors, counting them, and deciding which ones matter.',
    goals: ['Draw resonance contributors by pushing electrons with curved arrows.', 'Recognise the four patterns that always give resonance.', 'Count contributors and rank them by importance.', 'Say which orbital a lone pair occupies and whether it is delocalized.'],
    body: [
      { t: 'h', x: 'What resonance means' },
      { t: 'p', x: `In acetate the two C\u2013O bonds are identical in length (about 125 pm, between a C=O at 120 and a C\u2013O at 134). No single drawing shows that, so we draw two and join them by a double-headed arrow. The molecule is <b>not</b> flipping between the two; it is one structure, the <b>resonance hybrid</b>, that has features of both. Because the hybrid is more stable than any single contributor, delocalization is stabilising.${c(1)}` },
      { t: 'fig', svg: figAcetate, cap: '<b>Figure 1.</b> The resonance of acetate. Two curved arrows move electrons: the lone pair on the right oxygen forms a new C=O, and the old C=O \u03c0 bond slides onto the other oxygen as a lone pair. Nuclei do not move.' },
      { t: 'h', x: 'The rules' },
      { t: 'ol', items: [
        '<b>Only electrons move.</b> Atoms stay where they are; \u03c3-bonds do not break. Curved arrows start at a lone pair or a \u03c0 bond.',
        '<b>Every contributor must be a valid Lewis structure:</b> no more than 8 electrons on C, N, O, F; no five-bond carbons.',
        '<b>The net charge and the number of electrons stay the same.</b>',
        '<b>The structure must be planar where the electrons move:</b> the p orbitals must overlap.'] },
      { t: 'h', x: 'The four patterns' },
      { t: 'p', x: `Resonance is possible when a filled orbital sits next to an empty (or acceptor) orbital through a \u03c0 system. In practice you will see four patterns:${c(2)}` },
      { t: 'tbl', head: ['Pattern', 'Looks like', 'Example'], rows: [
        ['lone pair next to a \u03c0 bond', ':X\u2013C=C \u2194 X<sup>+</sup>=C\u2013C:<sup>\u2212</sup>', 'enol / enolate, amide, enamine, phenoxide'],
        ['\u03c0 bond next to a positive charge', 'C=C\u2013C<sup>+</sup> \u2194 <sup>+</sup>C\u2013C=C', 'allyl cation, benzylic cation'],
        ['\u03c0 bond next to a more electronegative \u03c0 bond', 'C=C\u2013C=O \u2194 <sup>+</sup>C\u2013C=C\u2013O<sup>\u2212</sup>', '\u03b1,\u03b2-unsaturated carbonyl'],
        ['\u03c0 bond next to a radical', 'C=C\u2013C\u2022 \u2194 \u2022C\u2013C=C', 'allyl radical']] },
      { t: 'rxn', items: [{ s: 'C=C[O-]', c: 'enolate: charge on O' }, { res: true }, { s: '[CH2-]C=O', c: 'enolate: charge on C' }], w: 150, h: 95, cap: '<b>Figure 2a.</b> An enolate is a hybrid of two contributors. Charge is delocalized across the three-atom \u03c0 system, and the contributor with the negative charge on oxygen is the more important one.' },
      { t: 'rxn', items: [{ s: '[CH2+]C=C', c: 'allyl cation' }, { res: true }, { s: 'C=C[CH2+]', c: 'allyl cation, other end' }], w: 150, h: 95, cap: '<b>Figure 2b.</b> The allyl cation: the two contributors are equivalent, so the positive charge is shared equally by both end carbons.' },
      { t: 'fig', svg: figBenz, cap: '<b>Figure 3.</b> Benzene has two equivalent Kekul\u00e9 contributors; all six C\u2013C bonds are 139 pm, intermediate between single (154) and double (134).' + c(3) },
      { t: 'h', x: 'Counting contributors' },
      { t: 'p', x: `To count, apply the patterns repeatedly until you cannot produce anything new. Acetate has 2. The carbonate ion CO<sub>3</sub><sup>2\u2212</sup> has 3 (the double bond can be to any of the three oxygens). Benzene has 2 Kekul\u00e9 structures (plus less important charge-separated ones). The allyl cation has 2. More contributors means more delocalization and more stability, and in acid-base problems it means a more stable anion.` },
      { t: 'h', x: 'Which contributors matter most?' },
      { t: 'ol', items: [
        'Fewest atoms with an incomplete octet (an octet beats a sextet).',
        'Fewest formal charges (neutral beats charged).',
        'Negative charge on the more electronegative atom, positive on the less electronegative.',
        'More covalent bonds (more bonds usually means more octets).',
        'Avoid like charges on adjacent atoms, and avoid separating opposite charges when you can.'] },
      { t: 'h', x: 'Lone pairs and their orbitals' },
      { t: 'p', x: `A lone pair can only take part in resonance if it sits in a <b>p orbital</b> parallel to the \u03c0 system. Such a lone pair makes its atom sp<sup>2</sup>. This explains why the nitrogen of an amide is planar and sp<sup>2</sup>, why the oxygen of furan lends one of its lone pairs to the ring (the other lone pair stays in an sp<sup>2</sup> orbital in the plane), and why pyridine\u2019s nitrogen lone pair is in the plane (sp<sup>2</sup>, not delocalized) while pyrrole\u2019s is in the p orbital (part of the aromatic sextet). A lone pair that is orthogonal to the \u03c0 system cannot delocalize.${c(2)}` },
      { t: 'call', k: 'Watch out', x: 'Do not draw resonance across an sp<sup>3</sup> atom: it has no p orbital to carry the electrons. In an alkoxide such as CH<sub>3</sub>CH<sub>2</sub>O<sup>\u2212</sup> there is nothing to delocalize into.' }
    ],
    ex: [
      { q: 'Draw the resonance contributor of the enolate CH<sub>2</sub>=CH\u2013O<sup>\u2212</sup>.', steps: ['Pattern: lone pair on O next to a C=C.', 'Arrow 1: O lone pair \u2192 the O\u2013C bond (becomes C=O).', 'Arrow 2: the C=C \u03c0 electrons \u2192 the far carbon (becomes a lone pair).'], a: '\u2212CH<sub>2</sub>\u2013CH=O (the negative charge is now on carbon).' },
      { q: 'How many equivalent contributors does the nitrate ion NO<sub>3</sub><sup>\u2212</sup> have?', steps: ['N has one N=O and two N\u2013O<sup>\u2212</sup> in each Lewis structure.', 'The double bond can be to any of the three oxygens.'], a: '3 equivalent contributors (the hybrid has three equal N\u2013O bonds; each O carries an average formal charge of \u22122/3 and N is +1).' },
      { q: 'Which is the major contributor of acetamide: CH<sub>3</sub>\u2013C(=O)\u2013NH<sub>2</sub> or CH<sub>3</sub>\u2013C(O<sup>\u2212</sup>)=NH<sub>2</sub><sup>+</sup>?', steps: ['Neutral beats charge-separated.', 'Both have complete octets, but the second has formal charges.'], a: 'The neutral C=O structure is the major contributor; the second explains why the C\u2013N bond has partial double-bond character.' }
    ],
    mistakes: ['Moving atoms (especially hydrogens) between contributors. That is tautomerism, not resonance.', 'Putting a curved arrow from an atom or a charge rather than from a lone pair or bond.', 'Exceeding an octet on C, N or O.', 'Drawing resonance through an sp<sup>3</sup> atom.', 'Thinking the molecule "flips" between contributors. It is one structure, a hybrid.'],
    check: [
      { q: 'How many contributors does the carboxylate ion have?', a: 'Two equivalent ones (the charge is shared over both oxygens).' },
      { q: 'Why is the nitrogen in pyrrole not basic?', a: 'Its lone pair is in a p orbital and is part of the aromatic \u03c0 sextet; protonating it would destroy aromaticity.' },
      { q: 'Which is better, the contributor with the negative charge on O or the one on C?', a: 'On O: oxygen is more electronegative.' }
    ],
    src: [OSR, KL, CL]
  };
})();
