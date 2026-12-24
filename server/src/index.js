/* خادم غرف ألعاب أبو جنان — Cloudflare Workers + Durable Objects
   كل غرفة كائن مستقل يمرّر الرسائل بين لاعبيها فقط: لا قاعدة بيانات ولا تخزين.
   العميل:  wss://<العنوان>/room/<رمز الغرفة>?id=<معرّف اللاعب>
   يستقبل: {t:'peers',ids} · {t:'join',id} · {t:'leave',id,bye} · {t:'m',from,d,n}
   يرسل:   {to?,d,n} · {bye:1} · النص ping */
const ROOM = /^[a-z0-9-]{4,40}$/, ID = /^[a-z0-9]{6,24}$/;
const MAX_PEERS = 8, MAX_BYTES = 32 * 1024;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/' || url.pathname === '/health')
      return Response.json({ ok: true, service: 'abujanan-rooms' }, { headers: { 'access-control-allow-origin': '*' } });
    const room = (url.pathname.match(/^\/room\/([^/]+)$/) || [])[1];
    if (!room || !ROOM.test(room) || !ID.test(url.searchParams.get('id') || ''))
      return new Response('not found', { status: 404 });
    if (req.headers.get('upgrade') !== 'websocket')
      return new Response('websocket only', { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(room)).fetch(req);
  },
};

export class Room {
  constructor(ctx) {
    this.ctx = ctx;
    // ping/pong يُجاب عليهما دون إيقاظ الغرفة، فلا تُستهلك الحصة المجانية
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  id(ws) { return (ws.deserializeAttachment() || {}).id; }
  peers(except) {
    return this.ctx.getWebSockets().filter(w => w !== except && this.id(w));
  }
  tell(ws, obj) { try { ws.send(JSON.stringify(obj)); } catch (e) {} }

  async fetch(req) {
    const id = new URL(req.url).searchParams.get('id');
    const old = this.peers().filter(w => this.id(w) === id);      // عودة بعد انقطاع
    const others = this.peers().filter(w => this.id(w) !== id);
    if (others.length >= MAX_PEERS) return new Response('room full', { status: 409 });
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id });
    old.forEach(w => { w.serializeAttachment({}); try { w.close(4000, 'replaced'); } catch (e) {} });
    this.tell(server, { t: 'peers', ids: others.map(w => this.id(w)) });
    others.forEach(w => this.tell(w, { t: 'join', id }));
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, raw) {
    const from = this.id(ws);
    if (!from || typeof raw !== 'string' || raw.length > MAX_BYTES) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (m.bye) return this.gone(ws, true);
    for (const w of this.peers(ws))
      if (!m.to || this.id(w) === m.to) this.tell(w, { t: 'm', from, d: m.d, n: m.n });
  }
  webSocketClose(ws) { this.gone(ws, false); }
  webSocketError(ws) { this.gone(ws, false); }
  gone(ws, bye) {
    const id = this.id(ws); if (!id) return;
    ws.serializeAttachment({});
    this.peers(ws).forEach(w => this.tell(w, { t: 'leave', id, bye }));
    try { ws.close(1000, 'bye'); } catch (e) {}
  }
}
