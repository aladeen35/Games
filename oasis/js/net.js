// Online play. Every player shares one small state object (name, look, position, and the world progress they know).
// Nobody is the host: the world progress merges like a set, so any player who stays carries it for late joiners.
//
// Transports, picked at runtime:
//  - "room":  the live room of a Claude artifact page (claude.use("room")); a 4-letter code joins a group room.
//  - "local": BroadcastChannel between tabs of the same browser (development and automated tests).
// A Firebase Realtime Database transport can be added later behind the same three calls: send, onPeers, leave.

export const MAX_PLAYERS = 4;
const STALE_MS = 6000;

export function newCode() {
  const L = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let s = "";
  const a = new Uint32Array(4); crypto.getRandomValues(a);
  for (const v of a) s += L[v % L.length];
  return s;
}
export function cleanCode(s) { return String(s || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4); }

// claude.use resolves later (sometimes much later) or to null; never wait more than `ms`
async function artifactRoom(ms) {
  const c = globalThis.claude;
  if (!c || typeof c.use !== "function") return null;
  try { return await Promise.race([c.use("room"), new Promise(r => setTimeout(() => r(null), ms))]); } catch { return null; }
}

// peers arrive in whatever shape the runtime uses; reduce them to {id, you, state}
function normPeers(list) {
  const arr = Array.isArray(list) ? list : list && typeof list === "object" ? Object.entries(list).map(([id, v]) => ({ id, ...(v || {}) })) : [];
  return arr.map(p => {
    const state = p.presence ?? p.state ?? p.data ?? null;
    const id = String(p.id ?? p.peerId ?? p.sessionId ?? p.key ?? p.clientId ?? state?.pid ?? "");
    return { id, you: !!(p.you ?? p.self ?? p.isSelf ?? p.me), guest: !!p.guest, state };
  }).filter(p => p.id && p.state);
}

class RoomTransport {
  constructor(room, sub) { this.kind = "room"; this.room = room; this.sub = sub; this.cb = null; this.off = null; }
  start(cb) {
    this.cb = cb;
    const r = this.sub || this.room;
    const ret = r.onPeers(list => this.cb?.(normPeers(list).filter(p => !p.you)));
    if (typeof ret === "function") this.off = ret;
  }
  send(state) { try { (this.sub || this.room).presence(state); } catch (e) { console.warn("presence failed", e); } }
  leave() { try { this.off?.(); this.sub?.leave?.(); } catch { /* already gone */ } this.cb = null; }
}

class LocalTransport {
  constructor(code, selfId) {
    this.kind = "local"; this.selfId = selfId; this.peers = new Map(); this.cb = null; this.last = null;
    this.ch = new BroadcastChannel("oasis-" + code);
    this.ch.onmessage = e => {
      const m = e.data; if (!m || m.id === this.selfId) return;
      if (m.bye) this.peers.delete(m.id); else this.peers.set(m.id, { state: m.state, at: Date.now() });
      if (m.hello && this.last) this.ch.postMessage({ id: this.selfId, state: this.last });
      this.emit();
    };
    this.beat = setInterval(() => { if (this.last) this.ch.postMessage({ id: this.selfId, state: this.last }); this.prune(); }, 1000);
  }
  start(cb) { this.cb = cb; this.ch.postMessage({ id: this.selfId, hello: true, state: this.last }); }
  prune() { const now = Date.now(); let ch = false; for (const [k, v] of this.peers) if (now - v.at > STALE_MS) { this.peers.delete(k); ch = true; } if (ch) this.emit(); }
  emit() { this.cb?.([...this.peers].map(([id, v]) => ({ id, you: false, state: v.state }))); }
  send(state) { this.last = state; this.ch.postMessage({ id: this.selfId, state }); }
  leave() { clearInterval(this.beat); try { this.ch.postMessage({ id: this.selfId, bye: true }); this.ch.close(); } catch { /* closed */ } this.cb = null; }
}

// connect to room `code`; returns a transport or null (solo)
export async function connect(code, selfId, { prefer = "auto", wait = 12000 } = {}) {
  if (prefer !== "local") {
    const room = await artifactRoom(prefer === "room" ? wait : Math.min(wait, 4000));
    if (room) {
      let sub = null;
      try { if (typeof room.join === "function") sub = await room.join("oasis-" + code); } catch (e) { console.warn("join failed, using the page room", e); }
      return new RoomTransport(room, sub);
    }
  }
  if (typeof BroadcastChannel === "function") return new LocalTransport(code, selfId);
  return null;
}

// throttled sender: at most `hz` updates a second, and only when something changed (plus a slow heartbeat)
export class Sender {
  constructor(t, hz = 8) { this.t = t; this.min = 1000 / hz; this.at = 0; this.lastJson = ""; this.beatAt = 0; }
  push(state, force = false) {
    if (!this.t) return;
    const now = performance.now(); if (!force && now - this.at < this.min) return;
    const j = JSON.stringify(state);
    if (!force && j === this.lastJson && now - this.beatAt < 2000) return;
    this.t.send(state); this.at = now; this.lastJson = j; this.beatAt = now;
  }
}
