// شخصيات ثلاثية الأبعاد مبنية بالكود: لكل شخصية هيكل متحرك وملابس مرسومة وتعابير وجه.
import {
  THREE, Merger, paint, place, sphere, box, cyl, cone, torus, capsule, roundBox, lathe,
  toon, outlineMaterial, canvasTexture, zigzag, lerp, clamp01, smooth, damp,
} from './kit.js';

const GOLD = '#F2B632';
const HEM = ['#138A43', '#F6C021', '#E02B2B'];

// ───────────── مواصفات الشخصيات ─────────────
export const CHARACTERS = [
  {
    id: 'abujinan', name: 'أبو جنان', title: 'ملك الكيبورد', gender: 'm', accent: '#F2B632',
    skin: '#C48C68', scale: 1, headScale: 1,
    robe: { base: '#EFE0BE', shade: '#D9C291', hem: HEM, buttons: true },
    vest: { base: '#26308A', trim: ['#138A43', '#F6C021'], edge: '#E02B2B' },
    sleeve: '#EFE0BE', cuff: HEM, hair: 'short', hairColor: '#17110E', beard: 'full', glasses: 'rect', shoes: 'sandal', prop: 'keyboard', brows: '#17110E',
  },
  {
    id: 'jinan', name: 'جنان', title: 'أميرة القلوب', gender: 'f', accent: '#E8323C',
    skin: '#CF9A74', scale: 0.8, headScale: 1.16,
    robe: { pattern: 'hearts', short: true }, sleeve: '#23201E', sleevePattern: 'check', shortSleeve: true,
    hair: 'ponytail', hairColor: '#1A1210', beads: '#FFFFFF', shoes: 'sneaker', shoeColor: '#FFFFFF', shoeAccent: '#E8323C', socks: '#FFFFFF', prop: 'heartphone', brows: '#2A1A12',
  },
  {
    id: 'salma', name: 'سلمى', title: 'نجمة الألوان', gender: 'f', accent: '#F58A1F',
    skin: '#C08561', scale: 0.82, headScale: 1.14,
    robe: { pattern: 'african', short: true }, sleeve: '#D8362A', cuff: ['#1E63B8', '#F6C021', '#138A43'], shortSleeve: true,
    hair: 'braids', hairColor: '#1A1210', beads: '#FFFFFF', earring: GOLD, shoes: 'sneaker', shoeColor: '#FFFFFF', shoeAccent: '#F6C021', socks: '#FFFFFF', prop: 'tablet', brows: '#2A1A12',
  },
  {
    id: 'alhaj', name: 'الحاج', title: 'حكيم الحلة', gender: 'm', accent: '#FFF3D0',
    skin: '#AE7A58', scale: 0.98, headScale: 1.02,
    robe: { base: '#FBF8F0', shade: '#DDD6C6' },
    vest: { base: '#1E7A3F', trim: ['#F6C021', '#D8362A'], edge: '#F6C021', bands: true },
    sleeve: '#FBF8F0', hair: 'turban', hairColor: '#E9E6E0', beard: 'white', glasses: 'round', shoes: 'sandal', prop: 'phone', brows: '#E4E1DB',
  },
  {
    id: 'wadalbalad', name: 'ود البلد', title: 'سريع الخطوة', gender: 'm', accent: '#33B56A',
    skin: '#B98058', scale: 0.98, headScale: 1.04,
    robe: { base: '#F1E3C4', shade: '#DBC798', hem: ['#1F8A4A'] },
    vest: { base: '#24358F', trim: ['#138A43', '#F6C021'], edge: '#E02B2B' },
    sleeve: '#F1E3C4', cuff: ['#1F8A4A'], hair: 'curly', hairColor: '#1B1310', beard: 'goatee', scarf: true, shoes: 'sandal', prop: 'keyboard', brows: '#1B1310',
  },
  {
    id: 'bitalnil', name: 'بت النيل', title: 'كنداكة النيل', gender: 'f', accent: '#F0642A',
    skin: '#C28A66', scale: 0.98, headScale: 1.02,
    robe: { pattern: 'nile' }, sleeve: '#F7EBD2', toub: '#EA4F1E', hair: 'bun', hairColor: '#1A1210', beads: GOLD, earring: GOLD, necklace: true, bracelet: true, shoes: 'sandal', prop: 'tablet', brows: '#1A1210', lashes: true,
  },
];

export const DEFAULT_CHARACTER = 'abujinan';
export const isCharacterId = (id) => typeof id === 'string' && /^[a-z0-9_-]{1,32}$/.test(id);
export const characterById = (id) => CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];

// ───────────── أقمشة الملابس ─────────────
const TEX = new Map();
function cached(key, make) {
  if (!TEX.has(key)) TEX.set(key, make());
  return TEX.get(key);
}

function heart(g, x, y, s) {
  g.beginPath();
  g.moveTo(x, y + s * 0.9);
  g.bezierCurveTo(x - s * 1.5, y - s * 0.2, x - s * 0.7, y - s * 1.2, x, y - s * 0.35);
  g.bezierCurveTo(x + s * 0.7, y - s * 1.2, x + s * 1.5, y - s * 0.2, x, y + s * 0.9);
  g.fill();
}

function robeTexture(spec) {
  return cached(`robe-${spec.id}`, () => canvasTexture(1024, 512, (g, w, h) => {
    const r = spec.robe;
    if (r.pattern === 'hearts') {
      const n = 16; const s = w / n;
      for (let y = 0; y * s < h; y++) for (let x = 0; x < n; x++) {
        const dark = (x % 2) + (y % 2);
        g.fillStyle = dark === 2 ? '#1D1B1C' : dark === 1 ? '#8E8780' : '#FFF6E6';
        g.fillRect(x * s, y * s, s, s);
        if (dark === 1) {
          g.strokeStyle = '#1D1B1C'; g.lineWidth = 3;
          g.save(); g.beginPath(); g.rect(x * s, y * s, s, s); g.clip(); g.beginPath();
          for (let k = -s; k < s; k += 9) { g.moveTo(x * s + k, y * s); g.lineTo(x * s + k + s, y * s + s); }
          g.stroke(); g.restore();
        }
      }
      g.fillStyle = '#E8202E';
      for (let y = 0; y * s < h; y += 2) for (let x = 0; x < n; x += 2) heart(g, (x + 0.5) * s, (y + 0.52) * s, s * 0.32);
      return;
    }
    if (r.pattern === 'african') {
      const band = (y, hh, bg, fn) => { g.fillStyle = bg; g.fillRect(0, y, w, hh); fn?.(y, hh); };
      const diamonds = (y, hh, n, cols) => {
        const s = w / n;
        for (let i = 0; i < n; i++) cols.forEach((c, k) => {
          const f = 1 - k / cols.length; const cx = (i + 0.5) * s; const cy = y + hh / 2;
          g.fillStyle = c; g.beginPath();
          g.moveTo(cx, cy - (hh / 2) * f); g.lineTo(cx + (s / 2) * f, cy); g.lineTo(cx, cy + (hh / 2) * f); g.lineTo(cx - (s / 2) * f, cy); g.fill();
        });
      };
      band(0, 60, '#1E63B8', (y, hh) => zigzag(g, 0, y, w, hh, 20, ['#1E63B8', '#F6C021']));
      band(60, 34, '#D8362A'); band(94, 14, '#F6C021');
      band(108, 200, '#1B8A45', (y, hh) => diamonds(y, hh, 9, ['#F6C021', '#D8362A', '#F6C021', '#1E63B8', '#F58A1F']));
      band(308, 16, '#F6C021'); band(324, 44, '#1E63B8', (y, hh) => zigzag(g, 0, y, w, hh, 26, ['#1E63B8', '#FFF6E6']));
      band(368, 16, '#F6C021'); band(384, 84, '#D8362A', (y, hh) => zigzag(g, 0, y + 8, w, hh - 16, 18, ['#D8362A', '#F58A1F']));
      band(468, 44, '#1E63B8');
      return;
    }
    if (r.pattern === 'nile') {
      g.fillStyle = '#F7EBD2'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1C5FC0'; g.fillRect(0, h - 92, w, 92);
      g.fillStyle = GOLD; g.fillRect(0, h - 100, w, 8); g.fillRect(0, h - 78, w, 5); g.fillRect(0, h - 116, w, 5);
      return;
    }
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, r.base); grd.addColorStop(1, r.shade || r.base);
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    // طيات خفيفة
    g.globalAlpha = 0.10; g.fillStyle = '#7A5A2A';
    for (let i = 0; i < 18; i++) { const x = (i / 18) * w; g.beginPath(); g.moveTo(x, 90); g.lineTo(x + 7, h); g.lineTo(x + 24, h); g.fill(); }
    g.globalAlpha = 1;
    if (r.hem) {
      const s = 24; const y0 = h - r.hem.length * s - 6;
      r.hem.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, y0 + i * s, w, s); });
    }
    if (r.buttons) { g.fillStyle = '#C8AE77'; g.fillRect(w * 0.25 - 4, 0, 8, 110); }
  }));
}

function vestTexture(spec) {
  return cached(`vest-${spec.id}`, () => canvasTexture(1024, 256, (g, w, h) => {
    const v = spec.vest;
    g.fillStyle = v.base; g.fillRect(0, 0, w, h);
    if (v.bands) {
      const cols = ['#F6C021', '#1E7A3F', '#D8362A', '#1E7A3F', '#F6C021'];
      for (const x0 of [0, w - 110]) cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(x0 + i * 22, 0, 22, h); });
      zigzag(g, 0, h - 62, w, 30, 40, ['#D8362A', '#F6C021']); g.fillStyle = '#1E63B8'; g.fillRect(0, h - 32, w, 10); g.fillStyle = '#D8362A'; g.fillRect(0, h - 14, w, 14);
      return;
    }
    for (const side of [0, 1]) {
      const x = side ? w - 74 : 22;
      zigzag(g, x, 0, 40, h, 9, side ? v.trim : [v.trim[0], v.trim[1]], true);
      g.fillStyle = v.edge; g.fillRect(side ? x - 12 : x + 40, 0, 12, h);
    }
    g.fillStyle = '#1B2468'; g.fillRect(0, h - 8, w, 8);
  }));
}

function toubTexture(spec) {
  return cached(`toub-${spec.id}`, () => canvasTexture(512, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#F5752B'); grd.addColorStop(0.5, spec.toub); grd.addColorStop(1, '#C9341A');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    g.fillStyle = GOLD; g.fillRect(0, h - 22, w, 14); g.fillRect(0, 6, w, 8);
    g.globalAlpha = 0.13; g.fillStyle = '#6B1608';
    for (let i = 0; i < 9; i++) { g.save(); g.translate((i / 9) * w, 0); g.rotate(0.12); g.fillRect(0, 0, 12, h * 1.2); g.restore(); }
  }));
}

function sashTexture() {
  return cached('sash', () => canvasTexture(256, 128, (g, w, h) => {
    g.fillStyle = '#1C5FC0'; g.fillRect(0, 0, w, h);
    g.fillStyle = GOLD; g.fillRect(0, 10, w, 7); g.fillRect(0, h - 17, w, 7);
    zigzag(g, 0, 36, w, 56, 7, ['#1C5FC0', GOLD]);
  }));
}

// ───────────── أدوات الوجه ─────────────
/** إحداثيات القماش حسب الارتفاع الفعلي حتى تقع الشرائط في مكانها. */
function uvByHeight(g) {
  g.computeBoundingBox();
  const { min, max } = g.boundingBox; const p = g.attributes.position; const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - min.y) / (max.y - min.y));
  return g;
}

const HEAD = { rx: 0.4, ry: 0.425, rz: 0.39 };
const _n = new THREE.Vector3();
const _z = new THREE.Vector3(0, 0, 1);
/** نقطة على سطح الرأس بزاويتين (درجات) مع اتجاهها للخارج. */
function onHead(lonDeg, latDeg, lift = 0) {
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const lat = THREE.MathUtils.degToRad(latDeg);
  const x = Math.sin(lon) * Math.cos(lat);
  const y = Math.sin(lat);
  const z = Math.cos(lon) * Math.cos(lat);
  _n.set(x / HEAD.rx, y / HEAD.ry, z / HEAD.rz).normalize();
  return {
    p: [x * HEAD.rx + _n.x * lift, y * HEAD.ry + _n.y * lift, z * HEAD.rz + _n.z * lift],
    q: new THREE.Quaternion().setFromUnitVectors(_z, _n),
  };
}

/** جزء من غلاف الرأس (شعر، لحية) بين خطوط طول وعرض. */
function headShell(scale, thetaStart, thetaLen, phiStart = 0, phiLen = Math.PI * 2) {
  const g = sphere(1, 30, 18, phiStart, phiLen, thetaStart, thetaLen);
  g.scale(HEAD.rx * scale, HEAD.ry * scale, HEAD.rz * scale);
  return g;
}

function mouthShape(kind) {
  const m = new Merger();
  const flat = (shape, color, z) => m.add(new THREE.ShapeGeometry(shape, 14), color, { p: [0, 0, z] });
  if (kind === 'smile') {
    m.add(torus(0.095, 0.0135, Math.PI * 0.72, 6, 16), '#5A1F18', { r: [0, 0, Math.PI * 1.14], p: [0, 0.055, 0] });
  } else if (kind === 'open') {
    const s = new THREE.Shape(); s.moveTo(-0.115, 0.03); s.quadraticCurveTo(0, 0.0, 0.115, 0.03); s.bezierCurveTo(0.1, -0.13, -0.1, -0.13, -0.115, 0.03); flat(s, '#5A1414', 0);
    const t = new THREE.Shape(); t.moveTo(-0.098, 0.022); t.quadraticCurveTo(0, -0.004, 0.098, 0.022); t.lineTo(0.088, -0.012); t.quadraticCurveTo(0, -0.034, -0.088, -0.012); flat(t, '#FFFFFF', 0.004);
    const u = new THREE.Shape(); u.absellipse(0, -0.068, 0.05, 0.026, 0, Math.PI * 2); flat(u, '#E5645C', 0.004);
  } else if (kind === 'worry') {
    const s = new THREE.Shape(); s.absellipse(0, -0.01, 0.062, 0.05, 0, Math.PI * 2); flat(s, '#5A1414', 0);
    const t = new THREE.Shape(); t.moveTo(-0.05, 0.016); t.lineTo(0.05, 0.016); t.lineTo(0.044, -0.004); t.lineTo(-0.044, -0.004); flat(t, '#FFFFFF', 0.004);
  } else {
    m.add(torus(0.08, 0.0135, Math.PI * 0.7, 6, 16), '#5A1F18', { r: [0, 0, Math.PI * 0.15], p: [0, -0.075, 0] });
  }
  return m.build();
}

const SHARED = {};
function shared(name, make) { return (SHARED[name] ??= make()); }

// ───────────── بناء الشخصية ─────────────
export class Character {
  constructor(id, { outline = true, shadows = true } = {}) {
    this.spec = characterById(id);
    this.id = this.spec.id;
    this.root = new THREE.Group();
    this.body = new THREE.Group();          // يميل ويقفز فوق الجذر
    this.root.add(this.body);
    this.bones = {};
    this.solid = shared('solid', () => toon({ vertexColors: true }));
    this.outlineMat = outline ? shared('outline', () => outlineMaterial(0.012)) : null;
    this.castShadows = shadows;
    this.cloth = [];
    this.own = [];                          // خامات وأشكال خاصة تُحرر عند الحذف
    this.t = Math.random() * 10;
    this.phase = Math.random() * 6;
    this.state = 'idle';
    this.stateT = 0;
    this.speed = 0;
    this.blinkAt = 1 + Math.random() * 3;
    this.frozen = 0;
    this.pose = { lean: 0, bob: 0, armL: 0, armR: 0, spread: 0, headX: 0, headY: 0 };
    this.#build();
    this.setFace('smile');
  }

  #bone(name, parent, x = 0, y = 0, z = 0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    this.bones[name] = g;
    return g;
  }

  #mesh(geo, mat, parent, { outline = true, shadow = true } = {}) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = shadow && this.castShadows;
    parent.add(m);
    if (outline && this.outlineMat) {
      const o = new THREE.Mesh(geo, this.outlineMat);
      o.userData.outline = true;
      parent.add(o);
    }
    this.own.push(geo);
    return m;
  }

  #build() {
    const s = this.spec;
    const kid = s.scale < 0.9;
    this.body.scale.setScalar(s.scale);
    const hips = this.#bone('hips', this.body, 0, 0.62, 0);
    const chest = this.#bone('chest', hips, 0, 0.12, 0);
    const head = this.#bone('head', chest, 0, 0.72 + (kid ? 0.03 : 0), 0.01);
    head.scale.setScalar(s.headScale);

    this.#legs(hips);
    this.#robe(hips);
    this.#torso(chest);
    this.#arms(chest);
    this.#head(head);
  }

  #legs(hips) {
    const s = this.spec;
    for (const side of [1, -1]) {
      const n = side > 0 ? 'L' : 'R';
      const thigh = this.#bone(`thigh${n}`, hips, 0.13 * side, -0.02, 0);
      const t = new Merger().add(capsule(0.078, 0.2, 4, 10), s.skin, { p: [0, -0.14, 0] });
      this.#mesh(t.build(), this.solid, thigh);
      const shin = this.#bone(`shin${n}`, thigh, 0, -0.28, 0);
      const m = new Merger().add(capsule(0.066, 0.17, 4, 10), s.skin, { p: [0, -0.12, 0] });
      if (s.socks) {
        m.add(cyl(0.078, 0.074, 0.1, 12), s.socks, { p: [0, -0.2, 0] });
        m.add(torus(0.078, 0.018, Math.PI * 2, 6, 14), s.socks, { p: [0, -0.15, 0], r: [Math.PI / 2, 0, 0] });
      }
      this.#mesh(m.build(), this.solid, shin);
      const foot = this.#bone(`foot${n}`, shin, 0, -0.265, 0.01);
      const f = new Merger();
      if (s.shoes === 'sneaker') {
        f.add(sphere(0.1, 14, 10), s.shoeColor, { s: [0.92, 0.72, 1.55], p: [0, 0.012, 0.055] });
        f.add(roundBox(0.19, 0.045, 0.34, 0.08, 2), '#F3EFE6', { p: [0, -0.045, 0.055] });
        f.add(box(0.13, 0.018, 0.05), s.shoeAccent, { p: [0, 0.078, 0.08], r: [0.35, 0, 0] });
        f.add(sphere(0.026, 8, 6), s.shoeAccent, { p: [0.09 * side, 0.02, 0.04], s: [0.4, 1, 1] });
      } else {
        f.add(sphere(0.088, 14, 10), s.skin, { s: [0.92, 0.62, 1.5], p: [0, 0.0, 0.05] });
        for (let i = -2; i <= 2; i++) f.add(sphere(0.022, 8, 6), s.skin, { p: [i * 0.032, -0.008, 0.17 - Math.abs(i) * 0.008] });
        f.add(roundBox(0.19, 0.04, 0.36, 0.085, 2), '#3E261B', { p: [0, -0.052, 0.05] });
        f.add(torus(0.088, 0.02, Math.PI, 6, 12), '#4A2D1F', { p: [0, -0.03, 0.105], s: [1, 0.9, 1.6] });
        f.add(torus(0.086, 0.018, Math.PI, 6, 12), '#4A2D1F', { p: [0, -0.03, 0.02], s: [1, 1.0, 1.5] });
      }
      this.#mesh(f.build(), this.solid, foot);
    }
  }

  #robe(hips) {
    const s = this.spec;
    const short = !!s.robe.short;
    // المنحنى من الخصر إلى الذيل، بإحداثيات الورك (y=0 عند الورك)
    const pts = short
      ? [[0.2, 0.2], [0.225, 0.12], [0.27, 0.02], [0.34, -0.1], [0.4, -0.2], [0.425, -0.27], [0.41, -0.275]]
      : [[0.235, 0.24], [0.25, 0.14], [0.27, 0.03], [0.295, -0.08], [0.325, -0.2], [0.36, -0.32], [0.385, -0.42], [0.375, -0.425]];
    const g = uvByHeight(lathe(pts.slice().reverse(), 36));
    const mat = toon({ map: robeTexture(s), side: THREE.DoubleSide });
    this.own.push(mat);
    this.robeMesh = this.#mesh(g, mat, hips);
    this.robeBase = g.attributes.position.array.slice();
    this.robeRange = { top: short ? 0.12 : 0.1, bottom: short ? -0.27 : -0.42 };
    this.robeShort = short;
  }

  #torso(chest) {
    const s = this.spec;
    const top = [[0.0, 0.42], [0.09, 0.415], [0.17, 0.385], [0.235, 0.32], [0.262, 0.22], [0.25, 0.1], [0.235, 0.0], [0.23, -0.02]];
    const g = lathe(top.slice().reverse(), 30);
    g.scale(1.08, 1, 0.92);
    const isPattern = s.robe.pattern && s.robe.pattern !== 'nile';
    if (isPattern) {
      const mat = this.robeMesh.material;
      this.#mesh(g, mat, chest);
    } else {
      this.#mesh(paint(g, s.robe.base || '#F7EBD2'), this.solid, chest);
    }
    const m = new Merger();
    m.add(cyl(0.085, 0.1, 0.13, 14), s.skin, { p: [0, 0.44, 0.0] });
    if (!isPattern) {
      // فتحة الرقبة
      m.add(cone(0.05, 0.13, 3), s.skin, { p: [0, 0.335, 0.212], r: [Math.PI - 0.32, 0, 0], s: [1, 1, 0.35] });
    } else {
      for (const d of [1, -1]) m.add(box(0.13, 0.03, 0.09), s.id === 'jinan' ? '#FFF6E6' : '#F6C021', { p: [0.07 * d, 0.385, 0.155], r: [0.75, 0, -0.55 * d] });
      if (s.id === 'jinan') for (let i = 0; i < 3; i++) m.add(sphere(0.016, 8, 6), '#1D1B1C', { p: [0, 0.3 - i * 0.09, 0.245 - (i === 0 ? 0.015 : 0)] });
    }
    if (s.necklace) {
      m.add(torus(0.125, 0.016, Math.PI * 2, 6, 24), GOLD, { p: [0, 0.4, 0.03], r: [Math.PI / 2 - 0.35, 0, 0] });
      m.add(torus(0.16, 0.013, Math.PI * 2, 6, 24), GOLD, { p: [0, 0.372, 0.04], r: [Math.PI / 2 - 0.42, 0, 0] });
      m.add(sphere(0.026, 10, 8), GOLD, { p: [0, 0.3, 0.215] });
    }
    this.#mesh(m.build(), this.solid, chest);

    if (s.vest) {
      const gap = 0.62;
      const v = lathe([[0.31, -0.16], [0.292, -0.06], [0.284, 0.08], [0.292, 0.2], [0.27, 0.31], [0.205, 0.385], [0.13, 0.425]], 34, gap / 2, Math.PI * 2 - gap);
      uvByHeight(v); v.scale(1.08, 1, 0.95);
      const mat = toon({ map: vestTexture(s), side: THREE.DoubleSide });
      this.own.push(mat);
      this.vestMesh = this.#mesh(v, mat, chest);
    }
    if (s.toub) {
      // التوب: لفة مائلة على الصدر وكتف، وذيل خلفي يتطاير
      const mat = toon({ map: toubTexture(s), side: THREE.DoubleSide });
      this.own.push(mat);
      const wrap = lathe([[0.37, -0.22], [0.31, -0.05], [0.29, 0.12], [0.286, 0.26], [0.225, 0.37]], 34);
      wrap.scale(1.08, 1, 0.98);
      const p = wrap.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i); const y = p.getY(i); const k = smooth(-0.22, 0.37, y);
        // الحافة العليا ترتفع على الكتف الأيمن وتنخفض على الأيسر
        p.setY(i, y - k * smooth(-0.05, 0.32, x) * 0.26 - (1 - k) * smooth(-0.3, 0.3, -x) * 0.14);
      }
      wrap.computeVertexNormals();
      this.#mesh(wrap, mat, chest);
      const tail = new THREE.PlaneGeometry(0.62, 0.95, 8, 10);
      tail.translate(0, -0.475, 0);
      this.cape = this.#mesh(tail, mat, this.#bone('cape', chest, 0, 0.33, -0.23), { outline: false });
      this.capeBase = tail.attributes.position.array.slice();
      const sm = toon({ map: sashTexture() });
      this.own.push(sm);
      const sash = cyl(0.283, 0.295, 0.11, 30, true); sash.scale(1.08, 1, 0.96);
      this.#mesh(sash.translate(0, -0.02, 0), sm, chest);
      const end = new THREE.PlaneGeometry(0.13, 0.5, 2, 6); end.translate(0, -0.25, 0);
      this.sash = this.#mesh(end, toon({ map: sashTexture(), side: THREE.DoubleSide }), this.#bone('sash', chest, 0.16, -0.04, 0.275), { outline: false });
    }
  }

  #arms(chest) {
    const s = this.spec;
    const sleeveMat = s.sleevePattern === 'check' || s.robe.pattern === 'african' ? this.robeMesh.material : null;
    for (const side of [1, -1]) {
      const n = side > 0 ? 'L' : 'R';
      const up = this.#bone(`arm${n}`, chest, 0.27 * side, 0.33, 0);
      const len = s.shortSleeve ? 0.17 : 0.27;
      const sl = lathe([[0.0, 0.055], [0.06, 0.045], [0.088, 0.0], [0.098, -len * 0.5], [s.shortSleeve ? 0.115 : 0.122, -len], [0.1, -len + 0.012]].reverse(), 16);
      if (sleeveMat) this.#mesh(sl, sleeveMat, up); else this.#mesh(paint(sl, s.sleeve), this.solid, up);
      const u = new Merger();
      if (s.cuff) {
        s.cuff.forEach((c, i) => u.add(cyl(0.1225 + i * 0.0008, 0.1245 + i * 0.0008, 0.027, 18, true), c, { p: [0, -len + 0.016 + (s.cuff.length - 1 - i) * 0.027, 0] }));
      }
      u.add(capsule(0.058, 0.17, 4, 10), s.skin, { p: [0, -0.13, 0] });
      this.#mesh(u.build(), this.solid, up, { outline: !!s.shortSleeve });
      const fore = this.#bone(`fore${n}`, up, 0, -0.25, 0);
      const f = new Merger();
      f.add(capsule(0.052, 0.14, 4, 10), s.skin, { p: [0, -0.09, 0] });
      if (s.bracelet) { f.add(torus(0.06, 0.014, Math.PI * 2, 6, 16), GOLD, { p: [0, -0.15, 0], r: [Math.PI / 2, 0, 0] }); f.add(torus(0.06, 0.012, Math.PI * 2, 6, 16), GOLD, { p: [0, -0.118, 0], r: [Math.PI / 2, 0, 0] }); }
      f.add(sphere(0.074, 14, 10), s.skin, { p: [0, -0.225, 0.006], s: [0.88, 1, 1.02] });
      f.add(capsule(0.021, 0.035, 3, 8), s.skin, { p: [-0.045 * side, -0.215, 0.056], r: [0.5, 0, 0.5 * side] });
      for (let i = 0; i < 4; i++) f.add(sphere(0.026, 8, 6), s.skin, { p: [0.006, -0.262 + i * 0.006, -0.042 + i * 0.03], s: [1.3, 1, 0.9] });
      this.#mesh(f.build(), this.solid, fore);
    }
    this.#prop(this.bones.foreL);
  }

  #prop(hand) {
    const s = this.spec;
    const g = this.#bone('prop', hand, 0.0, -0.25, 0.1);
    if (s.prop === 'keyboard') {
      const m = new Merger().add(roundBox(0.58, 0.05, 0.24, 0.035, 2), '#15120F');
      const keys = new Merger();
      for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) m.add(roundBox(0.05, 0.03, 0.045, 0.01, 1), '#2D2620', { p: [-0.242 + c * 0.0605, 0.034, -0.083 + r * 0.055] });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) keys.add(new THREE.PlaneGeometry(0.02, 0.018), (r + c) % 5 === 0 ? '#FFE27A' : '#FFB42E', { p: [-0.242 + c * 0.0605, 0.0515, -0.083 + r * 0.055], r: [-Math.PI / 2, 0, 0] });
      this.#mesh(m.build(), this.solid, g);
      this.#mesh(keys.build(), shared('glow', () => new THREE.MeshBasicMaterial({ vertexColors: true })), g, { outline: false, shadow: false });
      const e = torus(0.5, 0.012, Math.PI * 2, 4, 4); e.rotateZ(Math.PI / 4); e.scale(0.82, 0.34, 1); e.rotateX(Math.PI / 2);
      this.#mesh(paint(e, '#FFC53D'), SHARED.glow, g, { outline: false, shadow: false });
      g.rotation.set(Math.PI - 0.25, 0.25, 1.15);
      g.position.set(0.02, -0.14, 0.13);
    } else {
      const w = s.prop === 'tablet' ? 0.25 : 0.15;
      const h = s.prop === 'tablet' ? 0.33 : 0.27;
      this.#mesh(paint(roundBox(w, 0.028, h, 0.03, 2), s.prop === 'heartphone' ? '#E8323C' : '#3A3F4B'), this.solid, g);
      const scr = new THREE.PlaneGeometry(w * 0.86, h * 0.86); scr.rotateX(-Math.PI / 2); scr.translate(0, 0.0155, 0);
      this.#mesh(paint(scr, '#FFF1BF'), shared('glow', () => new THREE.MeshBasicMaterial({ vertexColors: true })), g, { outline: false, shadow: false });
      g.rotation.set(1.15, 0, 0);
      g.position.set(0, -0.265, 0.075);
    }
  }

  #head(head) {
    const s = this.spec;
    const m = new Merger();
    m.add(sphere(1, 34, 26), s.skin, { s: [HEAD.rx, HEAD.ry, HEAD.rz] });
    // فك أعرض قليلًا للرجال وخدود للأطفال
    if (s.scale < 0.9) for (const d of [1, -1]) m.add(sphere(0.12, 14, 10), s.skin, { p: [0.2 * d, -0.13, 0.2] });
    for (const d of [1, -1]) {
      m.add(sphere(0.092, 14, 10), s.skin, { p: [0.4 * d, -0.03, -0.01], s: [0.5, 1, 0.78], r: [0, 0.25 * d, 0] });
      m.add(sphere(0.05, 10, 8), new THREE.Color(s.skin).multiplyScalar(0.78), { p: [0.432 * d, -0.03, 0.012], s: [0.42, 1, 0.72] });
      if (s.earring) m.add(torus(0.045, 0.011, Math.PI * 2, 6, 16), s.earring, { p: [0.42 * d, -0.155, 0.02], r: [0, 0.5, 0] });
    }
    // الأنف
    const wide = s.gender === 'm' ? 1 : 0.8;
    m.add(sphere(0.062, 14, 10), s.skin, { ...onHead(0, -5, 0.018), s: [1.15 * wide, 0.9, 0.95] });
    for (const d of [1, -1]) m.add(sphere(0.034, 10, 8), s.skin, { ...onHead(6.5 * d * wide, -7, 0.006) });
    this.#hair(m);
    this.#beard(m);
    this.#mesh(m.build(), this.solid, head);

    // العيون في مجموعة منفصلة للرمش
    const eyes = this.#bone('eyes', head, 0, 0.045, 0);
    const e = new Merger();
    const big = s.gender === 'f' || s.scale < 0.9 ? 1.13 : 1;
    for (const d of [1, -1]) {
      const a = onHead(21 * d, 0, -0.03);
      const b = onHead(20 * d, 0, 0.016);
      const c = onHead(20 * d, 0, 0.033);
      const h = onHead(20 * d + 4, 4.6, 0.044);
      e.add(sphere(0.098, 18, 14), '#FFFFFF', { ...a, s: [0.88 * big, 1.08 * big, 0.62] });
      e.add(sphere(0.06, 16, 12), '#5A3018', { ...b, s: [big, 1.08 * big, 0.42] });
      e.add(sphere(0.04, 14, 10), '#0C0705', { ...c, s: [big, 1.08 * big, 0.4] });
      e.add(sphere(0.017, 8, 6), '#FFFFFF', { ...h, s: [1, 1, 0.5] });
      if (s.gender === 'f') e.add(torus(0.098 * big, 0.0125, Math.PI * 0.95, 6, 14), '#17100C', { ...onHead(21 * d, 0.5, 0.012), s: [0.92, 1.08, 1] });
    }
    this.#mesh(e.build(), this.solid, eyes, { outline: false, shadow: false });

    // الحواجب
    for (const d of [1, -1]) {
      const br = this.#bone(d > 0 ? 'browL' : 'browR', head, 0, 0, 0);
      const at = onHead(21 * d, 24.5, 0.012);
      br.position.set(...at.p); br.quaternion.copy(at.q);
      br.userData.y = at.p[1]; br.userData.q = at.q.clone(); br.userData.side = d;
      const w = s.gender === 'm' ? 0.024 : 0.015;
      this.#mesh(paint(place(capsule(w, 0.115, 4, 8), { r: [0, 0, Math.PI / 2 - 0.12 * d], s: [1, 1, 0.7] }), s.brows), this.solid, br, { outline: false, shadow: false });
    }

    // الفم: تعبير لكل حالة
    this.mouths = {};
    const at = onHead(0, -25.5, s.beard === 'full' || s.beard === 'white' ? 0.05 : 0.018);
    for (const k of ['smile', 'open', 'worry', 'sad']) {
      const mesh = this.#mesh(shared(`mouth-${k}`, () => mouthShape(k)).clone(), this.solid, head, { outline: false, shadow: false });
      mesh.position.set(...at.p); mesh.quaternion.copy(at.q);
      this.mouths[k] = mesh;
    }
    if (s.glasses) this.#glasses(head);
  }

  #hair(m) {
    const s = this.spec;
    const c = s.hairColor;
    if (s.hair === 'short') {
      m.add(headShell(1.045, 0, Math.PI * 0.36), c, { r: [-0.34, 0, 0] });
      m.add(headShell(1.035, Math.PI * 0.3, Math.PI * 0.3, Math.PI * 1.06, Math.PI * 0.88), c);
      for (const d of [1, -1]) m.add(box(0.03, 0.15, 0.09), c, { p: [0.375 * d, 0.04, 0.1], r: [0, 0.35 * d, 0] });
    } else if (s.hair === 'curly') {
      m.add(headShell(1.04, 0, Math.PI * 0.5), c, { r: [-0.3, 0, 0] });
      const n = 46;
      for (let i = 0; i < n; i++) {
        const y = 1 - (i / n) * 0.82; const r = Math.sqrt(1 - y * y); const a = i * 2.39996;
        const x = Math.cos(a) * r; const z = Math.sin(a) * r;
        if (z > 0.62 && y < 0.72) continue;
        m.add(sphere(0.082, 8, 7), i % 3 ? c : '#2A1D17', { p: [x * HEAD.rx * 1.06, 0.02 + y * HEAD.ry * 1.1, z * HEAD.rz * 1.06 - 0.03] });
      }
    } else if (s.hair === 'turban') {
      const w = ['#F7F0DE', '#EDE3CB', '#FBF6E9'];
      m.add(sphere(1, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.55), w[0], { s: [0.44, 0.4, 0.43], p: [0, 0.17, -0.02] });
      const wraps = [[0.4, 0.085, 0.13, 0.16, 0.05], [0.395, 0.085, 0.215, -0.2, -0.04], [0.36, 0.085, 0.3, 0.14, 0.1], [0.3, 0.08, 0.375, -0.12, -0.08], [0.2, 0.075, 0.44, 0.1, 0.04]];
      wraps.forEach(([r, t, y, rx, rz], i) => m.add(torus(r, t, Math.PI * 2, 10, 30), w[i % 3], { p: [0, y + 0.085, -0.03], r: [Math.PI / 2 + rx * 0.7 - 0.12, rz * 1.4, 0], s: [1, 1, 0.92] }));
      m.add(headShell(1.02, Math.PI * 0.42, Math.PI * 0.16, Math.PI * 1.08, Math.PI * 0.84), '#D9D5CC');
      m.add(capsule(0.085, 0.28, 5, 12), w[1], { p: [-0.2, -0.16, -0.37], r: [0.3, 0, -0.2], s: [1.1, 1, 0.5] });
    } else {
      // شعر مجدول للبنات: قبعة شعر بخطوط ضفائر
      m.add(headShell(1.04, 0, Math.PI * 0.44), c, { r: [-0.42, 0, 0] });
      m.add(headShell(1.036, Math.PI * 0.3, Math.PI * 0.34, Math.PI * 1.05, Math.PI * 0.9), c);
      for (let i = -3; i <= 3; i++) m.add(torus(0.43, 0.02, Math.PI * 0.62, 5, 18), '#2E211B', { p: [i * 0.085, 0.015, -0.02], r: [0, Math.PI / 2 + i * 0.12, 0], s: [0.97, 1, 1] });
    }
    if (s.scarf) {
      m.add(torus(0.392, 0.075, Math.PI * 2, 10, 32), '#F4EAD2', { p: [0, 0.165, 0.0], r: [Math.PI / 2 - 0.12, 0, 0], s: [1.02, 0.98, 0.95] });
      m.add(torus(0.4, 0.026, Math.PI * 2, 6, 32), '#D8362A', { p: [0, 0.205, 0.004], r: [Math.PI / 2 - 0.02, 0.1, 0], s: [1.075, 1.03, 1] });
      m.add(torus(0.4, 0.022, Math.PI * 2, 6, 32), '#1F8A4A', { p: [0, 0.125, 0.012], r: [Math.PI / 2 - 0.2, -0.08, 0], s: [1.08, 1.04, 1] });
      m.add(sphere(0.085, 12, 10), '#F4EAD2', { p: [-0.12, 0.15, -0.44] });
    }
  }

  #beard(m) {
    const s = this.spec;
    if (s.beard === 'full' || s.beard === 'white') {
      const c = s.beard === 'white' ? '#EDEAE4' : s.hairColor;
      // الذقن: نصف غلاف أسفل الوجه يرتفع نحو الأذنين
      const white = s.beard === 'white';
      const g = headShell(white ? 1.06 : 1.035, Math.PI * 0.5, Math.PI * 0.46, 0, Math.PI);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const ax = Math.abs(p.getX(i)) / HEAD.rx;
        const y = p.getY(i);
        const line = white ? lerp(-0.105, -0.02, smooth(0.55, 1.0, ax)) : lerp(-0.1, -0.3, smooth(0.42, 0.78, ax)); // خط اللحية العلوي
        if (y > line) p.setY(i, line);
        if (y < -0.2) { p.setY(i, y - 0.03); p.setZ(i, p.getZ(i) + (white ? 0.025 : 0.012)); }
      }
      g.computeVertexNormals();
      m.add(g, c);
      for (const d of [1, -1]) m.add(capsule(0.031, 0.11, 5, 10), c, { ...onHead(9 * d, -14.5, 0.022), s: [1, 1, 0.7] , q: onHead(9 * d, -14.5, 0).q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 + 0.38 * d))) });
    } else if (s.beard === 'goatee') {
      m.add(sphere(0.07, 12, 10), s.hairColor, { ...onHead(0, -44, 0.0), s: [0.9, 0.75, 0.5] });
      for (const d of [1, -1]) m.add(capsule(0.0125, 0.085, 4, 8), s.hairColor, { p: onHead(9 * d, -15.5, 0.008).p, q: onHead(9 * d, -15.5, 0).q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 + 0.3 * d))) });
    }
  }

  #glasses(head) {
    const s = this.spec;
    const m = new Merger();
    const y = 0.045; const z = 0.425; const cx = 0.155;
    if (s.glasses === 'rect') {
      const w = 0.245; const h = 0.175; const t = 0.022;
      for (const d of [1, -1]) {
        for (const k of [1, -1]) {
          m.add(box(w, t, t), '#0D0D12', { p: [cx * d, y + (h / 2) * k, z] });
          m.add(box(t, h + t, t), '#0D0D12', { p: [cx * d + (w / 2) * k, y, z] });
        }
        m.add(box(0.03, 0.03, 0.42), '#0D0D12', { p: [0.385 * d, y + 0.045, 0.21], r: [0, -0.22 * d, 0] });
      }
      m.add(box(0.075, t, t), '#0D0D12', { p: [0, y + 0.025, z + 0.006] });
    } else {
      for (const d of [1, -1]) {
        m.add(torus(0.118, 0.0125, Math.PI * 2, 6, 26), '#17130F', { p: [cx * d, y - 0.004, z - 0.004], r: [0, 0.2 * d, 0] });
        m.add(box(0.02, 0.02, 0.42), '#17130F', { p: [0.385 * d, y + 0.03, 0.21], r: [0, -0.26 * d, 0] });
      }
      m.add(torus(0.042, 0.011, Math.PI, 5, 10), '#17130F', { p: [0, y - 0.005, z + 0.008] });
    }
    this.#mesh(m.build(), this.solid, head, { outline: false });
  }

  /** ضفائر وأطراف تتأرجح بتأخر فيزيائي بسيط. */
  buildDangles() {
    const s = this.spec;
    const head = this.bones.head;
    this.dangles = [];
    const strand = (x, y, z, n, size, rx, rz, bead) => {
      const root = new THREE.Group();
      root.position.set(x, y, z); root.rotation.set(rx, 0, rz);
      head.add(root);
      const segs = [];
      let parent = root;
      const per = 2;
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group();
        g.position.y = i === 0 ? 0 : -size * per * 0.92;
        parent.add(g);
        const m = new Merger();
        for (let k = 0; k < per; k++) m.add(sphere(size * (1 - (i * per + k) * 0.035), 9, 7), (i + k) % 2 ? s.hairColor : '#2E211B', { p: [k % 2 ? size * 0.14 : -size * 0.14, -k * size * 0.92 - size * 0.4, 0], s: [1.05, 0.86, 1] });
        if (bead && i === n - 1) { m.add(sphere(size * 0.92, 10, 8), bead, { p: [0, -per * size * 0.95 - size * 0.2, 0] }); m.add(cone(size * 0.6, size * 1.6, 7), s.hairColor, { p: [0, -per * size * 0.95 - size * 1.5, 0], r: [Math.PI, 0, 0] }); }
        this.#mesh(m.build(), this.solid, g);
        segs.push(g);
        parent = g;
      }
      this.dangles.push({ segs, a: 0, v: 0, b: 0, w: 0, side: Math.sign(x) || 1 });
    };
    if (s.hair === 'ponytail' || s.hair === 'braids') {
      const m = new Merger();
      m.add(sphere(0.115, 14, 12), s.hairColor, { p: [0, 0.4, -0.2], s: [1, 0.85, 1] });
      for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; m.add(sphere(0.042, 9, 7), s.beads, { p: [Math.cos(a) * 0.095, 0.375 + Math.sin(a) * 0.03, -0.2 + Math.sin(a) * 0.09] }); }
      this.#mesh(m.build(), this.solid, head);
      strand(0, 0.46, -0.27, 5, 0.066, 0.5, 0, s.beads);
      strand(0.09, 0.43, -0.28, 4, 0.052, 0.45, 0.35, s.beads);
      strand(-0.09, 0.43, -0.28, 4, 0.052, 0.45, -0.35, s.beads);
      if (s.hair === 'braids') { strand(0.3, 0.02, -0.26, 3, 0.05, 0.15, 0.15, s.beads); strand(-0.3, 0.02, -0.26, 3, 0.05, 0.15, -0.15, s.beads); }
    } else if (s.hair === 'bun') {
      const m = new Merger();
      for (let i = 0; i < 15; i++) { const y = 1 - (i / 14) * 1.7; const r = Math.sqrt(Math.max(0, 1 - y * y)); const a = i * 2.4; m.add(sphere(0.085, 9, 8), i % 2 ? s.hairColor : '#2E211B', { p: [Math.cos(a) * r * 0.125, 0.53 + y * 0.115, -0.13 + Math.sin(a) * r * 0.125] }); }
      m.add(torus(0.15, 0.024, Math.PI * 2, 8, 24), GOLD, { p: [0, 0.415, -0.11], r: [Math.PI / 2 + 0.3, 0, 0] });
      this.#mesh(m.build(), this.solid, head);
      for (const d of [1, -1]) { strand(0.36 * d, -0.02, -0.12, 3, 0.044, 0.05, 0.12 * d, s.beads); strand(0.27 * d, -0.05, -0.27, 3, 0.046, 0.12, 0.08 * d, s.beads); }
    } else if (s.scarf) {
      const mat = shared('scarf', () => toon({ map: canvasTexture(64, 256, (g, w, h) => { g.fillStyle = '#F4EAD2'; g.fillRect(0, 0, w, h); g.fillStyle = '#1F8A4A'; g.fillRect(6, 0, 9, h); g.fillStyle = '#D8362A'; g.fillRect(w - 16, 0, 9, h); g.fillRect(0, h - 26, w, 8); }), side: THREE.DoubleSide }));
      this.tails = [];
      for (const d of [1, -1]) {
        const g = new THREE.PlaneGeometry(0.15, 0.55, 2, 9); g.translate(0, -0.275, 0);
        const mesh = this.#mesh(g, mat, head, { outline: false });
        mesh.position.set(-0.12 + 0.05 * d, 0.14, -0.46); mesh.rotation.set(0, 0, 0.22 * d);
        this.tails.push({ mesh, base: g.attributes.position.array.slice(), d });
      }
    } else if (s.hair === 'turban') this.tails = [];
    return this;
  }

  // ───────────── التعابير والحالات ─────────────
  setFace(kind) {
    if (this.face === kind) return;
    this.face = kind;
    for (const [k, m] of Object.entries(this.mouths)) m.visible = k === kind;
    const brow = { smile: [0, 0], open: [0.028, 0.06], worry: [0.035, 0.42], sad: [0.0, 0.36] }[kind];
    for (const b of [this.bones.browL, this.bones.browR]) {
      b.position.y = b.userData.y + brow[0];
      b.quaternion.copy(b.userData.q).multiply(new THREE.Quaternion().setFromAxisAngle(_z, -brow[1] * b.userData.side));
    }
  }

  /** idle | ready | run | stumble | cheer | sad | wave */
  setState(state) {
    if (state === this.state) return;
    this.state = state;
    this.stateT = 0;
    this.setFace({ idle: 'smile', ready: 'smile', run: 'smile', stumble: 'worry', cheer: 'open', sad: 'sad', wave: 'open', near: 'open' }[state] || 'smile');
  }

  setTint(color, amount = 1) {
    const mats = new Set();
    this.root.traverse((o) => { if (o.isMesh && o.material.userData.tint) mats.add(o.material); });
    for (const m of mats) if (m !== this.solid) m.userData.tint.value.set(color).multiplyScalar(amount);
  }

  /** يحدّث الهيكل. speed بوحدات العالم في الثانية. */
  update(dt, speed = 0) {
    if (this.frozen > 0) { this.frozen -= dt; return; }
    this.t += dt;
    this.stateT += dt;
    this.speed = damp(this.speed, speed, 8, dt);
    const b = this.bones;
    const st = this.state;
    const v = this.speed;
    const running = st === 'run' || st === 'near' || st === 'stumble';
    const gait = running ? clamp01(v / 1.2) : 0;             // 0 واقف، 1 جري كامل
    const power = clamp01(v / 9);
    // طول الخطوة يزيد مع السرعة، فيبقى تلامس القدم مع الأرض مقنعًا
    const stride = 1.5 + power * 1.6;
    this.phase += dt * (v / stride) * Math.PI * 2;
    const p = this.phase;
    const sL = Math.sin(p);
    const cL = Math.cos(p);
    const A = gait * (0.72 + power * 0.42);

    // الأرجل
    const leg = (thigh, shin, foot, s, c) => {
      const lift = Math.max(0, c);
      thigh.rotation.x = -A * s - gait * 0.12;
      shin.rotation.x = gait * (0.25 + lift * (1.0 + power * 0.7));
      foot.rotation.x = gait * (-0.25 * s + 0.12) ;
    };
    leg(b.thighL, b.shinL, b.footL, sL, cL);
    leg(b.thighR, b.shinR, b.footR, -sL, -cL);

    const breathe = Math.sin(this.t * 2.1);
    let bob = gait * Math.abs(Math.sin(p)) * (0.075 + power * 0.06);
    let lean = gait * (0.16 + power * 0.16);
    let twist = gait * sL * 0.16;
    let roll = gait * cL * 0.035;
    let aL = [gait * (-0.55 + sL * 0.12), 0, 0.14 + gait * 0.05]; // الذراع الحاملة
    let fL = -0.95 - gait * 0.35;
    let aR = [-(-sL) * -A * 1.05, 0, -0.14 - gait * 0.08];
    aR[0] = A * -1.05 * -sL * -1;                           // عكس الرجل اليمنى
    let fR = -(0.18 + gait * (1.05 + power * 0.35));
    let hx = -lean * 0.55 + breathe * 0.012 * (1 - gait);
    let hy = (1 - gait) * Math.sin(this.t * 0.6) * 0.14;
    let hz = 0;
    let sy = 1;
    let y = 0;

    if (st === 'idle' || st === 'ready') {
      aL = [-0.32 + breathe * 0.02, 0, 0.16];
      aR = [breathe * 0.03, 0, -0.17];
      if (st === 'ready') { lean = 0.26; aL[0] = -0.7; aR = [0.55, 0, -0.18]; fR = -1.2; hx = -0.18; bob = Math.abs(Math.sin(this.t * 5)) * 0.018; b.thighL.rotation.x = -0.5; b.shinL.rotation.x = 0.62; b.thighR.rotation.x = 0.32; b.shinR.rotation.x = 0.34; b.footR.rotation.x = 0.35; }
    } else if (st === 'wave') {
      aL = [-0.32, 0, 0.16]; aR = [-0.35, 0, -2.45 + Math.sin(this.t * 9) * 0.28]; fR = -0.35; hz = Math.sin(this.t * 3) * 0.06; bob = Math.abs(Math.sin(this.t * 4.5)) * 0.03;
    } else if (st === 'cheer') {
      const j = Math.max(0, Math.sin(this.t * 6.2)); y = j * 0.42;
      const land = clamp01(1 - Math.abs(Math.sin(this.t * 6.2)) * 4); sy = 1 - land * 0.09;
      aL = [-0.25, 0, 2.55 + Math.sin(this.t * 12) * 0.14]; aR = [-0.25, 0, -2.65 - Math.sin(this.t * 12) * 0.14]; fL = -0.4; fR = -0.35;
      b.thighL.rotation.x = -j * 0.75; b.shinL.rotation.x = j * 1.2; b.thighR.rotation.x = j * 0.2; b.shinR.rotation.x = j * 0.9;
      hz = Math.sin(this.t * 6.2) * 0.07; hx = -0.12; twist = Math.sin(this.t * 3.1) * 0.22;
    } else if (st === 'sad') {
      const k = smooth(0, 0.7, this.stateT); lean = 0.2 * k; hx = 0.42 * k; hy = Math.sin(this.t * 1.6) * 0.17 * k; aL = [-0.12, 0, 0.09]; aR = [0.02 + breathe * 0.02, 0, -0.07]; fL = -0.7; fR = -0.12; sy = 1 - 0.035 * k;
    } else if (st === 'stumble') {
      const w = Math.exp(-this.stateT * 2.2); const f = Math.sin(this.stateT * 22) * w;
      lean += 0.34 * w; roll += f * 0.14; aL = [-1.1 * w - 0.3, 0, 0.7 * w + 0.15]; aR = [-1.5 * w + aR[0] * (1 - w), 0, -1.5 * w - 0.15]; fR = lerp(fR, -0.5, w); hx = 0.12 * w; hy = f * 0.3;
    } else if (st === 'near') { lean += 0.05; hx -= 0.03; }

    const k = 1 - Math.exp(-dt * 16);
    const P = this.pose;
    P.lean = lerp(P.lean, lean, k); P.y = lerp(P.y ?? 0, y, 1 - Math.exp(-dt * 30));
    b.hips.position.y = 0.62 + bob - gait * 0.035;
    this.body.position.y = P.y;
    this.body.rotation.set(P.lean, 0, roll);
    this.body.scale.set(this.spec.scale * (2 - sy), this.spec.scale * sy, this.spec.scale * (2 - sy));
    b.chest.rotation.set(0.02 + breathe * 0.008, twist, 0);
    b.hips.rotation.y = -twist * 0.6;
    const setArm = (bone, fore, a, f) => { bone.rotation.x = lerp(bone.rotation.x, a[0], k); bone.rotation.y = lerp(bone.rotation.y, a[1], k); bone.rotation.z = lerp(bone.rotation.z, a[2], k); fore.rotation.x = lerp(fore.rotation.x, f, k); };
    setArm(b.armL, b.foreL, aL, fL);
    setArm(b.armR, b.foreR, aR, fR);
    b.head.rotation.x = lerp(b.head.rotation.x, hx, k); b.head.rotation.y = lerp(b.head.rotation.y, hy - twist * 0.6, k); b.head.rotation.z = lerp(b.head.rotation.z, hz, k);

    // الرمش
    this.blinkAt -= dt;
    if (this.blinkAt < 0) this.blinkAt = 1.8 + Math.random() * 3.4;
    const bl = this.blinkAt < 0.13 ? 0.12 : 1;
    b.eyes.scale.y = lerp(b.eyes.scale.y, bl, 1 - Math.exp(-dt * 60));

    this.#cloth(gait, power, sL);
    this.#swing(dt, gait, power);
  }

  #cloth(gait, power, sL) {
    const pos = this.robeMesh.geometry.attributes.position;
    const base = this.robeBase;
    const { top, bottom } = this.robeRange;
    // مواضع الركبتين تقريبًا في اتجاه الجري
    const reach = this.robeShort ? 0.2 : 0.34;
    const zl = Math.sin(-this.bones.thighL.rotation.x) * reach;
    const zr = Math.sin(-this.bones.thighR.rotation.x) * reach;
    const front = Math.max(zl, zr, 0);
    const back = Math.min(zl, zr, 0);
    const t = this.t;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]; const y = base[i * 3 + 1]; const z = base[i * 3 + 2];
      const k = clamp01((top - y) / (top - bottom));
      const kk = k * k;
      const r = Math.hypot(x, z) || 1;
      const dz = z / r; const dx = x / r;
      const legZ = dx > 0 ? zl : zr;
      let oz = dz > 0 ? front * dz : back * -dz;
      oz += legZ * Math.abs(dx) * 0.45;
      const flutter = Math.sin(t * (7 + power * 9) + dx * 3 + dz * 5 + y * 9) * (0.006 + gait * 0.02) * k;
      const drag = -gait * power * 0.12 * kk;
      pos.setXYZ(i, x * (1 - gait * 0.07 * k) + dx * flutter, y + kk * gait * 0.03 * (1 + Math.abs(sL)), z + oz * kk * 1.15 + drag + dz * flutter);
    }
    pos.needsUpdate = true;

    if (this.cape) {
      const cp = this.cape.geometry.attributes.position; const cb = this.capeBase;
      for (let i = 0; i < cp.count; i++) {
        const y = cb[i * 3 + 1]; const k = -y / 0.95; const x = cb[i * 3];
        const wave = Math.sin(t * (5 + power * 8) + y * 7 + x * 4) * (0.02 + gait * 0.07) * k;
        cp.setXYZ(i, x * (1 + k * 0.35), y * (1 - gait * 0.3 * k), -k * (0.12 + gait * (0.35 + power * 0.55)) * k + wave - Math.abs(x) * -0.25 * (1 - k));
      }
      cp.needsUpdate = true;
      this.bones.sash.rotation.x = -gait * (0.35 + Math.sin(t * 9) * 0.12) * -0.4;
    }
    if (this.tails) for (const q of this.tails) {
      const a = q.mesh.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const y = q.base[i * 3 + 1]; const k = -y / 0.55; const lift = gait * (0.5 + power * 0.5);
        a.setXYZ(i, q.base[i * 3] + Math.sin(t * 8 + y * 9 + q.d) * 0.03 * k, y * (1 - lift * 0.85), -k * lift * 0.55 + Math.sin(t * 11 + y * 12 + q.d * 2) * 0.05 * k * (0.3 + gait));
      }
      a.needsUpdate = true;
    }
  }

  #swing(dt, gait, power) {
    if (!this.dangles) return;
    const bobV = Math.cos(this.phase * 2) * gait;
    for (const d of this.dangles) {
      const target = gait * (0.55 + power * 0.6) + bobV * 0.22 + Math.sin(this.t * 2 + d.side) * 0.04;
      d.v += ((target - d.a) * 60 - d.v * 7) * dt; d.a += d.v * dt;
      const tz = Math.sin(this.phase) * gait * 0.2 + Math.sin(this.t * 1.7 + d.side) * 0.05;
      d.w += ((tz - d.b) * 50 - d.w * 6) * dt; d.b += d.w * dt;
      d.segs.forEach((s, i) => { s.rotation.x = d.a * (i === 0 ? 0.5 : 0.16); s.rotation.z = d.b * (0.4 + i * 0.12); });
    }
  }

  setOutline(on) { this.root.traverse((o) => { if (o.userData.outline) o.visible = on; }); }

  dispose() {
    this.root.removeFromParent();
    for (const o of this.own) o.dispose?.();
  }
}

export function createCharacter(id, opts) {
  return new Character(id, opts).buildDangles();
}
