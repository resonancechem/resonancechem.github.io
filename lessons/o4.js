/* Orgo I, Alkene Reactions: textbook lessons for Learn mode (Markovnikov, anti-Markovnikov, halogenation, oxidation and hydrogenation, carbocations, stereochemistry, energy diagrams). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS7 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 7 "Alkenes: Structure and Reactivity" (electrophilic addition, Markovnikov\u2019s rule, carbocation structure and stability, the Hammond postulate, carbocation rearrangements).' };
  const OS8 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 8 "Alkenes: Reactions and Synthesis" (halogenation, halohydrins, hydration by oxymercuration and by hydroboration, hydrogenation, epoxidation, dihydroxylation, ozonolysis, radical addition of HBr).' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapters 6 (Substitution and Elimination basics, energy diagrams), 8 (Addition Reactions of Alkenes) and 9 (Alkynes, hydroboration).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapter 20 (Electrophilic Addition to Alkenes) and Chapter 15 (Reactions and Mechanisms, energy profiles).' };
  const KH = { c: 'Kharasch, M. S.; Mayo, F. R. The Peroxide Effect in the Addition of Reagents to Unsaturated Compounds. I. The Addition of Hydrogen Bromide to Allyl Bromide. J. Am. Chem. Soc. 1933, 55, 2468-2496.' };
  const RK = { c: 'Roberts, I.; Kimball, G. E. The Halogenation of Ethylenes. J. Am. Chem. Soc. 1937, 59, 947-948 (the halonium ion).' };
  const HM = { c: 'Hammond, G. S. A Correlation of Reaction Rates. J. Am. Chem. Soc. 1955, 77, 334-338.' };
  const AB = { c: 'Aue, D. H.; Bowers, M. T. Stabilities of Positive Ions from Equilibrium Gas-Phase Basicity Measurements. In Gas Phase Ion Chemistry, Vol. 2; Bowers, M. T., Ed.; Academic Press: New York, 1979 (hydride affinities of carbocations).' };
  const KI = { c: 'Kistiakowsky, G. B.; Ruhoff, J. R.; Smith, H. A.; Vaughan, W. E. Heats of Organic Reactions. IV. Hydrogenation of Some Olefins. J. Am. Chem. Soc. 1935, 57, 876-882; and 1936, 58, 137-145.' };

  const lab = (x, y, t, o = {}) => F.T(x, y + 5, t, Object.assign({ s: 15, w: 700 }, o));
  const arrowP = (d, col) => `<path d="${d}" fill="none" stroke="${col || F.ACC2}" stroke-width="2.4" marker-end="url(#lar)" style="color:${col || F.ACC2}"/>`;
  const A = (top, sub) => ({ arrow: top, sub: sub || '' });
  const M = (s, cap) => ({ s, c: cap });

  /* smooth energy profile through alternating extrema. pts: {x,y,t,n,pos} ; x in 0..1, y in 0..1 (energy) */
  const profile = (pts, o = {}) => {
    const w = o.w || 640, h = o.h || 250, pl = 50, pr = 24, pt = 24, pb = 36, W = w - pl - pr, H = h - pt - pb;
    const X = v => pl + W * v, Y = v => pt + H - H * v;
    let s = F.defs + F.L(pl, pt, pl, pt + H, { c: F.MUT, w: 1.4 }) + F.L(pl, pt + H, w - pr, pt + H, { c: F.MUT, w: 1.4 });
    s += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${F.MUT}" text-anchor="middle">free energy</text>` + F.T(pl + W / 2, h - 8, 'reaction coordinate', { s: 12, f: F.MUT });
    let d = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      for (let k = 0; k <= 24; k++) { const t = k / 24, e = (1 - Math.cos(Math.PI * t)) / 2, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * e; d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); }
    }
    s += `<path d="${d}" fill="none" stroke="${F.ACC}" stroke-width="3.2"/>`;
    pts.forEach(p => {
      if (p.flat) s += F.L(X(p.x) - 26, Y(p.y), X(p.x) + 26, Y(p.y), { w: 3 });
      const up = p.pos ? p.pos === 'up' : p.t === 'ts';
      s += F.T(X(p.x), Y(p.y) + (up ? -12 : 20), p.n, { s: 12, w: 700, f: p.t === 'ts' ? F.ACC2 : F.INK });
    });
    if (o.notes) s += o.notes(X, Y);
    return F.svg(w, h, s, o.label);
  };

  /* ================= 1. Markovnikov ================= */
  LT['alkene.mk'] = {
    title: 'Markovnikov additions: HX, hydration and ether formation',
    lead: 'The C=C double bond is an electron-rich region that acids attack readily. When H\u2013X, water or an alcohol adds across an alkene under acidic conditions, the same pattern appears every time: the proton goes on one carbon, a carbocation forms on the other, and the nucleophile lands on that carbocation. Learn why, and every Markovnikov reaction becomes one story.',
    goals: ['Draw the two-step mechanism of HX addition to an alkene.', 'Predict the regiochemistry (Markovnikov) and explain it using carbocation stability (more substituted cations are more stable; a later lesson in this unit covers why in depth).', 'Give the product of acid-catalysed hydration, alkoxymercuration and oxymercuration-demercuration.', 'Recognise when a carbocation rearrangement can interfere.'],
    body: [
      { t: 'h', x: 'The alkene as a nucleophile' },
      { t: 'p', x: `A \u03c0 bond is weaker than a \u03c3 bond and its electrons sit above and below the molecular plane, exposed to approaching electrophiles. In a typical <b>electrophilic addition</b> the \u03c0 electrons attack an electrophile (here H<sup>+</sup>), the \u03c0 bond is replaced by two new \u03c3 bonds, and the net result is that one \u03c0 bond becomes two \u03c3 bonds (an exothermic exchange).${c(1)}` },
      { t: 'h', x: 'HX addition: the mechanism' },
      { t: 'ol', items: [
        '<b>Protonation (slow).</b> The \u03c0 bond attacks the H of H\u2013X. The H\u2013X bond breaks and X<sup>\u2212</sup> leaves. A carbocation forms on the carbon that did <i>not</i> receive the hydrogen.',
        '<b>Capture (fast).</b> The halide (a nucleophile) attacks the empty p orbital of the carbocation, forming the C\u2013X bond.'] },
      { t: 'rxn', items: [M('C=CC', 'propene'), A('HBr', 'step 1: \u03c0 bond attacks H'), M('C[CH+]C', 'secondary carbocation')], w: 140, h: 90, cap: '<b>Figure 1a.</b> Step 1 (slow). The proton goes to the terminal carbon so that the positive charge lands on the middle carbon, which is secondary.' },
      { t: 'rxn', items: [M('C[CH+]C', 'carbocation'), A('Br\u207b', 'step 2: halide attacks C\u207a'), M('CC(C)Br', '2-bromopropane<br>(Markovnikov product)')], w: 140, h: 90, cap: '<b>Figure 1b.</b> Step 2 (fast). Bromide donates a lone pair to the empty p orbital.' },
      { t: 'h', x: 'Markovnikov\u2019s rule, and why it is true' },
      { t: 'p', x: `When an unsymmetrical alkene adds H\u2013X, the hydrogen goes to the carbon that already has more hydrogens, and X goes to the carbon with fewer. Equivalent statement: <b>the nucleophile ends up on the more substituted carbon.</b>${c(1)} The reason is the intermediate. Propene could be protonated at either end, giving a 2\u00b0 cation (protonation at C1) or a 1\u00b0 cation (protonation at C2). The more substituted cation is more stable (the Carbocations lesson explains why), forms faster (Hammond postulate) and therefore leads to the product. This is called <b>regioselectivity</b>: the reaction can give two constitutional isomers and strongly favours one.` },
      { t: 'tbl', head: ['Reaction', 'Reagents', 'What adds', 'Regiochemistry'], rows: [
        ['hydrohalogenation', 'HCl, HBr or HI', 'H and X', 'Markovnikov; rearrangements possible'],
        ['hydration', 'H<sub>2</sub>O, cat. H<sub>2</sub>SO<sub>4</sub> (or H<sub>3</sub>O<sup>+</sup>)', 'H and OH', 'Markovnikov; reversible; rearrangements possible'],
        ['ether formation', 'ROH, cat. H<sub>2</sub>SO<sub>4</sub>', 'H and OR', 'Markovnikov; rearrangements possible'],
        ['oxymercuration-demercuration', '1. Hg(OAc)<sub>2</sub>, H<sub>2</sub>O  2. NaBH<sub>4</sub>', 'H and OH', 'Markovnikov; <b>no rearrangement</b>'],
        ['alkoxymercuration-demercuration', '1. Hg(OAc)<sub>2</sub>, ROH  2. NaBH<sub>4</sub>', 'H and OR', 'Markovnikov; no rearrangement']] },
      { t: 'h', x: 'Hydration and ethers' },
      { t: 'p', x: `With water and a catalytic strong acid, the alkene is first protonated to the carbocation; water (the nucleophile) attacks it and a final deprotonation gives the alcohol. Using an alcohol instead of water gives an ether by the identical mechanism. The reaction is an equilibrium: dilute acid and excess water push toward the alcohol, hot concentrated acid pushes back to the alkene (dehydration).${c(2)}` },
      { t: 'rxn', items: [M('CC(C)=C', '2-methylpropene'), A('H\u2082O', 'cat. H\u2082SO\u2084'), M('CC(C)(C)O', 'tert-butyl alcohol')], w: 140, h: 90, cap: '<b>Figure 2a.</b> Hydration. The proton goes to the CH<sub>2</sub> carbon to give the tertiary cation, which water then attacks.' },
      { t: 'rxn', items: [M('CC(C)=C', '2-methylpropene'), A('CH\u2083OH', 'cat. H\u2082SO\u2084'), M('CC(C)(C)OC', 'tert-butyl methyl ether')], w: 140, h: 90, cap: '<b>Figure 2b.</b> Ether formation. The same cation, captured by methanol instead of water.' },
      { t: 'h', x: 'Oxymercuration-demercuration: Markovnikov without rearrangement' },
      { t: 'p', x: `Mercuric acetate, Hg(OAc)<sub>2</sub>, reacts with an alkene in water to form a cyclic mercurinium ion, a bridged intermediate that behaves like a very stabilised carbocation. Water attacks the more substituted carbon (the one with more positive character) from the back side. Sodium borohydride then replaces Hg with H. Because a free carbocation never forms, <b>there is no rearrangement</b>, which makes this the method of choice when you want a Markovnikov alcohol from an alkene that would rearrange in acid.${c(2)}` },
      { t: 'call', k: 'Key idea', x: 'In every Markovnikov addition the question is: where is the more stable carbocation (or cation-like carbon)? Put the nucleophile there. If a free carbocation is involved, check for a rearrangement.' }
    ],
    ex: [
      { q: 'Predict the product of 1-methylcyclohexene + HBr.', steps: ['Protonate the CH carbon (the one with H) so the cation forms on the ring carbon bearing CH<sub>3</sub>: a tertiary cation.', 'Br<sup>\u2212</sup> attacks that carbon.'], a: '1-bromo-1-methylcyclohexane.' },
      { q: 'What is the product of 3-methylbut-1-ene with H<sub>2</sub>O and cat. H<sub>2</sub>SO<sub>4</sub>?', steps: ['Protonation at C1 gives a secondary cation at C2.', 'A hydride on C3 can shift to C2, giving a tertiary cation at C3.', 'Water adds to the tertiary cation.'], a: 'Mainly 2-methylbutan-2-ol (rearranged), not 3-methylbutan-2-ol.' },
      { q: 'How would you convert 3,3-dimethylbut-1-ene to 3,3-dimethylbutan-2-ol without rearrangement?', steps: ['Acid-catalysed hydration would rearrange (methyl shift).', 'Use oxymercuration-demercuration: Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, then NaBH<sub>4</sub>.'], a: 'Hg(OAc)<sub>2</sub>/H<sub>2</sub>O, then NaBH<sub>4</sub>.' }
    ],
    mistakes: ['Putting H on the carbon that already has fewer hydrogens (the reverse of Markovnikov).', 'Drawing the nucleophile attacking the \u03c0 bond directly. The \u03c0 bond attacks the electrophile first.', 'Ignoring rearrangements when a secondary cation sits next to a tertiary C\u2013H or a quaternary carbon.', 'Forgetting that hydration is reversible and needs excess water.', 'Using HBr with peroxides and expecting Markovnikov: peroxides reverse the regiochemistry (next lesson).'],
    check: [
      { q: 'Why does the proton in HBr add to the CH<sub>2</sub> end of propene?', a: 'It generates the more stable secondary carbocation on the middle carbon instead of a primary cation.' },
      { q: 'Which step of HX addition is rate-determining?', a: 'The first step, protonation of the alkene to form the carbocation.' },
      { q: 'What is the advantage of oxymercuration-demercuration over acid-catalysed hydration?', a: 'No carbocation rearrangement and no need for strong acid or equilibrium control.' }
    ],
    src: [OS7, OS8, KL]
  };

  /* ================= 2. Anti-Markovnikov ================= */
  LT['alkene.anti'] = {
    title: 'Anti-Markovnikov additions: hydroboration and radical HBr',
    lead: 'Markovnikov chemistry puts the oxygen or halogen on the more substituted carbon. Sometimes you need the opposite, a primary alcohol from a terminal alkene. Two reactions deliver it by completely different mechanisms: hydroboration-oxidation (a concerted, borane-based route) and the radical addition of HBr. Both are on every exam.',
    goals: ['Give the products and regiochemistry of hydroboration-oxidation.', 'State that hydroboration is a syn addition with no rearrangement.', 'Explain why peroxides reverse the regiochemistry of HBr addition, and why only HBr does this.', 'Choose between Markovnikov and anti-Markovnikov routes to a target alcohol.'],
    body: [
      { t: 'h', x: 'Hydroboration-oxidation' },
      { t: 'p', x: `Borane (BH<sub>3</sub>, used as BH<sub>3</sub>\u00b7THF) has an empty p orbital on boron and three B\u2013H bonds. In one <b>concerted</b> step it adds across the C=C: boron attaches to one carbon and hydrogen to the other, through a four-membered transition state. No carbocation forms.${c(2)} Boron goes to the <b>less substituted</b> carbon (it is less hindered, and that carbon carries less positive charge in the TS), so hydrogen goes to the more substituted one. The second stage replaces boron by OH using hydrogen peroxide and base, with retention of configuration.` },
      { t: 'ol', items: [
        '<b>BH<sub>3</sub>\u00b7THF</b> (or 9-BBN): adds B and H <b>syn</b> (same face) to the alkene, B on the less substituted carbon.',
        '<b>H<sub>2</sub>O<sub>2</sub>, NaOH</b>: converts each C\u2013B bond into C\u2013OH with the same stereochemistry.'] },
      { t: 'rxn', items: [M('CC=C', 'propene'), A('1. BH\u2083\u00b7THF', '2. H\u2082O\u2082, NaOH'), M('CCCO', 'propan-1-ol<br>(anti-Markovnikov)')], w: 150, h: 90, cap: '<b>Figure 1.</b> Hydroboration-oxidation gives the alcohol that acid-catalysed hydration cannot: OH on the terminal carbon.' },
      { t: 'p', x: `The net result is <b>syn addition of H and OH across the double bond, with anti-Markovnikov regiochemistry and no rearrangement.</b> Because boron comes in on one face, the new H and the new OH end up on the same face of a ring or alkene.${c(2)}` },
      { t: 'rxn', items: [M('CC1=CCCC1', '1-methylcyclopentene'), A('1. BH\u2083\u00b7THF', '2. H\u2082O\u2082, NaOH'), M('C[C@@H]1CCC[C@H]1O', 'trans-2-methylcyclopentanol<br>(racemic)')], w: 150, h: 100, cap: '<b>Figure 2.</b> The H and OH add to the same face, so the new H (on the carbon that bears the CH<sub>3</sub>) is cis to the new OH. That leaves the CH<sub>3</sub> and the OH trans to each other. The enantiomer forms equally (boron can attack either face).' },
      { t: 'h', x: 'Radical addition of HBr (the peroxide effect)' },
      { t: 'p', x: `When HBr adds to an alkene in the presence of peroxides (ROOR) or light, the product is anti-Markovnikov. The mechanism is a radical chain, first shown by Kharasch and Mayo:${c(5)}` },
      { t: 'ol', items: [
        '<b>Initiation:</b> RO\u2013OR breaks homolytically (heat or light) to give two RO\u2022; RO\u2022 + H\u2013Br \u2192 ROH + Br\u2022.',
        '<b>Propagation 1:</b> Br\u2022 adds to the alkene at the <i>less</i> substituted carbon, so the unpaired electron ends up on the <b>more</b> substituted carbon (the more stable radical).',
        '<b>Propagation 2:</b> that carbon radical abstracts H from H\u2013Br, giving the alkyl bromide and a new Br\u2022, which continues the chain.',
        '<b>Termination:</b> two radicals combine.'] },
      { t: 'rxn', items: [M('CC=C', 'propene'), A('HBr', 'ROOR (peroxides) or light'), M('CCCBr', '1-bromopropane<br>(anti-Markovnikov)')], w: 150, h: 90, cap: '<b>Figure 3.</b> With peroxides HBr gives the primary bromide. Here the bromine, not the proton, is the first atom to add.' },
      { t: 'p', x: `The reversal depends on the radical being more stable on the more substituted carbon, which is the same stability order as carbocations (3\u00b0 > 2\u00b0 > 1\u00b0). Only HBr works this way. H\u2013Cl has a bond too strong (431 kJ/mol) for the final H-abstraction step to be favourable, and with H\u2013I the first step (I\u2022 adding to the alkene) is endothermic, so the chain does not propagate.` },
      { t: 'tbl', head: ['I want...', 'Use', 'Regiochemistry', 'Stereochemistry'], rows: [
        ['Markovnikov alcohol', 'H<sub>3</sub>O<sup>+</sup> or Hg(OAc)<sub>2</sub>/NaBH<sub>4</sub>', 'OH on more substituted C', 'mixed (planar cation); Hg step is anti, but NaBH<sub>4</sub> scrambles it'],
        ['anti-Markovnikov alcohol', 'BH<sub>3</sub>\u00b7THF; H<sub>2</sub>O<sub>2</sub>, NaOH', 'OH on less substituted C', 'syn'],
        ['Markovnikov bromide', 'HBr', 'Br on more substituted C', 'mixed'],
        ['anti-Markovnikov bromide', 'HBr, ROOR', 'Br on less substituted C', 'mixed']] },
      { t: 'call', k: 'Watch out', x: 'Hydroboration gives OH on the <b>less</b> substituted carbon but does <b>not</b> change the alkene\u2019s carbon skeleton and never rearranges. Radical HBr is not "HBr + a different regiochemistry rule": it is a different mechanism, which is why it only works for HBr.' }
    ],
    ex: [
      { q: 'Give the product of 2-methylbut-2-ene + (1) BH<sub>3</sub>\u00b7THF, (2) H<sub>2</sub>O<sub>2</sub>, NaOH.', steps: ['The alkene carbons are C2 (tertiary, two CH<sub>3</sub>) and C3 (secondary, one CH<sub>3</sub>).', 'Boron goes to the less substituted carbon, C3; hydrogen goes to C2.', 'Oxidation puts OH on C3. C3 now has four different groups, so a stereocenter forms (racemic mixture).'], a: '3-methylbutan-2-ol (racemic).' },
      { q: 'How would you make 1-bromohexane from hex-1-ene?', steps: ['The bromine must end up on the terminal carbon: anti-Markovnikov.', 'Use HBr with peroxides.'], a: 'HBr, ROOR (or hv).' },
      { q: 'What is the major product of 1-hexene + HCl with peroxides?', steps: ['The peroxide effect does not operate for HCl.', 'The ordinary ionic Markovnikov addition happens instead.'], a: '2-chlorohexane.' }
    ],
    mistakes: ['Applying the peroxide effect to HCl or HI.', 'Drawing a carbocation in hydroboration. There is none; the step is concerted.', 'Forgetting the oxidation step. Alkylboranes themselves are not alcohols.', 'Putting H and OH on opposite faces. Hydroboration is syn.', 'Using hydroboration-oxidation and then worrying about rearrangement. It does not occur.'],
    check: [
      { q: 'Where does boron attach in hydroboration of a terminal alkene?', a: 'To the terminal (less substituted, less hindered) carbon.' },
      { q: 'Why does Br\u2022 add to the terminal carbon of an alkene?', a: 'So that the unpaired electron appears on the more substituted carbon, which gives the more stable radical.' },
      { q: 'Syn or anti: hydroboration-oxidation?', a: 'Syn: H and OH add to the same face.' }
    ],
    src: [OS8, KL, CL, OS7, KH]
  };

  /* ================= 3. Halogenation and halohydrins ================= */
  const dashB = (x0, y0, x1, y1) => { let q = ''; const n = 6, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), px = -dy / L, py = dx / L; for (let i = 1; i <= n; i++) { const t = i / n, x = x0 + dx * t, y = y0 + dy * t, w = 1 + 4.2 * t; q += F.L(x - px * w, y - py * w, x + px * w, y + py * w, { w: 1.6 }); } return q; };
  const figBromonium = (() => {
    let s = F.defs;
    // reactants
    s += F.L(40, 127, 110, 127, { w: 2.6 }) + F.L(40, 133, 110, 133, { w: 2.6 }) + F.T(40, 156, 'C', { s: 13, w: 700 }) + F.T(110, 156, 'C', { s: 13, w: 700 });
    s += F.T(52, 62, 'Br', { s: 16, w: 700 }) + F.L(66, 58, 94, 58, { w: 2.2 }) + F.T(108, 62, 'Br', { s: 16, w: 700 });
    s += arrowP('M70 122 Q54 100 52 74') + arrowP('M80 53 Q94 38 106 48', F.ACC2);
    s += F.T(75, 186, 'alkene + Br\u2013Br', { s: 12, f: F.MUT });
    // bromonium
    s += F.T(175, 132, '\u2192', { s: 30 });
    s += F.L(230, 134, 310, 134, { w: 2.6 }) + F.L(230, 134, 270, 84, { w: 2.6 }) + F.L(310, 134, 270, 84, { w: 2.6 }) + F.T(270, 74, 'Br\u207a', { s: 17, w: 700 });
    s += F.T(216, 138, 'C', { s: 13, w: 700 }) + F.T(324, 138, 'C', { s: 13, w: 700 });
    s += F.T(240, 200, 'Br\u207b', { s: 16, w: 700, f: F.ACC2 }) + arrowP('M236 186 Q226 164 232 146');
    s += F.T(270, 222, 'bromonium ion (bridged)', { s: 12, f: F.MUT });
    // product
    s += F.T(355, 132, '\u2192', { s: 30 });
    s += F.L(405, 134, 475, 134, { w: 2.6 }) + dashB(405, 134, 388, 170) + F.T(378, 186, 'Br', { s: 15, w: 700 }) + wedge(475, 134, 492, 96) + F.T(496, 84, 'Br', { s: 15, w: 700 });
    s += F.T(440, 222, 'anti addition product', { s: 12, f: F.MUT });
    return F.svg(560, 232, s, 'Mechanism of bromine addition: the alkene pi bond attacks one bromine to form a bridged bromonium ion; bromide then attacks a carbon from the side opposite the bridge, so the two bromines end up on opposite faces');
  })();
  function wedge(x0, y0, x1, y1) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * 4.5, ny = dx / L * 4.5; return `<polygon points="${x0},${y0} ${x1 + nx},${y1 + ny} ${x1 - nx},${y1 - ny}" fill="${F.INK}"/>`; }
  LT['alkene.hal'] = {
    title: 'Halogenation and halohydrins: the bridged halonium ion',
    lead: 'Bromine and chlorine add to alkenes in a way that looks simple on paper (two halogens on adjacent carbons) but is stereochemically precise: the two atoms always add to opposite faces. The reason is a three-membered ring intermediate, the halonium ion. Once you can draw it, halogenation, halohydrin formation and several later reactions all become predictable.',
    goals: ['Draw the mechanism of Br<sub>2</sub> addition through a bromonium ion.', 'Explain why the addition is anti and give the stereochemical outcome for cyclic and acyclic alkenes.', 'Predict the regiochemistry of halohydrin formation (X<sub>2</sub>/H<sub>2</sub>O) and haloether formation.', 'Convert a halohydrin to an epoxide with base.'],
    body: [
      { t: 'h', x: 'Dihalogenation' },
      { t: 'p', x: `Br<sub>2</sub> or Cl<sub>2</sub> in an inert solvent (CH<sub>2</sub>Cl<sub>2</sub> or CCl<sub>4</sub>) adds across a C=C to give a <b>vicinal</b> (1,2-) dihalide. As a Br<sub>2</sub> molecule approaches, the \u03c0 electrons polarize the Br\u2013Br bond; the alkene attacks one bromine, and the other leaves as Br<sup>\u2212</sup>. Instead of a free carbocation the result is a <b>bromonium ion</b>: a three-membered ring in which Br<sup>+</sup> bridges both carbons.${c(5)} The ring explains the stereochemistry: the bridging Br blocks one face of the molecule, so the nucleophile Br<sup>\u2212</sup> can only attack from the opposite face (backside attack, like SN2).` },
      { t: 'fig', svg: figBromonium, cap: '<b>Figure 1.</b> Bromine addition. Step 1: the \u03c0 bond attacks Br\u2013Br to give a bridged bromonium ion. Step 2: bromide opens the ring from the opposite face. The two Br atoms end up on opposite faces: <b>anti addition</b>.' },
      { t: 'rxn', items: [M('C1=CCCCC1', 'cyclohexene'), A('Br\u2082', 'CH\u2082Cl\u2082'), M('Br[C@H]1CCCC[C@@H]1Br', 'trans-1,2-dibromocyclohexane<br>(racemic)')], w: 150, h: 105, cap: '<b>Figure 2.</b> Anti addition to a ring gives the trans product (both enantiomers in equal amounts, because the bromonium ion can form on either face and be opened at either carbon).' },
      { t: 'h', x: 'Halohydrins: when water joins in' },
      { t: 'p', x: `If the reaction is run in water (or an aqueous solvent) the solvent is a far larger pool of nucleophile than the few bromide ions, so water attacks the bromonium ion instead. The product is a <b>halohydrin</b>: Br on one carbon and OH on the adjacent one. The addition is still anti. The regiochemistry is Markovnikov-like: <b>water attacks the more substituted carbon</b>, because in the unsymmetrical bromonium ion the C\u2013Br bond to that carbon is longer and weaker and that carbon carries more of the positive charge. So <b>OH goes on the more substituted carbon; Br on the less substituted one.</b>${c(1)}` },
      { t: 'rxn', items: [M('CC=C', 'propene'), A('Br\u2082, H\u2082O', 'or NBS, H\u2082O'), M('CC(O)CBr', '1-bromopropan-2-ol')], w: 150, h: 95, cap: '<b>Figure 3.</b> Halohydrin formation. OH ends up on C2 (more substituted), Br on C1. NBS (N-bromosuccinimide) in aqueous DMSO supplies a low, steady concentration of Br<sub>2</sub> and is used when ordinary Br<sub>2</sub> would give too much dibromide.' },
      { t: 'p', x: `If the solvent is an alcohol, ROH attacks instead of water and the product is a <b>\u03b2-haloether</b> (Br on one carbon, OR on the other), again anti and again with RO on the more substituted carbon. Treating a halohydrin with base removes the O\u2013H proton and the resulting alkoxide displaces the neighbouring halide in an intramolecular SN2 (it must attack from the back, so the OH and Br must be anti, as they are). The product is an <b>epoxide</b>.` },
      { t: 'tbl', head: ['Conditions', 'Nucleophile that opens the ion', 'Product'], rows: [
        ['Br<sub>2</sub> or Cl<sub>2</sub>, CH<sub>2</sub>Cl<sub>2</sub>', 'Br<sup>\u2212</sup> (or Cl<sup>\u2212</sup>)', 'anti vicinal dihalide'],
        ['Br<sub>2</sub> (or NBS), H<sub>2</sub>O', 'H<sub>2</sub>O', 'halohydrin (OH on the more substituted C)'],
        ['Br<sub>2</sub>, ROH', 'ROH', '\u03b2-haloether (OR on the more substituted C)'],
        ['halohydrin + NaOH', 'internal O<sup>\u2212</sup>', 'epoxide']] },
      { t: 'call', k: 'Key idea', x: 'The bridge is the story: it makes the addition <b>anti</b>, it prevents rearrangement, and it makes the more substituted carbon the site of attack by the nucleophile. Fluorine and iodine are not used with this chemistry (F<sub>2</sub> is too violent; the diiodides are unstable).' }
    ],
    ex: [
      { q: 'Predict the product of cis-but-2-ene + Br<sub>2</sub> and say whether it is chiral.', steps: ['Anti addition to the cis alkene.', 'The two new stereocenters come out (2<i>R</i>,3<i>R</i>) and (2<i>S</i>,3<i>S</i>) in equal amounts.'], a: 'A racemic mixture of (2R,3R)- and (2S,3S)-2,3-dibromobutane (trans-but-2-ene would give the meso compound).' },
      { q: 'What is the product of 1-methylcyclohexene + Br<sub>2</sub>, H<sub>2</sub>O?', steps: ['The alkene carbon bearing CH<sub>3</sub> is more substituted, so OH goes there.', 'Br goes on the neighbouring CH carbon, anti to OH.'], a: 'trans-2-bromo-1-methylcyclohexan-1-ol (OH and Br on opposite faces).' },
      { q: 'How would you convert propene to propylene oxide (methyloxirane) in two steps?', steps: ['First make the halohydrin: Br<sub>2</sub>, H<sub>2</sub>O.', 'Then treat with base (NaOH) for the intramolecular SN2 ring closure.'], a: '1. Br<sub>2</sub>, H<sub>2</sub>O; 2. NaOH (gives 2-methyloxirane).' }
    ],
    mistakes: ['Drawing a free carbocation in the bromination of an alkene. A bridged ion, not an open cation, is formed.', 'Making a syn dibromide.', 'Putting OH on the less substituted carbon of a halohydrin.', 'Forgetting that halohydrin formation needs water as the solvent, not just as a trace.', 'Drawing the halohydrin closure with OH and Br cis. The back-side attack needs them anti.'],
    check: [
      { q: 'Why does bromine add anti?', a: 'The bromonium bridge blocks one face, so Br<sup>\u2212</sup> must attack the opposite face.' },
      { q: 'In a halohydrin from an unsymmetrical alkene, which carbon bears OH?', a: 'The more substituted carbon.' },
      { q: 'Why can\u2019t an alkene dibrominated this way undergo a carbocation rearrangement?', a: 'No free carbocation is formed; the bromonium ion is bridged.' }
    ],
    src: [OS8, KL, CL, OS7, RK]
  };

  /* ================= 4. Oxidation and hydrogenation ================= */
  LT['alkene.ox'] = {
    title: 'Oxidation and hydrogenation: epoxides, diols, ozonolysis and H\u2082',
    lead: 'Besides adding H\u2013X across a double bond, you can add oxygen, add hydrogen, or tear the double bond apart entirely. Each of these has a reagent you need to recognise, a clean product, and a stereochemical fingerprint (syn or anti) that is worth memorising as a set.',
    goals: ['Recognise the reagents for epoxidation, syn and anti dihydroxylation, ozonolysis and catalytic hydrogenation.', 'Predict the products, including stereochemistry.', 'Distinguish reductive from oxidative ozonolysis workups.', 'Explain why hydrogenation is syn and how heats of hydrogenation measure alkene stability.'],
    body: [
      { t: 'h', x: 'Epoxidation' },
      { t: 'p', x: `A <b>peroxy acid</b> such as <b>mCPBA</b> (meta-chloroperoxybenzoic acid) transfers an oxygen atom to a C=C in one concerted step, forming an <b>epoxide</b> (oxirane), a three-membered ring with oxygen. The addition is <b>syn</b> and <b>stereospecific</b>: a cis alkene gives a cis (meso, for a symmetric one) epoxide and a trans alkene gives a trans epoxide.${c(1)}` },
      { t: 'h', x: 'Dihydroxylation: syn or anti' },
      { t: 'ul', items: [
        '<b>Syn diol:</b> OsO<sub>4</sub> (cat.) with NMO as the reoxidant, or cold dilute basic KMnO<sub>4</sub>. Both oxygens are delivered from a cyclic intermediate on one face of the alkene. (Os is toxic, KMnO<sub>4</sub> often over-oxidises.)',
        '<b>Anti diol:</b> epoxidation (mCPBA) followed by ring opening with aqueous acid (H<sub>3</sub>O<sup>+</sup>), or water attacking from the back of the epoxide.'] },
      { t: 'rxn', items: [M('C1=CCCCC1', 'cyclohexene'), A('mCPBA'), M('C1CCC2OC2C1', 'cyclohexene oxide (an epoxide)')], w: 140, h: 100, cap: '<b>Figure 1a.</b> Epoxidation with a peroxy acid.' },
      { t: 'rxn', items: [M('C1=CCCCC1', 'cyclohexene'), A('1. OsO\u2084, NMO', 'or cold KMnO\u2084, NaOH'), M('O[C@H]1CCCC[C@H]1O', 'cis-cyclohexane-1,2-diol')], w: 140, h: 100, cap: '<b>Figure 1b.</b> Syn dihydroxylation. Opening the epoxide of Figure 1a with H<sub>3</sub>O<sup>+</sup> would give the trans diol instead.' },
      { t: 'h', x: 'Ozonolysis: cutting the double bond' },
      { t: 'p', x: `Ozone (O<sub>3</sub>) adds to the C=C and, after rearrangement, forms an ozonide. A workup then determines what you get. Each C=C is replaced by two C=O bonds.${c(1)}` },
      { t: 'tbl', head: ['Workup', 'Reagents', 'Product from RCH= carbons', 'Product from R<sub>2</sub>C= carbons'], rows: [
        ['reductive', '1. O<sub>3</sub>  2. Zn/AcOH or Me<sub>2</sub>S', 'aldehyde (RCHO)', 'ketone (R<sub>2</sub>C=O)'],
        ['oxidative', '1. O<sub>3</sub>  2. H<sub>2</sub>O<sub>2</sub>', 'carboxylic acid (RCOOH)', 'ketone (R<sub>2</sub>C=O)']] },
      { t: 'rxn', items: [M('CC1=CCCCC1', '1-methylcyclohexene'), A('1. O\u2083', '2. Me\u2082S'), M('CC(=O)CCCCC=O', '6-oxoheptanal')], w: 150, h: 90, cap: '<b>Figure 2.</b> Ozonolysis of a cyclic alkene opens the ring and leaves one carbonyl at each former alkene carbon: the substituted carbon becomes a ketone, the CH carbon an aldehyde.' },
      { t: 'p', x: `Hot, acidic or concentrated KMnO<sub>4</sub> cleaves alkenes the way an oxidative ozonolysis does (RCH= becomes RCO<sub>2</sub>H). Ozonolysis is a classic structure-determination tool: identifying the carbonyl fragments lets you reassemble the alkene.` },
      { t: 'h', x: 'Catalytic hydrogenation' },
      { t: 'p', x: `H<sub>2</sub> with a metal catalyst (Pd/C, Pt/C or PtO<sub>2</sub>, Raney Ni) reduces C=C to C\u2013C. Both H atoms are delivered from the metal surface to the same face of the alkene, so the addition is <b>syn</b>. The reaction is exothermic (about 120 kJ/mol per C=C). The heat released, the <b>heat of hydrogenation</b>, measures alkene stability: the more stable the alkene, the less heat it releases when converted to the same alkane. A benzene ring is not hydrogenated under these mild conditions (it is aromatic). Esters, amides, carboxylic acids and most carbonyls are left alone; C\u2261C and nitro, azide and many other groups are reduced.${c(1)}${c(4)}` },
      { t: 'call', k: 'Key idea', x: 'Stereochemical fingerprints: <b>syn</b>: mCPBA, OsO<sub>4</sub>, cold KMnO<sub>4</sub>, hydroboration, H<sub>2</sub>/Pd. <b>anti</b>: Br<sub>2</sub>, X<sub>2</sub>/H<sub>2</sub>O, epoxide opening by H<sub>3</sub>O<sup>+</sup>. (Oxymercuration\u2019s Hg step is anti, but the NaBH<sub>4</sub> step scrambles the C\u2013H stereocentre, so the overall result is not stereospecific.) Memorise this list.' },
      { t: 'call', k: 'In practice', x: 'Margarine and shortening were once made by partial hydrogenation of vegetable oils: H<sub>2</sub> with a nickel or palladium catalyst adds across some of the C=C bonds, turning liquid oils into spreadable solids. Partial hydrogenation also converts some cis double bonds into trans, which is why it created trans fats.' }
    ],
    ex: [
      { q: 'Give the product of trans-but-2-ene + (1) mCPBA, (2) H<sub>3</sub>O<sup>+</sup>.', steps: ['mCPBA gives the trans epoxide (syn addition keeps the trans geometry).', 'Aqueous acid opens the epoxide by backside attack: net anti addition of two OH.', 'Epoxidation (syn) followed by backside opening gives overall anti dihydroxylation.', 'Anti addition to a trans alkene with identical ends gives the meso diol (syn addition would give the racemic pair).'], a: 'meso-butane-2,3-diol (anti addition to the trans alkene).' },
      { q: 'What are the products of the ozonolysis (O<sub>3</sub>, then Me<sub>2</sub>S) of (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>2</sub>CH<sub>3</sub>?', steps: ['The disubstituted carbon becomes a ketone: acetone.', 'The CH carbon becomes an aldehyde: propanal.'], a: 'Acetone and propanal.' },
      { q: 'Which alkene releases less heat on hydrogenation, 1-butene or trans-2-butene?', steps: ['Both give butane.', 'The more stable alkene starts lower in energy, so less heat is released.', 'trans-2-Butene is more substituted and trans.'], a: 'trans-2-butene (about 116 kJ/mol versus 127 kJ/mol).' }
    ],
    mistakes: ['Giving a syn diol from mCPBA then H<sub>3</sub>O<sup>+</sup> (that sequence is anti).', 'Giving aldehydes for an oxidative workup (H<sub>2</sub>O<sub>2</sub> oxidises them to acids).', 'Forgetting that hydrogenation is syn, which matters for cyclic alkenes and disubstituted alkenes.', 'Expecting mild hydrogenation to reduce a benzene ring or an ester.', 'Confusing the meaning of a larger heat of hydrogenation: it means a <i>less</i> stable alkene.'],
    check: [
      { q: 'Which reagent gives a syn diol: OsO<sub>4</sub> or mCPBA then H<sub>3</sub>O<sup>+</sup>?', a: 'OsO<sub>4</sub>.' },
      { q: 'What does ozonolysis (reductive workup) of cyclohexene give?', a: 'Hexanedial (a dialdehyde): the ring is opened and each former alkene carbon becomes a CHO.' },
      { q: 'Why is hydrogenation of alkenes syn?', a: 'Both H atoms are transferred from the catalyst surface to one face of the alkene.' }
    ],
    src: [OS8, KL, CL, KI]
  };

  /* ================= 5. Carbocations ================= */
  const figCat = F.bars([0, 42, 63, 81], ['CH\u2083\u207a', '1\u00b0 (ethyl)', '2\u00b0 (isopropyl)', '3\u00b0 (t-butyl)'], { ymax: 100, ticks: 5, dec: 0, vdec: 0, ylabel: 'stability vs CH\u2083\u207a (kcal/mol)', hi: [3], label: 'Bar chart of carbocation stability relative to the methyl cation in kilocalories per mole: ethyl 42, isopropyl 63, tert-butyl 81' });
  LT['alkene.cat'] = {
    title: 'Carbocations and rearrangements',
    lead: 'Carbocations are the intermediates behind every Markovnikov addition, SN1 and E1 reaction in this course. Their stability decides the regiochemistry, the rate, and whether the carbon skeleton changes. The final skill is the hardest: spotting when a less stable cation can turn into a more stable one by a 1,2-shift.',
    goals: ['Rank carbocations by stability and explain why (hyperconjugation, induction, resonance).', 'Draw a carbocation as a trigonal planar sp<sup>2</sup> carbon with an empty p orbital.', 'Predict hydride and methyl (alkyl) shifts.', 'Predict the products of a reaction that includes a rearrangement.'],
    body: [
      { t: 'h', x: 'Structure of a carbocation' },
      { t: 'p', x: `A carbocation carbon has three substituents and an empty p orbital: it is <b>sp<sup>2</sup>, trigonal planar</b>, and is both positive and electron-deficient (only six valence electrons).${c(1)} The empty p orbital is the electrophilic site: a nucleophile attacks it from either face of the plane, which is why attack on a stereogenic carbocation gives a racemic mixture.` },
      { t: 'h', x: 'Why more substituted is more stable' },
      { t: 'p', x: `Alkyl groups stabilise an adjacent positive charge in two ways. <b>Hyperconjugation:</b> the filled C\u2013H or C\u2013C \u03c3 bond next to the empty p orbital overlaps with it, spreading the positive charge slightly. A tertiary cation has up to nine such adjacent C\u2013H bonds; a methyl cation has none. <b>Induction:</b> alkyl carbons are slightly electron-donating compared with hydrogen, so they supply electron density through the \u03c3 framework.` },
      { t: 'fig', svg: figCat, cap: '<b>Figure 1.</b> Gas-phase stabilisation relative to the methyl cation (differences in hydride affinity, approximate values).' + c(5) + ' The first alkyl group adds about 42 kcal/mol and the second and third add about 20 each; the gaps are smaller in solution, but the order never changes.' },
      { t: 'p', x: `<b>Resonance</b> stabilises even more. Allylic and benzylic cations are delocalized over several atoms, so a <i>primary</i> allylic or benzylic cation is about as stable as a secondary alkyl cation. A cation next to a lone pair (as in an oxocarbenium, R<sub>2</sub>C=OR<sup>+</sup>) is the most stabilised of all. The full order for typical cases:` },
      { t: 'eq', x: 'methyl < primary < secondary < tertiary   (increasing stability)\nresonance-stabilized cations (allyl, benzyl) are about one class more stable than the alkyl cation of the same substitution; an oxocarbenium (C=O\u207a\u2013R) is more stable still' },
      { t: 'h', x: 'Rearrangements: 1,2-shifts' },
      { t: 'p', x: `A carbocation can rearrange if a neighbouring carbon holds a hydrogen or an alkyl group that can slide over, turning the cation into a more stable one. The shift is a very fast intramolecular step in which the two electrons in the migrating bond move with the group.${c(2)}` },
      { t: 'ul', items: [
        '<b>1,2-hydride shift:</b> an H with its bonding pair moves from the carbon next to the cation to the cationic carbon. The positive charge moves to the carbon the H left.',
        '<b>1,2-methyl (alkyl) shift:</b> the same, for an alkyl group. Needed when the adjacent carbon is quaternary and has no H.',
        '<b>Ring expansion:</b> a cation next to a strained ring (cyclobutylmethyl cation, for example) can expand the ring to relieve strain.'] },
      { t: 'rxn', items: [M('C[CH+]C(C)C', '2\u00b0 cation<br>(3-methylbutan-2-yl)'), A('1,2-H shift'), M('CC[C+](C)C', '3\u00b0 cation<br>(2-methylbutan-2-yl)')], w: 140, h: 95, cap: '<b>Figure 2a.</b> A hydride shift: the H on the neighbouring carbon moves with its bonding pair, and the positive charge moves to where the H came from.' },
      { t: 'rxn', items: [M('C[CH+]C(C)(C)C', '2\u00b0 cation<br>(3,3-dimethylbutan-2-yl)'), A('1,2-CH\u2083 shift'), M('CC(C)[C+](C)C', '3\u00b0 cation<br>(2,3-dimethylbutan-2-yl)')], w: 140, h: 95, cap: '<b>Figure 2b.</b> A methyl shift, needed when the adjacent carbon is quaternary and has no H to give.' },
      { t: 'p', x: `<b>When to expect a rearrangement.</b> Ask three questions in order. (1) Is there a free carbocation (HX or H<sub>3</sub>O<sup>+</sup> addition, SN1, E1 and dehydration)? (2) Is the first cation 1\u00b0 or 2\u00b0? (3) Does a neighbouring carbon carry an H or alkyl group that would convert it into a 3\u00b0 (or resonance-stabilised) cation? If yes to all three, expect both unrearranged and rearranged products, with the rearranged one usually dominant. Reactions with no free cation (hydroboration, oxymercuration, halonium chemistry, SN2) do not rearrange.` },
      { t: 'call', k: 'Key idea', x: 'A rearrangement only happens if the new cation is <i>more</i> stable (or equally stable, with a driving force such as ring strain relief). A tertiary-to-secondary shift does not happen.' }
    ],
    ex: [
      { q: 'Rank: (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>, CH<sub>3</sub>CH<sub>2</sub><sup>+</sup>, (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup>, CH<sub>3</sub><sup>+</sup> from most to least stable.', steps: ['Count the alkyl groups on the carbocation carbon: 3, 1, 2, 0.', 'More alkyl groups, more hyperconjugation.'], a: '(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> > (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup> > CH<sub>3</sub>CH<sub>2</sub><sup>+</sup> > CH<sub>3</sub><sup>+</sup>.' },
      { q: 'What is the major product of 3,3-dimethylbut-1-ene + HCl?', steps: ['Protonation at C1 gives the secondary cation at C2.', 'C3 is quaternary: a methyl group shifts to C2, moving the charge to C3.', 'C3 is now tertiary (it holds two CH<sub>3</sub> and one other carbon). Cl<sup>\u2212</sup> attacks.'], a: '2-chloro-2,3-dimethylbutane (rearranged, major) with some 3-chloro-2,2-dimethylbutane.' },
      { q: 'Will the cation from 2-methylbutan-2-ol (loss of OH<sub>2</sub>) rearrange?', steps: ['The cation is already tertiary.', 'No shift gives a more stable cation.'], a: 'No.' }
    ],
    mistakes: ['Shifting a group to make a <i>less</i> stable cation.', 'Moving the whole carbon skeleton. Only a single H or alkyl group (with its bonding electrons) migrates to the adjacent carbon.', 'Drawing the cation as sp<sup>3</sup> or pyramidal.', 'Looking for rearrangements in SN2, hydroboration or oxymercuration.', 'Forgetting that an allylic or benzylic cation can be as stable as a tertiary one.'],
    check: [
      { q: 'What is the hybridization and shape of a carbocation carbon?', a: 'sp<sup>2</sup>, trigonal planar, with an empty p orbital perpendicular to the plane.' },
      { q: 'Why does a carbocation next to a quaternary carbon rearrange by a methyl shift?', a: 'There is no H on the quaternary carbon, so a methyl group migrates instead, converting a 2\u00b0 cation to a 3\u00b0 cation.' },
      { q: 'Which reaction avoids rearrangement: H<sub>3</sub>O<sup>+</sup> hydration or oxymercuration?', a: 'Oxymercuration (no free carbocation).' }
    ],
    src: [OS7, KL, CL, OS8, AB]
  };

  /* ================= 6. Stereochemistry of additions ================= */
  LT['alkene.st'] = {
    title: 'Stereochemistry of additions: syn, anti, meso and racemic',
    lead: 'Knowing that a reaction is syn or anti is half of the stereochemistry. The other half is applying that fact to a specific alkene and naming the result: a single enantiomer, a racemic pair, a meso compound, a mixture of diastereomers. This lesson organises the reactions of the previous lessons into one table and then shows how to turn syn or anti into a drawn answer.',
    goals: ['Classify each alkene reaction as syn, anti or non-stereospecific.', 'Predict whether a given alkene and reagent will give a meso compound, a racemic mixture or a mixture of diastereomers.', 'Draw the product of a stereospecific addition to a cyclic or acyclic alkene.', 'Explain why achiral starting materials give racemic mixtures.'],
    body: [
      { t: 'h', x: 'Three words you need' },
      { t: 'ul', items: [
        '<b>Syn addition:</b> both new groups add to the same face of the alkene.',
        '<b>Anti addition:</b> the new groups add to opposite faces.',
        '<b>Stereospecific:</b> the stereoisomer of the starting material determines the stereoisomer of the product (cis gives one thing, trans gives another).'] },
      { t: 'tbl', head: ['Reaction', 'Face selectivity', 'Mechanistic reason'], rows: [
        ['H<sub>2</sub>, Pd/C', 'syn', 'both H atoms delivered by the metal surface'],
        ['BH<sub>3</sub>; H<sub>2</sub>O<sub>2</sub>, NaOH', 'syn', 'concerted four-centre addition'],
        ['mCPBA (epoxidation)', 'syn', 'concerted O transfer'],
        ['OsO<sub>4</sub> or cold KMnO<sub>4</sub>', 'syn', 'cyclic osmate (or manganate) ester'],
        ['Br<sub>2</sub>, Cl<sub>2</sub>', 'anti', 'bridged halonium ion, backside opening'],
        ['Br<sub>2</sub>, H<sub>2</sub>O (halohydrin)', 'anti', 'same'],
        ['epoxide + H<sub>3</sub>O<sup>+</sup> or HO<sup>\u2212</sup>', 'anti', 'SN2 backside attack at the epoxide carbon'],
        ['Hg(OAc)<sub>2</sub>, H<sub>2</sub>O (then NaBH<sub>4</sub>)', 'not stereospecific overall', 'Hg step is anti (mercurinium ion); NaBH<sub>4</sub> step scrambles the stereocentre'],
        ['HX, H<sub>2</sub>O/H<sup>+</sup>, ROH/H<sup>+</sup>', 'none (mixture of both)', 'planar carbocation attacked from either face']] },
      { t: 'h', x: 'Turning syn or anti into a drawn answer' },
      { t: 'p', x: `<b>For a cyclic alkene</b> draw the ring flat, put the two new groups on the faces demanded (both wedges or both dashes for syn; one of each for anti), and add the enantiomer if the product is chiral and both faces are equally accessible.` },
      { t: 'p', x: `<b>For an acyclic alkene</b> syn addition to a trans alkene and anti addition to a cis alkene both give the racemic pair (or a pair of enantiomers); syn addition to a cis alkene and anti addition to a trans alkene give the meso compound when the two new groups are identical. Reduce it to a rule you can use without drawing:` },
      { t: 'tbl', head: ['Alkene', 'syn addition (OsO<sub>4</sub>, cold KMnO<sub>4</sub>, mCPBA)', 'anti addition (Br<sub>2</sub>, epoxide opening)'], rows: [
        ['cis-but-2-ene (symmetric ends)', 'meso', 'racemic (R,R + S,S)'],
        ['trans-but-2-ene (symmetric ends)', 'racemic (R,R + S,S)', 'meso']] },
      { t: 'mols', items: [{ s: 'C[C@H](Br)[C@@H](C)Br', c: 'meso-2,3-dibromobutane<br>from trans-but-2-ene + Br<sub>2</sub>' }, { s: 'C[C@H](Br)[C@H](C)Br', c: '(2<i>S</i>,3<i>S</i>) (and its enantiomer)<br>from cis-but-2-ene + Br<sub>2</sub>' }, { s: 'C[C@H](O)[C@@H](C)O', c: 'meso-butane-2,3-diol<br>from cis-but-2-ene + OsO<sub>4</sub>' }, { s: 'C[C@H](O)[C@H](C)O', c: '(2<i>S</i>,3<i>S</i>) (and enantiomer)<br>from trans-but-2-ene + OsO<sub>4</sub>' }], w: 150, h: 100, cap: '<b>Figure 1.</b> The four outcomes of the table. Anti addition to the cis alkene or syn addition to the trans alkene gives the chiral (racemic) product; the other two combinations give the meso compound.' },
      { t: 'h', x: 'Why are the products racemic?' },
      { t: 'p', x: `If the alkene, the reagent and the medium are all achiral, the two faces of the alkene (or the two ends of a bridged ion) are mirror-image options with equal energies, so both enantiomers form in equal amounts. A single enantiomer is obtained only when something chiral (an enzyme, a chiral catalyst or reagent) is in the reaction.${c(2)} When the product has two stereocenters, anti or syn addition fixes their <i>relative</i> configuration but not the absolute one, so you draw one structure and write "racemic" or "+ enantiomer".` },
      { t: 'rxn', items: [M('CC1=CCCCC1', '1-methylcyclohexene'), A('1. BH\u2083\u00b7THF', '2. H\u2082O\u2082, NaOH'), M('C[C@@H]1CCCC[C@H]1O', 'trans-2-methylcyclohexanol<br>(racemic)')], w: 150, h: 100, cap: '<b>Figure 2.</b> Syn addition of H and OH to a trisubstituted ring alkene: the new H is cis to the new OH, so the CH<sub>3</sub> and OH are trans. Boron may add from either face, giving both enantiomers.' },
      { t: 'call', k: 'Key idea', x: 'Cis + syn or trans + anti gives the "same-type" product; cis + anti or trans + syn gives the other. For a symmetrical alkene, "same type" means meso for syn-from-cis and anti-from-trans, and racemic otherwise.' }
    ],
    ex: [
      { q: 'What is the product of cyclopentene + OsO<sub>4</sub> (NMO)?', steps: ['Syn addition of two OH to the same face of the ring.', 'The product has two stereocenters but is achiral (an internal mirror plane).'], a: 'cis-cyclopentane-1,2-diol (meso).' },
      { q: 'Predict the stereochemical outcome of trans-but-2-ene + mCPBA, then H<sub>3</sub>O<sup>+</sup>.', steps: ['Epoxidation is syn: trans-2,3-dimethyloxirane (a chiral racemate).', 'Ring opening is anti (backside attack).', 'Anti hydroxylation of a trans alkene gives the meso diol.'], a: 'meso-butane-2,3-diol.' },
      { q: 'Does Br<sub>2</sub> addition to cyclohexene give a pair of enantiomers, a single stereoisomer, or a meso compound?', steps: ['Anti addition gives the trans dibromide.', 'trans-1,2-dibromocyclohexane is chiral (no mirror plane) and forms as a racemate.'], a: 'A racemic pair of trans enantiomers.' }
    ],
    mistakes: ['Writing "meso" for any dibromide, without checking cis/trans and syn/anti.', 'Treating carbocation reactions as syn or anti: the planar cation is attacked from both faces.', 'Drawing a single enantiomer from achiral reactants and reagents.', 'Forgetting that the epoxide opening is anti even though epoxide formation is syn.', 'Confusing syn addition (same face) with cis (the geometry of a ring).'],
    check: [
      { q: 'Why does anti addition of Br<sub>2</sub> to cis-but-2-ene give a racemic mixture?', a: 'The two bromines are added on opposite faces, giving the (R,R) and (S,S) products from equally likely attack on either face.' },
      { q: 'What is the stereochemistry of hydrogenation of a cycloalkene?', a: 'Syn: both H atoms add to the same face.' },
      { q: 'Which gives a meso diol from cis-but-2-ene, OsO<sub>4</sub> or mCPBA then H<sub>3</sub>O<sup>+</sup>?', a: 'OsO<sub>4</sub> (syn). The epoxide route (anti) gives the racemate.' }
    ],
    src: [OS8, KL, CL]
  };

  /* ================= 7. Energy diagrams & stability ================= */
  const figTwoStep = profile([
    { x: 0.1, y: 0.30, n: 'reactants', t: 'min', flat: 1 },
    { x: 0.3, y: 0.84, n: 'TS\u2081', t: 'ts' },
    { x: 0.52, y: 0.55, n: 'intermediate', t: 'min', pos: 'down' },
    { x: 0.74, y: 0.68, n: 'TS\u2082', t: 'ts' },
    { x: 0.92, y: 0.12, n: 'products', t: 'min', flat: 1 }
  ], { h: 270, label: 'Two-step energy diagram: reactants climb to a first transition state, fall into an intermediate, climb a smaller second transition state and fall to products lower than the reactants', notes: (X, Y) => {
    const dbl = (x, y1, y2) => `<path d="M${x} ${y1} L${x} ${y2}" stroke="${F.INK}" stroke-width="1.6" stroke-dasharray="4 3" marker-start="url(#lar)" marker-end="url(#lar)" fill="none" style="color:${F.INK}"/>`;
    return dbl(X(0.19), Y(0.84) + 4, Y(0.30) - 4) + F.T(X(0.19) - 8, (Y(0.84) + Y(0.30)) / 2 + 4, '\u0394G\u2021\u2081', { s: 12, a: 'end', f: F.ACC2, w: 700 })
      + F.L(X(0.92) - 26, Y(0.30), X(0.92) + 8, Y(0.30), { c: F.MUT, w: 1.2, d: '3 3' }) + dbl(X(0.92) + 4, Y(0.30) + 3, Y(0.12) - 4) + F.T(X(0.92) + 10, (Y(0.30) + Y(0.12)) / 2 + 4, '\u0394G\u00b0 < 0', { s: 12, a: 'start', f: F.ACC2, w: 700 });
  } });
  const figHammond = (() => {
    const mk = (ox, early) => {
      const w = 290, h = 214, pl = 24, pt = 34, pb = 44, H = h - pt - pb;
      const X = v => ox + pl + (w - 2 * pl) * v, Y = v => pt + H - H * v;
      const ys = early ? [0.6, 0.9, 0.2] : [0.2, 0.9, 0.6];
      const pts = [[0.1, ys[0]], [early ? 0.38 : 0.62, ys[1]], [0.9, ys[2]]];
      let d = ''; for (let i = 0; i < 2; i++) for (let k = 0; k <= 24; k++) { const t = k / 24, e = (1 - Math.cos(Math.PI * t)) / 2, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * e; d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); }
      let s = F.L(X(0), Y(0), X(1), Y(0), { c: F.MUT, w: 1.2 }) + `<path d="${d}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
      s += F.L(X(0.1) - 14, Y(ys[0]), X(0.1) + 14, Y(ys[0]), { w: 3 }) + F.L(X(0.9) - 14, Y(ys[2]), X(0.9) + 14, Y(ys[2]), { w: 3 });
      s += F.T(X(0.1), Y(ys[0]) + (early ? -12 : 20), 'reactant', { s: 11.5, f: F.MUT, a: 'start' }) + F.T(X(0.9), Y(ys[2]) + (early ? 20 : -12), 'product', { s: 11.5, f: F.MUT, a: 'end' });
      s += F.T(X(pts[1][0]), Y(ys[1]) - 9, 'TS', { s: 12.5, w: 700, f: F.ACC2 });
      s += F.T(ox + w / 2, 18, early ? 'exergonic step' : 'endergonic step', { s: 14, w: 700 });
      s += F.T(ox + w / 2, h - 10, early ? 'early TS: looks like the reactant' : 'late TS: looks like the product', { s: 12, f: F.MUT });
      return s;
    };
    return F.svg(640, 214, mk(10, true) + mk(330, false), 'Hammond postulate: an exergonic step has an early transition state that resembles the reactants, an endergonic step has a late transition state that resembles the products');
  })();
  const figStab = F.bars([137, 126, 120, 116, 113, 111], ['ethene', 'propene', 'cis-2-', 'trans-2-', '2-methyl-2-', '2,3-diMe-2-'], { sub: ['', '', 'butene', 'butene', 'butene', 'butene'], ymin: 100, ymax: 140, ticks: 4, dec: 0, vdec: 0, ylabel: '\u0394H hydrogenation (kJ/mol released)', hi: [5], label: 'Bar chart of heats of hydrogenation in kilojoules per mole: ethene 137, propene 126, cis-2-butene 120, trans-2-butene 116, 2-methyl-2-butene 113, 2,3-dimethyl-2-butene 111' });
  LT['alkene.energy'] = {
    title: 'Energy diagrams, the Hammond postulate and alkene stability',
    lead: 'An energy diagram is the one picture that holds a whole reaction: how much energy it needs to get started, how many steps it has, which step is slow, and whether the products are lower than the reactants. Reading one fluently lets you answer a dozen different exam questions from a single sketch. This lesson also connects the diagram to numbers: equilibrium constants and the stability of alkenes.',
    goals: ['Label reactants, transition states, intermediates and products on an energy diagram.', 'Decide whether a reaction is exergonic or endergonic, and identify the rate-determining step.', 'Apply the Hammond postulate to compare transition states and barriers.', 'Convert between \u0394G\u00b0 and K, and rank alkenes by stability.'],
    body: [
      { t: 'h', x: 'Reading the diagram' },
      { t: 'p', x: `The vertical axis is free energy; the horizontal axis is the <b>reaction coordinate</b>, the progress from reactants to products. Peaks are <b>transition states</b> (TS, \u2021): the highest-energy arrangement along each step, which cannot be isolated. Valleys between peaks are <b>intermediates</b>: real, though short-lived, species such as carbocations. The number of peaks equals the number of steps, and the number of valleys between them equals the number of intermediates.${c(1)}` },
      { t: 'fig', svg: figTwoStep, cap: '<b>Figure 1.</b> A two-step reaction like HBr addition. Two peaks, one valley (the carbocation). The first barrier is higher than the second, so step 1 is rate-determining. The products sit below the reactants, so the overall reaction is exergonic.' },
      { t: 'h', x: 'Thermodynamics versus kinetics' },
      { t: 'ul', items: [
        '<b>\u0394G\u00b0 = G(products) \u2212 G(reactants)</b>. If negative the reaction is <b>exergonic</b> (products favoured at equilibrium); if positive it is <b>endergonic</b>.',
        '<b>\u0394G\u2021 (activation energy)</b> = G(TS) \u2212 G(reactant). It controls the <i>rate</i>. A reaction can be strongly exergonic and still be slow if the barrier is high.',
        'The <b>rate-determining step</b> is the step with the highest-energy transition state relative to the preceding low-energy species (usually the highest peak).'] },
      { t: 'h', x: 'The Hammond postulate' },
      { t: 'p', x: `<b>The transition state of a step resembles the species closer to it in energy.</b>${c(6)} In a strongly exergonic step the TS is close in energy to the reactant, so it is <i>early</i> and looks like the reactant. In an endergonic step the TS is close to the product, so it is <i>late</i> and looks like the product. The practical conclusion: for an endergonic step, such as the formation of a carbocation, anything that stabilises the product (here the cation) also stabilises the TS, so it lowers the barrier and speeds up the reaction. That is why tertiary substrates ionise faster than primary ones.` },
      { t: 'fig', svg: figHammond, cap: '<b>Figure 2.</b> Hammond postulate. Left: a step that releases energy has an early TS that resembles the reactant. Right: a step that absorbs energy has a late TS that resembles the product.' },
      { t: 'h', x: '\u0394G\u00b0 and the equilibrium constant' },
      { t: 'eq', x: '\u0394G\u00b0 = \u2212RT ln K = \u22122.303 RT log K' },
      { t: 'p', x: `At 25 \u00b0C, RT = 2.48 kJ/mol (0.593 kcal/mol), so 2.303 RT = 5.71 kJ/mol (1.36 kcal/mol). That gives a ready rule of thumb: <b>every 5.7 kJ/mol (1.4 kcal/mol) of \u0394G\u00b0 changes K by a factor of 10.</b> A \u0394G\u00b0 of \u221211.4 kJ/mol gives K = 100; +5.7 gives K = 0.1. K, remember, only tells you about the equilibrium, not the speed.` },
      { t: 'h', x: 'What makes an alkene stable?' },
      { t: 'p', x: `Alkene stability follows substitution: <b>tetrasubstituted > trisubstituted > disubstituted > monosubstituted > ethene</b>, and within a disubstituted pair <b>trans > cis</b> because the cis alkyl groups crowd each other. The reasons are hyperconjugation (alkyl C\u2013H bonds donate into the \u03c0* orbital) and the greater strength of C(sp<sup>2</sup>)\u2013C(sp<sup>3</sup>) over C(sp<sup>3</sup>)\u2013C(sp<sup>3</sup>) bonds. The experimental measure is the heat of hydrogenation: the same alkane is formed, so a smaller heat release means a more stable starting alkene.${c(5)}` },
      { t: 'fig', svg: figStab, cap: '<b>Figure 3.</b> Heats of hydrogenation (approximate values). Each additional alkyl substituent on the double bond lowers the heat released: about 10 kJ/mol for the first substituent, tapering to 2 to 3 kJ/mol for the last; trans-2-butene is about 4 kJ/mol more stable than cis. Note the y axis starts at 100.' },
      { t: 'call', k: 'Key idea', x: 'Height of the peak = speed. Position of the end level = equilibrium. Number of peaks = number of steps. Hammond links the two: a stable intermediate means a low barrier before it.' }
    ],
    ex: [
      { q: 'A diagram has three peaks and two valleys, with the second peak highest. How many steps and intermediates are there? Which step is rate-determining?', steps: ['Peaks = steps = 3.', 'Valleys between peaks = intermediates = 2.', 'The rate-determining step passes over the highest peak.'], a: '3 steps, 2 intermediates; the second step is rate-determining.' },
      { q: 'A reaction has \u0394G\u00b0 = \u221217 kJ/mol at 25 \u00b0C. Estimate K.', steps: ['17 \u00f7 5.7 \u2248 3.0.', 'K \u2248 10<sup>3</sup>.'], a: 'K \u2248 10<sup>3</sup> (about 1000).' },
      { q: 'Which alkene gives the larger heat of hydrogenation: 2-methylbut-1-ene or 2-methylbut-2-ene?', steps: ['Both give the same alkane (isopentane), so their heats of hydrogenation compare their stabilities directly.', '2-Methylbut-2-ene is trisubstituted; 2-methylbut-1-ene is disubstituted, so it is less stable.', 'The less stable alkene releases more heat.'], a: '2-methylbut-1-ene (about 119 kJ/mol versus 113 kJ/mol).' }
    ],
    mistakes: ['Confusing a transition state (a peak) with an intermediate (a valley).', 'Assuming a very exergonic reaction must be fast.', 'Using \u0394G\u00b0 to compare rates or \u0394G\u2021 to compare equilibria.', 'Reading the Hammond postulate backwards: the TS looks like the species closer to it in energy.', 'Saying that the more substituted alkene releases <i>more</i> heat on hydrogenation. It releases less.'],
    check: [
      { q: 'What does a very early transition state look like?', a: 'The reactant (typical of a strongly exergonic step).' },
      { q: 'How is the overall \u0394G\u00b0 of a multistep reaction determined?', a: 'By the difference between the final products and the initial reactants, regardless of the intermediates.' },
      { q: 'What factor changes K for each 5.7 kJ/mol of \u0394G\u00b0 at 25 \u00b0C?', a: 'A factor of 10.' }
    ],
    src: [OS7, KL, CL, OS8, KI, HM]
  };
})();
