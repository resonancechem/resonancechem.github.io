/* Orgo I, Alcohols, Ethers, Epoxides, Organometallics: textbook lessons for Learn mode. */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const OS17 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 17 "Alcohols and Phenols" (acidity, conversion to alkyl halides and tosylates, dehydration, Grignard preparation of alcohols).' };
  const OS18 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 18 "Ethers and Epoxides; Thiols and Sulfides" (Williamson synthesis, acidic cleavage of ethers, epoxide ring-opening).' };
  const OS19 = { c: 'OpenStax, Organic Chemistry (McMurry), Chapter 19 "Aldehydes and Ketones: Nucleophilic Addition Reactions" (Grignard addition to carbonyl compounds).' };
  const KL = { c: 'Klein, D. R. Organic Chemistry, 3rd ed.; Wiley: Hoboken, 2017; Chapters 13 (Alcohols and Phenols), 14 (Ethers and Epoxides) and 13/20 (organometallic reagents).' };
  const CL = { c: 'Clayden, J.; Greeves, N.; Warren, S. Organic Chemistry, 2nd ed.; Oxford University Press: Oxford, 2012; Chapters 9 (Using Organometallic Reagents to Make C\u2013C Bonds) and 15 (Nucleophilic Substitution at Saturated Carbon).' };
  const WI = { c: 'Williamson, A. Theory of Aetherification. Philos. Mag. 1850, 37, 350-356.' };
  const GR = { c: 'Grignard, V. Sur quelques nouvelles combinaisons organom\u00e9talliques du magn\u00e9sium et leur application \u00e0 des synth\u00e8ses d\u2019alcools et d\u2019hydrocarbures. C. R. Acad. Sci. 1900, 130, 1322-1324.' };
  const IM = { c: 'Illuminati, G.; Mandolini, L. Ring Closure Reactions of Bifunctional Chain Molecules. Acc. Chem. Res. 1981, 14, 95-102.' };
  const M = (s, cap) => ({ s, c: cap });
  const A = (top, sub, h) => ({ arrow: top, sub: sub || '', h });

  const dotsPlot = (rows, o) => {
    const w = 640, rh = 29, pl = 200, pr = 60, pt = 26, pb = 38, h = pt + pb + rows.length * rh, min = o.min, max = o.max;
    const X = v => pl + (w - pl - pr) * (v - min) / (max - min);
    let s = '';
    for (let v = Math.ceil(min / 10) * 10; v <= max; v += 10) s += F.L(X(v), pt - 6, X(v), h - pb + 4, { c: F.LINE, w: 1, d: '3 4' }) + F.T(X(v), h - pb + 20, v, { s: 11, f: F.MUT });
    rows.forEach((r, i) => { const y = pt + rh * (i + 0.5); s += F.T(pl - 12, y + 5, r.l, { a: 'end', s: 12.5 }) + F.L(X(min), y, X(r.v), y, { c: F.MUT, w: 1.4 }) + `<circle cx="${X(r.v)}" cy="${y}" r="6.5" fill="${r.k ? F.ACC2 : F.ACC}" stroke="${F.INK}" stroke-width="1.3"/>` + F.T(X(r.v) + 12, y + 5, String(r.v), { a: 'start', s: 12, w: 700 }); });
    s += F.T(w - pr, h - 4, o.xl, { a: 'end', s: 11, f: F.MUT, i: 1 });
    return F.svg(w, h, s, o.label);
  };

  /* ================= 1. Alcohols ================= */
  LT['oxy.alc'] = {
    title: 'Reactions of alcohols: halides, tosylates, dehydration and alkoxides',
    lead: 'An alcohol is a poor substrate for substitution and elimination because hydroxide is a terrible leaving group. Almost every useful reaction of an alcohol starts by fixing that: protonate the OH, or convert it into a sulfonate ester, or replace it with a better group using SOCl<sub>2</sub> or PBr<sub>3</sub>. Once you can see which method suits which alcohol, the stereochemistry and the choice of reagent follow directly from the substitution and elimination mechanisms.',
    goals: ['Choose a reagent to turn an alcohol into an alkyl chloride or bromide and predict the stereochemistry.', 'Make a tosylate and use it in SN2 reactions.', 'Predict the product of acid-catalysed dehydration (E1) and know when it rearranges.', 'Form alkoxides and use them as bases and nucleophiles.'],
    body: [
      { t: 'h', x: 'The problem: HO\u207b does not leave' },
      { t: 'p', x: `The pK<sub>a</sub> of water is 15.7, so hydroxide is a strong base and a poor leaving group. Alcohols are therefore unreactive toward nucleophiles until the OH is activated.${c(1)} There are three standard fixes, and each corresponds to a mechanism you already know.` },
      { t: 'h', x: '1. Protonate it: HX' },
      { t: 'p', x: `Strong acids (HBr, HCl, HI) protonate the OH, turning it into H<sub>2</sub>O, a good leaving group. What happens next depends on the carbon:${c(1)}` },
      { t: 'ul', items: [
        '<b>Tertiary alcohols</b> ionise easily: SN1 via a carbocation (fast at room temperature; the tertiary cation is already the most stable, so it does not rearrange).',
        '<b>Primary alcohols</b> react by SN2 (bromide attacks the protonated alcohol) and need heat or a stronger acid.',
        '<b>Secondary alcohols</b> are intermediate: SN1 or SN2 depending on conditions, and a rearrangement is possible.'] },
      { t: 'rxn', items: [M('CC(C)(C)O', 'tert-butyl alcohol'), A('HBr', 'SN1, room temp.'), M('CC(C)(C)Br', 'tert-butyl bromide')], w: 140, h: 90, cap: '<b>Figure 1.</b> A tertiary alcohol reacts with HBr by SN1. The same reaction with a primary alcohol needs SN2 conditions.' },
      { t: 'h', x: '2. Replace it: SOCl<sub>2</sub> and PBr<sub>3</sub>' },
      { t: 'p', x: `Thionyl chloride (with pyridine) converts alcohols to alkyl chlorides, and phosphorus tribromide converts them to bromides. In both reactions the alcohol oxygen attacks sulfur or phosphorus, forming an excellent leaving group in place; then chloride or bromide displaces it in an <b>SN2 step with inversion</b>.${c(1)} No carbocation forms, so there is no rearrangement, and these are the methods of choice for primary and secondary alcohols.` },
      { t: 'rxn', items: [M('CC[C@@H](C)O', '(R)-butan-2-ol'), A('SOCl\u2082, pyridine', 'SN2, inversion'), M('CC[C@H](C)Cl', '(S)-2-chlorobutane')], w: 150, h: 95, cap: '<b>Figure 2.</b> Inversion of configuration. The incoming Cl has the same priority pattern as the OH it replaces (Cl > ethyl > methyl), so the label changes from R to S.' },
      { t: 'h', x: '3. Convert it: tosylates' },
      { t: 'p', x: `Tosyl chloride (TsCl) with pyridine turns ROH into ROTs. The C\u2013O bond is never broken, so the stereocentre keeps its configuration (<b>retention</b>), but tosylate is an excellent leaving group, with a conjugate acid (TsOH) of pK<sub>a</sub> about \u22122.8.${c(1)} Treating the tosylate with a nucleophile then gives SN2 with inversion, so the two steps together give net <b>inversion</b> with a nucleophile of your choice (CN<sup>\u2212</sup>, N<sub>3</sub><sup>\u2212</sup>, I<sup>\u2212</sup>, RS<sup>\u2212</sup>), not only halides.` },
      { t: 'rxn', items: [M('CC[C@@H](C)O', '(R)-butan-2-ol'), A('TsCl, pyridine', 'retention'), M('CC[C@@H](C)OS(=O)(=O)c1ccc(C)cc1', 'tosylate (R)'), A('NaN\u2083', 'SN2, inversion'), M('CC[C@H](C)N=[N+]=[N-]', '(S)-2-azidobutane')], w: 130, h: 95, cap: '<b>Figure 3.</b> Activate then displace: the OH is replaced with inversion. The tosylation step does not change the stereocentre.' },
      { t: 'h', x: 'Dehydration: E1 with acid' },
      { t: 'p', x: `Heating an alcohol with concentrated H<sub>2</sub>SO<sub>4</sub> or H<sub>3</sub>PO<sub>4</sub> removes the elements of water to give an alkene. This is E1: protonate the OH, lose water to form the cation, lose a proton from the neighbouring carbon. The more substituted alkene predominates (Zaitsev). The ease of dehydration follows cation stability: <b>3\u00b0 (about 50 \u00b0C) > 2\u00b0 (about 100 to 140 \u00b0C) > 1\u00b0</b> (about 170 to 180 \u00b0C, and mainly through other pathways).${c(1)} Because a cation is involved, rearrangement can occur. To avoid it, use <b>POCl<sub>3</sub> in pyridine</b>, an E2 dehydration that goes without carbocations.` },
      { t: 'rxn', items: [M('CC(C)(O)CC', '2-methylbutan-2-ol'), A('H\u2082SO\u2084, heat', 'E1'), M('CC=C(C)C', '2-methylbut-2-ene<br>(major)')], w: 150, h: 90, cap: '<b>Figure 4.</b> Acid-catalysed dehydration follows Zaitsev. Water is the by-product.' },
      { t: 'h', x: 'Alkoxides: the alcohol as a nucleophile' },
      { t: 'p', x: `Alcohols are weak acids (pK<sub>a</sub> about 16). A strong base such as NaH (or sodium metal) removes the O\u2013H proton to make an <b>alkoxide</b> RO<sup>\u2212</sup>, which is both a strong base and a good nucleophile. Alkoxides drive E2 eliminations and Williamson ether syntheses (next lesson).` },
      { t: 'tbl', head: ['Goal', 'Reagent', 'Mechanism', 'Stereochemistry'], rows: [
        ['ROH \u2192 RBr or RCl, 3\u00b0', 'HBr, HCl', 'SN1', 'racemization'],
        ['ROH \u2192 RCl, 1\u00b0 or 2\u00b0', 'SOCl<sub>2</sub>, pyridine', 'SN2', 'inversion'],
        ['ROH \u2192 RBr, 1\u00b0 or 2\u00b0', 'PBr<sub>3</sub>', 'SN2', 'inversion'],
        ['ROH \u2192 ROTs', 'TsCl, pyridine', 'attack at S (sulfonyl transfer)', 'retention'],
        ['ROH \u2192 alkene', 'H<sub>2</sub>SO<sub>4</sub>, heat', 'E1', 'Zaitsev, rearrangement possible'],
        ['ROH \u2192 alkene, no rearrangement', 'POCl<sub>3</sub>, pyridine', 'E2', 'anti-periplanar'],
        ['ROH \u2192 RO<sup>\u2212</sup>', 'NaH or Na', 'acid-base', 'none']] },
      { t: 'call', k: 'Key idea', x: 'Fix the leaving group first. Protonate (HX, E1/SN1), replace (SOCl<sub>2</sub>, PBr<sub>3</sub>: inversion) or tosylate (retention at carbon, then SN2 inversion). Dehydration is E1 unless POCl<sub>3</sub>/pyridine is used.' }
    ],
    ex: [
      { q: 'Convert (S)-2-pentanol to (R)-2-chloropentane. Which reagent?', steps: ['Replacement with inversion needs an SN2 step on an activated OH.', 'SOCl<sub>2</sub> with pyridine does this and the priority order is unchanged, so S becomes R.'], a: 'SOCl<sub>2</sub>, pyridine.' },
      { q: 'What is the product of 3-methylbutan-2-ol with HBr, and why?', steps: ['A secondary alcohol gives a secondary cation next to a tertiary carbon.', 'A 1,2-hydride shift gives the tertiary cation, which captures bromide.'], a: '2-bromo-2-methylbutane (rearranged).' },
      { q: 'You need 1-cyanobutane from butan-1-ol. Plan the steps.', steps: ['Convert OH to a good leaving group: TsCl, pyridine (or PBr<sub>3</sub>).', 'SN2 with CN<sup>\u2212</sup> on a primary carbon.'], a: '1. TsCl, pyridine; 2. NaCN, DMSO.' }
    ],
    mistakes: ['Using HX on a primary alcohol and expecting SN1.', 'Forgetting that SOCl<sub>2</sub>/PBr<sub>3</sub> give inversion.', 'Saying tosylation inverts the stereocentre. It retains it.', 'Writing a carbocation for POCl<sub>3</sub> dehydration.', 'Ignoring rearrangement with acid and secondary alcohols.'],
    check: [
      { q: 'Why can\u2019t an alcohol undergo SN2 directly?', a: 'Hydroxide is a strong base (conjugate acid pK<sub>a</sub> 15.7) and so is a poor leaving group.' },
      { q: 'How does a tosylate form and what is its stereochemical effect?', a: 'The alcohol O attacks sulfur in TsCl; the C\u2013O bond is untouched, so the stereocentre is retained.' },
      { q: 'What is the order of ease of acid-catalysed dehydration?', a: '3\u00b0 > 2\u00b0 > 1\u00b0.' }
    ],
    src: [OS17, KL, CL]
  };

  /* ================= 2. Ethers ================= */
  LT['oxy.eth'] = {
    title: 'Ethers: Williamson synthesis, ring closure and cleavage',
    lead: 'Ethers are quiet molecules, which is why they make good solvents. Making them is a matter of an SN2 reaction between an alkoxide and a good electrophile, and cleaving them takes a strong acid. The important skill is the disconnection: which side should be the alkoxide and which the halide?',
    goals: ['Plan a Williamson ether synthesis, choosing the correct disconnection.', 'Explain why 5- and 6-membered rings form fastest in intramolecular Williamson reactions.', 'Predict the products of acidic cleavage of ethers with HBr or HI.', 'Recognise when an ether synthesis will fail because of elimination.'],
    body: [
      { t: 'h', x: 'Williamson ether synthesis' },
      { t: 'p', x: `Make an alkoxide (from an alcohol and NaH), then let it attack an alkyl halide in an <b>SN2 reaction</b>. The new C\u2013O bond joins the two fragments.${c(1)}` },
      { t: 'eq', x: 'R\u2013O\u207b Na\u207a  +  R\u2032\u2013X   \u2192   R\u2013O\u2013R\u2032  +  NaX' },
      { t: 'rxn', items: [M('CCO', 'ethanol'), A('1. NaH', '2. CH\u2083I'), M('CCOC', 'ethyl methyl ether')], w: 140, h: 90, cap: '<b>Figure 1.</b> Two steps: NaH makes the alkoxide (H<sub>2</sub> escapes), then the alkoxide displaces iodide.' },
      { t: 'p', x: `Because the second step is SN2, the halide must be <b>methyl or primary</b>. A secondary halide gives a mixture of ether and alkene (E2), and a tertiary halide gives only alkene, since alkoxides are strong bases.` },
      { t: 'h', x: 'Choosing the disconnection' },
      { t: 'p', x: `An unsymmetrical ether can be cut two ways. Always put the <b>more hindered</b> alkyl group on the alkoxide side and the <b>less hindered</b> one on the halide side.` },
      { t: 'mols', items: [M('COC(C)(C)C', 'tert-butyl methyl ether'), M('CC(C)(C)[O-]', 'tert-butoxide (from t-BuOH + NaH)'), M('CI', 'iodomethane (methyl: SN2 works)')], w: 150, h: 95, cap: '<b>Figure 2.</b> To make tert-butyl methyl ether, use <i>tert</i>-butoxide with iodomethane. The alternative, sodium methoxide with tert-butyl bromide, would eliminate to 2-methylpropene.' },
      { t: 'call', k: 'Watch out', x: 'The halide must be able to do SN2. If one of the two alkyl groups is secondary or tertiary, put it on oxygen as the alkoxide.' },
      { t: 'h', x: 'Intramolecular Williamson: ring formation' },
      { t: 'p', x: `A molecule that has both OH and a leaving group on the same chain can close to a cyclic ether when treated with base. Ring size matters a great deal. In closure reactions of &omega;-bromoalkylamines, the five-membered ring forms thousands of times faster than the three-, four- or seven-membered ring, and about 60 times faster than the six-membered one.${c(4)} The reasons are a balance of ring strain (high for 3 and 4) and entropy (the chain ends meet easily when they are only a few atoms apart; more flexible chains lose more entropy as they close).` },
      { t: 'tbl', head: ['Ring size formed', '3', '4', '5', '6', '7'], rows: [['approximate relative rate', '0.07', '0.001', '<b>100</b>', '1.7', '0.03']] },
      { t: 'p', x: '<b>Table 1.</b> Approximate relative rates of ring closure for \u03c9-bromoalkylamines (the trend carries over to ether formation). Five-membered rings win; six is next. Three-membered rings form fast in epoxide closure (next lesson) because the leaving group and nucleophile are already adjacent.' },
      { t: 'rxn', items: [M('OCCCCBr', '4-bromobutan-1-ol'), A('NaH'), M('C1CCOC1', 'tetrahydrofuran (THF)')], w: 140, h: 90, cap: '<b>Figure 3.</b> A 5-membered ring: the alkoxide attacks C4 from the other end of the same chain.' },
      { t: 'h', x: 'Cleavage of ethers by HX' },
      { t: 'p', x: `Ethers resist bases and most reagents, but strong acids cleave them. HBr or HI protonates the oxygen, converting OR into a good leaving group (an alcohol), and the halide then attacks:${c(1)}` },
      { t: 'ul', items: [
        'If both carbons are methyl or primary, bromide or iodide attacks the <b>less hindered</b> carbon by SN2.',
        'If one carbon is <b>tertiary</b>, ionisation (SN1/E1) is easier and the tertiary halide (or alkene) forms.',
        'With excess HX the alcohol produced is converted to a second halide, so ROR\u2032 gives RX + R\u2032X.',
        'Aryl alkyl ethers (anisole) are cleaved at the alkyl carbon and give a phenol, because SN2 on an sp<sup>2</sup> aromatic carbon is impossible.'] },
      { t: 'rxn', items: [M('COC(C)(C)C', 'tert-butyl methyl ether'), A('HBr', 'SN1'), M('CC(C)(C)Br', 'tert-butyl bromide'), { plus: true }, M('CO', 'methanol')], w: 140, h: 90, cap: '<b>Figure 4.</b> The tertiary C\u2013O bond breaks (SN1); methanol is the by-product.' },
      { t: 'call', k: 'Key idea', x: 'Williamson: alkoxide + methyl or primary halide, SN2. Put the hindered group on oxygen. Rings of 5 and 6 members close best. Ethers are cleaved by HBr or HI at the less hindered carbon (SN2) or the tertiary carbon (SN1).' }
    ],
    ex: [
      { q: 'Plan a synthesis of ethyl isopropyl ether from alcohols and any halide.', steps: ['Disconnect on either side: isopropoxide + ethyl halide, or ethoxide + isopropyl halide.', 'The isopropyl halide is secondary (E2 competes); ethyl is primary.'], a: '1. NaH, (CH<sub>3</sub>)<sub>2</sub>CHOH to make isopropoxide; 2. CH<sub>3</sub>CH<sub>2</sub>Br.' },
      { q: 'Which ring forms from 5-bromopentan-1-ol with NaH?', steps: ['The alkoxide O attacks C5, which closes a ring containing O and C1 to C5.', 'That ring has six atoms.'], a: 'Tetrahydropyran (six-membered).' },
      { q: 'Give the products from diethyl ether with excess HI.', steps: ['Both carbons are primary: SN2 at either; the ethanol formed is converted to iodoethane.'], a: 'Two equivalents of iodoethane (and water).' }
    ],
    mistakes: ['Using a secondary or tertiary halide in the Williamson reaction.', 'Putting the hindered group on the halide side.', 'Expecting an SN2 reaction at an aromatic carbon (aryl ethers cleave at the alkyl carbon).', 'Forgetting excess HX converts the alcohol product into another halide.', 'Using hydroxide as a nucleophile to open an ether: it will not.'],
    check: [
      { q: 'What kind of reaction is the second step of the Williamson ether synthesis?', a: 'An SN2 reaction of the alkoxide on a methyl or primary alkyl halide.' },
      { q: 'Which ring sizes cyclize fastest?', a: 'Five-membered, then six-membered.' },
      { q: 'What does HBr do to tert-butyl methyl ether?', a: 'It protonates oxygen and the tertiary C\u2013O bond breaks (SN1), giving tert-butyl bromide and methanol.' }
    ],
    src: [OS18, KL, CL, IM, WI]
  };

  /* ================= 3. Epoxides ================= */
  const figStrain = F.bars([114, 107, 23, 4], ['oxirane', 'oxetane', 'THF', 'THP'], { ymax: 120, ticks: 4, dec: 0, vdec: 0, sub: ['3-ring', '4-ring', '5-ring', '6-ring'], ylabel: 'ring strain (kJ/mol)', label: 'Bar chart of approximate ring strain in cyclic ethers: oxirane 114, oxetane 107, tetrahydrofuran 23 and tetrahydropyran about 4 kilojoules per mole' });
  LT['oxy.epx'] = {
    title: 'Epoxides: making them and opening them',
    lead: 'An epoxide is a three-membered ether. Its ring strain makes it reactive in the way ordinary ethers are not, so a nucleophile can open it even when the leaving group is an alkoxide. The reaction is the best place to practise regiochemistry, because the answer flips depending on whether the conditions are basic or acidic.',
    goals: ['Make epoxides from alkenes (peroxyacid) and from halohydrins (base).', 'Predict regiochemistry of ring opening under basic and acidic conditions.', 'Explain the stereochemistry (anti, inversion) of ring opening.', 'Use epoxides with Grignards and acetylides for carbon-carbon bond formation.'],
    body: [
      { t: 'h', x: 'Why epoxides react' },
      { t: 'fig', svg: figStrain, cap: '<b>Figure 1.</b> Approximate ring strain of cyclic ethers (similar to the corresponding cycloalkanes). The 114 kJ/mol stored in an epoxide is the thermodynamic driving force for ring opening.' },
      { t: 'p', x: `The C\u2013C\u2013O angle in an epoxide is about 60\u00b0 instead of the ideal 109.5\u00b0, so the bonds are bent and weak. Opening relieves that strain, which is enough to push an alkoxide out even though RO<sup>\u2212</sup> is normally a terrible leaving group.${c(1)}` },
      { t: 'h', x: 'Making epoxides' },
      { t: 'ol', items: [
        '<b>Peroxyacid (mCPBA) on an alkene:</b> a concerted, syn addition of oxygen that keeps the alkene geometry.',
        '<b>Halohydrin + base:</b> an intramolecular Williamson. The alkoxide formed by NaOH attacks the carbon bearing the halide from the back side. The three-membered ring forms quickly because the nucleophile is already adjacent. This requires the O and the halogen to be <b>anti</b>, so trans-2-bromocyclohexanol closes and the cis isomer does not.'] },
      { t: 'rxn', items: [M('O[C@H]1CCCC[C@@H]1Br', 'trans-2-bromocyclohexanol'), A('NaOH'), M('C1CCC2OC2C1', 'cyclohexene oxide')], w: 150, h: 95, cap: '<b>Figure 2.</b> The alkoxide attacks the C\u2013Br carbon from the side opposite Br, so Br and O must be trans.' },
      { t: 'h', x: 'Opening under basic or nucleophilic conditions: SN2' },
      { t: 'p', x: `With a strong nucleophile (HO<sup>\u2212</sup>, RO<sup>\u2212</sup>, RMgX, acetylide, NH<sub>3</sub>, LiAlH<sub>4</sub>) and no acid, the nucleophile attacks the <b>less substituted carbon</b> from the back side (SN2). Steric access, not charge, decides.${c(1)} After workup (H<sub>3</sub>O<sup>+</sup>) the oxygen becomes an OH. The result is an <b>anti</b> (trans) product from cyclic epoxides.` },
      { t: 'rxn', items: [M('CC1(C)CO1', '2,2-dimethyloxirane'), A('1. NaOCH\u2083, CH\u2083OH'), M('COCC(C)(C)O', '1-methoxy-2-methylpropan-2-ol')], w: 150, h: 90, cap: '<b>Figure 3.</b> Basic conditions: methoxide attacks the CH<sub>2</sub> (less hindered) carbon.' },
      { t: 'h', x: 'Opening under acidic conditions: borderline SN1/SN2' },
      { t: 'p', x: `Acid protonates the epoxide oxygen first. The C\u2013O bond to the <b>more substituted</b> carbon is weaker and has partial cationic (SN1-like) character, so a weak nucleophile (H<sub>2</sub>O, ROH, HX) attacks the <b>more substituted</b> carbon, still from the back side with inversion (the transition state is SN2-like with an SN1-like charge distribution).${c(1)} For a primary/secondary epoxide, attack happens mostly at the less hindered carbon; for a tertiary carbon it goes at the tertiary one. When neither carbon is tertiary, the preference for the more substituted carbon is weaker and mixtures are common; the clean regiochemical rule applies when one carbon is tertiary (or benzylic).` },
      { t: 'rxn', items: [M('CC1(C)CO1', '2,2-dimethyloxirane'), A('CH\u2083OH', 'H\u2082SO\u2084 (cat.)'), M('COC(C)(C)CO', '2-methoxy-2-methylpropan-1-ol')], w: 150, h: 90, cap: '<b>Figure 4.</b> Acidic conditions: methanol attacks the tertiary carbon. The regiochemistry is opposite to Figure 3.' },
      { t: 'rxn', items: [M('C1CCC2OC2C1', 'cyclohexene oxide'), A('H\u2083O\u207a', 'or HO\u207b, H\u2082O'), M('O[C@H]1CCCC[C@@H]1O', 'trans-cyclohexane-1,2-diol<br>(racemic)')], w: 150, h: 95, cap: '<b>Figure 5.</b> Ring opening is anti either way, so epoxide hydrolysis gives the <i>trans</i> diol (the net result of epoxidation then hydrolysis is anti dihydroxylation).' },
      { t: 'tbl', head: ['Conditions', 'Nucleophile attacks', 'Mechanism character'], rows: [
        ['basic (RO<sup>\u2212</sup>, HO<sup>\u2212</sup>, RMgX, RLi, acetylide)', 'less substituted carbon', 'SN2'],
        ['acidic (H<sup>+</sup>, ROH or H<sub>2</sub>O or HX)', 'more substituted carbon (if 3\u00b0)', 'SN2 with SN1-like transition state']] },
      { t: 'h', x: 'Carbon-carbon bond formation' },
      { t: 'p', x: `Grignard reagents and acetylides open epoxides at the less hindered carbon, adding <b>two carbons</b> and leaving an alcohol: R\u2013MgX + ethylene oxide gives R\u2013CH<sub>2</sub>CH<sub>2</sub>OH after workup. This is the standard way to add a two-carbon alcohol-bearing unit.` },
      { t: 'call', k: 'Key idea', x: 'Epoxides open because of ring strain. Basic: attack at the less hindered carbon (SN2). Acidic: attack at the more substituted carbon when it is tertiary (or benzylic or allylic). Either way: back-side attack, inversion, trans product from cyclic epoxides.' }
    ],
    ex: [
      { q: 'What does propylene oxide give with CH<sub>3</sub>CH<sub>2</sub>ONa in ethanol?', steps: ['Basic: SN2 at the less hindered CH<sub>2</sub>.', 'The O stays on the secondary carbon and becomes OH after protonation.'], a: '1-ethoxypropan-2-ol (CH<sub>3</sub>CH(OH)CH<sub>2</sub>OCH<sub>2</sub>CH<sub>3</sub>).' },
      { q: 'Why does cis-2-bromocyclohexanol not give an epoxide with NaOH?', steps: ['Ring closure needs the O\u207b to attack from the back side of C\u2013Br.', 'In the cis isomer O and Br are on the same face; they cannot be anti-periplanar in the chair.'], a: 'The nucleophile cannot reach the carbon from the side opposite the leaving group.' },
      { q: 'Name the product of ethylene oxide with CH<sub>3</sub>CH<sub>2</sub>MgBr followed by H<sub>3</sub>O<sup>+</sup>.', steps: ['The carbanion attacks the epoxide carbon, opening the ring.', 'Workup protonates the alkoxide.'], a: 'butan-1-ol (two carbons added).' }
    ],
    mistakes: ['Applying the acid rule (more substituted) to basic conditions.', 'Forgetting that an epoxide opens trans in a ring.', 'Drawing the nucleophile attacking from the same side as oxygen.', 'Skipping the protic workup after a Grignard opening.', 'Treating an ordinary ether as reactive to hydroxide: only the strained ring is.'],
    check: [
      { q: 'Why does an epoxide open with alkoxide as the leaving group?', a: 'Ring strain (about 114 kJ/mol) is released on opening.' },
      { q: 'Which carbon is attacked under basic conditions?', a: 'The less substituted carbon (SN2).' },
      { q: 'What is the stereochemistry of ring opening in a cyclohexene oxide?', a: 'Anti: the nucleophile and the OH end up trans.' }
    ],
    src: [OS18, KL, CL]
  };

  /* ================= 4. Organometallics ================= */
  const figPka = dotsPlot([
    { l: 'RCO\u2082H', v: 5 }, { l: 'H\u2082O', v: 15.7 }, { l: 'R\u2013OH', v: 16 }, { l: 'R\u2013C\u2261C\u2013H', v: 25 }, { l: 'R\u2082N\u2013H', v: 38 }, { l: 'R\u2013H (alkane)', v: 50, k: 1 }
  ], { min: 0, max: 56, xl: 'pK\u2090 of the acid (a Grignard reagent behaves like the conjugate base of the last row)', label: 'Dot plot of acid pKa values: carboxylic acid 5, water 15.7, alcohol 16, terminal alkyne 25, amine 38, alkane 50; a Grignard reagent is the conjugate base of an alkane and so deprotonates every acid above it' });
  LT['oxy.org'] = {
    title: 'Organometallics: Grignard and organolithium reagents',
    lead: 'Replace the halogen in an alkyl halide with magnesium or lithium and the carbon changes character. It flips from an electrophile to a powerful nucleophile, a carbon that behaves like a carbanion. That one change lets you build carbon skeletons: Grignard reagents add to aldehydes, ketones, epoxides and carbon dioxide and make nearly every kind of alcohol. The catch is that they are also very strong bases.',
    goals: ['Prepare a Grignard or organolithium reagent and state the solvent requirements.', 'Identify functional groups and solvents that destroy these reagents.', 'Predict products with aldehydes, ketones, formaldehyde, epoxides and CO<sub>2</sub>.', 'Plan a synthesis of an alcohol by choosing the disconnection.'],
    body: [
      { t: 'h', x: 'Making them' },
      { t: 'p', x: `A <b>Grignard reagent</b> forms when an alkyl or aryl halide reacts with magnesium metal in dry ether or THF: R\u2013X + Mg \u2192 R\u2013MgX. The ether solvent is essential, since its oxygen lone pairs coordinate and stabilise the magnesium.${c(3)} Grignard first described these reagents in 1900.${c(5)} An <b>organolithium</b> forms from RX and two equivalents of Li metal (R\u2013X + 2 Li \u2192 R\u2013Li + LiX). The reactivity order of the halides is RI > RBr > RCl; fluorides do not react.` },
      { t: 'rxn', items: [M('CCBr', 'bromoethane'), A('Mg', 'dry ether or THF'), M('CC[Mg]Br', 'ethylmagnesium bromide')], w: 140, h: 90, cap: '<b>Figure 1.</b> Formation of a Grignard reagent. The carbon, once electrophilic, now bears partial negative charge.' },
      { t: 'p', x: `The C\u2013Mg (and C\u2013Li) bond is strongly polarised toward carbon, since carbon (EN 2.5) is more electronegative than magnesium (1.3) or lithium (1.0). In effect the carbon is a carbanion, the conjugate base of an alkane (pK<sub>a</sub> about 50).${c(1)}` },
      { t: 'h', x: 'Strong bases: what they cannot tolerate' },
      { t: 'fig', svg: figPka, cap: '<b>Figure 2.</b> A Grignard reagent deprotonates any acid with a lower pK<sub>a</sub>: water, alcohols, carboxylic acids, terminal alkynes, even amines. The product is the alkane, and the reagent is destroyed. Aqueous pK<sub>a</sub> values, approximate.' + c(1) },
      { t: 'p', x: `So the solvent and every functional group must be free of acidic hydrogens: <b>no water, alcohols, N\u2013H, S\u2013H, carboxylic acids or terminal alkynes</b> anywhere in the molecule. They also add to C=O groups, so a molecule that carries both a halide and a carbonyl cannot form a Grignard reagent (it would attack itself). Glassware must be dry.` },
      { t: 'call', k: 'Watch out', x: 'Using H<sub>2</sub>O or an alcohol as solvent, or a substrate with an OH, destroys the Grignard reagent instantly (R\u2013MgX + H<sub>2</sub>O \u2192 R\u2013H). This is also a method to make R\u2013D with D<sub>2</sub>O.' },
      { t: 'h', x: 'Making carbon-carbon bonds' },
      { t: 'p', x: `The nucleophilic carbon attacks any electrophilic carbon. After the addition an aqueous acid workup (H<sub>3</sub>O<sup>+</sup>) protonates the alkoxide.${c(2)}` },
      { t: 'tbl', head: ['Electrophile', 'Product class', 'Example (R = Et)'], rows: [
        ['formaldehyde, H<sub>2</sub>C=O', 'primary alcohol (adds 1 C)', 'propan-1-ol'],
        ['aldehyde, R\u2032CHO', 'secondary alcohol', 'butan-2-ol (from CH<sub>3</sub>CHO)'],
        ['ketone, R\u2032<sub>2</sub>C=O', 'tertiary alcohol', '2-methylbutan-2-ol (from acetone)'],
        ['ethylene oxide', 'primary alcohol (adds 2 C)', 'butan-1-ol'],
        ['CO<sub>2</sub>', 'carboxylic acid (adds 1 C)', 'propanoic acid']] },
      { t: 'rxn', items: [M('CC[Mg]Br', 'EtMgBr'), A('1. CH\u2083CHO', '2. H\u2083O\u207a'), M('CCC(C)O', 'butan-2-ol')], w: 140, h: 90, cap: '<b>Figure 3a.</b> Addition to an aldehyde gives a secondary alcohol.' },
      { t: 'rxn', items: [M('CC[Mg]Br', 'EtMgBr'), A('1. acetone', '2. H\u2083O\u207a'), M('CCC(C)(C)O', '2-methylbutan-2-ol')], w: 140, h: 90, cap: '<b>Figure 3b.</b> Addition to a ketone gives a tertiary alcohol.' },
      { t: 'rxn', items: [M('CC[Mg]Br', 'EtMgBr'), A('1. CO\u2082', '2. H\u2083O\u207a'), M('CCC(=O)O', 'propanoic acid')], w: 140, h: 90, cap: '<b>Figure 3c.</b> Carbon dioxide adds one carbon as a carboxylic acid.' },
      { t: 'h', x: 'Planning: disconnect at the carbinol carbon' },
      { t: 'p', x: `To make an alcohol, break one bond from the C\u2013OH carbon to an alkyl group. That alkyl group is the Grignard reagent; what remains is the carbonyl compound. A tertiary alcohol with three different groups can be made three ways, one for each group chosen as the Grignard.` },
      { t: 'mols', items: [M('CCC(C)(O)CCC', 'target: 3-methylhexan-3-ol'), M('CCC(=O)CCC', 'hexan-3-one + CH\u2083MgBr'), M('CC(=O)CCC', 'pentan-2-one + EtMgBr'), M('CCC(C)=O', 'butan-2-one + PrMgBr')], w: 150, h: 95, cap: '<b>Figure 4.</b> Three routes to one tertiary alcohol. Each pairs a ketone with the Grignard reagent that supplies the missing group. Choose by the availability of starting materials.' },
      { t: 'call', k: 'Key idea', x: 'RX + Mg (dry ether) gives RMgX, a carbon nucleophile and a very strong base. It adds to C=O (alcohols), epoxides (2 C), and CO<sub>2</sub> (acids). Avoid every acidic H. Plan by disconnecting a bond at the carbinol carbon.' }
    ],
    ex: [
      { q: 'Which is incompatible with a Grignard reagent: (a) 4-bromobutan-1-ol, (b) 1-bromobutane, (c) 4-bromobutanal?', steps: ['(a) has an acidic O\u2013H that will protonate the reagent.', '(c) has a C=O that the reagent would add to.'], a: '(a) and (c) cannot form or keep a Grignard reagent; (b) is fine.' },
      { q: 'Synthesise 1-phenylethanol from bromobenzene and an aldehyde.', steps: ['Disconnect the C\u2013OH carbon: aryl group from PhMgBr, the rest is CH<sub>3</sub>CHO.'], a: '1. Mg, ether (PhMgBr); 2. CH<sub>3</sub>CHO; 3. H<sub>3</sub>O<sup>+</sup>.' },
      { q: 'How do you convert bromocyclohexane to cyclohexanecarboxylic acid?', steps: ['Make the Grignard, add CO<sub>2</sub> (dry ice), then acid workup.'], a: '1. Mg, ether; 2. CO<sub>2</sub>; 3. H<sub>3</sub>O<sup>+</sup>.' }
    ],
    mistakes: ['Forgetting the acid workup (the product is an alkoxide before it).', 'Using wet solvent or glassware.', 'Choosing an acid-containing substrate for a Grignard.', 'Believing Grignard reagents are easily made from vinyl or aryl fluorides.', 'Adding a Grignard reagent to an ester (RCO<sub>2</sub>R\u2032, a carbonyl with an OR\u2032 group) and expecting a ketone: the ketone formed reacts again, so you get a tertiary alcohol.'],
    check: [
      { q: 'Why is ether (not water or ethanol) the solvent?', a: 'Ethers have no acidic H, and their oxygen lone pairs stabilise Mg.' },
      { q: 'What kind of alcohol does a Grignard give with a ketone?', a: 'A tertiary alcohol.' },
      { q: 'What is the C\u2013Mg bond polarity?', a: 'Strongly polar toward carbon, so the carbon is nucleophilic and basic.' }
    ],
    src: [OS17, OS19, KL, CL, GR]
  };
})();
