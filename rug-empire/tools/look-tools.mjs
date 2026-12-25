// Close-up "studio" renders of every tool resting on a rug, for design review.
// Usage (dev server running): node tools/look-tools.mjs <outDir>
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || 'shots/tools'; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 420, height: 420 } }); const errs = [];
p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
await p.addInitScript(() => { window.__noAdapt = true; localStorage.setItem('rugempire.settings', JSON.stringify({ first: false, quality: 2 })); });
await p.goto((process.env.URL || 'http://localhost:5173/') + '?debug'); await p.waitForSelector('.menu .btn');
await p.evaluate(() => { const { app, G, startJob, activeSession } = window.__dbg; const s = G.newGame(5); app.state = s; const j = s.orders[0];
  j.spec = { ...j.spec, pattern: 'geo', material: 'polyester', w: 1.6, h: 2.2, dust: 0.1, soil: 0.1, deep: 0.1, stains: [] }; j.price = j.fair; startJob(j);
  activeSession().paused = true; document.getElementById('ui').style.display = 'none'; });
const views = { beater: [0.55, 0.45, 0.75, 0.3], vacuum: [0.7, 0.6, 1.1, 0.25], bucket: [0.6, 0.45, 0.8, 0.2], hose: [0.6, 0.45, 0.8, 0.18], washer: [0.8, 0.6, 1.1, 0.25],
  chem: [0.45, 0.38, 0.6, 0.22], brush: [0.32, 0.22, 0.32, 0.03], softbrush: [0.32, 0.22, 0.32, 0.03], rotary: [0.9, 0.8, 1.4, 0.35], squeegee: [0.75, 0.6, 1.2, 0.2], wetvac: [0.7, 0.6, 1.1, 0.25], comb: [0.7, 0.55, 1.1, 0.2] };
for (const [id, [cx, cy, cz, ty]] of Object.entries(views)) {
  await p.evaluate(([id, cx, cy, cz, ty]) => { const sc = window.__dbg.app.scene;
    for (let k = 0; k < 6; k++) sc.setTool(id, 0, 0.1, true, 0.004, -0.004, 0.6, 0.7);
    sc.camera.position.set(cx * 0.8, cy, 0.1 + cz); sc.camera.lookAt(0, ty, 0.1); }, [id, cx, cy, cz, ty]);
  await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${id}.png` });
}
console.log(errs.length ? 'ERRORS\n' + errs.join('\n') : 'no console errors'); await b.close();
