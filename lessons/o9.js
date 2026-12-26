/* Orgo I, Synthesis Roadmaps: textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 9 "Alkynes: An Introduction to Organic Synthesis" (planning multistep syntheses, working backward) and the end-of-chapter synthesis problems of Chapters 8 to 11.' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapter 12 (Synthesis), including the "retrosynthetic analysis" skill-builders.' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapter 28 (Retrosynthetic Analysis).' };
  const CO = { c: 'Corey, E. J.; Cheng, X.-M. The Logic of Chemical Synthesis; Wiley: New York, 1989 (the origin of retrosynthetic analysis and the double-arrow notation).' };
  const M = (s, cap) => ({ s, c: cap });
  const A = (top, sub, h) => ({ arrow: top, sub: sub || '', h });
  const RA = (top, sub) => ({ arrow: top, sub: sub || '', h: '\u21d2' });

  /* ---------- reaction map ---------- */
  const figMap = (() => {
    const w = 640, h = 490;
    let s = F.defs;
    const N = {
      alkane: [80, 44, 'alkane'], rx: [320, 44, 'alkyl halide'], alkene: [320, 235, 'alkene'], oh: [80, 235, 'alcohol'], alkyne: [560, 235, 'alkyne'],
      ep: [80, 420, 'epoxide'], diol: [320, 420, 'diol'], co: [560, 420, 'ketone / aldehyde']
    };
    const bw = 112, bh = 34;
    Object.values(N).forEach(([x, y, t]) => { s += F.R(x - bw / 2, y - bh / 2, bw, bh, { f: F.CARD, c: F.INK, w: 1.7, r: 10 }) + F.T(x, y + 5, t, { s: 13, w: 700 }); });
    const ln = (x1, y1, x2, y2, col) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${col}" stroke-width="2.2" marker-end="url(#lar)" style="color:${col}"/>`;
    const lab = (x, y, text, a) => text.split('\n').map((t, i) => F.T(x, y + i * 13, t, { s: 10.5, a: a || 'middle' })).join('');
    const G = F.ACC, R = F.ACC2;
    // alkane -> alkyl halide
    s += ln(138, 44, 262, 44, R) + lab(200, 32, 'Br\u2082, h\u03bd');
    // alkyl halide <-> alkene (vertical pair)
    s += ln(300, 62, 300, 217, R) + lab(292, 124, 'strong base\n(E2)', 'end');
    s += ln(340, 217, 340, 62, G) + lab(348, 124, 'HBr\n(HBr, ROOR: anti-M.)', 'start');
    // alkene -> alkane (diagonal)
    s += ln(266, 220, 126, 60, G) + lab(140, 100, 'H\u2082, Pd/C', 'end');
    // alkyl halide -> alcohol (diagonal)
    s += ln(266, 60, 126, 220, R) + lab(226, 92, 'HO\u207b (SN2)', 'end');
    // alcohol <-> alkene
    s += ln(264, 225, 138, 225, R) + lab(201, 212, 'H\u2082SO\u2084, \u0394');
    s += ln(138, 248, 264, 248, G) + lab(188, 266, 'H\u2083O\u207a (Markov.)\nBH\u2083; H\u2082O\u2082 (anti-M.)');
    // alkene -> epoxide
    s += ln(266, 252, 126, 402, G) + lab(212, 316, 'mCPBA', 'end');
    // epoxide -> diol
    s += ln(138, 420, 262, 420, G) + lab(200, 408, 'H\u2083O\u207a (anti)');
    // alkene -> diol
    s += ln(320, 254, 320, 402, G) + lab(328, 330, 'OsO\u2084 (syn)', 'start');
    // alkyne <-> alkene
    s += ln(504, 225, 378, 225, G) + lab(441, 200, 'H\u2082, Lindlar (cis)\nNa, NH\u2083 (trans)');
    s += ln(378, 248, 504, 248, R) + lab(441, 266, '1. Br\u2082\n2. 2 NaNH\u2082');
    // alkyne -> carbonyl
    s += ln(560, 254, 560, 402, G) + lab(568, 326, 'H\u2082O, H\u2082SO\u2084,\nHgSO\u2084', 'start');
    s += F.T(320, 472, 'Each arrow reads: starting group \u2192 product group, reagent on the arrow.', { s: 11, f: F.MUT });
    s += F.T(320, 487, 'Green: net addition or oxidation. Red: elimination, substitution or ring opening.', { s: 11, f: F.MUT });
    return F.svg(w, h, s, 'Reaction map of the first-semester course: alkanes become alkyl halides by radical bromination; alkyl halides become alkenes by E2 and alcohols by SN2; alkenes become alkyl halides by HBr, alcohols by hydration or hydroboration, alkanes by hydrogenation, epoxides by mCPBA, diols by OsO4 and alkynes by bromination then double elimination; alkynes become alkenes by reduction and ketones by hydration; epoxides become diols by acid hydrolysis');
  })();

  LT['synth.one'] = {
    title: 'One-step conversions: the reactions to know',
    lead: 'Every synthesis problem is a chain of one-step conversions. Before chaining them, you need the individual steps at your fingertips: for a given starting functional group and a given target, which reagent does it, and with what regiochemistry and stereochemistry? This lesson collects the whole course on one page, organised by what you have and what you want.',
    goals: ['Name the reagents that convert each functional group into each other one.', 'Predict regiochemistry (Markovnikov or not) and stereochemistry (syn, anti, inversion).', 'Spot the functional-group changes that are one step apart and those that are not.', 'Use the reaction map as a checklist when stuck.'],
    body: [
      { t: 'h', x: 'Overview' },
      { t: 'p', x: `A synthesis is a series of reactions that converts one molecule into another by changing functional groups. You do not need to memorise 80 unrelated reactions; you need to know which functional groups are connected by an arrow, and what reagent is on it.${c(1)}` },
      { t: 'fig', svg: figMap, cap: '<b>Figure 1.</b> A map of the course. Alkenes sit at the centre: they connect to almost everything. Alkanes have a single way out (radical halogenation) and alcohols connect to alkyl halides (by SN2 with HO\u207b) and to alkenes (hydration and dehydration). The reverse conversion, alcohol to alkyl halide, uses SOCl<sub>2</sub> or PBr<sub>3</sub> (see the table).' },
      { t: 'h', x: 'Starting from an alkene' },
      { t: 'tbl', head: ['Goal', 'Reagent', 'Regiochemistry', 'Stereochemistry'], rows: [
        ['alkyl halide', 'HBr, HCl', 'Markovnikov', 'mixed (cation)'],
        ['alkyl bromide', 'HBr, ROOR', 'anti-Markovnikov', 'mixed (radical)'],
        ['alcohol', 'H<sub>3</sub>O<sup>+</sup>; or 1. Hg(OAc)<sub>2</sub>, H<sub>2</sub>O 2. NaBH<sub>4</sub>', 'Markovnikov', 'mixed'],
        ['alcohol', '1. BH<sub>3</sub>\u00b7THF 2. H<sub>2</sub>O<sub>2</sub>, NaOH', 'anti-Markovnikov', 'syn'],
        ['alkane', 'H<sub>2</sub>, Pd/C', 'none', 'syn'],
        ['vicinal dihalide', 'Br<sub>2</sub> or Cl<sub>2</sub>', 'none', 'anti'],
        ['halohydrin', 'Br<sub>2</sub>, H<sub>2</sub>O', 'OH on the more substituted C', 'anti'],
        ['epoxide', 'mCPBA', 'none', 'syn'],
        ['diol', '1. mCPBA 2. H<sub>3</sub>O<sup>+</sup>', 'none', 'anti'],
        ['diol', 'OsO<sub>4</sub> (or cold KMnO<sub>4</sub>)', 'none', 'syn'],
        ['two carbonyls', '1. O<sub>3</sub> 2. Me<sub>2</sub>S', 'cleaves C=C', 'none']] },
      { t: 'h', x: 'Starting from an alkyne' },
      { t: 'tbl', head: ['Goal', 'Reagent', 'Note'], rows: [
        ['cis alkene', 'H<sub>2</sub>, Lindlar', 'syn addition'],
        ['trans alkene', 'Na, NH<sub>3</sub>(l)', 'internal alkynes only'],
        ['alkane', 'H<sub>2</sub>, Pd/C (excess)', 'both \u03c0 bonds'],
        ['methyl ketone', 'H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>', 'Markovnikov from terminal alkyne'],
        ['aldehyde', '1. Sia<sub>2</sub>BH 2. H<sub>2</sub>O<sub>2</sub>, NaOH', 'anti-Markovnikov, terminal alkyne'],
        ['longer alkyne', '1. NaNH<sub>2</sub> 2. R\u2013X (1\u00b0)', 'adds carbons']] },
      { t: 'h', x: 'Starting from an alkyl halide or alcohol' },
      { t: 'tbl', head: ['Start \u2192 goal', 'Reagent', 'Note'], rows: [
        ['alkyl halide \u2192 alkene', 'strong base (EtO<sup>\u2212</sup>, t-BuO<sup>\u2212</sup>)', 'Zaitsev (small base), Hofmann (bulky)'],
        ['alkyl halide \u2192 substitution product', 'Nu<sup>\u2212</sup> in DMSO or DMF', '1\u00b0 and 2\u00b0 only; inversion'],
        ['alcohol \u2192 alkyl halide', 'SOCl<sub>2</sub> or PBr<sub>3</sub>; HX for 3\u00b0', 'SOCl<sub>2</sub>/PBr<sub>3</sub>: inversion, no rearrangement; HX (3\u00b0): SN1'],
        ['alcohol \u2192 alkene', 'H<sub>2</sub>SO<sub>4</sub>, heat; or POCl<sub>3</sub>, pyridine', 'E1; E2'],
        ['alkane \u2192 alkyl halide', 'Br<sub>2</sub>, h\u03bd (or Cl<sub>2</sub>)', 'selective for 3\u00b0 > 2\u00b0 with Br<sub>2</sub>'],
        ['alkyl halide \u2192 Grignard', 'Mg, ether', 'then add C=O, epoxide, CO<sub>2</sub>']] },
      { t: 'call', k: 'Key idea', x: 'For any target, ask: what is one step away? If the answer is not in the starting material, you will need more than one step, and the map tells you the route.' }
    ],
    ex: [
      { q: 'Which one reagent set converts 1-hexene to hexan-1-ol, and what changes if you use H<sub>3</sub>O<sup>+</sup> instead?', steps: ['Anti-Markovnikov hydration: hydroboration-oxidation.', 'H<sub>3</sub>O<sup>+</sup> gives Markovnikov addition: hexan-2-ol.'], a: '1. BH<sub>3</sub>\u00b7THF; 2. H<sub>2</sub>O<sub>2</sub>, NaOH (hexan-1-ol); H<sub>3</sub>O<sup>+</sup> gives hexan-2-ol.' },
      { q: 'How do you convert but-2-yne into the trans alkene? The cis alkene? The ketone?', steps: ['trans: dissolving metal.', 'cis: Lindlar.', 'ketone: hydration (symmetrical alkyne, so one ketone).'], a: 'Na, NH<sub>3</sub>(l) (trans); H<sub>2</sub>, Lindlar (cis); H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub> (butan-2-one).' },
      { q: 'What converts an alkane into an alcohol in two steps?', steps: ['Radical halogenation puts a halogen on the alkane (Br<sub>2</sub>, h\u03bd for selectivity).', 'SN2 with HO<sup>\u2212</sup> is clean only for 1\u00b0 halides; 2\u00b0 halides eliminate with a strong base.'], a: '1. Br<sub>2</sub>, h\u03bd; 2. NaOH works cleanly only for 1\u00b0 halides (a 2\u00b0 bromide gives mostly E2: use a weakly basic nucleophile such as acetate, then hydrolyse); for 3\u00b0, use H<sub>2</sub>O (SN1).' }
    ],
    mistakes: ['Choosing a reagent that does the right job on the wrong functional group.', 'Forgetting the regiochemistry or stereochemistry attached to each reagent.', 'Using alkenes where alkynes are needed (and vice versa).', 'Expecting an alkane to react with anything except halogens under radical conditions.', 'Skipping the workup step in multi-reagent sequences (for example H<sub>2</sub>O<sub>2</sub>, NaOH after BH<sub>3</sub>).'],
    check: [
      { q: 'What is the only functional-group change available to an alkane in this course?', a: 'Radical halogenation, which gives an alkyl halide.' },
      { q: 'How do you make an anti-Markovnikov alcohol from an alkene?', a: 'Hydroboration-oxidation: 1. BH<sub>3</sub>\u00b7THF; 2. H<sub>2</sub>O<sub>2</sub>, NaOH.' },
      { q: 'What reagent converts an alkyne to a trans alkene?', a: 'Sodium in liquid ammonia.' }
    ],
    src: [OS, KL, CL]
  };

  /* ---------- two-step ---------- */
  LT['synth.two'] = {
    title: 'Two-step syntheses',
    lead: 'Chaining two reactions is where most mistakes happen, because the second reaction has to work on the product of the first, and the first has to set up the second. The method is simple: work out what each step must do, check that the product of step 1 is a valid substrate for step 2, and watch out for regiochemistry that the first step must establish.',
    goals: ['Chain two reactions so the product of the first is the substrate of the second.', 'Pick the first step to control regiochemistry and stereochemistry of the second.', 'Check each step for competing reactions (SN2 versus E2, Markovnikov versus anti).', 'Write each answer with numbered reagents.'],
    body: [
      { t: 'h', x: 'A method that works' },
      { t: 'p', x: `This is the approach used in standard synthesis chapters.${c(1)}${c(2)} It is also the same logic whether you have two steps or ten.${c(3)}` },
      { t: 'ol', items: [
        '<b>Compare</b> the starting material and the target: what changed (functional group, carbon skeleton, position, stereochemistry)?',
        '<b>Find the intermediate</b> that is one step from the target. The reaction that makes it from the start is your first step.',
        '<b>Check</b> that each step suits its substrate: methyl or primary for SN2, bulky base for Hofmann, anti-periplanar H in rings, and so on.',
        '<b>Write</b> the reagents for each step with a numeral, and do not combine incompatible reagents in one pot.'] },
      { t: 'h', x: 'Example 1: alkane to alkene (selectivity first)' },
      { t: 'rxn', items: [M('CCC', 'propane'), A('Br\u2082, h\u03bd', 'step 1'), M('CC(C)Br', '2-bromopropane'), A('t-BuOK', 'step 2 (E2)'), M('C=CC', 'propene')], w: 130, h: 90, cap: '<b>Figure 1.</b> Bromination, not chlorination, so that one halide forms (96% 2-bromopropane). E2 then gives the alkene.' },
      { t: 'h', x: 'Example 2: ring alkene to trans-diol' },
      { t: 'rxn', items: [M('C1=CCCCC1', 'cyclohexene'), A('mCPBA', 'step 1'), M('C1CCC2OC2C1', 'cyclohexene oxide'), A('H\u2083O\u207a', 'step 2'), M('O[C@H]1CCCC[C@@H]1O', 'trans-cyclohexane-1,2-diol<br>(racemic)')], w: 130, h: 95, cap: '<b>Figure 2.</b> Syn epoxidation, then anti ring opening: the net result is trans (anti) dihydroxylation. OsO<sub>4</sub> in one step would have given the <i>cis</i> diol.' },
      { t: 'h', x: 'Example 3: change the position of the double bond or substituent' },
      { t: 'p', x: `Moving a group from one carbon to the next is a two-step job: make an alkene, then add back in the other regiochemistry. To convert 1-bromobutane into 2-bromobutane, eliminate with a base (E2, giving 1-butene) and add HBr (Markovnikov), which places Br on C2.` },
      { t: 'rxn', items: [M('CCCCBr', '1-bromobutane'), A('t-BuOK', 'step 1 (E2)'), M('C=CCC', 'but-1-ene'), A('HBr', 'step 2'), M('CCC(C)Br', '2-bromobutane<br>(racemic)')], w: 130, h: 90, cap: '<b>Figure 3.</b> E2 with a base (bulky is fine for a primary halide), then Markovnikov hydrohalogenation. The product has a new stereocentre, formed as a racemate.' },
      { t: 'h', x: 'Choosing the first step: which one sets up the second?' },
      { t: 'ul', items: [
        'If the target has an <b>anti-Markovnikov</b> OH or Br, the second step must be hydroboration or HBr/ROOR; the first step must make the alkene (E2).',
        'If you need a <b>carbon\u2013carbon bond</b>, the first step is usually forming an acetylide or Grignard.',
        'If the target has a <b>specific alkene geometry</b>, make an alkyne and reduce it last (Lindlar or Na/NH<sub>3</sub>).',
        'If you need a leaving group on an <b>alcohol</b>, tosylate or SOCl<sub>2</sub> first, then the nucleophile.'] },
      { t: 'call', k: 'Watch out', x: 'Never hand an SN2 problem to a secondary or tertiary halide with a strong base. If the second step needs SN2, the halide made in step 1 must be methyl or primary (or secondary with a good nucleophile that is a weak base).' }
    ],
    ex: [
      { q: 'Convert cyclohexane into bromocyclohexane then into cyclohexene. Give reagents.', steps: ['Radical bromination (all H are equivalent): Br<sub>2</sub>, h\u03bd.', 'E2: a strong base such as NaOEt or t-BuOK.'], a: '1. Br<sub>2</sub>, h\u03bd; 2. t-BuOK, t-BuOH.' },
      { q: 'Convert propene to 1-bromopropane and then to propan-1-ol.', steps: ['Anti-Markovnikov HBr (radical) puts Br on the terminal carbon.', 'The primary bromide undergoes SN2 with hydroxide.'], a: '1. HBr, ROOR; 2. NaOH (SN2).' },
      { q: 'Convert but-1-ene to butan-2-ol with no rearrangement or mixture.', steps: ['Markovnikov hydration; an acid-catalysed hydration is fine for this simple case, but Hg(OAc)<sub>2</sub> avoids rearrangement.'], a: '1. Hg(OAc)<sub>2</sub>, H<sub>2</sub>O; 2. NaBH<sub>4</sub>.' }
    ],
    mistakes: ['Using a reaction whose regiochemistry gives the wrong isomer.', 'Using chlorination of an alkane where more than one H type exists.', 'Writing a one-pot sequence with incompatible reagents (for example base and acid together).', 'Ignoring that the product of step 1 may need a purification or a different step to be a valid substrate for step 2.', 'Forgetting to write numerals for each separate step.'],
    check: [
      { q: 'What is the first step in converting an alkyl halide into an alkene that is then hydrated anti-Markovnikov?', a: 'E2 elimination with a strong base.' },
      { q: 'How do you convert an alkene into a trans diol?', a: '1. mCPBA; 2. H<sub>3</sub>O<sup>+</sup> (anti dihydroxylation).' },
      { q: 'Why use Br<sub>2</sub> rather than Cl<sub>2</sub> in radical halogenation of propane?', a: 'Bromine is far more selective for the secondary C\u2013H bond.' }
    ],
    src: [OS, KL, CL]
  };

  /* ---------- three-step ---------- */
  LT['synth.three'] = {
    title: 'Three-step syntheses',
    lead: 'Longer syntheses add one more skill: planning the order of steps so that earlier steps do not undo or block later ones. The standard moves (make carbon\u2013carbon bonds with acetylides, set alkene geometry at the end, install the leaving group before the nucleophile) show up again and again in these problems.',
    goals: ['Plan a three-step route in the right order.', 'Combine an acetylide alkylation with a reduction or hydration.', 'Build an anti-Markovnikov product from an alkane in three steps.', 'Check each intermediate for compatibility with the next reagent.'],
    body: [
      { t: 'h', x: 'Principle 1: build the carbon skeleton first' },
      { t: 'p', x: `Carbon\u2013carbon bond formation (acetylide alkylation, Grignard addition) needs conditions that few other functional groups survive: strong base, no acidic H. Do it <b>early</b>, then convert the alkyne or alcohol into the final functional group.${c(1)}` },
      { t: 'rxn', items: [M('C#C', 'ethyne'), A('1. NaNH\u2082 2. EtBr', 'steps 1 and 2'), M('C#CCC', 'but-1-yne'), A('1. NaNH\u2082 2. EtBr', 'steps 3 and 4'), M('CCC#CCC', 'hex-3-yne')], w: 120, h: 90, cap: '<b>Figure 1.</b> Two successive alkylations build a six-carbon alkyne from acetylene. Each alkylation uses a primary bromide.' },
      { t: 'rxn', items: [M('CCC#CCC', 'hex-3-yne'), A('H\u2082, Lindlar'), M('CC/C=C\\CC', '(Z)-hex-3-ene')], w: 130, h: 90, cap: '<b>Figure 2a.</b> Alkene geometry is set last, by the choice of reduction. Lindlar gives cis.' },
      { t: 'rxn', items: [M('CCC#CCC', 'hex-3-yne'), A('Na, NH\u2083(l)'), M('CC/C=C/CC', '(E)-hex-3-ene')], w: 130, h: 90, cap: '<b>Figure 2b.</b> Sodium in liquid ammonia gives trans.' },
      { t: 'h', x: 'Principle 2: alkane to anti-Markovnikov alcohol' },
      { t: 'p', x: `An alkane can only enter through radical halogenation; from there E2 gives an alkene, and hydroboration puts OH on the less substituted carbon. This three-step pattern (halogenate, eliminate, add) is the standard path from an alkane to any alcohol or halide whose position differs from where bromine first goes.` },
      { t: 'rxn', items: [M('CCC', 'propane'), A('1. Br\u2082, h\u03bd', 'major: 2\u00b0'), M('CC(C)Br', '2-bromopropane'), A('2. t-BuOK', 'E2'), M('C=CC', 'propene')], w: 120, h: 90, cap: '<b>Figure 3a.</b> Steps 1 and 2: choose Br<sub>2</sub> for selectivity, then E2.' },
      { t: 'rxn', items: [M('C=CC', 'propene'), A('BH\u2083\u00b7THF', 'then H\u2082O\u2082, NaOH'), M('CCCO', 'propan-1-ol')], w: 130, h: 90, cap: '<b>Figure 3b.</b> Step 3 (one reagent set, two operations): anti-Markovnikov hydration places OH on the terminal carbon, a position that radical bromination of propane does not reach directly.' },
      { t: 'h', x: 'Principle 3: halogenate, eliminate, then re-functionalise' },
      { t: 'p', x: 'An alkane can only be functionalised by halogenation; to get any other group, go through the alkene. Here a ring alkane becomes a trans-dibromide: bromination to the halide, E2 to the alkene, then anti addition of Br<sub>2</sub>.' },
      { t: 'rxn', items: [M('C1CCCCC1', 'cyclohexane'), A('Br\u2082, h\u03bd', 'step 1'), M('BrC1CCCCC1', 'bromocyclohexane'), A('t-BuOK', 'step 2'), M('C1=CCCCC1', 'cyclohexene')], w: 120, h: 90, cap: '<b>Figure 4a.</b> From the alkane to the alkene.' },
      { t: 'rxn', items: [M('C1=CCCCC1', 'cyclohexene'), A('Br\u2082', 'step 3'), M('Br[C@H]1CCCC[C@@H]1Br', 'trans-1,2-dibromocyclohexane<br>(racemic)')], w: 150, h: 95, cap: '<b>Figure 4b.</b> Step 3: anti addition gives only the trans dibromide.' },
      { t: 'h', x: 'Principle 4: check each intermediate' },
      { t: 'ul', items: [
        'Is the compound made in step <i>n</i> the right substrate for step <i>n</i>+1 (primary halide for SN2; an alkene without competing sites)?',
        'Could an earlier reagent react with a later functional group? Grignard reagents and acetylides cannot coexist with OH or C=O in the same molecule.',
        'Did you check the stereochemistry? Anti additions only give anti products, syn only syn.',
        'Count the carbons. If the target has more carbons than the start, an acetylide, Grignard or epoxide opening must appear.'] },
      { t: 'call', k: 'Key idea', x: 'Build the carbon skeleton first, set alkene geometry last, and use selectivity (Br<sub>2</sub>, bulky base, hydroboration) to put the functional group in the right place.' }
    ],
    ex: [
      { q: 'Plan the synthesis of (E)-pent-2-ene from propyne in three steps.', steps: ['The skeleton CH<sub>3</sub>\u2013C\u2261C\u2013CH<sub>2</sub>CH<sub>3</sub> comes from propyne (deprotonate, then CH<sub>3</sub>CH<sub>2</sub>Br).', 'Then reduce with Na/NH<sub>3</sub> for the trans alkene.'], a: '1. NaNH<sub>2</sub>; 2. CH<sub>3</sub>CH<sub>2</sub>Br; 3. Na, NH<sub>3</sub>(l).' },
      { q: 'Plan ethyne to hexan-3-one. Why is there no regiochemistry problem in the last step?', steps: ['Make hex-3-yne (two alkylations).', 'Hydration of a symmetrical internal alkyne gives only one ketone.'], a: '1. NaNH<sub>2</sub>; 2. EtBr; 3. NaNH<sub>2</sub>; 4. EtBr; 5. H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>: hexan-3-one only (because the alkyne is symmetrical).' },
      { q: 'Plan 2-methylpropane to 2-methylpropan-1-ol.', steps: ['Radical bromination with Br<sub>2</sub> gives the tertiary bromide (99%), which does not lead to the primary alcohol directly.', 'E2 on the tertiary bromide gives 2-methylpropene; hydroboration puts OH on the terminal carbon.'], a: '1. Br<sub>2</sub>, h\u03bd (tertiary bromide); 2. t-BuOK (2-methylpropene); 3. BH<sub>3</sub>\u00b7THF, then H<sub>2</sub>O<sub>2</sub>, NaOH.' }
    ],
    mistakes: ['Putting the reduction before the alkylation (a terminal alkyne is needed for the acetylide).', 'Using Cl<sub>2</sub> in step 1 and getting a mixture.', 'Using HBr in the last step when an anti-Markovnikov product is needed.', 'Ignoring that acetylides need primary halides.', 'Mixing acid and base reagents in one pot.'],
    check: [
      { q: 'Why make carbon\u2013carbon bonds early?', a: 'The conditions (strong base, no acidic H) are incompatible with many functional groups, which are easier to install afterward.' },
      { q: 'Which step sets cis/trans geometry of an alkene made from an alkyne?', a: 'The final reduction (Lindlar gives cis, Na/NH<sub>3</sub> gives trans).' },
      { q: 'How do you put an OH on a terminal carbon starting from an alkane?', a: 'Halogenate, eliminate to the terminal alkene, then hydroborate-oxidize.' }
    ],
    src: [OS, KL, CL]
  };

  /* ---------- work backward ---------- */
  LT['synth.back'] = {
    title: 'Working backward: retrosynthesis',
    lead: 'The best way to solve a long synthesis is to start at the end. Look at the target, ask which reaction could have made it, identify the molecule that would have been the substrate, and repeat until you reach something you were given. This is retrosynthetic analysis, and it turns a search through all possible routes into a short list of options at each step.',
    goals: ['Use retrosynthetic arrows and disconnection to plan a route.', 'Recognise which functional groups can be made by only one or two reactions.', 'Work backward through three or more steps to a given starting material.', 'Confirm the route by writing it forward.'],
    body: [
      { t: 'h', x: 'The retrosynthetic arrow' },
      { t: 'p', x: `A retrosynthetic arrow, <b>\u21d2</b>, reads "could be made from". Write the target on the left and what it could be made from on the right, with the reaction named beside the arrow. You are not running a reaction; you are asking which reaction could make this molecule.${c(4)}` },
      { t: 'h', x: 'A step-by-step method' },
      { t: 'ol', items: [
        '<b>Name the functional group</b> in the target and list the reactions that make it.',
        '<b>Choose</b> the one whose precursor is closest to the starting material (or is a smaller molecule you can build).',
        '<b>Repeat</b> on the precursor until you reach the starting material.',
        '<b>Write the route forward</b> and check regiochemistry, stereochemistry and compatibility at every step.'] },
      { t: 'h', x: 'What makes each functional group?' },
      { t: 'tbl', head: ['Target contains', 'Made by (precursor)'], rows: [
        ['alkane', 'hydrogenation of an alkene or alkyne'],
        ['alkyl halide', 'HX addition to an alkene; SN2 on an alcohol (SOCl<sub>2</sub>, PBr<sub>3</sub>); radical halogenation of an alkane'],
        ['alkene', 'E2 of an alkyl halide; dehydration of an alcohol; reduction of an alkyne'],
        ['alcohol', 'hydration or hydroboration of an alkene; SN2 on an alkyl halide; Grignard + C=O; epoxide opening'],
        ['ether', 'Williamson (alkoxide + 1\u00b0 halide); epoxide opening'],
        ['alkyne (internal)', 'acetylide + 1\u00b0 halide; double elimination from a dihalide'],
        ['ketone/aldehyde', 'hydration or hydroboration of an alkyne (alkenes: ozonolysis)'],
        ['new C\u2013C bond', 'acetylide + 1\u00b0 halide; Grignard + C=O, epoxide, CO<sub>2</sub>']] },
      { t: 'h', x: 'Example 1: a tertiary alcohol' },
      { t: 'p', x: `Target: 2-methylbutan-2-ol. A tertiary alcohol could be made by Markovnikov hydration of an alkene or by a Grignard addition to a ketone. Choose the alkene route: 2-methylbut-2-ene \u21d2 target (H<sub>3</sub>O<sup>+</sup>). And the alkene comes from E2 of 2-bromo-2-methylbutane, or from radical bromination of 2-methylbutane followed by elimination.` },
      { t: 'rxn', items: [M('CCC(C)(C)O', '2-methylbutan-2-ol'), RA('H\u2083O\u207a', 'hydration'), M('CC=C(C)C', '2-methylbut-2-ene'), RA('NaOEt', 'E2'), M('CCC(C)(C)Br', '2-bromo-2-methylbutane')], w: 120, h: 90, cap: '<b>Figure 1.</b> Retrosynthesis, read right to left as a plan. Each \u21d2 asks what could have made the molecule on its left.' },
      { t: 'h', x: 'Example 2: a trans alkene with a new C\u2013C bond' },
      { t: 'p', x: `Target: (E)-hex-3-ene from ethyne. (E)-alkene \u21d2 hex-3-yne (Na/NH<sub>3</sub>). hex-3-yne \u21d2 but-1-yne + EtBr (acetylide alkylation). but-1-yne \u21d2 ethyne + EtBr. Written forward it is the sequence of three transformations from the last lesson.` },
      { t: 'rxn', items: [M('CC/C=C/CC', '(E)-hex-3-ene'), RA('Na, NH\u2083', 'reduction'), M('CCC#CCC', 'hex-3-yne'), RA('acetylide + EtBr', 'alkylation'), M('C#CCC', 'but-1-yne')], w: 120, h: 90, cap: '<b>Figure 2.</b> The alkene geometry tells you the last step (trans means dissolving metal); the carbons tell you the alkylation.' },
      { t: 'h', x: 'Example 3: a stereochemical target' },
      { t: 'p', x: `Target: trans-2-methylcyclopentanol. The OH is on the less substituted carbon (anti-Markovnikov) and is trans to CH<sub>3</sub>: hydroboration-oxidation of 1-methylcyclopentene (syn addition of H and OH puts the new H cis to OH, so OH and CH<sub>3</sub> are trans).` },
      { t: 'rxn', items: [M('C[C@@H]1CCC[C@H]1O', 'trans-2-methylcyclopentanol<br>(racemic; one enantiomer shown)'), RA('1. BH\u2083 2. H\u2082O\u2082, NaOH', 'syn, anti-Markovnikov'), M('CC1=CCCC1', '1-methylcyclopentene')], w: 140, h: 95, cap: '<b>Figure 3.</b> The stereochemistry of the target (trans) selects the reagent: only the syn, anti-Markovnikov hydration gives it.' },
      { t: 'h', x: 'Dead ends to avoid' },
      { t: 'ul', items: [
        'If a precursor needs SN2 at a tertiary carbon, discard it.',
        'If two precursors work, choose the one with the more available starting material, or fewer steps.',
        'If the target has several functional groups, pick the first one to build so that later steps do not destroy it.'] },
      { t: 'call', k: 'Key idea', x: 'Start at the target: name its functional group, list reactions that make it, pick the precursor nearest the starting material, and repeat. Then verify forward.' }
    ],
    ex: [
      { q: 'Work backward from pentan-2-ol and give two possible routes.', steps: ['Alcohol \u21d2 Grignard + aldehyde: PrMgBr + CH<sub>3</sub>CHO, or CH<sub>3</sub>MgBr + butanal.', 'Alcohol \u21d2 Markovnikov hydration of pent-1-ene.'], a: 'Route 1: PrMgBr + CH<sub>3</sub>CHO, then H<sub>3</sub>O<sup>+</sup>. Route 2: CH<sub>3</sub>MgBr + butanal. Route 3 (simplest): Markovnikov hydration of pent-1-ene (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O then NaBH<sub>4</sub>).' },
      { q: 'What starting material makes cis-pent-2-ene in one step?', steps: ['A cis alkene comes from reduction of an alkyne with Lindlar catalyst.'], a: 'pent-2-yne with H<sub>2</sub>, Lindlar.' },
      { q: 'A target is 2,3-dimethylbutane-2,3-diol. What alkene precursor and reagent?', steps: ['A symmetric vicinal diol comes from dihydroxylation of the corresponding tetrasubstituted alkene.'], a: '2,3-dimethylbut-2-ene with OsO<sub>4</sub> (or mCPBA then H<sub>3</sub>O<sup>+</sup>); both give the same achiral diol.' }
    ],
    mistakes: ['Drawing a normal forward arrow in a retrosynthesis.', 'Choosing a precursor that needs SN2 at a 3\u00b0 carbon.', 'Starting from the starting material and wandering forward.', 'Forgetting to check the stereochemistry at the end.', 'Using a disconnection that forms a bond not available in this course.'],
    check: [
      { q: 'What does \u21d2 mean?', a: 'Could be made from (a retrosynthetic step).' },
      { q: 'How do you recognise an acetylide alkylation in a retrosynthesis?', a: 'The target is an internal alkyne with a new C\u2013C bond next to the triple bond; one side is a primary alkyl group.' },
      { q: 'What does a trans-alkene target tell you?', a: 'The last step was dissolving-metal reduction of an alkyne.' }
    ],
    src: [OS, KL, CL, CO]
  };

  /* ---------- plan the route ---------- */
  LT['synth.plan'] = {
    title: 'Planning the route: order and selectivity',
    lead: 'There is often more than one correct route to a target, and more than one wrong one. This lesson is the checklist for choosing among them: which reaction goes first, which regiochemical outcome you need, which reagent you must avoid, and how to tell, before writing down reagents, whether the route can work.',
    goals: ['Choose between reagents that give regioisomeric or stereoisomeric products.', 'Order steps to avoid incompatible functional groups.', 'Decide between SN2, E2, SN1 and E1 routes for the same conversion.', 'Review a proposed route for common errors.'],
    body: [
      { t: 'h', x: 'Selectivity decides the reagent' },
      { t: 'p', x: `Many conversions have two or three reagent sets, each giving a different isomer. The skill is matching the isomer you need to the reagent that delivers it.${c(1)}` },
      { t: 'tbl', head: ['You need...', 'Use...', 'Not...'], rows: [
        ['Markovnikov alcohol, no rearrangement', 'Hg(OAc)<sub>2</sub>, H<sub>2</sub>O; NaBH<sub>4</sub>', 'H<sub>3</sub>O<sup>+</sup> (cation may rearrange)'],
        ['anti-Markovnikov alcohol', 'BH<sub>3</sub>; H<sub>2</sub>O<sub>2</sub>, NaOH', 'H<sub>3</sub>O<sup>+</sup>'],
        ['anti-Markovnikov bromide', 'HBr, ROOR', 'HBr (no peroxide)'],
        ['Zaitsev alkene', 'NaOEt, NaOH, heat', 'KOt-Bu'],
        ['Hofmann alkene', 'KOt-Bu', 'NaOEt'],
        ['alkyl halide from an alcohol, with inversion', 'SOCl<sub>2</sub>/pyridine or PBr<sub>3</sub>', 'HX (SN1/SN2 mix)'],
        ['cis alkene from alkyne', 'H<sub>2</sub>, Lindlar', 'Na, NH<sub>3</sub>'],
        ['trans alkene from alkyne', 'Na, NH<sub>3</sub>(l)', 'H<sub>2</sub>, Lindlar'],
        ['syn diol', 'OsO<sub>4</sub>', 'mCPBA then H<sub>3</sub>O<sup>+</sup>'],
        ['anti diol', 'mCPBA, then H<sub>3</sub>O<sup>+</sup>', 'OsO<sub>4</sub>'],
        ['methyl ketone from terminal alkyne', 'H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>', 'hydroboration (gives aldehyde)']] },
      { t: 'h', x: 'Order matters: three common conflicts' },
      { t: 'ol', items: [
        '<b>Acid H against strong base.</b> A molecule with OH, NH or CO<sub>2</sub>H cannot be treated with a Grignard, an acetylide or NaNH<sub>2</sub> (the base destroys itself on the acid). Protect the OH, or make the organometallic before the OH is introduced.',
        '<b>Alkene against HX.</b> If your target keeps a C=C, do not use HBr in a later step on the same molecule. Install the alkene last (E2 or reduction of an alkyne), when no further electrophilic reagent will be used.',
        '<b>Tertiary or secondary halide against nucleophile.</b> If a later step is SN2 with a strong base, the halide must be primary; make the primary halide with the right chain (or reverse the roles: put the hindered group on the nucleophile side).'] },
      { t: 'rxn', items: [M('C#CCC', 'but-1-yne'), A('1. NaNH\u2082', '2. CH\u2083CH\u2082Br'), M('CCC#CCC', 'hex-3-yne'), A('H\u2082, Lindlar'), M('CC/C=C\\CC', '(Z)-hex-3-ene')], w: 120, h: 90, cap: '<b>Figure 1.</b> A well-ordered route: bond formation first (strong base, no acidic H), geometry last.' },
      { t: 'mols', items: [M('OCCCBr', '3-bromopropan-1-ol')], w: 170, h: 100, cap: '<b>Figure 2.</b> A substrate that cannot be converted to a Grignard reagent. Mg in ether fails here, because the O\u2013H would protonate the carbanion as it forms.' },
      { t: 'h', x: 'The same conversion, different mechanisms' },
      { t: 'p', x: `When the same product can come by SN2 or E2, SN1 or E1, choose the conditions: a good nucleophile (ideally a weak base: I<sup>\u2212</sup>, CN<sup>\u2212</sup>, N<sub>3</sub><sup>\u2212</sup>, RS<sup>\u2212</sup>) and a methyl or primary substrate for SN2; a strong base for E2 (bulky for Hofmann); a tertiary substrate and a weak nucleophile for SN1; the same plus heat for E1. Aim for the reaction with no competing pathway, and compare the answer to the earlier unit on choosing a mechanism.` },
      { t: 'h', x: 'A checklist for any proposed route' },
      { t: 'ul', items: [
        'Does each reagent suit its substrate (1\u00b0, 2\u00b0, 3\u00b0)?',
        'Does the regiochemistry match the target at each addition (Markovnikov or anti-Markovnikov)?',
        'Does the stereochemistry match (syn, anti, inversion, racemic)?',
        'Are all acidic H protected from strong bases and organometallics?',
        'Did any earlier step leave a group that a later step would change?',
        'Is the carbon count correct at every stage?'] },
      { t: 'call', k: 'Key idea', x: 'A route is valid only if every step works on its own substrate, in this order. Build C\u2013C bonds first, then adjust the functional group, then set geometry last.' }
    ],
    ex: [
      { q: 'Choose reagents to convert 2-bromo-2-methylbutane into the less substituted alkene, and justify the choice of base.', steps: ['A bulky base takes the more accessible hydrogens (Hofmann).', 'No other step is needed.'], a: 'KOt-Bu, t-BuOH: 2-methylbut-1-ene (major).' },
      { q: 'A student wants pent-2-yne and plans: but-2-yne, then NaNH<sub>2</sub>, then CH<sub>3</sub>I. Is this valid?', steps: ['But-2-yne is an internal alkyne and has no acidic H.', 'NaNH<sub>2</sub> would not deprotonate it, so no alkylation occurs.'], a: 'No. Use but-1-yne (terminal) or alkylate propyne with ethyl bromide.' },
      { q: 'Give one route from cyclohexene to cis-cyclohexane-1,2-diol and a separate route to the trans diol.', steps: ['cis: OsO<sub>4</sub> (syn).', 'trans: mCPBA then H<sub>3</sub>O<sup>+</sup> (anti).'], a: 'OsO<sub>4</sub> gives cis; mCPBA then H<sub>3</sub>O<sup>+</sup> gives trans.' }
    ],
    mistakes: ['Using a Grignard with an acidic H in the same molecule.', 'Choosing H<sub>3</sub>O<sup>+</sup> for anti-Markovnikov hydration.', 'Forgetting that acid-catalysed hydration can rearrange.', 'Using the wrong base for Zaitsev versus Hofmann.', 'Setting alkene geometry before building the carbon skeleton.'],
    check: [
      { q: 'How do you get a Markovnikov alcohol without rearrangement?', a: 'Oxymercuration-demercuration: Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, then NaBH<sub>4</sub>.' },
      { q: 'Why can a Grignard reagent not be made from an alcohol-containing halide?', a: 'The O\u2013H is acidic and would protonate the carbanion as it forms.' },
      { q: 'Which is the last step in building a cis alkene by acetylide chemistry?', a: 'Lindlar hydrogenation of the alkyne.' }
    ],
    src: [OS, KL, CL]
  };
})();
