// Smoke test: opens the site in a headless browser and walks the main screens.
// Usage: node tests/smoke.mjs   (serve the repo first: python3 -m http.server 8000)
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://localhost:8000/';
const PAGE = process.env.PAGE || '';
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? 'ok   ' : 'FAIL ') + m); };
const click = (pg, attr, val) => pg.evaluate(([a, v]) => { const b = document.createElement('button'); b.setAttribute(a, v); document.body.append(b); b.click(); b.remove(); }, [attr, val]);

const browser = await chromium.launch();
for (const [name, vp] of [['desktop', { width: 1100, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp });
  const pg = await ctx.newPage();
  const errs = [], bad = [];
  pg.on('pageerror', e => errs.push(String(e)));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  pg.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE)) bad.push(r.status() + ' ' + r.url()); });
  await pg.goto(BASE + PAGE + '?welcome=0'); await pg.waitForTimeout(2500);
  ok(await pg.locator('h1').first().isVisible(), `${name}: home renders`);
  ok(await pg.locator('.unit').count() > 5, `${name}: unit cards present`);
  await click(pg, 'data-go', 'session'); await pg.waitForTimeout(500);
  ok(/Quick session/.test(await pg.locator('h1').first().innerText()), `${name}: quick session opens`);
  await click(pg, 'data-go', 'weak'); await pg.waitForTimeout(300);
  ok(/Weak spots/.test(await pg.locator('h1').first().innerText()), `${name}: weak spots opens`);
  await click(pg, 'data-go', 'plan'); await pg.waitForTimeout(300);
  ok(/Study plan/.test(await pg.locator('h1').first().innerText()), `${name}: study plan opens`);
  await click(pg, 'data-go', 'notebook'); await pg.waitForTimeout(300);
  ok(/Mistake notebook/.test(await pg.locator('h1').first().innerText()), `${name}: notebook opens`);
  await click(pg, 'data-go', 'daily'); await pg.waitForTimeout(500);
  ok(await pg.locator('h1').count() > 0, `${name}: daily five opens`);
  await pg.click('#srchb'); await pg.keyboard.type('sn2'); await pg.waitForTimeout(300);
  ok(await pg.locator('#srchl li').count() > 0, `${name}: search finds results`);
  await pg.keyboard.press('Escape');
  await pg.goto(BASE + PAGE + '?gate=1&tour=1'); await pg.waitForTimeout(1500);
  ok(await pg.locator('#gate').isVisible() && !(await pg.locator('header').isVisible()), `${name}: start page shows alone`);
  ok(await pg.locator('#gGuest').isVisible(), `${name}: guest button present`);
  await pg.click('#gGuest'); await pg.waitForTimeout(500);
  ok(await pg.locator('#gate').isHidden() && await pg.locator('#tour').count() === 1, `${name}: guest enters and the tour starts`);
  const n = await pg.evaluate(() => window.__tour.n);
  for (let i = 0; i < n - 1; i++) { await pg.click('[data-tn=next]'); await pg.waitForTimeout(80); }
  ok(await pg.locator('[data-tn=quick]').count() === 1, `${name}: tour reaches the last step`);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
  ok(await pg.locator('#tour').count() === 0 && await pg.locator('.welcome').count() === 1, `${name}: tour closes back on home`);
  ok(errs.length === 0, `${name}: no script errors ${errs.slice(0, 2).join(' | ')}`);
  ok(bad.length === 0, `${name}: no missing files ${bad.slice(0, 3).join(' | ')}`);
  await ctx.close();
}
await browser.close();
if (fails.length) { console.log('\n' + fails.length + ' check(s) failed'); process.exit(1); }
console.log('\nAll checks passed');
