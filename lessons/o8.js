/* Orgo I, Radical Reactions: textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 10 "Organohalides" (radical halogenation of alkanes, allylic bromination with NBS, radical stability) and Section 6.? on radical reactions of alkenes.' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapter 11 (Radical Reactions).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapter 37 (Radical Reactions).' };
  const HA = { c: 'Hammond, G. S. A Correlation of Reaction Rates. J. Am. Chem. Soc. 1955, 77, 334-338.' };
  const BE = { c: 'Blanksby, S. J.; Ellison, G. B. Bond Dissociation Energies of Organic Molecules. Acc. Chem. Res. 2003, 36, 255-263.' };
  const M = (s, cap) => ({ s, c: cap });
  const A = (top, sub, h) => ({ arrow: top, sub: sub || '', h });
  OS.c = OS.c.replace(' and Section 6.? on radical reactions of alkenes', '');

  /* ---------- chain mechanism cycle ---------- */
  const figCycle = (() => {
    const w = 640, h = 270;
    let s = F.defs;
    const box = (x, y, bw, bh, t1, t2) => F.R(x, y, bw, bh, { f: F.CARD, c: F.INK, w: 1.6, r: 10 }) + F.T(x + bw / 2, y + bh / 2 - 2, t1, { s: 15, w: 700 }) + F.T(x + bw / 2, y + bh / 2 + 18, t2, { s: 11.5, f: F.MUT });
    s += box(40, 50, 220, 56, 'R\u2013H  +  X\u2022', 'radical attacks the alkane') + box(380, 50, 220, 56, 'R\u2022  +  H\u2013X', 'alkyl radical formed') + box(380, 168, 220, 56, 'R\u2022  +  X\u2013X', 'radical attacks X\u2082') + box(40, 168, 220, 56, 'R\u2013X  +  X\u2022', 'product; X\u2022 is regenerated');
    s += `<path d="M262 78 L378 78" fill="none" stroke="${F.ACC2}" stroke-width="2.6" marker-end="url(#lar)" style="color:${F.ACC2}"/>`;
    s += `<path d="M490 108 L490 166" fill="none" stroke="${F.ACC2}" stroke-width="2.6" marker-end="url(#lar)" style="color:${F.ACC2}"/>`;
    s += `<path d="M378 196 L262 196" fill="none" stroke="${F.ACC2}" stroke-width="2.6" marker-end="url(#lar)" style="color:${F.ACC2}"/>`;
    s += `<path d="M150 166 L150 108" fill="none" stroke="${F.ACC2}" stroke-width="2.6" marker-end="url(#lar)" style="color:${F.ACC2}"/>`;
    s += F.T(320, 70, 'step 1', { s: 12, f: F.MUT }) + F.T(540, 142, 'step 2', { s: 12, f: F.MUT, a: 'start' }) + F.T(320, 188, 'chain continues', { s: 12, f: F.MUT });
    s += F.T(320, 30, 'initiation (light or heat):  X\u2013X  \u2192  2 X\u2022', { s: 13, w: 700 }) + F.T(320, 252, 'termination: any two radicals combine, e.g. X\u2022 + X\u2022, R\u2022 + X\u2022, R\u2022 + R\u2022', { s: 12.5, w: 700 });
    return F.svg(w, h, s, 'Chain mechanism of radical halogenation: a halogen radical removes a hydrogen from the alkane, giving an alkyl radical, which removes a halogen atom from X2 to give the product and regenerate the halogen radical; initiation produces the first halogen radicals and termination steps join two radicals');
  })();

  LT['rad.hl'] = {
    title: 'Radical halogenation: the chain mechanism',
    lead: 'Alkanes have no functional groups, no lone pairs and no polar bonds, so none of the ionic chemistry you have seen so far touches them. Radical halogenation is how you functionalise an alkane. It uses a completely different kind of mechanism, with single electrons instead of electron pairs, and a chain in which a handful of radicals make millions of product molecules.',
    goals: ['Write initiation, propagation and termination steps with fishhook arrows.', 'Predict the products of chlorination and bromination of simple alkanes.', 'Explain why polyhalogenation is a problem and how to minimise it.', 'Use NBS for allylic and benzylic bromination.'],
    body: [
      { t: 'h', x: 'Radicals and fishhook arrows' },
      { t: 'p', x: `A <b>radical</b> is a species with an unpaired electron. A bond that breaks <i>homolytically</i> splits its pair evenly, one electron to each atom. We draw this with <b>single-barbed (fishhook) arrows</b>, one for each electron, unlike the full-headed arrows used for electron pairs in ionic mechanisms.${c(1)}` },
      { t: 'h', x: 'The three stages' },
      { t: 'ol', items: [
        '<b>Initiation:</b> light (hv) or heat splits a weak X\u2013X bond: X\u2013X \u2192 2 X\u2022. The Cl\u2013Cl bond (243 kJ/mol) and Br\u2013Br bond (193 kJ/mol) are the weakest in the mixture. This step makes radicals; it happens rarely.',
        '<b>Propagation:</b> two steps that repeat. A halogen radical removes H from the alkane (R\u2013H + X\u2022 \u2192 R\u2022 + H\u2013X); the alkyl radical removes X from X<sub>2</sub> (R\u2022 + X\u2013X \u2192 R\u2013X + X\u2022). Each step consumes one radical and creates another, so the chain keeps going.',
        '<b>Termination:</b> two radicals meet and combine (X\u2022 + X\u2022, R\u2022 + X\u2022, R\u2022 + R\u2022). Radicals are consumed without being replaced. Because radicals are very dilute, termination is rare compared with propagation.'] },
      { t: 'fig', svg: figCycle, cap: '<b>Figure 1.</b> The halogenation chain. Once an X\u2022 is formed, the two propagation steps cycle: one photon can lead to thousands of product molecules (a long chain).' },
      { t: 'rxn', items: [M('C', 'methane'), A('Cl\u2082', 'hv or heat'), M('CCl', 'chloromethane'), { plus: true }, M('Cl', 'HCl')], w: 130, h: 90, cap: '<b>Figure 2.</b> The overall reaction replaces one C\u2013H with C\u2013Cl.' },
      { t: 'h', x: 'The practical problem: polyhalogenation' },
      { t: 'p', x: `The product CH<sub>3</sub>Cl still has C\u2013H bonds, and they react in the same way. Chlorination of methane gives CH<sub>3</sub>Cl, CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub> together. To favour the mono-substituted product, use a <b>large excess of the alkane</b>, so that X\u2022 meets an alkane molecule far more often than a product molecule.${c(2)}` },
      { t: 'h', x: 'Which hydrogen? Constitutional isomers' },
      { t: 'p', x: `For alkanes with different kinds of C\u2013H bonds, radical halogenation gives mixtures. Propane has six primary H and two secondary H, so Cl<sub>2</sub>/hv gives both 1-chloropropane and 2-chloropropane. How much of each is the subject of the next lesson. Bromine is much more selective, giving mostly 2-bromopropane.` },
      { t: 'rxn', items: [M('CCC', 'propane'), A('Br\u2082', 'hv, heat'), M('CC(C)Br', '2-bromopropane<br>(major)')], w: 140, h: 90, cap: '<b>Figure 3.</b> Bromination strongly prefers the secondary C\u2013H, so one product dominates.' },
      { t: 'h', x: 'Allylic and benzylic bromination: NBS' },
      { t: 'p', x: `Alkenes normally add Br<sub>2</sub> (ionic). To substitute a C\u2013H next to a double bond (an <b>allylic</b> position) or an aromatic ring (<b>benzylic</b>) with an alkene still intact, use <b>N-bromosuccinimide (NBS)</b> with light or a peroxide.${c(1)} NBS supplies a tiny, steady concentration of Br<sub>2</sub> (by reaction with the HBr formed), so the radical pathway wins and the ionic addition to the double bond is too slow to compete. The intermediate is an allylic radical, which is resonance-stabilised.` },
      { t: 'rxn', items: [M('C1=CCCCC1', 'cyclohexene'), A('NBS', 'hv or ROOR'), M('BrC1C=CCCC1', '3-bromocyclohexene')], w: 140, h: 90, cap: '<b>Figure 4.</b> NBS brominates the allylic position; the double bond is untouched.' },
      { t: 'call', k: 'Watch out', x: 'Do not confuse conditions. Br<sub>2</sub> in the dark adds across an alkene (ionic). NBS with light substitutes at the allylic position. Br<sub>2</sub> with light on an alkane substitutes by the radical chain.' },
      { t: 'call', k: 'Key idea', x: 'Radical halogenation of an alkane: initiation (X\u2013X \u2192 2 X\u2022), two propagation steps (X\u2022 + R\u2013H; R\u2022 + X<sub>2</sub>), and termination (radical + radical). It makes mixtures, so use excess alkane, and use NBS for allylic or benzylic C\u2013H.' }
    ],
    ex: [
      { q: 'Classify each: (a) Br\u2022 + CH<sub>3</sub>CH<sub>3</sub> \u2192 CH<sub>3</sub>CH<sub>2</sub>\u2022 + HBr; (b) CH<sub>3</sub>CH<sub>2</sub>\u2022 + Br\u2022 \u2192 CH<sub>3</sub>CH<sub>2</sub>Br; (c) Br<sub>2</sub> \u2192 2 Br\u2022.', steps: ['(a) consumes a radical and makes a different radical.', '(b) consumes two radicals and makes none.', '(c) makes radicals from a molecule.'], a: '(a) propagation; (b) termination; (c) initiation.' },
      { q: 'Why does chlorination of methane give a mixture of products unless methane is in large excess?', steps: ['CH<sub>3</sub>Cl has C\u2013H bonds that react similarly to those in CH<sub>4</sub>.', 'Excess methane makes Cl\u2022 collide with CH<sub>4</sub> more often than with CH<sub>3</sub>Cl.'], a: 'Further substitution of the product competes; excess alkane suppresses it.' },
      { q: 'Predict the product of toluene (methylbenzene) with NBS and light.', steps: ['The benzylic C\u2013H is weak, and the benzylic radical is resonance-stabilised.', 'Only the methyl group reacts, not the aromatic ring.'], a: 'benzyl bromide (bromomethylbenzene), PhCH<sub>2</sub>Br.' }
    ],
    mistakes: ['Drawing full-headed arrows for radical steps (use single-barbed arrows).', 'Calling the first propagation step "initiation".', 'Writing a carbocation intermediate in a radical reaction.', 'Using NBS in the dark, or Br<sub>2</sub> in the dark, and expecting the radical substitution.', 'Ignoring polyhalogenation.'],
    check: [
      { q: 'What distinguishes propagation from termination?', a: 'Propagation consumes one radical and produces another; termination consumes two radicals and produces none.' },
      { q: 'Why is a large excess of alkane used?', a: 'To minimise multiple halogenation of the same molecule.' },
      { q: 'What does NBS do?', a: 'Provides a low concentration of Br<sub>2</sub> for allylic or benzylic radical bromination without adding across the double bond.' }
    ],
    src: [OS, KL, CL]
  };

  /* ---------- selectivity ---------- */
  const figSelBars = F.bars([56, 96, 36, 99], ['Cl\u2082', 'Br\u2082', 'Cl\u2082', 'Br\u2082'], { ymax: 100, ticks: 4, dec: 0, vdec: 0, sub: ['propane', 'propane', 'isobutane', 'isobutane'], ylabel: '% product from the more substituted C\u2013H', label: 'Bar chart of the percent of the more substituted product: propane with chlorine 56 percent, propane with bromine 96 percent, isobutane with chlorine 36 percent, isobutane with bromine 99 percent' });
  const figHammond = (() => {
    const w = 640, h = 252;
    let s = '';
    const panel = (ox, early) => {
      const pl = 34, pt = 30, W = 270, H = 160;
      const X = v => ox + pl + W * v, Y = v => pt + H - H * v;
      const ys = early ? [0.55, 0.78, 0.40] : [0.25, 0.86, 0.5];
      const pts = [[0.1, ys[0]], [early ? 0.34 : 0.66, ys[1]], [0.9, ys[2]]];
      let d = ''; for (let i = 0; i < 2; i++) for (let k = 0; k <= 24; k++) { const t = k / 24, e = (1 - Math.cos(Math.PI * t)) / 2, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * e; d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); }
      s += F.L(ox + pl, pt, ox + pl, pt + H, { c: F.MUT, w: 1.3 }) + F.L(ox + pl, pt + H, ox + pl + W + 6, pt + H, { c: F.MUT, w: 1.3 });
      s += `<path d="${d}" fill="none" stroke="${F.ACC}" stroke-width="3"/>` + F.L(X(0.1) - 14, Y(ys[0]), X(0.1) + 14, Y(ys[0]), { w: 3 }) + F.L(X(0.9) - 14, Y(ys[2]), X(0.9) + 14, Y(ys[2]), { w: 3 });
      s += F.T(X(pts[1][0]), Y(ys[1]) - 9, 'TS', { s: 12.5, w: 700, f: F.ACC2 });
      s += F.T(ox + pl + W / 2, 14, early ? 'Cl\u2022 + R\u2013H: exothermic, early TS' : 'Br\u2022 + R\u2013H: endothermic, late TS', { s: 13, w: 700 });
      s += F.T(X(0.1) - 14, Y(ys[0]) + 18, 'R\u2013H + X\u2022', { s: 11.5, f: F.MUT, a: 'start' }) + F.T(X(0.9) + 14, Y(ys[2]) + 18, 'R\u2022 + HX', { s: 11.5, f: F.MUT, a: 'end' });
      s += F.T(ox + pl + W / 2, 224, early ? 'TS resembles the reactants:' : 'TS resembles the products:', { s: 11.5, f: F.MUT }) + F.T(ox + pl + W / 2, 240, early ? 'little radical character, little selectivity' : 'much radical character, high selectivity', { s: 11.5, f: F.MUT });
    };
    panel(0, true); panel(320, false);
    return F.svg(w, h, s, 'Two energy diagrams for hydrogen abstraction: with chlorine radical the step is exothermic and the transition state comes early and resembles the reactants; with bromine radical the step is endothermic and the transition state comes late and resembles the products');
  })();
  LT['rad.sel'] = {
    title: 'Selectivity: chlorine versus bromine',
    lead: 'When an alkane has more than one kind of C\u2013H bond, the halogen radical has to choose. Chlorine barely cares. Bromine is picky and almost always picks the most substituted position. The difference comes straight from the Hammond postulate, and once you can calculate the product ratio, you can answer a large class of exam problems with simple arithmetic.',
    goals: ['Use relative reactivity numbers to calculate product percentages.', 'Explain the selectivity difference with the Hammond postulate.', 'Choose Cl<sub>2</sub> or Br<sub>2</sub> to make a particular product.', 'Count the monohalogenated products of an alkane, including stereoisomers.'],
    body: [
      { t: 'h', x: 'Relative reactivity per hydrogen' },
      { t: 'p', x: `Radical stability follows <b>3\u00b0 > 2\u00b0 > 1\u00b0</b>, so a tertiary C\u2013H reacts faster than a secondary, and a secondary faster than a primary. How much faster depends on the halogen:${c(1)}` },
      { t: 'tbl', head: ['', 'Primary (1\u00b0)', 'Secondary (2\u00b0)', 'Tertiary (3\u00b0)'], rows: [
        ['Cl\u2022 (25 \u00b0C)', '1', 'about 3.8', 'about 5'],
        ['Br\u2022 (127 \u00b0C)', '1', 'about 80', 'about 1600']] },
      { t: 'p', x: `Chlorination is only slightly selective: a tertiary hydrogen is about five times more reactive than a primary one. Bromination is hugely selective: the tertiary hydrogen is a thousand-fold more reactive.` },
      { t: 'h', x: 'Calculating the product ratio' },
      { t: 'p', x: `<b>Product percentage = (number of H of that type \u00d7 relative reactivity) \u00f7 (sum for all types).</b> You must count the hydrogens, because a position with many H gets many chances.` },
      { t: 'tbl', head: ['Alkane + halogen', 'Calculation', 'Result'], rows: [
        ['propane + Cl<sub>2</sub>', '1\u00b0: 6 \u00d7 1 = 6; 2\u00b0: 2 \u00d7 3.8 = 7.6; total 13.6', '44% 1-chloropropane, 56% 2-chloropropane'],
        ['propane + Br<sub>2</sub>', '1\u00b0: 6 \u00d7 1 = 6; 2\u00b0: 2 \u00d7 80 = 160; total 166', '4% 1-bromopropane, 96% 2-bromopropane'],
        ['isobutane + Cl<sub>2</sub>', '1\u00b0: 9 \u00d7 1 = 9; 3\u00b0: 1 \u00d7 5 = 5; total 14', '64% 1-chloro-2-methylpropane, 36% 2-chloro-2-methylpropane'],
        ['isobutane + Br<sub>2</sub>', '1\u00b0: 9 \u00d7 1 = 9; 3\u00b0: 1 \u00d7 1600 = 1600; total 1609', '0.6% primary, 99.4% 2-bromo-2-methylpropane']] },
      { t: 'fig', svg: figSelBars, cap: '<b>Figure 1.</b> Bromination (right bar of each pair) gives nearly all of the more substituted product. Chlorination gives a mixture, and for isobutane the primary product actually dominates, because nine primary hydrogens outnumber the single tertiary one.' },
      { t: 'h', x: 'Why: the Hammond postulate' },
      { t: 'p', x: `The hydrogen-abstraction step decides selectivity. The numbers come from the bond strengths: the C\u2013H bond being broken (about 421 kJ/mol for a 1\u00b0 and 404 kJ/mol for a 3\u00b0) versus the H\u2013X bond being formed (H\u2013Cl 431, H\u2013Br 366 kJ/mol).${c(4)} With chlorine, abstraction is <b>exothermic</b> by about 10 to 27 kJ/mol; with bromine it is <b>endothermic</b> by about 38 to 55 kJ/mol.` },
      { t: 'p', x: `By the Hammond postulate${c(3)} an exothermic step has an <i>early</i> transition state that resembles the reactants, where the C\u2013H bond is barely broken and there is little radical character on carbon, so the stability of the radical hardly matters. An endothermic step has a <i>late</i> transition state that resembles the products (R\u2022 + HBr), with nearly full radical character, so the difference in radical stability shows up almost in full as a difference in rate.` },
      { t: 'fig', svg: figHammond, cap: '<b>Figure 2.</b> Early versus late transition states for the hydrogen-abstraction step. Selectivity is high only when the TS resembles the radical.' },
      { t: 'h', x: 'Using this to plan a synthesis' },
      { t: 'ul', items: [
        'Want the <b>2\u00b0 or 3\u00b0 halide</b> from an alkane? Use <b>bromine</b>.',
        'Chlorination is useful only when the molecule has one kind of hydrogen (cyclohexane, neopentane, ethane) or when a mixture is acceptable.',
        'Fluorine is too reactive and unselective (explosive); iodine is unreactive (the abstraction is too endothermic).'] },
      { t: 'h', x: 'Counting products (including stereoisomers)' },
      { t: 'p', x: `To count monohalogenation products, find the constitutionally distinct kinds of H, replace one H of each, and check whether each product has a stereocentre (a new one makes an enantiomer pair, which counts as two stereoisomers). Butane gives 1-halobutane and 2-halobutane; the second has a stereocentre and forms as a racemic pair, so there are 3 stereoisomeric products in total. 2-Methylbutane gives four constitutional isomers (1-halo-2-methylbutane, 2-halo-2-methylbutane, 2-halo-3-methylbutane and 1-halo-3-methylbutane), and two of them (1-halo-2-methylbutane and 2-halo-3-methylbutane) have a stereocentre.` },
      { t: 'call', k: 'Key idea', x: 'Percent = (number of H \u00d7 relative reactivity) \u00f7 total. Br\u2022 is selective because H abstraction is endothermic with a late TS; Cl\u2022 is not, because the step is exothermic with an early TS.' }
    ],
    ex: [
      { q: 'Calculate the % of 2-chlorobutane from butane + Cl<sub>2</sub> (1\u00b0 : 2\u00b0 = 1 : 3.8).', steps: ['6 primary H \u00d7 1 = 6.', '4 secondary H \u00d7 3.8 = 15.2.', 'Total 21.2; 15.2/21.2 = 72%.'], a: 'about 72% 2-chlorobutane (28% 1-chlorobutane).' },
      { q: 'Which gives a cleaner reaction for making 2-bromo-2-methylbutane: Br<sub>2</sub>/hv or Cl<sub>2</sub>/hv on 2-methylbutane?', steps: ['Bromine selects the 3\u00b0 H almost exclusively.', 'Chlorine would give four constitutional isomers.'], a: 'Br<sub>2</sub>, hv.' },
      { q: 'How many monochlorination products (all stereoisomers) can cyclohexane give?', steps: ['All 12 hydrogens are equivalent.', 'Chlorocyclohexane has no stereocentre.'], a: 'One.' }
    ],
    mistakes: ['Forgetting to multiply by the number of hydrogens.', 'Saying chlorination is more selective than bromination.', 'Using Br<sub>2</sub> ratios (1600) at the wrong temperature without noting they are approximate.', 'Forgetting that a new stereocentre gives a racemic pair (two products).', 'Using the product stability instead of radical stability to explain selectivity.'],
    check: [
      { q: 'Why is Br\u2022 more selective than Cl\u2022?', a: 'H abstraction by Br\u2022 is endothermic with a late, radical-like transition state; for Cl\u2022 it is exothermic with an early one.' },
      { q: 'What is the formula for the percent of a given product?', a: '(N \u00d7 relative reactivity) / sum of the same quantity for all positions, times 100.' },
      { q: 'Which halogen would you use to make 2-bromopropane from propane?', a: 'Br<sub>2</sub> with light (about 96% 2-bromopropane).' }
    ],
    src: [OS, KL, HA, BE]
  };

  /* ---------- mechanism & stability ---------- */
  const figBDE = F.bars([439, 421, 413, 404, 372, 375], ['CH\u2083\u2013H', '1\u00b0', '2\u00b0', '3\u00b0', 'allylic', 'benzylic'], { ymin: 350, ymax: 450, ticks: 4, dec: 0, vdec: 0, sub: ['methyl', 'ethyl', 'isopropyl', 't-butyl', 'CH\u2082=CHCH\u2082\u2013H', 'PhCH\u2082\u2013H'], ylabel: 'C\u2013H bond dissociation energy (kJ/mol)', label: 'Bar chart of C-H bond dissociation energies in kilojoules per mole: methyl 439, primary 421, secondary 413, tertiary 404, allylic 372, benzylic 375; the axis starts at 350' });
  const figPlanar = (() => {
    const w = 640, h = 270;
    let s = '';
    const cx = 300, cy = 140;
    s += F.L(cx - 110, cy, cx + 110, cy, { w: 3 });
    s += `<ellipse cx="${cx}" cy="${cy - 52}" rx="22" ry="44" fill="${F.ACC}" opacity="0.35" stroke="${F.ACC}" stroke-width="1.6"/><ellipse cx="${cx}" cy="${cy + 52}" rx="22" ry="44" fill="none" stroke="${F.ACC}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="16" fill="${F.CARD}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(cx, cy + 6, 'C', { s: 16, w: 700 }) + `<circle cx="${cx}" cy="${cy - 40}" r="4" fill="${F.INK}"/>`;
    s += F.T(cx - 124, cy + 6, 'R', { s: 15, w: 700 }) + F.T(cx + 124, cy + 6, 'R', { s: 15, w: 700 });
    s += F.T(cx + 40, cy - 66, 'unpaired electron in the p orbital', { s: 12.5, w: 700, a: 'start' });
    s += F.T(cx - 36, cy - 66, 'X\u2013X can attack this lobe', { s: 12, f: F.MUT, a: 'end' }) + F.T(cx - 36, cy + 78, 'or this lobe, equally', { s: 12, f: F.MUT, a: 'end' });
    s += F.T(cx, 22, 'planar (sp\u00b2) alkyl radical, seen edge-on (the third R points toward you)', { s: 13, w: 700 });
    return F.svg(w, h, s, 'An alkyl radical is nearly planar with the unpaired electron in a p orbital perpendicular to the plane of the three substituents, so the halogen molecule can attack either lobe equally');
  })();
  LT['rad.rmech'] = {
    title: 'Radical stability, energetics and stereochemistry',
    lead: 'This lesson ties the pieces together. Why is a tertiary radical more stable than a primary one? How do you tell whether a propagation step is favourable? What happens to stereochemistry at a radical carbon? Bond dissociation energies answer the first two directly, and the shape of the radical answers the third.',
    goals: ['Rank alkyl, allylic and benzylic radicals by stability, and explain why.', 'Compute \u0394H for a propagation step from bond dissociation energies.', 'Explain why radical halogenation at a stereocentre gives a racemic mixture.', 'Identify steps as initiation, propagation or termination.'],
    body: [
      { t: 'h', x: 'Radical stability' },
      { t: 'p', x: `The easiest measure of radical stability is the energy needed to make the radical from R\u2013H by homolysis, the <b>bond dissociation energy (BDE)</b>. A <i>lower</i> BDE means a more stable radical.${c(4)}` },
      { t: 'fig', svg: figBDE, cap: '<b>Figure 1.</b> C\u2013H BDEs: methyl > primary > secondary > tertiary > allylic \u2248 benzylic. (Axis starts at 350 kJ/mol to show the differences.)' },
      { t: 'p', x: `Two effects stabilise a radical. <b>Hyperconjugation:</b> an alkyl group donates electron density from adjacent C\u2013H and C\u2013C \u03c3 bonds into the half-filled orbital of the electron-deficient carbon, so more alkyl groups give a more stable radical (3\u00b0 > 2\u00b0 > 1\u00b0 > methyl). <b>Resonance:</b> the unpaired electron can delocalise through an adjacent \u03c0 bond or ring. An allylic radical has two resonance forms, and the benzylic radical has several. These are about 30 to 50 kJ/mol more stable than a simple alkyl radical.${c(1)}` },
      { t: 'ol', items: ['methyl (least stable)', 'primary', 'secondary', 'tertiary', 'allylic and benzylic (most stable, resonance)'] },
      { t: 'h', x: 'Is a propagation step favourable? Use BDEs' },
      { t: 'p', x: `For any step, <b>\u0394H = (BDE of bonds broken) \u2212 (BDE of bonds formed)</b>. For the first propagation step of bromination of ethane: Br\u2022 + CH<sub>3</sub>CH<sub>2</sub>\u2013H \u2192 CH<sub>3</sub>CH<sub>2</sub>\u2022 + H\u2013Br. Broken: C\u2013H (about 421 kJ/mol). Formed: H\u2013Br (366). \u0394H = +55 kJ/mol, endothermic. The second step, R\u2022 + Br\u2013Br \u2192 R\u2013Br + Br\u2022: broken Br\u2013Br (193), formed C\u2013Br (about 293), \u0394H = \u2212100 kJ/mol. The overall reaction is exothermic (\u221245 kJ/mol), and the strongly exothermic second step pulls the chain forward.` },
      { t: 'tbl', head: ['Step', 'Cl\u2022 (kJ/mol)', 'Br\u2022 (kJ/mol)'], rows: [
        ['X\u2022 + CH<sub>3</sub>CH<sub>3</sub> \u2192 CH<sub>3</sub>CH<sub>2</sub>\u2022 + HX', '421 \u2212 431 = \u221210', '421 \u2212 366 = +55'],
        ['CH<sub>3</sub>CH<sub>2</sub>\u2022 + X<sub>2</sub> \u2192 CH<sub>3</sub>CH<sub>2</sub>X + X\u2022', '243 \u2212 339 = \u221296', '193 \u2212 293 = \u2212100'],
        ['overall', '\u2212106', '\u221245']] },
      { t: 'p', x: `(Values rounded from standard BDE tables.${c(4)}) For iodine the first step is +123 kJ/mol, too slow for a chain to run; for fluorine the reaction is so exothermic and unselective that it is a hazard.` },
      { t: 'h', x: 'Stereochemistry at a radical carbon' },
      { t: 'p', x: `An alkyl radical carbon is nearly <b>planar (sp<sup>2</sup>)</b> with the unpaired electron in a p orbital perpendicular to the plane. A halogen molecule can attack either lobe with equal probability.${c(1)}` },
      { t: 'fig', svg: figPlanar, cap: '<b>Figure 2.</b> A planar radical is attacked from both faces. If a new stereocentre forms, both configurations are produced equally: a racemic mixture.' },
      { t: 'p', x: `So radical halogenation that creates a stereocentre from an achiral starting material gives a racemic mixture (2-bromobutane from butane is 50:50 R and S), and halogenation at an existing stereocentre also gives a racemic mixture, because the original configuration is lost when the planar radical forms. Radicals, unlike carbocations, do not usually undergo rearrangement, so 1,2-shifts are not a concern.` },
      { t: 'h', x: 'Classifying steps' },
      { t: 'tbl', head: ['Type', 'Radicals consumed', 'Radicals produced', 'Example'], rows: [
        ['initiation', '0', '2', 'Br<sub>2</sub> \u2192 2 Br\u2022'],
        ['propagation', '1', '1', 'Br\u2022 + R\u2013H \u2192 R\u2022 + HBr'],
        ['termination', '2', '0', 'R\u2022 + Br\u2022 \u2192 R\u2013Br']] },
      { t: 'call', k: 'Key idea', x: 'Lower C\u2013H BDE = more stable radical: 3\u00b0 > 2\u00b0 > 1\u00b0 > CH<sub>3</sub>, and allylic and benzylic are best. \u0394H = bonds broken \u2212 bonds formed. Planar radicals give racemic products.' }
    ],
    ex: [
      { q: 'Rank by stability: CH<sub>2</sub>=CH\u2013CH<sub>2</sub>\u2022, (CH<sub>3</sub>)<sub>3</sub>C\u2022, CH<sub>3</sub>\u2022, CH<sub>3</sub>CH<sub>2</sub>\u2022.', steps: ['Allyl is resonance stabilised and best.', 'Then tertiary, then primary (ethyl), then methyl.'], a: 'allyl > tert-butyl > ethyl > methyl.' },
      { q: 'Calculate \u0394H for CH<sub>3</sub>\u2022 + Cl\u2013Cl \u2192 CH<sub>3</sub>Cl + Cl\u2022, given BDE(Cl\u2013Cl) = 243 and BDE(CH<sub>3</sub>\u2013Cl) = 351 kJ/mol.', steps: ['Broken: Cl\u2013Cl, 243.', 'Formed: C\u2013Cl, 351.', '243 \u2212 351 = \u2212108.'], a: '\u2212108 kJ/mol (exothermic).' },
      { q: 'What stereochemical result do you expect when optically pure (S)-3-methylhexane is brominated at C3 with Br<sub>2</sub>/hv?', steps: ['The 3\u00b0 radical at C3 is planar.', 'Br<sub>2</sub> attacks either face equally.'], a: 'A racemic mixture of (R)- and (S)-3-bromo-3-methylhexane: optical activity is lost.' }
    ],
    mistakes: ['Writing bonds formed minus bonds broken (reversing the sign of \u0394H).', 'Thinking radicals rearrange like cations.', 'Claiming radical halogenation at a stereocentre retains configuration.', 'Treating a primary radical as more stable than a secondary.', 'Ignoring resonance in allylic and benzylic radicals.'],
    check: [
      { q: 'Which has the lowest C\u2013H BDE: methyl, tertiary, or allylic?', a: 'Allylic (the radical is resonance-stabilised).' },
      { q: 'How is \u0394H of a step calculated from BDEs?', a: 'Sum of BDEs of bonds broken minus sum of BDEs of bonds formed.' },
      { q: 'Why does a radical halogenation at a stereocentre racemise it?', a: 'The radical carbon is planar, so the halogen adds to either face equally.' }
    ],
    src: [OS, KL, CL, BE]
  };
})();
