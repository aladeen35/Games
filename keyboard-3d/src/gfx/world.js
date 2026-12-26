// العالم: سماء وماء ومعالم سودانية. كل بيئة مقطع هندسي مدموج يتكرر على طول الطريق.
// الطريق يمتد نحو -X، والكاميرا في جهة +Z، والمعالم خلف المضمار في جهة -Z.
import { THREE, Merger, paint, paintY, sphere, box, cyl, cone, torus, capsule, roundBox, lathe, rng, rim, lerp } from './kit.js';

export const PERIOD = 96;

export const WORLDS = [
  { id: 'nile', name: 'شارع النيل', place: 'الخرطوم', time: 'ليل', icon: '🌙', colors: ['#16305c', '#EFC477'] },
  { id: 'meroe', name: 'أهرامات البجراوية', place: 'مروي', time: 'غروب', icon: '🔺', colors: ['#d8683a', '#ffd27a'] },
  { id: 'market', name: 'سوق أم درمان', place: 'أم درمان', time: 'نهار', icon: '🛍️', colors: ['#3aa3d8', '#ffce54'] },
  { id: 'redsea', name: 'شاطئ البحر الأحمر', place: 'بورتسودان', time: 'صباح', icon: '🌊', colors: ['#19b5c4', '#ffe9b8'] },
];

const T = {
  nile: { sky: ['#0a1838', '#1f4378', '#e08a52'], fog: ['#29446f', 34, 150], ground: '#9c8058', far: '#8f6d44', hemi: ['#86a8e8', '#7a5a3a', 1.55], sun: ['#ffd9a0', 2.1, [6, 11, 9]], rim: ['#8fc4ff', 0.75], stars: 1, disc: ['#fff3cf', 0.045, [-0.75, 0.36, -0.6]], water: ['#0f3c66', '#4c93c4', -15], key: ['#26364f', '#3d5478'], exposure: 1.12 },
  meroe: { sky: ['#4b3a7c', '#e0693f', '#ffd98a'], fog: ['#f0a066', 38, 165], ground: '#d6a56c', far: '#c9813f', hemi: ['#ffe0c8', '#a8744a', 1.75], sun: ['#ffd3a0', 2.6, [-9, 7, 6]], rim: ['#ffd9a0', 0.8], stars: 0, disc: ['#fff0b8', 0.09, [-0.92, 0.12, -0.42]], water: null, key: ['#6a3f2c', '#9a6240'], exposure: 1.05 },
  market: { sky: ['#2f8fd4', '#7cc8ee', '#e9f6fb'], fog: ['#cfe9f3', 42, 170], ground: '#d9b073', far: '#cda064', hemi: ['#dff2ff', '#b98d55', 2.0], sun: ['#fff4da', 3.0, [5, 12, 8]], rim: ['#ffffff', 0.5], stars: 0, disc: ['#ffffff', 0.05, [-0.5, 0.7, -0.5]], water: null, key: ['#31465f', '#4c6a8c'], exposure: 1.0 },
  redsea: { sky: ['#1d86cf', '#6fd0ea', '#fdf0cf'], fog: ['#c6ecf0', 46, 185], ground: '#f0d7a0', far: '#e6c98c', hemi: ['#e2f8ff', '#d2b27a', 2.0], sun: ['#fff3d2', 3.0, [7, 11, 7]], rim: ['#d9fbff', 0.6], stars: 0, disc: ['#fffbe0', 0.06, [-0.8, 0.42, -0.45]], water: ['#0f9fb5', '#7fe6e0', -8], key: ['#1f5a70', '#2f7f98'], exposure: 1.0 },
};

// ───────────── عناصر متكررة ─────────────
function palm(m, x, z, h, R, trunk = '#7d5733', leaf = ['#1f7a45', '#39a45c']) {
  const lean = (R() - 0.5) * 0.9;
  for (let i = 0; i < 6; i++) { const t = i / 6; m.add(cyl(0.13 - t * 0.04, 0.17 - t * 0.04, h / 6 + 0.05, 7), i % 2 ? trunk : '#8f6640', { p: [x + lean * t * t, h * (t + 1 / 12), z], r: [0, 0, -lean * t * 0.35] }); }
  const tx = x + lean;
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R();
    const g = new THREE.PlaneGeometry(0.5, 2.1, 2, 5);
    g.translate(0, 1.05, 0);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { const y = p.getY(k); const e = y / 2.1; p.setZ(k, e * e * 1.25 + Math.abs(p.getX(k)) * 0.5); p.setX(k, p.getX(k) * (1 - e * 0.75)); }
    const d = g.clone(); d.index.array.reverse?.();
    const mat = { r: [Math.PI / 2 - 0.55, 0, 0] };
    for (const q of [g, d]) { paint(q, i % 2 ? leaf[0] : leaf[1]); q.rotateX(mat.r[0]); q.rotateY(a); q.translate(tx, h, z); q.computeVertexNormals(); m.add(q); }
  }
  for (let i = 0; i < 4; i++) m.add(sphere(0.12, 6, 5), '#a8501f', { p: [tx + Math.cos(i * 1.6) * 0.17, h - 0.16, z + Math.sin(i * 1.6) * 0.17] });
}

function bush(m, x, z, s, c = ['#3b7d46', '#5a9b52']) {
  for (let i = 0; i < 4; i++) m.add(new THREE.IcosahedronGeometry(0.34 * s, 0), c[i % 2], { p: [x + Math.cos(i * 1.7) * 0.26 * s, 0.2 * s + (i === 0 ? 0.15 * s : 0), z + Math.sin(i * 1.7) * 0.2 * s] });
}

function acacia(m, x, z, h) {
  m.add(cyl(0.1, 0.17, h, 6), '#6f4e31', { p: [x, h / 2, z], r: [0, 0, 0.08] });
  for (let i = 0; i < 4; i++) m.add(cyl(0.04, 0.07, h * 0.5, 5), '#6f4e31', { p: [x + Math.cos(i * 1.6) * 0.45, h * 0.92, z + Math.sin(i * 1.6) * 0.45], r: [Math.sin(i * 1.6) * 0.8, 0, -Math.cos(i * 1.6) * 0.8] });
  for (let i = 0; i < 6; i++) m.add(new THREE.IcosahedronGeometry(1, 1), i % 2 ? '#7f8f3c' : '#93a349', { p: [x + Math.cos(i * 1.05) * 0.95, h + 0.32 + (i % 2) * 0.14, z + Math.sin(i * 1.05) * 0.8], s: [0.95, 0.27, 0.8] });
}

function rocks(m, x, z, s, c) { for (let i = 0; i < 3; i++) m.add(new THREE.DodecahedronGeometry(0.4 * s, 0), c, { p: [x + i * 0.42 * s, 0.12 * s, z + (i % 2) * 0.3 * s], s: [1, 0.62, 0.8], r: [i, i * 2, 0] }); }

function building(m, glow, x, z, w, h, d, R, { base, win = '#ffd98c', lit = 0.6, trim = null } = {}) {
  m.add(box(w, h, d), base, { p: [x, h / 2, z] });
  if (trim) m.add(box(w + 0.2, 0.25, d + 0.2), trim, { p: [x, h, z] });
  const cols = Math.max(2, Math.floor(w / 0.85)); const rows = Math.max(1, Math.floor(h / 1.05));
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const on = R() < lit;
    const g = new THREE.PlaneGeometry((w / cols) * 0.5, 0.5);
    (on ? glow : m).add(g, on ? (R() < 0.8 ? win : '#bfe3ff') : '#26344c', { p: [x - w / 2 + (i + 0.5) * (w / cols), 0.65 + j * 1.05, z + d / 2 + 0.02] });
  }
}

function minaret(m, glow, x, z, h, c = '#efe3c8', cap = '#2f8f6a') {
  m.add(cyl(0.62, 0.78, h * 0.55, 8), c, { p: [x, h * 0.275, z] });
  m.add(cyl(0.95, 0.75, 0.35, 12), c, { p: [x, h * 0.56, z] });
  m.add(cyl(0.44, 0.52, h * 0.3, 10), c, { p: [x, h * 0.72, z] });
  m.add(cyl(0.72, 0.52, 0.26, 12), c, { p: [x, h * 0.88, z] });
  m.add(lathe([[0, 1.15], [0.1, 0.95], [0.34, 0.6], [0.44, 0.28], [0.36, 0]].reverse(), 12), cap, { p: [x, h * 0.89, z] });
  m.add(torus(0.13, 0.03, Math.PI * 1.5, 5, 12), '#ffd76a', { p: [x, h * 0.89 + 1.32, z], r: [0, 0, 0.8] });
  if (glow) for (const k of [0.6, 0.9]) glow.add(cyl(0.5, 0.5, 0.1, 10), '#ffdf94', { p: [x, h * k + 0.2, z] });
}

function dome(m, x, y, z, r, c) { m.add(sphere(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), c, { p: [x, y, z], s: [1, 1.12, 1] }); m.add(cone(r * 0.09, r * 0.6, 6), '#ffd76a', { p: [x, y + r * 1.32, z] }); }

function lamp(m, glow, x, z, side = 1) {
  m.add(cyl(0.05, 0.08, 4.3, 7), '#24324a', { p: [x, 2.15, z] });
  m.add(cyl(0.035, 0.035, 1.1, 6), '#24324a', { p: [x, 4.25, z + 0.5 * side], r: [Math.PI / 2, 0, 0] });
  m.add(box(0.34, 0.1, 0.62), '#1a2538', { p: [x, 4.24, z + 1.0 * side] });
  glow.add(box(0.28, 0.05, 0.54), '#ffe6a8', { p: [x, 4.17, z + 1.0 * side] });
}

function flags(m, x0, x1, y, z, R) {
  const n = 13; const cols = ['#e02b2b', '#f6c021', '#138a43', '#1e63b8', '#f0642a'];
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; const sag = Math.sin(t * Math.PI) * 0.7; for (const f of [0, Math.PI]) m.add(cone(0.2, 0.44, 3).scale(1, 1, 0.08), cols[(i + Math.floor(R() * 2)) % 5], { p: [lerp(x0, x1, t), y - sag - 0.2, z], r: [Math.PI, f, 0] }); }
  const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector3(lerp(x0, x1, t), y - Math.sin(t * Math.PI) * 0.7, z)); }
  m.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.02, 4), '#5b4630');
}

function camel(m, x, z, s, d = 1) {
  const c = '#c99a5b';
  const a = (g, p, o = {}) => m.add(g, o.c || c, { p: [x + p[0] * s * d, p[1] * s, z + p[2] * s], r: o.r, s: (o.s || [1, 1, 1]).map((v) => v * s) });
  a(sphere(0.6, 12, 9), [0, 1.55, 0], { s: [1.35, 0.78, 0.72] }); a(sphere(0.36, 10, 8), [0, 2.02, 0], { s: [1, 1, 0.8] });
  for (const [px, pz] of [[0.52, 0.22], [0.52, -0.22], [-0.52, 0.22], [-0.52, -0.22]]) a(cyl(0.08, 0.06, 1.3, 6), [px, 0.65, pz]);
  a(cyl(0.13, 0.19, 1.05, 7), [-1.0, 1.95, 0], { r: [0, 0, 0.75 * d] }); a(sphere(0.21, 9, 7), [-1.42, 2.4, 0], { s: [1.5, 0.85, 0.8] });
  a(roundBox(0.85, 0.12, 0.98, 0.1, 1), [0, 2.03, 0], { c: '#d8362a' }); a(roundBox(0.5, 0.14, 1.0, 0.08, 1), [0, 2.09, 0], { c: '#f6c021' });
}

// ───────────── البيئات ─────────────
const BUILD = {
  nile(m, g, R) {
    // الكورنيش: سور ونخيل وأعمدة إنارة، ثم النيل وعليه الضفة الأخرى
    m.add(box(PERIOD, 0.5, 0.45), '#c9b48c', { p: [0, 0.25, -11.4] });
    for (let i = 0; i < 24; i++) m.add(cyl(0.16, 0.19, 0.95, 8), '#e0cda4', { p: [-PERIOD / 2 + i * 4 + 2, 0.5, -11.4] });
    m.add(box(PERIOD, 0.12, 0.3), '#e8d7b0', { p: [0, 0.98, -11.4] });
    for (let i = 0; i < 6; i++) lamp(m, g, -PERIOD / 2 + i * 16 + 5, -10.6, 1);
    for (let i = 0; i < 8; i++) palm(m, -PERIOD / 2 + i * 12 + 9 + R() * 3, -9.6 - R() * 0.8, 4.6 + R() * 1.8, R);
    for (let i = 0; i < 9; i++) bush(m, -PERIOD / 2 + i * 10.6 + R() * 5, -8.6 - R(), 1 + R() * 0.7);
    for (let i = 0; i < 5; i++) { const x = -PERIOD / 2 + i * 19 + 11; m.add(box(1.9, 0.1, 0.5), '#7d5733', { p: [x, 0.55, -8.9] }); for (const d of [1, -1]) m.add(box(0.12, 0.55, 0.45), '#24324a', { p: [x + 0.75 * d, 0.27, -8.9] }); }
    // الضفة الأخرى
    m.add(box(PERIOD, 0.9, 6), '#4b4a40', { p: [0, 0, -49] });
    let x = -PERIOD / 2 + 2;
    while (x < PERIOD / 2 - 4) { const w = 3 + R() * 3.4; building(m, g, x + w / 2, -50 - R() * 5, w, 3.5 + R() * 9, 3.4, R, { base: ['#39507a', '#44597f', '#524e74', '#2f4668'][Math.floor(R() * 4)], lit: 0.55 }); x += w + 0.5 + R() * 2; }
    // برج بيضاوي على النيل ومئذنتان وقبة
    m.add(lathe([[1.6, 0], [2.9, 3.5], [3.4, 8], [3.1, 12.5], [1.9, 16], [0, 17.4]], 22), '#6f93b8', { p: [-20, 0, -47.5], s: [1, 1, 0.62] });
    for (let j = 1; j < 14; j++) for (let i = -3; i <= 3; i++) if (R() < 0.7) g.add(new THREE.PlaneGeometry(0.42, 0.42), '#ffe2a0', { p: [-20 + i * 0.75, j * 1.12, -47.5 + Math.sqrt(Math.max(0, 1 - (i * 0.75 / 3.4) ** 2)) * 2.02 + 0.12] });
    minaret(m, g, 18, -46.5, 12.5); minaret(m, g, 27, -46.5, 12.5); dome(m, 22.5, 3.6, -47, 2.6, '#3fa27c'); m.add(box(7.2, 3.6, 4), '#e6d9bd', { p: [22.5, 1.8, -47.4] });
    // جسر معلق بعيد
    for (const px of [-2, 8]) m.add(box(0.5, 9.5, 0.7), '#c9cfda', { p: [px, 4.7, -42] });
    m.add(box(26, 0.35, 1.1), '#aeb7c8', { p: [3, 2.7, -42] });
    for (let i = -6; i <= 6; i++) for (const px of [-2, 8]) { const dx = i * 1.0; const L = Math.hypot(dx, 6.4); m.add(cyl(0.025, 0.025, L, 4), '#dfe6f2', { p: [px + dx / 2, 2.9 + 3.2, -42], r: [0, 0, Math.atan2(dx, 6.4)] }); }
  },
  meroe(m, g, R) {
    for (let i = 0; i < 7; i++) { const w = 13 + R() * 16; const s = sphere(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2); paintY(s, '#cf8a48', '#f2bd77'); m.add(s, null, { p: [-PERIOD / 2 + i * 14 + R() * 7, -0.25, -30 - R() * 26], s: [w, 2 + R() * 3.4, 8 + R() * 5] }); }
    const pyr = (x, z, h, broken) => {
      const b = h * 0.42;
      const steps = 11;
      const top = broken ? steps * 0.68 : steps;
      for (let i = 0; i < top; i++) { const t = i / steps; const w = (b * (1 - t) + 0.09) * 2; m.add(box(w, h / steps + 0.02, w), i % 2 ? '#b4662f' : '#c67a3c', { p: [x, (i + 0.5) * (h / steps), z] }); }
      if (broken) for (let k = 0; k < 4; k++) m.add(box(0.5, 0.34, 0.5), '#b4662f', { p: [x + (R() - 0.5) * 1.2, h * 0.68 + 0.1, z + (R() - 0.5) * 1.0], r: [0, R() * 2, R() * 0.5] });
      // مصلى المدخل
      m.add(box(b * 0.72, h * 0.27, b * 0.75), '#d08a4c', { p: [x, h * 0.135, z + b + b * 0.22] });
      for (const d of [1, -1]) m.add(box(b * 0.24, h * 0.36, b * 0.26), '#dd9a5a', { p: [x + b * 0.36 * d, h * 0.18, z + b * 1.6], r: [-0.08, 0, 0] });
      m.add(box(b * 0.27, h * 0.19, 0.06), '#4b2716', { p: [x, h * 0.095, z + b * 1.62] });
    };
    [[-40, -18, 8.5, 0], [-31.5, -21, 10.5, 1], [-22, -17.5, 7.5, 0], [-11, -20.5, 11.5, 0], [0, -17, 7, 1], [9, -21, 9.8, 0], [19, -17.6, 8.2, 0], [29, -21, 11, 1], [39, -17.5, 7.2, 0], [-37, -31, 9, 0], [-16, -32, 10, 1], [4, -31, 9.5, 0], [24, -32, 9.5, 0]].forEach((a) => pyr(...a));
    for (let i = 0; i < 5; i++) acacia(m, -PERIOD / 2 + i * 19 + 7 + R() * 5, -10 - R() * 2, 2.5 + R() * 0.8);
    for (let i = 0; i < 13; i++) rocks(m, -PERIOD / 2 + R() * PERIOD, -7.5 - R() * 5, 0.6 + R() * 1.1, R() < 0.5 ? '#a4602f' : '#bb7840');
    camel(m, -27, -12.4, 1.15); camel(m, -23.4, -12.9, 1.0); camel(m, 14, -12.4, 1.1, -1);
    for (let i = 0; i < 3; i++) { const x = -34 + i * 31; m.add(cone(2, 2.2, 4), ['#f3e3c0', '#d8362a', '#f6c021'][i], { p: [x, 1.1, -12.6], r: [0, Math.PI / 4, 0] }); m.add(box(0.9, 1.1, 0.05), '#4b2716', { p: [x, 0.5, -11.25], r: [-0.55, 0, 0] }); }
  },
  market(m, g, R) {
    const wall = ['#e8c98f', '#dcb274', '#f1dcb0', '#d59a62', '#c98a5a'];
    let x = -PERIOD / 2 + 1;
    while (x < PERIOD / 2 - 3) {
      const w = 3.6 + R() * 2.2; const h = 2.8 + R() * 1.9; const c = wall[Math.floor(R() * wall.length)];
      m.add(box(w, h, 3.4), c, { p: [x + w / 2, h / 2, -13.5] }); m.add(box(w + 0.16, 0.22, 3.5), '#f7ead0', { p: [x + w / 2, h, -13.5] });
      m.add(box(0.95, 1.75, 0.08), ['#1f7a6b', '#2a6fb5', '#8f3d2a'][Math.floor(R() * 3)], { p: [x + w * 0.3, 0.87, -11.78] });
      m.add(box(0.85, 0.75, 0.08), '#3b4a5c', { p: [x + w * 0.72, 1.75, -11.78] }); m.add(box(0.98, 0.1, 0.1), '#f7ead0', { p: [x + w * 0.72, 1.32, -11.75] });
      x += w + 0.12;
    }
    // أكشاك بمظلات مخططة وبضاعة
    const cols = [['#e02b2b', '#fff6e6'], ['#1f8a4a', '#fff6e6'], ['#1e63b8', '#f6c021'], ['#f0642a', '#fff6e6']];
    for (let i = 0; i < 10; i++) {
      const sx = -PERIOD / 2 + i * 9.6 + 4 + R(); const z = -9.1; const [a, b] = cols[i % 4];
      for (const [px, pz] of [[1.35, 0.8], [-1.35, 0.8], [1.35, -0.8], [-1.35, -0.8]]) m.add(cyl(0.05, 0.05, 2.5, 6), '#7d5733', { p: [sx + px, 1.25, z + pz] });
      for (let k = 0; k < 8; k++) m.add(box(0.4, 0.06, 2.3), k % 2 ? a : b, { p: [sx - 1.4 + k * 0.4, 2.55, z + 0.15], r: [0.24, 0, 0] });
      m.add(box(2.9, 0.75, 1.3), '#9a6a3f', { p: [sx, 0.38, z] });
      const goods = ['#e8541f', '#f6c021', '#7fae3a', '#b0232b', '#e9a13c'];
      for (let k = 0; k < 4; k++) { const gx = sx - 1.05 + k * 0.7; if (i % 3 === 1) { m.add(cone(0.29, 0.42, 9), ['#c9471d', '#e9b02a', '#8a5a2a', '#d9cf9a'][k], { p: [gx, 0.97, z] }); } else if (i % 3 === 2) { m.add(lathe([[0.1, 0], [0.2, 0.12], [0.22, 0.26], [0.1, 0.42], [0.12, 0.5]], 10), k % 2 ? '#b5603a' : '#7b3a26', { p: [gx, 0.75, z] }); } else for (let q = 0; q < 5; q++) m.add(sphere(0.13, 7, 6), goods[(k + i) % 5], { p: [gx + (q % 2) * 0.17 - 0.08, 0.85 + (q > 3 ? 0.17 : 0), z - 0.2 + (q >> 1) * 0.19] }); }
    }
    for (let i = 0; i < 6; i++) flags(m, -PERIOD / 2 + i * 16 + 1, -PERIOD / 2 + i * 16 + 14.5, 5.4, -10.3, R);
    // قبة فضية ومآذن بعيدة
    m.add(box(9, 4.6, 7), '#f3ead6', { p: [-12, 2.3, -24] }); dome(m, -12, 4.6, -24, 4.1, '#c9d2da');
    for (const [dx, dz] of [[4, 3], [-4, 3]]) dome(m, -12 + dx, 4.6, -24 + dz, 0.85, '#c9d2da');
    minaret(m, null, 16, -23, 13.5, '#f3ead6', '#2f8f6a'); minaret(m, null, 34, -26, 11.5, '#efe0c0', '#c9d2da');
    for (let i = 0; i < 7; i++) palm(m, -PERIOD / 2 + i * 14 + 5 + R() * 4, -18 - R() * 3, 6 + R() * 2, R);
    for (let i = 0; i < 9; i++) building(m, g, -PERIOD / 2 + i * 11 + 4, -36 - R() * 6, 6 + R() * 3, 4 + R() * 5, 4, R, { base: ['#dcc193', '#e6cfa4', '#cfae7c'][i % 3], lit: 0 });
  },
  redsea(m, g, R) {
    for (let i = 0; i < 9; i++) palm(m, -PERIOD / 2 + i * 10.7 + 4 + R() * 3, -6.6 - R() * 0.7, 4 + R() * 1.6, R);
    for (let i = 0; i < 6; i++) { const x = -PERIOD / 2 + i * 16 + 8 + R() * 3; const c = ['#e02b2b', '#1e63b8', '#f6c021'][i % 3]; m.add(cyl(0.05, 0.05, 2.5, 6), '#f7f3e8', { p: [x, 1.25, -7.1], r: [0.1, 0, 0] }); for (let k = 0; k < 8; k++) m.add(cone(1.5, 0.62, 3, 1).scale(0.42, 1, 1), k % 2 ? c : '#fff6e6', { p: [x + Math.sin(k * 0.785) * 0.62, 2.45, -7.2 + Math.cos(k * 0.785) * 0.62], r: [0, k * 0.785, 0] }); }
    // مراكب شراعية وصيد
    for (let i = 0; i < 6; i++) { const x = -PERIOD / 2 + i * 16.5 + R() * 6; const z = -17 - R() * 20; const s = 0.9 + R() * 0.7; m.add(lathe([[0.02, 0], [0.5, 0.1], [0.62, 0.5]], 14), i % 2 ? '#a4512c' : '#2a6fb5', { p: [x, -0.1, z], s: [2.7 * s, 1.1 * s, 0.95 * s] }); m.add(cyl(0.05, 0.06, 4 * s, 6), '#7d5733', { p: [x, 2 * s, z] }); const sail = new THREE.Shape(); sail.moveTo(0, 0); sail.lineTo(2.1, 0.2); sail.lineTo(0.05, 3.5); for (const f of [0, 1]) { const q = new THREE.ShapeGeometry(sail); if (f) q.index.array.reverse(); m.add(q, '#fff8e8', { p: [x + 0.08, 0.6 * s, z], s }); q.computeVertexNormals(); } }
    // منارة على لسان صخري
    for (let i = 0; i < 9; i++) m.add(new THREE.DodecahedronGeometry(1.4, 0), i % 2 ? '#8a7a66' : '#a08e77', { p: [-13 + i * 1.5, 0, -26 + (i % 3)], s: [1, 0.55, 0.9], r: [i, i, 0] });
    for (let k = 0; k < 5; k++) m.add(cyl(1.05 - k * 0.1, 1.15 - k * 0.1, 1.9, 14), k % 2 ? '#e02b2b' : '#fff6e6', { p: [-7, 1.4 + k * 1.9, -26] });
    m.add(cyl(1.0, 1.0, 0.2, 14), '#3b4a5c', { p: [-7, 11, -26] }); m.add(cone(0.85, 0.9, 12), '#e02b2b', { p: [-7, 12.75, -26] }); g.add(cyl(0.55, 0.55, 1.1, 12), '#fff0b0', { p: [-7, 11.7, -26] });
    // جبال البحر الأحمر البعيدة
    for (let i = 0; i < 12; i++) { const q = cone(7 + R() * 6, 7 + R() * 9, 5); paintY(q, '#a78f86', '#c9b3a4'); m.add(q, null, { p: [-PERIOD / 2 + i * 8 + R() * 4, 2, -78 - R() * 8], r: [0, R() * 3, 0] }); }
    for (let i = 0; i < 14; i++) rocks(m, -PERIOD / 2 + R() * PERIOD, -7.4 - R() * 0.8, 0.35 + R() * 0.4, R() < 0.5 ? '#e8b59a' : '#d9c2a0');
    for (let i = 0; i < 9; i++) { const x = -PERIOD / 2 + R() * PERIOD; m.add(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 5), i % 2 ? '#f0642a' : '#e8323c', { p: [x, 0.05, -5.8 - R()], r: [0, R() * 3, 0] }); }
  },
};

const cache = new Map();
function segmentGeometry(id) {
  if (!cache.has(id)) {
    const m = new Merger(); const g = new Merger();
    BUILD[id](m, g, rng(7 + id.length * 13));
    cache.set(id, { solid: m.build(), glow: g.empty ? null : g.build() });
  }
  return cache.get(id);
}

function makeSky(t) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { a: { value: new THREE.Color(t.sky[0]) }, b: { value: new THREE.Color(t.sky[1]) }, c: { value: new THREE.Color(t.sky[2]) }, d: { value: new THREE.Color(t.disc[0]) }, dir: { value: new THREE.Vector3(...t.disc[2]).normalize() }, size: { value: t.disc[1] }, stars: { value: t.stars }, time: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform vec3 a,b,c,d,dir; uniform float size,stars,time; varying vec3 vD;
      float h(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 v = normalize(vD); float y = v.y;
        vec3 col = mix(c, b, smoothstep(-0.02, 0.22, y)); col = mix(col, a, smoothstep(0.16, 0.75, y));
        float s = distance(v, dir); col = mix(col, d, smoothstep(size, size*0.9, s)); col += d * 0.28 * exp(-s * 5.0) + d * 0.35 * exp(-s * 18.0);
        if (stars > 0.5 && y > 0.03) { vec3 g = floor(v * 90.0); float r = h(g); vec3 f = fract(v * 90.0) - 0.5; float tw = 0.6 + 0.4 * sin(time * 2.0 + r * 60.0); col += vec3(1.0, 0.96, 0.85) * step(0.982, r) * smoothstep(0.34, 0.05, length(f)) * tw * smoothstep(0.03, 0.3, y); }
        gl_FragColor = vec4(col, 1.0); \n#include <colorspace_fragment>\n}`,
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), m);
  o.frustumCulled = false; o.renderOrder = -10;
  return o;
}

function makeWater(t) {
  const [c1, c2, z] = t.water;
  const m = new THREE.ShaderMaterial({
    toneMapped: false,
    uniforms: { c1: { value: new THREE.Color(c1) }, c2: { value: new THREE.Color(c2) }, sky: { value: new THREE.Color(t.sky[2]) }, fogC: { value: new THREE.Color(t.fog[0]) }, near: { value: t.fog[1] }, far: { value: t.fog[2] }, time: { value: 0 }, glint: { value: new THREE.Color(t.disc[0]) }, shore: { value: z } },
    vertexShader: 'varying vec3 vW; varying float vF; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vF = -v.z; gl_Position = projectionMatrix * v; }',
    fragmentShader: `uniform vec3 c1,c2,sky,fogC,glint; uniform float near,far,time,shore; varying vec3 vW; varying float vF;
      void main(){ vec2 p = vW.xz; float w = sin(p.x*0.7+time*1.1+sin(p.y*0.9+time*0.7)*1.4)*0.5 + sin(p.y*2.1-time*1.5+p.x*0.35)*0.35 + sin(p.x*2.3+p.y*1.7+time*2.0)*0.25;
        vec3 col = mix(c1, c2, smoothstep(-0.7, 1.1, w)); float s = smoothstep(0.78, 0.98, w); col = mix(col, glint, s * 0.6);
        col = mix(col, sky, smoothstep(-20.0, -70.0, p.y) * 0.45);
        float foam = smoothstep(1.6, 0.0, shore - p.y - 0.35*sin(p.x*0.8+time*1.3) - 0.5); col = mix(col, vec3(1.0), clamp(foam,0.0,1.0) * 0.65);
        col = mix(col, fogC, smoothstep(near, far, vF)); gl_FragColor = vec4(col, 1.0); \n#include <colorspace_fragment>\n}`,
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(420, 110), m);
  o.rotation.x = -Math.PI / 2; o.position.set(0, -0.06, z - 55);
  return o;
}

export class World {
  constructor(scene, id, { shadows = true } = {}) {
    this.id = T[id] ? id : 'nile';
    const t = (this.t = T[this.id]);
    this.scene = scene;
    this.group = new THREE.Group();
    scene.add(this.group);
    scene.fog = new THREE.Fog(t.fog[0], t.fog[1], t.fog[2]);
    rim.color.value.set(t.rim[0]); rim.strength.value = t.rim[1];

    this.sky = makeSky(t); this.group.add(this.sky);
    this.group.add(new THREE.HemisphereLight(t.hemi[0], t.hemi[1], t.hemi[2]));
    const sun = (this.sun = new THREE.DirectionalLight(t.sun[0], t.sun[1]));
    sun.castShadow = shadows; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -15, right: 11, top: 10, bottom: -9, near: 1, far: 45 });
    this.group.add(sun, sun.target);

    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(420, t.water ? 26 : 200), new THREE.MeshLambertMaterial({ color: t.ground }));
    this.ground.rotation.x = -Math.PI / 2; this.ground.position.set(0, -0.02, t.water ? t.water[2] + 13 : -70); this.ground.receiveShadow = shadows;
    this.group.add(this.ground);
    if (t.water) { this.water = makeWater(t); this.group.add(this.water); const near = new THREE.Mesh(new THREE.PlaneGeometry(420, 40), this.ground.material); near.rotation.x = -Math.PI / 2; near.position.set(0, -0.02, t.water[2] + 46); near.receiveShadow = shadows; this.group.add(near); this.near = near; }

    const geo = segmentGeometry(this.id);
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: false, side: THREE.FrontSide });
    const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    this.mats = [mat, glow, this.ground.material];
    this.segments = [0, 1, 2].map((i) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo.solid, mat));
      if (geo.glow) g.add(new THREE.Mesh(geo.glow, glow));
      g.position.x = (1 - i) * PERIOD;
      this.group.add(g);
      return g;
    });
    this.time = 0;
  }

  /** يحرّك المقاطع المتكررة والضوء مع موضع الكاميرا. */
  update(dt, x) {
    this.time += dt;
    const c = Math.round(x / PERIOD);
    this.segments.forEach((s, i) => { s.position.x = (c + 1 - i) * PERIOD; });
    this.ground.position.x = x; if (this.near) this.near.position.x = x;
    if (this.water) { this.water.position.x = x; this.water.material.uniforms.time.value = this.time; }
    this.sky.material.uniforms.time.value = this.time;
    const [sx, sy, sz] = this.t.sun[2];
    const q = 0.5; const px = Math.round(x / q) * q;       // خطوات ثابتة حتى لا يرتجف الظل
    this.sun.position.set(px + sx, sy, sz); this.sun.target.position.set(px - 1, 0, -2);
  }

  dispose() {
    this.group.removeFromParent();
    this.sky.geometry.dispose(); this.sky.material.dispose(); this.ground.geometry.dispose();
    if (this.water) { this.water.geometry.dispose(); this.water.material.dispose(); }
    this.near?.geometry.dispose();
    this.sun.shadow.map?.dispose();
    this.mats.forEach((m) => m.dispose());
  }
}

export const worldTheme = (id) => T[id] || T.nile;
