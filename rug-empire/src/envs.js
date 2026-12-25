// Environments around the rug: the family courtyard (yard), the rented workshop (shop) and the showroom (hall).
// buildEnvironment(kind, { quality, brand, lang }) returns a THREE.Group centred on the rug at the origin.
// The rug lies at the origin (up to ~2.5 m × 3.4 m); the work camera looks down at it from +z, so the far wall
// (z ≈ -5) and the tops of the side walls are what the player sees around the rug.
import * as THREE from 'three';
import { groundMaps, plasterCanvas, rugCanvas, logoCanvas } from './patterns.js';
import { BRAND_DEFAULT } from './content.js';
import { mulberry32 } from './rng.js';

const std = (color, rough = 0.85, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
const mesh = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m; };
const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
const cyl = (r1, r2, h, mat, x, y, z, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z);
const canvasTex = (cv, repeat = 1, srgb = true) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

const texCache = {};
function floorMaterial(kind) {
  if (!texCache[kind]) {
    const m = groundMaps(kind), rep = kind === 'yard' ? 9 : kind === 'hall' ? 8 : 12;
    texCache[kind] = { map: canvasTex(m.color, rep), normalMap: canvasTex(m.normal, rep, false), roughnessMap: canvasTex(m.rough, rep, false) };
  }
  return new THREE.MeshStandardMaterial({ ...texCache[kind], roughness: 1, metalness: 0, normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: kind === 'yard' ? 0.25 : 1 });
}
function hangingRug(seed, pattern, w, h, x, y, z, sag = 0.06) { // a rug hung on a line or wall, with a little sag
  const geo = new THREE.PlaneGeometry(w, h, 12, 1);
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) / w + 0.5; pos.setZ(i, Math.sin(u * Math.PI) * sag); }
  geo.computeVertexNormals();
  return mesh(geo, new THREE.MeshStandardMaterial({ map: canvasTex(rugCanvas({ seed, w, h, pattern, material: 'wool' }, 256)), roughness: 0.95, side: THREE.DoubleSide }), x, y, z);
}

const lathe = (pts, mat, seg = 24) => mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat);
const rod = (a, b, r, mat, seg = 8) => { const d = new THREE.Vector3().subVectors(b, a), m = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), mat); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const place = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };

// --- courtyard furniture -----------------------------------------------------------------------
function zeerStand() { // مزيرة: steel stand holding two clay water jars (زير) with wooden lids and a tin cup
  const g = new THREE.Group(), steel = std(0x3b4248, 0.5, 0.6), clay = std(0xb0603f, 0.92), clayWet = std(0x7c3f28, 0.75), wood = std(0x8a5a32, 0.8);
  for (const x of [-0.42, 0.42]) for (const z of [-0.22, 0.22]) g.add(rod(V(x, 0, z), V(x * 0.95, 0.62, z * 0.95), 0.014, steel));
  for (const y of [0.25, 0.6]) { g.add(rod(V(-0.42, y, -0.22), V(0.42, y, -0.22), 0.012, steel), rod(V(-0.42, y, 0.22), V(0.42, y, 0.22), 0.012, steel)); }
  for (const x of [-0.21, 0.21]) {
    const jar = lathe([[0, 0], [0.08, 0.01], [0.17, 0.1], [0.2, 0.25], [0.18, 0.4], [0.11, 0.5], [0.09, 0.53], [0.1, 0.56], [0.085, 0.57], [0, 0.57]], clay, 28); g.add(place(jar, x, 0.3, 0));
    const wet = lathe([[0.001, 0], [0.08, 0.008], [0.165, 0.09], [0.175, 0.12], [0.001, 0.12]], clayWet, 28); wet.scale.setScalar(1.02); g.add(place(wet, x, 0.299, 0));
    g.add(place(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.018, 24), wood), x, 0.88, 0));
  }
  g.add(place(mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.08, 14, 1, true), std(0xc9ced3, 0.25, 1, { side: THREE.DoubleSide })), 0.02, 0.93, 0.02));
  return g;
}
function angareb() { // عنقريب: wooden bed on turned legs with a woven rope seat
  const g = new THREE.Group(), wood = std(0x7a4b28, 0.7);
  for (const x of [-0.9, 0.9]) for (const z of [-0.42, 0.42]) g.add(place(lathe([[0.035, 0], [0.04, 0.08], [0.03, 0.16], [0.045, 0.24], [0.03, 0.34], [0.038, 0.46], [0, 0.47]], wood, 12), x, 0, z));
  for (const z of [-0.42, 0.42]) g.add(rod(V(-0.95, 0.43, z), V(0.95, 0.43, z), 0.03, wood, 10));
  for (const x of [-0.9, 0.9]) g.add(rod(V(x, 0.43, -0.46), V(x, 0.43, 0.46), 0.028, wood, 10));
  const weave = cv(256, 128, (c) => { c.fillStyle = '#c9a66b'; c.fillRect(0, 0, 256, 128); c.lineWidth = 4;
    for (let k = -128; k < 384; k += 12) { c.strokeStyle = '#a88444'; c.beginPath(); c.moveTo(k, 0); c.lineTo(k + 128, 128); c.stroke(); c.strokeStyle = '#e0c48c'; c.beginPath(); c.moveTo(k + 128, 0); c.lineTo(k, 128); c.stroke(); } });
  const seat = mesh(new THREE.PlaneGeometry(1.8, 0.84), new THREE.MeshStandardMaterial({ map: canvasTex(weave, 1), roughness: 0.95, side: THREE.DoubleSide }), 0, 0.44, 0);
  seat.rotation.x = -Math.PI / 2; g.add(seat);
  const pillow = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 10), std(0xb8322a, 0.9)); pillow.scale.set(1, 0.35, 0.6); g.add(place(pillow, -0.7, 0.5, 0));
  return g;
}
function plasticChair(color) {
  const g = new THREE.Group(), m = std(color, 0.45);
  g.add(place(mesh(new THREE.BoxGeometry(0.44, 0.035, 0.42), m), 0, 0.44, 0));
  const back = mesh(new THREE.BoxGeometry(0.44, 0.42, 0.03), m); back.rotation.x = -0.15; g.add(place(back, 0, 0.67, -0.21));
  for (const x of [-0.19, 0.19]) for (const z of [-0.18, 0.18]) g.add(rod(V(x, 0.44, z), V(x * 1.12, 0, z * 1.15), 0.016, m));
  for (const x of [-0.22, 0.22]) g.add(rod(V(x, 0.46, 0.18), V(x, 0.62, -0.05), 0.014, m));
  return g;
}
function teaCorner() { // كانون (charcoal brazier) with a kettle, a low stool and a tray of tea glasses
  const g = new THREE.Group(), steel = std(0x2f3337, 0.6, 0.5);
  g.add(lathe([[0.05, 0], [0.12, 0.02], [0.08, 0.16], [0.1, 0.18], [0.18, 0.26], [0.2, 0.3], [0.17, 0.3], [0, 0.22]], steel, 20));
  const coal = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.03, 0), new THREE.MeshStandardMaterial({ color: 0x2a1a10, emissive: 0xff5a10, emissiveIntensity: 0.9, roughness: 1 }), 9);
  const q = new THREE.Object3D(), r = mulberry32(3); for (let k = 0; k < 9; k++) { q.position.set((r() - 0.5) * 0.22, 0.27, (r() - 0.5) * 0.22); q.rotation.set(r() * 3, r() * 3, 0); q.updateMatrix(); coal.setMatrixAt(k, q.matrix); } g.add(coal);
  const enamel = std(0x2a8f8a, 0.3, 0.1);
  g.add(place(lathe([[0, 0], [0.09, 0.005], [0.11, 0.06], [0.1, 0.14], [0.05, 0.19], [0.03, 0.2], [0, 0.2]], enamel, 24), 0, 0.3, 0));
  g.add(rod(V(0.07, 0.36, 0), V(0.19, 0.46, 0), 0.012, enamel, 8));
  const handle = mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 16, Math.PI), std(0x222222, 0.5)); g.add(place(handle, 0, 0.5, 0));
  const stool = new THREE.Group(); stool.add(place(mesh(new THREE.BoxGeometry(0.5, 0.03, 0.36), std(0x8a5a32, 0.7)), 0, 0.28, 0));
  for (const x of [-0.21, 0.21]) for (const z of [-0.14, 0.14]) stool.add(rod(V(x, 0, z), V(x, 0.27, z), 0.015, std(0x6b4423, 0.7)));
  stool.add(place(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 28), std(0xc9a24b, 0.3, 0.9)), 0, 0.302, 0));
  const glass = new THREE.MeshStandardMaterial({ color: 0xc26a1e, roughness: 0.1, transparent: true, opacity: 0.75 });
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; stool.add(place(mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.07, 10), glass), Math.cos(a) * 0.11, 0.345, Math.sin(a) * 0.11)); }
  g.add(place(stool, 0.6, 0, 0.05));
  return g;
}
function gatePanel(color) { // painted steel gate with geometric cut-outs (alpha-tested texture)
  const c = cv(256, 512, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#000';
    for (let y = 40; y < h; y += 64) for (let x = 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y - 22); g.lineTo(x + 22, y); g.lineTo(x, y + 22); g.lineTo(x - 22, y); g.closePath(); g.fill(); }
    g.fillStyle = '#fff'; for (let y = 40; y < h; y += 64) for (let x = 32; x < w; x += 64) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } });
  const t = new THREE.CanvasTexture(c);
  return mesh(new THREE.PlaneGeometry(0.86, 2.0), new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.4, alphaMap: t, alphaTest: 0.5, side: THREE.DoubleSide }));
}
function neemTree(q) { // trunk with branches and instanced leaf cards
  const g = new THREE.Group(), bark = std(0x5e4330, 0.95);
  g.add(lathe([[0.2, 0], [0.16, 0.3], [0.14, 1.2], [0.12, 1.9], [0.06, 2.4], [0, 2.45]], bark, 10));
  const tips = [V(-0.9, 2.6, 0.2), V(0.8, 2.8, -0.2), V(0.1, 3.1, -0.6), V(-0.4, 2.9, -0.7), V(0.6, 2.4, 0.5)];
  for (const t of tips) g.add(rod(V(0, 1.8, 0), t, 0.05, bark, 6));
  const leafCv = cv(64, 64, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#fff'; for (let k = 0; k < 7; k++) { const a = -0.9 + k * 0.3; c.save(); c.translate(32, 60); c.rotate(a); c.beginPath(); c.ellipse(0, -26, 5, 16, 0, 0, 7); c.fill(); c.restore(); } });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f8a35, roughness: 0.8, alphaMap: new THREE.CanvasTexture(leafCv), alphaTest: 0.5, side: THREE.DoubleSide });
  const n = q === 0 ? 220 : q === 2 ? 900 : 560, leaves = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.42, 0.42), leafMat, n);
  const o = new THREE.Object3D(), r = mulberry32(11), col = new THREE.Color();
  for (let k = 0; k < n; k++) { const t = tips[k % tips.length]; o.position.set(t.x + (r() - 0.5) * 1.3, t.y + (r() - 0.4) * 0.9, t.z + (r() - 0.5) * 1.3); o.rotation.set(r() * 3, r() * 3, r() * 3); o.updateMatrix(); leaves.setMatrixAt(k, o.matrix); leaves.setColorAt(k, col.setHSL(0.27 + r() * 0.05, 0.45, 0.28 + r() * 0.12)); }
  leaves.castShadow = true; g.add(leaves);
  return g;
}
function pottedPlant(r = 0.18) {
  const g = new THREE.Group();
  g.add(lathe([[0, 0], [r * 0.7, 0], [r, r * 1.4], [r * 1.1, r * 1.5], [0, r * 1.5]], std(0xa9573a, 0.9), 18));
  const bush = std(0x3f7a2f, 0.9, 0, { flatShading: true });
  for (let k = 0; k < 4; k++) { const b = mesh(new THREE.IcosahedronGeometry(r * (0.7 + k * 0.1), 1), bush); b.position.set((k % 2 - 0.5) * r * 0.6, r * 1.9 + k * r * 0.25, (k > 1 ? 0.3 : -0.3) * r); g.add(b); }
  return g;
}
// --- workshop signboard with the player's brand -------------------------------------------------
function brandSign(brand, lang) {
  const g = new THREE.Group(), tex = new THREE.CanvasTexture(logoCanvas(brand || BRAND_DEFAULT, 256, lang === 'en' ? 'en' : 'ar')); tex.colorSpace = THREE.SRGBColorSpace;
  g.add(mesh(new THREE.BoxGeometry(2.3, 1.2, 0.08), std(0x1c2452, 0.4, 0.3)));
  const face = mesh(new THREE.PlaneGeometry(2.16, 1.08), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.35, roughness: 0.4 }), 0, 0, 0.045); g.add(face);
  for (const x of [-0.8, 0.8]) g.add(rod(V(x, 0.6, 0), V(x, 0.95, -0.05), 0.012, std(0x888888, 0.4, 0.8)));
  return g;
}

// --- showroom hall (صالة لَمْعة) ---------------------------------------------------------------
// Pointed (Islamic) arch outline: width w, springing height hs, apex height ha; returns THREE.Shape points.
function archPoints(w, hs, ha, n = 14) {
  const pts = [[-w / 2, 0], [-w / 2, hs]], r = (w / 2) * 1.25, c = w / 2 - r; // two arcs whose centres sit inside the opening
  for (let i = 1; i <= n; i++) { const t = i / n, x = -w / 2 + t * (w / 2), y = hs + (ha - hs) * Math.sin(t * Math.PI / 2) ** 0.85; pts.push([x, y]); }
  for (let i = n - 1; i >= 0; i--) { const t = i / n, x = w / 2 - t * (w / 2), y = hs + (ha - hs) * Math.sin(t * Math.PI / 2) ** 0.85; pts.push([x, y]); }
  pts.push([w / 2, 0]); return pts.map(([x, y]) => new THREE.Vector2(x, y));
}
function archFrame(w, hs, ha, band, depth, mat) { // stone frame around an arched opening
  const outer = new THREE.Shape(archPoints(w + band * 2, hs, ha + band)), hole = new THREE.Path(archPoints(w, hs, ha).reverse());
  outer.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(outer, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 6 });
  return mesh(geo, mat);
}
function archPanel(w, hs, ha, mat) { return mesh(new THREE.ShapeGeometry(new THREE.Shape(archPoints(w, hs, ha))), mat); }
function lightCone(top, bottomY, radius, color = 0xffe2b0, opacity = 0.11) { // fake volumetric beam
  const h = top.y - bottomY, gr = cv(32, 128, (c) => { const g = c.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 32, 128); });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, radius, h, 28, 1, true), new THREE.MeshBasicMaterial({ color, map: new THREE.CanvasTexture(gr), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  m.position.set(top.x, bottomY + h / 2, top.z); m.renderOrder = 5; return m;
}
function goldFrame(w, h, gold) { // picture frame around a rug
  const g = new THREE.Group(), t = 0.07;
  g.add(box(w + 2 * t, t, 0.06, gold, 0, h / 2 + t / 2, 0), box(w + 2 * t, t, 0.06, gold, 0, -h / 2 - t / 2, 0), box(t, h, 0.06, gold, -w / 2 - t / 2, 0, 0), box(t, h, 0.06, gold, w / 2 + t / 2, 0, 0));
  return g;
}
function lantern(gold) { // hanging brass lantern with glowing glass
  const g = new THREE.Group(), glow = new THREE.MeshStandardMaterial({ color: 0xffd28a, emissive: 0xffb347, emissiveIntensity: 1.6, roughness: 0.3, transparent: true, opacity: 0.92 });
  g.add(lathe([[0, -0.3], [0.05, -0.28], [0.12, -0.2], [0.14, -0.1], [0.12, 0.02], [0.07, 0.08], [0.02, 0.12], [0, 0.13]], glow, 8));
  g.add(lathe([[0, -0.36], [0.03, -0.33], [0.06, -0.3], [0.13, -0.21], [0, -0.21]], gold, 8), lathe([[0, 0.11], [0.08, 0.09], [0.05, 0.16], [0.02, 0.22], [0, 0.24]], gold, 8));
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; g.add(rod(V(Math.cos(a) * 0.06, 0.09, Math.sin(a) * 0.06), V(Math.cos(a) * 0.145, -0.1, Math.sin(a) * 0.145), 0.005, gold, 4)); }
  g.add(rod(V(0, 0.24, 0), V(0, 1.6, 0), 0.006, gold, 4));
  return g;
}
function foldedStack(seed, n, w, d, gold) { // a low plinth with folded rugs stacked on it
  const g = new THREE.Group(), wood = std(0x4a2c1d, 0.45, 0.1);
  g.add(box(w + 0.1, 0.32, d + 0.1, wood, 0, 0.16, 0), box(w + 0.14, 0.03, d + 0.14, gold, 0, 0.335, 0));
  let y = 0.35;
  for (let k = 0; k < n; k++) {
    const th = 0.06 + (k % 2) * 0.015, tex = canvasTex(rugCanvas({ seed: seed + k, w: 1.2, h: 1.8, pattern: ['kilim', 'medallion', 'geo', 'floral', 'stripes', 'prayer'][(seed + k) % 6] }, 128), 1);
    const m = mesh(new THREE.BoxGeometry(w * (0.92 + (k % 3) * 0.03), th, d * (0.9 + (k % 2) * 0.05)), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), (k % 2 - 0.5) * 0.03, y + th / 2, ((k * 7) % 3 - 1) * 0.02);
    m.rotation.y = ((k * 13) % 5 - 2) * 0.03; g.add(m); y += th;
  }
  return g;
}
function palm() { // potted palm with fronds as alpha-tested cards
  const g = new THREE.Group();
  g.add(lathe([[0, 0], [0.17, 0], [0.24, 0.42], [0.27, 0.46], [0, 0.46]], std(0x2b2f3a, 0.35, 0.3), 20));
  const frond = cv(64, 128, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 64, 128); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 128); c.lineTo(32, 4); c.stroke(); for (let y = 12; y < 124; y += 7) { c.beginPath(); c.moveTo(32, y); c.lineTo(32 - 28 * (1 - y / 140), y + 14); c.moveTo(32, y); c.lineTo(32 + 28 * (1 - y / 140), y + 14); c.stroke(); } });
  const mat = new THREE.MeshStandardMaterial({ color: 0x3f7f3a, alphaMap: new THREE.CanvasTexture(frond), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 });
  for (let k = 0; k < 9; k++) { const f = mesh(new THREE.PlaneGeometry(0.45, 0.95), mat, 0, 0.9, 0); f.geometry.translate(0, 0.42, 0); f.position.y = 0.48; f.rotation.set(-0.55 - (k % 3) * 0.15, k / 9 * Math.PI * 2, 0, 'YXZ'); g.add(f); }
  return g;
}
function buildHall(env, q) {
  const gold = std(0xc9a24b, 0.22, 1), stone = std(0xe9dfcb, 0.55), wallMat = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#3b2d3b', 7), 4), roughness: 0.85 });
  const niche = std(0x1e2a4f, 0.8);
  env.add(box(16, 5, 0.3, wallMat, 0, 2.5, -5.05), box(0.3, 5, 14, wallMat, -6.5, 2.5, 0), box(0.3, 5, 14, wallMat, 6.5, 2.5, 0));
  // geometric cornice band and a gold dado line around the walls
  const band = cv(512, 64, (c) => { c.fillStyle = '#14234b'; c.fillRect(0, 0, 512, 64); c.strokeStyle = '#c9a24b'; c.lineWidth = 3;
    for (let x = 0; x < 512; x += 64) { c.beginPath(); c.moveTo(x, 32); c.lineTo(x + 32, 6); c.lineTo(x + 64, 32); c.lineTo(x + 32, 58); c.closePath(); c.stroke(); c.beginPath(); c.arc(x + 32, 32, 9, 0, 7); c.stroke(); }
    c.fillStyle = '#c9a24b'; c.fillRect(0, 0, 512, 4); c.fillRect(0, 60, 512, 4); });
  const bandMat = new THREE.MeshStandardMaterial({ map: canvasTex(band, 1), roughness: 0.5, metalness: 0.3 }); bandMat.map.repeat.set(6, 1);
  env.add(box(16, 0.45, 0.05, bandMat, 0, 4.45, -4.88)); for (const x of [-6.33, 6.33]) env.add(place(box(14, 0.45, 0.05, bandMat, 0, 4.45, 0), x, 4.45, 0, Math.PI / 2));
  env.add(box(16, 0.05, 0.06, gold, 0, 0.95, -4.88));
  // three arched niches on the back wall, each with a framed rug and a light beam
  const arches = [[-2.6, 401, 'medallion'], [0, 402, 'prayer'], [2.6, 403, 'kilim']];
  for (const [x, seed, pat] of arches) {
    const fr = archFrame(1.9, 2.3, 3.55, 0.16, 0.12, stone); fr.position.set(x, 0, -4.88); env.add(fr);
    const pn = archPanel(1.9, 2.3, 3.55, niche); pn.position.set(x, 0, -4.89); env.add(pn);
    env.add(place(hangingRug(seed, pat, 1.25, 1.85, 0, 0, 0, 0.0), x, 1.9, -4.84), place(goldFrame(1.25, 1.85, gold), x, 1.9, -4.84));
    env.add(lightCone(V(x, 4.6, -4.4), 0.95, 0.9));
    env.add(place(mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.08, 16), gold), x, 4.62, -4.55));
  }
  // columns between the arches
  for (const x of [-4.35, -1.3, 1.3, 4.35]) {
    env.add(place(lathe([[0.2, 0], [0.2, 0.12], [0.15, 0.18], [0.14, 0.3], [0.13, 3.7], [0.15, 3.8], [0.22, 3.92], [0.24, 4.0], [0, 4.0]], stone, 24), x, 0, -4.7));
    env.add(place(box(0.5, 0.08, 0.5, gold, 0, 0, 0), x, 4.03, -4.7));
  }
  // side walls: framed rugs with sconces
  for (const sx of [-1, 1]) for (const [z, seed, pat] of [[-2.6, 411, 'floral'], [0.2, 412, 'geo']]) {
    const r = hangingRug(seed + (sx > 0 ? 10 : 0), pat, 1.1, 1.6, 0, 0, 0, 0); const fr = goldFrame(1.1, 1.6, gold);
    for (const o of [r, fr]) { o.position.set(sx * 6.32, 2.0, z); o.rotation.y = -sx * Math.PI / 2; env.add(o); }
    const sc = mesh(new THREE.SphereGeometry(0.09, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffc070, emissiveIntensity: 1.4 })); sc.position.set(sx * 6.25, 3.15, z); env.add(sc);
    env.add(lightCone(V(sx * 6.0, 3.3, z), 1.0, 0.75, 0xffe2b0, 0.07));
  }
  // hanging lanterns
  for (const [x, z, y] of [[-2.4, -1.6, 3.2], [2.4, -1.6, 3.2], [0, -3.0, 3.5]]) env.add(place(lantern(gold), x, y, z));
  // stacks of folded rugs and a rack of rolled rugs
  env.add(place(foldedStack(501, q === 0 ? 3 : 6, 0.9, 0.6, gold), -4.0, 0, -1.6, 0.25), place(foldedStack(511, q === 0 ? 3 : 5, 0.9, 0.6, gold), 4.0, 0, -1.6, -0.25));
  if (q > 0) {
    const rack = new THREE.Group(); rack.add(box(0.06, 1.4, 0.06, gold, -0.9, 0.7, 0), box(0.06, 1.4, 0.06, gold, 0.9, 0.7, 0), box(1.9, 0.04, 0.5, gold, 0, 0.35, 0));
    for (let k = 0; k < 4; k++) { const roll = mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.7, 20), new THREE.MeshStandardMaterial({ map: canvasTex(rugCanvas({ seed: 520 + k, w: 1.4, h: 2, pattern: ['geo', 'kilim', 'medallion', 'floral'][k] }, 128), 1), roughness: 0.95 }), 0, 0.5 + k * 0.23, (k % 2 - 0.5) * 0.18); roll.rotation.z = Math.PI / 2; rack.add(roll); }
    env.add(place(rack, -5.4, 0, 0.9, Math.PI / 2), place(palm(), 5.4, 0, -3.9), place(palm(), -5.5, 0, -3.9), place(palm(), 5.5, 0, 1.6));
  }
  // stepped platform with a glowing gold rim (rug sits on top at y = 0.17)
  env.add(cyl(2.25, 2.3, 0.07, std(0x2a2230, 0.25, 0.1), 0, 0.035, 0, 56));
  env.add(cyl(1.9, 2.0, 0.16, std(0x3a2f3f, 0.18, 0.1), 0, 0.08, 0, 56));
  env.add(mesh(new THREE.TorusGeometry(1.95, 0.03, 10, 80), new THREE.MeshStandardMaterial({ color: 0xc9a24b, emissive: 0xffb84a, emissiveIntensity: 0.6, metalness: 1, roughness: 0.25 }), 0, 0.17, 0).rotateX(Math.PI / 2));
  env.add(lightCone(V(0, 4.8, 0), 0.17, 2.0, 0xfff0d0, 0.07));
}

export function buildEnvironment(kind, opts = {}) {
  const q = opts.quality ?? 1;
  const env = new THREE.Group();
  const ground = mesh(new THREE.PlaneGeometry(30, 30), floorMaterial(kind), 0, 0, 0, false);
  ground.rotation.x = -Math.PI / 2; env.add(ground);
  if (kind === 'yard') { // a family courtyard (hosh): lime-plaster walls, metal gate, water barrel, neem tree, zeer pots, rugs on the line
    const wall = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#dcc39a', 3), 3), roughness: 0.95 });
    const trim = std(0x1fa6a0, 0.45, 0.4);
    env.add(box(14, 2.6, 0.25, wall, 0, 1.3, -5.2), box(0.25, 2.6, 12, wall, -6.2, 1.3, 0), box(0.25, 2.6, 12, wall, 6.2, 1.3, 0));
    env.add(box(14.1, 0.12, 0.32, std(0xb8946a), 0, 2.66, -5.2), box(14, 0.25, 0.27, std(0xa8845c), 0, 0.125, -5.18));
    for (const x of [2.97, 3.83]) env.add(place(gatePanel(0x1f8f8a), x, 1.1, -5.03));
    env.add(box(1.86, 0.06, 0.06, trim, 3.4, 2.12, -5.02), box(1.86, 0.06, 0.06, trim, 3.4, 0.08, -5.02), box(0.06, 2.1, 0.06, trim, 2.52, 1.1, -5.02), box(0.06, 2.1, 0.06, trim, 4.28, 1.1, -5.02), box(0.04, 2.1, 0.05, trim, 3.4, 1.1, -5.0));
    env.add(box(1.2, 1.0, 0.06, std(0x6b8fae, 0.15, 0.2), -3.2, 1.6, -5.05), box(1.3, 0.08, 0.1, std(0x7a5a3a), -3.2, 1.05, -5.0));
    env.add(cyl(0.38, 0.38, 1.0, std(0x2f6fb0, 0.35, 0.1), -5.3, 0.5, -4.2), cyl(0.4, 0.4, 0.04, std(0x1f4f80, 0.3), -5.3, 1.02, -4.2));
    env.add(place(neemTree(q), 5.0, 0, -3.8));
    env.add(place(zeerStand(), -4.3, 0, -4.55));
    env.add(place(angareb(), 3.6, 0, -3.3, -0.12));
    if (q > 0) { env.add(place(plasticChair(0xc8312a), -2.6, 0, -4.2, 0.3), place(plasticChair(0x2f9e44), -1.9, 0, -4.35, -0.2)); env.add(place(teaCorner(), 1.6, 0, -4.4)); }
    env.add(place(pottedPlant(), -5.4, 0, -3.2), place(pottedPlant(0.15), 5.6, 0, -2.4));
    env.add(cyl(0.012, 0.012, 9, std(0x555555, 0.5, 0.6), 0, 2.2, -4.6, 6).rotateZ(Math.PI / 2));
    env.add(hangingRug(101, 'kilim', 1.0, 1.25, -1.6, 1.58, -4.6), hangingRug(102, 'medallion', 1.1, 1.3, 0.1, 1.55, -4.6), hangingRug(103, 'bursh', 0.9, 1.1, 1.75, 1.65, -4.6));
  } else if (kind === 'shop') { // rented workshop: glazed tile floor, tiled dado, racks of rolled rugs, counter, drain
    const tiles = groundMaps('shop');
    const dado = new THREE.MeshStandardMaterial({ map: canvasTex(tiles.color, 4), normalMap: canvasTex(tiles.normal, 4, false), roughness: 0.25 });
    const wall = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#f1efe8', 5), 3), roughness: 0.9 });
    env.add(box(14, 3.2, 0.2, wall, 0, 1.6, -4.6), box(0.2, 3.2, 12, wall, -5.6, 1.6, 0), box(0.2, 3.2, 12, wall, 5.6, 1.6, 0));
    env.add(box(14, 1.2, 0.22, dado, 0, 0.6, -4.58), box(0.22, 1.2, 12, dado, -5.58, 0.6, 0), box(0.22, 1.2, 12, dado, 5.58, 0.6, 0));
    env.add(box(14, 0.06, 0.24, std(0x1c2452, 0.5), 0, 1.22, -4.57));
    env.add(place(brandSign(opts.brand, opts.lang), 0, 2.15, -4.46));
    for (const x of [-3, 3]) { env.add(cyl(0.018, 0.018, 1.2, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf4f8ff, emissiveIntensity: 1.4 }), x, 2.95, -4.4, 8).rotateZ(Math.PI / 2)); env.add(box(1.25, 0.04, 0.08, std(0xdddddd, 0.4, 0.5), x, 2.99, -4.43)); }
    env.add(box(2.6, 0.9, 0.7, std(0x7a5a3a, 0.55), -3.6, 0.45, -3.9), box(2.7, 0.06, 0.8, std(0xc47a3d, 0.35), -3.6, 0.93, -3.9));
    env.add(box(2.4, 0.05, 0.6, std(0x8a8f96, 0.4, 0.8), 2.85, 1.2, -4.2), box(2.4, 0.05, 0.6, std(0x8a8f96, 0.4, 0.8), 2.85, 0.4, -4.2));
    for (let k = 0; k < 5; k++) { // rolled rugs on the rack, showing their pattern
      const roll = mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.6, 24), new THREE.MeshStandardMaterial({ map: canvasTex(rugCanvas({ seed: 200 + k, w: 1.4, h: 2, pattern: ['medallion', 'kilim', 'geo', 'floral', 'stripes'][k] }, 128)), roughness: 0.95 }), 1.95 + k * 0.45, 0.58, -4.15);
      roll.rotation.z = Math.PI / 2; roll.rotation.y = Math.PI / 2; env.add(roll);
    }
    env.add(cyl(0.12, 0.12, 0.012, std(0x9aa3ad, 0.3, 0.9), 0, 0.006, -2.2, 24)); // floor drain
    env.add(cyl(0.3, 0.26, 0.42, std(0x2f6fb0, 0.4), 4.6, 0.21, -3.6), cyl(0.32, 0.32, 0.02, std(0x1f4f80, 0.4), 4.6, 0.42, -3.6));
  } else buildHall(env, q);
  return env;
}
