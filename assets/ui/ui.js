"use strict";
/* =====================================================================
   واجهة 2.0 — التنقل، الرئيسية، صفحة اللعبة، الدعوات، والإحصاءات
   يُحمّل بعد منطق الألعاب ولا يغيّر أي قاعدة لعب.
===================================================================== */
const $ = id => document.getElementById(id);
const UI_GAMES = {
  marfain:{isNew:1, tag:'أمك تمشي البير وترجع قبل المرفعين',      min:2, max:4, ai:1, same:1},
  nut  : {tag:'نُط فوق كلاب خصمك حتى آخر كلب',           min:2, max:2, ai:1, same:1},
  gl   : {isNew:1, tag:'حجيتكم ما بجيتكم! غلوتية جديدة كل يوم',    min:1, max:8, own:1},
  hareeg:{isNew:1, tag:'كوّن مجموعاتك وانزل قبل ما تتحرق',        min:2, max:4, ai:1, same:1},
  seega: {tag:'حاصر حجر خصمك بين حجرين',                  min:2, max:2, ai:1, same:1},
  domino:{isNew:1, tag:'ركّب أحجارك وقفّل على خصمك',             min:2, max:4, ai:1, same:1},
  ludo : {tag:'ليدو سوداني: دبل وحواجز وحتى أربع زهرات', min:2, max:4, ai:1, same:1},
  gh   : {isNew:1, tag:'كلكم عندكم نفس الكلمة، إلا واحد',          min:3, max:8, own:1, same:1},
  sija : {tag:'ثلاث قطع على خط واحد',                     min:2, max:2, ai:1, same:1},
  solo : {isNew:1, tag:'رتّب الكشتينة من الآس للشايب',             min:1, max:1, own:1},
  snake: {tag:'اصعد بالسلّم واحذر الثعبان',               min:2, max:4, ai:1, same:1},
  mn   : {tag:'اسأل، استبعد، وخمّن شخصية خصمك',           min:2, max:2, ai:1},
  kz   : {tag:'مرّر البطاقات واجمع أربعاً متطابقة',       min:3, max:4, ai:1},
  wbjn : {tag:'حرف واحد، ست فئات، وستوب!',                min:2, max:5, same:1},
};
const RULES_ID = {nut:'rulesNut', sija:'rulesSija', seega:'rulesSeega', wbjn:'rulesWbjn', kz:'rulesKz', mn:'rulesMino', ludo:'rulesLudo', snake:'rulesSnake', domino:'rulesDomino', hareeg:'rulesHareeg', marfain:'rulesMarfain', gh:'rulesGh', solo:'rulesSolo', gl:'rulesGl'};
const plText = g => g.max===1 ? 'لاعب واحد' : g.min===1 ? 'براك أو مع اللمّة' : g.min===g.max ? (g.min===2 ? 'لاعبان' : g.min+' لاعبين') : g.min+' إلى '+g.max+' لاعبين';

/* ---------- الذاكرة المحلية ---------- */
const load = (k, d) => { try{ return Object.assign(d, JSON.parse(localStorage.getItem(k)||'{}')); }catch(e){ return d; } };
const keep = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
const stats = load('aj_stats', {plays:{}, wins:{}, last:null});
const prefs = load('aj_ui', {shape:'star', shape2:'spiral'});
if(!SHAPES.some(s=>s.key===prefs.shape)) prefs.shape='star';
if(prefs.shape2===prefs.shape) prefs.shape2 = SHAPES.find(s=>s.key!==prefs.shape).key;
myShape = prefs.shape;
const saveNames = () => keep('na_names', names);
const sum = o => Object.values(o).reduce((a,b)=>a+b, 0);

/* ---------- الشاشات ---------- */
const TABS = {hubScreen:'hub', joinScreen:'join', meScreen:'me'};
/* زر الخروج الأصلي لكل شاشة لعب — وما يحتاج تأكيداً قبل الضغط عليه */
const EXITS = {
  gameScreen:['quitBtn',1], kzPlayScreen:['kzQuitBtn',1], kzScoreScreen:['kzQuit2Btn',1], luPlayScreen:['luQuitBtn'],
  snPlayScreen:['snQuitBtn'], mnPlayScreen:['mnQuitBtn'], mnScoreScreen:['mnHomeBtn'],
  wbPlayScreen:['wbQuitBtn',1], wbHandoffScreen:['wbQuitBtn',1], wbReviewScreen:['wbQuitBtn',1], wbScoreScreen:['wbQuitBtn',1],
};
const isPlay = id => PLAY_SCREENS.includes(id);
const _show = showScreen;
showScreen = function(id){
  const from = currentScreenId();
  _show(id);
  const tab = TABS[id], b = document.body;
  b.dataset.screen = id; b.dataset.game = currentGame;
  b.classList.toggle('isTab', !!tab); b.classList.toggle('isPlay', isPlay(id));
  $('tbTitle').textContent = id==='gameMenuScreen' ? '' : GAMES[currentGame].name;
  if(isPlay(from) && !isPlay(id)) $('toast').classList.remove('show');
  document.querySelectorAll('#nav button').forEach(x => {
    const on = x.dataset.go===tab; x.classList.toggle('on', on); on ? x.setAttribute('aria-current','page') : x.removeAttribute('aria-current');
  });
  if(isPlay(id) && !isPlay(from)) recordPlay();
  if(id==='hubScreen') paintHub();
  if(id==='meScreen') paintMe();
  if(id==='joinScreen') paintJoin();
  if(from!==id) scrollTo(0,0);
};
function go(tab){ goHub(); if(tab!=='hub') showScreen(tab+'Screen'); }
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
$('tbBack').onclick = () => {
  const id = currentScreenId(), ex = EXITS[id];
  if(!isPlay(id)) return handleBackPress();
  if(!ex) return goHub();
  if(ex[1] && !(id==='gameScreen' && gameOver))
    return showConfirm('الخروج من المباراة؟','ستغادر الجولة الحالية.','نعم، اخرج', () => $(ex[0]).click());
  $(ex[0]).click();
};

/* ---------- الخيارات والقوانين: نافذة سفلية لا تقطع المباراة ---------- */
function openOptions(){
  const id = currentScreenId(), inGame = !TABS[id];
  $('optRules').hidden = !inGame;
  if(inGame){
    $('optTitle').textContent = 'كيف نلعب '+GAMES[currentGame].name.replace('؟','')+'؟';
    $('optList').innerHTML = $(RULES_ID[currentGame]).innerHTML;
  }
  $('optCard').scrollTop = 0;
  $('opt').classList.add('show'); $('optClose').focus({preventScroll:true});
}
function closeOptions(){
  if(!$('opt').classList.contains('show')) return false;
  $('opt').classList.remove('show'); return true;
}
$('tbOpt').onclick = $('hubOpt').onclick = openOptions;
$('optClose').onclick = closeOptions;
$('opt').onclick = e => { if(e.target===$('opt')) closeOptions(); };
document.addEventListener('keydown', e => { if(e.key==='Escape') closeOptions(); });

/* ---------- الرئيسية ---------- */
const FILTERS = [
  ['all','الكل', ()=>true], ['solo','لوحدي', g=>g.ai||g.min===1], ['duo','اتنين', g=>g.min===2],
  ['crew','لمّة', g=>g.max>2], ['off','بلا نت', g=>g.ai||g.same||g.own],
];
let filter = 'all';
function paintGrid(){
  const f = FILTERS.find(x=>x[0]===filter), ids = Object.keys(UI_GAMES).filter(k=>f[2](UI_GAMES[k]));
  $('filters').innerHTML = FILTERS.map(x=>`<button aria-pressed="${x[0]===filter}" data-f="${x[0]}">${x[1]}</button>`).join('');
  $('filters').querySelectorAll('button').forEach(b => b.onclick = () => { filter=b.dataset.f; paintGrid(); });
  $('shCount').textContent = ids.length===2 ? 'لعبتان' : ids.length+(ids.length>10?' لعبة':' ألعاب');
  $('gamesGrid').innerHTML = ids.map(k=>`<button class="gameCard" data-game="${k}">${UI_GAMES[k].isNew?'<i class="new">جديدة</i>':''}<img src="${GAMES[k].logo}" alt="" loading="lazy"><b>${GAMES[k].name}</b><small>${plText(UI_GAMES[k])}</small></button>`).join('');
  $('gamesGrid').querySelectorAll('button').forEach(b => b.onclick = () => openGameMenu(b.dataset.game));
}
function paintHub(){
  const nm = names.me.trim(), L = stats.last && GAMES[stats.last.g] ? stats.last : null;
  $('hubAva').src = shapeByKey(myShape).img;
  $('hubHi').innerHTML = nm ? 'حبابك، <b>'+esc(nm)+'</b>' : 'حبابك عشرة';
  const g = L ? L.g : 'ludo';
  $('lcImg').src = GAMES[g].logo; $('lcName').textContent = GAMES[g].name;
  $('lcTop').textContent = L ? 'آخر لعبة' : 'ابدأ من هنا';
  $('lcSub').textContent = !L ? 'جولة سريعة ضد الجهاز'
    : L.kind==='ai' ? 'ضد الجهاز · '+AI_NAMES[L.lvl||2] : L.kind==='online' ? 'أونلاين' : L.kind==='bt' ? 'بلوتوث' : L.kind==='own' ? plText(UI_GAMES[g]) : 'على نفس الجهاز';
  $('lcCta').textContent = L ? 'العب تاني' : 'العب الآن';
  $('lastCard').onclick = () => {
    openGameMenu(g);
    if(!L || L.kind==='ai'){
      if(!L) pg.quick = true;                    // أول تجربة: مباراة سريعة
      if(L){ aiSetLevel(L.lvl||2); aiFoes = L.foes||1; if(L.dice) pg.nDice = L.dice; aiRenderLevel(); }
      aiStart();
    } else if(L.kind==='online') $('onlineBtn').click();
    else if(L.kind==='bt' && isNativeApp()) $('btBtn').click();
    else if(L.kind==='local') $('localBtn').click();
  };
}

/* ---------- صفحة اللعبة ---------- */
function uiPaintGame(g){
  const G = UI_GAMES[g];
  $('logoTop').src = GAMES[g].logo; $('gameMenuTitle').textContent = GAMES[g].name; $('gTag').textContent = G.tag;
  $('gMeta').innerHTML = '<span>'+plText(G)+'</span>' + (G.ai||G.same||G.own ? '<span>تعمل بلا إنترنت</span>' : '');
  $('aiBox').hidden = !G.ai; $('modesT').textContent = G.ai ? 'أو مع أصحابك' : 'مع أصحابك';
  $('localBtn').style.display = G.same ? 'flex' : 'none';
  $('localBtnTxt').innerHTML = '<b>على نفس الجهاز</b><small>'+(G.max>2 ? 'حتى '+G.max+' لاعبين على شاشة واحدة' : 'تناوبا على شاشة واحدة')+'</small>';
  if(G.ai) aiRenderLevel();
}

/* ---------- اختيار الحجر ---------- */
function shapeRow(el, cur, taken, pick){
  el.innerHTML = SHAPES.map(s=>`<button role="radio" aria-checked="${s.key===cur}" ${s.key===taken?'disabled':''} data-k="${s.key}" aria-label="${s.name}"><img src="${s.img}" alt=""></button>`).join('');
  el.querySelectorAll('button').forEach(b => b.onclick = () => {
    if(!playClip(SFX.mine[Math.floor(Math.random()*SFX.mine.length)])) sndBark();
    pick(b.dataset.k);
  });
}
function setMyShape(k){
  if(k===prefs.shape2) prefs.shape2 = prefs.shape;
  prefs.shape = myShape = k; keep('aj_ui', prefs);
}
function openDuo(){
  $('nameP1').value = names.p1 || names.me; $('nameP2').value = names.p2;
  paintDuo(); showScreen('duoScreen');
}
function paintDuo(){
  shapeRow($('duoS1'), prefs.shape, prefs.shape2, k=>{ setMyShape(k); paintDuo(); });
  shapeRow($('duoS2'), prefs.shape2, prefs.shape, k=>{ prefs.shape2=k; keep('aj_ui', prefs); paintDuo(); });
}
$('duoGo').onclick = () => {
  names.p1 = $('nameP1').value.trim(); names.p2 = $('nameP2').value.trim(); saveNames();
  shapeSel.G = prefs.shape; shapeSel.B = prefs.shape2;
  startLocalGame();
};
const _startAi = startAiGame;
startAiGame = function(){ shapeSel.G = prefs.shape; shapeSel.B = prefs.shape2; _startAi(); };

/* مخاطبة اللاعب مباشرة: «دورك» و«فزت» بدل «دور أنت» و«أنت فاز» */
nameOf = (_nameOf => p => mode==='ai' ? baseName(p)+(p===AI_SIDE ? ' · '+AI_NAMES[AI_LEVEL] : '') : _nameOf(p))(nameOf);
const _hud = updateHud;
updateHud = function(){
  _hud();
  const b = $('turnBanner'), me = mode!=='local' && turn!==(mode==='ai' ? AI_SIDE : null) && (mode==='ai' || turn===myColor);
  b.classList.toggle('me', me && !gameOver);
  if(mode==='ai' && turn!==AI_SIDE) b.textContent = b.textContent.replace('دور '+baseName(turn), 'دورك');
};
const _overlay = showOverlay;
showOverlay = (t, m) => _overlay(t.replace('أنت فاز', 'فزت'), m);

/* ---------- حسابي ---------- */
function paintMe(){
  $('meAva').src = shapeByKey(myShape).img; $('nameMe').value = names.me;
  shapeRow($('meShapes'), prefs.shape, null, k=>{ setMyShape(k); paintMe(); });
  const ids = Object.keys(stats.plays).sort((a,b)=>stats.plays[b]-stats.plays[a]), P = sum(stats.plays), top = ids.length ? stats.plays[ids[0]] : 1;
  $('meStats').innerHTML = !P
    ? '<p class="empty">لم تلعب أي جولة بعد. اختر لعبة وستظهر أرقامك هنا.</p><button class="btn gold wideBtn" id="meStart">اختر لعبة</button>'
    : '<div class="nums"><div><b>'+P+'</b><span>جولة لعبتها</span></div><div><b>'+sum(stats.wins)+'</b><span>فوز على الجهاز أو أونلاين</span></div></div>'+
      ids.filter(k=>GAMES[k]).map(k=>`<div class="stRow"><img src="${GAMES[k].logo}" alt=""><div><b>${GAMES[k].name}</b><i style="--w:${Math.round(stats.plays[k]/top*100)}%"></i></div><span>${stats.plays[k]}<small>${stats.wins[k]||0} فوز</small></span></div>`).join('');
  if($('meStart')) $('meStart').onclick = () => go('hub');
}
$('nameMe').oninput = () => { names.me = $('nameMe').value.trim().slice(0,18); saveNames(); };

/* ---------- الإحصاءات: من نقاط النهاية الأصلية لكل لعبة ---------- */
function gameKind(){
  const g = currentGame;
  if(UI_GAMES[g].own) return 'own';
  const st = g==='mn' ? {ai:mn.vsAI, on:mn.online} : g==='kz' ? {ai:kz.ai, on:!kz.ai} : g==='wbjn' ? {on:wb.online}
    : PG_GAMES.includes(g) ? {ai:pg.ai, on:pg.online} : {ai:mode==='ai', on:mode==='online'};
  return st.ai ? 'ai' : st.on ? (NET_TRANSPORT==='bt' ? 'bt' : 'online') : 'local';
}
function recordPlay(){
  const g = currentGame;
  stats.plays[g] = (stats.plays[g]||0)+1;
  stats.last = {g, kind:gameKind(), lvl:AI_LEVEL, foes:aiFoes, dice:pg.nDice};
  keep('aj_stats', stats);
}
function recordWin(won){ if(won && gameKind()!=='local'){ stats.wins[currentGame] = (stats.wins[currentGame]||0)+1; keep('aj_stats', stats); } }
const _endRound = endRound;  endRound = function(w,a,b){ recordWin(w===myColor); _endRound(w,a,b); };
const _mnFinish = mnFinish;  mnFinish = function(w,m,f){ recordWin(w); _mnFinish(w,m,f); };
const _pgFinish = pgFinish;  pgFinish = function(){ if(pg.phase!=='end'){ const st = pg.game==='ludo' ? lu : sn; recordWin(st.done[0]===pg.myIdx); } _pgFinish(); };
const _kzFinish = kzFinish;  kzFinish = function(){ recordWin(kz.totals[kz.myIdx]===Math.max(...kz.totals)); _kzFinish(); };

/* ---------- الدعوة برابط ---------- */
const PLAY_URL = 'https://aladeen35.github.io/Games/nut-alkalb/';
const ONLINE_IDS = {nut:'', sija:'', seega:'', wbjn:'wb', kz:'kz', mn:'mn', ludo:'pg', snake:'pg', domino:'pg', hareeg:'pg', marfain:'pg'};
function shareRoom(code){
  const url = PLAY_URL+'?g='+currentGame+'&r='+code;
  const text = 'تعال نلعب '+GAMES[currentGame].name+'! ادخل الغرفة مباشرة من الرابط، أو بالرمز '+code;
  if(navigator.share) navigator.share({text, url}).catch(()=>{});
  else window.open('https://wa.me/?text='+encodeURIComponent(text+'\n'+url), '_blank');
}
[['copyCodeBtn','roomCode'],['wbCopyBtn','wbRoomCode'],['kzCopyBtn','kzRoomCode'],['mnCopyBtn','mnRoomCode'],['pgCopyBtn','pgRoomCode']].forEach(([btn, code]) => {
  const b = document.createElement('button'); b.className = 'btn gold';
  b.innerHTML = '<svg><use href="#i-share"/></svg>أرسل الدعوة';
  b.onclick = () => shareRoom($(code).textContent.trim());
  $(btn).before(b); $(btn).classList.add('ghost'); $(code).classList.add('roomCodeBig'); $(code).removeAttribute('style');
});

/* ---------- انضم ---------- */
let jGame = null;
const cleanCode = v => v.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);
function paintJoin(){
  $('jGames').innerHTML = Object.keys(ONLINE_IDS).map(k=>`<button role="radio" aria-checked="${k===jGame}" data-g="${k}"><img src="${GAMES[k].logo}" alt=""><span>${GAMES[k].name}</span></button>`).join('');
  $('jGames').querySelectorAll('button').forEach(b => b.onclick = () => { jGame=b.dataset.g; paintJoin(); });
  $('jGo').disabled = !(jGame && $('jCode').value.length===4);
}
$('jCode').oninput = () => { $('jCode').value = cleanCode($('jCode').value); $('jGo').disabled = !(jGame && $('jCode').value.length===4); };
$('jCode').onpaste = e => {                       // لصق رابط الدعوة كاملاً
  const m = /[?&]g=(\w+)&r=(\w{4})/.exec((e.clipboardData||{getData:()=>''}).getData('text'));
  if(m && m[1] in ONLINE_IDS){ e.preventDefault(); $('jCode').value = cleanCode(m[2]); jGame = m[1]; paintJoin(); }
};
function enterRoom(g, code){
  openGameMenu(g); $('onlineBtn').click();
  const p = ONLINE_IDS[g];
  $(p ? p+'JoinInput' : 'joinInput').value = code;
  $(p ? p+'JoinBtn' : 'joinRoomBtn').click();
}
$('jGo').onclick = () => enterRoom(jGame, $('jCode').value);

/* ---------- البداية ---------- */
let wantDaily = false;
paintGrid(); showScreen('hubScreen');
(() => {
  const q = new URLSearchParams(location.search); wantDaily = q.get('d');
  const g = q.get('g'), r = cleanCode(q.get('r')||'');
  if(!UI_GAMES[g]) return;
  try{ history.replaceState(history.state, '', location.pathname); }catch(e){}
  if(r.length!==4 || !(g in ONLINE_IDS)) return openGameMenu(g);
  // ننتظر تحميل خدمة الاتصال، وإن تأخرت نكمل بخادم الغرف وحده
  let n = 0; const t = setInterval(() => { if(window.sbCreateClient || ++n>30){ clearInterval(t); enterRoom(g, r); } }, 100);
})();
