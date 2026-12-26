/* Unit 9: Organometallic Chemistry. Textbook lessons for Learn mode (electron counting, bonding and IR, elementary steps, catalysis). */
(function () {
  const F = window.LF, LT = window.LT;
  const c = n => `<sup class="lc"><a href="#src${n}" aria-label="Source ${n}">[${n}]</a></sup>`;
  const MFT = { c: 'Miessler, G. L.; Fischer, P. J.; Tarr, D. A. Inorganic Chemistry, 5th ed.; Pearson: Boston, 2014; Chapter 13 (organometallic chemistry) and Chapter 14 (organometallic reactions and catalysis).' };
  const CR = { c: 'Crabtree, R. H. The Organometallic Chemistry of the Transition Metals, 6th ed.; Wiley: Hoboken, 2014.' };
  const HA = { c: 'Hartwig, J. F. Organotransition Metal Chemistry: From Bonding to Catalysis; University Science Books: Sausalito, 2010.' };
  const HSH = { c: 'Housecroft, C. E.; Sharpe, A. G. Inorganic Chemistry, 5th ed.; Pearson: Harlow, 2018; chapters on organometallic compounds of the d-block and on catalysis.' };

  const lig = (x, y, t, f) => `<circle cx="${x}" cy="${y}" r="11" fill="${f || F.CARD}" stroke="${F.INK}" stroke-width="1.6"/>` + F.T(x, y + 4, t, { s: 10, w: 700 });
  const mc = (x, y, t, f) => `<circle cx="${x}" cy="${y}" r="14" fill="${f || F.ACC}" stroke="${F.INK}" stroke-width="1.8"/>` + F.T(x, y + 4.5, t || 'M', { s: 11, w: 700 });
  const lobe = (cx, cy, rx, ry, f, o) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" fill-opacity="${o || 0.55}" stroke="${F.INK}" stroke-width="1.4"/>`;
  const arr = (d, label, lx, ly) => `<path d="${d}" fill="none" stroke="${F.INK}" stroke-width="2" marker-end="url(#lar)" style="color:${F.INK}"/>` + (label ? F.T(lx, ly, label, { s: 11, w: 700 }) : '');

  /* cycle helper: nodes [{a,b}] top,right,bottom,left ; steps [label x4] */
  const cycle = (nodes, steps, ttl, alt) => {
    const P = [[320, 30], [532, 98], [320, 166], [108, 98]];
    let s = F.defs;
    P.forEach((p, i) => {
      s += F.R(p[0] - 98, p[1] - 22, 196, 44, { f: i % 2 ? F.CARD : F.SOFT, r: 8, w: 1.6 }) + F.T(p[0], p[1] - 3, nodes[i][0], { s: 12, w: 700 }) + F.T(p[0], p[1] + 13, nodes[i][1], { s: 10, f: F.MUT });
    });
    const hd = (x, y, d) => `<polygon points="${[[x, y], d === 'd' ? [x - 5, y - 10] : d === 'l' ? [x + 10, y - 5] : d === 'u' ? [x - 5, y + 10] : [x - 10, y - 5], d === 'd' ? [x + 5, y - 10] : d === 'l' ? [x + 10, y + 5] : d === 'u' ? [x + 5, y + 10] : [x - 10, y + 5]].map(q => q.join(',')).join(' ')}" fill="${F.INK}"/>`;
    const pa = d => `<path d="${d}" fill="none" stroke="${F.INK}" stroke-width="2"/>`;
    s += pa('M424 34 Q528 34 532 66') + hd(532, 76, 'd') + pa('M532 122 Q528 166 430 166') + hd(420, 166, 'l') + pa('M216 166 Q108 166 108 130') + hd(108, 120, 'u') + pa('M108 74 Q108 30 212 30') + hd(222, 30, 'r');
    s += F.T(430, 20, steps[0], { s: 11, w: 700, a: 'start' }) + F.T(632, 200, steps[1], { s: 11, w: 700, a: 'end' }) + F.T(8, 200, steps[2], { s: 11, w: 700, a: 'start' }) + F.T(8, 20, steps[3], { s: 11, w: 700, a: 'start' });
    return F.svg(640, 210, s, ttl);
  };

  /* ================= 1. Electron counting ================= */
  const figCount = F.svg(640, 168,
    // Cr(CO)6 neutral count as bars
    [['Cr', 6, F.ACC], ['6 CO', 12, F.ACC2]].map((r, i) => F.R(40 + (i ? 6 * 28 : 0), 40, r[1] * 28 - 4, 36, { f: r[2], r: 5, w: 1.6 }).replace('<rect', '<rect fill-opacity=".45"') + F.T(40 + (i ? 6 * 28 : 0) + (r[1] * 28 - 4) / 2, 63, r[0] + ': ' + r[1] + ' e\u207b', { s: 13, w: 700 })).join('') +
    F.T(40, 30, 'Cr(CO)\u2086, neutral (covalent) method', { s: 12, w: 700, a: 'start' }) + F.L(40, 92, 40 + 18 * 28 - 4, 92, { w: 2 }) + F.T(40 + 9 * 28, 112, '6 + 6 \u00d7 2 = 18 valence electrons', { s: 12, w: 700 }) +
    F.T(320, 138, 'The nine valence orbitals (5 d, 1 s, 3 p) hold 18 electrons: Cr uses all of them', { s: 11, f: F.MUT }) +
    F.T(320, 156, 'in six M\u2013C \u03c3 bonds (filled bonding MOs) and in three non-bonding t\u2082g d pairs.', { s: 11, f: F.MUT }),
    'Electron count for chromium hexacarbonyl: 6 metal electrons plus 12 from six CO ligands makes 18');
  LT['i9.ec'] = {
    title: 'Electron counting and the 18-electron rule',
    lead: 'Transition-metal organometallic compounds are stable when the metal has 18 valence electrons, a full set of s, p and d orbitals, just like the octet rule for main-group elements. The count tells you what a compound is likely to do: an 18-electron complex is substitution-inert, a 16-electron one is looking for a ligand. It also lets you predict formulas such as Fe(CO)<sub>5</sub> and Mn<sub>2</sub>(CO)<sub>10</sub>.',
    goals: ['Count valence electrons by the neutral (covalent) and ionic methods and get the same answer.', 'Know the donor numbers of the common ligands.', 'Predict the number of CO ligands in a binary metal carbonyl, including dimers.', 'Recognise when 16 electrons is acceptable.'],
    body: [
      { t: 'h', x: 'Why 18?' },
      { t: 'p', x: `A transition metal has nine valence orbitals: five (n\u22121)d, one ns and three np. Filling all nine bonding or non-bonding combinations takes 18 electrons.${c(1)} Complexes with strong-field ligands such as CO, phosphines, H and alkyl stabilise the bonding combinations strongly and leave the antibonding set empty, so 18 is a particularly stable count. Weak-field ligands (H<sub>2</sub>O, halides) leave the d orbitals nearly non-bonding, which is why aqua complexes obey no such rule.` },
      { t: 'fig', svg: figCount, cap: '<b>Figure 1.</b> Neutral-method count for Cr(CO)<sub>6</sub>. Each CO donates two electrons (the lone pair on C), and neutral Cr has six valence electrons (group 6).' },
      { t: 'h', x: 'Two ways to count (same answer)' },
      { t: 'p', x: `<b>Neutral (covalent) method.</b> Start with the metal\u2019s group number (its valence electrons as a neutral atom). Add the electrons each ligand donates as a neutral fragment. Subtract the overall charge if the complex is cationic and add it if anionic. Count one electron per metal\u2013metal bond.${c(2)}` },
      { t: 'p', x: '<b>Ionic method.</b> Assign each ligand its closed-shell anionic or neutral form, then work out the metal\u2019s oxidation state and d count. Total = d electrons + 2 per ligand pair donated (more for \u03c0 ligands).' },
      { t: 'tbl', head: ['Ligand', 'Neutral method', 'Ionic method (as donor)', 'Class'], rows: [
        ['CO, PR<sub>3</sub>, NH<sub>3</sub>, H<sub>2</sub>O', '2', '2 (neutral)', 'L'],
        ['Cl, Br, I, H, CH<sub>3</sub>, R, OR, NR<sub>2</sub>', '1', '2 (as Cl<sup>\u2212</sup>, H<sup>\u2212</sup>, CH<sub>3</sub><sup>\u2212</sup>)', 'X'],
        ['C<sub>2</sub>H<sub>4</sub> (\u03b7<sup>2</sup>)', '2', '2', 'L'],
        ['allyl C<sub>3</sub>H<sub>5</sub> (\u03b7<sup>3</sup>)', '3', '4 (as allyl<sup>\u2212</sup>)', 'LX'],
        ['butadiene (\u03b7<sup>4</sup>)', '4', '4', 'L<sub>2</sub>'],
        ['Cp C<sub>5</sub>H<sub>5</sub> (\u03b7<sup>5</sup>)', '5', '6 (as Cp<sup>\u2212</sup>)', 'L<sub>2</sub>X'],
        ['benzene (\u03b7<sup>6</sup>)', '6', '6', 'L<sub>3</sub>'],
        ['carbene (Fischer) =CR<sub>2</sub>', '2', '2', 'L'],
        ['NO (linear M\u2013N\u2261O)', '3', '2 (as NO<sup>+</sup>)', 'LX/'],
        ['\u03bc-CO (bridging)', '1 to each metal', '', '']] },
      { t: 'p', x: `<b>Hapticity</b> (\u03b7<sup>n</sup>) says how many carbons of a \u03c0 ligand bond to the metal at once; each bonded carbon contributes one electron to the neutral count. A \u03b7<sup>5</sup>-Cp donates 5 neutral-method electrons.` },
      { t: 'call', k: 'Example', x: 'Ferrocene Fe(\u03b7<sup>5</sup>-C<sub>5</sub>H<sub>5</sub>)<sub>2</sub>. Neutral: Fe 8 + 2 \u00d7 5 = 18. Ionic: Fe<sup>2+</sup> is d<sup>6</sup>, each Cp<sup>\u2212</sup> gives 6, so 6 + 12 = 18. Same answer.' },
      { t: 'h', x: 'Predicting binary metal carbonyls' },
      { t: 'p', x: 'Solve 18 = (group number) + 2n for n CO ligands.' },
      { t: 'tbl', head: ['Metal (group)', 'n = (18 \u2212 group) \u00f7 2', 'Compound'], rows: [
        ['Cr (6)', '6', 'Cr(CO)<sub>6</sub>'], ['Fe (8)', '5', 'Fe(CO)<sub>5</sub>'], ['Ni (10)', '4', 'Ni(CO)<sub>4</sub>'], ['Mo, W (6)', '6', 'Mo(CO)<sub>6</sub>, W(CO)<sub>6</sub>']] },
      { t: 'p', x: `Odd-numbered groups give a fractional n: V (group 5) would need 6.5 CO, Mn (7) needs 5.5, Co (9) needs 4.5. These metals complete the count by forming a <b>metal\u2013metal bond</b>. Each metal in the dimer counts the bond as one electron, so n = (18 \u2212 group \u2212 1) \u00f7 2: Mn<sub>2</sub>(CO)<sub>10</sub> (n = 5), Co<sub>2</sub>(CO)<sub>8</sub> (n = 4). Each half, Mn(CO)<sub>5</sub> or Co(CO)<sub>4</sub>, is a 17-electron radical that dimerises.${c(2)} V(CO)<sub>6</sub> is a rare stable 17-electron monomer.` },
      { t: 'h', x: 'Charges and exceptions' },
      { t: 'ul', items: [
        '<b>Charged complexes:</b> adjust the count. [Mn(CO)<sub>6</sub>]<sup>+</sup>: 7 + 12 \u2212 1 = 18; [Fe(CO)<sub>4</sub>]<sup>2\u2212</sup>: 8 + 8 + 2 = 18; [Co(CO)<sub>4</sub>]<sup>\u2212</sup>: 9 + 8 + 1 = 18.',
        '<b>16-electron square-planar d<sup>8</sup> complexes</b> (Rh(I), Ir(I), Pd(II), Pt(II)) are stable and common: Vaska\u2019s complex IrCl(CO)(PPh<sub>3</sub>)<sub>2</sub> (9 + 1 + 2 + 4 = 16, Ir(I)), Wilkinson\u2019s catalyst RhCl(PPh<sub>3</sub>)<sub>3</sub> (9 + 1 + 6 = 16), Zeise\u2019s salt. The empty p<sub>z</sub> orbital is high in energy, so the extra two electrons are not needed. These are the catalysts in the next two lessons.',
        '<b>Early metals and bulky ligands</b> often stay below 18 (Ti, Zr, lanthanides). The rule works best for the middle of the d block with \u03c0-acid ligands.'] },
      { t: 'call', k: 'Key idea', x: '18-electron complexes are coordinatively saturated: they react by losing a ligand first (dissociatively). 16-electron complexes have a vacant site: they react by adding a ligand (associatively). This is why catalytic cycles alternate between 16 and 18 electrons.' },
      { t: 'tbl', head: ['Group', '3', '4', '5', '6', '7', '8', '9', '10', '11'], rows: [['Metals (period 4)', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu'], ['Valence electrons (neutral atom)', '3', '4', '5', '6', '7', '8', '9', '10', '11']] }
    ],
    ex: [
      { q: 'Count the electrons in Mn(CO)<sub>5</sub>CH<sub>3</sub> and decide whether it is stable.', steps: ['Mn is group 7: 7.', '5 CO: 10. CH<sub>3</sub> (X, neutral method): 1.'], a: '7 + 10 + 1 = 18. It is a stable 18-electron complex.' },
      { q: 'How many CO ligands are in neutral Fe(CO)<sub>n</sub>? In [Re<sub>2</sub>(CO)<sub>n</sub>] with an Re\u2013Re bond?', steps: ['Fe (group 8): n = (18 \u2212 8) \u00f7 2 = 5.', 'Re (group 7) with a M\u2013M bond: n = (18 \u2212 7 \u2212 1) \u00f7 2 = 5 per metal.'], a: 'Fe(CO)<sub>5</sub>; Re<sub>2</sub>(CO)<sub>10</sub>.' },
      { q: 'Count Ir in Vaska\u2019s complex IrCl(CO)(PPh<sub>3</sub>)<sub>2</sub> and find its oxidation state and d count.', steps: ['Neutral method: Ir 9, Cl 1, CO 2, two PPh<sub>3</sub> 4: total 16.', 'Oxidation state: Cl is \u22121, others neutral, so Ir is +1, d<sup>8</sup>.'], a: '16 electrons, Ir(I) d<sup>8</sup>, square planar.' }
    ],
    mistakes: ['Counting Cp as 6 in the neutral method (that is the ionic value: Cp<sup>\u2212</sup>).', 'Forgetting the metal\u2013metal bond in dimers.', 'Counting a halide as 2 in the neutral method.', 'Applying 18 electrons to aqua or ammine complexes of high-oxidation-state metals.', 'Mixing the methods: use one consistently or the total will be wrong.'],
    check: [
      { q: 'How many electrons does Fe(CO)<sub>5</sub> have?', a: '8 + 10 = 18.' },
      { q: 'Why does Co form Co<sub>2</sub>(CO)<sub>8</sub> and not Co(CO)<sub>4</sub>?', a: 'Co(CO)<sub>4</sub> has 17 electrons. Dimerising gives each Co one more electron via the Co\u2013Co bond, so each reaches 18.' },
      { q: 'Count the electrons per Fe in Cp<sub>2</sub>Fe<sub>2</sub>(CO)<sub>2</sub>(\u03bc-CO)<sub>2</sub> (each Fe has one terminal CO, two bridging CO and an Fe\u2013Fe bond).', a: 'Fe 8 + Cp 5 + terminal CO 2 + two bridging CO (1 each) 2 + Fe\u2013Fe bond 1 = 18.' }
    ],
    src: [MFT, CR, HSH]
  };

  /* ================= 2. Bonding and IR ================= */
  const figBack = F.svg(640, 176, F.defs +
    F.T(150, 16, '\u03c3 donation (CO \u2192 M)', { s: 13, w: 700 }) + F.T(490, 16, '\u03c0 back-donation (M \u2192 CO)', { s: 13, w: 700 }) +
    // sigma
    F.L(196, 84, 122, 84, { w: 3 }) + mc(210, 84, 'M', F.CARD) + lig(112, 84, 'C') + lig(76, 84, 'O') + `<circle cx="112" cy="58" r="3" fill="${F.INK}"/><circle cx="120" cy="58" r="3" fill="${F.INK}"/>` +
    arr('M118 52 Q170 24 200 66', '', 0, 0) + F.T(150, 128, 'filled C lone pair', { s: 11 }) + F.T(150, 144, 'into an empty M orbital', { s: 11, f: F.MUT }) +
    // pi
    lobe(520, 50, 14, 28, F.ACC, 0.5) + lobe(520, 118, 14, 28, F.ACC, 0.5) + mc(520, 84, 'M') + F.T(520, 168, 'filled M d (t2g)', { s: 11, a: 'middle' }) +
    lobe(432, 56, 11, 22, F.ACC2, 0.5) + lobe(432, 112, 11, 22, F.ACC2, 0.5) + lig(432, 84, 'C') + lig(396, 84, 'O') +
    arr('M504 60 Q470 40 446 54', '', 0, 0) + arr('M504 108 Q470 130 446 116', '', 0, 0) + F.T(432, 168, 'empty CO \u03c0*', { s: 11, a: 'middle' }),
    'Sigma donation from the carbon lone pair of CO into an empty metal orbital and pi back-donation from a filled metal d orbital into the empty pi star orbital of CO');
  const figIR = F.bars([1748, 1860, 2000, 2090, 2143], ['[Ti(CO)\u2086]\u00b2\u207b', '[V(CO)\u2086]\u207b', 'Cr(CO)\u2086', '[Mn(CO)\u2086]\u207a', 'free CO'], { ymin: 1600, ymax: 2200, ticks: 4, dec: 0, vdec: 0, sub: ['2\u2212', '1\u2212', 'neutral', '1+', 'gas'], ylabel: '\u03bd(CO) / cm\u207b\u00b9', label: 'Bar chart of CO stretching frequency: Ti(CO)6 2- 1748, V(CO)6 - 1860, Cr(CO)6 2000, Mn(CO)6 + 2090 and free CO 2143 wavenumbers' });
  LT['i9.ir'] = {
    title: 'CO bonding and the infrared spectrum',
    lead: 'The metal\u2013carbonyl bond is a two-way street. CO gives electrons to the metal through its carbon lone pair, and the metal gives electrons back into the empty \u03c0* orbitals of CO. How much comes back is revealed by one number you can measure in minutes: the C\u2013O stretching frequency in the IR spectrum.',
    goals: ['Describe \u03c3 donation and \u03c0 back-donation in M\u2013CO bonding.', 'Predict how \u03bd(CO) changes with metal charge, other ligands and bridging.', 'Use the number of IR bands to assign the geometry of M(CO)<sub>n</sub> and M(CO)<sub>n</sub>L<sub>m</sub>.', 'Explain why CO and CN<sup>\u2212</sup> are strong-field ligands.'],
    body: [
      { t: 'h', x: 'Synergic bonding' },
      { t: 'p', x: `CO has a lone pair on carbon (the HOMO, mostly C-based and slightly antibonding), and two empty \u03c0* orbitals. Bonding uses both.${c(1)} The carbon lone pair forms a \u03c3 bond to an empty metal orbital. At the same time a filled metal d orbital (t<sub>2g</sub>-type, with the right symmetry) overlaps with a CO \u03c0* orbital, moving electron density back to the ligand. This is <b>\u03c0 back-donation</b>.` },
      { t: 'fig', svg: figBack, cap: '<b>Figure 1.</b> The two components reinforce each other (synergy): the more CO donates to M, the more electron-rich M is and the more it pushes back. Net charge movement is small, but the bond is strong. Electrons placed in CO \u03c0* weaken C\u2013O, which lowers \u03bd(CO) (next figure). In the left panel the metal orbital that receives the pair is empty (white M).' },
      { t: 'p', x: 'Back-donation has two consequences. The M\u2013C bond gains double-bond character (shorter, stronger). The C\u2013O bond loses some triple-bond character because electrons enter an antibonding orbital: it gets longer (about 113 pm in free CO to about 115 pm in metal carbonyls) and the stretching frequency drops.' },
      { t: 'h', x: '\u03bd(CO) as a probe' },
      { t: 'p', x: `Free CO absorbs at 2143 cm<sup>\u22121</sup>. Terminal CO ligands in neutral carbonyls typically appear around 1850 to 2100 cm<sup>\u22121</sup>, and <b>the more back-donation, the lower the frequency</b>.${c(2)}` },
      { t: 'fig', svg: figIR, cap: '<b>Figure 2.</b> Isoelectronic hexacarbonyls (all 18-electron, d<sup>6</sup> M(CO)<sub>6</sub>): as the metal becomes more negative, it back-donates more and \u03bd(CO) falls by about 340 cm<sup>\u22121</sup> from Mn<sup>+</sup> to Ti<sup>2\u2212</sup> (almost 400 below free CO). The vertical axis starts at 1600, not zero, so the differences are not to scale.' },
      { t: 'tbl', head: ['Change', 'Effect on back-donation', 'Effect on \u03bd(CO)'], rows: [
        ['more negative charge on the complex', 'increases', 'lower'],
        ['more positive charge', 'decreases', 'higher (approaches 2143)'],
        ['replace CO by a strong \u03c3-donor / weak \u03c0-acceptor (NR<sub>3</sub>, PR<sub>3</sub> alkyl, H<sup>\u2212</sup>)', 'increases (metal richer; fewer CO to share)', 'lower'],
        ['replace CO by a better \u03c0 acid (PF<sub>3</sub>)', 'decreases', 'higher'],
        ['terminal \u2192 \u03bc<sub>2</sub>-bridging CO', 'CO bonds to two metals, more \u03c0* occupancy', '1700 to 1860 (lower)'],
        ['\u03bc<sub>3</sub>-bridging CO', 'even more', '1600 to 1730']] },
      { t: 'call', k: 'Key idea', x: 'Low \u03bd(CO) = electron-rich metal = strong back-donation. A shift of 20 to 40 cm<sup>\u22121</sup> is meaningful. Use \u03bd(CO) to compare how well different ligands donate electrons: for Ni(CO)<sub>3</sub>L, the A<sub>1</sub> band moves lower as L donates more (Tolman electronic parameter).' },
      { t: 'h', x: 'Counting IR bands: symmetry in action' },
      { t: 'p', x: `A CO stretching mode appears in the IR only if it changes the dipole moment, which for M(CO)<sub>n</sub> is decided by symmetry. The number of bands reveals the geometry.${c(2)}` },
      { t: 'tbl', head: ['Complex', 'Point group', 'IR-active \u03bd(CO) bands'], rows: [
        ['Cr(CO)<sub>6</sub>', 'O<sub>h</sub>', '1 (T<sub>1u</sub>)'],
        ['Ni(CO)<sub>4</sub>', 'T<sub>d</sub>', '1 (T<sub>2</sub>)'],
        ['Fe(CO)<sub>5</sub>', 'D<sub>3h</sub>', '2 (A<sub>2</sub>\u2033 + E\u2032)'],
        ['<i>cis</i>-M(CO)<sub>2</sub>L<sub>4</sub>', 'C<sub>2v</sub>', '2 (A<sub>1</sub> + B<sub>1</sub>)'],
        ['<i>trans</i>-M(CO)<sub>2</sub>L<sub>4</sub>', 'D<sub>4h</sub>', '1'],
        ['<i>fac</i>-M(CO)<sub>3</sub>L<sub>3</sub>', 'C<sub>3v</sub>', '2 (A<sub>1</sub> + E)'],
        ['<i>mer</i>-M(CO)<sub>3</sub>L<sub>3</sub>', 'C<sub>2v</sub>', '3']] },
      { t: 'p', x: 'The \u201cone band\u201d rule for high-symmetry species follows from the same group-theory reduction you used for orbital SALCs: treat the CO stretches as a basis set, reduce, and see which irreducible representations transform like x, y or z. Here are the two reductions written out. In each, the number in a column is how many C\u2013O bonds stay in place (are unshifted) under that operation.' },
      { t: 'tbl', head: ['Complex', 'Characters of the six or five C\u2013O stretches', 'Reduction', 'IR bands'], rows: [
        ['Cr(CO)<sub>6</sub> (O<sub>h</sub>), classes E, 8C<sub>3</sub>, 6C<sub>2</sub>, 6C<sub>4</sub>, 3C<sub>2</sub>, i, 6S<sub>4</sub>, 8S<sub>6</sub>, 3\u03c3<sub>h</sub>, 6\u03c3<sub>d</sub>', '6, 0, 0, 2, 2, 0, 0, 0, 4, 2', 'A<sub>1g</sub> + E<sub>g</sub> + T<sub>1u</sub>', '1 (only T<sub>1u</sub> transforms like x, y, z)'],
        ['Fe(CO)<sub>5</sub> (D<sub>3h</sub>), classes E, 2C<sub>3</sub>, 3C<sub>2</sub>, \u03c3<sub>h</sub>, 2S<sub>3</sub>, 3\u03c3<sub>v</sub>', '5, 2, 1, 3, 0, 3', '2A<sub>1</sub>\u2032 + E\u2032 + A<sub>2</sub>\u2033', '2 (E\u2032 like x, y and A<sub>2</sub>\u2033 like z; the two A<sub>1</sub>\u2032 are IR inactive)']] },
      { t: 'p', x: 'To see how the D<sub>3h</sub> row works, use the reduction formula from the symmetry unit: n = (1/h) \u03a3 (class size \u00d7 \u03c7<sub>red</sub> \u00d7 \u03c7<sub>irrep</sub>), with h = 12. For A<sub>1</sub>\u2032 (all characters 1): (5 + 2\u00b72 + 3\u00b71 + 3 + 0 + 3\u00b73)/12 = 2. For A<sub>2</sub>\u2033 (1, 1, \u22121, \u22121, \u22121, 1): (5 + 4 \u2212 3 \u2212 3 \u2212 0 + 9)/12 = 1.' },
      { t: 'call', k: 'Watch out', x: 'More bands than expected can come from a mixture of isomers, or from solid-state effects. And do not confuse a low \u03bd(CO) with a <i>weak</i> C\u2013O bond \u201cbecause of CO leaving\u201d: it indicates strong M\u2013C bonding. Also, CO as a strong-field ligand is a \u03c0-acid effect: back-donation lowers the t<sub>2g</sub> level and enlarges \u0394.' }
    ],
    ex: [
      { q: 'Which has the lower \u03bd(CO): [V(CO)<sub>6</sub>]<sup>\u2212</sup> or [Mn(CO)<sub>6</sub>]<sup>+</sup>?', steps: ['Both are isoelectronic with Cr(CO)<sub>6</sub> (d<sup>6</sup>).', 'The anion has more negative charge, so more back-donation.'], a: '[V(CO)<sub>6</sub>]<sup>\u2212</sup> (about 1860 versus about 2090 cm<sup>\u22121</sup>).' },
      { q: 'Compare Ni(CO)<sub>3</sub>(PMe<sub>3</sub>) and Ni(CO)<sub>3</sub>(PF<sub>3</sub>). Which has the higher \u03bd(CO)?', steps: ['PMe<sub>3</sub> is a strong \u03c3 donor and poor \u03c0 acid: makes Ni electron-rich.', 'PF<sub>3</sub> is a strong \u03c0 acid, competing with CO for back-donation.'], a: 'Ni(CO)<sub>3</sub>(PF<sub>3</sub>) (about 2110 cm<sup>\u22121</sup> versus about 2064).' },
      { q: 'An IR spectrum of M(CO)<sub>3</sub>L<sub>3</sub> shows two CO bands. Which isomer is it?', steps: ['fac has C<sub>3v</sub> symmetry: A<sub>1</sub> + E, two bands.', 'mer has C<sub>2v</sub>: three bands.'], a: 'fac.' }
    ],
    mistakes: ['Saying CO is a good \u03c3 donor only. It is a weak \u03c3 donor and a strong \u03c0 acceptor; both matter.', 'Predicting higher \u03bd(CO) for the more electron-rich metal (it is lower).', 'Treating a bridging CO as having a higher frequency than a terminal one.', 'Forgetting that free CO at 2143 cm<sup>\u22121</sup> is the upper reference for all carbonyl complexes in the usual range.'],
    check: [
      { q: 'Why does \u03c0 back-donation lower \u03bd(CO)?', a: 'It puts electrons into the antibonding \u03c0* orbital of CO, weakening and lengthening the C\u2013O bond.' },
      { q: 'How many IR bands do you expect for Fe(CO)<sub>5</sub>?', a: 'Two (D<sub>3h</sub>: A<sub>2</sub>\u2033 + E\u2032).' },
      { q: 'Which has higher \u03bd(CO): terminal or \u03bc<sub>2</sub>-bridging CO?', a: 'Terminal (about 1850\u20132100) is higher than \u03bc<sub>2</sub> (about 1700\u20131860).' }
    ],
    src: [MFT, CR, HA]
  };

  /* ================= 3. Elementary steps ================= */
  const figSteps = F.svg(640, 190, F.defs +
    // OA/RE row
    F.R(14, 14, 170, 34, { f: F.SOFT, r: 7, w: 1.5 }) + F.T(99, 36, 'L\u2099M  (16 e\u207b, d\u2078)', { s: 12, w: 700 }) +
    F.L(190, 24, 280, 24, { w: 2 }).replace('/>', ' marker-end="url(#lar)" style="color:#222"/>') + F.T(236, 18, 'oxidative addition', { s: 10, w: 700 }) + F.T(236, 40, '+ X\u2013Y', { s: 10, f: F.MUT }) +
    F.R(290, 14, 200, 34, { f: F.CARD, r: 7, w: 1.5 }) + F.T(390, 36, 'L\u2099M(X)(Y)  (18 e\u207b, d\u2076)', { s: 12, w: 700 }) +
    F.T(560, 24, 'OS +2, e\u207b +2, CN +2', { s: 11, f: F.MUT }) + F.T(560, 40, 'reverse: reductive elimination', { s: 10, f: F.MUT }) +
    // migratory insertion
    F.R(14, 76, 170, 34, { f: F.SOFT, r: 7, w: 1.5 }) + F.T(99, 98, 'M(CH\u2083)(CO)  (18 e\u207b)', { s: 12, w: 700 }) +
    F.L(190, 86, 280, 86, { w: 2 }).replace('/>', ' marker-end="url(#lar)" style="color:#222"/>') + F.T(236, 80, 'migratory insertion', { s: 10, w: 700 }) + F.T(236, 102, 'CH\u2083 moves to CO', { s: 10, f: F.MUT }) +
    F.R(290, 76, 200, 34, { f: F.CARD, r: 7, w: 1.5 }) + F.T(390, 98, 'M(C(O)CH\u2083)  (16 e\u207b)', { s: 12, w: 700 }) +
    F.T(560, 86, 'OS 0, e\u207b \u22122, CN \u22121', { s: 11, f: F.MUT }) + F.T(560, 102, 'reverse: deinsertion', { s: 10, f: F.MUT }) +
    // beta-H
    F.R(14, 138, 170, 34, { f: F.SOFT, r: 7, w: 1.5 }) + F.T(99, 160, 'M\u2013CH\u2082CH\u2083  (16 e\u207b)', { s: 12, w: 700 }) +
    F.L(190, 148, 280, 148, { w: 2 }).replace('/>', ' marker-end="url(#lar)" style="color:#222"/>') + F.T(236, 142, '\u03b2-hydride elim.', { s: 10, w: 700 }) + F.T(236, 164, 'needs vacant site', { s: 10, f: F.MUT }) +
    F.R(290, 138, 200, 34, { f: F.CARD, r: 7, w: 1.5 }) + F.T(390, 160, 'H\u2013M(\u03b7\u00b2-CH\u2082=CH\u2082)  (18 e\u207b)', { s: 12, w: 700 }) +
    F.T(560, 148, 'OS 0, e\u207b +2, CN +1', { s: 11, f: F.MUT }) + F.T(560, 164, 'reverse: alkene insertion', { s: 10, f: F.MUT }),
    'Three elementary steps with metal electron counts: oxidative addition, migratory insertion and beta-hydride elimination');
  LT['i9.rx'] = {
    title: 'Elementary steps in organometallic reactions',
    lead: 'Every organometallic catalytic cycle is built from a short list of elementary steps, each with a clear electronic requirement. If you can spot the step and know what happens to the oxidation state, the electron count and the coordination number, you can read any mechanism.',
    goals: ['Recognise oxidative addition, reductive elimination, migratory insertion and \u03b2-hydride elimination.', 'Give the change in oxidation state, electron count and coordination number for each.', 'State the conditions that favour each step.', 'Draw a plausible product for a given step.'],
    body: [
      { t: 'p', x: `The count rules from the first lesson give each step a fingerprint.${c(1)}` },
      { t: 'fig', svg: figSteps, cap: '<b>Figure 1.</b> Three elementary steps (each reverse step has the opposite changes). OS = oxidation state, CN = coordination number, e<sup>\u2212</sup> = metal valence-electron count.' },
      { t: 'h', x: 'Summary table' },
      { t: 'tbl', head: ['Step', '\u0394OS', '\u0394e\u207b', '\u0394CN', 'Needs / favoured by'], rows: [
        ['<b>Ligand dissociation</b>', '0', '\u22122', '\u22121', '18 e\u207b complexes, bulky ligands, heat or light'],
        ['<b>Ligand association</b>', '0', '+2', '+1', '16 e\u207b complexes with a vacant site'],
        ['<b>Oxidative addition</b>', '+2', '+2', '+2', 'electron-rich metal (low OS), d<sup>8</sup> or d<sup>10</sup>, a vacant site (16 e\u207b or less); strong donor ligands'],
        ['<b>Reductive elimination</b>', '\u22122', '\u22122', '\u22122', 'high oxidation state, the two groups <i>cis</i>, bulky ligands, \u03c0-acid ligands; product bond is strong'],
        ['<b>Migratory insertion</b> (1,1 of CO; 1,2 of alkene)', '0', '\u22122', '\u22121', 'the migrating group <i>cis</i> to CO or alkene; needs a ligand to fill the vacated site afterwards'],
        ['<b>\u03b2-Hydride elimination</b>', '0', '+2', '+1', 'a \u03b2-hydrogen on the alkyl and a <i>cis</i> vacant site (which the new alkene fills); reverse of alkene insertion']] },
      { t: 'h', x: 'Oxidative addition' },
      { t: 'p', x: `A molecule X\u2013Y adds to the metal and the X\u2013Y bond breaks, so the metal gains two new M\u2013X and M\u2013Y bonds. The formal oxidation state rises by two (the metal is oxidised by two electrons), the d count falls by two and the coordination number rises by two. Typical substrates: H<sub>2</sub>, HX, R\u2013X (especially CH<sub>3</sub>I), C\u2013H bonds, Si\u2013H, O<sub>2</sub>.${c(2)} Vaska\u2019s complex does it with H<sub>2</sub>: trans-IrCl(CO)(PPh<sub>3</sub>)<sub>2</sub> (Ir(I), 16 e\u207b) + H<sub>2</sub> \u2192 IrH<sub>2</sub>Cl(CO)(PPh<sub>3</sub>)<sub>2</sub> (Ir(III), 18 e\u207b).` },
      { t: 'p', x: 'Several pathways exist. Non-polar bonds (H<sub>2</sub>, C\u2013H) add in a <b>concerted</b> way through a three-centre transition state, giving <i>cis</i> products. Polar bonds such as CH<sub>3</sub>\u2013I react by an <b>S<sub>N</sub>2</b> pathway: the metal (a nucleophile) attacks carbon, then iodide coordinates. Radical routes occur with some alkyl halides. Oxidative addition is easier for more electron-rich metals and less hindered substrates, and it is why Rh(I) and Ir(I) with phosphines are such good catalysts.' },
      { t: 'h', x: 'Reductive elimination' },
      { t: 'p', x: `The microscopic reverse: two cis ligands join into a new bond X\u2013Y and leave, the metal is reduced by two units (OS \u22122, d + 2, CN \u22122). It is the product-forming step of most catalytic cycles (C\u2013H, C\u2013C, C\u2013N bonds). It is faster from higher oxidation states, with bulky ligands that crowd the groups together, and when the metal can stabilise the lower oxidation state. Groups that are <i>trans</i> cannot eliminate until they isomerise to <i>cis</i>.${c(2)}` },
      { t: 'h', x: 'Migratory insertion' },
      { t: 'p', x: `A <b>1,1-insertion</b> of CO into an M\u2013alkyl bond: the alkyl group migrates to an adjacent (cis) CO carbon, forming an acyl, M\u2013C(=O)R. The oxidation state does not change. The electron count drops by 2 (an alkyl X ligand and a CO L ligand become one acyl X ligand), so a vacant site appears, which a new ligand (such as CO or PPh<sub>3</sub>) can fill. Isotope labelling shows that the alkyl group moves; the CO does not \u201cinsert\u201d in the sense of moving into the bond.${c(3)} A <b>1,2-insertion</b> of an alkene into an M\u2013H or M\u2013C bond forms a new C\u2013C or C\u2013H bond with the metal now on the other carbon. This is the chain-growth step in polymerisation and the C\u2013H forming step in hydrogenation.` },
      { t: 'h', x: '\u03b2-Hydride elimination' },
      { t: 'p', x: `An alkyl whose \u03b2-carbon bears a hydrogen transfers that H to the metal, giving a metal hydride and a coordinated alkene. The alkyl (1 electron) becomes H (1) plus alkene (2), so the count rises by 2: the vacant site is filled by the new alkene. It needs a <i>vacant cis site</i>, so 18-electron alkyls are stable until a ligand leaves. It is the main decomposition route for metal alkyls (why ethyl and propyl complexes are less stable than methyl or neopentyl, which have no \u03b2-H) and gives alkene products in the Heck reaction and in polymer chain termination.${c(2)}` },
      { t: 'call', k: 'Key idea', x: 'Oxidative addition and reductive elimination change the oxidation state by two; migratory insertion and \u03b2-H elimination do not change it. Electron count: insertion \u22122, \u03b2-H elimination +2. Insertions need <b>cis</b> groups; eliminations need cis vacant sites. A vacant site is the \u201cswitch\u201d that lets these steps run.' },
      { t: 'call', k: 'Watch out', x: 'Do not add 2 to the electron count for insertion. It <i>drops</i> by 2. And do not call a reaction of H<sub>2</sub> with a d<sup>0</sup> metal oxidative addition: there is no electron pair to give (that is \u03c3-bond metathesis).' }
    ],
    ex: [
      { q: 'trans-Pd(PPh<sub>3</sub>)<sub>2</sub> reacts with CH<sub>3</sub>I. What happens to OS, e\u207b count, CN?', steps: ['Pd(0), d<sup>10</sup>, 14 e\u207b (2 PPh<sub>3</sub>): electron-rich, open sites.', 'Oxidative addition gives trans-Pd(CH<sub>3</sub>)I(PPh<sub>3</sub>)<sub>2</sub>.'], a: 'OS 0 \u2192 +2; electrons 14 \u2192 16; CN 2 \u2192 4.' },
      { q: 'Mn(CO)<sub>5</sub>CH<sub>3</sub> + PPh<sub>3</sub> gives Mn(CO)<sub>4</sub>(PPh<sub>3</sub>)(COCH<sub>3</sub>). Describe the steps.', steps: ['Methyl migrates to a cis CO (migratory insertion): Mn(CO)<sub>4</sub>(COCH<sub>3</sub>), 16 e\u207b.', 'PPh<sub>3</sub> fills the vacant site: 18 e\u207b.'], a: 'Migratory insertion, then ligand association. The oxidation state of Mn (+1) never changes.' },
      { q: 'Why does a neopentyl complex M\u2013CH<sub>2</sub>C(CH<sub>3</sub>)<sub>3</sub> resist \u03b2-hydride elimination?', steps: ['\u03b2-carbon is the quaternary C, with no hydrogens.'], a: 'There is no \u03b2-hydrogen to transfer.' }
    ],
    mistakes: ['Saying oxidative addition lowers the oxidation state (it raises it).', 'Thinking migratory insertion changes the oxidation state of the metal.', 'Forgetting the cis requirement for reductive elimination and insertion.', 'Treating \u03b2-H elimination as possible without a vacant site.', 'Giving \u201cCO inserts\u201d a literal meaning: in 1,1 insertion the alkyl moves.'],
    check: [
      { q: 'What are \u0394OS, \u0394e\u207b and \u0394CN for reductive elimination?', a: '\u22122, \u22122, \u22122.' },
      { q: 'What does a d<sup>8</sup> 16-electron complex usually do with H<sub>2</sub>?', a: 'Oxidative addition, giving a d<sup>6</sup> 18-electron dihydride.' },
      { q: 'What two things does \u03b2-hydride elimination require?', a: 'A \u03b2-hydrogen on the alkyl and a vacant coordination site cis to it.' }
    ],
    src: [MFT, CR, HA]
  };

  /* ================= 4. Catalysis ================= */
  const figWil = cycle([['RhCl(PPh\u2083)\u2082', '14 e\u207b, Rh(I)'], ['RhH\u2082Cl(PPh\u2083)\u2082', '16 e\u207b, Rh(III)'], ['RhH\u2082Cl(PPh\u2083)\u2082(alkene)', '18 e\u207b, Rh(III)'], ['RhHCl(alkyl)(PPh\u2083)\u2082', '16 e\u207b, Rh(III)']], ['1 oxidative addition of H\u2082', '2 alkene binds', '3 migratory insertion (alkene into Rh\u2013H)', '4 reductive elimination: alkane'], 'Catalytic cycle for Wilkinson hydrogenation with four steps: oxidative addition of H2, alkene coordination, migratory insertion and reductive elimination');
  const figMon = cycle([['[Rh(CO)\u2082I\u2082]\u207b', '16 e\u207b, Rh(I)'], ['[CH\u2083Rh(CO)\u2082I\u2083]\u207b', '18 e\u207b, Rh(III)'], ['[(CH\u2083CO)Rh(CO)I\u2083]\u207b', '16 e\u207b, Rh(III)'], ['[(CH\u2083CO)Rh(CO)\u2082I\u2083]\u207b', '18 e\u207b, Rh(III)']], ['1 oxidative addition of CH\u2083I (slow)', '2 migratory insertion', '3 CO coordination', '4 reductive elimination: CH\u2083COI'], 'Catalytic cycle for the Monsanto acetic acid process: oxidative addition of methyl iodide, migratory insertion, CO coordination and reductive elimination of acetyl iodide');
  LT['i9.ca'] = {
    title: 'Catalytic cycles',
    lead: 'A catalyst is a molecule that goes round and round: it takes in reactants, makes product through a sequence of elementary steps and is regenerated. To read a cycle, go through it one corner at a time: name the step, count the electrons and check what has changed.',
    goals: ['Read and draw a catalytic cycle from its elementary steps.', 'Explain Wilkinson hydrogenation, hydroformylation, the Monsanto process and Ziegler\u2013Natta polymerisation.', 'Identify the oxidation state and electron count at every stage.', 'Explain why ligand dissociation and a vacant site are essential.'],
    body: [
      { t: 'h', x: 'Rules for any cycle' },
      { t: 'ul', items: [
        'The catalyst must be regenerated exactly. Sum the steps and every intermediate cancels, leaving only substrates and products.',
        'Electron counts alternate between 16 and 18 (sometimes 14). Each 18 e\u207b species must lose a ligand before it can bind the next reagent.',
        'Oxidation states move by two units at a time for addition and elimination; they do not change for insertion or elimination of \u03b2-H.',
        'The slow step controls the rate. Often it is the oxidative addition or a ligand dissociation.'] },
      { t: 'h', x: 'Alkene hydrogenation (Wilkinson\u2019s catalyst)' },
      { t: 'p', x: `RhCl(PPh<sub>3</sub>)<sub>3</sub> (16 e\u207b) loses one PPh<sub>3</sub> to give the active 14-electron RhCl(PPh<sub>3</sub>)<sub>2</sub>. The cycle then runs:${c(1)}` },
      { t: 'fig', svg: figWil, cap: '<b>Figure 1.</b> Hydrogenation cycle. Net reaction: alkene + H<sub>2</sub> \u2192 alkane. The oxidation state alternates Rh(I) \u2192 Rh(III) \u2192 Rh(I). The rate-limiting step in this system is usually the migratory insertion (step 3).' },
      { t: 'p', x: 'Both hydrogens end up on the same face of the alkene (syn addition) because both are delivered from the metal. Bulky or trisubstituted alkenes react more slowly because they bind poorly. Replacing PPh<sub>3</sub> by chiral diphosphines (for example BINAP, DIPAMP) gives enantioselective hydrogenation, the basis of Knowles\u2019 L-DOPA synthesis and the 2001 Nobel Prize (Knowles, Noyori).' },
      { t: 'h', x: 'Hydroformylation (the oxo process)' },
      { t: 'p', x: `Alkene + CO + H<sub>2</sub> \u2192 aldehyde (RCH<sub>2</sub>CH<sub>2</sub>CHO and branched isomer). The catalyst is HCo(CO)<sub>4</sub> (the original) or HRh(CO)(PPh<sub>3</sub>)<sub>3</sub> (milder, more selective). Steps: CO or PPh<sub>3</sub> dissociates, giving a 16-electron hydride; the alkene binds and inserts into M\u2013H giving an alkyl; CO coordinates; the alkyl migrates onto CO (migratory insertion) giving an acyl; H<sub>2</sub> adds oxidatively; reductive elimination releases the aldehyde and regenerates the hydride. The ratio of linear to branched product (n:iso) is controlled by phosphine size: bulkier ligands favour the linear product. Every step is one of the elementary steps in the previous lesson. About 10 million tonnes of aldehydes a year are made this way.${c(2)}` },
      { t: 'h', x: 'The Monsanto acetic acid process' },
      { t: 'p', x: `CH<sub>3</sub>OH + CO \u2192 CH<sub>3</sub>COOH, with [Rh(CO)<sub>2</sub>I<sub>2</sub>]<sup>\u2212</sup> as the catalyst and HI as a co-catalyst (it converts methanol to CH<sub>3</sub>I).${c(2)}` },
      { t: 'fig', svg: figMon, cap: '<b>Figure 2.</b> The Monsanto cycle (net: CH<sub>3</sub>OH + CO \u2192 CH<sub>3</sub>COOH). CH<sub>3</sub>COI is hydrolysed by water to give acetic acid and HI, and HI converts CH<sub>3</sub>OH to CH<sub>3</sub>I. The Cativa process uses an iridium catalyst, in which migratory insertion is the slow step.' },
      { t: 'h', x: 'Ziegler\u2013Natta polymerisation (Cossee\u2013Arlman mechanism)' },
      { t: 'p', x: `A Ti or Zr alkyl with a vacant site binds ethene or propene. The alkene inserts into the M\u2013C bond (1,2 migratory insertion), lengthening the chain by two carbons and moving the chain to the position that the alkene occupied, which regenerates the vacant site. Repeating this thousands of times gives polyethylene or polypropylene. Chain termination happens by \u03b2-hydride elimination or chain transfer to H<sub>2</sub> or monomer. The stereochemistry of propene insertion depends on the catalyst\u2019s symmetry, giving isotactic polypropylene with a chiral catalyst site.${c(3)}` },
      { t: 'call', k: 'Key idea', x: 'A catalytic cycle is just a loop of elementary steps. To analyse one, label each arrow (OA, RE, MI, \u03b2-H, ligand on/off), then at each node write the oxidation state and electron count. If the numbers disagree with the step you chose, the step is wrong.' },
      { t: 'call', k: 'In practice', x: 'The Rh-catalysed asymmetric hydrogenation worked out by William Knowles at Monsanto was used to make L-DOPA, a drug for Parkinson\u2019s disease. The catalytic cycle you just read (oxidative addition of H<sub>2</sub>, alkene coordination, insertion, reductive elimination) is the same sequence, with a chiral ligand choosing one enantiomer.' }
    ],
    ex: [
      { q: 'Write the oxidation state and electron count of each species in the Monsanto cycle starting from [Rh(CO)<sub>2</sub>I<sub>2</sub>]<sup>\u2212</sup>.', steps: ['Rh(I), d<sup>8</sup>: 9 + 4 + 2 + 1 (charge) = 16 e\u207b.', 'Add CH<sub>3</sub>I (OA): Rh(III), 18 e\u207b. CH<sub>3</sub> migrates onto CO: still Rh(III), 16 e\u207b. CO binds: 18 e\u207b. Reductive elimination of CH<sub>3</sub>COI: Rh(I), 16 e\u207b.'], a: 'Cycle: Rh(I) 16 \u2192 Rh(III) 18 \u2192 Rh(III) 16 \u2192 Rh(III) 18 \u2192 Rh(I) 16.' },
      { q: 'Why can RhCl(PPh<sub>3</sub>)<sub>3</sub> not bind an alkene directly?', steps: ['It is a 16-electron square-planar d<sup>8</sup> complex, but the metal is crowded by three bulky PPh<sub>3</sub> groups.'], a: 'Steric crowding; PPh<sub>3</sub> must dissociate first to open a site (and give the 14-electron active species).' },
      { q: 'Name the step that converts the metal alkyl to metal acyl in hydroformylation.', steps: ['The alkyl is cis to a CO ligand and migrates onto it.'], a: 'Migratory (1,1) insertion of CO.' }
    ],
    mistakes: ['Writing a cycle where the catalyst is not regenerated.', 'Showing three or four ligand additions at once to an 18-electron complex.', 'Using the wrong direction for \u03b2-hydride elimination and insertion: the two are microscopic reverses.', 'Forgetting that H<sub>2</sub> addition is an oxidative addition (Rh goes from +1 to +3).', 'Calling the metal in an insertion step \u201coxidised\u201d: the oxidation state is unchanged.'],
    check: [
      { q: 'What is the rate-limiting step of the Monsanto process with Rh?', a: 'Oxidative addition of CH<sub>3</sub>I to [Rh(CO)<sub>2</sub>I<sub>2</sub>]<sup>\u2212</sup>.' },
      { q: 'Which two steps in the hydrogenation cycle change the oxidation state of rhodium?', a: 'Oxidative addition of H<sub>2</sub> (I \u2192 III) and reductive elimination of the alkane (III \u2192 I).' },
      { q: 'What step makes the polymer chain grow in Ziegler\u2013Natta catalysis?', a: '1,2 migratory insertion of the alkene into the metal\u2013alkyl bond.' }
    ],
    src: [MFT, CR, HA, HSH]
  };
})();
