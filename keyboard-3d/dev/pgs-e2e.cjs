// خدمات ألعاب Google Play في المتصفح: بلا جسر، ثم بجسر وهمي. الاستعمال: node dev/pgs-e2e.cjs <مجلد الصور> web|mock
const { chromium, sleep, open, type } = require('./lib.cjs'); const [out, mode] = process.argv.slice(2);
const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch(); const errs = []; const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
  const fn = () => { const K = 'mock-pgs'; const log = (x) => localStorage.setItem(K, JSON.stringify([...JSON.parse(localStorage.getItem(K) || '[]'), x])); window.AndroidPGS = { isAuthenticated: () => localStorage.getItem('mock-auth') === '1', signIn: () => log(['signIn']), submitScore: (n) => log(['score', n]), unlock: (i) => log(['unlock', i]), showLeaderboard: () => log(['board']), showAchievements: () => log(['ach']) }; };
  const p = await open(ctx, { errs, init: mode === 'mock' ? { fn } : undefined }); const calls = () => p.evaluate(() => JSON.parse(localStorage.getItem('mock-pgs') || '[]'));
  const round = async () => { await p.evaluate(() => window.__kb.go('setup')); await p.click('.cta .btn'); await type(p, 90); await p.waitForSelector('.result', { timeout: 20000 }); };
  if (mode === 'web') {
    ok(await p.locator('.pgs').count() === 0, 'لا أزرار Play في المتصفح'); await round(); ok(/نقطة/.test(await p.locator('.gain').innerText()), 'النقاط ظاهرة في النتيجة'); await sleep(1200); await p.screenshot({ path: `${out}/pgs-result.png` });
    for (const f of ['about', 'privacy']) { await p.evaluate(() => window.__kb.go('settings')); await p.click(`text=${f === 'about' ? 'عن المطور والمنظومة' : 'سياسة الخصوصية'}`); await p.waitForURL(`**/${f}.html`); await sleep(500); ok(await p.evaluate(() => [...document.images].every((i) => i.naturalWidth > 0)), `${f}: كل الصور تظهر`); if (f === 'privacy') ok(/Play Games Services/.test(await p.innerText('main')), 'سطر Play Games ظاهر'); await p.screenshot({ path: `${out}/pgs-${f}.png` }); await p.click('[data-act=back]'); await p.waitForURL('**/index.html'); await p.waitForFunction('window.__ready'); ok(await p.evaluate(() => document.body.dataset.screen) === 'settings', `${f}: الرجوع يعيد إلى الإعدادات`); }
    await sleep(800); await p.locator('.scroll').evaluate((e) => { e.scrollTop = 1e6; }); await p.screenshot({ path: `${out}/pgs-settings.png` });
  } else {
    const box = await p.locator('.pgs button').evaluateAll((e) => e.map((x) => x.getBoundingClientRect().height)); ok(box.length === 2 && box.every((x) => x >= 44), `زران بارتفاع ${box}`);
    await p.locator('.home').evaluate((e) => { e.scrollTop = 1e6; }); await p.screenshot({ path: `${out}/pgs-home.png` }); await p.click('.pgs button >> nth=0'); await p.click('.pgs button >> nth=1'); ok(JSON.stringify(await calls()) === '[["board"],["ach"]]', 'الزران يفتحان اللوحة والإنجازات');
    await round(); ok((await calls()).length === 2, 'بلا دخول لا يُرسل شيء'); await p.evaluate(() => { localStorage.setItem('mock-auth', '1'); window.__pgsEvent('auth'); }); const c = await calls(); ok(c[2]?.[0] === 'score' && c[2][1] > 0 && c.some((x) => x[1] === 'CgkIhufV0sAEEAIQAQ'), 'بعد الدخول تُرسل النقاط والإنجاز: ' + JSON.stringify(c.slice(2)));
    await p.evaluate(() => window.__pgsEvent('declined')); ok(await p.locator('text=سجّل الدخول إلى Google Play Games').count() === 1, 'تنبيه لطيف عند رفض الدخول');
    await p.setViewportSize({ width: 740, height: 360 }); await p.evaluate(() => window.__kb.go('home')); await sleep(700); await p.screenshot({ path: `${out}/pgs-land.png` });
  }
  ok(errs.length === 0, 'لا أخطاء في console ' + JSON.stringify(errs)); await b.close(); })();
