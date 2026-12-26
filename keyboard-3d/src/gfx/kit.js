// أدوات بناء المجسمات: تلوين الأشكال ودمجها، والخامة الكرتونية، والقماش المرسوم.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export { THREE };

const _c = new THREE.Color();

/** يضيف لونًا موحدًا لكل رؤوس الشكل ويزيل ما لا يلزم حتى يمكن دمجه مع غيره. */
export function paint(geo, color) {
  _c.set(color);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = _c.r; arr[i * 3 + 1] = _c.g; arr[i * 3 + 2] = _c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  geo.deleteAttribute('uv');
  geo.deleteAttribute('uv1');
  geo.deleteAttribute('uv2');
  if (!geo.index) {
    const idx = new Uint32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  return geo;
}

/** تدرج لوني رأسي بين لونين (للجدران والكثبان والأشجار). */
export function paintY(geo, bottom, top) {
  paint(geo, bottom);
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox;
  const a = new THREE.Color(bottom);
  const b = new THREE.Color(top);
  const pos = geo.attributes.position;
  const col = geo.attributes.color;
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) - min.y) / Math.max(1e-6, max.y - min.y);
    _c.copy(a).lerp(b, t);
    col.setXYZ(i, _c.r, _c.g, _c.b);
  }
  return geo;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

export function place(geo, { p = [0, 0, 0], r = [0, 0, 0], s = 1, q = null } = {}) {
  _e.set(r[0], r[1], r[2]);
  if (q) _q.copy(q); else _q.setFromEuler(_e);
  if (typeof s === 'number') _s.set(s, s, s); else _s.set(s[0], s[1], s[2]);
  geo.applyMatrix4(_m.compose(_v.set(p[0], p[1], p[2]), _q, _s));
  return geo;
}

/** يجمع أشكالًا ملونة ثم يدمجها في شكل واحد: استدعاء رسم واحد بدل العشرات. */
export class Merger {
  constructor() { this.list = []; }

  add(geo, color, at) {
    if (color != null) paint(geo, color);
    if (at) place(geo, at);
    this.list.push(geo);
    return this;
  }

  get empty() { return this.list.length === 0; }

  build() {
    const g = mergeGeometries(this.list, false);
    this.list.forEach((x) => x.dispose());
    this.list = [];
    return g;
  }
}

// ───────────── الأشكال الأساسية ─────────────
export const sphere = (r = 1, w = 18, h = 14, ...rest) => new THREE.SphereGeometry(r, w, h, ...rest);
export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
export const cyl = (rt, rb, h, seg = 14, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const cone = (r, h, seg = 12) => new THREE.ConeGeometry(r, h, seg);
export const torus = (r, t, a = Math.PI * 2, rs = 8, ts = 22) => new THREE.TorusGeometry(r, t, rs, ts, a);
export const capsule = (r, l, cs = 5, rs = 12) => new THREE.CapsuleGeometry(r, l, cs, rs);

/** صندوق بحواف مشطوفة ناعمة. */
export function roundBox(w, h, d, r = 0.05, seg = 3) {
  const s = new THREE.Shape();
  const x = w / 2 - r;
  const y = d / 2 - r;
  s.absarc(x, y, r, 0, Math.PI / 2);
  s.absarc(-x, y, r, Math.PI / 2, Math.PI);
  s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5);
  s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
  const b = Math.min(r * 0.7, h * 0.3);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: seg, curveSegments: seg * 2 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -h / 2 + b, 0);
  return g;
}

/** منحنى دوراني من نقاط [نصف القطر، الارتفاع]. */
export function lathe(points, seg = 28, start = 0, len = Math.PI * 2) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), seg, start, len);
}

// ───────────── الخامة الكرتونية ─────────────
let gradient = null;
function toonGradient() {
  if (gradient) return gradient;
  // أربع درجات ناعمة: ظل، نصف ظل، ضوء، لمعة
  const data = new Uint8Array([118, 118, 178, 178, 236, 236, 255, 255]);
  gradient = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
  gradient.minFilter = gradient.magFilter = THREE.LinearFilter;
  gradient.needsUpdate = true;
  return gradient;
}

/** أشعة الحافة المشتركة بين الشخصيات: يضبطها العالم حسب إضاءته. */
export const rim = { color: { value: new THREE.Color('#9fd0ff') }, power: { value: 2.6 }, strength: { value: 0.55 } };

export function toon({ map = null, vertexColors = false, color = '#ffffff', side = THREE.FrontSide, emissive = null, emissiveMap = null, transparent = false, opacity = 1, rimScale = 1 } = {}) {
  const m = new THREE.MeshToonMaterial({ map, vertexColors, color, side, gradientMap: toonGradient(), transparent, opacity });
  if (emissive) { m.emissive = new THREE.Color(emissive); m.emissiveMap = emissiveMap; }
  const tint = { value: new THREE.Color(0, 0, 0) };
  const scale = { value: rimScale };
  m.userData.tint = tint;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRimColor = rim.color;
    sh.uniforms.uRimPower = rim.power;
    sh.uniforms.uRimStrength = rim.strength;
    sh.uniforms.uRimScale = scale;
    sh.uniforms.uTint = tint;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor; uniform float uRimPower; uniform float uRimStrength; uniform float uRimScale; uniform vec3 uTint;')
      .replace('#include <opaque_fragment>', `
        float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), uRimPower);
        outgoingLight += uRimColor * rimF * uRimStrength * uRimScale * (0.45 + 0.55 * clamp(normal.y + 0.35, 0.0, 1.0));
        outgoingLight += uTint;
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'toon-rim';
  return m;
}

/** خامة حد خارجي داكن (غلاف مقلوب) تعطي الشخصيات خطًا كرتونيًا نظيفًا. */
export function outlineMaterial(width = 0.013, color = '#0b1626') {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWidth = { value: width };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWidth;')
      .replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * uWidth;');
  };
  m.customProgramCacheKey = () => `outline-${width}`;
  return m;
}

// ───────────── القماش المرسوم ─────────────
export function canvasTexture(w, h, draw, { repeat = false, srgb = true, mip = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  t.generateMipmaps = mip;
  t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  return t;
}

/** زخرفة المثلثات السودانية على شريط أفقي أو رأسي. */
export function zigzag(g, x, y, w, h, n, colors, vertical = false) {
  const [a, b] = colors;
  g.fillStyle = a;
  g.fillRect(x, y, w, h);
  g.fillStyle = b;
  g.beginPath();
  for (let i = 0; i < n; i++) {
    if (vertical) {
      const s = h / n;
      g.moveTo(x, y + i * s); g.lineTo(x + w, y + (i + 0.5) * s); g.lineTo(x, y + (i + 1) * s);
    } else {
      const s = w / n;
      g.moveTo(x + i * s, y + h); g.lineTo(x + (i + 0.5) * s, y); g.lineTo(x + (i + 1) * s, y + h);
    }
  }
  g.fill();
}

/** بث عشوائي ثابت حتى يتكرر العالم نفسه في كل مرة. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** تقريب أسي مستقل عن معدل الإطارات. */
export const damp = (cur, target, lambda, dt) => target + (cur - target) * Math.exp(-lambda * dt);
