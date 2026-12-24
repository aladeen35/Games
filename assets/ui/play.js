"use strict";
/* =====================================================================
   إضافات 2.1 — الأصوات، الإحساس، حفظ المباراة، ليدو السريع، الشرح،
   المستوى الرابع، تحدي اليوم، والتفاعلات الجاهزة أونلاين
===================================================================== */

/* ---------- الأصوات: مولّدة بالكود، لكل لعبة خامتها ---------- */
const SND = (() => {
  let noise = null;
  const on = () => { const c = ctx(); return c && sfxOn ? c : null; };
  const env = (c, t, vol, dur, a = .004) => {
    const g = c.createGain(); g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t+a); g.gain.exponentialRampToValueAtTime(.0001, t+dur);
    g.connect(c.destination); return g;
  };
  const hiss = (c, t, type, f, q, vol, dur, f2) => {
    if(!noise){ noise = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1; }
    const s = c.createBufferSource(); s.buffer = noise;
    const b = c.createBiquadFilter(); b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t);
    if(f2) b.frequency.exponentialRampToValueAtTime(f2, t+dur);
    s.connect(b).connect(env(c, t, vol, dur)); s.start(t, Math.random()*.5, dur+.05);
  };
  const tone = (c, t, type, f, vol, dur, f2) => {
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t);
    if(f2) o.frequency.exponentialRampToValueAtTime(f2, t+dur);
    o.connect(env(c, t, vol, dur)); o.start(t); o.stop(t+dur+.05);
  };
  const vary = () => .92 + Math.random()*.16;
  const clack = (c, t, v) => { const k = vary(); hiss(c, t, 'bandpass', 1300*k, 2.5, .5*v, .05); tone(c, t, 'sine', 240*k, .4*v, .09, 150*k); };
  const S = {
    wood : () => { const c = on(); if(c) clack(c, c.currentTime, 1); },
    stone: () => { const c = on(); if(!c) return; const t = c.currentTime, k = vary(); hiss(c, t, 'bandpass', 2600*k, 4, .5, .045); tone(c, t, 'triangle', 420*k, .22, .06, 300*k); },
    card : () => { const c = on(); if(c) hiss(c, c.currentTime, 'highpass', 1800, .7, .22, .13, 5200); },
    dice : () => { const c = on(); if(!c) return; let t = c.currentTime+.05, gap = .05; for(let i=0;i<9;i++){ clack(c, t, .75-i*.06); t += gap; gap *= 1.24; } },
    hit  : () => { const c = on(); if(!c) return; const t = c.currentTime; hiss(c, t, 'lowpass', 900, 1, .7, .16); tone(c, t, 'sine', 170, .7, .24, 55); tone(c, t+.05, 'square', 620, .07, .13, 210); },
    ladder:() => { const c = on(); if(c) [392,440,523,587,659,784].forEach((f,i)=>tone(c, c.currentTime+i*.075, 'triangle', f, .22, .16)); },
    snake: () => { const c = on(); if(!c) return; const t = c.currentTime; hiss(c, t, 'highpass', 4200, 1, .2, .5); tone(c, t+.05, 'sawtooth', 520, .1, .6, 95); },
    home : () => { const c = on(); if(c) [659,988].forEach((f,i)=>tone(c, c.currentTime+i*.11, 'sine', f, .28, .32)); },
    alert: () => { const c = on(); if(c) [880,660,880].forEach((f,i)=>tone(c, c.currentTime+i*.12, 'square', f, .1, .1)); },
    pop  : () => { const c = on(); if(c) tone(c, c.currentTime, 'sine', 480, .22, .11, 860); },
    win  : () => { const c = on(); if(!c) return; const t = c.currentTime;
      [523,659,784,1047,784,1047].forEach((f,i)=>tone(c, t+i*.13, 'triangle', f, .26, .3));
      [0,.26,.39,.65,.78].forEach((d,i)=> i%2 ? drumTak(c, t+d) : drumDum(c, t+d)); },
  };
  return S;
})();
const moveSnd = () => currentGame==='seega' ? SND.stone() : currentGame==='kz' ? SND.card() : SND.wood();
const _sndMove = sndMoveFor;  sndMoveFor = c => currentGame==='nut' ? _sndMove(c) : moveSnd();
const _sndDeath = sndDeath;
sndDeath = () => { if(currentGame==='kz') return SND.alert(); currentGame==='nut' ? _sndDeath() : SND.hit(); fxHit(); };

/* ---------- الإحساس: اهتزاز وارتجاج واحتفال ---------- */
prefs.vib = prefs.vib !== false;
const vib = p => { if(prefs.vib) try{ navigator.vibrate && navigator.vibrate(p); }catch(e){} };
const BOARDS = {gameScreen:'#boardWrap', luPlayScreen:'.luWrap', snPlayScreen:'.snWrap', dailyScreen:'#dBoard'};
function fxHit(){
  vib([25, 30, 45]);
  const el = document.querySelector(BOARDS[currentScreenId()] || '#none');
  if(!el || REDUCED) return;
  el.classList.remove('fxHit'); void el.offsetWidth; el.classList.add('fxHit');
}
function confetti(){
  if(REDUCED) return;
  const cv = document.createElement('canvas'); cv.id = 'conf'; document.body.appendChild(cv);
  const W = cv.width = innerWidth, H = cv.height = innerHeight, x = cv.getContext('2d');
  const col = ['#f3b33e','#ffffff','#d5262f','#12805a','#7db5f0'];
  const P = Array.from({length:110}, (_, i) => ({x:W/2+(Math.random()-.5)*W*.3, y:H*.42, vx:(Math.random()-.5)*W*.028, vy:-H*(.008+Math.random()*.016), r:Math.random()*6, w:5+Math.random()*6, c:col[i%5]}));
  const t0 = performance.now(); let last = t0;
  (function f(t){
    const k = Math.min(2.5, (t-last)/16.7); last = t; x.clearRect(0,0,W,H);
    x.globalAlpha = Math.max(0, Math.min(1, (2300-(t-t0))/600));
    P.forEach(p => { p.vy += H*.00034*k; p.vx *= .985; p.x += p.vx*k; p.y += p.vy*k; p.r += .14*k;
      x.save(); x.translate(p.x,p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w/2, -p.w/3*Math.cos(p.r), p.w, p.w*.66*Math.cos(p.r)); x.restore(); });
    t-t0 < 2300 ? requestAnimationFrame(f) : cv.remove();
  })(t0);
}
function celebrate(won){ if(won){ confetti(); vib([40,50,40,50,120]); SND.win(); } else vib(140); }
sndWin = () => {};                               // الاحتفال الموحّد يتولى صوت الفوز
{ const f = endRound;  endRound = function(w,a,b){ clearSave(); f(w,a,b); setTimeout(()=>celebrate(mode==='local' || w===myColor), 460); }; }
{ const f = mnFinish;  mnFinish = function(w,m,q){ clearSave(); f(w,m,q); celebrate(w); }; }
{ const f = kzFinish;  kzFinish = function(){ f(); celebrate(kz.totals[kz.myIdx]===Math.max(...kz.totals)); }; }
{ const f = wbFinish;  wbFinish = function(){ f(); celebrate(true); }; }
{ const f = pgFinish;  pgFinish = function(){ if(pg.phase==='end') return; const st = pg.game==='ludo' ? lu : sn; clearSave(); f(); celebrate((!pg.online && !pg.ai) || st.done[0]===pg.myIdx); }; }

/* ---------- مستوى رابع «عادي»: نصف قراراته سهلة ونصفها متوسطة ---------- */
const mixed = f => function(...a){
  if(AI_LEVEL !== 1.5) return f.apply(this, a);
  AI_LEVEL = Math.random() < .5 ? 1 : 2;
  try{ return f.apply(this, a); } finally { AI_LEVEL = 1.5; }
};
naBestTurn = mixed(naBestTurn); saBest = mixed(saBest); sgBestPlace = mixed(sgBestPlace); sgBestMove = mixed(sgBestMove);
luAiPick = mixed(luAiPick); kzAiPass = mixed(kzAiPass); mnAIBestQuestion = mixed(mnAIBestQuestion);

/* ---------- ليدو السريع ورحمة الستة ---------- */
pg.quick = !!prefs.quick; pg.mercy = prefs.mercy !== false;
{ const f = luNewState;
  luNewState = (players, n) => {
    const st = f(players, n);
    st.quick = pg.quick; st.mercy = pg.mercy; st.dry = players.map(()=>0);
    if(st.quick) st.pos.forEach(a => { a[2] = a[3] = LU_GOAL; });
    return st;
  }; }
{ const f = luApply;
  luApply = (st, mv) => {
    const fx = f(st, mv);
    if(st.quick && st.done.length===1){           // أول فائز ينهيها، والبقية بترتيب تقدمهم
      const sc = a => a.reduce((x,y)=>x+Math.max(0,y), 0);
      st.pos.map((a,i)=>i).filter(i=>i!==st.done[0]).sort((a,b)=>sc(st.pos[b])-sc(st.pos[a])).forEach(i=>st.done.push(i));
    }
    return fx;
  }; }
/* لا حجر له على المسار، ومرّت ثلاثة أدوار بلا ستة: الرمية التالية فيها ستة */
function luMercy(st){
  if(!st.mercy || !st.dry) return;
  const pi = st.turn;
  if(st.pos[pi].some(p => p>=0 && p<LU_GOAL) || st.dice.some(d => d.v===6)){ st.dry[pi] = 0; return; }
  if(++st.dry[pi] > 3){ st.dice[0].v = 6; st.dry[pi] = 0; }
}
function ludoOpts(box, redraw){
  const mk = (title, vals, cur, fmt, pick) => {
    const p = document.createElement('p'); p.className = 'optP'; p.textContent = title;
    const c = document.createElement('div'); c.className = 'wbChips'; box.append(p, c); wbChips(c, vals, cur, fmt, pick);
  };
  mk('طول المباراة:', [false,true], pg.quick, v=>v?'سريعة — كلبان':'كاملة — 4 كلاب', v=>{ pg.quick = prefs.quick = v; keep('aj_ui', prefs); redraw(); });
  mk('بعد 3 أدوار بلا ستة:', [true,false], pg.mercy, v=>v?'تجيك الستة':'لا مساعدة', v=>{ pg.mercy = prefs.mercy = v; keep('aj_ui', prefs); redraw(); });
}
const LVL = [1,1.5,2,3];
{ const f = aiRenderLevel;
  aiRenderLevel = () => {
    f();
    wbChips($('aiLevelChips'), LVL, AI_LEVEL, v=>AI_NAMES[v], v=>{ aiSetLevel(v); aiRenderLevel(); });
    if(currentGame!=='ludo') return;
    const ex = $('aiExtra'), open = ex.dataset.open==='1';
    ludoOpts(ex, aiRenderLevel);
    const d = document.createElement('details'); d.open = open; d.ontoggle = () => ex.dataset.open = d.open ? '1' : '';
    d.innerHTML = '<summary><b>خيارات المباراة</b><span>'+[aiFoes===1?'خصم واحد':aiFoes+' خصوم', pg.nDice===1?'زهر واحد':pg.nDice+' زهرات', pg.quick?'سريعة':'كاملة'].join(' · ')+'</span></summary>';
    d.append(...ex.childNodes); ex.append(d);
  }; }
const optsIn = (host, redraw) => {
  let b = host.querySelector('.ludoMore'); if(!b){ b = document.createElement('div'); b.className = 'ludoMore'; host.append(b); }
  b.innerHTML = ''; ludoOpts(b, redraw);
};
{ const f = pgRenderSetup; pgRenderSetup = () => { f(); if(pg.game==='ludo') optsIn($('pgDiceOpt'), pgRenderSetup); }; }
{ const f = pgRenderLobby; pgRenderLobby = () => { f(); if(pg.game==='ludo' && pg.isHost) optsIn($('pgDiceOpt2'), pgRenderLobby); }; }
{ const f = pgBeginFromState;
  pgBeginFromState = st => {
    document.querySelector('.luBoard').classList.toggle('quick', !!st.quick);
    f(st);
    if(st.quick && !resuming) toast('ليدو سريع: كلبان لكل لاعب، وأول فائز ينهيها');
  }; }

/* ---------- حفظ المباراة واستكمالها (على الجهاز، وليس أونلاين) ---------- */
let saved = null, resuming = false, lastSnap = '';
try{ saved = JSON.parse(localStorage.getItem('aj_save')||'null'); }catch(e){}
if(saved && (!GAMES[saved.g] || !saved.s)) saved = null;
const cp = o => JSON.parse(JSON.stringify(o));
function clearSave(){ if(saved && saved.g===currentGame && gameKind()!=='online' && gameKind()!=='bt'){ saved = null; lastSnap = ''; try{ localStorage.removeItem('aj_save'); }catch(e){} } }
function snapshot(){
  const g = currentGame, id = currentScreenId();
  if(id==='gameScreen'){
    if(mode==='online' || gameOver || animating || (mode==='ai' && turn===AI_SIDE)) return null;
    const s = g==='nut' ? {board, chainPiece, chainDir, lastMove} : g==='sija' ? {sjBoard, sjPhase, sjPlaced}
      : {sgBoard, sgPhase, sgPlaced, sgPlaceLeft, sgChain};
    return {g, ai:mode==='ai', turn, shapes:shapeSel, s};
  }
  if(id==='luPlayScreen' || id==='snPlayScreen'){
    const L = id==='luPlayScreen', st = L ? lu : sn;
    if(pg.online || pg.phase!=='play' || !st || st.done.length>=st.pos.length-1) return null;
    if(L ? (luBusy || (st.rolled && luTurnOver(st))) : (snBusy || (st.rolled && !st.again))) return null;
    return {g, ai:pg.ai, pg:{players:pg.players, myIdx:pg.myIdx}, s:st};
  }
  if(id==='mnPlayScreen'){
    if(!mn.vsAI || mn.phase!=='play' || !(mn.myTurn || mn.pendingQ)) return null;
    return {g, ai:true, s:{a:mn.mySecret, b:mn.oppSecret, out:[...mn.out], asked:[...mn.asked], q:mn.myQ, log:mn.log, c:mn.aiCands.map(x=>x.i), k:[...mn.aiAsked], p:mn.pendingQ}, ms:0};
  }
  return null;
}
function autosave(){
  if(!isPlay(currentScreenId())) return;
  const n = snapshot(); if(!n) return;
  n.lvl = AI_LEVEL;
  const j = JSON.stringify(n); if(j===lastSnap) return;
  lastSnap = j; saved = JSON.parse(j); if(n.g==='mn') saved.ms = Date.now()-mn.t0;
  keep('aj_save', saved);
}
setInterval(autosave, 700);
document.addEventListener('visibilitychange', () => { if(document.hidden) autosave(); });
addEventListener('pagehide', autosave);
function resumeSaved(){
  const v = cp(saved), g = v.g, s = v.s;
  resuming = true;
  try{
    openGameMenu(g); aiStop(); if(v.ai) aiSetLevel(v.lvl||2);
    if(g==='ludo' || g==='snake'){
      pgLeaveAll(); pg.game = g; pg.online = false; pg.isHost = true; pg.ai = !!v.ai;
      pg.players = v.pg.players; pg.myIdx = v.pg.myIdx; pg.count = pg.players.length;
      pgBeginFromState(s);
    } else if(g==='mn'){
      mn.online = false; mn.vsAI = true; mn.isHost = true; mnDestroyPeer();
      mn.mySecret = s.a; mn.oppSecret = s.b; mnOppName = 'الجهاز • '+AI_NAMES[AI_LEVEL];
      mnBegin(true);
      mn.out = new Set(s.out); mn.asked = new Set(s.asked); mn.myQ = s.q; mn.log = s.log; mn.t0 = Date.now()-(v.ms||0);
      mn.aiCands = s.c.map(mnChar); mn.aiAsked = new Set(s.k);
      if(s.p){ mn.myTurn = false; mnShowAnswer(s.p); }
      mnRender();
    } else {
      destroyPeer(); aiBusy = false; mode = v.ai ? 'ai' : 'local'; myColor = v.ai ? 'G' : null; oppName = v.ai ? 'الجهاز' : '';
      shapeSel = v.shapes; showScreen('gameScreen'); setupBoardForGame(); newRoundForGame();
      turn = v.turn;
      if(g==='nut'){ ({board, chainPiece, chainDir, lastMove} = s); selected = chainPiece; renderBoard(); }
      else if(g==='sija'){ ({sjBoard, sjPhase, sjPlaced} = s); sjRender(); }
      else { ({sgBoard, sgPhase, sgPlaced, sgPlaceLeft, sgChain} = s); sgSel = sgChain; sgRender(); }
      updateHud(); startMusic();
    }
  } finally { resuming = false; }
}
{ const f = recordPlay; recordPlay = () => { if(!resuming) f(); }; }
{ const f = showConfirm;
  showConfirm = (t, m, y, fn) => {
    if(isPlay(currentScreenId()) && fn && ['local','ai','own'].includes(gameKind())){ autosave();
      if(saved && saved.g===currentGame){ t = 'الخروج من المباراة؟'; m = 'مباراتك محفوظة، وتلقاها في الرئيسية متى ما رجعت.'; y = 'نعم، اخرج'; } }
    f(t, m, y, fn);
  }; }
{ const f = paintHub;
  paintHub = () => {
    f(); paintDailyBtn();
    if(!saved) return;
    $('lcImg').src = GAMES[saved.g].logo; $('lcName').textContent = GAMES[saved.g].name;
    $('lcTop').textContent = 'مباراة لم تكتمل'; $('lcSub').textContent = saved.ai ? 'ضد الجهاز · '+AI_NAMES[saved.lvl||2] : UI_GAMES[saved.g].max===1 ? 'لاعب واحد' : 'على نفس الجهاز';
    $('lcCta').textContent = 'كمّلها'; $('lastCard').onclick = resumeSaved;
  }; }

/* ---------- الشرح أول مرة ---------- */
const COACH = {
  ludo:[['#luRollBtn','ارمِ الزهر من هنا. تحتاج <b>ستة</b> ليخرج كلبك من البيت.'],['.luWrap','الكلب الذي يقدر يتحرك <b>يلمع</b>. اضغطه وسيمشي بعدد الزهر.'],['#luPlayers','وصّل كلابك للنص قبل غيرك. لو وقفت على كلب خصمك <b>يرجع بيته</b>.']],
  snake:[['#snRollBtn','ارمِ الزهر وحجرك يمشي وحده.'],['.snWrap','<b>السلّم</b> يرفعك و<b>الثعبان</b> ينزلك.'],['#snPlayers','أول واحد يصل <b>100</b> بالضبط يفوز.']],
  nut:[['#boardWrap','اضغط كلبك، ثم المربع الفاضي الجنبو.'],['#boardWrap','لو وراء كلب خصمك مربع فاضي، <b>نُط فوقه وكُله</b>. وواصل النط لو تقدر.'],['#hud','كُل كلاب خصمك كلها، أو احبسه بلا حركة.']],
  sija:[['#boardWrap','كل لاعب ينزّل <b>3 قطع</b>، قطعة كل دور.'],['#boardWrap','بعدها حرّك قطعك مربعاً واحداً في أي اتجاه.'],['#turnBanner','من يصفّ <b>ثلاثة على خط</b> يفوز.']],
  seega:[['#boardWrap','في البداية ينزّل كل لاعب <b>قطعتين كل دور</b>، والنص يبقى فاضي.'],['#boardWrap','بعدها حرّك قطعك. <b>احصر</b> قطعة خصمك بين قطعتين لك وستأكلها.'],['#hud','من يخسر قطعه أولاً يخسر.']],
  mn:[['.mnSecret','هذه <b>شخصيتك السرية</b>. خصمك يحاول يعرفها.'],['#mnAskBtn','اسأل سؤال نعم أو لا، ثم <b>اخفِ بيدك</b> البطاقات التي لا تنطبق.'],['#mnGuessBtn','لمّا تتأكد خمّن. لكن <b>التخمين الغلط خسارة</b>!']],
  kz:[['#kzHand','عندك 4 بطاقات. في دورك <b>اضغط بطاقة لتمررها</b> للبعدك.'],['#kzOpps','اجمع <b>4 متطابقة</b> قبل الجميع.'],['#kzWinBtn','اكتملت؟ اضغط هنا بسرعة! ولو غيرك فاز، كن أسرع من يستجيب.']],
};
let coachI = 0;
const coachOn = () => $('coach').classList.contains('show');
function coachDraw(){
  const S = COACH[currentGame], [sel, txt] = S[coachI], el = document.querySelector(sel);
  const r = el && el.getClientRects().length ? el.getBoundingClientRect() : {left:20, top:innerHeight*.3, width:innerWidth-40, height:80}, p = 6;
  const ring = $('coachRing').style; ring.left = r.left-p+'px'; ring.top = r.top-p+'px'; ring.width = r.width+p*2+'px'; ring.height = r.height+p*2+'px';
  $('coachTxt').innerHTML = txt; $('coachNo').textContent = (coachI+1)+' من '+S.length;
  $('coachNext').textContent = coachI===S.length-1 ? 'يلا نلعب' : 'التالي';
  const card = $('coachCard'), below = r.top+r.height/2 < innerHeight/2;
  card.style.top = below ? Math.min(r.top+r.height+18, innerHeight-card.offsetHeight-16)+'px' : Math.max(12, r.top-card.offsetHeight-18)+'px';
}
function coachStart(){
  if(!COACH[currentGame]) return;
  closeOptions(); coachI = 0; $('coach').classList.add('show'); coachDraw(); $('coachNext').focus({preventScroll:true});
}
function coachEnd(){ $('coach').classList.remove('show'); (prefs.seen = prefs.seen||{})[currentGame] = 1; keep('aj_ui', prefs); }
$('coachNext').onclick = () => { if(++coachI >= COACH[currentGame].length) coachEnd(); else coachDraw(); };
$('coachSkip').onclick = coachEnd;
addEventListener('resize', () => { if(coachOn()) coachDraw(); });
$('optCoach').onclick = coachStart;
{ const f = showScreen;
  showScreen = id => {
    const from = currentScreenId(); f(id);
    document.body.classList.toggle('isNet', isPlay(id) && ['online','bt'].includes(gameKind()));
    if(coachOn() && id!==from) $('coach').classList.remove('show');
    if(isPlay(id) && !isPlay(from) && !resuming && !(prefs.seen||{})[currentGame] && ['local','ai','own'].includes(gameKind()))
      setTimeout(() => { if(currentScreenId()===id && !coachOn()) coachStart(); }, 750);
  }; }
{ const f = openOptions; openOptions = () => { f(); $('optCoach').hidden = !(isPlay(currentScreenId()) && COACH[currentGame]); $('vibTog').classList.toggle('off', !prefs.vib); }; $('tbOpt').onclick = $('hubOpt').onclick = openOptions; }
$('vibTog').onclick = () => { prefs.vib = !prefs.vib; keep('aj_ui', prefs); $('vibTog').classList.toggle('off', !prefs.vib); vib(50); };

/* ---------- تفاعلات جاهزة أونلاين — عبارات ثابتة فقط، بلا كتابة حرة ---------- */
const EMO = ['يا سلام! 👏','غلبتك 😎','العب سريع ⏱️','حظك حلو 🎲','لعبة حلوة ❤️','نلعب تاني؟ 🔁'];
const MY_UID = Math.random().toString(36).slice(2, 10);
let conn = null, emoAt = 0;
{ const f = netJoin;
  netJoin = room => {
    const c = f(room), host = NET_TRANSPORT==='bt' && BT_ROLE==='host'; conn = c;
    c.onData(d => {
      if(!d || d.t!=='emo' || d.u===MY_UID || !EMO[d.k]) return;
      if(host) c.send(d);                        // في البلوتوث المضيف وحده يصل الجميع
      emoShow(String(d.n||'').slice(0,18) || oppName || 'خصمك', d.k);
    });
    return c;
  }; }
function emoShow(name, k){
  const b = document.createElement('div'); b.className = 'emoB'; const s = document.createElement('small'); s.textContent = name;
  b.append(s, EMO[k]); document.querySelectorAll('.emoB').forEach(x=>x.remove()); document.body.append(b);
  SND.pop(); vib(20); setTimeout(()=>b.remove(), 2600);
}
$('emoBox').innerHTML = EMO.map((e,i)=>`<button data-k="${i}">${e}</button>`).join('');
$('emoBox').querySelectorAll('button').forEach(b => b.onclick = () => {
  $('emo').classList.remove('show');
  if(!conn || Date.now()-emoAt < 1500) return;
  emoAt = Date.now(); const k = +b.dataset.k;
  conn.send({t:'emo', k, n:names.me.trim(), u:MY_UID}); emoShow('أنت', k);
});
$('tbEmo').onclick = () => $('emo').classList.add('show');
$('emo').onclick = e => { if(e.target===$('emo')) $('emo').classList.remove('show'); };

/* =====================================================================
   تحدي اليوم: لغز نط الكلب واحد لكل الناس، مولَّد من التاريخ ومحلول آلياً
   تحرّك أنت فقط، وتأكل كل كلاب الخصم بأقل عدد من النقلات.
===================================================================== */
const DAY0 = Date.UTC(2026,11,24)/864e5;
const dayNo = () => Math.floor((Date.now()+2*36e5)/864e5) - DAY0 + 1;      // بتوقيت الخرطوم
const rng = a => () => { a |= 0; a = a+0x6D2B79F5|0; let t = Math.imul(a^a>>>15, 1|a); t = t+Math.imul(t^t>>>7, 61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
const D4 = [[0,1],[1,0],[0,-1],[-1,0]];
function dMoves(g, b, i){                         // [الوجهة، المأكول أو -1]
  const out = [], r = i/5|0, c = i%5;
  for(const [dr,dc] of D4){
    const r1 = r+dr, c1 = c+dc; if(r1<0||r1>4||c1<0||c1>4) continue;
    const n = r1*5+c1; if(!((g|b)>>n&1)){ out.push([n,-1]); continue; }
    const r2 = r1+dr, c2 = c1+dc; if(!(b>>n&1)||r2<0||r2>4||c2<0||c2>4) continue;
    const m = r2*5+c2; if(!((g|b)>>m&1)) out.push([m,n]);
  }
  return out;
}
function dSolve(g, b, cap){
  let q = [[g,b]], n = 0; const seen = new Set([g*33554432+b]);
  while(q.length && n < cap){
    n++; const nx = [];
    for(const [G,B] of q) for(let i=0;i<25;i++) if(G>>i&1) for(const [to,ate] of dMoves(G,B,i)){
      const g2 = G&~(1<<i)|1<<to, b2 = ate<0 ? B : B&~(1<<ate);
      if(!b2) return n;
      const k = g2*33554432+b2; if(!seen.has(k)){ seen.add(k); nx.push([g2,b2]); }
    }
    q = nx;
  }
  return 0;
}
function dMake(day){
  const want = [4,5,5,6,6,7,8][((day-1)%7+7)%7], foes = want<6 ? 3 : want<8 ? 4 : 5, R = rng(day*7919+13);
  for(let t=0;t<4000;t++){
    const a = Array.from({length:25}, (_,i)=>i);
    for(let i=24;i>0;i--){ const j = Math.floor(R()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; }
    let g = 0, b = 0; a.slice(0,2).forEach(i=>g|=1<<i); a.slice(2,2+foes).forEach(i=>b|=1<<i);
    if(dSolve(g,b,want)===want) return {g, b, min:want};
  }
  return {g:0b11, b:0b10000100, min:2};
}
const daily = load('aj_daily', {done:{}, streak:0, lastDay:0});
let D = null, dSel = -1;
const dStars = n => n<=D.min ? 3 : n<=D.min+2 ? 2 : 1;
const streakNow = () => daily.lastDay >= dayNo()-1 ? daily.streak : 0;
function paintDailyBtn(){
  const d = daily.done[dayNo()], s = streakNow();
  $('dailySub').textContent = d ? 'حلّيته · '+'⭐'.repeat(d.st) : s ? s+(s===1?' يوم':s<11?' أيام':' يوماً')+' متتالية 🔥' : 'لغز جديد كل يوم';
}
function openDaily(){
  goHub(); currentGame = 'nut';
  const day = dayNo(); if(!D || D.day!==day) D = Object.assign({day}, dMake(day));
  D.G = D.g; D.B = D.b; D.hist = []; dSel = -1; D.won = false;
  showScreen('dailyScreen'); $('tbTitle').textContent = 'تحدي اليوم'; dPaint();
}
function dPaint(){
  const mv = dSel>=0 ? dMoves(D.G, D.B, dSel) : [], left = [...Array(25).keys()].filter(i=>D.B>>i&1).length, d = daily.done[D.day];
  $('dNo').textContent = 'رقم '+D.day; $('dN').textContent = D.hist.length; $('dMin').textContent = D.min; $('dLeft').textContent = left;
  $('dBoard').innerHTML = Array.from({length:25}, (_,i) => {
    const w = D.G>>i&1 ? myShape : D.B>>i&1 ? prefs.shape2 : '', t = mv.find(m=>m[0]===i);
    return `<button data-i="${i}" class="${t?(t[1]<0?'to':'to eat'):''}${i===dSel?' sel':''}" aria-label="${w?(D.G>>i&1?'كلبك':'كلب الخصم'):'فاضي'}">${w?`<img src="${shapeByKey(w).img}" alt="">`:''}</button>`;
  }).join('');
  $('dBoard').querySelectorAll('button').forEach(b => b.onclick = () => dTap(+b.dataset.i));
  $('dUndo').disabled = $('dReset').disabled = !D.hist.length;
  $('dMsg').textContent = D.won ? '' : d ? 'أفضل نتيجة لك: '+d.n+' نقلات '+'⭐'.repeat(d.st)+' — وتقدر تحاول تحسّنها.' : 'خصمك ما بيتحرك. كُل كلابه كلها بأقل نقلات.';
  $('dWin').hidden = !D.won; $('dPlay').hidden = D.won;
  if(D.won){ const n = D.hist.length, st = dStars(n), h = 24-Math.floor(((Date.now()+2*36e5)%864e5)/36e5);
    $('dStars').textContent = '⭐'.repeat(st)+'☆'.repeat(3-st);
    $('dRes').textContent = n===D.min ? 'حلّيته بأقل عدد ممكن: '+n+' نقلات!' : 'حلّيته في '+n+' نقلة. الأفضل '+D.min+'.';
    $('dNext').textContent = 'تحدي جديد بعد '+h+(h<11&&h>2?' ساعات':' ساعة')+' · '+streakNow()+' متتالية 🔥'; }
}
function dTap(i){
  if(D.won) return;
  if(D.G>>i&1){ dSel = dSel===i ? -1 : i; SND.pop(); return dPaint(); }
  const m = dSel>=0 && dMoves(D.G, D.B, dSel).find(x=>x[0]===i); if(!m) return;
  D.hist.push([D.G,D.B]); D.G = D.G&~(1<<dSel)|1<<i; dSel = i;
  if(m[1]>=0){ D.B &= ~(1<<m[1]); _sndDeath(); fxHit(); } else { _sndMove('G'); vib(12); }
  if(!D.B){ D.won = true; dSel = -1; const n = D.hist.length, st = dStars(n), old = daily.done[D.day];
    if(!old){ daily.streak = daily.lastDay===D.day-1 ? daily.streak+1 : 1; daily.lastDay = D.day; }
    if(!old || n<old.n) daily.done[D.day] = {n, st};
    keep('aj_daily', daily); setTimeout(()=>celebrate(true), 250); }
  dPaint();
}
$('dUndo').onclick = () => { [D.G,D.B] = D.hist.pop(); dSel = -1; dPaint(); };
$('dReset').onclick = () => { D.G = D.g; D.B = D.b; D.hist = []; dSel = -1; dPaint(); };
$('dAgain').onclick = openDaily;
$('dShare').onclick = () => {
  const n = daily.done[D.day], text = 'تحدي نط الكلب رقم '+D.day+' '+'⭐'.repeat(n.st)+'\nحلّيته في '+n.n+' نقلات. تقدر عليهو؟', url = PLAY_URL+'?d=1';
  if(navigator.share) navigator.share({text, url}).catch(()=>{}); else window.open('https://wa.me/?text='+encodeURIComponent(text+'\n'+url), '_blank');
};
$('dailyBtn').onclick = openDaily;

paintHub();
if(wantDaily && wantDaily!=='2') openDaily();
