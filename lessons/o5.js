/* Orgo I, Alkynes & Dienes: textbook lessons for Learn mode (additions to alkynes, reductions, acetylide chemistry, conjugated dienes). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS9 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 9 "Alkynes: An Introduction to Organic Synthesis" (electrophilic addition, hydration, hydroboration, reduction, acidity of terminal alkynes, alkylation of acetylide anions).' };
  const OS14 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 14 "Conjugated Compounds and Ultraviolet Spectroscopy" (stability of conjugated dienes, molecular orbitals, electrophilic additions to conjugated dienes: allylic carbocations, kinetic versus thermodynamic control).' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapter 9 (Alkynes) and Chapter 17 (Conjugated Pi Systems and Pericyclic Reactions).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapter 7 (Delocalization and Conjugation) and Chapter 24 (Regioselectivity).' };
  const LD = { c: 'Lindlar, H.; Dubuis, R. Palladium Catalyst for Partial Reduction of Acetylenes. Org. Synth. 1966, 46, 89-92.' };
  const KI = { c: 'Kistiakowsky, G. B.; Ruhoff, J. R.; Smith, H. A.; Vaughan, W. E. Heats of Organic Reactions. IV. Hydrogenation of Some Olefins. J. Am. Chem. Soc. 1935, 57, 876-882; and 1936, 58, 137-145 (heats of hydrogenation of dienes).' };

  const lab = (x, y, t, o = {}) => F.T(x, y + 5, t, Object.assign({ s: 15, w: 700 }, o));
  const arrowP = (d, col) => `<path d="${d}" fill="none" stroke="${col || F.ACC2}" stroke-width="2.4" marker-end="url(#lar)" style="color:${col || F.ACC2}"/>`;
  const A = (top, sub, h) => ({ arrow: top, sub: sub || '', h });
  const M = (s, cap) => ({ s, c: cap });

  /* ================= 1. Additions to alkynes ================= */
  LT['alkyne.ad'] = {
    title: 'Additions to alkynes: halides, hydration and hydroboration',
    lead: 'An alkyne has two \u03c0 bonds, so it can add two equivalents of a reagent where an alkene adds one. Most of the reactions mirror what you know from alkenes, with two twists: you can stop after the first addition to get a useful vinyl product, and the hydration reactions go through an unstable enol that snaps over to a carbonyl compound.',
    goals: ['Predict the products of HX, X<sub>2</sub>, hydration and hydroboration-oxidation of alkynes.', 'Control the number of equivalents to stop at the alkene stage.', 'Explain keto-enol tautomerism and why hydration gives ketones.', 'Choose the reagents for a methyl ketone versus an aldehyde from a terminal alkyne.'],
    body: [
      { t: 'h', x: 'Structure and reactivity' },
      { t: 'p', x: `Alkyne carbons are sp hybridized: the C\u2261C\u2013C angle is 180\u00b0, the bond is short (120 pm) and has two perpendicular \u03c0 bonds.${c(1)} Alkynes are less reactive than alkenes toward most electrophiles, even though the C\u2261C is a richer bond. The reason is the intermediate: protonating an alkyne gives a <b>vinyl cation</b>, which is poorly stabilised: the charge sits on an sp-hybridized carbon (more electronegative, so it holds a positive charge badly) in a strained, linear geometry with an empty p orbital, and hyperconjugation helps only a little. The reaction rules are otherwise the familiar ones.` },
      { t: 'h', x: 'Hydrohalogenation and halogenation' },
      { t: 'ul', items: [
        '<b>HX, 1 equivalent:</b> Markovnikov addition gives a vinyl halide. The halogen ends up on the more substituted carbon.',
        '<b>HX, 2 equivalents:</b> a second Markovnikov addition gives a <b>geminal</b> dihalide, both halogens on the same carbon.',
        '<b>HBr, ROOR:</b> radical, anti-Markovnikov addition (a mixture of E and Z vinyl bromides).',
        '<b>X<sub>2</sub> (Br<sub>2</sub>, Cl<sub>2</sub>), 1 equivalent:</b> anti addition through a bridged halonium ion gives the <i>trans</i> dihaloalkene. With 2 equivalents the product is the tetrahaloalkane.'] },
      { t: 'rxn', items: [M('CC#C', 'propyne'), A('2 HBr'), M('CC(Br)(Br)C', '2,2-dibromopropane<br>(geminal dihalide)')], w: 150, h: 95, cap: '<b>Figure 1.</b> Two equivalents of HBr. The first adds to give 2-bromopropene; the second adds to the same carbon (Markovnikov again), giving a geminal dibromide.' },
      { t: 'rxn', items: [M('CC#CC', 'but-2-yne'), A('Br\u2082', '1 equivalent, CH\u2082Cl\u2082'), M('C/C(Br)=C(/C)\\Br', '(E)-2,3-dibromobut-2-ene<br>(anti addition)')], w: 150, h: 100, cap: '<b>Figure 2.</b> One equivalent of bromine adds anti to give the E (trans) dibromoalkene.' },
      { t: 'h', x: 'Hydration: enols and keto-enol tautomerism' },
      { t: 'p', x: `Water adds to an alkyne in dilute sulfuric acid with HgSO<sub>4</sub> catalyst. Regiochemistry is Markovnikov: OH goes to the more substituted carbon. The initial product is an <b>enol</b> (a C=C bearing OH), but enols are unstable relative to their <b>keto</b> tautomers, and rapidly isomerise to a carbonyl compound.${c(1)} A terminal alkyne gives a <b>methyl ketone</b>; a symmetric internal alkyne gives one ketone; an unsymmetric internal alkyne gives a mixture of two ketones.` },
      { t: 'rxn', items: [M('CC#C', 'propyne'), A('H\u2082O, H\u2082SO\u2084', 'HgSO\u2084'), M('C=C(O)C', 'enol (not isolated)')], w: 140, h: 90, cap: '<b>Figure 3a.</b> Markovnikov hydration of propyne first gives an enol, with OH on the more substituted carbon.' },
      { t: 'rxn', items: [M('C=C(O)C', 'enol'), A('tautomerises', '', '\u21cc'), M('CC(C)=O', 'acetone<br>(methyl ketone)')], w: 140, h: 90, cap: '<b>Figure 3b.</b> The enol converts to the keto form, which is more stable by roughly 40 to 50 kJ/mol, mainly because C=O plus C\u2013H (keto) are together stronger than C=C plus O\u2013H (enol).' },
      { t: 'p', x: `<b>How tautomerisation works (acid):</b> the enol C=C is protonated at carbon (the carbon that is not bonded to oxygen), giving an oxocarbenium ion, R\u2013C(=OH<sup>+</sup>)\u2013; loss of the O\u2013H proton then gives the ketone. A tautomer is an isomer that differs in where a proton and a double bond sit, and is an equilibrium, not a resonance form.` },
      { t: 'h', x: 'Hydroboration-oxidation: the aldehyde route' },
      { t: 'p', x: `Borane adds to alkynes in a syn, anti-Markovnikov fashion, but BH<sub>3</sub> would add a second time to the resulting vinylborane. To stop at one addition, use a bulky dialkylborane such as <b>disiamylborane</b> (Sia<sub>2</sub>BH) or <b>9-BBN</b>. Oxidation with H<sub>2</sub>O<sub>2</sub> and NaOH gives the enol, which tautomerises to the carbonyl compound. With a terminal alkyne boron goes to the terminal carbon, so the product is an <b>aldehyde</b>.${c(2)}` },
      { t: 'rxn', items: [M('CC#C', 'propyne'), A('1. Sia\u2082BH (or 9-BBN)', '2. H\u2082O\u2082, NaOH'), M('CCC=O', 'propanal<br>(aldehyde)')], w: 150, h: 90, cap: '<b>Figure 4.</b> Hydroboration-oxidation gives the aldehyde that hydration (a methyl ketone) cannot.' },
      { t: 'tbl', head: ['I want...', 'From a terminal alkyne R\u2013C\u2261C\u2013H', 'Reagents'], rows: [
        ['methyl ketone', 'R\u2013CO\u2013CH<sub>3</sub>', 'H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>'],
        ['aldehyde', 'R\u2013CH<sub>2</sub>\u2013CHO', '1. Sia<sub>2</sub>BH or 9-BBN; 2. H<sub>2</sub>O<sub>2</sub>, NaOH'],
        ['vinyl bromide, Markovnikov', 'R\u2013C(Br)=CH<sub>2</sub>', 'HBr (1 equiv.)'],
        ['geminal dibromide', 'R\u2013CBr<sub>2</sub>\u2013CH<sub>3</sub>', 'HBr (2 equiv.)'],
        ['trans-dibromoalkene', 'R\u2013C(Br)=CHBr (E)', 'Br<sub>2</sub> (1 equiv.)']] },
      { t: 'call', k: 'Key idea', x: 'For a terminal alkyne: hydration gives the <b>ketone</b> (Markovnikov), hydroboration gives the <b>aldehyde</b> (anti-Markovnikov). Both pass through an enol that tautomerises.' }
    ],
    ex: [
      { q: 'What is the product of pent-1-yne + H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>?', steps: ['Markovnikov: OH on C2, the more substituted alkyne carbon.', 'The enol CH<sub>2</sub>=C(OH)CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> tautomerises to the ketone.'], a: 'pentan-2-one.' },
      { q: 'Convert hex-1-yne to hexanal.', steps: ['The carbonyl must end up on the terminal carbon: anti-Markovnikov.', 'Use a bulky borane to prevent double addition, then oxidise.'], a: '1. Sia<sub>2</sub>BH (or 9-BBN); 2. H<sub>2</sub>O<sub>2</sub>, NaOH.' },
      { q: 'How many ketones form from hydration of 2-methylhex-3-yne? Why?', steps: ['The two alkyne carbons are different (one next to isopropyl, one next to ethyl).', 'OH can add to either, with nearly equal preference.'], a: 'Two: 2-methylhexan-3-one and 5-methylhexan-3-one. Hydration is only useful for symmetric internal alkynes and terminal alkynes.' }
    ],
    mistakes: ['Expecting hydration of a terminal alkyne to give an aldehyde. It gives a methyl ketone.', 'Using BH<sub>3</sub> instead of a bulky borane, which adds twice.', 'Drawing a stable enol as the final product.', 'Forgetting that one equivalent of Br<sub>2</sub> gives the <i>trans</i> (E) alkene, and two give the tetrabromide.', 'Treating keto and enol forms as resonance structures. They are different compounds in equilibrium.'],
    check: [
      { q: 'Why is a vinyl cation hard to form?', a: 'The charge sits on an sp-hybridized carbon, which is more electronegative and holds positive charge poorly, in a strained linear geometry, so the cation is high in energy.' },
      { q: 'What is a tautomer?', a: 'An isomer that interconverts rapidly with another by moving a proton and shifting a double bond (as in keto and enol forms).' },
      { q: 'What does HgSO<sub>4</sub> do in alkyne hydration?', a: 'It acts as a catalyst: Hg<sup>2+</sup> activates the alkyne toward attack by water (it behaves like H<sup>+</sup> in the alkene case).' }
    ],
    src: [OS9, KL, CL]
  };

  /* ================= 2. Reductions of alkynes ================= */
  LT['alkyne.ar'] = {
    title: 'Reductions of alkynes: Lindlar, dissolving metal and full hydrogenation',
    lead: 'An alkyne can be reduced all the way to an alkane or stopped halfway at an alkene, and you get to choose which alkene geometry you want. Cis or trans comes down to a single choice of reagent. Mastering the three reductions gives you full control over alkene geometry, which matters in every synthesis problem that uses an alkyne.',
    goals: ['Choose the reagent for the alkane, the cis alkene and the trans alkene.', 'Explain why Lindlar reduction is syn and sodium in ammonia is anti.', 'Describe the dissolving-metal mechanism (radical anion and vinyl radical).', 'Recognise why terminal alkynes are not reduced by Na/NH<sub>3</sub>.'],
    body: [
      { t: 'h', x: 'Three outcomes, three reagents' },
      { t: 'tbl', head: ['Reagents', 'Product from R\u2013C\u2261C\u2013R\'', 'Stereochemistry'], rows: [
        ['H<sub>2</sub> (excess), Pd/C, Pt or Ni', 'alkane R\u2013CH<sub>2</sub>CH<sub>2</sub>\u2013R\'', 'none (both \u03c0 bonds reduced)'],
        ['H<sub>2</sub>, <b>Lindlar catalyst</b> (Pd/CaCO<sub>3</sub>, Pb(OAc)<sub>2</sub>, quinoline); or H<sub>2</sub>, Ni<sub>2</sub>B (P-2)', '<b>cis</b> (Z) alkene', 'syn addition of H<sub>2</sub>'],
        ['<b>Na (or Li), NH<sub>3</sub>(l)</b>, \u221233 to \u221278 \u00b0C', '<b>trans</b> (E) alkene', 'anti addition of H<sub>2</sub>']] },
      { t: 'rxn', items: [M('CC#CC', 'but-2-yne'), A('H\u2082, Lindlar'), M('C/C=C\\C', '(Z)-but-2-ene<br>(cis)')], w: 150, h: 90, cap: '<b>Figure 1.</b> Lindlar reduction stops at the alkene and gives the cis isomer.' },
      { t: 'rxn', items: [M('CC#CC', 'but-2-yne'), A('Na, NH\u2083(l)'), M('C/C=C/C', '(E)-but-2-ene<br>(trans)')], w: 150, h: 90, cap: '<b>Figure 2.</b> Sodium in liquid ammonia gives the trans isomer.' },
      { t: 'rxn', items: [M('CC#CC', 'but-2-yne'), A('H\u2082 (excess)', 'Pd/C'), M('CCCC', 'butane')], w: 150, h: 90, cap: '<b>Figure 3.</b> An active catalyst reduces both \u03c0 bonds; the alkene intermediate cannot be isolated.' },
      { t: 'h', x: 'Why Lindlar gives cis' },
      { t: 'p', x: `Ordinary Pd/C is so active that the alkene produced is reduced further. Lindlar\u2019s catalyst is <b>poisoned</b> with lead and quinoline, which makes it active enough to reduce the strongly adsorbed alkyne but too weak for the alkene, so the reaction stops.${c(4)} Both H atoms are delivered from the metal surface to the same face of the alkyne, a <b>syn</b> addition, which puts the two new H atoms on the same side and the two R groups together: the <b>cis (Z)</b> alkene.` },
      { t: 'h', x: 'Why sodium in ammonia gives trans' },
      { t: 'p', x: `Dissolved sodium gives solvated electrons (a deep blue solution). The mechanism is a series of single-electron transfers and protonations:${c(1)}` },
      { t: 'ol', items: [
        'An electron adds to the alkyne, giving a <b>radical anion</b>.',
        'The radical anion is protonated by NH<sub>3</sub> (the solvent, pK<sub>a</sub> 38, is acidic enough), giving a <b>vinyl radical</b>.',
        'A second electron adds, giving a <b>vinyl anion</b>. This anion adopts the <b>trans</b> arrangement because it places the two large R groups as far apart as possible (the cis form is destabilised by sterics and by repulsion between the anion lone pair and the R group).',
        'A second protonation by NH<sub>3</sub> gives the trans alkene.'] },
      { t: 'p', x: `<b>Terminal alkynes are not reduced this way.</b> The strongly basic amide (or the vinyl anion intermediate) deprotonates the terminal C\u2013H, and the resulting acetylide anion does not accept another electron. Adding NH<sub>4</sub>Cl as a proton source can work around this, but it is not the standard method.` },
      { t: 'call', k: 'Key idea', x: 'cis = surface chemistry (<b>syn</b>, Lindlar or Ni<sub>2</sub>B); trans = dissolving metal (<b>anti</b>, Na/NH<sub>3</sub>). The two alkene products of the same alkyne are diastereomers, so exam questions often ask for "the stereoisomer of the product."' }
    ],
    ex: [
      { q: 'Design the synthesis of (E)-hex-3-ene from but-1-yne.', steps: ['Build the C6 skeleton first: deprotonate but-1-yne (NaNH<sub>2</sub>) and alkylate with CH<sub>3</sub>CH<sub>2</sub>Br to get hex-3-yne.', 'Reduce to the trans alkene with Na, NH<sub>3</sub>(l).'], a: '1. NaNH<sub>2</sub>; 2. CH<sub>3</sub>CH<sub>2</sub>Br; 3. Na, NH<sub>3</sub>(l).' },
      { q: 'What does H<sub>2</sub>, Lindlar give from hex-2-yne?', steps: ['Syn addition to the alkyne gives the cis alkene.'], a: '(Z)-hex-2-ene.' },
      { q: 'Why does Na/NH<sub>3</sub> not reduce an ordinary alkene?', steps: ['An isolated C=C has a high-energy \u03c0* orbital; a solvated electron cannot easily add.', 'The alkyne \u03c0* is lower in energy and accepts the electron.'], a: 'The alkene \u03c0* is too high in energy to accept an electron from sodium; alkynes (and arenes with Birch conditions) are reduced instead.' }
    ],
    mistakes: ['Using Lindlar and expecting trans.', 'Using Na/NH<sub>3</sub> on a terminal alkyne.', 'Choosing H<sub>2</sub>/Pd and expecting an alkene. Unpoisoned Pd goes all the way to the alkane.', 'Mixing up the roles of the two metals: Pd (poisoned) for syn, Na for anti.', 'Forgetting that the double bond geometry matters for naming: label the answer cis/trans or E/Z.'],
    check: [
      { q: 'Which reagent gives (Z)-alkenes from alkynes?', a: 'H<sub>2</sub> with Lindlar catalyst (or Ni<sub>2</sub>B).' },
      { q: 'What is the intermediate in the Na/NH<sub>3</sub> reduction that determines trans selectivity?', a: 'The trans vinyl anion (and vinyl radical), which avoids steric clash between the R groups.' },
      { q: 'What does the lead in Lindlar\u2019s catalyst do?', a: 'It poisons the palladium so the catalyst reduces alkynes but not the alkenes they form.' }
    ],
    src: [OS9, KL, CL, LD]
  };

  /* ================= 3. Acetylide chemistry ================= */
  const dotsRef = (rows, o) => {
    const w = 640, rh = 29, pl = 190, pr = 40, pt = 26, pb = 38, h = pt + pb + rows.length * rh, min = o.min, max = o.max;
    const X = v => pl + (w - pl - pr) * (v - min) / (max - min);
    let s = '';
    for (let v = Math.ceil(min / 10) * 10; v <= max; v += 10) s += F.L(X(v), pt - 6, X(v), h - pb + 4, { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(v), h - pb + 20, v, { s: 11, f: F.MUT });
    s += F.R(X(o.ref), pt - 8, X(max) - X(o.ref), h - pt - pb + 12, { f: 'var(--soft)', c: 'none', w: 0, r: 0 }) + F.L(X(o.ref), pt - 8, X(o.ref), h - pb + 4, { c: F.INK, w: 1.8, d: '7 4' }) + F.T(X(o.ref) + 6, pt - 12, 'terminal alkyne C\u2013H, pK\u2090 25', { s: 11, f: F.INK, a: 'start', i: 1 });
    rows.forEach((r, i) => { const y = pt + rh * (i + 0.5), ok = r.v >= o.ref + 3; s += F.T(pl - 12, y + 5, r.l, { a: 'end', s: 12.5 }) + F.L(X(min), y, X(r.v), y, { c: F.MUT, w: 1.4 }) + `<circle cx="${X(r.v)}" cy="${y}" r="6.5" fill="${ok ? F.ACC : F.ACC2}" stroke="${F.INK}" stroke-width="1.3"/>` + F.T(ok ? X(r.v) + 12 : X(r.v) - 12, y + 5, r.v + (ok ? '  works' : '  too weak'), { a: ok ? 'start' : 'end', s: 12, w: 700 }); });
    s += F.T(w - pr, h - 4, 'pK\u2090 of the conjugate acid of the base', { a: 'end', s: 11, f: F.MUT, i: 1 });
    return F.svg(w, h, s, o.label);
  };
  const figBases = dotsRef([
    { l: 'HO\u207b  (H\u2082O)', v: 15.7 }, { l: 'EtO\u207b  (EtOH)', v: 16 }, { l: 'H\u207b, NaH  (H\u2082)', v: 35 }, { l: 'LDA  (i-Pr\u2082NH)', v: 36 }, { l: 'NH\u2082\u207b, NaNH\u2082  (NH\u2083)', v: 38 }, { l: 'n-BuLi  (butane)', v: 50 }
  ], { min: 0, max: 56, ref: 25, label: 'Dot plot of conjugate-acid pKa values for six bases against the terminal alkyne pKa of 25: hydroxide and ethoxide are too weak, hydride, LDA, amide and butyllithium can deprotonate it' });
  LT['alkyne.ac'] = {
    title: 'Acetylide chemistry: making carbon-carbon bonds',
    lead: 'Terminal alkynes have an unusually acidic C\u2013H bond, so a strong base converts them to acetylide anions: carbon nucleophiles you can use to extend a carbon chain. This is one of the very few ways in Orgo I to join two carbon fragments, which makes it the main carbon-carbon bond-forming step in synthesis problems that start from a small alkyne.',
    goals: ['Explain why terminal alkynes are acidic and choose a base that works.', 'Predict the product of an acetylide reacting with a primary alkyl halide, aldehyde, ketone, epoxide or CO<sub>2</sub>.', 'Explain why secondary and tertiary halides fail.', 'Plan a two-step carbon-chain extension.'],
    body: [
      { t: 'h', x: 'The acidity of the sp C\u2013H bond' },
      { t: 'p', x: `A terminal alkyne R\u2013C\u2261C\u2013H has pK<sub>a</sub> about 25, vastly more acidic than alkenes (44) or alkanes (50). This is the <b>Orbital</b> effect from the Acids and Bases unit: the acetylide lone pair sits in an sp orbital (50% s character), which is held close to the nucleus and so is stable.${c(1)} It is still a weak acid, much weaker than water (15.7) or alcohols (16).` },
      { t: 'h', x: 'Choosing the base' },
      { t: 'p', x: `A base removes the alkyne proton fully only if the <b>conjugate acid of the base has a pK<sub>a</sub> well above 25</b> (at least 3 units above, the rule from the Equilibrium lesson). Hydroxide and alkoxides fail because their conjugate acids (water, alcohols) are far stronger acids than the alkyne.` },
      { t: 'fig', svg: figBases, cap: '<b>Figure 1.</b> Which bases can generate an acetylide. The standard choices are sodium amide (NaNH<sub>2</sub>, in liquid NH<sub>3</sub>) or NaH; n-butyllithium and LDA also work, in ether or THF.' },
      { t: 'h', x: 'Acetylide as a nucleophile' },
      { t: 'p', x: `An acetylide is a strong nucleophile and a strong base. Its reactions are the same electrophile-capture steps you know, and every one creates a new C\u2013C bond:${c(1)}` },
      { t: 'tbl', head: ['Electrophile', 'Mechanism', 'Product after workup'], rows: [
        ['CH<sub>3</sub>\u2013X or primary R\u2013X', 'S<sub>N</sub>2', 'longer alkyne'],
        ['aldehyde or ketone (C=O)', 'nucleophilic addition, then H<sub>3</sub>O<sup>+</sup>', 'propargylic alcohol'],
        ['epoxide', 'S<sub>N</sub>2 at the less hindered carbon, then H<sub>3</sub>O<sup>+</sup>', 'homopropargylic alcohol (two carbons added)'],
        ['CO<sub>2</sub>', 'addition, then H<sub>3</sub>O<sup>+</sup>', 'alkynoic acid R\u2013C\u2261C\u2013CO<sub>2</sub>H']] },
      { t: 'rxn', items: [M('CC#C', 'propyne'), A('1. NaNH\u2082', '2. CH\u2083CH\u2082Br'), M('CC#CCC', 'pent-2-yne')], w: 150, h: 90, cap: '<b>Figure 2.</b> Alkylation of an acetylide. Step 1 forms the acetylide; step 2 is an S<sub>N</sub>2 attack on the primary bromide.' },
      { t: 'rxn', items: [M('CC#C', 'propyne'), A('1. NaNH\u2082', '2. CH\u2083CHO; 3. H\u2083O\u207a'), M('CC#CC(C)O', 'pent-3-yn-2-ol')], w: 150, h: 90, cap: '<b>Figure 3.</b> Addition to an aldehyde gives a secondary propargylic alcohol.' },
      { t: 'rxn', items: [M('CC#C', 'propyne'), A('1. NaNH\u2082', '2. ethylene oxide; 3. H\u2083O\u207a'), M('CC#CCCO', 'pent-3-yn-1-ol')], w: 150, h: 90, cap: '<b>Figure 4.</b> Opening an epoxide adds a two-carbon unit that ends in an alcohol.' },
      { t: 'h', x: 'Limits: it must be an S<sub>N</sub>2 reaction' },
      { t: 'p', x: `An acetylide is a strong base as well as a nucleophile. With a methyl or primary halide it does S<sub>N</sub>2. With a <b>secondary or tertiary</b> halide it acts as a base and eliminates (E2), giving an alkene and regenerating the alkyne. So always choose the disconnection in which the <b>halide is methyl or primary</b>.` },
      { t: 'rxn', items: [M('CC#[C-]', 'propynide'), A('(CH\u2083)\u2083C\u2013Br', 'E2, not S<sub>N</sub>2'), M('C=C(C)C', '2-methylpropene<br>(+ propyne)')], w: 150, h: 95, cap: '<b>Figure 5.</b> A tertiary halide cannot be alkylated: the acetylide acts as a base and removes a \u03b2-hydrogen.' },
      { t: 'h', x: 'Planning a synthesis of an internal alkyne' },
      { t: 'p', x: `Pick the C\u2261C bond that you want to <i>make</i>, break it into an acetylide and an alkyl halide, and check that the alkyl halide is methyl or primary. To make pent-2-yne you can disconnect on either side of the triple bond: propynide + ethyl bromide (primary) works, and so does but-1-ynide + methyl bromide. A route that needed a secondary or tertiary halide would fail. Always start from the smaller alkyne and add carbons with methyl or primary halides.` },
      { t: 'call', k: 'Key idea', x: 'Acetylide + R\u2013X works only for CH<sub>3</sub>\u2013X and 1\u00b0 R\u2013X. Pair this with the reductions in the previous lesson (Lindlar or Na/NH<sub>3</sub>) and you can build any cis or trans alkene, with the carbon skeleton assembled one primary alkyl group at a time.' }
    ],
    ex: [
      { q: 'Which of these bases can convert but-1-yne quantitatively to its acetylide: NaOH, NaOEt, NaNH<sub>2</sub>, NaH?', steps: ['Alkyne pK<sub>a</sub> about 25. Conjugate acids: H<sub>2</sub>O 15.7, EtOH 16, NH<sub>3</sub> 38, H<sub>2</sub> about 35.', 'Only conjugate acids above 28 qualify.'], a: 'NaNH<sub>2</sub> and NaH.' },
      { q: 'Synthesise hept-3-yne from acetylene (ethyne) and any halides.', steps: ['The target is Et\u2013C\u2261C\u2013Pr. Make it in two alkylations: HC\u2261CH + NaNH<sub>2</sub> + EtBr gives but-1-yne.', 'Deprotonate again and alkylate with PrBr.'], a: '1. NaNH<sub>2</sub>; 2. CH<sub>3</sub>CH<sub>2</sub>Br; 3. NaNH<sub>2</sub>; 4. CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br.' },
      { q: 'Will propyne\u2019s acetylide react with 2-bromopropane to give 4-methylpent-2-yne?', steps: ['2-Bromopropane is secondary.', 'The acetylide is a strong base, so E2 dominates.'], a: 'No; mostly propene (E2). Use a different disconnection: 3-methylbut-1-yne (as acetylide) + CH<sub>3</sub>I.' }
    ],
    mistakes: ['Using NaOH or NaOEt for the deprotonation.', 'Alkylating with a secondary or tertiary halide.', 'Forgetting that the acetylide needs a proton source (aqueous workup) after addition to a C=O.', 'Trying to deprotonate an internal alkyne (no acidic H).', 'Using water or an alcohol as solvent with NaNH<sub>2</sub> (liquid NH<sub>3</sub> is the only protic solvent that works).'],
    check: [
      { q: 'Why is the terminal alkyne C\u2013H so much more acidic than an alkene C\u2013H?', a: 'The acetylide lone pair is in an sp orbital (50% s), which holds it closer to the nucleus.' },
      { q: 'Which halides can be used in acetylide alkylation?', a: 'Methyl and primary halides (S<sub>N</sub>2). Secondary and tertiary halides give elimination.' },
      { q: 'How many carbons does ethylene oxide add?', a: 'Two (the CH<sub>2</sub>CH<sub>2</sub>OH unit).' }
    ],
    src: [OS9, KL, CL]
  };

  /* ================= 4. Conjugated dienes ================= */
  const figMO = (() => {
    const w = 640, h = 296;
    let s = F.defs;
    const lv = (x, y, signs, label, occ) => {
      let t = F.L(x - 52, y, x + 52, y, { w: 2.2 });
      signs.forEach((sg, i) => { const cx = x - 36 + i * 24; t += `<circle cx="${cx}" cy="${y - 11}" r="7" fill="${sg > 0 ? F.ACC : F.CARD}" stroke="${F.INK}" stroke-width="1.3"/>`; });
      if (occ) t += `<circle cx="${x - 7}" cy="${y + 10}" r="2.6" fill="${F.INK}"/><circle cx="${x + 7}" cy="${y + 10}" r="2.6" fill="${F.INK}"/>`;
      return t + F.T(x + 64, y + 4, label, { s: 11.5, a: 'start', f: F.MUT });
    };
    s += F.T(150, 20, 'two isolated C=C', { s: 13, w: 700 }) + F.T(440, 20, 'butadiene (4 p orbitals)', { s: 13, w: 700 });
    // isolated: two ethene pi (bonding) and two pi* each
    s += lv(90, 190, [1, 1], '', true) + lv(205, 190, [1, 1], '', true) + lv(90, 90, [1, -1], '', false) + lv(205, 90, [1, -1], '', false) + F.T(18, 94, '\u03c0*', { s: 14, w: 700, f: F.MUT, a: 'start' }) + F.T(18, 194, '\u03c0', { s: 14, w: 700, f: F.MUT, a: 'start' });
    s += lv(400, 221, [1, 1, 1, 1], '\u03c8\u2081  0 nodes', true) + lv(400, 171, [1, 1, -1, -1], '\u03c8\u2082  1 node', true) + lv(400, 109, [1, -1, -1, 1], '\u03c8\u2083  2 nodes', false) + lv(400, 59, [1, -1, 1, -1], '\u03c8\u2084  3 nodes', false);
        s += F.T(320, 266, '\u03c8\u2081 drops further below the isolated \u03c0 level than \u03c8\u2082 rises above it,', { s: 12, f: F.MUT }) + F.T(320, 284, 'so the two filled orbitals lie lower overall: about 14 kJ/mol of extra stabilisation.', { s: 12, f: F.MUT });
    return F.svg(w, 296, s, 'Pi molecular orbital diagram: two isolated double bonds each have one bonding and one antibonding pi orbital; butadiene has four molecular orbitals with 0, 1, 2 and 3 nodes, and the two filled ones lie lower in energy than the isolated pi bonds');
  })();
  const figKT = (() => {
    const w = 640, h = 270, pl = 40, pr = 20, pt = 26, pb = 36, W = 400, H = h - pt - pb;
    const X = v => pl + W * v, Y = v => pt + H - H * v;
    const seg = (a, b) => { let d = ''; for (let k = 0; k <= 24; k++) { const t = k / 24, e = (1 - Math.cos(Math.PI * t)) / 2, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * e; d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); } return d; };
    const P = { r: [0.08, 0.34], t1: [0.26, 0.78], ion: [0.45, 0.5], t12: [0.66, 0.64], t14: [0.66, 0.76], p12: [0.93, 0.28], p14: [0.93, 0.1] };
    let s = F.defs + F.L(pl, pt, pl, pt + H, { c: F.MUT, w: 1.4 }) + F.L(pl, pt + H, pl + W + 10, pt + H, { c: F.MUT, w: 1.4 });
    s += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${F.MUT}" text-anchor="middle">free energy</text>` + F.T(pl + W / 2, h - 6, 'reaction coordinate', { s: 12, f: F.MUT });
    s += `<path d="${seg(P.r, P.t1)} ${seg(P.t1, P.ion).replace('M', 'L')}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
    s += `<path d="${seg(P.ion, P.t14)} ${seg(P.t14, P.p14).replace('M', 'L')}" fill="none" stroke="${F.ACC2}" stroke-width="3"/>`;
    s += `<path d="${seg(P.ion, P.t12)} ${seg(P.t12, P.p12).replace('M', 'L')}" fill="none" stroke="${F.ACC}" stroke-width="3"/>`;
    s += F.L(X(P.r[0]) - 20, Y(P.r[1]), X(P.r[0]) + 20, Y(P.r[1]), { w: 3 }) + F.T(X(P.r[0]) + 16, Y(P.r[1]) + 20, 'diene + HBr', { s: 12, w: 700 });
    s += F.T(X(P.ion[0]), Y(P.ion[1]) + 22, 'allylic cation + Br\u207b', { s: 12, w: 700 });
    [[P.p12, '1,2 product (kinetic)', F.ACC], [P.p14, '1,4 product (thermodynamic)', F.ACC2]].forEach(([p, t, col]) => { s += F.L(X(p[0]) - 22, Y(p[1]), X(p[0]) + 22, Y(p[1]), { w: 3 }) + F.T(X(p[0]) + 30, Y(p[1]) + 4, t, { s: 11.5, w: 700, f: col, a: 'start' }); });
    s += F.T(X(P.t14[0]), Y(P.t14[1]) - 9, 'TS (1,4)', { s: 11.5, f: F.ACC2 }) + F.T(X(P.t12[0]), Y(P.t12[1]) + 18, 'TS (1,2)', { s: 11.5, f: F.ACC });
    s += F.L(X(0.6), Y(0.97), X(0.68), Y(0.97), { c: F.ACC, w: 3 }) + F.T(X(0.68) + 8, Y(0.97) + 4, '1,2 path: lower barrier', { s: 11.5, a: 'start' });
    s += F.L(X(0.6), Y(0.89), X(0.68), Y(0.89), { c: F.ACC2, w: 3 }) + F.T(X(0.68) + 8, Y(0.89) + 4, '1,4 path: higher barrier', { s: 11.5, a: 'start' });
    return F.svg(w, h, s, 'Energy diagram for HBr addition to a conjugated diene: both products come from the same allylic cation; the 1,2 path has the lower transition state and gives the kinetic product, while the 1,4 product is lower in energy and is the thermodynamic product');
  })();
  LT['alkyne.di'] = {
    title: 'Conjugated dienes: stability and 1,2 versus 1,4 addition',
    lead: 'When two double bonds are separated by a single bond, their \u03c0 systems overlap and the molecule behaves as one four-orbital unit. That conjugation makes the diene more stable than you expect, and it changes how it reacts: electrophilic addition gives two products, and which one dominates depends on the temperature. This is one of the clearest places in the course where kinetics and thermodynamics give different answers.',
    goals: ['Classify a diene as conjugated, isolated or cumulated.', 'Explain the extra stability of conjugated dienes (delocalization, heats of hydrogenation).', 'Draw the allylic cation formed when HX adds to a conjugated diene.', 'Predict the 1,2 (kinetic) and 1,4 (thermodynamic) products and say which dominates at low and high temperature.'],
    body: [
      { t: 'h', x: 'Three kinds of dienes' },
      { t: 'mols', items: [M('C=CC=C', 'buta-1,3-diene<br><b>conjugated</b>'), M('CC=CC=CC', 'hexa-2,4-diene<br><b>conjugated</b>'), M('C=CCC=C', 'penta-1,4-diene<br><b>isolated</b>'), M('C=C=CC', 'buta-1,2-diene<br><b>cumulated</b> (allene)')], w: 150, h: 90, cap: '<b>Figure 1.</b> Count the sp<sup>3</sup> carbons between the double bonds. None (one single bond) is conjugated; one or more is isolated; the double bonds share a carbon in a cumulated diene. Isolated dienes behave as two independent alkenes.' },
      { t: 'p', x: `<b>Stability order: conjugated > isolated > cumulated.</b> Cumulated dienes (allenes) are the least stable: the central carbon is sp-hybridized and the two \u03c0 bonds are orthogonal.${c(1)} Conjugated dienes are stabilised by delocalization, shown by the heats of hydrogenation: converting 1,3-butadiene to butane releases about 239 kJ/mol, but twice the value for 1-butene would be about 253 kJ/mol, so conjugation is worth about 14 kJ/mol. Similarly (<i>E</i>)-penta-1,3-diene releases about 226 kJ/mol, compared with about 254 kJ/mol for the isolated penta-1,4-diene. That gap is about 28 kJ/mol, but roughly half of it comes from the extra alkyl substituent on the 1,3-diene, so conjugation itself is worth about 14 kJ/mol.${c(5)}` },
      { t: 'fig', svg: figMO, cap: '<b>Figure 2.</b> Why conjugation stabilises. Four p orbitals combine into four \u03c0 molecular orbitals. The two electron pairs go into \u03c8\u2081 and \u03c8\u2082. \u03c8\u2081 lies well below an isolated \u03c0 level and \u03c8\u2082 only a little above it, so the pair of filled orbitals is lower in energy than two isolated \u03c0 bonds. Shaded and open circles show the phase of each p orbital; dots mark the four \u03c0 electrons.' + c(1) },
      { t: 'p', x: `Two more factors raise conjugated-diene stability: the central C\u2013C single bond is between two sp<sup>2</sup> carbons (shorter and stronger than an sp<sup>3</sup>\u2013sp<sup>3</sup> bond), and more alkyl substituents on the double bonds add hyperconjugation. The most stable acyclic isomer of a given formula is usually the more substituted, trans, conjugated one.` },
      { t: 'h', x: 'Electrophilic addition: two products' },
      { t: 'p', x: `HBr adds to 1,3-butadiene in two steps. The proton adds to a terminal carbon (C1), giving an <b>allylic carbocation</b>, which is resonance-stabilised: the positive charge is shared between C2 (secondary) and C4 (primary). Bromide can attack either carbon:` },
      { t: 'ul', items: ['<b>1,2-addition:</b> Br on C2, giving 3-bromobut-1-ene (the proton and Br add to adjacent carbons; a terminal alkene remains).', '<b>1,4-addition:</b> Br on C4, giving 1-bromobut-2-ene (the new double bond sits between C2 and C3; the more substituted, more stable alkene).'] },
      { t: 'rxn', items: [M('C=CC=C', 'buta-1,3-diene'), A('HBr'), M('C=CC(C)Br', '1,2-adduct<br>3-bromobut-1-ene'), { plus: true }, M('C/C=C/CBr', '1,4-adduct<br>(E)-1-bromobut-2-ene')], w: 130, h: 90, cap: '<b>Figure 3.</b> Both products form from the same allylic cation. Which one dominates depends on temperature.' },
      { t: 'h', x: 'Kinetic versus thermodynamic control' },
      { t: 'p', x: `<b>At low temperature</b> (\u221280 \u00b0C to 0 \u00b0C) the reaction is <b>kinetically controlled</b>: whichever product forms faster wins, and since addition is irreversible at that temperature the ratio is frozen. The 1,2-adduct forms faster (bromide is held next to C2, the carbon with the larger share of positive charge, and the barrier is lower). At <b>higher temperature</b> (40 \u00b0C and up) the products can re-ionise and equilibrate, so the system reaches <b>thermodynamic control</b>: the more stable product, the 1,4-adduct (disubstituted internal alkene), dominates. Typical figures for HBr and butadiene are about 70 to 80% 1,2 at \u221280 \u00b0C and about 80% 1,4 at 40 \u00b0C.${c(1)}` },
      { t: 'fig', svg: figKT, cap: '<b>Figure 4.</b> One cation, two paths. The 1,2 transition state is lower (faster, kinetic product) but the 1,4 product is lower in energy (more stable, thermodynamic product).' },
      { t: 'tbl', head: ['', 'Kinetic product', 'Thermodynamic product'], rows: [
        ['which addition', '1,2', '1,4'],
        ['conditions', 'low temperature, short time', 'higher temperature, long time (equilibration)'],
        ['why', 'lower activation barrier (faster)', 'more stable (more substituted alkene)'],
        ['reversible?', 'no (trapped)', 'yes (re-forms the cation)']] },
      { t: 'call', k: 'Key idea', x: 'Substituents change which carbon holds the cation. For isoprene (2-methylbuta-1,3-diene) protonation at C1 gives a <i>tertiary</i> allylic cation, so the 1,2-adduct has Br on a tertiary carbon and the 1,4-adduct is a trisubstituted alkene.' }
    ],
    ex: [
      { q: 'Classify: CH<sub>2</sub>=CH\u2013CH<sub>2</sub>\u2013CH=CH\u2013CH<sub>3</sub>, CH<sub>2</sub>=C=CH\u2013CH<sub>3</sub>, CH<sub>3</sub>CH=CH\u2013CH=CHCH<sub>3</sub>.', steps: ['The first has one sp<sup>3</sup> carbon between the double bonds.', 'The second has two double bonds sharing a carbon.', 'The third has a single bond between the double bonds.'], a: 'isolated, cumulated, conjugated.' },
      { q: 'Give the 1,2 and 1,4 products of HBr + isoprene (2-methylbuta-1,3-diene).', steps: ['Protonate C1: the cation at C2 is tertiary and allylic (resonance with C4).', 'Br<sup>\u2212</sup> at C2 gives the 1,2-adduct; Br<sup>\u2212</sup> at C4 gives the 1,4-adduct.'], a: '1,2: 3-bromo-3-methylbut-1-ene. 1,4: 1-bromo-3-methylbut-2-ene (trisubstituted alkene).' },
      { q: 'HBr is added to buta-1,3-diene at 40 \u00b0C for several hours. Which product dominates?', steps: ['Higher temperature and long time mean equilibration.', 'The thermodynamic product is the more stable 1,4-adduct.'], a: '1-bromobut-2-ene (1,4-addition).' }
    ],
    mistakes: ['Calling an isolated diene conjugated because it has two double bonds.', 'Forgetting that the cation is delocalized: both C2 and C4 can be attacked.', 'Assuming the 1,4 product is always the kinetic one. At low temperature the 1,2 usually dominates.', 'Mixing up the meanings of "kinetic" (faster) and "thermodynamic" (more stable).', 'Drawing the allyl cation without resonance arrows.'],
    check: [
      { q: 'Why are conjugated dienes more stable than isolated ones?', a: 'Overlap of the p orbitals delocalizes the \u03c0 electrons (lower-energy molecular orbitals), and the central sp<sup>2</sup>\u2013sp<sup>2</sup> single bond is stronger.' },
      { q: 'At low temperature, why does the 1,2-adduct form faster?', a: 'Bromide (the counter-ion) sits close to C2, which carries much of the positive charge, so the barrier for this attack is lower.' },
      { q: 'What does it mean for a reaction to be under thermodynamic control?', a: 'The products interconvert, so the ratio reflects their relative stabilities.' }
    ],
    src: [OS14, KL, CL, OS9, KI]
  };
})();
