/* لقطات اللعبة الخام للمتجر (هاتف ولوحي). الاستخدام:  python3 -m http.server 8412  ثم  node playstore/shots.mjs */
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const OUT = new URL('./raw/', import.meta.url).pathname; fs.mkdirSync(OUT, {recursive:true});
const b = await chromium.launch();
const seen = Object.fromEntries(['ludo','snake','nut','sija','seega','mn','kz','domino','hareeg','marfain','solo','gh','gl'].map(g=>[g,1]));
const DEV = {p:{viewport:{width:400,height:740}, deviceScaleFactor:2.5}, t:{viewport:{width:800,height:1080}, deviceScaleFactor:1.6}};
const errs = [];
const run = async (dev, name, fn) => {
  const c = await b.newContext({...DEV[dev], serviceWorkers:'block'});
  await c.addInitScript(s => { localStorage.aj_ui = JSON.stringify({seen:s}); }, seen);
  const p = await c.newPage(); p.on('pageerror', e => errs.push(name+': '+e.message));
  await p.goto('http://localhost:8412/index.html'); await p.waitForTimeout(700);
  await p.evaluate(fn); await p.waitForTimeout(1300);
  await p.evaluate(() => { aiStop(); $('toast').classList.remove('show'); }); await p.waitForTimeout(350);
  await p.screenshot({path:OUT+dev+'-'+name+'.png'}); await c.close();
};
const J = {
  hub: () => { openGameMenu('marfain'); aiFoes = 3; aiStart(); T.m[0].p = 9; T.seq++; goHub(); if(innerWidth<600) $('filters').parentElement.scrollIntoView(); },
  marfain: () => { openGameMenu('marfain'); aiFoes = 3; aiStart(); T.m = [{p:9,b:0,d:3,dry:0},{p:0,b:1,d:4,dry:0},{p:18,b:3,d:2,dry:0},{p:13,b:1,d:1,dry:0}]; T.home = [1]; T.h = {o:1,p:12,d:3}; T.turn = 0; $('tbChain').innerHTML = ''; mrShow = null; tbPaint(); },
  hareeg: () => { openGameMenu('hareeg'); aiFoes = 3; aiStart(); const c = (s,r) => s*13+r;
    T.melds = [{p:1,c:[c(0,9),c(1,9),c(2,9),c(3,9)]},{p:1,c:[c(3,3),c(3,4),c(3,5)]},{p:2,c:[c(1,10),c(1,11),c(1,12)]},{p:2,c:[c(0,6),c(1,6),c(3,6)]},{p:2,c:[c(2,1),c(2,2),c(2,3),c(2,4)]}];
    const used = new Set(T.melds.flatMap(m=>m.c)); T.hands[0] = [c(0,10),c(0,11),c(0,12),c(1,1),c(2,11),c(3,11),c(3,0),c(2,7),c(2,8),c(1,4),c(0,2),c(2,9)+52,c(0,5),c(1,8)].filter(x=>!used.has(x));
    T.hands[1] = T.hands[1].slice(0,7); T.hands[2] = T.hands[2].slice(0,4); T.down = [false,true,true,false]; T.top = 62; T.disc = [c(3,8)]; T.score = [7,12,4,19]; T.turn = 0; T.drew = false; tbPaint(); },
  nut: () => { openGameMenu('nut'); aiStart(); for(const [r,c] of [[1,1],[0,3],[2,0]]) board[r][c] = null; board[3][1] = board[4][4] = board[3][3] = null; board[2][2] = 'G'; board[2][3] = 'B'; renderBoard(); updateHud(); },
  seega: () => { openGameMenu('seega'); aiStart(); sgBoard = sgBoard.map((r,i) => r.map((_,j) => i===2 && j===2 ? null : (i*3+j*2)%5<2 ? 'G' : (i+j)%4 ? 'B' : null)); sgPhase = 'move'; sgPlaced = {G:12,B:12}; sgRender(); updateHud(); },
  sija: () => { openGameMenu('sija'); aiStart(); sjBoard = ['G',null,'B','G','G',null,'B','B',null]; sjPlaced = {G:3,B:3}; sjPhase = 'move'; sjRender(); updateHud(); },
  gl: () => { openGl(2); },
  domino: () => { openGameMenu('domino'); aiFoes = 3; aiStart(); T.first = 0; const me = 0; let n = 0; aiStop(); while(n++<9 && T.phase==='play'){ const v = DO.view(T, T.turn), x = DO.ai(v, T.turn); if(!DO.act(T, T.turn, x)) break; } while(T.turn!==me && T.phase==='play' && n++<20){ const x = DO.ai(DO.view(T, T.turn), T.turn); if(!DO.act(T, T.turn, x)) break; } tbPaint(); },
  gh: () => { OWN.gh.start(); $('ghA').click(); },
  solo: () => { openGameMenu('solo'); OWN.solo.start(); },
  ludo: () => { pg.nDice = 2; pg.quick = false; aiFoes = 3; openGameMenu('ludo'); aiStart(); lu.pos = [[6,6,19,-1],[14,30,-1,-1],[31,31,-1,-1],[45,22,-1,-1]]; lu.turn = 0; lu.rolled = true; lu.dice = [{v:5,used:false},{v:3,used:false}]; luPaint(); },
};
const SITE = ['domino','gh','solo']; // للموقع فقط
const Q = ['p','t'].flatMap(d => Object.keys(J).filter(n => d==='p' || !SITE.includes(n)).map(n => [d,n]));
await Promise.all([0,1,2,3].map(async () => { while(Q.length){ const [d,n] = Q.shift(); await run(d,n,J[n]); } }));
console.log('✔ raw', errs); await b.close(); if(errs.length) process.exit(1);
