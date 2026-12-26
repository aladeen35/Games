// المضمار: مفاتيح كيبورد عملاقة. مسار اللاعب مكتوب عليه النص، وكل حرف خطوة.
import { THREE, Merger, paint, roundBox, box, cyl, sphere, capsule, canvasTexture, zigzag, damp, rng } from './kit.js';

export const STEP = 1.3;        // المسافة بين مفتاحين
export const LANE = 1.72;       // المسافة بين المسارات
const BACK = 9; const AHEAD = 24; const N = BACK + AHEAD;
const CELL = 128; const GRID = 8;

const _m = new THREE.Matrix4(); const _p = new THREE.Vector3(); const _q = new THREE.Quaternion(); const _s = new THREE.Vector3(); const _c = new THREE.Color();

export class Track {
  constructor(scene, { chars, lanes, theme, colors, shadows = true, font = 'Readex Pro' }) {
    this.group = new THREE.Group(); scene.add(this.group);
    this.chars = chars; this.n = chars.length; this.lanes = lanes; this.colors = colors;
    this.length = this.n * STEP;
    this.press = new Float32Array(N * lanes);
    this.flash = null;
    this.base = [new THREE.Color(theme.key[0]), new THREE.Color(theme.key[1])];

    const geo = paint(roundBox(1.17, 0.36, 1.42, 0.16, 3), '#ffffff');
    this.mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.keys = new THREE.InstancedMesh(geo, this.mat, N * lanes);
    this.keys.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.keys.receiveShadow = shadows; this.keys.frustumCulled = false;
    this.keys.setColorAt(0, _c.set('#fff'));
    this.group.add(this.keys);

    // قاعدة المضمار
    const w = lanes * LANE + 0.5;
    this.bed = new THREE.Mesh(new THREE.BoxGeometry(300, 0.16, w), new THREE.MeshLambertMaterial({ color: '#10192a' }));
    this.bed.position.set(0, 0.0, -((lanes - 1) * LANE) / 2); this.bed.receiveShadow = shadows; this.group.add(this.bed);
    const edge = canvasTexture(256, 32, (g, W, H) => { g.fillStyle = '#F6C021'; g.fillRect(0, 0, W, H); zigzag(g, 0, 5, W, H - 10, 12, ['#138A43', '#E02B2B']); }, { repeat: true });
    edge.repeat.set(75, 1);
    this.edgeMat = new THREE.MeshLambertMaterial({ map: edge });
    for (const z of [0.98, -((lanes - 1) * LANE) - 0.98]) { const e = new THREE.Mesh(new THREE.BoxGeometry(300, 0.2, 0.2), this.edgeMat); e.position.set(0, 0.03, z); this.group.add(e); (this.edges ??= []).push(e); }

    // أطلس الحروف
    const uniq = [...new Set(chars)]; this.slot = new Map(uniq.map((c, i) => [c, i]));
    this.atlas = canvasTexture(CELL * GRID, CELL * GRID, (g) => {
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.direction = 'rtl';
      uniq.forEach((ch, i) => {
        const x = (i % GRID + 0.5) * CELL; const y = (Math.floor(i / GRID) + 0.5) * CELL;
        if (ch === ' ') { g.lineWidth = 9; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x - 34, y + 4); g.lineTo(x - 34, y + 24); g.lineTo(x + 34, y + 24); g.lineTo(x + 34, y + 4); g.stroke(); return; }
        g.font = `700 ${/[،؛؟.!:]/.test(ch) ? 104 : 84}px "${font}", sans-serif`;
        const b = g.measureText(ch); const h = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
        g.textBaseline = 'alphabetic'; g.fillText(ch, x, y + h / 2 - b.actualBoundingBoxDescent); g.textBaseline = 'middle';
      });
    });
    const quad = new THREE.PlaneGeometry(1.06, 1.06); quad.rotateX(-Math.PI / 2);
    this.uvOff = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2).setUsage(THREE.DynamicDrawUsage);
    quad.setAttribute('cell', this.uvOff);
    this.glyphMat = new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, depthWrite: false, toneMapped: false });
    this.glyphMat.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 cell;').replace('#include <uv_vertex>', `#include <uv_vertex>\n vMapUv = ((uv - 0.5) * 0.92 + 0.5 + cell) / ${GRID.toFixed(1)};`); };
    this.glyphs = new THREE.InstancedMesh(quad, this.glyphMat, N); this.glyphs.frustumCulled = false; this.glyphs.renderOrder = 2;
    this.glyphs.setColorAt(0, _c); this.group.add(this.glyphs);

    this.#gates(w, lanes);
    this.time = 0;
  }

  laneZ(i) { return -i * LANE; }
  xAt(chars) { return -chars * STEP; }

  #gates(w, lanes) {
    const zc = -((lanes - 1) * LANE) / 2;
    const make = (label, x, c) => {
      const g = new THREE.Group(); g.position.set(x, 0, zc);
      const m = new Merger();
      for (const d of [1, -1]) { m.add(cyl(0.2, 0.26, 4.5, 12), '#f7ead0', { p: [0, 2.25, (w / 2 + 0.35) * d] }); for (let i = 0; i < 6; i++) m.add(cyl(0.245 - i * 0.003, 0.25, 0.22, 12), ['#138A43', '#F6C021', '#E02B2B'][i % 3], { p: [0, 0.6 + i * 0.62, (w / 2 + 0.35) * d] }); m.add(sphere(0.32, 14, 10), '#F6C021', { p: [0, 4.65, (w / 2 + 0.35) * d] }); }
      g.add(new THREE.Mesh(m.build(), new THREE.MeshLambertMaterial({ vertexColors: true })));
      const tex = canvasTexture(1024, 200, (q, W, H) => { q.fillStyle = c; q.fillRect(0, 0, W, H); zigzag(q, 0, 0, W, 26, 34, ['#F6C021', '#138A43']); zigzag(q, 0, H - 26, W, 26, 34, ['#F6C021', '#E02B2B']); q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.direction = 'rtl'; q.font = '400 116px "Lalezar", "Readex Pro", sans-serif'; q.fillText(label, W / 2, H / 2 + 6); });
      const b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 1.05, 0.16), new THREE.MeshLambertMaterial({ map: tex }));
      b.rotation.y = Math.PI / 2; b.position.y = 3.95; g.add(b);
      const ck = canvasTexture(64, 256, (q, W, H) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 16; j++) { q.fillStyle = (i + j) % 2 ? '#fff' : '#111'; q.fillRect(i * 16, j * 16, 16, 16); } });
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.9, w - 0.3), new THREE.MeshBasicMaterial({ map: ck, polygonOffset: true, polygonOffsetFactor: -2 }));
      line.rotation.x = -Math.PI / 2; line.position.y = 0.1; g.add(line);
      this.group.add(g); return g;
    };
    this.startGate = make('البداية', STEP * 0.9, '#1c3f7a');
    this.finishGate = make('النهاية', this.xAt(this.n) - STEP * 0.8, '#b3261e');
    const rb = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.24, 30, 1), new THREE.MeshLambertMaterial({ color: '#E02B2B', side: THREE.DoubleSide }));
    rb.rotation.y = Math.PI / 2; rb.position.set(this.xAt(this.n) - STEP * 0.8, 1.15, zc); this.ribbon = rb; this.group.add(rb);

    // جمهور يقفز عند البداية والنهاية
    const R = rng(5); const crowd = new Merger(); this.crowds = [];
    for (let i = 0; i < 26; i++) { const x = -9 + (i % 13) * 1.05 + R() * 0.4; const z = -(i < 13 ? 0 : 1.1) + R() * 0.3; const c = ['#e02b2b', '#f6c021', '#138a43', '#1e63b8', '#fff6e6', '#f0642a'][Math.floor(R() * 6)]; const skin = ['#8a5232', '#a5673f', '#6f4228'][i % 3]; const y = i < 13 ? 0 : 0.35; crowd.add(capsule(0.3, 0.7, 4, 9), c, { p: [x, 0.68 + y, z] }); crowd.add(sphere(0.27, 10, 8), skin, { p: [x, 1.5 + y, z] }); crowd.add(sphere(0.285, 10, 6, 0, Math.PI * 2, 0, 1.4), R() < 0.5 ? '#f7f0de' : '#1a1210', { p: [x, 1.53 + y, z - 0.02] }); for (const d of [1, -1]) crowd.add(capsule(0.07, 0.4, 3, 6), c, { p: [x + 0.32 * d, 1.45 + y, z], r: [0, 0, -0.5 * d] }); }
    const cg = crowd.build(); const cm = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.crowdTime = { value: 0 };
    cm.onBeforeCompile = (sh) => { sh.uniforms.uT = this.crowdTime; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', 'vec3 transformed = position; float ph = floor((position.x + 9.5) / 1.05) * 2.1 + step(-0.55, position.z) * 1.3; transformed.y += abs(sin(uT * 4.5 + ph)) * 0.28;'); };
    for (const x of [0, this.xAt(this.n) + 2]) { const o = new THREE.Mesh(cg, cm); o.position.set(x, 0, -((lanes - 1) * LANE) - 2.3); this.group.add(o); this.crowds.push(o); }
  }

  /** وميض على مفتاح اللاعب: أخضر للصحيح وأحمر للخطأ. */
  hit(index, ok) { this.flash = { index, ok, t: 0 }; }

  /** heads: موضع كل متسابق بالحروف. typed/hasError: حالة اللاعب. */
  update(dt, heads, { typed = 0, hasError = false, focus = 0 } = {}) {
    this.time += dt; this.crowdTime.value = this.time;
    if (this.flash) { this.flash.t += dt; if (this.flash.t > 0.45) this.flash = null; }
    const first = Math.max(0, Math.floor(focus) - BACK);
    let k = 0;
    for (let l = 0; l < this.lanes; l++) {
      const head = heads[l] ?? 0; const col = this.colors[l];
      for (let i = 0; i < N; i++, k++) {
        const idx = first + i;
        const inside = idx < this.n;
        const d = Math.abs(idx + 0.5 - head);
        const slot = l * N + (idx % N);
        const down = d < 0.75 ? 1 : 0;
        this.press[slot] = damp(this.press[slot], down, down ? 30 : 9, dt);
        const me = l === 0;
        const done = idx < (me ? typed : Math.floor(head));
        const isNext = me && idx === typed;
        let y = -this.press[slot] * 0.13;
        _c.copy(this.base[idx % 2]);
        if (me) {
          if (done) _c.set('#1fae74').lerp(this.base[0], 0.18);
          else if (isNext) { const pulse = 0.5 + 0.5 * Math.sin(this.time * 7); _c.set(hasError ? '#e2432f' : '#ffc23a').multiplyScalar(0.85 + pulse * 0.35); y += 0.05 + pulse * 0.05; }
          else _c.lerp(new THREE.Color('#5d7396'), 0.28);
          if (this.flash && this.flash.index === idx) { const f = 1 - this.flash.t / 0.45; _c.lerp(new THREE.Color(this.flash.ok ? '#c8ffe4' : '#ff3b22'), f * 0.8); if (!this.flash.ok) _p.x = 0; }
        } else if (done) _c.lerp(_e2.set(col), 0.72);
        const shake = me && this.flash && !this.flash.ok && this.flash.index === idx ? Math.sin(this.flash.t * 70) * 0.06 * (1 - this.flash.t / 0.45) : 0;
        _p.set(this.xAt(idx + 0.5) + shake, inside ? 0.12 + y : -50, this.laneZ(l));
        _s.setScalar(inside ? 1 : 0.0001);
        this.keys.setMatrixAt(k, _m.compose(_p, _q.identity(), _s)); this.keys.setColorAt(k, _c);
        if (me) {
          _p.y += 0.187; this.glyphs.setMatrixAt(i, _m.compose(_p, _q, _s));
          const g = this.slot.get(this.chars[idx]) ?? 0;
          this.uvOff.setXY(i, g % GRID, GRID - 1 - Math.floor(g / GRID));
          this.glyphs.setColorAt(i, _c.set(done ? '#d6ffe9' : isNext ? '#1a1206' : '#ffffff'));
        }
      }
    }
    this.keys.instanceMatrix.needsUpdate = true; this.keys.instanceColor.needsUpdate = true;
    this.glyphs.instanceMatrix.needsUpdate = true; this.glyphs.instanceColor.needsUpdate = true; this.uvOff.needsUpdate = true;
    const x = this.xAt(focus); this.bed.position.x = x; this.edges.forEach((e) => { e.position.x = Math.round(x / 4) * 4; });
    if (this.broken != null) {
      this.broken += dt; const p = this.ribbon.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) { const u = p.getX(i); const s = Math.sign(u) || 1; const t = Math.min(1, this.broken * 1.6); p.setZ(i, -t * 1.6 * (1 - Math.min(1, Math.abs(u) / 3)) + Math.sin(this.time * 9 + u * 4) * 0.06); p.setY(i, (i < 31 ? 0.12 : -0.12) - t * t * 1.0 * (1 - Math.min(1, Math.abs(u) / 3.2)) + 0 * s); }
      p.needsUpdate = true;
    }
  }

  breakRibbon() { if (this.broken == null) this.broken = 0; }

  dispose() {
    this.group.removeFromParent();
    this.group.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); const l = [].concat(o.material); l.forEach((m) => { m.map?.dispose(); m.dispose(); }); o.dispose?.(); } });
  }
}
const _e2 = new THREE.Color();
