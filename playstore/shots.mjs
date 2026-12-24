/* لقطات اللعبة الخام للمتجر والموقع. الاستخدام:  python3 -m http.server 8412  ثم  node playstore/shots.mjs */
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const OUT = new URL('./raw/', import.meta.url).pathname; fs.mkdirSync(OUT, {recursive:true});
const b = await chromium.launch();
const seen = {ludo:1,snake:1,nut:1,sija:1,seega:1,mn:1,kz:1};
const run = async (name, fn) => {
  const c = await b.newContext({viewport:{width:412,height:846}, deviceScaleFactor:2.5, serviceWorkers:'block'});
  await c.addInitScript(s => { localStorage.aj_ui = JSON.stringify({seen:s}); }, seen);
  const p = await c.newPage(); await p.goto('http://localhost:8412/index.html'); await p.waitForTimeout(900);
  await p.evaluate(fn); await p.waitForTimeout(1500);
  await p.evaluate(() => { aiStop(); document.querySelectorAll('#toast').forEach(t => t.classList.remove('show')); }); await p.waitForTimeout(400);
  await p.screenshot({path:OUT+name+'.png'}); console.log('✔', name); await c.close();
};
const J = [
  ['hub',   () => {}],
  ['ai',    () => { openGameMenu('ludo'); document.querySelector('#aiExtra details').open = true; }],
  ['ludo',  () => { pg.nDice = 2; pg.quick = false; aiFoes = 3; openGameMenu('ludo'); aiStart(); lu.pos = [[6,6,19,-1],[14,30,-1,-1],[31,31,-1,-1],[45,22,-1,-1]]; lu.turn = 0; lu.rolled = true; lu.dice = [{v:5,used:false},{v:3,used:false}]; luPaint(); }],
  ['nut',   () => { openGameMenu('nut'); aiStart(); for(const [r,c] of [[1,1],[0,3],[2,0]]) board[r][c] = null; board[3][1] = board[4][4] = board[3][3] = null; board[2][2] = 'G'; board[2][3] = 'B'; renderBoard(); updateHud(); }],
  ['snake', () => { openGameMenu('snake'); aiStart(); sn.pos = sn.pos.map((_, i) => [37,63,12,88][i]); snPaint(); }],
  ['mino',  () => { openGameMenu('mn'); aiStart(); MN_CHARS.slice(0, 11).forEach(c => mn.out.add(c.i)); mnRender(); }],
  ['seega', () => { openGameMenu('seega'); aiStart(); sgBoard = sgBoard.map((r, i) => r.map((_, j) => i===2 && j===2 ? null : (i*3+j*2)%5<2 ? 'G' : (i+j)%4 ? 'B' : null)); sgPhase = 'move'; sgPlaced = {G:12,B:12}; sgRender(); updateHud(); }],
  ['sija',  () => { openGameMenu('sija'); aiStart(); sjBoard = ['G',null,'B',null,'G',null,'B','B','G'].map((v,i)=>i===8?null:v); sjBoard[3] = 'G'; sjPlaced = {G:3,B:3}; sjPhase = 'move'; sjRender(); updateHud(); }],
  ['daily', () => { openDaily(); }],
  ['kz',    () => { openGameMenu('kz'); aiStart(); }],
  ['wbjn',  () => { openGameMenu('wbjn'); }],
];
await Promise.all([0,1].map(async k => { for(let i=k; i<J.length; i+=2) await run(...J[i]); }));
await b.close();
