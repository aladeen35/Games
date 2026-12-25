// Google Play screenshots: stages real in-game scenes at 1080×1920 and frames them with a caption.
// Usage (dev server running): node tools/store-shots.mjs <lang ar|en> <outDir>
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const lang = process.argv[2] || 'ar', out = process.argv[3] || 'store'; mkdirSync(`${out}/raw-${lang}`, { recursive: true });
const BASE = process.env.URL || 'http://localhost:5173/';
const CAP = {
  ar: ['نظّف بالماكينة الدوّارة والرغوة', 'ادفع الماء المتسخ خارج السجادة', 'كل خطوة تظهر في تقييمك', 'ساوم الزبائن بلهجة الخرطوم', 'صالة عرض لأجمل أعمالك', 'شاهد الغسيل كاملاً تايم لابس'],
  en: ['Scrub with a rotary machine and real foam', 'Push the dirty water off the rug', 'Every choice shows in your score', 'Haggle with customers in Khartoum', 'A showroom for your best rugs', 'Replay every wash as a time-lapse'],
}[lang];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const settings = lang === 'en' ? { first: false, ui: 'en', dlg: 'en', sub: 'off', quality: 1, coach: false } : { first: false, ui: 'ar', dlg: 'ar-SD', sub: 'off', quality: 1, coach: false };
async function newPage() {
  const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  p.on('pageerror', (e) => console.log('pageerror', e.message));
  await p.addInitScript((st) => { window.__noAdapt = true; localStorage.setItem('rugempire.settings', JSON.stringify(st)); }, settings);
  await p.goto(BASE + '?debug'); await p.waitForSelector('.menu .btn');
  await p.addStyleTag({ content: '#toasts,.toasts{display:none!important}' });
  return p;
}
const shot = async (p, n) => { await p.waitForTimeout(700); await p.screenshot({ path: `${out}/raw-${lang}/${n}.png` }); console.log('shot', n); };
// shared staging helpers, run in the page
const STAGE = `(() => {
  const D = window.__dbg, dt = 1 / 30;
  D.pass = (tool, o, x0, x1, y0 = 0, y1 = 9) => { const rug = D.activeSession().rug; for (let y = y0; y <= Math.min(y1, rug.spec.h); y += tool.radius * 0.8) for (let x = x0; x <= x1; x += 0.035) { D.applyTool(rug, tool, x, y, dt, { dx: 1, dy: 0, ...o }); D.step(rug, dt); } };
  D.begin = (pattern, material, seed) => { const s = D.G.newGame(seed); D.app.state = s; for (const id of ['vacuum', 'hose', 'softbrush', 'rotary', 'wetvac']) s.tools[id] = 1; s.level = 3;
    const j = s.orders[0]; j.spec = { ...j.spec, pattern, material, seed, w: 1.7, h: 2.4, dust: 0.7, soil: 0.8, deep: 0.4, stains: [{ type: 'tea', u: 0.65, v: 0.35, r: 0.25, sev: 1 }, { type: 'grease', u: 0.3, v: 0.75, r: 0.2, sev: 0.9 }], unstable: false };
    j.requests = []; j.price = j.fair; D.startJob(j); return D.activeSession(); };
  D.hold = (id, x, z, n = 10, kind) => { const sc = D.app.scene, ses = D.activeSession(); ses.paused = true; ses.pt = null;
    sc.updateMasks(); for (let k = 0; k < n; k++) { sc.setTool(id, x, z + k * 0.004, true, 0, -0.004, 0.6, 0.7); if (kind) sc.emit(x, z, kind, 4); } };
})()`;
// 1: rotary scrubbing the bright geometric rug from the reference video, foam turning brown
let p = await newPage();
await p.evaluate(STAGE);
await p.evaluate(() => { const D = window.__dbg, T = D.TOOLS; D.begin('geo', 'polypropylene', 4242);
  D.pass(T.vacuum, {}, 0, 1.7); D.pass(T.vacuum, {}, 0, 1.7); D.pass(T.vacuum, {}, 0, 1.7); D.pass(T.hose, {}, 0, 1.1); D.pass(T.chem, { chem: 'alkaline' }, 0, 1.1); D.pass(T.rotary, { pressure: 0.7 }, 0, 0.75); D.pass(T.rotary, { pressure: 0.7 }, 0.75, 1.0, 0.8, 2.4);
  D.hold('rotary', 0.12, 0.25, 12, 'foam'); });
await shot(p, 1);
// 2: squeegee pushing the dirty water off the left edge, puddle on the floor
await p.evaluate(() => { const D = window.__dbg, T = D.TOOLS, rug = D.activeSession().rug, dt = 1 / 30;
  D.pass(T.rotary, { pressure: 0.7 }, 0, 1.1); D.pass(T.hose, {}, 0, 1.1);
  for (let y = 0.1; y < 2.4; y += 0.17) for (let x = 1.1; x > -0.3; x -= 0.02) D.applyTool(rug, T.squeegee, x, y, dt, { dx: -1, dy: 0, pressure: 0.7 });
  const sc = D.app.scene; for (const [mx, my, l, dirt] of rug.drain) sc.addPuddle(mx - 0.85, my - 1.2, l * 3, dirt); rug.drain.length = 0; sc.updateMasks();
  const ses = D.activeSession(); ses.paused = true; ses.pt = null; for (let k = 0; k < 10; k++) sc.setTool('squeegee', 0.35 - k * 0.01, 0.3, true, -0.01, 0, 0, 0.7); });
await shot(p, 2);
// 3: finish the wash properly, dry, and show the result card
await p.evaluate(() => { const D = window.__dbg, T = D.TOOLS, rug = D.activeSession().rug;
  D.pass(T.chem, { chem: 'oxy' }, 1.0, 1.7); D.pass(T.hose, {}, 1.0, 1.7); D.pass(T.rotary, { pressure: 0.7 }, 1.0, 1.7); D.pass(T.rotary, { pressure: 0.7 }, 0, 1.7); D.pass(T.hose, {}, 0, 1.7);
  for (let k = 0; k < 3; k++) D.pass(T.wetvac, { pressure: 0.8 }, 0, 1.7); D.pass(T.comb, {}, 0, 1.7); D.app.scene.updateMasks(); D.activeSession().paused = false; D.app.scene.setTool(null); });
await p.locator('.icon-btn.go').click(); await p.waitForTimeout(300); await p.locator('.method').first().click();
await p.waitForSelector('.result', { timeout: 60000 }); await shot(p, 3);
await p.close();
// 4: a customer haggling over an order
p = await newPage(); await p.evaluate(STAGE);
await p.evaluate(() => { const D = window.__dbg, s = D.G.newGame(77); D.app.state = s; s.rep.household = 30; D.G.endDay(s); D.app.showHub('orders'); });
await p.locator('.card.order').nth(1).click(); await p.waitForTimeout(300);
await p.evaluate(() => { const r = document.querySelector('.modal input[type=range]'); r.value = Number(r.max) * 0.92; r.dispatchEvent(new Event('input')); });
await p.locator('.modal .row .btn').nth(2).click(); await p.waitForTimeout(400);
if (!(await p.locator('.modal .speech').count())) { await p.locator('.card.order').first().click(); }
await shot(p, 4); await p.close();
// 5 + 6: showroom with finished rugs, then a time-lapse replay
p = await newPage();
await p.evaluate(() => {
  const D = window.__dbg, gif = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';
  const mk = (id, seed, pattern, material, stars, total) => ({ id, seed, spec: { seed, sizeKey: 'medium', w: 1.6, h: 2.3, material, pattern, dust: 0.6, soil: 0.6, deep: 0.3, stains: [{ type: 'tea', u: 0.5, v: 0.5, r: 0.2, sev: 0.9 }], unstable: false },
    pattern, material, sizeCm: { w: 160, h: 230 }, ownership: 'customer', before: gif, after: gif, score: { total, stars, clean: 29, safety: 20, coverage: 14, time: 9, resources: 9, instr: 10, site: 4 },
    stats: { minutes: 5.1, waterL: 22 }, customer: { g: 'f', name: 3, arch: 'collector' }, completedAt: { gameDay: 9, season: 'cool', gregorian: '2027-01-25', hijri: { y: 1448, m: 8, d: 17 } }, status: 'gallery' });
  localStorage.setItem('rugempire.gallery', JSON.stringify([mk('r1', 11, 'medallion', 'wool', 5, 97), mk('r2', 12, 'kilim', 'wool', 4, 88), mk('r3', 13, 'geo', 'polypropylene', 5, 96), mk('r4', 14, 'prayer', 'handwoven', 4, 90), mk('r5', 15, 'floral', 'polyester', 3, 78), mk('r6', 16, 'bursh', 'cotton', 4, 86)]));
  const ev = [], T = D.TOOLS, tl = { dry: { ...T.beater, id: 'beater' }, spray: { ...T.hose, id: 'hose' }, chem: { ...T.chem, id: 'chem' }, brush: { ...T.brush, id: 'brush' }, rotary: { ...T.rotary, id: 'rotary' }, extract: { ...T.squeegee, id: 'squeegee' }, groom: { ...T.comb, id: 'comb' } };
  const pass = (slot, n = 1) => { ev.push({ slot }); for (let k = 0; k < n; k++) for (let y = 0; y <= 230; y += 15) for (let x = 0; x <= 160; x += 4) ev.push([k % 2 ? 160 - x : x, y]); };
  pass('dry'); pass('spray'); pass('chem'); pass('rotary', 2); pass('spray'); pass('extract', 2); pass('groom');
  for (const id of ['r1', 'r3']) localStorage.setItem('rugempire.replay.' + id, JSON.stringify({ tools: tl, ev, dry: { method: 'sun', temp: 1.2, humid: 0.2, hours: 4 } }));
});
await p.reload(); await p.waitForSelector('.menu .btn'); await p.addStyleTag({ content: '#toasts,.toasts{display:none!important}' });
await p.locator('.menu .btn.ghost').first().click(); await p.waitForSelector('.gcard');
await p.locator('.gcard').first().click(); await p.addStyleTag({ content: '.show-card .ba{display:none!important}' }); await p.waitForTimeout(2500); await shot(p, 5);
await p.locator('.show-card .btn').first().click(); await p.waitForTimeout(16000); await shot(p, 6);
await p.close();
// frame each raw shot: caption on a brand background, screenshot in a rounded phone-like card
const font = (w) => readFileSync(new URL(`../www/fonts/cairo-arabic-${w}-normal.woff2`, import.meta.url)).toString('base64');
const fontL = (w) => readFileSync(new URL(`../www/fonts/cairo-latin-${w}-normal.woff2`, import.meta.url)).toString('base64');
const fp = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (let i = 1; i <= 6; i++) {
  const img = readFileSync(`${out}/raw-${lang}/${i}.png`).toString('base64');
  await fp.setContent(`<!doctype html><html dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><style>
  @font-face{font-family:C;font-weight:900;src:url(data:font/woff2;base64,${font(900)})}
  @font-face{font-family:C;font-weight:900;src:url(data:font/woff2;base64,${fontL(900)});unicode-range:U+0000-00FF}
  body{margin:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 0%,#2b4590,#14234b 60%,#0b1430);font-family:C,sans-serif;overflow:hidden;position:relative}
  .cap{position:absolute;top:70px;left:60px;right:60px;text-align:center;color:#fff;font-weight:900;font-size:${lang === 'ar' ? 76 : 66}px;line-height:1.25;text-shadow:0 4px 18px #0008}
  .cap b{color:#f3c64f}
  .band{position:absolute;top:300px;left:0;right:0;height:10px;background:repeating-linear-gradient(90deg,#c62828 0 60px,#f9c22e 60px 120px,#1e5aa8 120px 180px,#2e8b57 180px 240px,#f57c00 240px 300px);opacity:.9}
  img{position:absolute;top:360px;left:50%;transform:translateX(-50%);width:880px;border-radius:48px;box-shadow:0 30px 80px #000c;border:10px solid #0b1430}
  </style></head><body><div class="cap">${CAP[i - 1]}</div><div class="band"></div><img src="data:image/png;base64,${img}"></body></html>`);
  await fp.waitForTimeout(300); await fp.screenshot({ path: `${out}/screenshot-${lang}-${i}.png` });
}
await b.close();
