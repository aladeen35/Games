// Visual check: stages each tool on a half-cleaned rug and saves close-up screenshots.
// Usage (dev server running): node tools/look.mjs [outDir]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || 'shots/look'; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } }); const errors = [];
p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await p.addInitScript(() => { window.__noAdapt = true; localStorage.setItem('rugempire.settings', JSON.stringify({ first: false, quality: Number(new URLSearchParams(location.search).get('q') || 1) })); });
await p.goto((process.env.URL || 'http://localhost:5173/') + '?debug&q=' + (process.env.Q || 1)); await p.waitForSelector('.menu .btn');
await p.evaluate(() => {
  const { app, G, startJob } = window.__dbg; const s = G.newGame(7); app.state = s;
  for (const id of ['vacuum', 'hose', 'washer', 'softbrush', 'rotary', 'wetvac']) s.tools[id] = 1; s.level = 3;
  const j = s.orders[0]; j.spec.material = 'wool'; j.spec.pattern = 'medallion'; j.spec.w = 1.6; j.spec.h = 2.3; j.price = j.fair; startJob(j);
});
await p.waitForTimeout(800);
await p.addStyleTag({ content: '#toasts,.toasts,.coach{display:none!important}' });
// make the rug half washed: left half wet + soapy + scrubbed, right half still dirty
await p.evaluate(() => {
  const { applyTool, step, TOOLS, activeSession } = window.__dbg, ses = activeSession(), rug = ses.rug, dt = 1 / 30;
  const pass = (tool, o, x0, x1) => { for (let y = 0; y <= rug.spec.h; y += tool.radius * 0.8) for (let x = x0; x <= x1; x += 0.04) { applyTool(rug, tool, x, y, dt, { dx: 1, dy: 0, ...o }); step(rug, dt); } };
  const half = rug.spec.w * 0.55;
  pass(TOOLS.vacuum, {}, 0, rug.spec.w); pass(TOOLS.hose, {}, 0, half); pass(TOOLS.chem, { chem: 'shampoo' }, 0, half);
  pass(TOOLS.rotary, { pressure: 0.6 }, 0, half * 0.6); pass(TOOLS.rotary, { pressure: 0.6 }, 0, half * 0.6);
  for (let y = 0.1; y < rug.spec.h; y += 0.17) for (let x = 0; x < half * 0.45; x += 0.02) applyTool(rug, TOOLS.squeegee, x, y, dt, { dx: 1, dy: 0, pressure: 0.6 });
});
const tools = [['beater', 0.25, 0.3], ['bucket', 0.3, 0.0], ['hose', -0.2, 0.2], ['chem', 0.1, -0.3], ['brush', 0.3, 0.6], ['softbrush', 0.5, -0.5], ['rotary', -0.25, 0.1], ['squeegee', -0.3, 0.7], ['wetvac', 0.0, 0.8], ['comb', 0.4, 0.0], ['vacuum', -1.1, 1.0], ['washer', 0.2, 0.2]];
for (const [id, x, z] of tools) {
  await p.evaluate(([id, x, z]) => {
    const { app } = window.__dbg, sc = app.scene; window.__hold = { id, x, z };
    // keep the tool shown while the render loop runs (the session would otherwise hide it)
    const ses = window.__dbg.activeSession(); ses.paused = true; ses.pt = null;
    for (let k = 0; k < 8; k++) { sc.setTool(id, x + k * 0.01, z, true, 0.01, 0, 0.6, 0.7); if (id === 'bucket' || id === 'hose' || id === 'washer') sc.emit(x + k * 0.01, z, 'water', 4); if (id === 'rotary') sc.emit(x, z, 'foam', 3); if (id === 'beater' || id === 'vacuum') sc.emit(x, z, 'dust', 2); if (id === 'chem') sc.emit(x, z, 'chem', 3); }
  }, [id, x, z]);
  await p.waitForTimeout(350);
  await p.screenshot({ path: `${out}/${id}.png` });
}
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors'); await b.close();
