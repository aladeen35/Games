"use strict";
/* =====================================================================
   الدفعة الثانية: المرفعين، سوليتير، الغلوتيات، ومنو الغريب
   المرفعين يعمل فوق إدارة المباراة في table.js (جهاز، نفس الجوال، أونلاين، بلوتوث)
   والثلاث الأخرى تعمل على جوال واحد وبلا اتصال.
===================================================================== */
const el$ = (html, at, where = 'beforeend') => { at.insertAdjacentHTML(where, html); };
const pick = a => a[Math.floor(Math.random()*a.length)];

/* =====================================================================
   المرفعين — من «لعب المرافيب» التي وثّقها ديفيز عند البقارة سنة 1925
   أمك تمشي من الحلة للبير وترجع. الطابة (الستة) تفتح الباب، وأول من ترجع تطلق المرفعين.
   m[i].d: ‏0 في الحلة · 1 ماشة · 2 في البير · 3 راجعة · 4 وصلت · 5 أكلها المرفعين
===================================================================== */
const MR = {
  defs:{len:18}, open:true, WASH:2,
  create(pl, o){ return MR.deal({g:'marfain', o, seq:0, score:pl.map(()=>0), hands:pl.map(()=>[])}); },
  deal(st){
    return Object.assign(st, {phase:'play', turn:Math.floor(Math.random()*st.hands.length), W:st.o.len+1, die:1, pay:0, h:null, home:[], eat:[], res:null,
      say:st.hands.map(()=>''), m:st.hands.map(()=>({p:0, b:0, d:0, dry:0}))});
  },
  hy:(st,p) => !!st.h && st.h.o===p,
  next(st){
    const n = st.m.length;
    do st.turn = (st.turn+1)%n; while(st.m[st.turn].d>=4 && !MR.hy(st, st.turn));
  },
  canStay:(st,p) => !!st.h && !MR.hy(st,p) && st.m[p].d===2 && st.m[p].b>=MR.WASH && !st.pay,
  act(st, p, a){
    if(st.phase!=='play' || st.turn!==p || !a) return null;
    const m = st.m[p], H = MR.hy(st,p), W = st.W; st.say = st.say.map(()=>'');
    if(st.pay){
      if(a.a!=='pay' && a.a!=='nopay') return null;
      const k = st.pay, from = m.p; st.pay = 0;
      if(a.a==='pay'){ m.b -= k; m.p = W; m.d = 2; m.dry = 0; }
      MR.next(st); return {k:'mv', who:p, from, to:m.p, well:m.d===2};
    }
    if(a.a==='stay'){ if(!MR.canStay(st,p)) return null; st.say[p] = 'قاعدة في البير'; MR.next(st); return {k:'stay'}; }
    if(a.a!=='roll') return null;
    const me = H ? st.h : m;
    if(!H && m.d===2 && m.b>=MR.WASH){ m.b -= MR.WASH; m.d = 3; }          // خلّصت الغسيل
    if(H && me.d===2) me.d = 3;                                            // شرب، وبدأت المطاردة
    const stuck = !H && (me.d===0 || me.d===2);
    let v = 1+Math.floor(Math.random()*6);
    if(stuck && v!==6 && ++m.dry>3) v = 6;                                 // رحمة: لا ينتظر أحد أكثر من ثلاثة أدوار
    st.die = v;
    if(v===6 && !H){
      m.b++; m.dry = 0; st.say[p] = 'طابة!';
      let out = false; if(me.d===0){ m.b--; me.d = 1; out = true; }
      return {k:'six', v, who:p, out};
    }
    if(stuck){ st.say[p] = me.d ? 'بتغسل' : 'في الحلة'; MR.next(st); return {k:'no', v, who:p}; }
    const from = me.p, fx = {k:'mv', v, who:p, h:H, from, to:from, eat:[]};
    if(H){
      me.p = me.d===1 ? Math.min(W, from+2*v) : Math.max(0, from-2*v);
      if(me.d===1){ if(me.p===W){ me.d = 2; fx.well = 1; } }
      else {
        st.m.forEach((x,i)=>{ if((x.d===1||x.d===3) && x.p>0 && x.p<=from && x.p>=me.p){ fx.eat.push(i); x.d = 5; st.eat.push(i); } });
        if(!me.p) me.d = 4;
      }
    } else if(m.d===1){
      if(from+v>W){ st.say[p] = 'لازم بالضبط'; fx.over = 1; }
      else { m.p = from+v; if(m.p===W){ m.d = 2; m.dry = 0; fx.well = 1; } else if(W-m.p<=m.b) st.pay = W-m.p; }
    } else {
      m.p = Math.max(0, from-v);
      if(!m.p){ m.d = 4; st.home.push(p); fx.home = 1; if(!st.h){ st.h = {o:p, p:0, d:1}; fx.free = 1; } }
    }
    fx.to = me.p;
    if(st.h && (st.h.d===4 || st.m.every((x,i)=>i===st.h.o || x.d>=4))){ st.phase = 'end'; st.res = {w:st.home[0]}; }
    else if(!st.pay && !(H && v===6 && st.h.d!==2)) MR.next(st);             // الستة تدي المرفعين جرية تانية
    return fx;
  },
  view:st => cp(st),
  rank(st){
    const s = i => { const m = st.m[i]; return m.d===4 ? 1000-st.home.indexOf(i) : m.d===5 ? -100+st.eat.indexOf(i) : m.d===3 ? 200-m.p : m.d===2 ? 150 : m.p; };
    return st.m.map((_,i)=>i).sort((a,b)=>s(b)-s(a));
  },
  pts:(st,p) => ['ما طلعت','في السكة','باتت في البير','في السكة','رجعت بالسلامة','أكلها المرفعين'][st.m[p].d],
  ai(st, p){
    const m = st.m[p], h = st.h;
    if(st.pay) return {a: AI_LEVEL<2 ? pick(['pay','nopay']) : m.b-st.pay>=1 || st.pay===1 ? 'pay' : 'nopay'};
    if(MR.canStay(st,p)){
      const stay = AI_LEVEL<2 ? Math.random()<.35 : h.d===2 || (h.d===1 && st.W-h.p < (AI_LEVEL>2 ? st.W*.7 : st.W*.4));
      if(stay) return {a:'stay'};
    }
    return {a:'roll'};
  },
  opts(mk){ mk('طول السكة للبير:', [14,18,24], 'len', v=>v===14?'قصيرة':v===18?'وسط':'طويلة'); },
  sum:o => 'سكة '+(o.len===14?'قصيرة':o.len===18?'وسط':'طويلة'),
};
MR.ai = mixed(MR.ai); TB.marfain = MR;

/* ---------- رسم المسار الحلزوني ---------- */
const mrPath = (() => { const memo = {}; return L => {
  if(memo[L]) return memo[L];
  const turns = L<16 ? 1.7 : L<20 ? 2.05 : 2.55, R = 46, r = 15, a0 = Math.PI*.75, S = 1600, P = []; let len = 0;
  for(let i=0;i<=S;i++){ const t = i/S, k = R+(r-R)*t, a = a0+turns*2*Math.PI*t, x = 50+k*Math.cos(a), y = 50+k*Math.sin(a); if(i) len += Math.hypot(x-P[i-1][0], y-P[i-1][1]); P.push([x,y,len]); }
  const out = [[10,90]]; let j = 0;                                         // 0 = الحلة في الركن
  for(let c=1;c<=L;c++){ const want = len*(c-.35)/(L-.35); while(j<S && P[j][2]<want) j++; out.push([P[j][0],P[j][1]]); }
  out.push([50,50]); return memo[L] = {pts:out, line:P.filter((_,i)=>i%16===0).map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')};
}; })();
const MR_SVG = {
  mom:(c, jar) => `<svg viewBox="0 0 44 60"><ellipse cx="22" cy="57" rx="14" ry="3" fill="#000" opacity=".28"/><path d="M22 13C9 13 9 30 6 54q16 5 32 0C35 30 35 13 22 13Z" fill="${c}" stroke="#2a1408" stroke-width="1.6"/><path d="M13 24c8 8 16 14 23 17l1 7C27 45 17 38 11 31Z" fill="#fff" opacity=".28"/><circle cx="22" cy="18" r="9.500" fill="${c}" stroke="#2a1408" stroke-width="1.600"/><circle cx="22" cy="19.500" r="6.600" fill="#7a4a2c"/><circle cx="19.600" cy="19" r="1" fill="#1c0d05"/><circle cx="24.400" cy="19" r="1" fill="#1c0d05"/><path d="M19.500 22.200q2.500 2 5 0" stroke="#fff" stroke-width="1.100" fill="none" stroke-linecap="round"/>${jar ? '<path d="M15 9q-2-7 5-7V0h4v2q7 0 5 7-7 3-14 0Z" fill="#b5602c" stroke="#4a2008" stroke-width="1.200"/><path d="M16 6h12" stroke="#ffd98a" stroke-width="1.200"/>' : ''}</svg>`,
  hy:`<svg viewBox="0 0 74 52"><ellipse cx="36" cy="49" rx="27" ry="3" fill="#000" opacity=".28"/><g stroke="#2a1a0c" stroke-width="1.700" stroke-linejoin="round"><path d="M9 24q-8 3-7 13 3-3 6-5 2-3 4-5Z" fill="#4b3626"/><path d="M14 31l-3 8 3 9h5l-1-8 5-6ZM24 33l1 15h5l1-14ZM42 32l-1 16h5l3-15ZM51 29l4 19h5l-2-20Z" fill="#8f7049"/><path d="M9 26C15 18 27 20 36 14c6-5 12-9 18-8l14 8c5 3 5 9 1 11-5 2-10 1-13 4-5 6-13 8-22 8-13 0-23-2-25-11Z" fill="#b8935f"/><path d="M26 19c8-4 12-13 24-15l-2-3 6 2 2-3 3 6-7 4C44 13 40 20 26 19Z" fill="#4b3626"/><path d="M51 7l-1-7q7 0 8 7Z" fill="#6b4c30"/><path d="M61 23q6 1 11-3-1 6-7 7-5 0-7-2Z" fill="#fff"/></g><circle cx="59" cy="12.500" r="2.700" fill="#ffd24a"/><circle cx="59.800" cy="12.500" r="1.200" fill="#1c0d05"/><ellipse cx="70.500" cy="16" rx="2.400" ry="2" fill="#1c0d05"/><g fill="#5a4128"><circle cx="18" cy="26" r="2"/><circle cx="26" cy="29" r="2.300"/><circle cx="34" cy="24" r="2"/><circle cx="40" cy="30" r="2.200"/><circle cx="46" cy="22" r="1.800"/><circle cx="21" cy="33" r="1.500"/></g></svg>`,
  well:`<g transform="translate(50 50)"><ellipse cy="1.500" rx="9.500" ry="7.500" fill="#5a3412"/><ellipse rx="9.500" ry="7" fill="#c98b4c"/><ellipse rx="7" ry="5" fill="#12405f"/><ellipse cy="1.200" rx="5.600" ry="3.200" fill="#3f9bd1"/><path d="M-8.500-1V-10M8.500-1V-10M-9.500-9.500H9.500" stroke="#5a3412" stroke-width="1.500" stroke-linecap="round"/><path d="M1-9.500V-3" stroke="#e8d2a5" stroke-width=".5"/><path d="M-1-3.500h4l-.6 3h-2.800Z" fill="#8a4a1c"/></g>`,
  hut:(x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0h12v7q-6 2-12 0Z" fill="#c07a3e" stroke="#4a2408" stroke-width=".7"/><path d="M-1.700 8V3.500q1.700-2.500 3.400 0V8Z" fill="#4a2408"/><path d="M0-10Q-4-3-9 1.500q9 3 18 0Q4-3 0-10Z" fill="#e2b765" stroke="#6b4012" stroke-width=".7"/><path d="M0-9-4 2M0-9v11.500M0-9 4 2" stroke="#a97a2c" stroke-width=".6"/></g>`,
};
let mrShow = null, mrRun = 0;
const mrReal = st => ({m:st.m.map(x=>x.p), d:st.m.map(x=>x.d), h:st.h ? st.h.p : -1});
function mrBuild(){
  const {pts, line} = mrPath(T.o.len);
  $('tbChain').innerHTML = `<div class="mrB"><svg viewBox="0 0 100 100"><path d="M${line}" fill="none" stroke="#7a4a1c" stroke-opacity=".34" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${pts.slice(1,-1).map((p,i)=>`<circle cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${(i+1)%5?2.3:2.9}" fill="${(i+1)%5?'#fff3d6':'#ffd05a'}" stroke="#7a4a1c" stroke-width=".7"/>`).join('')}${MR_SVG.well}${MR_SVG.hut(6.500,84,.78)}${MR_SVG.hut(17.500,93.500,.72)}${MR_SVG.hut(6,95,.66)}</svg><div id="mrT"></div></div>`;
  $('mrT').innerHTML = T.m.map((_,i)=>`<div class="mrK" id="mrK${i}"></div>`).join('')+`<div class="mrK mrH" id="mrKh" hidden>${MR_SVG.hy}</div>`;
  $('tbBone').innerHTML = ''; const d = dieEl(); d.id = 'mrDie'; $('tbBone').append(d); dieSet(d, T.die);
}
const mrCol = i => pgColor(pg.players[i].seat);
function mrPlace(){
  const {pts} = mrPath(T.o.len), W = T.W, at = {};
  mrShow.m.forEach((p,i)=>{ if(mrShow.d[i]!==5) (at[p] = at[p]||[]).push(i); });
  T.m.forEach((_,i)=>{
    const e = $('mrK'+i), p = mrShow.m[i], d = mrShow.d[i], G = at[p]||[], k = G.indexOf(i), n = G.length;
    const key = (d>=3?'j':'')+mrCol(i).css; if(e.dataset.k!==key){ e.dataset.k = key; e.innerHTML = MR_SVG.mom(mrCol(i).css, d>=2); }
    e.classList.toggle('dead', d===5); e.classList.toggle('on', T.turn===i && T.phase==='play' && !MR.hy(T,i));
    let [x,y] = pts[p]; if(p===0){ x = 8+(i%2)*9; y = 86+(i>>1)*8; } else if(p===W){ x += [-8,8,-8,8][i]; y += [-4,-4,7,7][i]; } else if(n>1){ x += (k-(n-1)/2)*3.4; }
    e.style.left = x+'%'; e.style.top = y+'%'; e.style.zIndex = Math.round(y)+k;
  });
  const h = $('mrKh'); h.hidden = mrShow.h<0;
  if(mrShow.h>=0){
    let [x,y] = pts[mrShow.h]; if(!mrShow.h){ x = 21; y = 82; } if(mrShow.h===W){ y += 3; }
    const ox = parseFloat(h.style.left); if(ox!==ox || Math.abs(ox-x)>.6) h.classList.toggle('flip', ox===ox ? x<ox : false);
    h.style.left = x+'%'; h.style.top = y+'%'; h.style.zIndex = 130; h.classList.toggle('on', T.phase==='play' && MR.hy(T,T.turn));
  }
}
MR.after = fx => {
  const run = ++mrRun, q = T.seq, go = (ms, f) => setTimeout(() => { if(run===mrRun && T && T.g==='marfain' && T.seq===q && currentScreenId()==='tbPlayScreen') f(); }, ms);
  if(!$('mrT') || !mrShow) mrShow = mrReal(T);
  let t = 0; fx = fx || {};
  if(fx.v){ SND.dice(); t = REDUCED ? 200 : 760; }
  const path = []; if(fx.k==='mv' && fx.from!==fx.to) for(let p=fx.from, s=Math.sign(fx.to-fx.from); p!==fx.to;) path.push(p += s);
  const step = fx.h ? 85 : 135, dur = t+path.length*step+(fx.k==='stay'?250:330); tbWait = Date.now()+dur;
  MR.paint(true); if(fx.v) dieRoll($('mrDie'), fx.v);
  path.forEach((p,i) => go(t+i*step, () => { fx.h ? mrShow.h = p : mrShow.m[fx.who] = p;
    if(fx.h) (fx.eat||[]).forEach(x=>{ if(mrShow.d[x]!==5 && T.m[x].p>=p){ mrShow.d[x] = 5; fxHit(); toast('المرفعين أكل أم '+(tbNm(x)==='أنت'?'ناسك':pgName(x))+'! 🐾'); } });
    fx.h ? SND.stone() : SND.wood(); mrPlace(); }));
  go(t+path.length*step+60, () => {
    mrShow = mrReal(T); if(fx.k==='six') SND.home(), vib(20); if(fx.well) SND.pop(); if(fx.home) SND.ladder(); if(fx.free){ SND.snake(); vib([80,40,120]); toast('المرفعين انطلق! السايقو '+tbNm(fx.who)); }
    MR.paint();
  });
  go(dur, () => { tbWait = 0; MR.paint(); if(T.phase==='end') setTimeout(()=>{ if(T && T.seq===q && pg.phase==='play') tbFinish(); }, 900); else tbTick(); });
};
MR.paint = busy => {
  if(!$('mrT')){ mrShow = mrReal(T); $('tbPiles').innerHTML = $('tbMelds').innerHTML = $('tbHand').innerHTML = ''; mrBuild(); tbWait = 0; }
  if(!busy && Date.now()<tbWait) busy = true;
  $('tbPs').innerHTML = pg.players.map((p,i)=>{
    const m = T.m[i], H = MR.hy(T,i), d = busy ? mrShow.d[i] : m.d;
    return `<div class="tbP${T.phase==='play'&&T.turn===i?' on':''}${d===5?' out':''}" style="border-bottom:3px solid ${mrCol(i).hi}">${T.say[i]&&!busy?`<u>${T.say[i]}</u>`:''}<span><b>${esc(tbNm(i))}</b></span><small>${H?'مرفعين 🐾':['في الحلة','ماشة للبير','في البير','راجعة','وصلت ✔','أكلها 🐾'][d]}</small><em class="mrBag" aria-label="${m.b} طابات">${m.b?'<i></i>'.repeat(Math.min(m.b,6)):'<s>بلا طابات</s>'}</em></div>`;
  }).join('');
  mrPlace(); const my = tbMine() && !busy, p = T.turn, L = []; $('tbMsg').innerHTML = mrMsg(busy); $('tbSay').classList.toggle('me', tbMine());
  if(my){
    if(T.pay) L.push([`ادخل البير بـ ${arN(T.pay,'طابة','طابتين','طابات','طابة')}`, ()=>tbDo({a:'pay'}), 1], ['وفّرها', ()=>tbDo({a:'nopay'})]);
    else { L.push([MR.hy(T,p) ? 'ارمِ للمرفعين' : T.m[p].d===2 && T.m[p].b>=MR.WASH ? 'اطلع من البير وارمِ' : 'ارمِ الزهر', ()=>tbDo({a:'roll'}), 1]); if(MR.canStay(T,p)) L.push(['خليك في البير', ()=>tbDo({a:'stay'})]); }
  }
  btns(L);
};
function mrMsg(busy){
  if(T.phase!=='play') return 'انتهت المطاردة!';
  const p = T.turn, m = T.m[p], me = tbNm(p)==='أنت', w = me ? 'دورك' : 'دور <b>'+esc(tbNm(p))+'</b>', H = MR.hy(T,p);
  if(busy) return w+'…';
  if(!tbMine()) return w+(H ? ' بالمرفعين' : '')+'…';
  if(T.pay) return 'فضل ليها '+arN(T.pay,'خطوة','خطوتين','خطوات','خطوة')+' للبير. تدفع طابات؟';
  if(H) return T.h.d===2 ? 'المرفعين شرب. ابدأ المطاردة!' : T.h.d===1 ? 'المرفعين ماشي البير، ضِعف الزهر' : 'أكل أي أم تلحقها!';
  if(m.d===0) return w+': محتاج <b>ستة</b> عشان أمك تطلع';
  if(m.d===2) return m.b>=MR.WASH ? (T.h ? 'البير أمان. تطلع ولا تستنى؟' : 'خلّصت الغسيل، يلا راجعين') : 'أمك بتغسل. محتاج '+arN(MR.WASH-m.b,'<b>طابة</b>','<b>طابتين</b>','','')+' تطلع';
  if(m.d===1) return w+': باقي للبير <b>'+(T.W-m.p)+'</b>'+(T.W-m.p<6?' بالضبط':'');
  return T.h ? w+': اجري! باقي <b>'+m.p+'</b>' : w+': باقي للحلة <b>'+m.p+'</b>';
}
el$(`<ol class="rulesList" id="rulesMarfain" style="display:none">
  <li><b>من لاعبَين إلى أربعة.</b> لكل لاعب <b>أم</b> تمشي من الحلة للبير، تغسل هدومها، وترجع.</li>
  <li><b>الستة اسمها طابة:</b> تتحفظ عندك وترمي تاني. وأول طابة تطلّع أمك من الحلة.</li>
  <li><b>للبير تدخل بالعدد المضبوط.</b> ولو نقصتك خطوات، ممكن تدفع طابة عن كل خطوة.</li>
  <li><b>الغسيل بطابتين:</b> لما تجمعهم تطلع أمك وترجع. والرجوع للحلة ما محتاج عدد مضبوط.</li>
  <li><b>أول أم ترجع الحلة تكسب</b>، وصاحبها يطلق <b>المرفعين</b>.</li>
  <li><b>المرفعين</b> يجري <b>ضِعف الزهر</b>، والستة تديهو جرية تانية. يمشي البير يشرب، وفي رجوعه <b>ياكل أي أم يلحقها في السكة</b>.</li>
  <li><b>الحلة والبير أمان.</b> لو المرفعين طلع، ممكن أمك تستنى في البير حتى يفوت.</li>
  <li>لو قعدت ثلاثة أدوار تنتظر طابة، تجيك في الرابع.</li>
  <li>اللعبة من ألعاب البقارة، وثّقها ديفيز سنة 1925 باسم «لعب المرافيب». وكانت تُلعب بالعيدان على مسار مرسوم في الرملة.</li></ol>`, $('rulesHareeg'), 'afterend');
COACH.marfain = [['#tbChain','أمك تطلع من <b>الحلة</b> تحت، تلف السكة لحدي <b>البير</b> في النص، وترجع.'],['#tbPs','<b>الستة طابة</b>: تطلّعك من الحلة، وتخلّص الغسيل، وتديك رمية زيادة.'],['#tbBtns','أول أم ترجع <b>تطلق المرفعين</b>، وهو يجري بالضِعف وياكل الباقين!']];

/* =====================================================================
   ألعاب «براك» أو على جوال واحد: صندوق بداية خاص في صفحة اللعبة
===================================================================== */
el$('<div class="aiBox" id="ownBox" hidden><div id="ownIn"></div><button class="btn gold wideBtn" id="ownGo"><svg><use href="#i-paw"/></svg><span></span></button><div id="ownEx"></div></div>', $('aiBox'), 'afterend');
const OWN = {};
const chipRow = (box, title, vals, cur, fmt, f) => { const p = document.createElement('p'); p.className = 'optP'; p.textContent = title; const c = document.createElement('div'); c.className = 'wbChips'; box.append(p,c); wbChips(c, vals, cur, fmt, f); return c; };
{ const f = uiPaintGame; uiPaintGame = g => {
    f(g); const G = UI_GAMES[g], own = !!G.own; $('ownBox').hidden = !own; $('modesT').hidden = own; $('onlineBtn').style.display = own ? 'none' : '';
    if(!own) return; $('localBtn').style.display = $('btBtn').style.display = 'none';
    const b = $('ownIn'); b.innerHTML = ''; $('ownEx').innerHTML = ''; $('ownGo').querySelector('span').textContent = OWN[g].go; $('ownGo').onclick = OWN[g].start; OWN[g].box(b, $('ownEx'));
  }; }
{ const f = paintHub; paintHub = () => {
    f(); paintGlBtn(); const L = stats.last; if((saved && GAMES[saved.g]) || !L || L.kind!=='own' || !OWN[L.g]) return;
    $('lastCard').onclick = () => { openGameMenu(L.g); OWN[L.g].start(); };
  }; }
const mkScreen = (id, html) => { const s = document.createElement('section'); s.id = id; s.className = 'screen'; s.innerHTML = html; $('tbPlayScreen').after(s); return s; };

/* =====================================================================
   سوليتير (كلوندايك) — بأوراقنا، وتوزيعة مجرَّبة أن لها حلاً
   الورقة 0–51 كما في cardH: النقشة = c/13، والرقم = c%13. الأحمر: النقشتان 1 و3
===================================================================== */
prefs.so = prefs.so || {draw:1};
const soSt = load('aj_solo', {w:0, p:0, best:0, row:0});
const SO = {
  red:c => (c/13|0)%2, r:c => c%13, s:c => c/13|0,
  deal(draw){ const d = shuf([...Array(52).keys()]), st = {draw, s:[], w:[], f:[0,0,0,0], t:[], n:0, ms:0, sure:0}; for(let i=0;i<7;i++){ const x = d.splice(0,i+1); st.t.push({d:x.slice(0,-1), u:x.slice(-1)}); } st.s = d; return st; },
  fits:(c, col) => col.u.length ? SO.red(c)!==SO.red(col.u[col.u.length-1]) && SO.r(c)===SO.r(col.u[col.u.length-1])-1 : SO.r(c)===12,
  up:(c, f) => f[SO.s(c)]===SO.r(c),
  flip(st, i){ const c = st.t[i]; if(!c.u.length && c.d.length) c.u.push(c.d.pop()); },
  turn(st){ if(st.s.length){ for(let i=0;i<st.draw && st.s.length;i++) st.w.push(st.s.pop()); } else if(st.w.length){ st.s = st.w.reverse(); st.w = []; } else return false; return true; },
  /* من: 'w' أو {t,k} أو {f}. إلى: {f:1} أو {t} */
  take(st, from){ if(from==='w') return st.w.slice(-1); if(from.f!==undefined) return st.f[from.f] ? [from.f*13+st.f[from.f]-1] : []; return st.t[from.t].u.slice(from.k); },
  can(st, from, to){ const g = SO.take(st, from); if(!g.length) return false; return to.t!==undefined ? !(from.t===to.t && from!=='w' && from.f===undefined) && SO.fits(g[0], st.t[to.t]) : from.f===undefined && g.length===1 && SO.up(g[0], st.f); },
  move(st, from, to){
    const g = SO.take(st, from); if(from==='w') st.w.pop(); else if(from.f!==undefined) st.f[from.f]--; else { st.t[from.t].u.splice(from.k); SO.flip(st, from.t); }
    if(to.t!==undefined) st.t[to.t].u.push(...g); else st.f[SO.s(g[0])]++;
  },
  won:st => st.f.every(x=>x===13),
  safe:(c, f) => { const r = SO.r(c), o = SO.red(c) ? [0,2] : [1,3]; return r<2 || o.every(s=>f[s]>=r-1); },
  /* نقلة مفيدة: للأساس، أو تكشف ورقة، أو تُنزل من المسحوب */
  good(st, rnd){
    const A = [];
    const put = (from, c) => { if(SO.up(c, st.f)) A.push([SO.safe(c, st.f) ? 100 : 60, from, {f:1}]); };
    if(st.w.length) put('w', st.w[st.w.length-1]);
    st.t.forEach((x,t)=>{ if(x.u.length) put({t, k:x.u.length-1}, x.u[x.u.length-1]); });
    st.t.forEach((x,t)=>{ if(!x.u.length) return; const from = {t,k:0}; if(!x.d.length && SO.r(x.u[0])===12) return;
      st.t.forEach((y,j)=>{ if(j!==t && SO.fits(x.u[0], y)) A.push([x.d.length ? 80+x.d.length : 30, from, {t:j}]); }); });
    if(st.w.length) st.t.forEach((y,j)=>{ const c = st.w[st.w.length-1]; if(SO.fits(c, y)) A.push([50, 'w', {t:j}]); });
    /* نقل جزء من عمود لتحرير ورقة تصعد */
    st.t.forEach((x,t)=>{ for(let k=1;k<x.u.length;k++) if(SO.up(x.u[k-1], st.f)) st.t.forEach((y,j)=>{ if(j!==t && y.u.length && SO.fits(x.u[k], y)) A.push([55, {t,k}, {t:j}]); }); });
    if(!A.length) return null; if(rnd) A.forEach(a=>a[0]+=Math.random()*rnd); return A.sort((a,b)=>b[0]-a[0])[0];
  },
  solves(st0, rnd){
    const st = {draw:st0.draw, s:st0.s.slice(), w:[], f:[0,0,0,0], t:st0.t.map(x=>({d:x.d.slice(), u:x.u.slice()}))}; let dry = 0, n = 0;
    while(n++<700){ const m = SO.good(st, rnd); if(m && !(m[0]<45 && Math.random()<.5)){ SO.move(st, m[1], m[2]); dry = 0; if(SO.won(st)) return true; } else { if(!SO.turn(st) || ++dry > (st.s.length+st.w.length)/st.draw*2+4) return false; } }
    return false;
  },
  fresh(draw, ms = 900){ const t0 = performance.now(); let st; do { st = SO.deal(draw); for(let i=0;i<14;i++) if(SO.solves(st, i*6)){ st.sure = 1; return st; } } while(performance.now()-t0 < ms); return st; },
};
let S0 = null, soHist = [], soDrag = null, soT0 = 0, soAuto = 0, soTip = null;
mkScreen('soPlayScreen', `<div class="panel"><div class="dHead" id="soHead"><span>الوقت <b id="soTime">0:00</b></span><span>النقلات <b id="soN">0</b></span><span>الباقي <b id="soLeft">52</b></span><span id="soSure"></span></div>
  <div id="soB" aria-label="طاولة السوليتير"></div><div id="soBtns"><button class="btn ghost" id="soUndo">رجوع</button><button class="btn ghost" id="soHint">ساعدني</button><button class="btn ghost" id="soNew">توزيعة جديدة</button><button class="btn gold" id="soFin" hidden>كمّلها لوحدها</button></div><button id="soQuitBtn" hidden></button></div>
  <div id="soWin" class="mdl" hidden><div class="tbResC"><h2>رتّبتها كلها! 🎉</h2><p id="soWinT"></p><button class="btn gold wideBtn" id="soAgain">توزيعة جديدة</button><button class="btn wideBtn" id="soHome">الرئيسية</button></div></div>`);
PLAY_SCREENS.push('soPlayScreen'); EXITS.soPlayScreen = ['soQuitBtn',1]; $('soQuitBtn').onclick = () => { soTick(); goHub(); };
const soFmt = ms => { const s = ms/1000|0; return (s/60|0)+':'+String(s%60).padStart(2,'0'); };
const soFace = c => `<i class="sc" style="background-position:${pc(c%13,13)} ${pc(c/13|0,5)}"></i>`;
function soStart(){ currentGame = 'solo'; S0 = SO.fresh(prefs.so.draw); soHist = []; soSt.p++; keep('aj_solo', soSt); soOpen(); }
function soOpen(){
  soAuto = 0; soTip = null; soT0 = Date.now(); $('soWin').hidden = true; $('soB').innerHTML = '<div class="slots"></div>'+[...Array(52).keys()].map(c=>`<div class="sk" data-c="${c}" role="button">${soFace(c)}<i class="sc bk" style="background-position:0 100%"></i></div>`).join('');
  $('soB').classList.add('still'); showScreen('soPlayScreen'); startMusic(); soPaint(); setTimeout(()=>$('soB').classList.remove('still'), 60);
}
function soTick(){ if(!S0 || S0.over) return; const n = Date.now(); if(currentScreenId()==='soPlayScreen' && !document.hidden) S0.ms += Math.min(2000, n-soT0); soT0 = n; $('soTime').textContent = soFmt(S0.ms); }
setInterval(() => { if(currentScreenId()==='soPlayScreen') soTick(); }, 1000);
function soGeo(){ const W = $('soB').clientWidth, H = $('soB').clientHeight, g = W>560 ? 9 : 4, w = Math.min((W-6*g)/7, 92), x0 = (W-(7*w+6*g))/2; return {W, H, g, w, h:w*1.4, x:i=>x0+i*(w+g), top:w*1.4+(H>420?16:10)}; }
function soPaint(){
  if(!S0 || currentScreenId()!=='soPlayScreen') return;
  const G = soGeo(), B = $('soB'); B.style.setProperty('--w', G.w+'px');
  B.firstChild.innerHTML = [0,1,2,3].map(s=>`<i style="left:${G.x(s)}px;top:0" class="f">${['♠','♥','♣','♦'][s]}</i>`).join('')+`<i id="soStk" style="left:${G.x(6)}px;top:0" class="f">${S0.w.length?'↻':''}</i>`+S0.t.map((_,i)=>`<i style="left:${G.x(i)}px;top:${G.top}px"></i>`).join('');
  $('soStk').onclick = () => soDraw();
  const E = B.querySelectorAll('.sk'), put = (c, x, y, z, up, where) => { const e = E[c]; e.style.transform = `translate(${x}px,${y}px)`; e.style.zIndex = z; e.classList.toggle('dn', !up); e.classList.toggle('tip', !!soTip && soTip.includes(c)); e.dataset.at = where; e.setAttribute('aria-label', up ? cardN(c) : 'ورقة مقلوبة'); };
  S0.s.forEach((c,i)=>put(c, G.x(6), -Math.min(2,Math.floor(i/10)), i+1, false, 's'));
  const fan = Math.min(S0.draw, S0.w.length), n = S0.w.length;
  S0.w.forEach((c,i)=>{ const k = i-(n-fan); put(c, G.x(5)-(k<0?fan-1:fan-1-k)*G.w*.36, 0, i+1, true, i===n-1?'w':'x'); });
  S0.f.forEach((k,s)=>{ for(let r=0;r<k;r++) put(s*13+r, G.x(s), 0, r+1, true, r===k-1?'f'+s:'x'); });
  S0.t.forEach((x,i)=>{
    const room = G.H-G.top-G.h-4; let od = G.h*.13, ou = G.h*.34; const need = x.d.length*od+Math.max(0,x.u.length-1)*ou; if(need>room){ const k = room/need; od *= k; ou *= k; }
    x.d.forEach((c,k)=>put(c, G.x(i), G.top+k*od, k+1, false, 'x')); x.u.forEach((c,k)=>put(c, G.x(i), G.top+x.d.length*od+k*ou, x.d.length+k+1, true, 't'+i+','+k));
  });
  const left = 52-S0.f.reduce((a,b)=>a+b,0), open = S0.t.every(x=>!x.d.length);
  $('soN').textContent = S0.n; $('soLeft').textContent = left; $('soTime').textContent = soFmt(S0.ms); $('soSure').innerHTML = S0.sure ? 'توزيعة<b class="ok">ليها حل ✔</b>' : 'سحب<b>'+S0.draw+'</b>';
  $('soUndo').disabled = !soHist.length || S0.over; $('soFin').hidden = !(open && left && !soAuto); $('soHint').hidden = !$('soFin').hidden;
}
const soSave = () => { const {ms, ...x} = S0; soHist.push(JSON.stringify(x)); if(soHist.length>300) soHist.shift(); };
function soDraw(){ if(S0.over || soAuto) return; if(!S0.s.length && !S0.w.length) return; soSave(); SO.turn(S0); S0.n++; soTip = null; SND.card(); soPaint(); }
function soMove(from, to){
  if(!SO.can(S0, from, to)) return false; soSave(); SO.move(S0, from, to); S0.n++; soTip = null; to.f ? (SND.home(), vib(12)) : SND.card(); soPaint();
  if(SO.won(S0)) soWon(); return true;
}
function soWon(){
  S0.over = true; soAuto = 0; clearSave(); recordWin(true); soSt.w++; const rec = !soSt.best || S0.ms<soSt.best; if(rec) soSt.best = S0.ms; keep('aj_solo', soSt);
  $('soWinT').innerHTML = 'في <b>'+soFmt(S0.ms)+'</b> و<b>'+S0.n+'</b> نقلة.'+(rec ? '<br>ده أسرع وقت ليك! ⭐' : '<br>أسرع وقت ليك '+soFmt(soSt.best)+'.'); celebrate(true); setTimeout(()=>{ if(currentScreenId()==='soPlayScreen') $('soWin').hidden = false; }, 900);
}
const soAt = s => s==='w' ? 'w' : s[0]==='f' ? {f:+s[1]} : s[0]==='t' ? {t:+s[1], k:+s.slice(3)} : null;
function soTap(at){
  const from = soAt(at); if(!from) return;
  if(from.f===undefined && soMove(from, {f:1})) return;
  const o = [...Array(7).keys()].filter(t=>SO.can(S0, from, {t})); o.sort((a,b)=>(S0.t[b].u.length>0)-(S0.t[a].u.length>0));
  if(o.length && !(from.t!==undefined && from.k===0 && !S0.t[from.t].d.length && !S0.t[o[0]].u.length)) return soMove(from, {t:o[0]});
  vib(25); const c = SO.take(S0, from)[0], e = $('soB').querySelectorAll('.sk')[c]; e.classList.remove('nah'); void e.offsetWidth; e.classList.add('nah');
}
$('soB').addEventListener('pointerdown', e => {
  const k = e.target.closest('.sk'); if(!k || !S0 || S0.over || soAuto || soDrag) return; const at = k.dataset.at;
  if(at==='s'){ e.preventDefault(); return soDraw(); } const from = soAt(at); if(!from) return; e.preventDefault();
  const E = $('soB').querySelectorAll('.sk'); soDrag = {id:e.pointerId, at, from, x:e.clientX, y:e.clientY, els:SO.take(S0, from).map(c=>E[c]), on:false}; soDrag.tf = soDrag.els.map(x=>x.style.transform);
  try{ $('soB').setPointerCapture(e.pointerId); }catch(_){}
});
$('soB').addEventListener('pointermove', e => {
  const d = soDrag; if(!d || e.pointerId!==d.id) return; const dx = e.clientX-d.x, dy = e.clientY-d.y;
  if(!d.on && Math.hypot(dx,dy)<8) return; d.on = true; d.els.forEach((x,i)=>{ x.classList.add('drag'); x.style.zIndex = 100+i; x.style.transform = d.tf[i]+` translate(${dx}px,${dy}px)`; });
});
const soUp = e => {
  const d = soDrag; if(!d || e.pointerId!==d.id) return; soDrag = null; d.els.forEach(x=>x.classList.remove('drag'));
  if(!d.on) return e.type==='pointerup' ? soTap(d.at) : 0;
  if(e.type==='pointerup'){
    const G = soGeo(), r = d.els[0].getBoundingClientRect(), b = $('soB').getBoundingClientRect(), m = /translate\(([-\d.]+)px, ?([-\d.]+)px\)/.exec(d.tf[0]), cx = +m[1]+e.clientX-d.x+G.w/2, cy = +m[2]+e.clientY-d.y;
    const col = [...Array(7).keys()].sort((p,q)=>Math.abs(G.x(p)+G.w/2-cx)-Math.abs(G.x(q)+G.w/2-cx));
    if(cy<G.top-G.h*.45 && col[0]<4 && soMove(d.from, {f:1})) return;
    for(const t of col.slice(0,2)) if(Math.abs(G.x(t)+G.w/2-cx)<G.w && cy>G.top-G.h*.6 && soMove(d.from, {t})) return;
  }
  soPaint();
};
$('soB').addEventListener('pointerup', soUp); $('soB').addEventListener('pointercancel', soUp);
$('soUndo').onclick = () => { if(!soHist.length || soAuto) return; const ms = S0.ms; S0 = Object.assign(JSON.parse(soHist.pop()), {ms}); soTip = null; SND.card(); soPaint(); };
$('soHint').onclick = () => {
  if(S0.over) return; const m = SO.good(S0, 0);
  if(m){ soTip = SO.take(S0, m[1]); soPaint(); return toast(m[2].f ? 'طلّع '+cardN(soTip[0])+' فوق' : 'حرّك '+cardN(soTip[0])); }
  if(!S0.s.length && !S0.w.length) return toast('ما في نقلة واضحة. جرّب «رجوع»');
  const all = [...S0.s, ...S0.w], any = all.some(c=>SO.up(c,S0.f) || S0.t.some(y=>SO.fits(c,y))); toast(any ? 'اسحب من الكوم فوق' : 'ما في نقلة واضحة. جرّب «رجوع» أو توزيعة جديدة');
};
$('soNew').onclick = () => showConfirm('توزيعة جديدة؟','التوزيعة دي ح تمشي ونوزّع ليك غيرها.','نعم، وزّع', soStart);
$('soFin').onclick = () => { soAuto = 1; soSave(); (function f(){ if(!soAuto || currentScreenId()!=='soPlayScreen'){ soAuto = 0; return; }
  const src = [...(S0.w.length?['w']:[]), ...S0.t.map((x,t)=>({t,k:x.u.length-1})).filter(x=>x.k>=0)].find(x=>SO.can(S0, x, {f:1}));
  if(src) SO.move(S0, src, {f:1}); else if(!SO.turn(S0)){ soAuto = 0; return soPaint(); } S0.n++; SND.card(); soPaint(); if(SO.won(S0)) return soWon(); setTimeout(f, 75); })(); };
$('soAgain').onclick = soStart; $('soHome').onclick = goHub; addEventListener('resize', () => soPaint());
OWN.solo = {go:'ابدأ اللعب', start:soStart, box(b, ex){
  chipRow(b, 'السحب من الكوم:', [1,3], prefs.so.draw, v=>v===1?'ورقة ورقة':'تلاتة تلاتة', v=>{ prefs.so.draw = v; keep('aj_ui', prefs); uiPaintGame('solo'); });
  if(soSt.w) ex.innerHTML = '<p class="hint">كسبت '+soSt.w+' من '+soSt.p+'. أسرع وقت ليك '+soFmt(soSt.best)+'</p>'; }};
el$(`<ol class="rulesList" id="rulesSolo" style="display:none">
  <li><b>الهدف:</b> تطلّع كل الورق فوق، كل نقشة في خانتها بالترتيب من <b>الآس للشايب</b>.</li>
  <li>في الأعمدة تركّب <b>ورقة أصغر برقم واحد ولونها مختلف</b>: أسود على أحمر، وأحمر على أسود.</li>
  <li>ممكن تنقل أكتر من ورقة مرة واحدة لو كانت مرتّبة.</li>
  <li>لو العمود فضى، ما بدخلو إلا <b>الشايب</b>.</li>
  <li>وقفت؟ اسحب من الكوم الفوق. ولما يخلص يتقلب من تاني.</li>
  <li><b>اضغط الورقة</b> تمشي مكانها براها، أو <b>جرّها</b> بصباعك.</li></ol>`, $('rulesMarfain'), 'afterend');
COACH.solo = [['#soB','رتّب الأعمدة <b>تنازلياً</b> وبلونين مختلفين. اضغط الورقة وتمشي مكانها، أو جرّها.'],['#soHead','طلّع كل نقشة فوق من <b>الآس للشايب</b> وتكسب.'],['#soBtns','غلطت؟ <b>رجوع</b>. ووقفت؟ <b>ساعدني</b>.']];

/* =====================================================================
   الغلوتيات — غلوتية اليوم واحدة لكل الناس، ووضع اللمّة
===================================================================== */
const glD = load('aj_gl', {done:{}, streak:0, last:0});
const glAt = d => (d-1)%RIDDLES.length;
let gl = null;
const glStreak = () => glD.last>=dayNo()-1 ? glD.streak : 0;
function paintGlBtn(){ const s = glD.done[dayNo()], k = glStreak(); $('glSub').textContent = s ? 'حلّيتها · '+'⭐'.repeat(s) : k ? k+(k===1?' يوم':k<11?' أيام':' يوماً')+' متتالية 🔥' : 'حجيتكم ما بجيتكم'; }
mkScreen('glScreen', `<div id="glHead"><button id="glPrev" aria-label="الغلوتية السابقة">›</button><b id="glNo"></b><button id="glNext" aria-label="الغلوتية التالية">‹</button></div>
  <div id="glCard"><img src="assets/tb/host.webp" alt=""><small id="glIntro"></small><p id="glQ"></p></div><div id="glOpts"></div>
  <div class="sheet" id="glAns" hidden><div id="glStars"></div><h2 id="glA"></h2><p id="glWhy"></p><small id="glSrc"></small><button class="btn gold wideBtn" id="glShare"></button><button class="btn wideBtn" id="glMore"></button></div>`);
BACK_MAP.glScreen = 'hub';
function glChoices(i, seed){ const R = rng(seed*104729+7), a = RIDDLES[i][1], O = [a], pool = [...new Set(RIDDLES.map(x=>x[1]))]; while(O.length<4){ const x = pool[Math.floor(R()*pool.length)]; if(!O.includes(x)) O.push(x); } for(let k=3;k>0;k--){ const j = Math.floor(R()*(k+1)); [O[k],O[j]] = [O[j],O[k]]; } return O; }
function openGl(day){
  if(currentScreenId()!=='glScreen') goHub(); currentGame = 'gl'; const t = dayNo(); day = Math.max(1, Math.min(t, day||t));
  const i = glAt(day); gl = {day, i, O:glChoices(i, day), bad:[], st:glD.done[day]||0}; glShow();
}
function glLamma(){                                                          // لا نحرق غلوتية اليوم والأسبوع القادم
  const t = dayNo(), hide = new Set(Array.from({length:7}, (_,k)=>glAt(t+k)).filter((_,k)=>k || !glD.done[t]));
  gl = {L:shuf(RIDDLES.map((_,i)=>i).filter(i=>!hide.has(i))), k:0}; currentGame = 'gl'; gl.i = gl.L[0]; gl.st = 0; glShow();
}
function glShow(){
  const R = RIDDLES[gl.i], lam = !!gl.L, open = gl.st>0, t = dayNo();
  if(currentScreenId()!=='glScreen') showScreen('glScreen'); $('tbTitle').textContent = lam ? 'غلوتيات اللمّة' : gl.day===t ? 'غلوتية اليوم' : 'غلوتية يوم فات';
  $('glPrev').style.visibility = !lam && gl.day>1 ? '' : 'hidden'; $('glNext').style.visibility = !lam && gl.day<t ? '' : 'hidden'; $('glNo').textContent = lam ? (gl.k+1)+' من '+gl.L.length : 'رقم '+gl.day;
  $('glIntro').textContent = 'حجيتكم ما بجيتكم'; $('glQ').innerHTML = R[0];
  $('glOpts').hidden = open; $('glAns').hidden = !open;
  $('glOpts').innerHTML = lam ? '<button class="btn gold wideBtn" id="glRev">ورّينا الحل</button>' : gl.O.map((o,k)=>`<button data-k="${k}" ${gl.bad.includes(k)?'disabled':''}>${o}</button>`).join('');
  if(lam) $('glRev').onclick = () => { gl.st = 1; SND.home(); glShow(); };
  else $('glOpts').querySelectorAll('button').forEach(b=>b.onclick = () => glPick(+b.dataset.k));
  if(!open) return;
  $('glStars').textContent = lam ? '' : '⭐'.repeat(gl.st)+'☆'.repeat(3-gl.st); $('glA').textContent = R[1]; $('glWhy').textContent = R[2]; $('glWhy').hidden = !R[2];
  $('glSrc').textContent = 'المصدر: '+{m:'غلوتيات جمعها سودانيون في منتدى سودانيز أونلاين', r:'كتاب «الريف المكنون»، أحمد سليمان أبكر', o:'مدونة أسامة جاب الدين'}[R[3]];
  const h = 24-Math.floor(((Date.now()+2*36e5)%864e5)/36e5);
  $('glShare').innerHTML = lam ? (gl.k<gl.L.length-1 ? 'البعدها' : 'من الأول') : '<svg><use href="#i-share"/></svg>غالط أصحابك';
  $('glShare').onclick = lam ? () => { gl.k = (gl.k+1)%gl.L.length; if(!gl.k) shuf(gl.L); gl.i = gl.L[gl.k]; gl.st = 0; SND.card(); glShow(); } : glSend;
  $('glMore').textContent = lam ? 'كفاية كده' : gl.day===t ? 'غلوتيات اللمّة · الجديدة بعد '+h+(h>2&&h<11?' ساعات':' ساعة') : 'ارجع لغلوتية اليوم'; $('glMore').onclick = lam ? goHub : gl.day===t ? glLamma : () => openGl();
}
function glPick(k){
  if(gl.st) return;
  if(gl.O[k]!==RIDDLES[gl.i][1]){ gl.bad.push(k); vib(60); SND.hit(); toast(pick(['لا، فكّر تاني','بعيد!','قرّبت… ولا ما قرّبت؟'])); return glShow(); }
  gl.st = Math.max(1, 3-gl.bad.length); const t = dayNo(), old = glD.done[gl.day];
  if(!old){ glD.done[gl.day] = gl.st; if(gl.day===t){ glD.streak = glD.last===t-1 ? glD.streak+1 : 1; glD.last = t; } keep('aj_gl', glD); }
  $('toast').classList.remove('show'); glShow(); celebrate(true);
}
function glSend(){ const text = 'غلوتية اليوم من ألعاب أبو جنان:\n'+RIDDLES[gl.i][0].replace(/<br>/g,'\n')+'\nشنو هي؟', url = PLAY_URL+'?d=2'; if(navigator.share) navigator.share({text, url}).catch(()=>{}); else window.open('https://wa.me/?text='+encodeURIComponent(text+'\n'+url), '_blank'); }
$('glPrev').onclick = () => openGl(gl.day-1); $('glNext').onclick = () => openGl(gl.day+1); $('glBtn').onclick = () => openGl();
OWN.gl = {go:'غلوتية اليوم', start:() => openGl(), box(b, ex){
  b.innerHTML = '<h2>حجيتكم ما بجيتكم</h2><p class="hint">كل يوم غلوتية واحدة لكل الناس. حلّها من أول مرة وتاخد 3 نجوم.</p>';
  ex.innerHTML = '<button class="btn wideBtn" id="glLam">غلوتيات اللمّة</button><p class="hint">واحد يقرا والباقين يحزروا، وبعدها تكشفوا الحل.</p>'; $('glLam').onclick = glLamma; }};
el$(`<ol class="rulesList" id="rulesGl" style="display:none">
  <li><b>غلوتية اليوم:</b> سؤال واحد كل يوم، نفس السؤال لكل الناس، يتغيّر نص الليل بتوقيت الخرطوم.</li>
  <li>اختار الحل من أربعة. من أول مرة <b>3 نجوم</b>، والتانية نجمتين، وبعدها نجمة.</li>
  <li>حلّها كل يوم وزيد <b>أيامك المتتالية</b>. والأيام الفاتت تقدر ترجع ليها.</li>
  <li><b>غلوتيات اللمّة:</b> واحد يقرا بصوت عالي، والباقين يحزروا، وبعدها تكشفوا الحل.</li>
  <li>النصوص غلوتيات سودانية متداولة، ومصدر كل واحدة مكتوب تحت حلّها.</li></ol>`, $('rulesSolo'), 'afterend');

/* =====================================================================
   منو الغريب؟ — من ثلاثة إلى ثمانية على جوال واحد
===================================================================== */
const GW = {
  food:['أكل وشراب', ['العصيدة','الكسرة','القراصة','الفول','الطعمية','ملاح الروب','ملاح التقلية','الشية','الكمونية','الأقاشي','البليلة','المديدة','الحلو مر','الكركدي','التبلدي','العرديب','الشاي باللبن','القهوة','الزلابية','الباسطة','التركين','الموليتة']],
  home:['حاجات البيت', ['العنقريب','البنبر','الككر','الزير','الكانون','المفراكة','المبخر','الجبنة','القفة','الطبق','المقشاشة','المراية','المروحة','الفانوس','الصحن','الكباية','المفتاح','المخدة','الناموسية','السحّارة']],
  place:['أماكن', ['سوق أم درمان','البحر','جزيرة توتي','أهرامات البجراوية','جبل البركل','جبل مرة','المدرسة','المستشفى','الجامع','الدكان','الموقف','المطار','القهوة البلدية','المزرعة','الاستاد','الفرن','بورتسودان','كسلا','ستات الشاي','الحلاق']],
  animal:['حيوانات', ['المرفعين','الجمل','الحمار','الغنماية','البقرة','الأسد','الفيل','الزرافة','التمساح','القرنتية','الأرنب','الكديسة','الكلب','الجدادة','الديك','الحمامة','أبو القدح','الدبيب','العقرب','القرد']],
  job:['مهن', ['الحداد','النجار','الترزي','الحلاق','سواق الرقشة','كمساري الحافلة','الأستاذ','الدكتور','الجزار','ست الشاي','ست الكسرة','المزارع','الراعي','الصياد','البوليس','العسكري','الفنان','المدّاح','الحكم','الطيار']],
  life:['مناسبات وعادات', ['العرس','الحنة','الجرتق','السماية','العيد','رمضان','النفير','الصبحية','قعدة الجبنة','الكورة','المطرة','السفر','الامتحان','الدلوكة','المولد','الزفّة','حلاوة المولد','الكشتينة','عيد الضحية','فطور الشارع']],
};
prefs.gh = Object.assign({n:4, names:[], cats:Object.keys(GW), near:false, rounds:3}, prefs.gh);
let G0 = null, ghSaw = false;
mkScreen('ghPlayScreen', '<div class="panel" id="ghP"></div><button id="ghQuitBtn" hidden></button>');
PLAY_SCREENS.push('ghPlayScreen'); EXITS.ghPlayScreen = ['ghQuitBtn',1]; $('ghQuitBtn').onclick = goHub;
const ghKeep = () => keep('aj_ui', prefs);
function ghStart(){ const o = prefs.gh, L = Array.from({length:o.n}, (_,i)=>(o.names[i]||'').trim()||'لاعب '+(i+1)); currentGame = 'gh'; G0 = {names:L, score:L.map(()=>0), rnd:0, rounds:o.rounds, near:o.near, cats:o.cats.slice(), used:[], last:-1}; ghRound(); showScreen('ghPlayScreen'); startMusic(); }
function ghRound(){
  const n = G0.names.length; if(!G0.cats.length) G0.cats = Object.keys(GW);
  let P = G0.cats.flatMap(c=>GW[c][1].map(w=>[c,w])).filter(x=>!G0.used.includes(x[1])); if(!P.length){ G0.used = []; P = G0.cats.flatMap(c=>GW[c][1].map(w=>[c,w])); }
  const [c,w] = pick(P), rest = shuf(GW[c][1].filter(x=>x!==w)); G0.used.push(w);
  /* من يسأل من: كل لاعب يسأل مرة ويُسأل مرة في كل لفّة */
  const ord = shuf([...Array(n).keys()]);
  Object.assign(G0, {rnd:G0.rnd+1, c, w, x:Math.floor(Math.random()*n), alt:rest[0], opts:shuf([w, ...rest.slice(0,5)]), st:'pass', i:0, ask:ord.map((p,k)=>[p, ord[(k+1)%n]]).concat(n<6 ? ord.map((p,k)=>[p, ord[(k+n-1)%n]]) : []), q:0, vote:-1, got:null}); ghSaw = false; ghPaint();
}
const ghBtn = (id, t, cls = 'gold') => `<button class="btn ${cls} wideBtn" id="${id}">${t}</button>`;
function ghPaint(){
  if(!G0) return; const P = $('ghP'), N = i => esc(G0.names[i]), top = `<div class="ghTop"><span>الجولة <b>${G0.rnd}</b> من ${G0.rounds}</span><span>${GW[G0.c][0]}</span></div>`, s = G0.st; P.dataset.s = s;
  if(s==='pass'){
    const i = G0.i, x = i===G0.x, blank = x && !G0.near;
    P.innerHTML = top+`<div class="ghCard${ghSaw?' see':''}">${!ghSaw ? `<small>أدّي الجوال لـ</small><h2>${N(i)}</h2><p>لازم الباقين ما يشوفوا الشاشة</p>` : blank ? '<small>خلي بالك…</small><h2>إنت الغريب!</h2><p>ما عندك كلمة. اسمع كويس، وجاوب كأنك عارف.</p>' : `<small>كلمتك</small><h2>${x ? G0.alt : G0.w}</h2><p>${G0.near ? 'واحد فيكم كلمتو غيركم، وممكن يكون إنت!' : 'واحد فيكم ما عندو الكلمة. ما تكشفها ليه!'}</p>`}</div>`+ghBtn('ghA', !ghSaw ? 'أنا '+N(i)+'، ورّيني' : i<G0.names.length-1 ? 'حفظتها، أخفيها' : 'حفظتها، نبدأ الأسئلة')+`<div class="ghDots">${G0.names.map((_,k)=>`<i class="${k<i?'d':k===i?'on':''}"></i>`).join('')}</div>`;
    $('ghA').onclick = () => { if(!ghSaw){ ghSaw = true; SND.card(); } else { ghSaw = false; SND.pop(); if(++G0.i>=G0.names.length) G0.st = 'ask'; } ghPaint(); };
  } else if(s==='ask'){
    const [a,b] = G0.ask[G0.q], end = G0.q===G0.ask.length-1;
    P.innerHTML = top+`<div class="ghCard q"><small>سؤال ${G0.q+1} من ${G0.ask.length}</small><h2>${N(a)} <em>اسأل</em> ${N(b)}</h2><p>اسأل عن الكلمة من غير ما تقولها. زي: «بتلقاها وين؟» أو «آخر مرة شفتها متين؟»</p></div>`+ghBtn('ghA', end ? 'كفاية، نصوّت' : 'السؤال البعدو')+(end ? '' : ghBtn('ghB', 'عرفناهو! نصوّت الآن', 'ghost'));
    $('ghA').onclick = () => { SND.pop(); end ? G0.st = 'vote' : G0.q++; ghPaint(); }; if(!end) $('ghB').onclick = () => { G0.st = 'vote'; ghPaint(); };
  } else if(s==='vote'){
    P.innerHTML = top+`<div class="ghCard q"><h2>منو الغريب؟</h2><p>عدّوا واحد، اتنين، تلاتة، وكل واحد يأشّر على زول. واختاروا الأشّروا عليهو أكتر ناس.</p></div><div class="ghPick">${G0.names.map((_,i)=>`<button data-i="${i}">${N(i)}</button>`).join('')}</div>`+ghBtn('ghA', 'اتعادلنا، نسأل تاني', 'ghost');
    P.querySelectorAll('.ghPick button').forEach(b=>b.onclick = () => ghVote(+b.dataset.i)); $('ghA').onclick = () => { const n = G0.names.length, o = shuf([...Array(n).keys()]); G0.ask = o.map((p,k)=>[p,o[(k+1)%n]]); G0.q = 0; G0.st = 'ask'; ghPaint(); };
  } else if(s==='guess'){
    P.innerHTML = top+`<div class="ghCard x"><small>مسكتوهو!</small><h2>${N(G0.x)} هو الغريب</h2><p>عندو فرصة أخيرة: لو عرف الكلمة يخطف النقاط.</p></div><div class="ghPick w">${G0.opts.map((w,i)=>`<button data-i="${i}">${w}</button>`).join('')}</div>`;
    P.querySelectorAll('.ghPick button').forEach(b=>b.onclick = () => ghEnd(G0.opts[+b.dataset.i]===G0.w ? 'stole' : 'caught'));
  } else {
    const g = G0.got, last = G0.rnd>=G0.rounds, ord = G0.score.map((_,i)=>i).sort((a,b)=>G0.score[b]-G0.score[a]), mx = G0.score[ord[0]];
    P.innerHTML = top+`<div class="ghCard ${g==='caught'?'ok':'x'}"><small>${g==='caught' ? 'مسكتوهو!' : g==='stole' ? 'مسكتوهو، لكن عرف الكلمة!' : 'الغريب فلت منكم!'}</small><h2>${N(G0.x)}</h2><p>الكلمة كانت <b>${G0.w}</b>${G0.near ? '، وكلمة الغريب <b>'+G0.alt+'</b>' : ''}</p></div>
      <div class="ghScore">${ord.map(i=>`<div class="${last&&G0.score[i]===mx?'w':''}"><b>${N(i)}</b>${G0.add[i]?`<small>+${G0.add[i]}</small>`:''}<em>${G0.score[i]}</em></div>`).join('')}</div>`+ghBtn('ghA', last ? 'نلعب من جديد' : 'الجولة البعدها')+(last ? ghBtn('ghB','الرئيسية','ghost') : '');
    $('ghA').onclick = () => last ? ghStart() : ghRound(); if(last) $('ghB').onclick = goHub;
  }
}
function ghVote(i){ G0.vote = i; if(i!==G0.x) return ghEnd('free'); if(G0.near) return ghEnd('caught'); G0.st = 'guess'; SND.alert(); ghPaint(); }
function ghEnd(g){
  G0.got = g; G0.add = G0.names.map((_,i)=>g==='caught' ? (i===G0.x ? 0 : 1) : i===G0.x ? (g==='free' ? 3 : 2) : 0); G0.score = G0.score.map((v,i)=>v+G0.add[i]); G0.st = 'end';
  if(G0.rnd>=G0.rounds){ clearSave(); celebrate(true); } else if(g==='caught'){ SND.win(); vib(40); } else { SND.snake(); vib([60,40,60]); } ghPaint();
}
OWN.gh = {go:'وزّع الكلمات', start:ghStart, box(b){
  const o = prefs.gh, re = () => { ghKeep(); uiPaintGame('gh'); };
  chipRow(b, 'عدد اللاعبين:', [3,4,5,6,7,8], o.n, v=>v, v=>{ o.n = v; re(); });
  const N = document.createElement('div'); N.className = 'ghNames'; N.innerHTML = Array.from({length:o.n}, (_,i)=>`<input maxlength="14" value="${esc(o.names[i]||'')}" placeholder="لاعب ${i+1}" aria-label="اسم اللاعب ${i+1}">`).join(''); b.append(N);
  N.querySelectorAll('input').forEach((x,i)=>x.oninput = () => { o.names[i] = x.value.slice(0,14); ghKeep(); });
  const p = document.createElement('p'); p.className = 'optP'; p.textContent = 'الكلمات من:'; const c = document.createElement('div'); c.className = 'ghCats'; b.append(p,c);
  c.innerHTML = Object.keys(GW).map(k=>`<button data-k="${k}" aria-pressed="${o.cats.includes(k)}">${GW[k][0]}</button>`).join('');
  c.querySelectorAll('button').forEach(x=>x.onclick = () => { const k = x.dataset.k, on = o.cats.includes(k); if(on && o.cats.length===1) return toast('خلّي قسم واحد على الأقل'); o.cats = on ? o.cats.filter(y=>y!==k) : [...o.cats, k]; re(); });
  chipRow(b, 'الغريب:', [false,true], o.near, v=>v?'كلمتو قريبة وما عارف':'عارف نفسو', v=>{ o.near = v; re(); });
  chipRow(b, 'عدد الجولات:', [3,5,8], o.rounds, v=>v, v=>{ o.rounds = v; re(); }); }};
el$(`<ol class="rulesList" id="rulesGh" style="display:none">
  <li><b>من 3 إلى 8 لاعبين</b> على جوال واحد. كل زول يشوف الشاشة براهو.</li>
  <li>كلكم عندكم <b>نفس الكلمة</b>، إلا واحد: <b>الغريب</b>.</li>
  <li>الجوال يقول ليكم <b>منو يسأل منو</b>. اسأل عن الكلمة من غير ما تفضحها، لأن الغريب بيسمع.</li>
  <li>بعد الأسئلة <b>أشّروا كلكم</b> في نفس اللحظة على الشاكّين فيهو.</li>
  <li><b>مسكتوهو؟</b> عندو فرصة يحزر الكلمة. لو غلط، كل واحد فيكم <b>ياخد نقطة</b>. ولو عرفها ياخد هو <b>نقطتين</b>.</li>
  <li><b>أشّرتوا على زول بريء؟</b> الغريب ياخد <b>3 نقاط</b>.</li>
  <li>في خيار <b>«كلمتو قريبة»</b> الغريب عندو كلمة تانية من نفس القسم وما عارف نفسو، وما في فرصة يحزر.</li></ol>`, $('rulesGl'), 'afterend');

/* ---------- حفظ واستكمال ---------- */
{ const f = snapshot; snapshot = () => {
    const id = currentScreenId();
    if(id==='soPlayScreen') return S0 && !S0.over && !soAuto && S0.n ? {g:'solo', s:{S0, h:soHist.slice(-60)}} : null;
    if(id==='ghPlayScreen') return G0 && !(G0.st==='end' && G0.rnd>=G0.rounds) ? {g:'gh', s:G0} : null;
    return f();
  }; }
{ const f = resumeSaved; resumeSaved = () => {
    if(!OWN[saved.g]) return f();
    const v = cp(saved); resuming = true;
    try{ openGameMenu(v.g); if(v.g==='solo'){ S0 = v.s.S0; soHist = v.s.h; soOpen(); } else { G0 = v.s; ghSaw = false; showScreen('ghPlayScreen'); ghPaint(); } } finally { resuming = false; }
  }; }

paintGrid(); if(currentScreenId()==='hubScreen') paintHub(); if(currentScreenId()==='gameMenuScreen') uiPaintGame(currentGame);
if(wantDaily==='2') openGl();
