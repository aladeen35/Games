"use strict";
/* =====================================================================
   الاتصال أونلاين عبر أكثر من خادم في الوقت نفسه
   كل رسالة تُرسل على كل الخوادم المتاحة برقم تسلسلي، والمستقبِل يأخذ أول
   نسخة تصل ويتجاهل المكررة. لو انقطع خادم تستمر المباراة على الآخر.
   والنسخ السابقة من التطبيق (Supabase وحده، بلا أرقام) تبقى متوافقة.
===================================================================== */
const ROOMS_URL = window.AJ_ROOMS_URL || 'wss://abujanan-rooms.aladeen35.workers.dev';   // انظر server/README.md
const REJOIN_GRACE = 9000;                       // مهلة عودة لاعب انقطع اتصاله قبل اعتباره مغادراً

/* خادم الغرف على Cloudflare: WebSocket يعيد الاتصال تلقائياً */
function cfJoin(roomId, myId, ev){
  let ws = null, dead = false, tries = 0, ping = 0, opened = false, timer = 0;
  const queue = [];
  const open = () => {
    if(dead) return;
    try{ ws = new WebSocket(ROOMS_URL + '/room/' + encodeURIComponent(roomId) + '?id=' + myId); }
    catch(e){ ev.status(false); return; }
    ws.onopen = () => {
      opened = true; tries = 0; ev.status(true);
      queue.splice(0).forEach(m => ws.send(m));
      ping = setInterval(() => { try{ ws.send('ping'); }catch(e){} }, 25000);
    };
    ws.onmessage = e => {
      if(e.data === 'pong') return;
      let m; try{ m = JSON.parse(e.data); }catch(x){ return; }
      if(m.t === 'peers') ev.peers(m.ids || []);
      else if(m.t === 'join') ev.join(m.id);
      else if(m.t === 'leave') ev.leave(m.id, !!m.bye);
      else if(m.t === 'm') ev.data(m.d, m.from, m.n);
    };
    ws.onclose = () => {
      clearInterval(ping); if(dead) return;
      ev.status(false);
      if(!opened && tries >= 2) return;          // الخادم غير منشور أو محجوب: نكتفي بالآخر
      timer = setTimeout(open, Math.min(8000, 600 * Math.pow(2, tries++)));
    };
  };
  open();
  return {
    send: (d, to, n) => {
      const m = JSON.stringify({to: to || undefined, d, n});
      if(ws && ws.readyState === 1) ws.send(m);
      else if(queue.length < 60) queue.push(m);
    },
    leave: () => {
      dead = true; clearInterval(ping); clearTimeout(timer);
      try{ if(ws.readyState === 1) ws.send('{"bye":1}'); ws.close(); }catch(e){}
    },
  };
}

/* Supabase Realtime: كما كان */
function sbJoin(roomId, myId, ev){
  if(!sbClient) sbClient = window.sbCreateClient(SB_URL, SB_KEY);
  const ch = sbClient.channel('g-'+roomId, {config:{broadcast:{self:false}, presence:{key:myId}}});
  ch.on('broadcast', {event:'m'}, msg => {
    const p = msg && msg.payload; if(!p || p.from===myId || (p.to && p.to!==myId)) return;
    ev.data(p.d, p.from, p.n);
  });
  ch.on('presence', {event:'sync'}, () => ev.peers(Object.keys(ch.presenceState())));
  ch.on('presence', {event:'join'}, ({key}) => ev.join(key));
  ch.on('presence', {event:'leave'}, ({key}) => ev.leave(key, false));
  ch.subscribe(s => {
    if(s==='SUBSCRIBED'){ ev.status(true); ch.track({at:Date.now()}); }
    else if(s==='CHANNEL_ERROR' || s==='TIMED_OUT') ev.status(false);
  });
  return {
    send: (d, to, n) => { try{ ch.send({type:'broadcast', event:'m', payload:{from:myId, to:to||null, d, n}}); }catch(e){} },
    leave: () => { try{ ch.untrack(); }catch(e){} try{ sbClient.removeChannel(ch); }catch(e){} },
  };
}

function multiJoin(roomId){
  const myId = Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,6);
  const dataFns=[], joinFns=[], leaveFns=[];
  const known = new Set();                       // لاعبون أُعلن انضمامهم
  const via = new Map();                         // معرّف ← الخوادم التي يظهر عليها الآن
  const got = new Map(), grace = new Map();
  let seq = 0, closed = false, warned = false;
  const links = [], up = [];
  const arrive = (i, id) => {
    if(closed || !id || id===myId) return;
    if(!via.has(id)) via.set(id, new Set());
    via.get(id).add(i);
    clearTimeout(grace.get(id)); grace.delete(id);
    if(!known.has(id)){ known.add(id); joinFns.forEach(f=>f(id)); }
  };
  const gone = id => {
    clearTimeout(grace.get(id)); grace.delete(id); via.delete(id);
    if(!closed && known.delete(id)) leaveFns.forEach(f=>f(id));
  };
  const depart = (i, id, bye) => {
    const s = via.get(id); if(!s) return;
    if(bye) return gone(id);                     // غادر بنفسه
    s.delete(i);
    if(!s.size && !grace.has(id)) grace.set(id, setTimeout(()=>gone(id), REJOIN_GRACE));
  };
  const add = join => {
    const i = links.length; links.push(null); up.push(null);
    try{
      links[i] = join(roomId, myId, {
        peers: ids => ids.forEach(id => arrive(i, id)),
        join: id => arrive(i, id),
        leave: (id, bye) => depart(i, id, bye),
        data: (d, from, n) => {
          if(closed) return;
          if(typeof n === 'number'){             // نسخة مكررة من الخادم الآخر؟
            if(!got.has(from)) got.set(from, new Set());
            const g = got.get(from); if(g.has(n)) return; g.add(n);
          }
          dataFns.forEach(f=>f(d, from));
        },
        status: ok => {
          up[i] = ok;
          if(!closed && !warned && up.every(x => x===false)){
            warned = true; toast('تعذّر الاتصال بخادم اللعب — تحقق من الإنترنت');
          }
        },
      });
    }catch(e){ up[i] = false; }
  };
  if(ROOMS_URL) add(cfJoin);
  if(window.sbCreateClient) add(sbJoin);
  return {
    send: (obj, id) => { const n = ++seq; links.forEach(l => { if(l) l.send(obj, id, n); }); },
    onData: f=>dataFns.push(f), onJoin: f=>joinFns.push(f), onLeave: f=>leaveFns.push(f),
    leave: () => { closed = true; grace.forEach(t=>clearTimeout(t)); links.forEach(l => { if(l) l.leave(); }); },
  };
}
