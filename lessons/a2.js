/* Analytical Chemistry Unit 2: Equilibrium & Acid-Base. Textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const HA = { c: 'Harris, D. C.; Lucy, C. A. Quantitative Chemical Analysis, 10th ed.; W. H. Freeman: New York, 2020; Chapters 6 (Chemical Equilibrium), 8 (Activity and the Systematic Treatment of Equilibrium), 9 (Monoprotic Acid-Base Equilibria) and 10 (Polyprotic Acid-Base Equilibria).' };
  const HV = { c: 'Harvey, D. Analytical Chemistry 2.1 (open textbook; LibreTexts), Chapter 6 "Equilibrium Chemistry".' };
  const OS = { c: 'OpenStax. Chemistry 2e, Chapter 14 "Acid-Base Equilibria" and Chapter 15 "Equilibria of Other Reaction Classes"; Rice University, 2019 (openstax.org).' };
  const LE = { c: 'Nelson, D. L.; Cox, M. M. Lehninger Principles of Biochemistry, 8th ed.; W. H. Freeman: New York, 2021; Chapter 2 (Water as a Solvent) and Chapter 3 (Amino Acids, Peptides and Proteins).' };
  const SK = { c: 'Skoog, D. A.; West, D. M.; Holler, F. J.; Crouch, S. R. Fundamentals of Analytical Chemistry, 9th ed.; Cengage: Belmont, CA, 2014; Chapters 9 and 14 (Aqueous Solutions and Chemical Equilibria; Buffer Solutions).' };


  const ladder = (pts, names, label, pI, shade) => {
    const w = 640, h = 130, x0 = 40, x1 = 600, pmax = 14, X = v => x0 + (x1 - x0) * v / pmax;
    const b = [0].concat(pts, [pmax]);
    let s = '';
    names.forEach((nm, i) => { const xa = X(b[i]), xb = X(b[i + 1]); s += F.R(xa, 34, xb - xa, 44, { f: (shade === undefined ? i % 2 : i === shade) ? 'var(--soft)' : F.CARD, c: F.INK, w: 1.2, r: 0 }) + F.T((xa + xb) / 2, 62, nm, { s: 14, w: 700 }); });
    pts.forEach(v => { s += F.L(X(v), 28, X(v), 84, { c: F.INK, w: 2 }) + F.T(X(v), 22, 'pK ' + v, { s: 12, w: 700 }); });
    for (let v = 0; v <= pmax; v += 2) s += F.T(X(v), 102, String(v), { s: 12, f: F.MUT });
    s += F.T((x0 + x1) / 2, 122, 'pH', { s: 12, f: F.MUT });
    if (pI) s += `<path d="M${X(pI)} 88 l-6 10 h12 z" fill="${F.ACC2}"/>` + F.T(X(pI), 118, 'pI = ' + pI, { s: 12, w: 700, f: F.ACC2 });
    return F.svg(w, h, s, label);
  };
  const figLadderC = ladder([6.35, 10.33], ['H\u2082CO\u2083', 'HCO\u2083\u207b', 'CO\u2083\u00b2\u207b'], 'Ladder diagram for carbonic acid: H2CO3 below pH 6.35, bicarbonate between 6.35 and 10.33, carbonate above 10.33');
  const figLadderK = ladder([2.18, 8.95, 10.53], ['+2', '+1', '0', '\u22121'], 'Ladder diagram of net charge for lysine: plus 2 below pH 2.18, plus 1 up to 8.95, zero up to 10.53, minus 1 above; isoelectric point 9.74', 9.74, 2);
  const figPH = F.bars([1.00, 2.88, 5.13, 7.00, 8.87, 11.12, 13.00], ['HCl', 'HOAc', 'NH\u2084Cl', 'NaCl', 'NaOAc', 'NH\u2083', 'NaOH'], { ymax: 14, ticks: 7, dec: 0, vdec: 2, ylabel: 'pH of a 0.10 M solution', label: 'Bar chart of pH for 0.10 M solutions: HCl 1.00, acetic acid 2.88, ammonium chloride 5.13, sodium chloride 7.00, sodium acetate 8.87, ammonia 11.12, sodium hydroxide 13.00' });
  const figBufBars = F.bars([7.00, 2.00, 4.76, 4.67], ['water', 'water + HCl', 'buffer', 'buffer + HCl'], { ymax: 8, ticks: 4, dec: 0, vdec: 2, hi: [1, 3], ylabel: 'pH', label: 'Bar chart of pH: pure water 7.00 falls to 2.00 after adding 0.010 mol HCl per liter, while the acetate buffer 4.76 falls only to 4.67' });

  /* ---------- equilibrium constants ---------- */
  const figApproach = F.plot({
    w: 640, h: 270, x: [0, 12, 2], y: [0, 1, 0.25], yf: v => v.toFixed(2), xl: 'time (arbitrary units)', yl: 'concentration (M)',
    curves: [{ f: t => 0.25 + 0.75 * Math.exp(-0.4 * t), c: F.ACC2, w: 2.8 }, { f: t => 0.75 - 0.75 * Math.exp(-0.4 * t), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.T(X(11.8), Y(0.93), 'both curves flatten at equilibrium (K = 3)', { s: 12, a: 'end', w: 700 }) + F.T(X(8.5), Y(0.36), '[A]', { s: 13, w: 700, f: F.ACC2 }) + F.T(X(8.5), Y(0.62), '[B]', { s: 13, w: 700, f: F.ACC }) + F.L(X(0), Y(0.75), X(12), Y(0.75), { c: F.LINE, w: 1, d: '3 4' }) + F.L(X(0), Y(0.25), X(12), Y(0.25), { c: F.LINE, w: 1, d: '3 4' }),
    label: 'Concentration versus time for A converting to B: A falls from 1.00 to 0.25 and B rises from 0 to 0.75, both flattening out at equilibrium where K equals 0.75 over 0.25, 3'
  });
  const figQK = (() => {
    const w = 640, h = 150, x0 = 50, x1 = 590, xm = 320;
    let s = F.defs;
    s += F.L(x0, 80, x1, 80, { c: F.INK, w: 3 }) + F.L(xm, 62, xm, 98, { c: F.INK, w: 3 });
    s += F.T(xm, 122, 'Q = K', { s: 15, w: 700 }) + F.T(xm, 140, 'at equilibrium: no net change', { s: 12, f: F.MUT });
    s += F.R(x0, 20, 220, 36, { f: 'var(--soft)', c: F.LINE, w: 1, r: 8 }) + F.T(x0 + 110, 43, 'Q < K : reaction goes forward', { s: 13, w: 700 });
    s += F.R(x1 - 220, 20, 220, 36, { f: 'var(--soft)', c: F.LINE, w: 1, r: 8 }) + F.T(x1 - 110, 43, 'Q > K : reaction goes backward', { s: 13, w: 700 });
    s += F.T(x0 + 100, 108, 'too many reactants', { s: 12, f: F.MUT }) + F.T(x1 - 100, 108, 'too many products', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Number line comparing the reaction quotient Q with the equilibrium constant K: when Q is smaller than K the reaction goes forward, when equal it is at equilibrium, and when larger it goes backward');
  })();
  LT['a2.eq'] = {
    title: 'Equilibrium constants',
    lead: 'Almost everything in quantitative analysis, from titrations to extractions, is a system at equilibrium. The equilibrium constant K is the one number that tells you where that balance sits, and the reaction quotient Q tells you which way a mixture must move to reach it.',
    goals: ['Write K for a reaction and for a sum of reactions.', 'Use Q versus K to predict the direction of change.', 'Solve an ICE table, including a solubility problem with a common ion.', 'Recognize that K depends on temperature but not on concentrations or catalysts.'],
    body: [
      { t: 'h', x: 'What equilibrium means' },
      { t: 'p', x: `A reaction at equilibrium has not stopped: the forward and reverse rates are equal, so the concentrations stay constant.${c(1)} Starting from pure A, the forward rate is largest at first and the reverse rate is zero; as B builds up the reverse rate grows until the two match.` },
      { t: 'fig', svg: figApproach, cap: '<b>Figure 1.</b> A \u21cc B with K = [B]/[A] = 0.75/0.25 = 3. Both curves flatten as the forward and reverse rates become equal; the concentrations then stay constant.' },
      { t: 'h', x: 'Writing K' },
      { t: 'p', x: `For aA + bB \u21cc cC + dD:` },
      { t: 'eq', x: 'K = [C]\u1d9c[D]\u1d48 / ([A]\u1d43[B]\u1d47)' },
      { t: 'ul', items: [
        'Concentrations are in mol/L, gases in bar; <b>pure solids and pure liquids</b> (and the solvent, water, in dilute solution) are left out because their activity is 1.',
        'Reverse a reaction: K becomes 1/K. Multiply the coefficients by n: K becomes K<sup>n</sup>.',
        'Add reactions: <b>multiply</b> their K values. For example, K<sub>a</sub> \u00d7 K<sub>b</sub> = K<sub>w</sub> for a conjugate acid-base pair.',
        'K changes only with temperature (strictly, K is written with activities; at low ionic strength, concentrations are a good approximation).'] },
      { t: 'h', x: 'The reaction quotient Q' },
      { t: 'p', x: `Q has the same form as K but uses whatever concentrations are present now. Comparing it with K tells you the direction of change.${c(2)}` },
      { t: 'fig', svg: figQK, cap: '<b>Figure 2.</b> Q is the mixture\u2019s current position; K is where it is headed.' },
      { t: 'h', x: 'ICE tables' },
      { t: 'p', x: `An <b>ICE table</b> tracks Initial, Change and Equilibrium amounts. Define the unknown change as x, write each equilibrium concentration in terms of x, substitute into K, and solve. If K is small enough that x is much less than the initial concentration, you can neglect x in a subtraction, then check that assumption.${c(3)}` },
      { t: 'h', x: 'Solubility and the common-ion effect' },
      { t: 'p', x: `For a sparingly soluble salt, K is called the <b>solubility product</b>, K<sub>sp</sub>. For AgCl(s) \u21cc Ag<sup>+</sup> + Cl<sup>\u2212</sup>, K<sub>sp</sub> = [Ag<sup>+</sup>][Cl<sup>\u2212</sup>] = 1.8 \u00d7 10<sup>\u221210</sup>. In pure water the solubility s satisfies s\u00b2 = K<sub>sp</sub>, so s = 1.3 \u00d7 10<sup>\u22125</sup> M. In 0.010 M NaCl, the chloride already present pushes the equilibrium back (Le Chatelier\u2019s principle): s \u00d7 0.010 = 1.8 \u00d7 10<sup>\u221210</sup>, so s = 1.8 \u00d7 10<sup>\u22128</sup> M, about 750 times smaller.` },
      { t: 'call', k: 'Watch out', x: 'K is not a rate. A huge K says where the system ends up, not how fast it gets there. Also, a catalyst changes the speed of reaching equilibrium but never the position.' },
      { t: 'call', k: 'Key idea', x: 'Write K from the balanced equation (no solids or pure liquids), compare Q with K to find the direction, then use an ICE table to find the amounts.' }
    ],
    ex: [
      { q: 'For 2 NO<sub>2</sub> \u21cc N<sub>2</sub>O<sub>4</sub>, K = 170. What is K for N<sub>2</sub>O<sub>4</sub> \u21cc 2 NO<sub>2</sub>, and for NO<sub>2</sub> \u21cc \u00bd N<sub>2</sub>O<sub>4</sub>?', steps: ['Reversing gives 1/K = 1/170 = 5.9 \u00d7 10<sup>\u22123</sup>.', 'Halving the coefficients gives K<sup>1/2</sup> = \u221a170 = 13.'], a: '5.9 \u00d7 10<sup>\u22123</sup> and 13' },
      { q: 'A mixture has [A] = 0.40 and [B] = 0.80 for A \u21cc B with K = 3. Which way does it move?', steps: ['Q = 0.80/0.40 = 2.0.', 'Q < K = 3, so there is too much A.'], a: 'Forward (A turns into B) until [B]/[A] = 3.' },
      { q: 'What is the solubility of AgCl (K<sub>sp</sub> = 1.8 \u00d7 10<sup>\u221210</sup>) in 0.010 M NaCl?', steps: ['Let s = [Ag<sup>+</sup>]; [Cl<sup>\u2212</sup>] \u2248 0.010 + s \u2248 0.010.', 's = K<sub>sp</sub>/0.010 = 1.8 \u00d7 10<sup>\u22128</sup> M.'], a: '1.8 \u00d7 10<sup>\u22128</sup> M (versus 1.3 \u00d7 10<sup>\u22125</sup> M in pure water).' }
    ],
    mistakes: ['Including solids, pure liquids or water in K.', 'Adding K values when reactions are added (multiply them).', 'Using Q where K is needed, or the reverse.', 'Forgetting to check that x is small before dropping it.', 'Thinking a catalyst changes K.'],
    check: [
      { q: 'What happens to K if you double all coefficients in the equation?', a: 'K is squared.' },
      { q: 'If Q > K, which way does the reaction shift?', a: 'Toward reactants (the reverse direction).' },
      { q: 'Why is AgCl less soluble in NaCl solution than in water?', a: 'The common ion (Cl<sup>\u2212</sup>) shifts the dissolution equilibrium back toward solid.' }
    ],
    src: [HA, HV, OS, SK]
  };

  /* ---------- weak acids and bases ---------- */
  const pctIon = C => { const Ka = 1.8e-5, x = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C)) / 2; return 100 * x / C; };
  const figDilute = F.plot({
    w: 640, h: 280, x: [-5, -1, 1], y: [0, 100, 20], xf: v => '10' + String(v).replace('-', '\u207b').replace(/\d/g, d => '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[d]), yf: v => v + '%', xl: 'initial concentration of acetic acid (M)', yl: 'percent ionized',
    curves: [{ f: lx => pctIon(Math.pow(10, lx)), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => `<circle cx="${X(-1)}" cy="${Y(pctIon(0.1))}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(-1) - 8, Y(pctIon(0.1)) - 12, '1.3% at 0.1 M', { s: 12, a: 'end', w: 700 }) + `<circle cx="${X(-3)}" cy="${Y(pctIon(1e-3))}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(-3) + 10, Y(pctIon(1e-3)) - 8, '12.5% at 0.001 M', { s: 12, a: 'start', w: 700 }),
    label: 'Percent ionization of acetic acid versus initial concentration on a logarithmic axis: it rises from about 1.3 percent at 0.1 M to 12.5 percent at 0.001 M and approaches 100 percent in very dilute solution'
  });
  LT['a2.wk'] = {
    title: 'Weak acids and bases',
    lead: 'A strong acid is fully ionized, so [H<sup>+</sup>] equals its concentration. A weak acid ionizes only a little, and finding its pH is an equilibrium problem. The same method works for every weak acid and base, and it is worth learning as a routine rather than as a collection of formulas.',
    goals: ['Write K<sub>a</sub> and K<sub>b</sub> expressions and relate them by K<sub>a</sub>K<sub>b</sub> = K<sub>w</sub>.', 'Calculate the pH of a weak acid or weak base, with and without the small-x approximation.', 'Judge when the approximation fails.', 'Predict the pH of a salt of a weak acid or base.'],
    body: [
      { t: 'h', x: 'The setup' },
      { t: 'p', x: `For HA + H<sub>2</sub>O \u21cc H<sub>3</sub>O<sup>+</sup> + A<sup>\u2212</sup>, the acid dissociation constant is:${c(1)}` },
      { t: 'eq', x: 'K\u2090 = [H\u207a][A\u207b] / [HA]          Ka \u00d7 Kb = Kw = 1.0 \u00d7 10\u207b\u00b9\u2074 (25 \u00b0C)' },
      { t: 'p', x: `K<sub>a</sub> and K<sub>b</sub> belong to a conjugate pair: the weaker the acid, the stronger its conjugate base. Acetate has K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub> = (1.0 \u00d7 10<sup>\u221214</sup>)/(1.8 \u00d7 10<sup>\u22125</sup>) = 5.6 \u00d7 10<sup>\u221210</sup>.` },
      { t: 'h', x: 'The method for a weak acid of concentration C' },
      { t: 'ol', items: [
        'ICE table: [HA] = C \u2212 x, [H<sup>+</sup>] = [A<sup>\u2212</sup>] = x (ignoring water\u2019s own tiny contribution).',
        'Substitute: K<sub>a</sub> = x\u00b2/(C \u2212 x).',
        '<b>Small-x shortcut:</b> if x is much smaller than C, then x \u2248 \u221a(K<sub>a</sub>C).',
        'Otherwise solve the quadratic exactly: x = [\u2212K<sub>a</sub> + \u221a(K<sub>a</sub>\u00b2 + 4K<sub>a</sub>C)]/2.',
        'Check: x/C should be under about 5%. If it is not, use the quadratic.'] },
      { t: 'p', x: `<b>Example:</b> 0.100 M acetic acid, K<sub>a</sub> = 1.8 \u00d7 10<sup>\u22125</sup>. Shortcut: x = \u221a(1.8 \u00d7 10<sup>\u22126</sup>) = 1.34 \u00d7 10<sup>\u22123</sup>; that is 1.3% of C, so the shortcut is fine. pH = \u2212log(1.34 \u00d7 10<sup>\u22123</sup>) = 2.87. (The exact quadratic gives 1.33 \u00d7 10<sup>\u22123</sup> and pH 2.88.)` },
      { t: 'h', x: 'Dilution makes weak acids more ionized' },
      { t: 'p', x: `Diluting an acid shifts the equilibrium toward the side with more particles (more ions), so the <i>fraction</i> ionized rises even though the <i>concentration</i> of H<sup>+</sup> falls.${c(3)} This is also why the shortcut fails for dilute solutions.` },
      { t: 'fig', svg: figDilute, cap: '<b>Figure 1.</b> Percent ionization of acetic acid rises steeply as the solution is diluted. At 0.001 M, 12.5% is ionized, so the 5% rule fails.' },
      { t: 'fig', svg: figPH, cap: '<b>Figure 2.</b> The pH of 0.10 M solutions. Weak acids and bases sit between the strong ones; salts of a weak acid or base (NH<sub>4</sub>Cl, NaOAc, where OAc is acetate) fall between neutral and the weak acid or base.' },
      { t: 'h', x: 'Weak bases and salts' },
      { t: 'p', x: `Weak bases work the same way with K<sub>b</sub> and [OH<sup>\u2212</sup>]: for 0.100 M NH<sub>3</sub> (K<sub>b</sub> = 1.8 \u00d7 10<sup>\u22125</sup>), [OH<sup>\u2212</sup>] = 1.33 \u00d7 10<sup>\u22123</sup>, pOH = 2.88 and pH = 11.12. A <b>salt of a weak acid</b> such as sodium acetate is a weak base: its anion takes H<sup>+</sup> from water. For 0.20 M NaOAc, K<sub>b</sub> = 5.6 \u00d7 10<sup>\u221210</sup>, [OH<sup>\u2212</sup>] = \u221a(5.6 \u00d7 10<sup>\u221210</sup> \u00d7 0.20) = 1.1 \u00d7 10<sup>\u22125</sup>, so pH = 9.02. Salts of strong acids with weak bases (NH<sub>4</sub>Cl) are weakly acidic; salts of strong acids and strong bases (NaCl) are neutral.` },
      { t: 'call', k: 'Watch out', x: 'Use pH = \u2212log[H<sup>+</sup>], and for a base calculate pOH first and then pH = 14.00 \u2212 pOH. Also keep one more digit in x than you plan to report.' },
      { t: 'call', k: 'Key idea', x: 'Weak acid: K<sub>a</sub> = x\u00b2/(C \u2212 x). Use x = \u221a(K<sub>a</sub>C) only after checking x/C < 5%; if it fails, solve the quadratic.' }
    ],
    ex: [
      { q: 'Find the pH of 0.100 M acetic acid (K<sub>a</sub> = 1.8 \u00d7 10<sup>\u22125</sup>).', steps: ['x = \u221a(K<sub>a</sub>C) = \u221a(1.8 \u00d7 10<sup>\u22126</sup>) = 1.34 \u00d7 10<sup>\u22123</sup>.', 'x/C = 1.3% (< 5%), so the shortcut is valid.', 'pH = \u2212log(1.34 \u00d7 10<sup>\u22123</sup>) = 2.87.'], a: 'pH \u2248 2.87 with the shortcut (the exact quadratic gives 2.88)' },
      { q: 'Find the pH of 1.0 \u00d7 10<sup>\u22123</sup> M acetic acid.', steps: ['Shortcut x = 1.34 \u00d7 10<sup>\u22124</sup>, which is 13% of C, so it fails.', 'Quadratic: x = [\u22121.8 \u00d7 10<sup>\u22125</sup> + \u221a((1.8 \u00d7 10<sup>\u22125</sup>)\u00b2 + 4(1.8 \u00d7 10<sup>\u22125</sup>)(1.0 \u00d7 10<sup>\u22123</sup>))]/2 = 1.25 \u00d7 10<sup>\u22124</sup>.', 'pH = 3.90.'], a: 'pH \u2248 3.90 (the shortcut would give 3.87)' },
      { q: 'What is the pH of 0.20 M sodium acetate?', steps: ['K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub> = 5.6 \u00d7 10<sup>\u221210</sup>.', '[OH<sup>\u2212</sup>] = \u221a(5.6 \u00d7 10<sup>\u221210</sup> \u00d7 0.20) = 1.06 \u00d7 10<sup>\u22125</sup>.', 'pOH = 4.98; pH = 9.02.'], a: 'pH \u2248 9.02' }
    ],
    mistakes: ['Using the shortcut without checking x/C.', 'Using K<sub>b</sub> where K<sub>a</sub> is needed (or forgetting to convert).', 'Reporting the pOH as the pH for a base.', 'Treating a salt of a weak acid as neutral.', 'Forgetting that a strong acid at 10<sup>\u22127</sup> M or below needs water\u2019s contribution.'],
    check: [
      { q: 'What is K<sub>b</sub> of the conjugate base of an acid with K<sub>a</sub> = 4.0 \u00d7 10<sup>\u22124</sup>?', a: '2.5 \u00d7 10<sup>\u221211</sup> (K<sub>w</sub>/K<sub>a</sub>).' },
      { q: 'Why does the percent ionization of a weak acid rise on dilution?', a: 'The equilibrium shifts toward more dissolved particles (ions).' },
      { q: 'Is a solution of NH<sub>4</sub>Cl acidic, basic or neutral?', a: 'Acidic: NH<sub>4</sub><sup>+</sup> is the conjugate acid of a weak base.' }
    ],
    src: [HA, HV, OS]
  };

  /* ---------- polyprotic ---------- */
  const K1 = 4.46e-7, K2 = 4.69e-11;
  const alpha = (H) => { const D = H * H + K1 * H + K1 * K2; return [H * H / D, K1 * H / D, K1 * K2 / D]; };
  const figAlphaC = F.plot({
    w: 640, h: 290, x: [0, 14, 2], y: [0, 1, 0.25], yf: v => v.toFixed(2), xl: 'pH', yl: 'fraction of total carbonate',
    curves: [{ f: p => alpha(Math.pow(10, -p))[0], c: F.ACC2, w: 2.8 }, { f: p => alpha(Math.pow(10, -p))[1], c: F.INK, w: 2.8 }, { f: p => alpha(Math.pow(10, -p))[2], c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.L(X(6.35), Y(0), X(6.35), Y(1), { c: F.MUT, w: 1.2, d: '5 4' }) + F.L(X(10.33), Y(0), X(10.33), Y(1), { c: F.MUT, w: 1.2, d: '5 4' }) + F.T(X(2.5), Y(0.88), 'H\u2082CO\u2083', { s: 14, w: 700, f: F.ACC2 }) + F.T(X(8.35), Y(0.9), 'HCO\u2083\u207b', { s: 14, w: 700 }) + F.T(X(12.5), Y(0.88), 'CO\u2083\u00b2\u207b', { s: 14, w: 700, f: F.ACC }),
    label: 'Fraction diagram for carbonic acid versus pH: H2CO3 dominates below pH 6.35, bicarbonate dominates between 6.35 and 10.33, and carbonate dominates above 10.33'
  });
  LT['a2.pp'] = {
    title: 'Polyprotic acids',
    lead: 'A diprotic or triprotic acid gives up its protons one at a time, each with its own K<sub>a</sub>. At any pH the molecule is spread over several forms. A fraction diagram shows which form dominates, and that is the key to buffers, titrations and separations.',
    goals: ['Write the stepwise K<sub>a</sub> expressions of a diprotic acid.', 'Find the dominant species from pH and p<i>K</i><sub>a</sub>.', 'Calculate the fractions \u03b1 at a given pH.', 'Estimate the pH of the amphiprotic form and of a fully deprotonated base.'],
    body: [
      { t: 'h', x: 'Stepwise dissociation' },
      { t: 'p', x: `H<sub>2</sub>A \u21cc H<sup>+</sup> + HA<sup>\u2212</sup> (K<sub>a1</sub>), then HA<sup>\u2212</sup> \u21cc H<sup>+</sup> + A<sup>2\u2212</sup> (K<sub>a2</sub>). The first proton leaves more easily than the second, so K<sub>a1</sub> is larger than K<sub>a2</sub> (a negative ion holds its remaining proton more tightly).${c(1)} For carbonic acid, K<sub>a1</sub> = 4.46 \u00d7 10<sup>\u22127</sup> and K<sub>a2</sub> = 4.69 \u00d7 10<sup>\u221211</sup>.` },
      { t: 'h', x: 'Which form dominates?' },
      { t: 'p', x: `Compare the pH with each p<i>K</i><sub>a</sub>. When pH equals a p<i>K</i><sub>a</sub>, the acid and its conjugate base are present in equal amounts. Below p<i>K</i><sub>a1</sub> the fully protonated H<sub>2</sub>A dominates; between p<i>K</i><sub>a1</sub> and p<i>K</i><sub>a2</sub>, HA<sup>\u2212</sup>; above p<i>K</i><sub>a2</sub>, A<sup>2\u2212</sup>.` },
      { t: 'fig', svg: figAlphaC, cap: '<b>Figure 1.</b> A fraction (\u03b1) diagram for carbonic acid. The dashed lines mark p<i>K</i><sub>a1</sub> = 6.35 and p<i>K</i><sub>a2</sub> = 10.33; the curves cross exactly there. At blood pH 7.4, about 92% is bicarbonate. (The 6.35 is an apparent p<i>K</i><sub>a1</sub> that lumps dissolved CO<sub>2</sub> with true H<sub>2</sub>CO<sub>3</sub>.)' },
      { t: 'fig', svg: figLadderC, cap: '<b>Figure 2.</b> The same information as a ladder diagram: each boundary is a p<i>K</i><sub>a</sub>, and the dominant species is the one on whichever side your pH falls.' },
      { t: 'h', x: 'The fractions' },
      { t: 'eq', x: 'D = [H\u207a]\u00b2 + K\u2081[H\u207a] + K\u2081K\u2082       \u03b1(H\u2082A) = [H\u207a]\u00b2/D      \u03b1(HA\u207b) = K\u2081[H\u207a]/D      \u03b1(A\u00b2\u207b) = K\u2081K\u2082/D' },
      { t: 'p', x: `The three \u03b1 values always add to 1. At pH 7.00 for carbonic acid: [H<sup>+</sup>] = 1.0 \u00d7 10<sup>\u22127</sup>, D = 1.0 \u00d7 10<sup>\u221214</sup> + 4.46 \u00d7 10<sup>\u221214</sup> + 2.1 \u00d7 10<sup>\u221217</sup> = 5.46 \u00d7 10<sup>\u221214</sup>, so \u03b1(H<sub>2</sub>CO<sub>3</sub>) = 0.18, \u03b1(HCO<sub>3</sub><sup>\u2212</sup>) = 0.82 and \u03b1(CO<sub>3</sub><sup>2\u2212</sup>) = 0.0004.${c(2)}` },
      { t: 'h', x: 'Three kinds of pH problems' },
      { t: 'tbl', head: ['Solution of', 'Behaves as', 'How to estimate pH'], rows: [
        ['H<sub>2</sub>A (the acid itself)', 'a weak monoprotic acid (K<sub>a1</sub> dominates)', 'x = \u221a(K<sub>a1</sub>C), neglecting K<sub>a2</sub>'],
        ['NaHA (middle form, amphiprotic)', 'both acid and base', 'pH \u2248 (p<i>K</i><sub>a1</sub> + p<i>K</i><sub>a2</sub>)/2, valid when C is much larger than K<sub>a1</sub> (a proton passes between two HA<sup>\u2212</sup> ions)'],
        ['Na<sub>2</sub>A (fully deprotonated)', 'a weak base with K<sub>b1</sub> = K<sub>w</sub>/K<sub>a2</sub>', 'x = \u221a(K<sub>b1</sub>C) or the quadratic']] },
      { t: 'p', x: `So NaHCO<sub>3</sub> has pH \u2248 (6.35 + 10.33)/2 = 8.34, nearly independent of its concentration. For 0.100 M Na<sub>2</sub>CO<sub>3</sub>: K<sub>b1</sub> = 1.0 \u00d7 10<sup>\u221214</sup>/4.69 \u00d7 10<sup>\u221211</sup> = 2.13 \u00d7 10<sup>\u22124</sup>; the quadratic gives [OH<sup>\u2212</sup>] = 4.5 \u00d7 10<sup>\u22123</sup> (x is 4.5% of C, under 5% but close, so the quadratic is safer: the shortcut would give 4.62 \u00d7 10<sup>\u22123</sup>), pH = 11.65.` },
      { t: 'call', k: 'Key idea', x: 'Think in terms of the fraction diagram: the dominant form is set by pH relative to each p<i>K</i><sub>a</sub>, and the amphiprotic form sits at the midpoint of its two p<i>K</i><sub>a</sub> values.' }
    ],
    ex: [
      { q: 'At pH 8.00, which carbonate form dominates?', steps: ['p<i>K</i><sub>a1</sub> = 6.35 and p<i>K</i><sub>a2</sub> = 10.33.', '6.35 < 8.00 < 10.33.'], a: 'HCO<sub>3</sub><sup>\u2212</sup>' },
      { q: 'Estimate the pH of 0.050 M NaHCO<sub>3</sub>.', steps: ['The salt is amphiprotic.', 'pH \u2248 (6.35 + 10.33)/2 = 8.34.'], a: 'pH \u2248 8.34' },
      { q: 'Find the pH of 0.100 M Na<sub>2</sub>CO<sub>3</sub>.', steps: ['K<sub>b1</sub> = K<sub>w</sub>/K<sub>a2</sub> = 2.13 \u00d7 10<sup>\u22124</sup>.', 'Quadratic: x = [\u2212K<sub>b</sub> + \u221a(K<sub>b</sub>\u00b2 + 4K<sub>b</sub>C)]/2 = 4.51 \u00d7 10<sup>\u22123</sup> = [OH<sup>\u2212</sup>].', 'pOH = 2.35, so pH = 11.65.'], a: 'pH \u2248 11.65' }
    ],
    mistakes: ['Using K<sub>a2</sub> where the pH is set by K<sub>a1</sub> (or vice versa).', 'Averaging the p<i>K</i><sub>a</sub> values for a solution of H<sub>2</sub>A instead of NaHA.', 'Forgetting K<sub>b1</sub> = K<sub>w</sub>/K<sub>a2</sub>, not K<sub>w</sub>/K<sub>a1</sub>, for the fully deprotonated base.', 'Assuming only one species is present at any pH.', 'Using an amphiprotic shortcut for a salt that is not amphiprotic.'],
    check: [
      { q: 'Why is K<sub>a1</sub> always larger than K<sub>a2</sub>?', a: 'It is harder to remove a proton from an anion than from a neutral molecule.' },
      { q: 'What fraction of each form is present when pH = p<i>K</i><sub>a1</sub>?', a: 'Exactly equal H<sub>2</sub>A and HA<sup>\u2212</sup>; some A<sup>2\u2212</sup> is also present, a lot only if the two p<i>K</i> values are close.' },
      { q: 'What is the pH of NaHA with p<i>K</i><sub>a1</sub> = 2.0 and p<i>K</i><sub>a2</sub> = 6.0?', a: '4.0' }
    ],
    src: [HA, OS, SK]
  };

  /* ---------- amino acids ---------- */
  const g1 = Math.pow(10, -2.34), g2 = Math.pow(10, -9.60);
  const ga = H => { const D = H * H + g1 * H + g1 * g2; return [H * H / D, g1 * H / D, g1 * g2 / D]; };
  const figGly = F.plot({
    w: 640, h: 290, x: [0, 12, 2], y: [0, 1, 0.25], yf: v => v.toFixed(2), xl: 'pH', yl: 'fraction of glycine',
    curves: [{ f: p => ga(Math.pow(10, -p))[0], c: F.ACC2, w: 2.8 }, { f: p => ga(Math.pow(10, -p))[1], c: F.INK, w: 2.8 }, { f: p => ga(Math.pow(10, -p))[2], c: F.ACC, w: 2.8 }],
    extra: (X, Y) => F.L(X(5.97), Y(0), X(5.97), Y(1), { c: F.MUT, w: 1.2, d: '5 4' }) + F.T(X(5.97), Y(1.04), 'pI = 5.97', { s: 12, w: 700 }) + F.T(X(0.2), Y(1.04), '\u207aH\u2083N\u2013CH\u2082\u2013COOH', { s: 11.5, a: 'start', f: F.ACC2, w: 700 }) + F.T(X(6.3), Y(0.62), '\u207aH\u2083N\u2013CH\u2082\u2013COO\u207b', { s: 11.5, a: 'start', w: 700 }) + F.T(X(11.9), Y(1.04), 'H\u2082N\u2013CH\u2082\u2013COO\u207b', { s: 11.5, a: 'end', f: F.ACC, w: 700 }),
    label: 'Fraction diagram for glycine versus pH: the cation dominates below pH 2.34, the zwitterion between 2.34 and 9.60 with its maximum at the isoelectric point 5.97, and the anion above pH 9.60'
  });
  LT['a2.am'] = {
    title: 'Amino acids as polyprotic acids',
    lead: 'An amino acid is a small polyprotic acid with a twist: it has a carboxylic acid and an amino group, so at middle pH it carries both a positive and a negative charge. Treating amino acids with the same fraction-diagram tools as carbonate explains why they migrate in electrophoresis and why they dissolve least at their isoelectric point.',
    goals: ['Identify the charged forms of a simple amino acid at a given pH.', 'Calculate the isoelectric point (pI) from p<i>K</i> values.', 'Extend the method to amino acids with an ionizable side chain.', 'Predict the direction of migration in an electric field.'],
    body: [
      { t: 'h', x: 'Three forms of glycine' },
      { t: 'p', x: `Glycine is the simplest amino acid. In strong acid both groups carry their protons: <sup>+</sup>H<sub>3</sub>N\u2013CH<sub>2</sub>\u2013COOH (a cation, net charge +1). The carboxyl group (p<i>K</i><sub>a1</sub> \u2248 2.34) loses its proton first, giving the <b>zwitterion</b> <sup>+</sup>H<sub>3</sub>N\u2013CH<sub>2</sub>\u2013COO<sup>\u2212</sup> (net charge 0). The ammonium group (p<i>K</i><sub>a2</sub> \u2248 9.60) loses its proton next, giving the anion H<sub>2</sub>N\u2013CH<sub>2</sub>\u2013COO<sup>\u2212</sup> (net charge \u22121).${c(1)}` },
      { t: 'fig', svg: figGly, cap: '<b>Figure 1.</b> Glycine fraction diagram. The zwitterion dominates across the middle of the pH range; the three curves look like those for any diprotic acid because the algebra is the same.' },
      { t: 'h', x: 'The isoelectric point' },
      { t: 'p', x: `The pH at which the average charge is zero is the <b>isoelectric point</b>, pI. For an amino acid with no ionizable side chain it is the average of the two p<i>K</i> values on either side of the neutral form:` },
      { t: 'eq', x: 'pI = (pK\u2081 + pK\u2082) / 2          glycine: (2.34 + 9.60)/2 = 5.97' },
      { t: 'p', x: `At the pI the net charge is zero, the molecule does not move in an electric field, and its solubility is usually lowest.${c(1)}` },
      { t: 'h', x: 'Side chains change the answer' },
      { t: 'p', x: `An amino acid with an acidic side chain (aspartic acid, p<i>K</i><sub>R</sub> \u2248 3.65) or a basic one (lysine, p<i>K</i><sub>R</sub> \u2248 10.53) has three ionizable groups. The procedure: write the species in order of decreasing net charge, find the one with zero net charge, and average the two p<i>K</i> values that border it.` },
      { t: 'tbl', head: ['Amino acid', 'p<i>K</i> values, in increasing order', 'Groups, in the same order', 'Neutral form sits between', 'pI'], rows: [
        ['glycine', '2.34, 9.60', '\u03b1-COOH, \u03b1-NH<sub>3</sub><sup>+</sup>', '2.34 and 9.60', '5.97'],
        ['aspartic acid', '1.88, 3.65, 9.60', '\u03b1-COOH, side-chain COOH, \u03b1-NH<sub>3</sub><sup>+</sup>', '1.88 and 3.65', '2.77'],
        ['lysine', '2.18, 8.95, 10.53', '\u03b1-COOH, \u03b1-NH<sub>3</sub><sup>+</sup>, side-chain NH<sub>3</sub><sup>+</sup>', '8.95 and 10.53', '9.74']] },
      { t: 'p', x: `So at pH 7, aspartic acid (pI 2.77) is mostly anionic and migrates toward the positive electrode, lysine (pI 9.74) is cationic and migrates toward the negative electrode, and glycine is nearly neutral. This is the basis of amino acid separation by electrophoresis and ion-exchange chromatography.${c(2)}` },
      { t: 'fig', svg: figLadderK, cap: '<b>Figure 2.</b> Net charge of lysine along the pH axis. The neutral form exists only between p<i>K</i> 8.95 and 10.53, so the pI is its midpoint.' },
      { t: 'call', k: 'Key idea', x: 'pI is the average of the two p<i>K</i><sub>a</sub> values that bracket the neutral (zero net charge) form. Above its pI an amino acid is negative; below, positive.' }
    ],
    ex: [
      { q: 'What is the net charge of glycine at pH 1, 6 and 11?', steps: ['p<i>K</i> values are 2.34 and 9.60.', 'pH 1 < 2.34: cation, +1. pH 6 is between: zwitterion, 0. pH 11 > 9.60: anion, \u22121.'], a: '+1, 0 and \u22121' },
      { q: 'Calculate the pI of lysine (p<i>K</i> = 2.18, 8.95, 10.53).', steps: ['Net charge by form, in order of increasing pH: +2 (below 2.18), +1 (2.18 to 8.95), 0 (8.95 to 10.53), \u22121 (above 10.53).', 'The neutral form lies between p<i>K</i> 8.95 and 10.53.', 'pI = (8.95 + 10.53)/2 = 9.74.'], a: 'pI = 9.74' },
      { q: 'In which direction does aspartic acid (pI 2.77) migrate at pH 7?', steps: ['pH 7 is above the pI, so the net charge is negative.'], a: 'Toward the positive electrode (anode).' }
    ],
    mistakes: ['Averaging the wrong two p<i>K</i> values for amino acids with ionizable side chains.', 'Drawing the zwitterion as a neutral uncharged molecule (it carries both charges).', 'Assuming pH = pI means no charges at all; the net charge is zero.', 'Mixing up the cation/anion order with pH.', 'Using the \u03b1-amino p<i>K</i> alone as the pI.'],
    check: [
      { q: 'What is a zwitterion?', a: 'A molecule with both a positive and a negative charge and a net charge of zero.' },
      { q: 'Which way does a protein migrate at a pH above its pI?', a: 'Toward the positive electrode (it is negatively charged).' },
      { q: 'Why is the pI of aspartic acid low?', a: 'Its acidic side chain adds a second negative group, so the neutral form exists only at low pH.' }
    ],
    src: [LE, HA, SK]
  };

  /* ---------- buffers ---------- */
  const figBuf = F.plot({
    w: 640, h: 290, x: [0, 1, 0.2], y: [2, 8, 1], yf: v => v.toFixed(1), xl: 'fraction of the acid converted to its conjugate base, [A\u207b]/([HA] + [A\u207b])', yl: 'pH',
    curves: [{ f: f => 4.76 + Math.log10(Math.max(f, 1e-4) / Math.max(1 - f, 1e-4)), c: F.ACC, w: 2.8 }],
    extra: (X, Y) => `<rect x="${X(0.0909)}" y="${Y(8)}" width="${X(0.909) - X(0.0909)}" height="${Y(2) - Y(8)}" fill="${F.ACC2}" fill-opacity="0.14"/>` + F.L(X(0.5), Y(2.76), X(0.5), Y(4.76), { c: F.MUT, w: 1.2, d: '5 4' }) + F.L(X(0), Y(4.76), X(0.5), Y(4.76), { c: F.MUT, w: 1.2, d: '5 4' }) + `<circle cx="${X(0.5)}" cy="${Y(4.76)}" r="5" fill="${F.ACC2}" stroke="${F.INK}"/>` + F.T(X(0.52), Y(4.76) + 20, 'pH = p\u004b\u2090 = 4.76 at 50%', { s: 12, a: 'start', w: 700 }) + F.T(X(0.5), Y(3.1), 'shaded: the useful buffer range, pH = pK\u2090 \u00b1 1', { s: 12, f: F.MUT }),
    label: 'Plot of pH versus fraction of acetic acid converted to acetate: pH equals 4.76 at the midpoint and the curve is flattest near the middle, and the 9 to 91 percent range is the useful buffer range of pKa plus or minus one'
  });
  LT['a2.bf'] = {
    title: 'Buffers',
    lead: 'A buffer is a solution that barely changes its pH when you add a little acid or base. It does this with a weak acid and its conjugate base sitting side by side: whatever you add, one of the two absorbs it. Buffers are everywhere, from blood to the mobile phase in an HPLC.',
    goals: ['Use the Henderson-Hasselbalch equation to find a buffer\u2019s pH.', 'Calculate the pH after adding strong acid or base.', 'Choose a conjugate pair and prepare a buffer of a target pH.', 'Explain buffer capacity and the useful range.'],
    body: [
      { t: 'h', x: 'Why a buffer resists change' },
      { t: 'p', x: `A buffer holds a weak acid HA, which can neutralize added base, and its conjugate base A<sup>\u2212</sup>, which can neutralize added acid. The pH depends on the <i>ratio</i> of the two, and a small addition changes that ratio only slightly.${c(1)}` },
      { t: 'h', x: 'Henderson-Hasselbalch' },
      { t: 'p', x: `Start from K<sub>a</sub> = [H<sup>+</sup>][A<sup>\u2212</sup>]/[HA]. Solve for [H<sup>+</sup>] = K<sub>a</sub>[HA]/[A<sup>\u2212</sup>] and take \u2212log of both sides:` },
      { t: 'eq', x: 'pH = pK\u2090 + log( [A\u207b] / [HA] )' },
      { t: 'ul', items: [
        'Equal amounts of acid and base: pH = p<i>K</i><sub>a</sub>. (The equation assumes the buffer concentrations are much larger than [H<sup>+</sup>] and [OH<sup>\u2212</sup>].)',
        'Ten times more base than acid: pH = p<i>K</i><sub>a</sub> + 1. Ten times more acid: p<i>K</i><sub>a</sub> \u2212 1.',
        'Because the volume cancels in the ratio, you can use <b>moles</b> instead of concentrations.'] },
      { t: 'fig', svg: figBuf, cap: '<b>Figure 1.</b> Henderson-Hasselbalch as a plot. This has the same shape as the middle of a titration curve. It is steepest at the extremes and flattest at the center; a buffer works in the shaded band where the ratio is between 1:10 and 10:1.' },
      { t: 'h', x: 'Adding strong acid or base: a stoichiometry step, then H-H' },
      { t: 'p', x: `Start with 1.00 L of 0.10 M acetic acid + 0.10 M sodium acetate (pH = p<i>K</i><sub>a</sub> = 4.76). Add 0.010 mol HCl: the H<sup>+</sup> converts 0.010 mol acetate to acetic acid. Now HA = 0.110 mol and A<sup>\u2212</sup> = 0.090 mol, so pH = 4.76 + log(0.090/0.110) = 4.67. The pH moves by only 0.09. The same 0.010 mol of HCl in 1.00 L of pure water would take the pH from 7.00 to 2.00.${c(2)}` },
      { t: 'fig', svg: figBufBars, cap: '<b>Figure 2.</b> The same 0.010 mol of HCl per liter: pure water falls by five pH units (a 100,000-fold change in [H<sup>+</sup>]), the buffer by 0.09.' },
      { t: 'h', x: 'Making a buffer' },
      { t: 'ol', items: [
        'Pick an acid whose p<i>K</i><sub>a</sub> is within \u00b11 of the target pH.',
        'Use Henderson-Hasselbalch to get the required ratio.',
        'Choose a total concentration large enough to give the capacity you need.',
        'Mix, then check and adjust with a pH meter, since real solutions deviate from ideal activity.'] },
      { t: 'p', x: `<b>Example:</b> a phosphate buffer at pH 7.40 with total 0.100 M phosphate (H<sub>2</sub>PO<sub>4</sub><sup>\u2212</sup>/HPO<sub>4</sub><sup>2\u2212</sup>, p<i>K</i><sub>a2</sub> = 7.20). The ratio [HPO<sub>4</sub><sup>2\u2212</sup>]/[H<sub>2</sub>PO<sub>4</sub><sup>\u2212</sup>] = 10<sup>0.20</sup> = 1.585, so HPO<sub>4</sub><sup>2\u2212</sup> = 0.0613 M and H<sub>2</sub>PO<sub>4</sub><sup>\u2212</sup> = 0.0387 M.` },
      { t: 'h', x: 'Buffer capacity' },
      { t: 'p', x: `<b>Buffer capacity</b> \u03b2 is how much strong acid or base a buffer can absorb per unit change in pH: \u03b2 = dC<sub>base</sub>/dpH, in mol/L per pH unit. It is greatest when pH = p<i>K</i><sub>a</sub>, where \u03b2 \u2248 0.576 C (C = total buffer concentration), and falls to about one third of that at p<i>K</i><sub>a</sub> \u00b1 1. A 0.20 M total acetate buffer has \u03b2 \u2248 0.115 mol/L per pH unit at its best, so a small addition (say 0.010 mol/L) moves the pH by only about 0.09. A concentrated buffer resists more, but also adds more ionic strength.${c(3)}` },
      { t: 'call', k: 'Watch out', x: 'Do the stoichiometry first. A strong acid or base reacts completely with one buffer component; only then do you put the new amounts into Henderson-Hasselbalch.' },
      { t: 'call', k: 'Key idea', x: 'pH = p<i>K</i><sub>a</sub> + log(base/acid). Choose p<i>K</i><sub>a</sub> near the target pH, set the ratio, and make it concentrated enough for the capacity you need.' },
      { t: 'call', k: 'In practice', x: 'Blood is buffered mainly by carbonic acid and bicarbonate. With [HCO<sub>3</sub><sup>\u2212</sup>] about 24 mM and dissolved CO<sub>2</sub> about 1.2 mM (from a CO<sub>2</sub> pressure near 40 mmHg), pH = 6.1 + log(24/1.2) = 7.40. A ratio of 20 to 1 sits far from the pK<sub>a</sub>, yet it works because the lungs and kidneys keep adjusting the two components.' }
    ],
    ex: [
      { q: 'What is the pH of a buffer containing 0.200 M NH<sub>3</sub> and 0.100 M NH<sub>4</sub>Cl? (p<i>K</i><sub>a</sub> of NH<sub>4</sub><sup>+</sup> = 9.25)', steps: ['The base is NH<sub>3</sub> (0.200) and the acid is NH<sub>4</sub><sup>+</sup> (0.100).', 'pH = 9.25 + log(0.200/0.100) = 9.25 + 0.30.'], a: 'pH = 9.55' },
      { q: 'To 1.00 L of the acetate buffer (0.10 M HA, 0.10 M A<sup>\u2212</sup>, pH 4.76) you add 0.010 mol NaOH. What is the new pH?', steps: ['OH<sup>\u2212</sup> converts 0.010 mol HA to A<sup>\u2212</sup>: HA = 0.090, A<sup>\u2212</sup> = 0.110.', 'pH = 4.76 + log(0.110/0.090) = 4.76 + 0.087.'], a: 'pH = 4.85' },
      { q: 'What [A<sup>\u2212</sup>]/[HA] ratio gives pH 5.40 with acetic acid (p<i>K</i><sub>a</sub> = 4.76)?', steps: ['5.40 \u2212 4.76 = 0.64 = log(ratio).', 'ratio = 10<sup>0.64</sup>.'], a: 'ratio = 4.4 (within the useful range of \u00b11)' }
    ],
    mistakes: ['Putting the acid over the base in the log.', 'Skipping the neutralization step when strong acid or base is added.', 'Choosing an acid whose p<i>K</i><sub>a</sub> is far from the target pH.', 'Thinking that diluting a buffer changes its pH (it barely does, but the capacity falls).', 'Treating a strong acid and its salt as a buffer.'],
    check: [
      { q: 'What is the pH of a buffer with equal concentrations of acid and conjugate base?', a: 'pH = p<i>K</i><sub>a</sub>.' },
      { q: 'Why do you need both a weak acid and its conjugate base?', a: 'One neutralizes added base, the other neutralizes added acid.' },
      { q: 'Over what pH range is a buffer effective?', a: 'About p<i>K</i><sub>a</sub> \u00b1 1.' }
    ],
    src: [HA, SK, LE]
  };
})();
