// المسرح: يملك العارض والكاميرا، ويعرض غرفة العرض والسباق ومنصة النتيجة على لوحة رسم واحدة.
import { THREE, damp, lerp, clamp01, smooth } from './kit.js';
import { createCharacter, characterById } from './characters.js';
import { World, worldTheme } from './world.js';
import { Track, STEP } from './track.js';
import { Particles, SpeedLines, makeShield, makeIce } from './effects.js';

export const QUALITY = {
  low: { dpr: 1, shadows: false, outline: false, particles: 0.4, aa: false },
  medium: { dpr: 1.5, shadows: true, outline: true, particles: 0.75, aa: true },
  high: { dpr: 2, shadows: true, outline: true, particles: 1, aa: true },
};
const CONFETTI = ['#EFC477', '#5BD6A7', '#E8412F', '#4FB3F0', '#FFF6E6', '#F58A1F'];
const _v = new THREE.Vector3();

export function webglAvailable() {
  try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch { return false; }
}

export class Stage {
  constructor({ quality = 'auto', reducedMotion = false } = {}) {
    this.auto = quality === 'auto';
    this.level = this.auto ? 'medium' : quality;
    this.q = QUALITY[this.level];
    this.reduced = reducedMotion;
    this.renderer = new THREE.WebGLRenderer({ antialias: this.q.aa, powerPreference: 'high-performance', stencil: false });
    this.renderer.shadowMap.enabled = this.q.shadows; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.canvas = this.renderer.domElement; this.canvas.className = 'stage-canvas'; this.canvas.setAttribute('aria-hidden', 'true');
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 260);
    this.camPos = new THREE.Vector3(0, 2, 8); this.camAim = new THREE.Vector3(0, 1, 0); this.fov = 40;
    this.mode = null; this.actors = []; this.shake = 0; this.kick = 0; this.t = 0; this.onFrame = null;
    this.particles = new Particles(this.scene); this.lines = new SpeedLines(this.scene); this.particles.scale = this.q.particles;
    this.size = { w: 1, h: 1 }; this.ro = new ResizeObserver(() => this.resize());
    this.perf = { n: 0, sum: 0, bad: 0 };
    this.running = false; this.last = 0; this.loop = this.loop.bind(this);
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    this.canvas.addEventListener('webglcontextrestored', () => { this.lost = false; });
  }

  mount(el) { if (this.host === el) return; this.ro.disconnect(); this.host = el; el.prepend(this.canvas); this.ro.observe(el); this.resize(); }

  resize() {
    if (!this.host) return;
    const w = Math.max(2, this.host.clientWidth); const h = Math.max(2, this.host.clientHeight);
    this.size = { w, h };
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.q.dpr)); this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  setQuality(level) {
    this.auto = level === 'auto'; const l = this.auto ? 'medium' : level;
    if (l === this.level) return;
    this.level = l; this.q = QUALITY[l]; this.particles.scale = this.q.particles;
    if (this.world) this.world.sun.castShadow = this.q.shadows;
    this.renderer.shadowMap.enabled = this.q.shadows; this.actors.forEach((a) => a.char.setOutline(this.q.outline));
    this.scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); }); this.resize();
  }

  start() { if (this.running) return; this.running = true; this.last = performance.now(); requestAnimationFrame(this.loop); }
  stop() { this.running = false; }

  loop(now) {
    if (!this.running) return;
    requestAnimationFrame(this.loop);
    const raw = (now - this.last) / 1000; this.last = now;
    if (this.lost || document.hidden) return;
    this.#measure(raw);
    this.step(Math.min(raw, 0.05), now);
  }

  /** يخفض الجودة تلقائيًا إذا لم يستطع الجهاز المحافظة على السلاسة. */
  #measure(raw) {
    if (!this.auto || raw > 0.4) return;
    const p = this.perf; p.n++; p.sum += raw;
    if (p.n >= 60) { const fps = p.n / p.sum; p.n = 0; p.sum = 0; p.fps = fps; if (fps < 38 && this.level !== 'low') { if (++p.bad >= 2) { p.bad = 0; this.setQuality('low'); this.auto = true; } } else p.bad = 0; }
  }

  step(dt, now = performance.now()) {
    this.t += dt;
    this.onFrame?.(dt, now);
    if (this.mode === 'race') this.#race(dt); else if (this.mode === 'show') this.#show(dt); else if (this.mode === 'podium') this.#podium(dt);
    this.kick = damp(this.kick, 0, 3, dt); this.shake = damp(this.shake, 0, 7, dt);
    const c = this.camera; const s = this.reduced ? 0 : this.shake;
    c.position.copy(this.camPos); c.position.x += Math.sin(this.t * 61) * 0.09 * s; c.position.y += Math.sin(this.t * 53) * 0.07 * s;
    c.fov = this.fov + (this.reduced ? 0 : this.kick * 9); c.lookAt(this.camAim); c.updateProjectionMatrix();
    this.world?.update(dt, this.camAim.x);
    this.particles.update(dt, this.renderer.domElement.height, c.fov);
    this.renderer.render(this.scene, c);
  }

  setWorld(id) {
    if (this.world?.id === id) return;
    this.world?.dispose(); this.world = new World(this.scene, id, { shadows: this.q.shadows });
    this.renderer.toneMappingExposure = worldTheme(id).exposure;
  }

  clear() {
    this.actors.forEach((a) => { a.char.dispose(); a.shield?.removeFromParent(); a.ice?.removeFromParent(); });
    this.actors = []; this.track?.dispose(); this.track = null; this.mode = null;
  }

  #actor(o) {
    const char = createCharacter(o.character, { outline: this.q.outline, shadows: this.q.shadows });
    this.scene.add(char.root);
    const a = { ...o, char, x: 0, v: 0, chars: 0 }; this.actors.push(a); return a;
  }

  // ───────────── غرفة العرض ─────────────
  showroom({ character, world, dance = 'wave', offset = 0 }) {
    this.setWorld(world);
    const cur = this.mode === 'show' && this.actors.length === 1 ? this.actors[0] : null;
    if (!cur || cur.character !== characterById(character).id) {
      this.clear(); const a = this.#actor({ character: characterById(character).id }); a.char.setState(dance); a.pop = 0;
    }
    this.mode = 'show'; this.showT = 0; this.offset = offset; this.lines.k = 0;
  }

  #show(dt) {
    const a = this.actors[0]; this.showT += dt; a.pop = Math.min(1, (a.pop ?? 1) + dt * 2.6);
    const e = 1 + Math.sin(a.pop * Math.PI) * 0.12; const s = smooth(0, 0.6, a.pop) * e;
    a.char.root.scale.setScalar(Math.max(0.01, s)); a.char.root.position.set(0, 0, 0);
    a.char.root.rotation.y = Math.sin(this.t * 0.35) * 0.32 + (1 - a.pop) * 3 + (this.spin || 0);
    if (a.char.state === 'wave' && a.char.stateT > 3.2) a.char.setState('idle'); if (a.char.state === 'cheer' && a.char.stateT > 2.4) a.char.setState('idle');
    a.char.update(dt, 0);
    const p = this.size.w / this.size.h < 0.8; const o = Math.sin(this.t * 0.12) * 0.8;
    this.camPos.set(o + (p ? 0 : this.offset), p ? 1.75 : 1.7, p ? 6.7 : 6.2); this.camAim.set(p ? 0 : this.offset, p ? (this.aimY ?? 0.55) : 1.0, 0); this.fov = p ? 44 : 36;
  }

  poke() { const a = this.actors[0]; if (this.mode === 'show' && a) { a.char.setState('cheer'); this.particles.emit(0, 1.9, 0.3, { n: 24, kind: 2, color: CONFETTI, speed: 3, up: 3, size: 0.32, life: 1 }); } }

  // ───────────── السباق ─────────────
  race({ world, chars, racers }) {
    this.clear(); this.setWorld(world); this.mode = 'race';
    this.track = new Track(this.scene, { chars, lanes: racers.length, theme: worldTheme(world), colors: racers.map((r) => r.color), shadows: this.q.shadows });
    racers.forEach((r, i) => {
      const a = this.#actor(r); a.char.root.rotation.y = -Math.PI / 2; a.char.root.position.set(0, 0.3, this.track.laneZ(i)); a.char.setState('ready');
      if (i === 0) { a.shield = makeShield(); this.scene.add(a.shield); } a.ice = makeIce(); this.scene.add(a.ice);
    });
    this.input = { typed: 0, hasError: false }; this.boost = 0; this.intro = 0; this.camX = 0; this.finishedMe = false; this.wide = 0;
    this.particles.life.fill(0);
  }

  hit(index, ok) { this.track?.hit(index, ok); const a = this.actors[0]; if (!a) return; if (ok) this.particles.emit(this.track.xAt(index + 0.5), 0.45, 0.35, { n: 4, kind: 2, color: ['#ffe27a', '#7dffc4'], speed: 1.6, up: 2.2, size: 0.2, life: 0.5, gravity: 5 }); else { this.shake = 1; a.char.setState('stumble'); a.errorT = 0.7; this.particles.emit(a.x, 0.7, 0.3, { n: 8, kind: 0, color: '#ff6a4d', speed: 2, up: 1.5, size: 0.3, life: 0.5 }); } }

  nitro(s) { this.boost = s; this.kick = 1; }
  setShield(on) { const a = this.actors[0]; if (a) a.shieldOn = on; }
  freeze(s) { this.actors.slice(1).forEach((a) => { a.iceT = s; this.particles.emit(a.x, 1.2, a.char.root.position.z, { n: 26, kind: 2, color: ['#d9f6ff', '#8fdcff'], speed: 3, up: 2.5, size: 0.3, life: 0.9 }); }); }

  finish(i) {
    const a = this.actors[i]; if (!a || a.done) return; a.done = true;
    if (!this.track.broken && this.track.broken !== 0) this.track.breakRibbon();
    if (i === 0) { this.finishedMe = true; this.celebrate(); }
  }

  celebrate() { const x = this.track ? this.track.xAt(this.track.n) - 2 : 0; for (const z of [-3, 2]) this.particles.emit(x, 1.4, z, { n: 90, kind: 1, color: CONFETTI, speed: 5, up: 7.5, size: 0.3, life: 2.8, gravity: 5.5 }); }

  /** view: [{ chars, finished, frozen, place }] بنفس ترتيب المتسابقين. */
  setView(view, input) { this.view = view; this.input = input; }

  #race(dt) {
    const T = this.track; const me = this.actors[0]; const view = this.view || [];
    this.intro += dt; this.boost = Math.max(0, this.boost - dt);
    this.actors.forEach((a, i) => {
      const s = view[i]; if (!s) return;
      const prev = a.x; let tx = T.xAt(s.chars); if (a.done) { a.out = (a.out || 0) + dt; tx = T.xAt(T.n) - Math.min(5.2 + i * 0.4, a.out * 6); }
      a.x = tx; a.v = damp(a.v, Math.max(0, (prev - a.x) / Math.max(dt, 1e-4)), 10, dt);
      a.char.root.position.set(a.x, 0.3, T.laneZ(i));
      a.errorT = Math.max(0, (a.errorT || 0) - dt); a.iceT = Math.max(0, (a.iceT || 0) - dt);
      if (a.done && a.out > 0.9) { a.char.setState(s.place === 1 ? 'cheer' : 'wave'); a.char.root.rotation.y = damp(a.char.root.rotation.y, -0.15, 5, dt); } else if (s.sad) a.char.setState('sad'); else if (a.errorT > 0 || s.stumble) a.char.setState('stumble'); else if (!s.started) a.char.setState('ready'); else a.char.setState(a.v < 0.12 && !a.done ? 'idle' : s.chars / T.n > 0.8 ? 'near' : 'run');
      if (a.char.state === 'cheer' && s.sad) a.char.setState('sad');
      if (a.iceT <= 0) a.char.update(dt, a.v);
      a.ice.visible = a.iceT > 0; if (a.ice.visible) { a.ice.position.set(a.x, 1.25, T.laneZ(i)); a.ice.rotation.y = i; }
      if (a.v > 2.2) { a.dust = (a.dust || 0) + dt * a.v * 1.1; while (a.dust > 1) { a.dust -= 1; this.particles.emit(a.x + 0.4, 0.38, T.laneZ(i) + (Math.random() - 0.5) * 0.4, { kind: 0, color: '#e8cfa0', speed: 0.5, up: 0.8, size: 0.34, life: 0.55, gravity: -0.3, alpha: 0.45, vx: 1.2 }); } }
    });
    if (this.boost > 0) { this.particles.emit(me.x + 0.5, 0.8, T.laneZ(0), { n: 2, kind: 0, color: ['#ffb02e', '#ff5a1f', '#fff0a0'], speed: 0.5, up: 0.4, size: 0.5, life: 0.4, gravity: -0.5, vx: 5 }); this.kick = Math.max(this.kick, 0.7); }
    if (me.shield) { const u = me.shield.material.uniforms; u.t.value = this.t; u.k.value = damp(u.k.value, me.shieldOn ? 1 : 0, 9, dt); me.shield.visible = u.k.value > 0.02; me.shield.position.set(me.x, 1.35, T.laneZ(0)); }
    T.update(dt, this.actors.map((a, i) => view[i]?.chars ?? 0), { ...this.input, focus: -this.camX / STEP });
    this.lines.update(dt, this.camX, this.reduced ? 0 : Math.max(this.boost > 0 ? 1 : 0, clamp01((me.v - 7) / 6) * 0.7), me.v);

    // كاميرا مطاردة: تتسع لترى أقرب منافس متقدم، وتدور عند البداية والنهاية
    const asp = this.size.w / this.size.h; const wide = smooth(0.7, 1.9, asp);
    let lead = 0; this.actors.forEach((a) => { const d = me.x - a.x; if (d > 0 && d < 12) lead = Math.max(lead, d); });
    this.wide = damp(this.wide, clamp01(lead / 12), 1.6, dt);
    const speed = clamp01(me.v / 9);
    this.camX = damp(this.camX, me.x - speed * 0.5, 9, dt);
    const n = this.actors.length; const back = lerp(1.2, 0.9, wide); const h = lerp(4.0, 2.75, wide) + n * 0.07 + this.wide * 0.8; const z = lerp(8.2, 5.9, wide) + n * 0.12 + this.wide * 1.6;
    const k = this.reduced ? 1 : smooth(0, 2.6, this.intro);
    const fin = this.finishedMe ? smooth(0.2, 1.6, me.out || 0) : 0;
    const P = _v.set(this.camX + lerp(-7.5, back, k), lerp(1.7, h, k), lerp(4.2, z, k));
    if (fin) P.lerp(new THREE.Vector3(me.x + 0.6, 2.0, 6.0), fin);
    this.camPos.copy(P);
    this.camAim.set(this.camX + lerp(lerp(0, lerp(-1.1, -2.1, wide), k) - this.wide * 1.4, 0, fin), lerp(lerp(1.3, 1.05, k), 1.35, fin), lerp(-1.1, 0, fin));
    this.fov = lerp(47, 39, wide);
  }

  // ───────────── منصة النتيجة ─────────────
  podium({ character, won, world }) {
    this.clear(); this.setWorld(world); this.mode = 'podium'; this.podT = 0; this.won = won; this.lines.k = 0;
    const a = this.#actor({ character }); a.char.setState(won ? 'cheer' : 'sad'); if (!won) this.later = 2.6;
    this.camX = 0;
  }

  #podium(dt) {
    this.podT += dt; const a = this.actors[0];
    if (!this.won && this.podT > this.later) a.char.setState('wave'); if (!this.won && this.podT > this.later + 3) a.char.setState('idle');
    a.char.root.rotation.y = Math.sin(this.t * 0.5) * 0.25; a.char.update(dt, 0);
    if (this.won && Math.random() < dt * 9) this.particles.emit((Math.random() - 0.5) * 5, 4.2, (Math.random() - 0.5) * 2, { n: 6, kind: 1, color: CONFETTI, speed: 1.4, up: 0.6, size: 0.24, life: 3, gravity: 3 });
    const an = -0.5 + smooth(0, 2.4, this.podT) * 0.5; const p = this.size.w / this.size.h < 1.1;
    this.camPos.set(Math.sin(an) * 5.6, 1.7, Math.cos(an) * (p ? 6.4 : 5.4)); this.camAim.set(0, p ? 1.12 : 1.08, 0); this.fov = 36;
  }

  /** يحوّل موضع متسابق إلى إحداثيات الشاشة (لبطاقات الأسماء). */
  project(i, out) {
    const a = this.actors[i]; if (!a) return null;
    _v.set(a.x, 0.3 + 2.3 * a.char.spec.scale + (a.char.spec.hair === 'turban' || a.char.spec.hair === 'bun' ? 0.18 : 0), this.track ? this.track.laneZ(i) : 0).project(this.camera);
    out.x = (_v.x * 0.5 + 0.5) * this.size.w; out.y = (-_v.y * 0.5 + 0.5) * this.size.h; out.off = _v.z > 1 ? 1 : _v.x < -1 ? -1 : _v.x > 1 ? 1 : 0; return out;
  }
}
