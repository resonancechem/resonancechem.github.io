/* Orgo I, Substitution & Elimination: textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 11 "Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations" (the SN2, SN1, E1, E2 and E1cB reactions; Zaitsev rule; solvent and leaving-group effects).' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapters 7 (Substitution Reactions) and 8 (Elimination Reactions).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapters 15 (Nucleophilic Substitution at Saturated Carbon) and 17 (Elimination Reactions).' };
  const HI = { c: 'Hughes, E. D.; Ingold, C. K. Mechanism of Substitution at a Saturated Carbon Atom. Part IV. J. Chem. Soc. 1935, 244-255.' };
  const PK = { c: 'Parker, A. J. Protic-Dipolar Aprotic Solvent Effects on Rates of Bimolecular Reactions. Chem. Rev. 1969, 69, 1-32.' };
  const M = (s, cap) => ({ s, c: cap });
  const A = (top, sub, h) => ({ arrow: top, sub: sub || '', h });

  /* smooth energy-profile builder: pts = [[x,y],...] in 0..1; labels = [{x,y,t,a,col,w}] */
  const prof = (pts, labels, o = {}) => {
    const w = 640, h = o.h || 250, pl = 48, pr = 20, pt = 22, pb = 34, W = (o.W || 560) - pl, H = h - pt - pb;
    const X = v => pl + W * v, Y = v => pt + H - H * v;
    let d = '';
    for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k <= 24; k++) {
      const t = k / 24, e = (1 - Math.cos(Math.PI * t)) / 2, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * e;
      d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
    }
    let s = F.L(pl, pt, pl, pt + H, { c: F.MUT, w: 1.4 }) + F.L(pl, pt + H, pl + W + 10, pt + H, { c: F.MUT, w: 1.4 });
    s += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${F.MUT}" text-anchor="middle">free energy</text>` + F.T(pl + W / 2, h - 6, 'reaction coordinate', { s: 12, f: F.MUT });
    s += `<path d="${d}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
    pts.forEach((p, i) => { if (!o.noBars || !o.noBars.includes(i)) s += F.L(X(p[0]) - 16, Y(p[1]), X(p[0]) + 16, Y(p[1]), { w: 3 }); });
    (labels || []).forEach(l => { s += F.T(X(l.x), Y(l.y), l.t, { s: l.s || 12, w: l.w || 700, a: l.a || 'middle', f: l.col || F.INK }); });
    if (o.extra) s += o.extra(X, Y);
    return F.svg(w, h, s, o.label);
  };

  /* SN2 transition-state cartoon */
  const figTS = (() => {
    const w = 640, h = 240;
    let s = F.defs;
    const cx = 320, cy = 128;
    s += F.L(cx - 120, cy, cx - 22, cy, { w: 2.2, d: '6 5' }) + F.L(cx + 22, cy, cx + 120, cy, { w: 2.2, d: '6 5' });
    s += F.L(cx, cy - 22, cx, cy - 76, { w: 2.6 }) + F.L(cx - 14, cy + 12, cx - 52, cy + 62, { w: 2.6 }) + F.L(cx + 14, cy + 12, cx + 52, cy + 62, { w: 2.6 });
    s += `<circle cx="${cx}" cy="${cy}" r="19" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(cx, cy + 6, 'C', { s: 17, w: 700 });
    s += F.T(cx, cy - 84, 'R\u00b9', { s: 15, w: 700 }) + F.T(cx - 62, cy + 76, 'R\u00b2', { s: 15, w: 700 }) + F.T(cx + 62, cy + 76, 'R\u00b3', { s: 15, w: 700 });
    s += F.T(cx - 150, cy + 6, 'Nu', { s: 18, w: 700, f: F.ACC }) + F.T(cx - 150, cy - 16, '\u03b4\u2212', { s: 14 });
    s += F.T(cx + 150, cy + 6, 'X', { s: 18, w: 700, f: F.ACC2 }) + F.T(cx + 150, cy - 16, '\u03b4\u2212', { s: 14 });
    s += F.T(cx, 20, 'transition state: five groups around carbon', { s: 13, w: 700 });
    s += F.T(cx, h - 8, 'Nu and X lie on one line; the three R groups lie in a plane perpendicular to it.', { s: 12, f: F.MUT });
    return F.svg(w, h, s, 'Transition state of an SN2 reaction: the nucleophile and leaving group sit on a straight line on opposite sides of the carbon, each with a partial negative charge, and the three other groups lie in a plane around the carbon');
  })();
  const figSN2E = prof([[0.1, 0.3], [0.5, 0.82], [0.9, 0.12]], [
    { x: 0.1, y: 0.3 - 0.09, t: 'R\u2013X + Nu\u207b' }, { x: 0.5, y: 0.82 + 0.07, t: '[Nu\u00b7\u00b7\u00b7C\u00b7\u00b7\u00b7X]\u2021', col: F.ACC2 }, { x: 0.9, y: 0.12 - 0.09, t: 'R\u2013Nu + X\u207b' }
  ], { extra: (X, Y) => F.L(X(0.5) + 26, Y(0.3), X(0.5) + 26, Y(0.82), { c: F.INK, w: 1.5 }) + F.T(X(0.5) + 34, Y(0.56) + 4, '\u0394G\u2021', { s: 13, a: 'start' }), label: 'Energy diagram of an SN2 reaction: one smooth barrier with the transition state at the top and no intermediate' });
  const figSN2Rate = F.bars([1200, 40, 1, 0], ['CH\u2083\u2013X', '1\u00b0', '2\u00b0', '3\u00b0'], { ymax: 1200, ticks: 4, dec: 0, vdec: 0, sub: ['methyl', 'primary', 'secondary', 'tertiary'], ylabel: 'relative SN2 rate', label: 'Bar chart of approximate relative SN2 rates: methyl 1200, primary 40, secondary 1, tertiary essentially zero' });

  LT['subst.sn2'] = {
    title: 'The SN2 reaction',
    lead: 'In an SN2 reaction a nucleophile pushes a leaving group off a carbon in a single step. Everything about it follows from that one fact: the rate depends on both reactants, the nucleophile must come in from the back, and the stereocenter is inverted. Once you can picture the transition state, the rules about substrates, nucleophiles and solvents stop being a list to memorise.',
    goals: ['Draw the SN2 mechanism with curved arrows and the transition state.', 'Predict the stereochemical outcome (inversion) of SN2 at a stereocenter.', 'Rank substrates by SN2 reactivity and explain why 3\u00b0 fails.', 'Write the rate law and say what it tells you about the mechanism.'],
    body: [
      { t: 'h', x: 'The mechanism' },
      { t: 'p', x: `<b>SN2</b> stands for <i>substitution, nucleophilic, bimolecular</i>. A nucleophile uses a lone pair to attack the carbon bearing the leaving group (X), and X leaves at the same moment, taking the old bonding pair with it. Bond making and bond breaking happen together, so there is no intermediate.${c(1)} The rate depends on how often the two reactants collide with the right geometry, so it is first order in each:` },
      { t: 'eq', x: 'rate = k [R\u2013X] [Nu]' },
      { t: 'p', x: `Doubling either concentration doubles the rate. (Compare SN1 in the next lesson, where the nucleophile does not appear in the rate law.)` },
      { t: 'h', x: 'Backside attack and inversion' },
      { t: 'p', x: `The nucleophile must approach from the side <b>opposite</b> the leaving group. Two reasons: the empty \u03c3* orbital of the C\u2013X bond has its big lobe on the back side, and attack from the front would put the nucleophile right next to the electron-rich leaving group.${c(3)} As the new bond forms, the other three groups flip through a plane. The result is <b>inversion of configuration</b> (the Walden inversion).` },
      { t: 'fig', svg: figTS, cap: '<b>Figure 1.</b> The SN2 transition state. The carbon is momentarily five-coordinate, with Nu and X on a straight line.' },
      { t: 'rxn', items: [M('CC[C@H](C)Br', '(S)-2-bromobutane'), A('NaOH', 'SN2, inversion'), M('CC[C@@H](C)O', '(R)-butan-2-ol')], w: 150, h: 95, cap: '<b>Figure 2.</b> The OH ends up on the opposite face from where Br was. Here the priorities keep the same order (heteroatom, ethyl, methyl, H), so inversion changes S to R.' },
      { t: 'call', k: 'Watch out', x: 'Inversion of <i>geometry</i> always happens, but whether the label changes from R to S depends on the CIP priorities. Check them; do not just flip the letter.' },
      { t: 'fig', svg: figSN2E, cap: '<b>Figure 3.</b> One step, one barrier. The transition state (\u2021) is the point of highest energy and cannot be isolated.' },
      { t: 'h', x: 'What makes an SN2 reaction fast' },
      { t: 'h', x: 'Substrate: sterics control everything' },
      { t: 'p', x: `Every alkyl group on the carbon blocks the backside approach. The order is <b>methyl > primary > secondary >> tertiary</b>; tertiary halides do not undergo SN2 at all.${c(1)} Branching on the neighbouring carbon also slows the reaction: neopentyl bromide, (CH<sub>3</sub>)<sub>3</sub>CCH<sub>2</sub>Br, is a primary halide but reacts about 10<sup>5</sup> times more slowly than ethyl bromide because the t-butyl group shields the back side.` },
      { t: 'fig', svg: figSN2Rate, cap: '<b>Figure 4.</b> Approximate relative rates (values vary by nucleophile and solvent; the order does not).' },
      { t: 'ul', items: [
        '<b>Nucleophile:</b> stronger is faster. Anions beat their neutral conjugate acids (HO<sup>\u2212</sup> > H<sub>2</sub>O). Details in the last lesson of this unit.',
        '<b>Leaving group:</b> better is faster (I<sup>\u2212</sup> > Br<sup>\u2212</sup> > Cl<sup>\u2212</sup> >> F<sup>\u2212</sup>; tosylate is excellent).',
        '<b>Solvent:</b> polar <i>aprotic</i> solvents (DMSO, DMF, acetone, acetonitrile) speed SN2 because they leave the nucleophile unsolvated.',
        '<b>Allylic and benzylic</b> halides are especially reactive in SN2, since the \u03c0 system stabilises the transition state.'] },
      { t: 'call', k: 'Key idea', x: 'SN2 = one step, backside attack, inversion, rate depends on [R\u2013X] and [Nu], and sterics decide the substrate: CH<sub>3</sub> > 1\u00b0 > 2\u00b0 >> 3\u00b0.' },
      { t: 'call', k: 'In practice', x: 'Many methylation reactions in the body are SN2 reactions. S-adenosylmethionine (SAM) carries a methyl group on a positively charged sulfur, a very good leaving group, and a nucleophile (an amine or oxygen on a substrate) attacks the CH<sub>3</sub> from the back, as in the mechanism above.' },
      { t: 'call', k: 'Analogy', x: 'The inversion resembles an umbrella blown inside out by the wind: the three groups on carbon flip to the other side as the nucleophile pushes in.' }
    ],
    ex: [
      { q: 'Predict the product of (R)-2-bromobutane with NaCN in DMSO, with its configuration.', steps: ['A secondary halide with a good nucleophile in a polar aprotic solvent: SN2.', 'Inversion at the stereocenter. The CN group takes the place of Br on the opposite face.', 'Priorities: in the bromide, Br > ethyl > methyl; in the nitrile, CN (N,N,N) outranks ethyl (C,H,H), so CN > ethyl > methyl, the same pattern.'], a: '(S)-2-methylbutanenitrile (inversion; the descriptor changes R to S because the priority order is unchanged).' },
      { q: 'Rank by SN2 rate with I<sup>\u2212</sup>: 2-bromopropane, bromomethane, 1-bromo-2,2-dimethylpropane, 1-bromopropane.', steps: ['Methyl is least hindered.', '1-Bromopropane is primary.', '2-Bromopropane is secondary.', 'Neopentyl is primary but the quaternary neighbour blocks the back side.'], a: 'bromomethane > 1-bromopropane > 2-bromopropane > 1-bromo-2,2-dimethylpropane.' },
      { q: 'The rate of an alkyl bromide with NaOH in acetone doubles when [NaOH] is doubled. What does that say?', steps: ['The nucleophile appears in the rate law.', 'Both reactants are in the rate-determining step.'], a: 'The reaction is bimolecular (SN2); rate = k[RBr][OH\u207b].' }
    ],
    mistakes: ['Drawing the nucleophile attacking from the same side as the leaving group.', 'Saying SN2 happens at 3\u00b0 carbons, or forgetting neopentyl.', 'Calling a reaction SN2 without checking the nucleophile (a weak nucleophile in a protic solvent suggests SN1).', 'Assuming R always becomes S. Geometry inverts; the label depends on priorities.', 'Drawing an intermediate: there is none in SN2.'],
    check: [
      { q: 'Why can a tertiary halide not do SN2?', a: 'Three alkyl groups shield the back side of the carbon, so the nucleophile cannot reach the C\u2013X \u03c3* orbital.' },
      { q: 'Write the rate law.', a: 'rate = k[R\u2013X][Nu].' },
      { q: 'What is the stereochemical outcome?', a: 'Inversion of configuration (Walden inversion).' }
    ],
    src: [OS, KL, CL, HI]
  };

  /* ================= SN1 ================= */
  const figSN1E = prof([[0.08, 0.34], [0.26, 0.88], [0.46, 0.5], [0.7, 0.62], [0.92, 0.18]], [
    { x: 0.08, y: 0.34 - 0.1, t: 'R\u2013X', a: 'start' }, { x: 0.26, y: 0.88 + 0.07, t: 'TS 1 (slow)', col: F.ACC2 }, { x: 0.46, y: 0.5 - 0.1, t: 'R\u207a + X\u207b', w: 700 }, { x: 0.7, y: 0.62 + 0.07, t: 'TS 2 (fast)', col: F.ACC2 }, { x: 0.92, y: 0.18 - 0.1, t: 'product', a: 'end' }
  ], { label: 'Energy diagram of an SN1 reaction: a high first barrier to form the carbocation intermediate, then a lower second barrier as the nucleophile attacks' });
  LT['subst.sn1'] = {
    title: 'The SN1 reaction',
    lead: 'SN1 is the opposite design to SN2. The leaving group goes first, on its own, and leaves a carbocation; only then does the nucleophile attack. That ordering explains every property of SN1: why tertiary is best, why the nucleophile does not affect the rate, and why stereochemistry is lost.',
    goals: ['Draw the two-step SN1 mechanism with curved arrows.', 'Explain why the rate law is first order and what the slow step is.', 'Predict racemization and the effect of ion pairing.', 'Recognise rearrangement and the conditions that favour SN1.'],
    body: [
      { t: 'h', x: 'Two steps, one slow' },
      { t: 'ol', items: [
        '<b>Ionization (slow, rate-determining):</b> the C\u2013X bond breaks heterolytically, giving a carbocation and X<sup>\u2212</sup>.',
        '<b>Capture (fast):</b> a nucleophile attacks the carbocation.',
        'If the nucleophile is neutral (water, an alcohol) there is a third, fast step: loss of a proton to give the neutral product.'] },
      { t: 'p', x: `Only the substrate is involved in the slow step, so the rate is first order (<i>unimolecular</i>, hence the "1"):${c(1)}` },
      { t: 'eq', x: 'rate = k [R\u2013X]' },
      { t: 'fig', svg: figSN1E, cap: '<b>Figure 1.</b> The carbocation is an intermediate: a valley between two barriers. Step 1 has the higher barrier, so it limits the rate.' },
      { t: 'h', x: 'Why tertiary works' },
      { t: 'p', x: `The rate of SN1 tracks the stability of the carbocation being formed (Hammond postulate: the transition state resembles the cation). So the order is the <b>reverse</b> of SN2:${c(1)} <b>3\u00b0 > 2\u00b0 >> 1\u00b0, methyl</b>, with allylic and benzylic substrates also reacting well because resonance delocalises the charge. A tertiary bromide reacts by SN1 roughly 10<sup>5</sup> times faster than a secondary one under the same conditions.` },
      { t: 'h', x: 'Stereochemistry: racemization' },
      { t: 'p', x: `A carbocation is sp<sup>2</sup> and planar. The nucleophile can attack either face with nearly equal probability, so an optically active tertiary halide gives a nearly <b>racemic</b> mixture of substitution products. In practice there is often a slight excess of inversion because the leaving group has not fully drifted away when the nucleophile arrives (an <b>ion pair</b> shields the front face).${c(3)}` },
      { t: 'rxn', items: [M('CC[C@](C)(Br)CCC', '(S)-3-bromo-3-methylhexane'), A('H\u2082O', 'SN1'), M('CC[C@@](C)(O)CCC', '(R)-alcohol'), { plus: true }, M('CC[C@](C)(O)CCC', '(S)-alcohol')], w: 150, h: 95, cap: '<b>Figure 2.</b> The planar cation is attacked from both faces, giving both enantiomers (near 1:1).' },
      { t: 'h', x: 'Rearrangements' },
      { t: 'p', x: `Because there is a real cation, it can rearrange to a more stable one by a 1,2-hydride or 1,2-methyl shift before the nucleophile arrives. A secondary substrate next to a tertiary carbon is the classic example: 2-bromo-3-methylbutane in water gives mostly 2-methylbutan-2-ol, with the OH on a different carbon from the one that held Br. Rearranged products are a fingerprint of a carbocation (SN1 or E1); they never appear in SN2.` },
      { t: 'h', x: 'What favours SN1' },
      { t: 'ul', items: [
        '<b>Substrate:</b> tertiary, allylic or benzylic.',
        '<b>Nucleophile:</b> weak and neutral (H<sub>2</sub>O, ROH). A strong nucleophile would push the reaction toward SN2 or E2.',
        '<b>Solvent:</b> polar <i>protic</i> (water, alcohols, carboxylic acids): hydrogen bonding stabilises both the leaving anion and the cation-like transition state.',
        '<b>Leaving group:</b> a very good one (I, Br, OTs, or water after protonation of an alcohol).'] },
      { t: 'call', k: 'Key idea', x: 'SN1 = slow ionization, planar cation, either-face attack (racemization), possible rearrangement. Rate = k[R\u2013X]. Reactivity order: 3\u00b0 > 2\u00b0 >> 1\u00b0.' }
    ],
    ex: [
      { q: 'Predict the major substitution product of 2-bromo-2-methylbutane in ethanol at 25 \u00b0C.', steps: ['A tertiary halide with a weak nucleophile/solvent: SN1 (and some E1).', 'Ethanol attacks the cation, then loses H<sup>+</sup>.'], a: '2-ethoxy-2-methylbutane (CH<sub>3</sub>CH<sub>2</sub>OC(CH<sub>3</sub>)<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>), with a minor alkene from E1.' },
      { q: 'Why does tripling [NaOH] not change the rate of hydrolysis of t-butyl bromide in water?', steps: ['The nucleophile is not part of the slow step.'], a: 'Rate = k[t-BuBr]; ionization is rate-determining, so [HO\u207b] does not appear.' },
      { q: 'Will (R)-3-chloro-3-methylhexane in methanol give an optically active product?', steps: ['Tertiary, weak nucleophile: SN1 via a planar cation.', 'Attack from either face gives both enantiomers in nearly equal amounts.'], a: 'No (or only very slightly); the product is essentially racemic.' }
    ],
    mistakes: ['Giving SN1 for a primary halide.', 'Writing both steps as one concerted arrow push.', 'Forgetting the proton-loss step with neutral nucleophiles such as water.', 'Missing rearrangement when the cation can become more substituted.', 'Saying SN1 gives 100% inversion or 100% retention: it gives a mixture.'],
    check: [
      { q: 'Which step is rate-determining?', a: 'The first: loss of the leaving group to form the carbocation.' },
      { q: 'Why does a polar protic solvent help SN1?', a: 'It stabilises the developing ions (cation and leaving anion) by solvation and hydrogen bonding.' },
      { q: 'What does a rearranged product tell you?', a: 'A carbocation intermediate was involved.' }
    ],
    src: [OS, KL, CL, HI]
  };

  /* ================= E1 ================= */
  const figBranch = (() => {
    const w = 640, h = 260, pl = 48, pt = 22, pb = 34, W = 560 - pl, H = h - pt - pb;
    const X = v => pl + W * v, Y = v => pt + H - H * v;
    const seg = (a, b) => { let d = ''; for (let k = 0; k <= 24; k++) { const t = k / 24, e = (1 - Math.cos(Math.PI * t)) / 2, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * e; d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); } return d; };
    const R = [0.1, 0.3], T1 = [0.27, 0.86], C = [0.46, 0.5], Ts = [0.68, 0.64], Te = [0.68, 0.7], Ps = [0.92, 0.2], Pe = [0.92, 0.1];
    let s = F.L(pl, pt, pl, pt + H, { c: F.MUT, w: 1.4 }) + F.L(pl, pt + H, pl + W + 10, pt + H, { c: F.MUT, w: 1.4 });
    s += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${F.MUT}" text-anchor="middle">free energy</text>` + F.T(pl + W / 2, h - 6, 'reaction coordinate', { s: 12, f: F.MUT });
    s += `<path d="${seg(R, T1)} ${seg(T1, C).replace('M', 'L')}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
    s += `<path d="${seg(C, Ts)} ${seg(Ts, Ps).replace('M', 'L')}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
    s += `<path d="${seg(C, Te)} ${seg(Te, Pe).replace('M', 'L')}" fill="none" stroke="${F.ACC2}" stroke-width="3"/>`;
    [R, C, Ps, Pe].forEach(p => { s += F.L(X(p[0]) - 16, Y(p[1]), X(p[0]) + 16, Y(p[1]), { w: 3 }); });
    s += F.T(X(R[0]), Y(R[1]) + 20, 'R\u2013X', { s: 12, w: 700 }) + F.T(X(C[0]), Y(C[1]) + 22, 'carbocation', { s: 12, w: 700 }) + F.T(X(T1[0]), Y(T1[1]) - 9, 'ionization (slow)', { s: 11.5, f: F.MUT });
    s += F.T(X(Ps[0]) + 22, Y(Ps[1]) + 4, 'SN1 product', { s: 12, w: 700, a: 'start', f: F.ACC }) + F.T(X(Pe[0]) + 22, Y(Pe[1]) + 4, 'E1 product', { s: 12, w: 700, a: 'start', f: F.ACC2 });
    s += F.T(X(0.64), Y(0.2), 'attack by Nu (lower TS)', { s: 11.5, f: F.ACC, a: 'middle' }) + F.T(X(Te[0]) + 6, Y(Te[1]) - 9, 'loss of H\u207a (higher TS)', { s: 11.5, f: F.ACC2, a: 'middle' });
    return F.svg(w, h, s, 'Energy diagram showing a carbocation intermediate that can go two ways: attack by a nucleophile gives the SN1 product, loss of a proton gives the E1 alkene');
  })();
  LT['subst.e1'] = {
    title: 'The E1 reaction',
    lead: 'The carbocation that SN1 makes has two fates. A nucleophile can add to it, or a base can take a proton from the neighbouring carbon and form a double bond. When the second happens you have E1. Both products come from the same intermediate, so SN1 and E1 always compete.',
    goals: ['Draw the E1 mechanism and predict the alkene (Zaitsev).', 'Write the rate law and explain why it matches SN1.', 'Predict whether SN1 or E1 dominates and how temperature shifts the balance.', 'Recognise acid-catalysed dehydration of alcohols as E1.'],
    body: [
      { t: 'h', x: 'Mechanism' },
      { t: 'p', x: `E1 (<i>elimination, unimolecular</i>) shares step 1 with SN1: the leaving group ionises to give a carbocation. In step 2, a weak base (usually the solvent) removes a proton from a carbon <b>adjacent</b> to the cationic carbon. The electrons of the broken C\u2013H bond become the new \u03c0 bond.${c(1)} Because the slow step involves only the substrate:` },
      { t: 'eq', x: 'rate = k [R\u2013X]' },
      { t: 'fig', svg: figBranch, cap: '<b>Figure 1.</b> One intermediate, two products. Whichever barrier from the carbocation is lower gives the major product; raising the temperature favours elimination.' },
      { t: 'h', x: 'Which alkene forms: Zaitsev\'s rule' },
      { t: 'p', x: `If the cation has more than one kind of \u03b2-hydrogen, the major product is usually the <b>more substituted alkene</b>, the one with more alkyl groups on the double bond (<b>Zaitsev\u2019s rule</b>), because it is lower in energy (see heats of hydrogenation).${c(1)} The transition state for proton loss already has partial double-bond character, so it feels the same stabilisation.` },
      { t: 'rxn', items: [M('CCC(C)(C)Br', '2-bromo-2-methylbutane'), A('EtOH, heat', 'E1'), M('CC=C(C)C', '2-methylbut-2-ene<br>(major, Zaitsev)'), { plus: true }, M('C=C(C)CC', '2-methylbut-1-ene<br>(minor)')], w: 150, h: 95, cap: '<b>Figure 2.</b> The cation can lose H from the CH<sub>2</sub> (giving the trisubstituted alkene) or from a CH<sub>3</sub> (giving the disubstituted one).' },
      { t: 'h', x: 'SN1 versus E1' },
      { t: 'p', x: `With a weak, neutral nucleophile/base and a tertiary substrate, you get a mixture. Two handles shift it:` },
      { t: 'ul', items: [
        '<b>Temperature:</b> heat favours elimination. Elimination makes two molecules from one and so has a more positive \u0394S\u00b0; since \u0394G = \u0394H \u2212 T\u0394S, a higher T makes elimination relatively more favourable.',
        '<b>Nucleophile versus base:</b> a good nucleophile that is a weak base (I<sup>\u2212</sup>, Br<sup>\u2212</sup>, RSH) favours SN1; a stronger base pushes toward E (and, when strong enough, to E2 instead).'] },
      { t: 'h', x: 'Rearrangement and dehydration' },
      { t: 'p', x: `E1 shares the rearrangement behaviour of SN1: the cation may shift to a more stable one before it loses a proton. The same mechanism explains <b>acid-catalysed dehydration of alcohols</b> (H<sub>2</sub>SO<sub>4</sub> or H<sub>3</sub>PO<sub>4</sub>, heat). The OH is protonated to make water, a good leaving group; water leaves; a base removes a proton from the cation. Tertiary alcohols dehydrate easily (about 50 \u00b0C), secondary need harsher conditions, and primary alcohols follow other pathways because primary cations are too unstable.` },
      { t: 'call', k: 'Key idea', x: 'E1 = ionization, then loss of H<sup>+</sup> from the adjacent carbon. Same slow step and same rate law as SN1; heat and a less nucleophilic medium favour E1; Zaitsev alkene is major.' }
    ],
    ex: [
      { q: 'Give the major organic product when 2-methylcyclohexanol is heated with H<sub>2</sub>SO<sub>4</sub>.', steps: ['Protonate the OH and lose water: a secondary cation at C1.', 'A hydride shift from C2 gives the tertiary 1-methylcyclohexyl cation; losing a proton from a neighbouring carbon gives the trisubstituted alkene (Zaitsev).'], a: '1-methylcyclohexene.' },
      { q: 'Heating a tertiary bromide in ethanol favours which: SN1 or E1? Why?', steps: ['Both share a slow step; the difference is the second step.', 'Elimination has \u0394S\u00b0 > 0, so higher T makes \u2212T\u0394S more favourable.'], a: 'E1 gains relative to SN1 as the temperature rises.' },
      { q: 'How many alkene products (ignoring E/Z) are possible from the 3-methylpentan-3-yl cation?', steps: ['It has two kinds of \u03b2-carbon: CH<sub>2</sub> (two equivalent ethyl groups) and the CH<sub>3</sub>.'], a: 'Two: 3-methylpent-2-ene (major, trisubstituted) and 2-ethylbut-1-ene (minor).' }
    ],
    mistakes: ['Removing a proton from the cationic carbon itself (that cannot form a C=C) or from a carbon two bonds away; the H must come from an adjacent carbon.', 'Calling every elimination E2: if the base is weak and the substrate tertiary, it is E1.', 'Forgetting that SN1 products accompany E1 products.', 'Ignoring Zaitsev\u2019s rule when there is a choice.', 'Using E1 for primary substrates.'],
    check: [
      { q: 'Why is the rate law of E1 the same as for SN1?', a: 'Both have the same rate-determining step: ionization to the carbocation.' },
      { q: 'What does heating do to the SN1/E1 ratio?', a: 'It increases the proportion of E1.' },
      { q: 'What is Zaitsev\u2019s rule?', a: 'The more substituted alkene is the major product of elimination (with small bases).' }
    ],
    src: [OS, KL, CL]
  };

  /* ================= E2 ================= */
  const figAnti = (() => {
    const w = 640, h = 250;
    let s = F.defs;
    const nm = (cx, cy, title, ang, t2) => {
      let t = F.T(cx, 24, title, { s: 13, w: 700 });
      t += `<circle cx="${cx}" cy="${cy}" r="42" fill="none" stroke="${F.INK}" stroke-width="2.2"/>`;
      const P = (a, r1, r2) => [cx + r1 * Math.sin(a * Math.PI / 180), cy - r1 * Math.cos(a * Math.PI / 180), cx + r2 * Math.sin(a * Math.PI / 180), cy - r2 * Math.cos(a * Math.PI / 180)];
      // front carbon bonds (to centre) at 0, 120, 240 ; rear carbon bonds (from ring edge) at 180+ang ...
      const front = [[0, 'H'], [120, 'CH\u2083'], [240, 'CH\u2083']];
      front.forEach(([a, l]) => { const p = P(a, 0, 62); t += F.L(p[0], p[1], p[2], p[3], { w: 2.4 }); const q = P(a, 78, 78); t += F.T(q[2], q[3] + 5, l, { s: 14, w: 700 }); });
      ang.forEach(([a, l, col]) => { const p = P(a, 42, 62); t += F.L(p[0], p[1], p[2], p[3], { w: 2.4, c: col || F.INK }); const q = P(a, 78, 78); t += F.T(q[2], q[3] + 5, l, { s: 14, w: 700, f: col || F.INK }); });
      t += F.T(cx, 236, t2, { s: 12, f: F.MUT });
      return t;
    };
    s += nm(170, 132, 'anti-periplanar (180\u00b0): E2 works', [[180, 'Br', F.ACC2], [60, 'H'], [300, 'H']], 'H and Br opposite each other');
    s += nm(470, 132, 'gauche (60\u00b0): E2 is not possible', [[60, 'Br', F.ACC2], [180, 'H'], [300, 'H']], 'H and Br only 60\u00b0 apart');
    return F.svg(w, h, s, 'Two Newman projections: on the left the H on the front carbon and the Br on the rear carbon are 180 degrees apart (anti-periplanar), the geometry required for E2; on the right they are only 60 degrees apart (gauche), so E2 cannot occur');
  })();
  LT['subst.e2'] = {
    title: 'The E2 reaction',
    lead: 'E2 is to elimination what SN2 is to substitution: one concerted step in which a strong base removes a proton while the leaving group departs. Its geometry is demanding (the H and the leaving group must be anti), and that requirement explains Zaitsev versus Hofmann products and many stereochemistry problems.',
    goals: ['Draw the E2 mechanism with three curved arrows.', 'Explain the anti-periplanar requirement and use it in a chair cyclohexane.', 'Predict Zaitsev or Hofmann products from the base used.', 'Rank substrates and explain why 3\u00b0 gives the fastest E2.'],
    body: [
      { t: 'h', x: 'Mechanism and rate law' },
      { t: 'p', x: `In E2 (<i>elimination, bimolecular</i>) the base removes a \u03b2-hydrogen as the C\u2013X bond breaks and the C=C \u03c0 bond forms, all in one step. Three bonds change at once, so there are three curved arrows: base lone pair to H, C\u2013H bond to form the \u03c0 bond, C\u2013X bond to the leaving group.${c(1)} The rate depends on both substrate and base:` },
      { t: 'eq', x: 'rate = k [R\u2013X] [base]' },
      { t: 'h', x: 'Geometry: anti-periplanar' },
      { t: 'p', x: `The orbitals of the C\u2013H and C\u2013X bonds must line up so they can overlap to form the \u03c0 bond. That alignment is best when H and X lie in the same plane on opposite sides (<b>anti-periplanar</b>, dihedral 180\u00b0). The eclipsed alternative (syn-periplanar, 0\u00b0) is higher in energy and rarely seen, and a gauche arrangement (60\u00b0) cannot react at all.${c(3)}` },
      { t: 'fig', svg: figAnti, cap: '<b>Figure 1.</b> Looking down the C\u2013C bond: for E2 the \u03b2-hydrogen must be opposite the leaving group.' },
      { t: 'h', x: 'In cyclohexanes: trans-diaxial' },
      { t: 'p', x: `In a chair, the only anti pairs on adjacent carbons are <b>trans-diaxial</b>: an axial leaving group needs an axial H on the neighbouring carbon on the opposite face. An equatorial leaving group has no anti H on a ring neighbour, so the ring must flip first. Consider 1-bromo-2-methylcyclohexane:` },
      { t: 'rxn', items: [M('C[C@H]1CCCC[C@H]1Br', 'cis isomer'), A('NaOEt, EtOH'), M('CC1=CCCCC1', '1-methylcyclohexene<br>(Zaitsev)')], w: 150, h: 95, cap: '<b>Figure 2a.</b> In one chair of the cis isomer Br is axial and the methyl is equatorial, so the C2 hydrogen is axial and anti to Br. Zaitsev elimination is possible.' },
      { t: 'rxn', items: [M('C[C@H]1CCCC[C@@H]1Br', 'trans isomer'), A('NaOEt, EtOH'), M('C1=CC(C)CCC1', '3-methylcyclohexene<br>(only product)')], w: 150, h: 95, cap: '<b>Figure 2b.</b> For the trans isomer Br is axial only in the diaxial chair, where the methyl is also axial. Then the C2 hydrogen is equatorial and not anti to Br; only the C6 hydrogen qualifies, giving the less substituted alkene, and more slowly.' },
      { t: 'h', x: 'Zaitsev versus Hofmann' },
      { t: 'p', x: `With a small base (ethoxide, methoxide, hydroxide) the more stable, more substituted <b>Zaitsev</b> alkene dominates. With a <b>bulky base</b> such as potassium <i>tert</i>-butoxide, the base reaches the more accessible, less hindered hydrogens and the less substituted <b>Hofmann</b> alkene is the major product.${c(1)}` },
      { t: 'tbl', head: ['Substrate', 'NaOEt (small)', 'KOt-Bu (bulky)'], rows: [
        ['2-bromo-2-methylbutane', '2-methylbut-2-ene (Zaitsev, ~70%)', '2-methylbut-1-ene (Hofmann, ~70%)'],
        ['2-bromobutane', 'but-2-ene (major)', 'more but-1-ene']] },
      { t: 'h', x: 'Substrate and conditions' },
      { t: 'p', x: `E2 is fastest for <b>3\u00b0 > 2\u00b0 > 1\u00b0</b>, the opposite of SN2: more alkyl groups give more \u03b2-hydrogens and a more stable alkene. It needs a strong base (HO<sup>\u2212</sup>, RO<sup>\u2212</sup>, NH<sub>2</sub><sup>\u2212</sup>) at a high enough concentration; heat favours elimination. A 1\u00b0 halide gives E2 mainly with a bulky base, because the nucleophile prefers SN2 otherwise.` },
      { t: 'call', k: 'Key idea', x: 'E2: one step, strong base, anti-periplanar H and X, Zaitsev with small bases, Hofmann with bulky ones. In rings, the leaving group and the H must be trans-diaxial.' }
    ],
    ex: [
      { q: 'What is the major product of 2-bromo-2,3-dimethylbutane with (a) NaOEt, (b) KOt-Bu?', steps: ['(a) Small base: Zaitsev, the tetrasubstituted alkene.', '(b) Bulky base: Hofmann, the less hindered methyl hydrogen.'], a: '(a) 2,3-dimethylbut-2-ene; (b) 2,3-dimethylbut-1-ene.' },
      { q: 'Why is E2 of trans-1-bromo-2-methylcyclohexane slow?', steps: ['Br must be axial, which also forces the methyl axial (the trans diaxial chair).', 'That chair is much higher in energy, so little of it is present.'], a: 'The reactive conformer is rare because both substituents are axial, and the only anti H leads to the less stable alkene.' },
      { q: 'Does (CH<sub>3</sub>)<sub>3</sub>CBr react with NaOEt by SN2 or E2?', steps: ['Tertiary: SN2 is impossible; ethoxide is a strong base.'], a: 'E2, giving 2-methylpropene.' }
    ],
    mistakes: ['Ignoring the anti requirement in rings (a cis/trans pair can give different products).', 'Using KOt-Bu and still giving Zaitsev.', 'Removing a hydrogen from the same carbon as the leaving group.', 'Assuming E2 and SN2 prefer the same substrate: they are opposite.', 'Forgetting heat favours elimination.'],
    check: [
      { q: 'What is anti-periplanar?', a: 'A geometry with the \u03b2-H and the leaving group in one plane on opposite sides (dihedral 180\u00b0).' },
      { q: 'Why does a bulky base give the Hofmann product?', a: 'It cannot easily reach the more hindered \u03b2-hydrogen that would lead to the Zaitsev alkene, so it takes the more accessible one.' },
      { q: 'What is the rate law?', a: 'rate = k[R\u2013X][base].' }
    ],
    src: [OS, KL, CL]
  };

  /* ================= Which mechanism ================= */
  LT['subst.mech'] = {
    title: 'Which mechanism? Choosing among SN2, SN1, E2 and E1',
    lead: 'Given a substrate and reagents, which of the four reactions runs? You can answer by asking three questions in order: what kind of carbon bears the leaving group, is the reagent a good nucleophile or a strong base, and what are the solvent and temperature? This lesson gives you the decision path and then the harder cases that exams use.',
    goals: ['Classify a reagent as a strong nucleophile, a strong base, bulky, or weak.', 'Apply a systematic decision procedure to 1\u00b0, 2\u00b0 and 3\u00b0 substrates.', 'Explain the special cases: bulky bases, 2\u00b0 substrates and heat.', 'Predict the major product and its stereochemistry.'],
    body: [
      { t: 'h', x: 'Step 1: the substrate' },
      { t: 'ul', items: [
        '<b>Methyl and primary:</b> SN2 (E2 only with a very bulky base). They do not form carbocations (unless allylic or benzylic).',
        '<b>Tertiary:</b> never SN2. Strong base: E2. Weak base/nucleophile: SN1 and E1 mixture.',
        '<b>Secondary:</b> any of the four, so the reagent decides.'] },
      { t: 'h', x: 'Step 2: the reagent' },
      { t: 'tbl', head: ['Reagent type', 'Examples', 'Tendency'], rows: [
        ['good nucleophile, weak base', 'I<sup>\u2212</sup>, Br<sup>\u2212</sup>, N<sub>3</sub><sup>\u2212</sup>, CN<sup>\u2212</sup>, RS<sup>\u2212</sup>, RSH', 'substitution (SN2 at 1\u00b0 and 2\u00b0)'],
        ['strong, small base and nucleophile', 'HO<sup>\u2212</sup>, MeO<sup>\u2212</sup>, EtO<sup>\u2212</sup>', '1\u00b0: SN2; 2\u00b0 and 3\u00b0: E2 (Zaitsev)'],
        ['strong, bulky base', 't-BuO<sup>\u2212</sup>, LDA, DBU', 'E2 (Hofmann), even at 1\u00b0'],
        ['weak nucleophile/base', 'H<sub>2</sub>O, ROH, RCO<sub>2</sub>H', '3\u00b0 and 2\u00b0: SN1/E1; 1\u00b0: no reaction']] },
      { t: 'h', x: 'Step 3: solvent and temperature' },
      { t: 'ul', items: [
        '<b>Polar aprotic</b> (DMSO, DMF, acetone, MeCN) enhances anionic nucleophiles: pro-SN2 (and E2).',
        '<b>Polar protic</b> (water, alcohols) stabilises ions: pro-SN1/E1, and weakens anions as nucleophiles.',
        '<b>Heat</b> favours elimination over substitution (E over S) because of the entropy term.'] },
      { t: 'fig', svg: (() => {
        const w = 640, h = 270; let s = '';
        const box = (x, y, bw, bh, t1, t2, col) => F.R(x, y, bw, bh, { f: col || F.CARD, c: F.INK, w: 1.4, r: 8 }) + F.T(x + bw / 2, y + bh / 2 + (t2 ? -3 : 5), t1, { s: 12, w: 700 }) + (t2 ? F.T(x + bw / 2, y + bh / 2 + 13, t2, { s: 11, f: F.MUT }) : '');
        const col = (x0, head, q, a, b) => {
          const cx = x0 + 95;
          s += box(x0, 28, 190, 36, head) + F.L(cx, 64, cx, 84, { w: 1.6 }) + box(x0, 84, 190, 40, q) + F.L(cx, 124, x0 + 47, 150, { w: 1.6 }) + F.L(cx, 124, x0 + 143, 150, { w: 1.6 });
          s += F.T(x0 + 24, 142, 'no', { s: 11, f: F.MUT }) + F.T(x0 + 166, 142, 'yes', { s: 11, f: F.MUT });
          s += box(x0, 150, 92, 70, a[0], a[1], 'var(--soft)') + box(x0 + 98, 150, 92, 70, b[0], b[1], 'var(--soft)');
        };
        col(10, 'methyl / primary', 'bulky strong base?', ['SN2', ''], ['E2', '(Hofmann)']);
        col(225, 'secondary', 'strong base?', ['good Nu,', 'weak base: SN2'], ['E2', '']);
        col(440, 'tertiary', 'strong base?', ['SN1 + E1', '(heat: E1)'], ['E2', '(no SN2)']);
        s += F.T(320, 246, 'Secondary with a weak nucleophile and weak base in a protic solvent: slow SN1/E1.', { s: 11.5, f: F.MUT }) + F.T(320, 262, 'Primary with a weak nucleophile and no heat: little or no reaction.', { s: 11.5, f: F.MUT });
        return F.svg(w, h, s, 'Decision chart in three columns: methyl or primary carbons give SN2 unless a bulky strong base is used, which gives E2; secondary carbons give E2 with a strong base and SN2 with a good nucleophile that is a weak base; tertiary carbons give E2 with a strong base and SN1 plus E1 otherwise');
      })(), cap: '<b>Figure 1.</b> A quick decision map. Secondary substrates are the real test: the reagent decides.' },
      { t: 'h', x: 'The secondary substrate is the interesting case' },
      { t: 'p', x: `Take 2-bromobutane. With NaI in acetone (iodide: good nucleophile, very weak base) it gives SN2. With NaOEt in ethanol (strong base) it gives mostly E2 and some SN2. With KOt-Bu it gives E2. With ethanol alone and heat, slow SN1/E1. Each different reagent type selects a different arrow.${c(1)}` },
      { t: 'rxn', items: [M('CC(C)Br', '2-bromopropane'), A('NaOEt, EtOH', 'heat'), M('C=CC', 'propene<br>(E2)')], w: 140, h: 90, cap: '<b>Figure 2.</b> A secondary halide plus a strong base: elimination.' },
      { t: 'rxn', items: [M('CC(C)Br', '2-bromopropane'), A('NaN\u2083', 'DMSO'), M('CC(C)N=[N+]=[N-]', '2-azidopropane<br>(SN2)')], w: 140, h: 90, cap: '<b>Figure 3.</b> The same substrate with azide, a good nucleophile and weak base in a polar aprotic solvent: substitution.' },
      { t: 'call', k: 'Key idea', x: 'Ask in order: substrate (1\u00b0, 2\u00b0, 3\u00b0), reagent (nucleophile, base, bulky, weak), solvent and temperature. Strong base means E2 for 2\u00b0 and 3\u00b0; good nucleophile that is a weak base means SN2 for 1\u00b0 and 2\u00b0; weak reagents with 3\u00b0 give SN1/E1.' }
    ],
    ex: [
      { q: 'Predict the major product of 1-bromobutane with KOt-Bu in t-BuOH.', steps: ['Primary substrate, strong bulky base.', 'The bulky base cannot do SN2 efficiently, so E2.'], a: 'but-1-ene.' },
      { q: 'What mechanism and product for tert-butyl chloride in warm methanol?', steps: ['Tertiary halide, weak nucleophile/base, polar protic solvent.', 'SN1 and E1; warm favours some E1 but substitution typically dominates at low T.'], a: 'SN1: tert-butyl methyl ether (major), with 2-methylpropene (E1) as a minor product.' },
      { q: 'Name the product of (S)-2-bromohexane + NaSH in acetone.', steps: ['HS<sup>\u2212</sup> is an excellent nucleophile and a weak base; acetone is aprotic; secondary substrate.', 'SN2 with inversion.'], a: '(R)-hexane-2-thiol (inversion; check the priorities: S > butyl > CH<sub>3</sub>, the same order as Br).' }
    ],
    mistakes: ['Choosing SN2 for a tertiary substrate with a strong nucleophile (it is E2).', 'Assuming ethoxide with a secondary halide gives only substitution.', 'Ignoring solvent: water favours SN1, DMSO favours SN2.', 'Calling a strong base a good nucleophile in every case: size matters.', 'Forgetting heat as a tiebreaker for elimination.'],
    check: [
      { q: 'Which substrates can undergo SN1?', a: 'Tertiary, allylic and benzylic (and some secondary).' },
      { q: 'Which reagent classes give E2 with a secondary halide?', a: 'Strong bases such as HO\u207b, RO\u207b and bulky bases.' },
      { q: 'What is the effect of raising the temperature?', a: 'It favours elimination over substitution.' }
    ],
    src: [OS, KL, CL]
  };

  /* ================= Nucleophiles, LG, solvent ================= */
  const dotsNeg = (rows, o) => {
    const w = 640, rh = 29, pl = 170, pr = 60, pt = 26, pb = 38, h = pt + pb + rows.length * rh, min = o.min, max = o.max;
    const X = v => pl + (w - pl - pr) * (v - min) / (max - min);
    let s = '';
    for (let v = Math.ceil(min / 5) * 5; v <= max; v += 5) s += F.L(X(v), pt - 6, X(v), h - pb + 4, { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(v), h - pb + 20, String(v).replace('-', '\u2212'), { s: 11, f: F.MUT });
    rows.forEach((r, i) => { const y = pt + rh * (i + 0.5); s += F.T(pl - 12, y + 5, r.l, { a: 'end', s: 12.5 }) + F.L(X(min), y, X(r.v), y, { c: F.MUT, w: 1.4 }) + `<circle cx="${X(r.v)}" cy="${y}" r="6.5" fill="${r.v > 5 ? F.ACC2 : F.ACC}" stroke="${F.INK}" stroke-width="1.3"/>` + F.T(X(r.v) + 12, y + 5, String(r.v).replace('-', '\u2212'), { a: 'start', s: 12, w: 700 }); });
    s += F.T(w - pr, h - 4, 'aqueous pK\u2090 of the conjugate acid H\u2013X (lower = better leaving group)', { a: 'end', s: 11, f: F.MUT, i: 1 });
    return F.svg(w, h, s, o.label);
  };
  const figLG = dotsNeg([{ l: 'I\u207b  (HI)', v: -10 }, { l: 'Br\u207b  (HBr)', v: -9 }, { l: 'Cl\u207b  (HCl)', v: -7 }, { l: 'TsO\u207b  (TsOH)', v: -2.8 }, { l: 'H\u2082O  (H\u2083O\u207a)', v: -1.7 }, { l: 'F\u207b  (HF)', v: 3.2 }, { l: 'HO\u207b  (H\u2082O)', v: 15.7 }, { l: 'RO\u207b  (ROH)', v: 16 }], { min: -12, max: 20, label: 'Dot plot of conjugate-acid pKa for leaving groups: iodide, bromide, chloride, tosylate and water are good (low or negative values), fluoride is poor, hydroxide and alkoxide are very poor' });
  const figSolv = (() => {
    const w = 640, h = 270;
    let s = '';
    const cx = 160, cy = 138, ang = [0, 60, 120, 180, 240, 300];
    s += F.T(cx, 22, 'in water (protic): caged by H-bonds', { s: 13, w: 700 });
    ang.forEach(a => {
      const r = a * Math.PI / 180, ox = cx + 78 * Math.cos(r), oy = cy + 78 * Math.sin(r), ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux;
      // two H atoms placed toward the central anion
      const h1 = [ox - ux * 20 + px * 11, oy - uy * 20 + py * 11], h2 = [ox - ux * 20 - px * 11, oy - uy * 20 - py * 11];
      s += F.L(ox, oy, h1[0], h1[1], { w: 1.4 }) + F.L(ox, oy, h2[0], h2[1], { w: 1.4 });
      s += `<circle cx="${h1[0]}" cy="${h1[1]}" r="4" fill="${F.ACC2}"/><circle cx="${h2[0]}" cy="${h2[1]}" r="4" fill="${F.ACC2}"/>`;
      s += `<circle cx="${ox}" cy="${oy}" r="10" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.4"/>` + F.T(ox, oy + 4, 'O', { s: 11, w: 700 });
      s += F.L(cx + ux * 20, cy + uy * 20, (h1[0] + h2[0]) / 2 - ux * 3, (h1[1] + h2[1]) / 2 - uy * 3, { c: F.ACC2, w: 1.6, d: '3 3' });
    });
    s += `<circle cx="${cx}" cy="${cy}" r="19" fill="${F.ACC}"/>` + F.T(cx, cy + 5, 'F\u207b', { s: 14, w: 700, f: '#fff' });
    s += F.T(cx, 256, 'hydrogen bonds hold the anion: lower reactivity', { s: 11.5, f: F.MUT });
    const nx = 430, fx = 540;
    s += F.T(485, 22, 'in DMSO (aprotic): naked anion', { s: 13, w: 700 });
    s += `<circle cx="${nx}" cy="${cy}" r="17" fill="${F.ACC2}"/>` + F.T(nx, cy + 5, 'Na\u207a', { s: 12.5, w: 700, f: '#fff' });
    [[-62, -46], [-64, 40], [0, 70]].forEach(([dx, dy]) => {
      const ox = nx + dx, oy = cy + dy, d = Math.hypot(dx, dy);
      s += F.L(ox + (dx / d) * -10, oy + (dy / d) * -10, nx + (dx / d) * 17, cy + (dy / d) * 17, { c: F.ACC2, w: 1.6, d: '3 3' });
      s += `<circle cx="${ox}" cy="${oy}" r="14" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.3"/>` + F.T(ox, oy + 4, 'S=O', { s: 10, w: 700 });
    });
    s += `<circle cx="${fx}" cy="${cy}" r="19" fill="${F.ACC}"/>` + F.T(fx, cy + 5, 'F\u207b', { s: 14, w: 700, f: '#fff' });
    s += F.T(fx, cy + 40, 'bare', { s: 12, f: F.MUT, i: 1 });
    s += F.T(485, 256, 'S=O oxygens solvate the cation; the anion is left free', { s: 11.5, f: F.MUT });
    return F.svg(w, h, s, 'Fluoride ion in water is surrounded by six water molecules whose hydrogens point at it and hold it by hydrogen bonds; in DMSO the sodium cation is solvated by the oxygens of DMSO while the fluoride ion is left bare and far more reactive');
  })();
  LT['subst.ln'] = {
    title: 'Nucleophiles, leaving groups and solvents',
    lead: 'The same three factors decide how fast every substitution and elimination runs. This lesson treats them one at a time, with the numbers (pK<sub>a</sub> values) that let you rank them. The rules look like a list at first; the underlying logic is just charge, size and hydrogen bonding.',
    goals: ['Rank leaving groups from the pK<sub>a</sub> of their conjugate acids.', 'Rank nucleophiles by charge, size and solvent.', 'Classify solvents as polar protic, polar aprotic or nonpolar and predict their effect.', 'Convert a poor leaving group (OH) into a good one.'],
    body: [
      { t: 'h', x: 'Leaving groups: the weaker the base, the better' },
      { t: 'p', x: `A leaving group must be able to carry away the electron pair stably. The best predictor is the pK<sub>a</sub> of its conjugate acid: the <b>stronger the acid H\u2013X, the better X<sup>\u2212</sup> as a leaving group</b>.${c(1)} Iodide leaves much more easily than fluoride, and hydroxide and alkoxides are far too basic to leave in ordinary SN2 or SN1 reactions.` },
      { t: 'fig', svg: figLG, cap: '<b>Figure 1.</b> Leaving-group ability tracks the acidity of the conjugate acid (aqueous pK<sub>a</sub> values, approximate).' + c(3) },
      { t: 'p', x: `<b>Making a poor leaving group good.</b> An alcohol\u2019s OH cannot leave as HO<sup>\u2212</sup>, but it can leave as water after protonation (HBr, H<sub>2</sub>SO<sub>4</sub>: SN1 or SN2 follows) or as tosylate after conversion to a sulfonate ester with TsCl and pyridine (an SN2-friendly route that keeps the stereocentre intact, then inverts on displacement).` },
      { t: 'rxn', items: [M('CC(C)O', 'alcohol'), A('TsCl, pyridine'), M('CC(C)OS(=O)(=O)c1ccc(C)cc1', 'isopropyl tosylate'), A('NaCN'), M('CC(C)C#N', 'nitrile (SN2)')], w: 130, h: 95, cap: '<b>Figure 2.</b> Activate OH as a tosylate, then displace it.' },
      { t: 'h', x: 'Nucleophiles' },
      { t: 'p', x: `Nucleophilicity is a <i>rate</i> property (how fast a species attacks carbon), unlike basicity, which is an equilibrium property. They are related but not identical. Four rules cover most questions:${c(2)}` },
      { t: 'ol', items: [
        '<b>Charge:</b> an anion is more nucleophilic than its neutral conjugate acid (HO<sup>\u2212</sup> > H<sub>2</sub>O; RS<sup>\u2212</sup> > RSH).',
        '<b>Across a row</b> (same size): nucleophilicity follows basicity. NH<sub>2</sub><sup>\u2212</sup> > HO<sup>\u2212</sup> > F<sup>\u2212</sup>.',
        '<b>Down a column in protic solvents:</b> larger atoms are better nucleophiles: I<sup>\u2212</sup> > Br<sup>\u2212</sup> > Cl<sup>\u2212</sup> > F<sup>\u2212</sup>, because big, polarisable atoms are less tightly solvated and can reach the carbon from farther away.',
        '<b>Sterics:</b> bulky species are weak nucleophiles but can still be strong bases (t-BuO<sup>\u2212</sup>, LDA).'] },
      { t: 'h', x: 'Solvents' },
      { t: 'tbl', head: ['Type', 'Examples', 'Effect'], rows: [
        ['polar protic (has O\u2013H or N\u2013H)', 'H<sub>2</sub>O, CH<sub>3</sub>OH, CH<sub>3</sub>CH<sub>2</sub>OH, CH<sub>3</sub>CO<sub>2</sub>H', 'solvate and stabilise ions; slows anionic nucleophiles; favours SN1/E1'],
        ['polar aprotic', 'DMSO, DMF, acetone, acetonitrile, HMPA', 'solvate cations but not anions; boosts anionic nucleophiles; favours SN2 and E2'],
        ['nonpolar', 'hexane, toluene, diethyl ether', 'dissolve organics but not salts; seldom used for ionic reactions']] },
      { t: 'fig', svg: figSolv, cap: '<b>Figure 3.</b> Why the same anion is a much better nucleophile in a polar aprotic solvent. In protic solvents the nucleophile is wrapped in hydrogen bonds that must be shed first; in DMSO the cation is solvated by the S=O oxygens while the anion is left bare. The rate difference can reach 10<sup>5</sup>.' + c(4) },
      { t: 'call', k: 'Key idea', x: 'Good leaving group = conjugate acid is a strong acid (low pK<sub>a</sub>). Good nucleophile = negative, big (in protic solvents), unhindered. Polar aprotic solvents speed SN2; polar protic solvents speed SN1.' }
    ],
    ex: [
      { q: 'Which leaving group is best: F<sup>\u2212</sup>, Cl<sup>\u2212</sup>, Br<sup>\u2212</sup>, I<sup>\u2212</sup>, HO<sup>\u2212</sup>?', steps: ['Compare the pK<sub>a</sub> of the conjugate acids: HI \u221210, HBr \u22129, HCl \u22127, HF 3.2, H<sub>2</sub>O 15.7.'], a: 'I<sup>\u2212</sup> (HI is the strongest acid).' },
      { q: 'Which is the faster SN2 nucleophile in methanol: Br<sup>\u2212</sup> or Cl<sup>\u2212</sup>? And in DMSO?', steps: ['In protic solvents, larger anions are less tightly solvated: Br<sup>\u2212</sup> wins.', 'In DMSO, solvation is not a factor, so the more basic (smaller) anion, Cl<sup>\u2212</sup>, is faster.'], a: 'Methanol: Br\u207b. DMSO: Cl\u207b.' },
      { q: 'Choose a solvent to speed up the reaction of 1-bromobutane with NaN<sub>3</sub>.', steps: ['An SN2 reaction with an anionic nucleophile.', 'Polar aprotic leaves the anion unsolvated.'], a: 'DMSO (or DMF, acetonitrile).' }
    ],
    mistakes: ['Treating basicity and nucleophilicity as identical.', 'Saying F\u207b is the best nucleophile among halides in methanol.', 'Using HO\u207b as a leaving group.', 'Calling acetone a protic solvent. It has no O\u2013H.', 'Forgetting that the order of halide nucleophilicity reverses between protic and aprotic solvents.'],
    check: [
      { q: 'What does the pK<sub>a</sub> of H\u2013X tell you?', a: 'How good X is as a leaving group: lower pK<sub>a</sub> means weaker base X\u207b and a better leaving group.' },
      { q: 'Why is I\u207b a better nucleophile than F\u207b in methanol?', a: 'F\u207b is strongly solvated by hydrogen bonds; I\u207b is larger, more polarisable and less solvated.' },
      { q: 'How do you convert an alcohol into a better electrophile?', a: 'Protonate it (to make water leave) or convert it to a tosylate with TsCl and pyridine.' }
    ],
    src: [OS, KL, CL, PK]
  };
})();
