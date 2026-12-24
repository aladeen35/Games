"use strict";
/* =====================================================================
   ألعاب الطاولة — الضمنة والحريق
   المحرّكان نقيّان (بلا واجهة)، والمضيف وحده يعرف كل الأوراق:
   كل لاعب تصله نسخة فيها أوراقه هو فقط.
===================================================================== */
const shuf = a => { for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const hide = a => a.map(()=>-1);
const arN = (n, one, two, few, many) => !n ? 'خلّص ✔' : n===1 ? one : n===2 ? two : n>=3 && n<=10 ? n+' '+few : n+' '+many;

/* ---------- الضمنة: القواعد ---------- */
const DT = []; for(let a=0;a<7;a++) for(let b=a;b<7;b++) DT.push([a,b]);
const DO = {
  defs:{target:101, team:true, draw:true},
  create(players, o){
    const n = players.length, st = {g:'domino', n, o:{target:o.target, team:n===4 && o.team, draw:o.draw}, score:players.map(()=>0), round:0, starter:-1, say:players.map(()=>''), seq:0};
    DO.deal(st); return st;
  },
  deal(st){
    const d = shuf(DT.map((_,i)=>i));
    st.hands = st.say.map(()=>d.splice(0,7)); st.bone = d; st.first = null; st.L = []; st.R = [];
    st.no = st.say.map(()=>[]); st.say = st.say.map(()=>''); st.phase = 'play'; st.round++; st.res = null; st.must = -1; st.last = null;
    if(st.starter<0){                              // أول جولة: صاحب أعلى دوش يبدأ به
      let best = -1, who = 0;
      st.hands.forEach((h,p) => h.forEach(t => { const [a,b] = DT[t], v = a===b ? 100+a : a+b; if(v>best){ best = v; who = p; st.must = t; } }));
      st.starter = who;
    }
    st.turn = st.starter;
  },
  ends: st => st.first ? [st.L.length ? st.L[st.L.length-1][1] : st.first[0], st.R.length ? st.R[st.R.length-1][1] : st.first[1]] : null,
  fits(st, t){                                     // الجهات التي يركب فيها الحجر
    if(st.must>=0) return t===st.must ? ['R'] : [];
    const e = DO.ends(st); if(!e) return ['R'];
    const [a,b] = DT[t], out = [];
    if(a===e[0]||b===e[0]) out.push('L');
    if(a===e[1]||b===e[1]) out.push('R');
    return out;
  },
  moves(st, p){ const o = []; for(const t of st.hands[p]) for(const s of DO.fits(st,t)) o.push({a:'play', t, s}); return o; },
  pips: h => h.reduce((s,t)=>s+DT[t][0]+DT[t][1], 0),
  mate: (st,p,q) => p===q || (st.o.team && p%2===q%2),
  put(st, t, s){
    const [a,b] = DT[t]; st.must = -1;
    if(!st.first){ st.first = [a,b]; return; }
    const e = DO.ends(st)[s==='L'?0:1]; st[s].push(a===e ? [a,b] : [b,a]);
  },
  act(st, p, a){
    if(st.phase!=='play' || p!==st.turn) return null;
    const h = st.hands[p], can = h.some(t=>DO.fits(st,t).length);
    if(a.a==='play'){
      if(!h.includes(a.t) || !DO.fits(st,a.t).includes(a.s)) return null;
      h.splice(h.indexOf(a.t),1); DO.put(st,a.t,a.s); st.say[p] = ''; st.last = a.s;
      if(!h.length) DO.end(st, p, false);
      else if(DO.locked(st)) return {snd:'lock'};
    } else if(a.a==='draw'){
      if(can || !st.o.draw || !st.bone.length) return null;
      h.push(st.bone.pop()); st.no[p] = []; st.say[p] = 'سحب';
      return {snd:DO.locked(st) ? 'lock' : 'card'};
    } else if(a.a==='pass'){
      if(can || (st.o.draw && st.bone.length)) return null;
      st.no[p] = [...new Set([...st.no[p], ...DO.ends(st)])]; st.say[p] = 'باص';
      st.turn = (p+1)%st.n; return {snd:'pass'};
    } else return null;
    if(st.phase==='play') st.turn = (p+1)%st.n;
    return {snd:'tile'};
  },
  locked(st){                                      // لا سحب ولا حجر يركب عند أي لاعب
    if((st.o.draw && st.bone.length) || st.hands.some(h=>h.some(t=>DO.fits(st,t).length))) return false;
    DO.end(st, -1, true); return true;
  },
  end(st, p, locked){
    const pip = st.hands.map(DO.pips); let w = p;
    if(locked){ const m = Math.min(...pip), who = pip.map((v,i)=>i).filter(i=>pip[i]===m); w = who.every(i=>DO.mate(st,i,who[0])) ? who[0] : -1; }
    let pts = 0;
    if(w>=0){
      pts = pip.reduce((s,v,i)=>DO.mate(st,i,w) ? s : s+v, 0);
      st.score.forEach((_,i)=>{ if(DO.mate(st,i,w)) st.score[i] += pts; }); st.starter = w;
    }
    st.res = {w, pts, pip, locked}; st.phase = st.score.some(v=>v>=st.o.target) ? 'end' : 'round';
  },
  view: (st, i) => st.phase==='play' ? Object.assign({}, st, {hands:st.hands.map((h,p)=>p===i?h:hide(h)), bone:hide(st.bone)}) : st,
  rank: st => st.score.map((v,i)=>i).sort((a,b)=>st.score[b]-st.score[a]),
  /* الذكاء: لا ينظر لأوراق غيره. الصعب يوزّع المجهول على الخصوم مرات كثيرة ويلعب الجولة لآخرها */
  ai(st, p){
    const mv = DO.moves(st,p);
    if(!mv.length) return {a: st.o.draw && st.bone.length ? 'draw' : 'pass'};
    if(mv.length===1) return mv[0];
    if(AI_LEVEL<3) return aiPickScored(mv.map(m=>({mv:m, sc:AI_LEVEL===1 ? Math.random() : DO.heur(st,p,m)})));
    const sc = mv.map(()=>0), known = new Set(st.hands[p]);
    [st.first, ...st.L, ...st.R].forEach(x => { if(x) known.add(DT.findIndex(t=>t[0]===Math.min(...x) && t[1]===Math.max(...x))); });
    const un = DT.map((_,i)=>i).filter(i=>!known.has(i));
    for(let k=0;k<70;k++){
      const S = DO.guess(st, p, un);
      mv.forEach((m,i) => { sc[i] += DO.play(S, p, m); });
    }
    return aiPickScored(mv.map((m,i)=>({mv:m, sc:sc[i]})));
  },
  heur(st, p, m){
    const [a,b] = DT[m.t], S = {first:st.first, L:st.L.slice(), R:st.R.slice(), must:-1, hands:st.hands};
    DO.put(S, m.t, m.s); const e = DO.ends(S);
    return a+b + (a===b ? 5 : 0) + 2.2*st.hands[p].filter(t=>t!==m.t && DT[t].some(v=>e.includes(v))).length;
  },
  guess(st, p, un){
    let hands;
    for(let k=0;k<25;k++){
      const d = shuf(un.slice()); let ok = true;
      hands = st.hands.map((h,q) => {
        if(q===p) return h.slice();
        const out = [];
        for(let i=0;i<d.length && out.length<h.length;){ if(DT[d[i]].some(v=>st.no[q].includes(v))) i++; else out.push(d.splice(i,1)[0]); }
        if(out.length<h.length){ ok = false; while(out.length<h.length) out.push(d.pop()); }
        return out;
      });
      hands.bone = d; if(ok) break;
    }
    return Object.assign({}, st, {hands, bone:hands.bone});
  },
  play(S, p, m){
    const s = Object.assign({}, S, {hands:S.hands.map(h=>h.slice()), bone:S.bone.slice(), L:S.L.slice(), R:S.R.slice(), score:S.score.map(()=>0), say:S.say.slice(), no:S.no.slice(), o:Object.assign({},S.o,{target:1e9})});
    DO.act(s, p, m);
    for(let i=0;i<200 && s.phase==='play';i++){
      const q = s.turn, mv = DO.moves(s,q);
      if(!mv.length){ DO.act(s, q, {a: s.o.draw && s.bone.length ? 'draw' : 'pass'}); continue; }
      let b = mv[0], bs = -1; for(const x of mv){ const [a,c] = DT[x.t], v = a+c+(a===c?5:0)+Math.random()*4; if(v>bs){ bs = v; b = x; } }
      DO.act(s, q, b);
    }
    const r = s.res; return !r || r.w<0 ? 0 : DO.mate(s,r.w,p) ? r.pts+12 : -r.pts-12;
  },
};

/* ---------- الحريق: القواعد ---------- */
const SU = ['الأسود','الهارد','الشيرية','الديناري'];
const cT = c => c>=104 ? 52 : c%52, cV = q => q===0 || q>=9 ? 10 : q+1;   // الآس والصور بعشرة
/* هل هذه الأوراق مجموعة صحيحة؟ جوكر واحد كحد أقصى في المجموعة */
function meldOf(ids){
  const n = ids.length, nat = ids.filter(c=>c<104), J = ids.filter(c=>c>=104);
  if(n<3 || J.length>1) return null;
  const s = nat.map(c=>cT(c)/13|0), r = nat.map(c=>cT(c)%13);
  if(r.every(x=>x===r[0])) return n<=4 && new Set(s).size===s.length ? {k:'s', c:[...nat,...J], v:cV(r[0])*n} : null;
  if(n>13 || !s.every(x=>x===s[0]) || new Set(r).size!==r.length) return null;
  for(const hi of [0,13]){
    const pos = r.map(x=>x===0?hi:x), lo = Math.min(...pos), mx = Math.max(...pos), by = {}; pos.forEach((q,i)=>by[q]=nat[i]);
    let a = lo, b = mx;
    if(J.length && mx-lo+1===n-1){ if(mx<13) b++; else a--; }
    if(a<0 || b-a+1!==n) continue;
    const c = []; let v = 0; for(let q=a;q<=b;q++){ c.push(by[q]===undefined ? J[0] : by[q]); v += cV(q); }
    return {k:'r', c, v};
  }
  return null;
}
/* أفضل تقسيم للأوراق إلى مجموعات: يفي بحد النزول أولاً ثم ينزّل أكبر عدد */
function bestMelds(ids, need, force = -1){
  const by = Array.from({length:53}, ()=>[]); ids.forEach(c => c===force ? by[cT(c)].push(c) : by[cT(c)].unshift(c));
  const cnt = by.map(a=>a.length), C = [];
  const add = (t, v, low = true) => { const miss = t.filter(x=>!cnt[x]).length; if(!miss) C.push({t, v}); if(cnt[52]) t.forEach((x,i) => { if((i || low) && (miss===0 || (miss===1 && !cnt[x]))) C.push({t:t.map((y,j)=>j===i?52:y), v}); }); };
  for(let s=0;s<4;s++) for(let a=0;a<12;a++) for(let L=3;L<=5 && a+L<=14;L++){
    const t = []; let v = 0, m = 0; for(let q=a;q<a+L;q++){ const x = s*13+q%13; if(!cnt[x] && ++m>1) break; t.push(x); v += cV(q); }
    if(m<=1 && t.length===L) add(t, v, a+L===14);      // الجوكر في أول التسلسل فقط إذا انتهى بالآس
  }
  for(let r=0;r<13;r++) for(const S of [[0,1,2],[0,1,3],[0,2,3],[1,2,3],[0,1,2,3]]){ const t = S.map(s=>s*13+r); if(t.filter(x=>!cnt[x]).length<=1) add(t, cV(r)*t.length); }
  let best = null, bs = -1, nodes = 0; const pick = [], ft = force>=0 ? cT(force) : -1;
  const go = (i, v, n) => {
    const sc = v>=need ? 1e4+n*100+v : v;
    if(sc>bs && n && (ft<0 || pick.some(m=>m.t.includes(ft)))){ bs = sc; best = pick.slice(); best.v = v; best.n = n; }
    if(++nodes>40000) return;
    for(;i<C.length;i++){
      const m = C[i]; if(!m.t.every(x=>cnt[x]>0)) continue;
      m.t.forEach(x=>cnt[x]--); pick.push(m); go(i, v+m.v, n+m.t.length); pick.pop(); m.t.forEach(x=>cnt[x]++);
    }
  };
  go(0,0,0);
  if(!best) return {m:[], v:0, n:0};
  return {m:best.map(m=>meldOf(m.t.map(x=>by[x].pop())).c), v:best.v, n:best.n};
}
const HQ = {
  defs:{lim:31},
  create(players, o){
    const st = {g:'hareeg', n:players.length, o:{need:51, lim:o.lim, jok:players.length===4 ? 4 : 2}, score:players.map(()=>0), out:[], round:0, starter:Math.floor(Math.random()*players.length), say:players.map(()=>''), seq:0};
    HQ.deal(st); return st;
  },
  live: (st,p) => !st.out.includes(p),
  next(st, p){ do p = (p+1)%st.n; while(!HQ.live(st,p)); return p; },
  deal(st){
    const d = shuf(Array.from({length:104+st.o.jok}, (_,i)=>i));
    st.hands = st.say.map((_,p)=>HQ.live(st,p) ? d.splice(0,14) : []); st.disc = [d.pop()]; st.stock = d;
    st.melds = []; st.down = st.say.map(()=>false); st.top = st.o.need; st.drew = false; st.must = -1; st.got = -1; st.flip = 0; st.by = -1; st.took = -1;
    st.say = st.say.map(()=>''); st.phase = 'play'; st.round++; st.res = null; st.turn = st.starter;
  },
  need: (st,p) => st.down[p] ? 0 : st.top,
  /* لا تُشال الورقة المرمية إلا لتنزل في نفس الدور */
  canTake(st, p){
    if(st.phase!=='play' || p!==st.turn || st.drew || !st.disc.length) return false;
    const c = st.disc[st.disc.length-1], b = bestMelds([...st.hands[p], c], HQ.need(st,p), c);
    if(b.n && b.v>=HQ.need(st,p)) return true;
    return st.down[p] && st.melds.some(m=>meldOf([...m.c,c]));
  },
  act(st, p, a){
    if(st.phase!=='play' || p!==st.turn) return null;
    const h = st.hands[p], held = c => h.includes(c), drop = c => h.splice(h.indexOf(c),1);
    if(a.a==='draw'){
      if(st.drew) return null;
      if(!st.stock.length){ if(st.flip || st.disc.length<2){ HQ.end(st,-1); return {snd:'pass'}; } const t = st.disc.pop(); st.stock = shuf(st.disc); st.disc = [t]; st.flip = 1; }
      st.got = st.stock.pop(); h.push(st.got); st.drew = true; st.say[p] = 'سحب'; return {snd:'card'};
    }
    if(a.a==='take'){ if(!HQ.canTake(st,p)) return null; st.must = st.got = st.disc.pop(); st.took = st.by; h.push(st.must); st.drew = true; st.say[p] = 'شال المرمية'; return {snd:'card'}; }
    if(!st.drew) return null;
    if(a.a==='untake'){ if(st.must<0) return null; drop(st.must); st.disc.push(st.must); st.must = st.got = st.took = -1; st.drew = false; st.say[p] = ''; return {snd:'card'}; }
    if(a.a==='down'){
      if(!Array.isArray(a.m) || !a.m.length) return null;
      const all = a.m.flat(); if(new Set(all).size!==all.length || !all.every(held)) return null;
      if(st.must>=0 && !all.includes(st.must)) return null;
      const M = a.m.map(meldOf); if(!M.every(Boolean)) return null;
      const v = M.reduce((s,m)=>s+m.v, 0); if(v<HQ.need(st,p)) return null;
      if(!st.down[p]){ st.top = v+1; st.down[p] = true; st.say[p] = 'نزل بـ '+v; } else st.say[p] = 'نزّل مجموعة';
      all.forEach(drop); st.must = -1; M.forEach(m=>st.melds.push({p, c:m.c}));
      if(!h.length) HQ.end(st,p,st.took); return {snd:'down'};
    }
    if(a.a==='lay'){
      const m = st.melds[a.m]; if(!m || !st.down[p] || !held(a.c) || (st.must>=0 && a.c!==st.must)) return null;
      const x = meldOf([...m.c,a.c]); if(!x) return null;
      m.c = x.c; drop(a.c); st.must = -1; st.say[p] = 'ركّب ورقة';
      if(!h.length) HQ.end(st,p,st.took); return {snd:'card'};
    }
    if(a.a==='disc'){
      if(!held(a.c) || st.must>=0) return null;
      drop(a.c); st.disc.push(a.c); st.by = p; st.took = -1; st.say[p] = '';
      if(!h.length) HQ.end(st,p); else { st.turn = HQ.next(st,p); st.drew = false; st.got = -1; }
      return {snd:'card'};
    }
    return null;
  },
  pen: h => h.reduce((s,c)=>s+(c>=104 ? 3 : 1), 0),   // الورقة بنقطة والجوكر بثلاث
  /* الفائز تنقص منه نقطة. ومن خلّص بالتنزيل من ورقة رماها زميله فهي «خمسين»: الرامي يزيد 3 */
  end(st, w, from = -1){
    const pen = st.hands.map((h,p)=>w<0 || !HQ.live(st,p) ? 0 : p===w ? -1 : HQ.pen(h)+(p===from ? 3 : 0));
    pen.forEach((v,p)=>st.score[p] += v);
    const burnt = pen.map((_,p)=>p).filter(p=>HQ.live(st,p) && st.score[p]>=st.o.lim).sort((a,b)=>st.score[b]-st.score[a]);
    st.out.push(...burnt); st.res = {w, pen, burnt, fifty:w>=0 && from>=0 ? from : -1};
    if(st.n-st.out.length<=1) st.phase = 'end';
    else { st.starter = w>=0 && HQ.live(st,w) ? w : HQ.next(st, st.starter); st.phase = 'round'; }
  },
  view: (st, i) => st.phase==='play' ? Object.assign({}, st, {hands:st.hands.map((h,p)=>p===i?h:hide(h)), stock:hide(st.stock), got:st.turn===i || st.must>=0 ? st.got : -1}) : st,
  rank: st => [...st.say.map((_,i)=>i).filter(i=>HQ.live(st,i)), ...st.out.slice().reverse()],
  ai(st, p){
    const h = st.hands[p], L = AI_LEVEL;
    if(!st.drew) return {a: HQ.canTake(st,p) && !(L===1 && Math.random()<.5) ? 'take' : 'draw'};
    const b = bestMelds(h, HQ.need(st,p), st.must);
    if(b.n && b.v>=HQ.need(st,p) && !(L===1 && st.must<0 && Math.random()<.3)) return {a:'down', m:b.m};
    if(st.down[p]) for(const c of st.must>=0 ? [st.must] : h){ const m = st.melds.findIndex(x=>meldOf([...x.c,c])); if(m>=0) return {a:'lay', c, m}; }
    if(st.must>=0) return {a:'untake'};
    const seen = {}; [...st.disc, ...st.melds.flatMap(m=>m.c)].forEach(c=>seen[cT(c)] = (seen[cT(c)]||0)+1);
    const keep = c => {                            // قيمة الاحتفاظ بالورقة
      if(c>=104) return 999;
      const rest = h.filter(x=>x!==c), t = cT(c), s = t/13|0, r = t%13, has = x => rest.some(y=>cT(y)===x), left = x => 2-(seen[x]||0)-rest.filter(y=>cT(y)===x).length;
      let v = has(t) ? -2 : 0;
      for(let q=0;q<4;q++) if(q!==s && has(q*13+r)) for(let z=0;z<4;z++) if(z!==s && z!==q) v += L>=3 ? left(z*13+r)*1.2 : 1.6;
      for(const d of [-2,-1,1,2]){ const q = r+d; if(q<0 || q>13 || (r===0 && d<0)) continue; const x = s*13+q%13; if(!has(x)) continue;
        const need = Math.abs(d)===2 ? [r+d/2] : [r-d, r+2*d]; need.forEach(w => { if(w>=0 && w<=13) v += L>=3 ? left(s*13+w%13)*1.3 : 1.8; }); }
      if(!st.down[p]) v += cV(r)*.12;
      if(L>=3 && st.melds.some(m=>meldOf([...m.c,c]))) v += st.down[p] ? 0 : 3;
      return v;
    };
    const safe = new Set(bestMelds(h, 999).m.flat());
    return {a:'disc', c:aiPickScored(h.map(c=>({mv:c, sc:-keep(c)-(safe.has(c)?60:0)})).filter((x,_,A)=>x.mv<104 || A.length===1))};
  },
};
DO.ai = mixed(DO.ai); HQ.ai = mixed(HQ.ai);

/* =====================================================================
   إدارة المباراة — فوق غرف ليدو نفسها (أونلاين وبلوتوث ونفس الجهاز والجهاز)
===================================================================== */
const TB = {domino:DO, hareeg:HQ};
const isTB = () => !!TB[pg.game] && currentGame===pg.game;
prefs.tb = prefs.tb || {};
const tbo = g => Object.assign({}, TB[g].defs, prefs.tb[g]);
let T = null, tbSel = [], tbSeen = -1, tbWait = 0, tbSort = 0, tbTap = 0;
const tbLocal = () => !pg.online && !pg.ai;
const tbMe = () => tbLocal() ? T.turn : pg.myIdx;
const tbBot = p => (pg.ai && p!==0) || !!(pg.players[p]||{}).bot;
const tbMine = () => T && T.phase==='play' && (tbLocal() ? TB[T.g].open || tbSeen===T.turn : T.turn===pg.myIdx);

function tbOptions(box, redraw){
  const g = pg.game, o = tbo(g), set = (k,v) => { (prefs.tb[g] = prefs.tb[g]||{})[k] = v; keep('aj_ui', prefs); redraw(); };
  const mk = (title, vals, k, fmt, cur = o[k]) => { const p = document.createElement('p'); p.className = 'optP'; p.textContent = title; const c = document.createElement('div'); c.className = 'wbChips'; box.append(p,c); wbChips(c, vals, cur, fmt, v=>set(k,v)); };
  if(TB[g].opts) return TB[g].opts(mk, o);
  if(g==='domino'){
    const n = pg.ai || currentScreenId()==='gameMenuScreen' ? aiFoes+1 : currentScreenId()==='pgSetupScreen' ? pg.count : 4;
    if(n===4) mk('أربعة لاعبين:', [true,false], 'team', v=>v?'شراكة 2 ضد 2':'كل واحد براه');
    mk('الفوز عند:', [51,101,151], 'target', v=>v);
    mk('ما عندك حجر مناسب:', [true,false], 'draw', v=>v?'اسحب':'باص');
  } else {
    mk('يتحرق عند:', [21,31,51], 'lim', v=>v, tbLim(o));
  }
}
const tbLim = o => [21,31,51].includes(o.lim) ? o.lim : 31;
function tbOptsIn(host, redraw){ let b = host.querySelector('.tbMore'); if(!b){ b = document.createElement('div'); b.className = 'tbMore'; host.prepend(b); } b.innerHTML = ''; if(TB[pg.game]) tbOptions(b, redraw); }

function tbNew(){
  const o = tbo(pg.game); if(pg.game==='hareeg') o.lim = tbLim(o);
  const seats = PG_SEATS[pg.players.length]; pg.players.forEach((p,i)=>{ p.seat = seats[i]; p.bot = false; });
  T = TB[pg.game].create(pg.players, o); tbPush('pstart'); tbBegin();
}
function tbPush(t, fx){
  T.seq++;
  if(pg.online && pg.isHost) pPeerIds.forEach((id,k) => pnet && pnet.send({t, players:t==='pstart'?pg.players:undefined, state:TB[T.g].view(T,k+1), fx}, id));
}
function tbBegin(){
  pg.phase = 'play'; tbSel = []; tbSeen = -1; tbWait = 0; $('tbRes').hidden = true; $('tbChain').innerHTML = '';
  $('tbPlayScreen').dataset.g = T.g; showScreen('tbPlayScreen'); startMusic(); tbPaint(); tbTick();
}
/* كل حركة تمر من هنا: على المضيف مباشرة، أو تُرسل له */
function tbDo(a){
  if(!tbMine() || Date.now()<tbWait) return;
  if(pg.online && !pg.isHost){ tbWait = Date.now()+1500; pgSendHost(Object.assign({t:'pact'}, {k:a})); return; }
  tbAct(T.turn, a);
}
function tbAct(p, a){
  const fx = TB[T.g].act(T, p, a); if(!fx) return false;
  tbSel = []; tbPush('pstate', fx); tbAfter(fx); return true;
}
function tbAfter(fx){
  if(TB[T.g].after) return TB[T.g].after(fx);
  const s = fx && fx.snd;
  if(s==='tile'){ SND.wood(); vib(12); } else if(s==='lock'){ SND.wood(); fxHit(); toast('قفلت! 🔒'); }
  else if(s==='down'){ SND.card(); setTimeout(()=>SND.pop(), 90); vib([15,30,15]); } else if(s==='pass') SND.pop(); else if(s) SND.card();
  tbPaint();
  if(T.phase!=='play'){ if(T.phase==='end') clearSave(); const f = T.res.fifty>=0; if(f) setTimeout(tbFifty, 450, T.seq); setTimeout(tbResult, f ? 3300 : 900, T.seq); } else tbTick();
}
function tbTick(){
  if(!T || pg.phase!=='play' || (pg.online && !pg.isHost) || T.phase!=='play' || !tbBot(T.turn)) return;
  const p = T.turn, q = T.seq;
  aiLater(() => {
    if(pg.phase!=='play' || !T || T.seq!==q || T.phase!=='play') return;
    if(!tbAct(p, TB[T.g].ai(T,p))) tbAct(p, {a:T.g==='marfain' ? 'roll' : T.g==='domino' ? 'pass' : T.drew ? 'disc' : 'draw', c:T.hands[p][0]});
  }, T.g==='hareeg' && T.drew ? 650 : 820);
}
/* «خمسين»: تصميم أبو جنان يملأ الشاشة */
function tbFifty(seq){
  if(!T || T.seq!==seq || currentScreenId()!=='tbPlayScreen') return;
  const d = document.createElement('div'); d.className = 'tb50'; d.setAttribute('role','status');
  d.innerHTML = '<img src="assets/tb/fifty.webp" alt="خمسين"><b>'+esc(tbNm(T.res.w))+(tbNm(T.res.w)==='أنت' ? ' خلّصت' : ' خلّص')+' بالخمسين!</b><span>الورقة رماها '+(tbNm(T.res.fifty)==='أنت' ? 'أنت' : esc(tbNm(T.res.fifty)))+': +3</span>';
  $('tbPlayScreen').append(d); SND.win(); vib([60,40,60,40,160]); if(tbLocal() || T.res.w===pg.myIdx) confetti();
  setTimeout(()=>d.remove(), 2850);
}
function tbResult(seq){
  if(!T || T.seq!==seq || T.phase==='play' || currentScreenId()!=='tbPlayScreen') return;
  const r = T.res, end = T.phase==='end', D = T.g==='domino', w = r.w;
  const mine = !tbLocal() && w>=0 && (D ? DO.mate(T,w,pg.myIdx) : w===pg.myIdx);
  $('tbResT').textContent = w<0 ? (D ? 'قفلت وتعادل!' : 'خلص الورق') : mine ? 'كسبت الجولة!' : D && T.o.team ? tbNm(w)+' وشريكه كسبوا' : tbNm(w)+' كسب الجولة';
  $('tbResS').textContent = w<0 ? 'لا نقاط في هذه الجولة' : D ? (r.locked ? 'قفلت، وأقل نقاط تكسب: ' : '')+'+'+r.pts+' نقطة' : (r.fifty>=0 ? 'خمسين! الورقة من '+(r.fifty===pg.myIdx && !tbLocal() ? 'عندك' : 'عند '+tbNm(r.fifty))+' (+3). ' : '')+(r.burnt.length ? r.burnt.map(tbNm).join(' و')+(r.burnt.length>1?' اتحرقوا 🔥':r.burnt[0]===pg.myIdx && !tbLocal() ? ' اتحرقت 🔥':' اتحرق 🔥') : r.fifty>=0 ? '' : 'الباقون يحسبون ورقهم');
  $('tbResL').innerHTML = T.score.map((v,p)=>{
    const h = T.hands[p]; return `<div class="${p===w||(D&&w>=0&&DO.mate(T,p,w))?'w':''}"><img src="${pgColor(pg.players[p].seat).img}" alt=""><b>${esc(tbNm(p))}</b><span class="mini">${h.map(c=>D?tileH(c):cardH(c)).join('')}</span><em dir="ltr">${v}<small>${D?(p===w||(w>=0&&DO.mate(T,p,w))?'+'+r.pts:''):r.pen[p] ? (r.pen[p]>0?'+':'')+r.pen[p] : ''}</small></em></div>`; }).join('');
  $('tbResN').textContent = D ? 'الفوز عند '+T.o.target : 'يتحرق من يصل '+T.o.lim;
  const b = $('tbNext'), can = !pg.online || pg.isHost; b.disabled = !can;
  b.textContent = !can ? 'بانتظار المضيف…' : end ? 'النتيجة النهائية' : 'الجولة التالية';
  b.onclick = () => { if(!T || T.phase==='play') return; if(T.phase==='end'){ if(pg.online) pgBroadcast({t:'pend'}); return tbFinish(); } TB[T.g].deal(T); tbSeen = -1; tbSel = []; tbPush('pstate'); $('tbRes').hidden = true; tbPaint(); tbTick(); };
  $('tbRes').hidden = false; if(mine || (tbLocal() && w>=0)) SND.pop();
  if(end && !can) setTimeout(()=>{ if(T && T.phase==='end' && pg.phase==='play') tbFinish(); }, 9000);
}
function tbFinish(){
  if(pg.phase==='end') return; pg.phase = 'end'; aiStop();
  const order = TB[T.g].rank(T), D = T.g==='domino', md = ['🥇','🥈','🥉','🏅'], won = tbLocal() || (D ? DO.mate(T,order[0],pg.myIdx) : order[0]===pg.myIdx);
  recordWin(won); clearSave();
  $('pgMedals').innerHTML = order.map((p,k)=>`<div class="kMedal"><span class="rank">${md[D&&T.o.team ? k>>1 : k]}</span><img src="${pgColor(pg.players[p].seat).img}" alt="" style="width:26px;height:26px;object-fit:contain"><span>${esc(tbNm(p))}</span>${TB[T.g].pts ? `<span class="pts">${TB[T.g].pts(T,p)}</span>` : `<span class="pts" dir="ltr">${T.score[p]}</span>`}</div>`).join('');
  $('pgResTitle').textContent = won && !tbLocal() ? 'فزت بالمباراة! 🎉' : 'انتهت المباراة';
  $('pgResMsg').textContent = 'الفائز: '+(D && T.o.team ? tbNm(order[0])+' و'+tbNm(order[1]) : tbNm(order[0]))+' 🏆';
  $('pgResHint').textContent = pg.online ? (pg.isHost ? 'اضغط «جولة جديدة» لمباراة أخرى مع نفس اللاعبين' : 'المضيف يبدأ المباراة التالية') : '';
  showScreen('pgScoreScreen'); celebrate(won);
}
const tbNm = p => !tbLocal() && p===pg.myIdx ? 'أنت' : pgName(p);

/* ---------- ربطها بدورة ليدو الموجودة ---------- */
{ const f = pgStartMatch; pgStartMatch = () => isTB() ? tbNew() : f(); }
{ const f = pgBeginFromState; pgBeginFromState = st => { if(!isTB()) return f(st); T = st; tbBegin(); }; }
{ const f = pgApplyState; pgApplyState = (st, fx) => {
    if(!isTB()) return f(st, fx);
    if(T && T.seq>=st.seq) return;
    const fresh = T && T.phase!=='play' && st.phase==='play'; T = st; tbWait = 0;
    tbSel = tbSel.filter(c=>T.hands[pg.myIdx].includes(c)); if(fresh){ $('tbRes').hidden = true; tbSel = []; } tbAfter(fx);
  }; }
{ const f = pgHostAction; pgHostAction = (i, d) => { if(!isTB()) return f(i, d); if(pg.phase!=='play' || !T || !d.k) return; pg.players[i].bot = false; if(T.turn===i) tbAct(i, d.k); }; }
{ const f = pgRenderSetup; pgRenderSetup = () => { f(); tbOptsIn($('pgDiceOpt').parentElement.querySelector('.tbHost') || tbHostBox($('pgDiceOpt')), pgRenderSetup); }; }
{ const f = pgRenderLobby; pgRenderLobby = () => { f(); if(pg.isHost) tbOptsIn($('pgHostOpts').querySelector('.tbHost') || tbHostBox($('pgDiceOpt2')), pgRenderLobby); }; }
function tbHostBox(after){ const d = document.createElement('div'); d.className = 'tbHost'; after.after(d); return d; }
function pgDropped(i){                              // لاعب انقطع: الجهاز يلعب مكانه حتى يرجع
  if(!isTB() || !T || !pg.players[i]) return false;
  pg.players[i].bot = true; toast(pgName(i)+' انقطع، والجهاز يلعب مكانه'); tbPaint(); if(pg.phase==='play') tbTick(); return true;
}
{ const f = aiRenderLevel; aiRenderLevel = () => {
    f(); if(!TB[currentGame]) return; pg.game = currentGame;
    const ex = $('aiExtra'), open = ex.dataset.open==='1', o = tbo(currentGame); tbOptions(ex, aiRenderLevel);
    const d = document.createElement('details'); d.open = open; d.ontoggle = () => ex.dataset.open = d.open ? '1' : '';
    d.innerHTML = '<summary><b>خيارات المباراة</b><span>'+[aiFoes===1?'خصم واحد':aiFoes+' خصوم', ...(currentGame==='domino' ? [aiFoes===3 && o.team && 'شراكة', 'من '+o.target] : TB[currentGame].sum ? [TB[currentGame].sum(o)] : ['يتحرق عند '+tbLim(o)])].filter(Boolean).join(' · ')+'</span></summary>';
    d.append(...ex.childNodes); ex.append(d);
  }; }
{ const f = snapshot; snapshot = () => {
    if(currentScreenId()!=='tbPlayScreen') return f();
    if(pg.online || pg.phase!=='play' || !T || T.phase==='end') return null;
    return {g:T.g, ai:pg.ai, pg:{players:pg.players, myIdx:pg.myIdx}, s:T};
  }; }
{ const f = resumeSaved; resumeSaved = () => {
    if(!TB[saved.g]) return f();
    const v = cp(saved); resuming = true;
    try{
      openGameMenu(v.g); aiStop(); if(v.ai) aiSetLevel(v.lvl||2);
      pgLeaveAll(); pg.game = v.g; pg.online = false; pg.isHost = true; pg.ai = !!v.ai; pg.players = v.pg.players; pg.myIdx = v.pg.myIdx; pg.count = pg.players.length;
      T = v.s; tbBegin(); if(T.phase==='round') tbResult(T.seq);
    } finally { resuming = false; }
  }; }

/* =====================================================================
   الواجهة
===================================================================== */
const pc = (i, n) => (i/(n-1)*100).toFixed(3)+'%';
const cardH = (c, cls = '', x = '') => { const t = c===-1 ? 53 : cT(c); return `<i class="cd ${cls}" style="background-position:${pc(t%13,13)} ${pc(t/13|0,5)}" ${x}></i>`; };
const tIdx = (a,b) => { if(a>b) [a,b] = [b,a]; return a*7-a*(a-1)/2+b-a; };
const tileH = (t, cls = '', x = '') => { const i = t===-1 ? 28 : t; return `<i class="tl ${cls}" style="background-position:${pc(i%8,8)} ${pc(i/8|0,4)}" ${x}></i>`; };
const cardN = c => c>=104 ? 'جوكر' : ['آس','2','3','4','5','6','7','8','9','10','ولد','بنت','شايب'][cT(c)%13]+' '+SU[cT(c)/13|0];

{ const s = document.createElement('section'); s.id = 'tbPlayScreen'; s.className = 'screen';
  s.innerHTML = `<div class="panel"><div id="tbPs"></div>
  <div id="tbSay"><img src="assets/tb/host.webp" alt=""><p id="tbMsg" role="status" aria-live="polite"></p><div id="tbBone"></div></div>
  <div id="tbFelt"><div id="tbChain"></div><div id="tbPiles"></div><div id="tbMelds"></div></div>
  <div id="tbHand"></div><div id="tbBtns"></div><button id="tbQuitBtn" hidden></button></div>
  <div id="tbRes" hidden><div class="tbResC" role="dialog" aria-labelledby="tbResT"><h2 id="tbResT"></h2><p id="tbResS"></p><div id="tbResL"></div><small id="tbResN"></small><button class="btn gold wideBtn" id="tbNext"></button></div></div>`;
  $('snPlayScreen').after(s);
  $('rulesSnake').insertAdjacentHTML('afterend', `<ol class="rulesList" id="rulesDomino" style="display:none">
    <li><b>من لاعبَين إلى أربعة</b>، 28 حجراً، ولكل لاعب <b>7 أحجار</b>. والأربعة يلعبون <b>شراكة</b> (المتقابلان) أو كل واحد براه.</li>
    <li><b>البداية:</b> صاحب أعلى <b>دوش</b> يبدأ به الجولة الأولى، وبعدها يبدأ من كسب الجولة السابقة.</li>
    <li>في دورك ركّب حجراً يطابق أحد الطرفين. والدوش يركب بالعرض.</li>
    <li><b>ما عندك حجر مناسب؟</b> تسحب من الباقي حتى تجد، وإن خلص الباقي تقول <b>باص</b>. ويمكن اختيار «باص» مباشرة من الخيارات.</li>
    <li><b>الجولة</b> لمن يخلّص أحجاره أولاً، ويأخذ مجموع نقاط أحجار خصومه.</li>
    <li><b>قفلت؟</b> إذا ما بقي لأحد حجر يركب، يكسب صاحب أقل نقاط. ولو تعادل خصمان فلا نقاط لأحد.</li>
    <li><b>المباراة</b> لأول من يصل 101 نقطة (أو 51 أو 151 حسب اختياركم).</li></ol>
  <ol class="rulesList" id="rulesHareeg" style="display:none">
    <li><b>من لاعبَين إلى أربعة</b>، بكشتينتين، ولكل لاعب <b>14 ورقة</b>. الجواكر <b>اتنين</b> لو كنتم 2 أو 3، و<b>أربعة</b> لو كنتم 4. اللعب للتسلية بلا أي رهان.</li>
    <li><b>في دورك:</b> اسحب ورقة، ثم نزّل ما تقدر عليه، ثم ارمِ ورقة واحدة.</li>
    <li><b>المجموعات:</b> 3 أو 4 أوراق بنفس الرقم من نقشات مختلفة، أو 3 فأكثر <b>متسلسلة</b> من نقشة واحدة. الآس يجي قبل الاتنين أو بعد الشايب.</li>
    <li><b>أول نزول:</b> مجموع مجموعاتك <b>51 فأكثر</b>. ومن ينزل بعدك لازم يكون <b>أعلى من أعلى لاعب نزل</b>. الصور والآس بعشرة، والباقي بقيمته.</li>
    <li><b>الجوكر</b> يحل محل أي ورقة، وواحد فقط في كل مجموعة.</li>
    <li><b>بعد نزولك</b> تركّب أوراقك على أي مجموعة في الطاولة، لك أو لغيرك.</li>
    <li><b>الورقة المرمية</b> تشيلها فقط لو بتنزّلها في نفس الدور، أو بتكمّل بيها نزولك.</li>
    <li><b>نهاية الجولة:</b> من يخلّص ورقه <b>تنقص منه نقطة</b>. والباقون: كل ورقة <b>بنقطة</b> والجوكر <b>بثلاث</b>.</li>
    <li><b>الخمسين:</b> لو نزّلت كل ورقك من ورقة رماها زميلك القبلك، يزيد هو <b>3 نقاط</b> فوق ورقه.</li>
    <li><b>من يصل 31 يتحرق</b> ويطلع، وآخر واحد يبقى هو الفائز.</li>
    <li>لو خلص ورق السحب يُخلط المرمي مرة واحدة، وإن خلص تاني تنتهي الجولة بلا حساب.</li></ol>`);
}
PLAY_SCREENS.push('tbPlayScreen'); EXITS.tbPlayScreen = ['tbQuitBtn',1]; BOARDS.tbPlayScreen = '#tbFelt';
$('tbQuitBtn').onclick = () => { pgLeaveAll(); goHub(); };
COACH.domino = [['#tbHand','هذه أحجارك. الحجر <b>المرفوع</b> يركب، فاضغطه.'],['#tbFelt','ركّب على أي من <b>الطرفين</b>. ولو ركب في الاتنين اختر الجهة.'],['#tbPs','خلّص أحجارك قبل غيرك وتأخذ نقاط أحجارهم. أول من يصل الهدف يفوز.']];
COACH.hareeg = [['#tbPiles','كل دور يبدأ بـ<b>سحب ورقة</b>. والمرمية تشيلها فقط لو بتنزّلها.'],['#tbHand','اجمع نفس الرقم، أو تسلسل من نفس النقشة. لما تصل <b>51</b> يظهر زر «انزل».'],['#tbBtns','في آخر دورك <b>اختر ورقة وارمها</b>. وكل ورقة تبقى في يدك تقرّبك من الحريق!']];

function tbPaint(){
  if(!T || currentScreenId()!=='tbPlayScreen') return;
  if(TB[T.g].paint) return TB[T.g].paint();
  const D = T.g==='domino';
  $('tbPs').innerHTML = pg.players.map((p,i)=>{
    const n = T.hands[i].length, out = !D && !HQ.live(T,i), s = T.say[i];
    return `<div class="tbP${T.phase==='play'&&T.turn===i?' on':''}${out?' out':''}${D&&T.o.team?' t'+i%2:''}">${s?`<u>${s}</u>`:''}<span><img src="${pgColor(p.seat).img}" alt=""><b>${esc(tbNm(i))}</b></span><small>${out?'محروق 🔥':D?arN(n,'حجر','حجران','أحجار','حجراً'):arN(n,'ورقة','ورقتان','ورقات','ورقة')}</small><em dir="ltr">${T.score[i]}</em></div>`;
  }).join('');
  $('tbMsg').innerHTML = tbMsg(); $('tbSay').classList.toggle('me', tbMine());
  D ? doPaint() : hqPaint();
}
function tbMsg(){
  if(T.phase!=='play') return 'انتهت الجولة';
  if(tbLocal() && tbSeen!==T.turn) return 'الدور عند <b>'+esc(pgName(T.turn))+'</b>';
  if(!tbMine()) return 'دور <b>'+esc(tbNm(T.turn))+'</b>…';
  if(T.g==='domino'){
    const e = DO.ends(T);
    if(T.must>=0) return 'دورك: ابدأ بـ <b>'+DT[T.must].join(' و')+'</b>';
    if(!e) return 'دورك: ابدأ بأي حجر';
    if(tbSel.length) return 'اختر الجهة';
    return DO.moves(T,tbMe()).length ? 'دورك: العب <b>'+(e[0]===e[1] ? e[0] : e[0]+' أو '+e[1])+'</b>' : T.o.draw && T.bone.length ? 'ما عندك حجر مناسب، اسحب' : 'ما عندك حجر مناسب';
  }
  if(!T.drew) return HQ.canTake(T,tbMe()) ? 'دورك: اسحب، أو شيل المرمية' : 'دورك: اسحب ورقة';
  if(T.must>=0) return 'نزّل '+cardN(T.must)+' أو رجّعها';
  if(T.down[tbMe()]) return tbSel.length===1 ? 'ارمها، أو ركّبها على مجموعة' : 'نزّل وركّب، ثم ارمِ ورقة';
  return tbSel.length===1 ? 'ارمِ الورقة لإنهاء دورك' : 'لأول نزول تحتاج <b>'+T.top+'</b> أو أكثر';
}
/* نفس الجهاز: الأوراق مغطّاة حتى يستلم صاحب الدور الجوال */
function tbCurtain(){
  if(!tbLocal() || tbSeen===T.turn || T.phase!=='play') return false;
  $('tbHand').innerHTML = '<div class="tbCur"><b>أدّي الجوال لـ '+esc(pgName(T.turn))+'</b><button class="btn gold">أنا '+esc(pgName(T.turn))+'، ورّيني</button></div>';
  $('tbHand').querySelector('button').onclick = () => { tbSeen = T.turn; tbPaint(); if(!(prefs.seen||{})[currentGame]) coachStart(); }; $('tbBtns').innerHTML = ''; return true;
}
const btns = L => { $('tbBtns').innerHTML = L.map((b,i)=>`<button class="btn ${b[2]?'gold':'ghost'}" data-i="${i}">${b[0]}</button>`).join(''); $('tbBtns').querySelectorAll('button').forEach(b=>b.onclick = L[+b.dataset.i][1]); };

/* ---------- طاولة الضمنة: السلسلة تلفّ داخل الطاولة ---------- */
function doLay(st, W){
  const f = st.first, dbl = f[0]===f[1], out = [{k:'F', t:tIdx(...f), x:0, y:0, r:dbl?0:f[0]<f[1]?-90:90}];
  for(const [key,d0,vd] of [['R',1,1],['L',-1,-1]]){
    let d = d0, x = d*(dbl?.5:1), y = 0, hh = dbl?1:.5, cx = dbl?0:d*.5;
    st[key].forEach(([a,b],i) => {
      const D2 = a===b, L = D2?1:2, lo = a<b;
      if((x+d*L)*d <= W/2+.01){
        out.push({k:key+i, t:tIdx(a,b), x:x+d*L/2, y, r:D2?0:(lo?-d:d)<0?-90:90, d}); x += d*L; hh = D2?1:.5; cx = x-d*.5;
      } else {
        const cy = y+vd*(hh+1); out.push({k:key+i, t:tIdx(a,b), x:cx, y:cy, r:(lo?-vd:vd)<0?0:180}); y = cy+vd*.5; d = -d; x = cx+d*.5; hh = .5;
      }
    });
  }
  return out;
}
const bbox = P => { let a=9e9,b=-9e9,c=9e9,e=-9e9; P.forEach(p=>{ const h = p.r%180===0, w = h?.5:1, v = h?1:.5; a=Math.min(a,p.x-w); b=Math.max(b,p.x+w); c=Math.min(c,p.y-v); e=Math.max(e,p.y+v); }); return [a,b,c,e]; };
function doPaint(){
  const box = $('tbChain'), F = $('tbFelt'), me = tbMe(), my = tbMine(), fw = F.clientWidth-34, fh = F.clientHeight-34;
  $('tbBone').innerHTML = T.o.draw && T.bone.length ? `${tileH(-1)}<b>${T.bone.length}</b>` : ''; $('tbPiles').innerHTML = $('tbMelds').innerHTML = '';
  if(!T.first){ box.innerHTML = '<p class="empt">الطاولة فاضية</p>'; }
  else {
    box.querySelector('.empt') && (box.innerHTML = '');
    const pick = tbSel.length && my ? DO.fits(T,tbSel[0]) : [];
    const G = {first:T.first, L:T.L.slice(), R:T.R.slice(), must:-1}; pick.forEach(s=>DO.put(G,tbSel[0],s));
    let best = null, u = 0;
    for(const W of [8,10,12,14,16,18]){ const P = doLay(G,W), B = bbox(P), k = Math.min(fw/(B[1]-B[0]), fh/((B[3]-B[2])*1.04), 46); if(k>u+.4){ u = k; best = [P,B]; } }
    const [P,B] = best, ox = (B[0]+B[1])/2, oy = (B[2]+B[3])/2, live = new Set();
    P.forEach(p => {
      const gh = (p.k==='L'+T.L.length || p.k==='R'+T.R.length) && p.k!=='F', id = 'dm'+p.k; live.add(id);
      let e = document.getElementById(id);
      if(!e){ e = document.createElement(gh?'button':'div'); e.id = id; e.className = 'dm in'; e.innerHTML = tileH(p.t); box.append(e); }
      if(gh){ e.className = 'dm ghost'; e.setAttribute('aria-label', p.k[0]==='L'?'الطرف الأيسر':'الطرف الأيمن'); const s = p.k[0]; e.onclick = () => tbDo({a:'play', t:tbSel[0], s}); }
      e.style.cssText = `--u:${u}px;transform:translate(${(p.x-ox)*u}px,${(p.y-oy)*u*1.04}px) rotate(${p.r}deg)`;
    });
    [...box.children].forEach(e=>{ if(!live.has(e.id)) e.remove(); });
    if(!pick.length) box.querySelectorAll('.ghost').forEach(e=>e.remove());
  }
  if(tbCurtain()) return;
  const h = T.hands[me], can = my ? h.filter(t=>DO.fits(T,t).length) : [];
  $('tbHand').innerHTML = '<div class="tiles" style="--n:'+Math.min(9,Math.max(7,Math.ceil(h.length/(h.length>9?2:1))))+'">'+h.map(t=>`<button data-t="${t}" class="${can.includes(t)?'ok':my?'no':''}${tbSel[0]===t?' sel':''}" aria-label="حجر ${DT[t].join(' و')}">${tileH(t)}</button>`).join('')+'</div>';
  $('tbHand').querySelectorAll('button').forEach(b=>b.onclick = () => {
    const t = +b.dataset.t; if(!my) return; const f = DO.fits(T,t);
    if(!f.length){ vib(30); return toast('هذا الحجر لا يركب الآن'); }
    const e = DO.ends(T); if(f.length===1 || (e && e[0]===e[1])) return tbDo({a:'play', t, s:f[f.length-1]});
    tbSel = tbSel[0]===t ? [] : [t]; SND.pop(); tbPaint();
  });
  btns(!my || can.length ? [] : T.o.draw && T.bone.length ? [['اسحب حجراً ('+T.bone.length+')', ()=>tbDo({a:'draw'}), 1]] : [['باص', ()=>tbDo({a:'pass'}), 1]]);
}

/* ---------- طاولة الحريق ---------- */
function hqOrder(h){
  const b = bestMelds(h, 999), g = b.m, used = new Set(g.flat()), rest = h.filter(c=>!used.has(c));
  rest.sort(tbSort ? (a,b)=>(cT(a)%13-cT(b)%13)||cT(a)-cT(b) : (a,b)=>cT(a)-cT(b)); return [...g, rest].filter(x=>x.length);
}
function hqPaint(){
  const me = tbMe(), my = tbMine(), shown = !tbLocal() || tbSeen===T.turn, h = T.hands[me], top = T.disc[T.disc.length-1], take = my && HQ.canTake(T,me);
  $('tbChain').innerHTML = $('tbBone').innerHTML = '';
  tbSel = tbSel.filter(c=>h.includes(c));
  $('tbPiles').innerHTML = `<button id="hqStock" class="${my&&!T.drew?'go':''}" aria-label="اسحب ورقة">${cardH(-1)}<small>اسحب · ${T.stock.length}</small></button><button id="hqDisc" class="${take?'go':''}" aria-label="الورقة المرمية">${top===undefined?'<i class="cd nil"></i>':cardH(top)}<small>المرمي</small></button><div class="need">حد النزول<b>${T.top}</b></div>`;
  $('hqStock').onclick = () => { if(my && !T.drew) tbDo({a:'draw'}); };
  $('hqDisc').onclick = () => {
    if(!my) return;
    if(!T.drew) return take ? tbDo({a:'take'}) : toast('تشيل المرمية فقط لو بتنزّلها الآن');
    if(tbSel.length===1) tbDo({a:'disc', c:tbSel[0]});
  };
  const one = my && T.drew && T.down[me] && tbSel.length===1 ? tbSel[0] : -1;
  $('tbMelds').innerHTML = T.melds.length ? T.melds.map((m,i)=>`<button class="ml${one>=0&&meldOf([...m.c,one])?' go':''}" data-m="${i}" style="--c:${pgColor(pg.players[m.p].seat).hi}" aria-label="مجموعة ${esc(tbNm(m.p))}">${m.c.map(c=>cardH(c)).join('')}</button>`).join('') : '<p class="empt">لم ينزل أحد بعد</p>';
  $('tbMelds').querySelectorAll('.ml').forEach(b=>b.onclick = () => { if(one>=0) b.classList.contains('go') ? tbDo({a:'lay', c:one, m:+b.dataset.m}) : toast('هذه الورقة لا تركب هنا'); });
  if(tbCurtain()) return;
  if(!shown || !HQ.live(T,me)){ $('tbHand').innerHTML = '<div class="tbCur"><b>اتحرقت 🔥</b><span>تابع الباقين حتى نهاية المباراة</span></div>'; btns([]); return; }
  const G = hqOrder(h), flat = G.flat(), cut = Math.ceil(flat.length/2), gi = new Map(); G.forEach((g,i)=>g.forEach(c=>gi.set(c, i<G.length-1 || G.length===1&&meldOf(g) ? i : -1)));
  const row = a => `<div class="hrow">${a.map(c=>`<button data-c="${c}" class="${tbSel.includes(c)?'sel ':''}${c===T.got&&my?'new ':''}${gi.get(c)>=0?'mk m'+gi.get(c)%4:''}" aria-pressed="${tbSel.includes(c)}" aria-label="${cardN(c)}">${cardH(c)}</button>`).join('')}</div>`;
  $('tbHand').innerHTML = `<div class="cards" style="--n:${Math.max(7,cut)}">${flat.length>7 ? row(flat.slice(0,cut))+row(flat.slice(cut)) : row(flat)}</div>`;
  $('tbHand').querySelectorAll('[data-c]').forEach(b=>b.onclick = () => {
    const c = +b.dataset.c, now = Date.now();
    if(tbSel.length===1 && tbSel[0]===c && now-tbTap<330 && my && T.drew && T.must<0) return tbDo({a:'disc', c});   // ضغطتان = رمي
    tbTap = now; tbSel = tbSel.includes(c) ? tbSel.filter(x=>x!==c) : [...tbSel, c]; SND.pop(); tbPaint();
  });
  const L = [], need = HQ.need(T,me);
  if(my && T.drew){
    if(tbSel.length>=3){
      const m = meldOf(tbSel), b = m ? {m:[m.c], v:m.v, n:tbSel.length} : bestMelds(tbSel, 0);
      if(b.n===tbSel.length) L.push(b.v>=need ? ['نزّل المختار ('+b.v+')', ()=>tbDo({a:'down', m:b.m}), 1] : ['المختار '+b.v+' من '+need, ()=>toast('أول نزول يحتاج '+need+' نقطة')]);
    }
    if(!L.length && tbSel.length!==1){ const b = bestMelds(h, need, T.must); if(b.n && b.v>=need) L.push([need ? 'انزل بـ '+b.v : 'نزّل مجموعاتك', ()=>tbDo({a:'down', m:b.m}), 1]); }
    if(T.must>=0){
      const i = T.down[me] ? T.melds.findIndex(m=>meldOf([...m.c,T.must])) : -1; if(i>=0) L.push(['ركّب '+cardN(T.must), ()=>tbDo({a:'lay', c:T.must, m:i}), !L.length]);
      L.push(['رجّعها', ()=>tbDo({a:'untake'})]);
    } else if(tbSel.length===1) L.push(['ارمِ '+cardN(tbSel[0]), ()=>tbDo({a:'disc', c:tbSel[0]}), 1]);
  }
  if(tbSel.length>1) L.push(['إلغاء الاختيار', ()=>{ tbSel = []; tbPaint(); }]);
  else L.push([tbSort ? 'رتّب بالنقشة' : 'رتّب بالرقم', ()=>{ tbSort ^= 1; SND.card(); tbPaint(); }]);
  btns(L);
}
/* الشرح ينتظر حتى تنكشف أوراق صاحب الدور */
{ const f = coachStart; coachStart = () => { if(currentScreenId()==='tbPlayScreen' && document.querySelector('.tbCur button')) return; f(); }; $('optCoach').onclick = coachStart; }
addEventListener('resize', () => tbPaint());

paintGrid(); if(currentScreenId()==='hubScreen') paintHub(); if(currentScreenId()==='gameMenuScreen') uiPaintGame(currentGame);
