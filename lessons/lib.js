/* Resonance lesson library: figure builders shared by every textbook lesson.
   All drawing uses the site's theme variables, so figures follow the palette and dark mode. */
(function () {
  const LT = (window.LT = window.LT || {});
  const INK = 'var(--ink)', MUT = 'var(--mut)', ACC = 'var(--acc)', ACC2 = 'var(--acc2)', CARD = 'var(--card)', LINE = 'var(--line)';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" class="lsvg" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${((o.s || 14) * 1.22).toFixed(1)}" fill="${o.f || INK}" text-anchor="${o.a || 'middle'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.i ? ' font-style="italic"' : ''}>${t}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linecap="round"/>`;
  const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r == null ? 4 : o.r}" fill="${o.f || 'none'}" stroke="${o.c || INK}" stroke-width="${o.w == null ? 1.6 : o.w}"/>`;
  const defs = `<defs><marker id="lar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="currentColor"/></marker></defs>`;

  /* vertical bar chart */
  function bars(vals, labels, o = {}) {
    const w = o.w || 640, h = o.h || 300, pl = 56, pr = 16, pt = 28, pb = 52, W = w - pl - pr, H = h - pt - pb;
    const ymin = o.ymin || 0, ymax = o.ymax || Math.max(...vals) * 1.15, bw = Math.min(54, W / vals.length * 0.62);
    let b = L(pl, pt, pl, pt + H, { c: MUT, w: 1.2 }) + L(pl, pt + H, w - pr, pt + H, { c: MUT, w: 1.2 });
    const ticks = o.ticks || 4;
    for (let i = 0; i <= ticks; i++) {
      const v = ymin + (ymax - ymin) * i / ticks, y = pt + H - H * i / ticks;
      b += L(pl, y, w - pr, y, { c: LINE, w: 1, d: '3 4' }) + T(pl - 8, y + 4, (o.dec != null ? v.toFixed(o.dec) : Math.round(v)), { a: 'end', s: 12, f: MUT });
    }
    vals.forEach((v, i) => {
      const cx = pl + W * (i + 0.5) / vals.length, bh = H * (v - ymin) / (ymax - ymin), hi = (o.hi || []).includes(i);
      b += R(cx - bw / 2, pt + H - bh, bw, bh, { f: hi ? ACC2 : ACC, c: INK, w: 1.3, r: 3 });
      b += T(cx, pt + H - bh - 7, o.vdec != null ? v.toFixed(o.vdec) : o.dec != null ? v.toFixed(o.dec) : v, { s: 13, w: 600 });
      b += T(cx, pt + H + 20, labels[i], { s: 14 });
      if (o.sub) b += T(cx, pt + H + 38, o.sub[i], { s: 12, f: MUT });
    });
    if (o.ylabel) b += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${MUT}" text-anchor="middle">${o.ylabel}</text>`;
    if (o.ref) { const ry = pt + H - H * (o.ref.v - ymin) / (ymax - ymin); b += L(pl, ry, w - pr, ry, { c: INK, w: 1.6, d: '7 4' }) + T(w - pr - 4, ry - 6, o.ref.t, { a: 'end', s: 11, f: INK, i: 1 }); }
    if (ymin > 0) b += T(w - pr, pt - 10, 'axis starts at ' + ymin, { a: 'end', s: 11, f: MUT, i: 1 });
    return svg(w, h, b, o.label || 'Bar chart');
  }

  /* line chart with markers; o.notes = [{i, text, dy}] */
  function line(vals, labels, o = {}) {
    const w = o.w || 640, h = o.h || 320, pl = 62, pr = 20, pt = 30, pb = 50, W = w - pl - pr, H = h - pt - pb;
    const ymin = o.ymin || 0, ymax = o.ymax || Math.max(...vals) * 1.1;
    const X = i => pl + W * (i + 0.5) / vals.length, Y = v => pt + H - H * (v - ymin) / (ymax - ymin);
    let b = L(pl, pt, pl, pt + H, { c: MUT, w: 1.2 }) + L(pl, pt + H, w - pr, pt + H, { c: MUT, w: 1.2 });
    const ticks = o.ticks || 4;
    for (let i = 0; i <= ticks; i++) {
      const v = ymin + (ymax - ymin) * i / ticks;
      b += L(pl, Y(v), w - pr, Y(v), { c: LINE, w: 1, d: '3 4' }) + T(pl - 8, Y(v) + 4, Math.round(v), { a: 'end', s: 12, f: MUT });
    }
    b += `<polyline points="${vals.map((v, i) => X(i) + ',' + Y(v)).join(' ')}" fill="none" stroke="${ACC}" stroke-width="2.4" stroke-linejoin="round"/>`;
    vals.forEach((v, i) => {
      const hi = (o.hi || []).includes(i);
      b += `<circle cx="${X(i)}" cy="${Y(v)}" r="${hi ? 6 : 4.5}" fill="${hi ? ACC2 : CARD}" stroke="${INK}" stroke-width="1.6"/>` + T(X(i), pt + H + 20, labels[i], { s: 14 });
    });
    (o.notes || []).forEach(n => { b += T(X(n.i) + (n.dx || 0), Y(vals[n.i]) + (n.dy || -14), n.text, { s: 13, a: n.a || 'middle', f: INK, w: 600 }); });
    if (o.ylabel) b += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${MUT}" text-anchor="middle">${o.ylabel}</text>`;
    return svg(w, h, b, o.label || 'Line chart');
  }

  /* orbital box diagram. rows: [{lab:'2p', e:[1,1,1]}], e: 0 empty, 1 up, 2 down, 3 up and down; o.up = [] */
  function boxes(rows, o = {}) {
    const bw = 40, gap = 0, rowH = 62, lw = 92, w = o.w || 640, h = 22 + rows.length * rowH;
    let b = defs;
    rows.forEach((r, ri) => {
      const y = 14 + ri * rowH;
      b += T(10, y + 30, r.lab, { a: 'start', s: 17, w: 600 });
      if (r.note) b += T(lw + r.e.length * bw + 16, y + 30, r.note, { a: 'start', s: 13, f: MUT });
      r.e.forEach((e, i) => {
        const x = lw + i * bw;
        b += R(x, y, bw, 44, { f: CARD, r: 2, w: 1.7 });
        const up = (cx) => `<line x1="${cx}" y1="${y + 38}" x2="${cx}" y2="${y + 8}" stroke="${INK}" stroke-width="2.2" marker-end="url(#lar)" style="color:${INK}"/>`;
        const dn = (cx) => `<line x1="${cx}" y1="${y + 6}" x2="${cx}" y2="${y + 36}" stroke="${INK}" stroke-width="2.2" marker-end="url(#lar)" style="color:${INK}"/>`;
        if (e === 1) b += up(x + bw / 2);
        if (e === 2) b += dn(x + bw / 2);
        if (e === 3) b += up(x + bw / 2 - 8) + dn(x + bw / 2 + 8);
      });
    });
    return svg(w, h, b, o.label || 'Orbital box diagram');
  }

  /* orbital shape glyphs, drawn at (x,y) with scale s. Two colours show the sign of the wave function. */
  function lobe(x, y, rx, ry, rot, c) {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${c}" fill-opacity=".55" stroke="${INK}" stroke-width="1.5"/>`;
  }
  function orb(kind, x, y, s = 1) {
    const A = ACC, B = ACC2;
    if (kind === 's') return `<circle cx="${x}" cy="${y}" r="${24 * s}" fill="${A}" fill-opacity=".55" stroke="${INK}" stroke-width="1.5"/>`;
    if (kind === 'px') return lobe(x - 18 * s, y, 18 * s, 9 * s, 0, A) + lobe(x + 18 * s, y, 18 * s, 9 * s, 0, B);
    if (kind === 'py') return lobe(x, y - 18 * s, 9 * s, 18 * s, 0, A) + lobe(x, y + 18 * s, 9 * s, 18 * s, 0, B);
    if (kind === 'pz') return lobe(x, y - 18 * s, 9 * s, 18 * s, 0, A) + lobe(x, y + 18 * s, 9 * s, 18 * s, 0, B);
    if (kind === 'dxy') return lobe(x - 13 * s, y - 13 * s, 16 * s, 7 * s, -45, A) + lobe(x + 13 * s, y + 13 * s, 16 * s, 7 * s, -45, A) + lobe(x + 13 * s, y - 13 * s, 16 * s, 7 * s, 45, B) + lobe(x - 13 * s, y + 13 * s, 16 * s, 7 * s, 45, B);
    if (kind === 'dx2') return lobe(x - 18 * s, y, 18 * s, 7 * s, 0, A) + lobe(x + 18 * s, y, 18 * s, 7 * s, 0, A) + lobe(x, y - 18 * s, 7 * s, 18 * s, 0, B) + lobe(x, y + 18 * s, 7 * s, 18 * s, 0, B);
    if (kind === 'dz2') return `<ellipse cx="${x}" cy="${y}" rx="${22 * s}" ry="${6 * s}" fill="${B}" fill-opacity=".55" stroke="${INK}" stroke-width="1.5"/>` + lobe(x, y - 20 * s, 8 * s, 20 * s, 0, A) + lobe(x, y + 20 * s, 8 * s, 20 * s, 0, A);
    return '';
  }

  /* radial distribution P(r) = r^2 R(r)^2 for hydrogen-like orbitals (r in Bohr radii). Curves are scaled to equal area. */
  const RAD = {
    '1s': r => 2 * Math.exp(-r),
    '2s': r => (1 / (2 * Math.sqrt(2))) * (2 - r) * Math.exp(-r / 2),
    '3s': r => (2 / (81 * Math.sqrt(3))) * (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3),
    '2p': r => (1 / (2 * Math.sqrt(6))) * r * Math.exp(-r / 2),
    '3p': r => (8 / (27 * Math.sqrt(6))) * r * (1 - r / 6) * Math.exp(-r / 3),
    '3d': r => (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3)
  };
  function radial(names, o = {}) {
    const w = o.w || 640, h = o.h || 300, pl = 50, pr = 20, pt = 24, pb = 46, W = w - pl - pr, H = h - pt - pb, rmax = o.rmax || 24, N = 300;
    const cols = o.cols || [ACC, ACC2, INK], dash = o.dash || ['', '8 5', '10 4 2 4'];
    const curves = names.map(n => { const f = RAD[n], ys = []; for (let i = 0; i <= N; i++) { const r = rmax * i / N; ys.push(r * r * f(r) * f(r)); } return ys; });
    const ymax = Math.max(...curves.map(c => Math.max(...c))) * 1.08;
    let b = L(pl, pt, pl, pt + H, { c: MUT, w: 1.2 }) + L(pl, pt + H, w - pr, pt + H, { c: MUT, w: 1.2 });
    for (let r = 0; r <= rmax; r += 4) b += L(pl + W * r / rmax, pt + H, pl + W * r / rmax, pt + H + 5, { c: MUT, w: 1.2 }) + T(pl + W * r / rmax, pt + H + 20, r, { s: 12, f: MUT });
    b += T(pl + W / 2, h - 6, 'distance from the nucleus, r (in units of the Bohr radius)', { s: 13, f: MUT });
    b += `<text transform="translate(14 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${MUT}" text-anchor="middle">probability density, r\u00b2R\u00b2</text>`;
    names.forEach((n, k) => {
      const pts = curves[k].map((v, i) => (pl + W * i / N).toFixed(1) + ',' + (pt + H - H * v / ymax).toFixed(1)).join(' ');
      b += `<polyline points="${pts}" fill="none" stroke="${cols[k % 3]}" stroke-width="2.6"${dash[k % 3] ? ` stroke-dasharray="${dash[k % 3]}"` : ''} stroke-linejoin="round"/>`;
      b += L(w - pr - 120, pt + 12 + k * 20, w - pr - 90, pt + 12 + k * 20, { c: cols[k % 3], w: 2.6, d: dash[k % 3] }) + T(w - pr - 82, pt + 16 + k * 20, n, { a: 'start', s: 14, w: 600 });
    });
    Object.keys(o.nodes || {}).forEach(n => (o.nodes[n]).forEach(r => { b += `<circle cx="${(pl + W * r / rmax).toFixed(1)}" cy="${pt + H}" r="5.5" fill="${CARD}" stroke="${INK}" stroke-width="1.8"/>`; }));
    if (o.nodes) b += T(w - pr - 8, pt + 76, '\u25cb = radial node', { a: 'end', s: 12, f: MUT });
    return svg(w, h, b, o.label || 'Radial probability curves');
  }

  /* simplified periodic table (periods 1-6, groups 1-18, f-block omitted) coloured by block. o.arrows is raw svg drawn on top. */
  function ptable(o = {}) {
    const cs = 30, ox = 34, oy = 26, w = ox + cs * 18 + 76, h = oy + cs * 6 + 76;
    const inP = (p, g) => (p === 1 ? g === 1 || g === 18 : p <= 3 ? g <= 2 || g >= 13 : true);
    const col = g => (g <= 2 ? ACC : g >= 13 ? ACC2 : 'var(--soft)');
    let b = '';
    for (let g = 1; g <= 18; g++) b += T(ox + (g - 1) * cs + cs / 2 - 1, oy - 8, g, { s: 9, f: MUT });
    for (let p = 1; p <= 6; p++) b += T(ox - 9, oy + (p - 1) * cs + cs / 2 + 4, p, { s: 9, f: MUT });
    for (let p = 1; p <= 6; p++) for (let g = 1; g <= 18; g++) if (inP(p, g)) b += R(ox + (g - 1) * cs, oy + (p - 1) * cs, cs - 2, cs - 2, { f: col(g), c: INK, w: 1, r: 2 }).replace('fill="', 'fill-opacity=".5" fill="');
    const ly = oy + cs * 6 + 62;
    [['s block', ACC], ['d block', 'var(--soft)'], ['p block', ACC2]].forEach(([t, c], i) => { b += R(ox + 150 + i * 110, ly - 12, 14, 14, { f: c, r: 2, w: 1.2 }).replace('fill="', 'fill-opacity=".5" fill="') + T(ox + 170 + i * 110, ly, t, { a: 'start', s: 11, f: MUT }); });
    b += T(ox + 9 * cs, oy + 6 * cs + 18, o.caption || '', { s: 13, f: MUT });
    return svg(w, h, defs + b + (o.arrows || ''), o.label || 'Periodic table');
  }


  /* general x-y plot. o: w,h, x:[min,max,step], y:[min,max,step], xl, yl, xf, yf (tick formatters),
     curves:[{f|pts, c, w, d}], fills:[{f, a, b, c, op}], under(X,Y), extra(X,Y) -> svg strings, label */
  function plot(o = {}) {
    const w = o.w || 640, h = o.h || 300, pl = o.pl || 62, pr = o.pr || 22, pt = o.pt || 24, pb = o.pb || 52, W = w - pl - pr, H = h - pt - pb;
    const [x0, x1, xs] = o.x, [y0, y1, ys] = o.y;
    const X = v => pl + W * (v - x0) / (x1 - x0), Y = v => pt + H - H * (v - y0) / (y1 - y0);
    const xf = o.xf || (v => +v.toFixed(6)), yf = o.yf || (v => +v.toFixed(6));
    let b = '';
    if (o.under) b += o.under(X, Y);
    if (!o.nogrid) for (let v = y0; v <= y1 + 1e-9; v += ys) b += L(pl, Y(v), w - pr, Y(v), { c: LINE, w: 1, d: '3 4' });
    b += L(pl, pt, pl, pt + H, { c: MUT, w: 1.3 }) + L(pl, pt + H, w - pr, pt + H, { c: MUT, w: 1.3 });
    for (let v = x0; v <= x1 + 1e-9; v += xs) b += L(X(v), pt + H, X(v), pt + H + 5, { c: MUT, w: 1.2 }) + T(X(v), pt + H + 20, xf(v), { s: 12, f: MUT });
    for (let v = y0; v <= y1 + 1e-9; v += ys) b += T(pl - 8, Y(v) + 4, yf(v), { a: 'end', s: 12, f: MUT });
    if (o.xl) b += T(pl + W / 2, h - 6, o.xl, { s: 13, f: MUT });
    if (o.yl) b += `<text transform="translate(15 ${pt + H / 2}) rotate(-90)" font-size="16" fill="${MUT}" text-anchor="middle">${o.yl}</text>`;
    (o.fills || []).forEach(fl => {
      let d = `M${X(fl.a).toFixed(1)} ${Y(Math.max(y0, 0)).toFixed(1)}`;
      for (let k = 0; k <= 80; k++) { const x = fl.a + (fl.b - fl.a) * k / 80; d += `L${X(x).toFixed(1)} ${Y(fl.f(x)).toFixed(1)}`; }
      d += `L${X(fl.b).toFixed(1)} ${Y(Math.max(y0, 0)).toFixed(1)}Z`;
      b += `<path d="${d}" fill="${fl.c || ACC}" fill-opacity="${fl.op || 0.35}" stroke="none"/>`;
    });
    (o.curves || []).forEach(cv => {
      let pts = cv.pts;
      if (!pts) { pts = []; const N = cv.n || 240; for (let k = 0; k <= N; k++) { const x = x0 + (x1 - x0) * k / N; pts.push([x, cv.f(x)]); } }
      let d = '', pen = false;
      pts.forEach(([x, y]) => { if (!isFinite(y) || y < y0 - 1e-9 || y > y1 + 1e-9) { pen = false; return; } d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true; });
      b += `<path d="${d}" fill="none" stroke="${cv.c || ACC}" stroke-width="${cv.w || 2.6}"${cv.d ? ` stroke-dasharray="${cv.d}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    if (o.extra) b += o.extra(X, Y);
    return svg(w, h, defs + b, o.label || 'Plot');
  }

  window.LF = { svg, T, L, R, defs, bars, line, boxes, orb, lobe, radial, ptable, plot, esc, INK, MUT, ACC, ACC2, CARD, LINE, SOFT: 'var(--soft)' };
  window.LT = LT;
})();
