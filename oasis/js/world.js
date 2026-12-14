// The oasis world: terrain, water, palms, huts, the well site, quest props. Procedural except CC0 Poly Haven assets.
import * as THREE from "three";
import { ImprovedNoise, mergeGeometries, GLTFLoader } from "three/addons";
import { mergeStatic } from "./merge.js";
import { url } from "./paths.js";

const A = "assets/";
const TL = new THREE.TextureLoader();
let ANISO = 4;
export function setAniso(a) { ANISO = a; }
export function tex(path, { srgb = false, rep = [1, 1] } = {}) {
  const t = TL.load(A + path);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = ANISO;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export function pbr(name, rep, extra = {}) {
  return new THREE.MeshStandardMaterial({ map: tex(`tex/${name}/diff.jpg`, { srgb: true, rep }), normalMap: tex(`tex/${name}/nor.jpg`, { rep }), roughness: 0.9, ...extra });
}
// seeded RNG so the world is the same for every player
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const N = new ImprovedNoise();
const fbm = (x, z, o = 4) => { let a = 0, f = 1, w = 0.5; for (let i = 0; i < o; i++) { a += w * N.noise(x * f, 0.37 * i, z * f); f *= 2.03; w *= 0.5; } return a; };
const sstep = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ---------------- layout ---------------- */
export const POND = { x: 0, z: -12, y: -0.32 };
export const SPOTS = {
  village: new THREE.Vector3(26, 0, 12), fire: new THREE.Vector3(25, 0, 15), build: new THREE.Vector3(8, 0, 25),
  well: new THREE.Vector3(-16, 0, 20), seedling: new THREE.Vector3(-8, 0, 13), grandma: new THREE.Vector3(22.4, 0, 13.2),
  spawn: new THREE.Vector3(15.5, 0, 14.5), rabbits: new THREE.Vector3(-62, 0, 58), lookout: new THREE.Vector3(-10, 0, 82),
};
// where people can walk: a disc around the oasis
export const BOUNDS = { x: 4, z: 8, r: 78 };
// solid circles {x, z, r} for the character controller and the camera
export const COLLIDERS = [];
export function pondR(x, z) { const a = Math.atan2(z - POND.z, x - POND.x); return 15 + 2.6 * Math.sin(3 * a + 1) + 1.8 * Math.cos(5 * a) + 1.2 * Math.sin(7 * a + 2); }
const FLATS = [[SPOTS.village, 13], [SPOTS.build, 7], [SPOTS.well, 6], [SPOTS.seedling, 3], [SPOTS.rabbits, 11, 2.2]];
export function height(x, z) {
  const r = Math.hypot(x - 4, z);
  const wx = x * 0.010, wz = z * 0.010;
  const warp = 0.9 * N.noise(wx * 0.7, 1.3, wz * 0.7);
  let ridge = 1 - Math.abs(N.noise(wx * 1.1 + warp, 0.55, wz * 0.45 + warp * 0.6)); ridge = Math.pow(ridge, 2.2);
  const dunes = ridge * 17 + fbm(x * 0.018, z * 0.018, 3) * 7 + 3;
  const t = sstep(52, 125, r);
  let h = dunes * t + (fbm(x * 0.04, z * 0.04, 3) * 1.1 + 0.3) * (1 - t);
  h += 9 * Math.exp(-((x - SPOTS.lookout.x) ** 2 + (z - SPOTS.lookout.z) ** 2) / 900) * (1 - t * 0.6);
  for (const [p, rr, base = 0.35] of FLATS) { const d = Math.hypot(x - p.x, z - p.z); const k = 1 - sstep(rr, rr + 9, d); h = h * (1 - k) + (base + fbm(x * 0.08, z * 0.08, 2) * (base > 1 ? 0.6 : 0)) * k; }
  const pd = Math.hypot(x - POND.x, z - POND.z), R = pondR(x, z);
  const bank = sstep(R - 5, R + 3, pd);
  return THREE.MathUtils.lerp(-1.9 + 0.5 * sstep(0, R - 5, pd), h, bank);
}

/* ---------------- terrain ---------------- */
// a grid that is dense near the oasis (about 1 m) and coarse at the horizon
export function terrain({ seg = 256, size = 1000 } = {}) {
  const half = size / 2, a = 0.22, warp = u => Math.sign(u) * (a * Math.abs(u) + (1 - a) * Math.abs(u) ** 3) * half;
  const n = seg + 1, pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), spl = new Float32Array(n * n), uv = new Float32Array(n * n * 2);
  const c = new THREE.Color(), wetC = new THREE.Color(0.55, 0.47, 0.38);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = j * n + i, x = 4 + warp(i / seg * 2 - 1), z = 8 + warp(j / seg * 2 - 1), y = height(x, z);
    pos.set([x, y, z], k * 3); uv.set([x / 10, z / 10], k * 2);
    const r = Math.hypot(x - 4, z), pd = Math.hypot(x - POND.x, z - POND.z) - pondR(x, z);
    let dirt = (1 - sstep(30, 62, r + fbm(x * 0.05, z * 0.05, 3) * 22)) * 0.95;
    for (const [q, rr, base] of FLATS) if (!base) dirt = Math.max(dirt, 1 - sstep(rr - 2, rr + 6, Math.hypot(x - q.x, z - q.z)));
    spl[k] = dirt;
    const v = fbm(x * 0.006, z * 0.006, 3);
    c.setRGB(1.0 + v * 0.22, 1.0 + v * 0.18, 1.0 + v * 0.1);
    c.lerp(wetC, (1 - sstep(-1.5, 3.5, pd)) * 0.75);
    col.set([c.r, c.g, c.b], k * 3);
  }
  const idx = new Uint32Array(seg * seg * 6); let q = 0;
  for (let j = 0; j < seg; j++) for (let i = 0; i < seg; i++) { const a0 = j * n + i, b = a0 + 1, c0 = a0 + n, d = c0 + 1; idx.set([a0, c0, b, b, c0, d], q); q += 6; }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("splat", new THREE.BufferAttribute(spl, 1));
  g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ map: tex("tex/sand_03/diff.jpg", { srgb: true }), normalMap: tex("tex/sand_03/nor.jpg"), vertexColors: true, roughness: 0.95 });
  const dirt = tex("tex/dry_ground_01/diff.jpg", { srgb: true }), dirtN = tex("tex/dry_ground_01/nor.jpg"), earth = tex("tex/coast_sand_01/diff.jpg", { srgb: true });
  const ripple = rippleNormals();
  const U = { digC: { value: new THREE.Vector2(SPOTS.well.x, SPOTS.well.z) }, digR: { value: 0 }, tDirt: { value: dirt }, tDirtN: { value: dirtN }, tRip: { value: ripple }, tEarth: { value: earth } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float splat; varying float vSplat; varying vec3 vWp; varying vec3 vWn;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSplat = splat; vWp = (modelMatrix * vec4(position,1.0)).xyz; vWn = normal;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tDirt; uniform sampler2D tDirtN; uniform sampler2D tRip; uniform sampler2D tEarth; uniform vec2 digC; uniform float digR; varying float vSplat; varying vec3 vWp; varying vec3 vWn;")
      .replace("#include <map_fragment>", `
        if (distance(vWp.xz, digC) < digR) discard;
        vec3 sA = texture2D(map, vWp.xz * 0.45).rgb; vec3 sB = texture2D(map, vWp.xz * 0.083 + 0.37).rgb;
        float lum = dot(mix(sA, sB, 0.5), vec3(0.333)) / 0.16;
        vec3 sand = vec3(0.80, 0.50, 0.25) * (0.78 + 0.3 * lum);
        float sp = smoothstep(0.15, 0.85, vSplat + (texture2D(tEarth, vWp.xz * 0.03).r - 0.3) * 0.8);
        vec3 earth = mix(texture2D(tEarth, vWp.xz * 0.2).rgb, texture2D(tDirt, vWp.xz * 0.25).rgb, smoothstep(0.85, 1.0, vSplat)) * vec3(1.05, 0.9, 0.72);
        diffuseColor.rgb *= mix(sand, earth * 1.15, sp);`)
      .replace("#include <normal_fragment_maps>", `
        vec3 mapN = texture2D(normalMap, vWp.xz * 0.45).xyz * 2.0 - 1.0;
        vec2 rq = vWp.xz * 0.32; rq += 0.35 * vec2(sin(vWp.z * 0.05), cos(vWp.x * 0.043));
        vec3 rN = texture2D(tRip, rq).xyz * 2.0 - 1.0;
        float flatness = smoothstep(0.75, 0.95, vWn.y);
        vec3 dN = texture2D(tDirtN, vWp.xz * 0.25).xyz * 2.0 - 1.0;
        float sp2 = smoothstep(0.15, 0.85, vSplat);
        mapN = normalize(mix(vec3(mapN.xy * 0.5 + rN.xy * 1.1 * flatness * (1.0 - sp2), 1.0), dN, sp2));
        normal = normalize(tbn * mapN);`);
  };
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.name = "terrain"; mesh.userData.U = U;
  return mesh;
}
function rippleNormals(size = 256) {
  const H = new Float32Array(size * size); const r = rng(3);
  const ws = Array.from({ length: 6 }, () => ({ kx: Math.round((r() - 0.5) * 4), ky: Math.round((r() - 0.5) * 4), ph: r() * 6.28 }));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let w = 0; for (const q of ws) w += 0.25 * Math.sin((q.kx * x + q.ky * y) * 2 * Math.PI / size + q.ph);
    const t = (y / size) * 9 + (x / size) * 1 + w; const f = t - Math.floor(t);
    H[y * size + x] = f < 0.7 ? f / 0.7 : (1 - f) / 0.3;
  }
  return normalTex(H, size, 6);
}
function normalTex(H, size, k) {
  const d = new Uint8Array(size * size * 4), v = new THREE.Vector3();
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const hx = H[y * size + ((x + 1) % size)] - H[y * size + ((x - 1 + size) % size)], hy = H[((y + 1) % size) * size + x] - H[((y - 1 + size) % size) * size + x];
    v.set(-hx * k, -hy * k, 1).normalize(); const i = (y * size + x) * 4;
    d[i] = (v.x * 0.5 + 0.5) * 255; d[i + 1] = (v.y * 0.5 + 0.5) * 255; d[i + 2] = (v.z * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = ANISO; return t;
}
export function waterNormals(size = 256) {
  const H = new Float32Array(size * size); const r = rng(7);
  const waves = Array.from({ length: 20 }, () => ({ kx: Math.round((r() - 0.5) * 24), ky: Math.round((r() - 0.5) * 24), ph: r() * 6.28, a: 0.3 + r() }));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { let h = 0; for (const w of waves) h += w.a * Math.sin((w.kx * x + w.ky * y) * 2 * Math.PI / size + w.ph) / (1 + Math.hypot(w.kx, w.ky) * 0.2); H[y * size + x] = h; }
  return normalTex(H, size, 2.2);
}
// cheaper water for phones: env reflections + two scrolling normal maps, no reflection render pass
export function simpleWater(radius = 30) {
  const nt = waterNormals();
  const m = new THREE.MeshPhysicalMaterial({ color: 0x0b3c33, roughness: 0.06, metalness: 0.0, normalMap: nt, normalScale: new THREE.Vector2(0.35, 0.35), clearcoat: 1, clearcoatRoughness: 0.08, transparent: true, opacity: 0.94 });
  nt.repeat.set(10, 10);
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 72), m); mesh.rotation.x = -Math.PI / 2; mesh.position.set(POND.x, POND.y, POND.z);
  mesh.userData.tick = t => { nt.offset.set(t * 0.006, t * 0.004); };
  return mesh;
}

/* ---------------- canvas textures ---------------- */
function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function ctex(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; }
function frondTexture() {
  const [c, g] = canvas(128, 512); const r = rng(11);
  for (let y = 500; y > 10; y -= 4) {
    const t = 1 - y / 512;
    const len = 59 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.95)), 0.55) * (0.85 + r() * 0.2);
    for (const s of [-1, 1]) {
      const yy = y + (r() - 0.5) * 2; const ex = 64 + s * len, ey = yy - len * 0.55;
      const h = 82 + r() * 18, l = 24 + r() * 14 - t * 4, sat = 30 + r() * 18;
      const grad = g.createLinearGradient(64, yy, ex, ey);
      grad.addColorStop(0, `hsl(${h},${sat}%,${l + 8}%)`); grad.addColorStop(0.7, `hsl(${h},${sat}%,${l}%)`); grad.addColorStop(1, `hsl(${h - 30},${sat + 10}%,${l + 16}%)`);
      g.fillStyle = grad; g.beginPath(); g.moveTo(64, yy - 1.4); g.lineTo(ex, ey); g.lineTo(64, yy + 1.4); g.closePath(); g.fill();
    }
  }
  g.fillStyle = "#8f9a5a"; g.fillRect(62, 0, 4, 512);
  return ctex(c);
}
function fringeTexture() {
  const [c, g] = canvas(512, 64); const r = rng(5);
  for (let i = 0; i < 700; i++) { const x = r() * 512, len = 35 + r() * 29; const l = 42 + r() * 25; g.strokeStyle = `hsl(${38 + r() * 10},${35 + r() * 25}%,${l}%)`; g.lineWidth = 0.6 + r() * 1.2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 5, len); g.stroke(); }
  return ctex(c);
}
function flameTexture() {
  const [c, g] = canvas(64, 128);
  const gr = g.createRadialGradient(32, 95, 2, 32, 80, 55);
  gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.25, "rgba(255,200,90,0.95)"); gr.addColorStop(0.55, "rgba(255,110,20,0.6)"); gr.addColorStop(1, "rgba(120,20,0,0)");
  g.fillStyle = gr; g.beginPath(); g.moveTo(32, 5); g.bezierCurveTo(59, 60, 56, 120, 32, 125); g.bezierCurveTo(8, 120, 5, 60, 32, 5); g.fill();
  return ctex(c);
}
function grassTexture() {
  // dry desert grass: thin pale-green to straw blades, dense at the base
  const [c, g] = canvas(128, 128); const r = rng(13);
  for (let i = 0; i < 70; i++) {
    const x = 10 + r() * 108, h = 40 + r() * 84, bend = (r() - 0.5) * 34, w = 1.2 + r() * 2;
    const gr = g.createLinearGradient(0, 128, 0, 128 - h); const hue = 48 + r() * 34, sat = 30 + r() * 20;
    gr.addColorStop(0, `hsl(${hue},${sat}%,34%)`); gr.addColorStop(0.5, `hsl(${hue},${sat + 6}%,50%)`); gr.addColorStop(1, `hsl(${hue - 12},${sat + 10}%,72%)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, 128); g.quadraticCurveTo(x + bend * 0.3, 128 - h * 0.6, x + bend, 128 - h); g.quadraticCurveTo(x + bend * 0.3 + w * 0.4, 128 - h * 0.6, x + w, 128); g.fill();
  }
  return ctex(c);
}

/* ---------------- date palms ---------------- */
let FROND_TEX = null;
function palmGeometry(seed, lod) {
  const r = rng(seed);
  const H = 7 + r() * 6, lean = (r() - 0.5) * 0.5, leanZ = (r() - 0.5) * 0.5, bend = 0.6 + r() * 1.2;
  const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector3(lean * H * Math.pow(t, bend) * 0.35, t * H, leanZ * H * Math.pow(t, bend) * 0.35)); }
  const curve = new THREE.CatmullRomCurve3(pts);
  const SEG = lod ? 40 : 24, RAD = lod ? 12 : 8, pos = [], uv = [], idx = [];
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG; const c = curve.getPointAt(t); const T = curve.getTangentAt(t); const Nn = new THREE.Vector3(1, 0, 0).cross(T).normalize(); const B = T.clone().cross(Nn).normalize();
    for (let j = 0; j <= RAD; j++) {
      const a = (j / RAD) * Math.PI * 2; const scar = Math.pow(Math.abs(Math.sin(t * H * 4.2 + (j % 2) * 1.57)), 6);
      const rad = (0.27 - 0.07 * t + (t < 0.05 ? (0.05 - t) * 3 : 0)) * (1 + scar * 0.09);
      const p = c.clone().addScaledVector(Nn, Math.cos(a) * rad).addScaledVector(B, Math.sin(a) * rad);
      pos.push(p.x, p.y, p.z); uv.push(j / RAD * 2, t * H / 1.6);
    }
  }
  for (let i = 0; i < SEG; i++) for (let j = 0; j < RAD; j++) { const a = i * (RAD + 1) + j, b = a + RAD + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const trunk = new THREE.BufferGeometry(); trunk.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); trunk.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); trunk.setIndex(idx); trunk.computeVertexNormals();
  const top = curve.getPointAt(1); const fronds = [];
  const n = (lod ? 30 : 22) + Math.floor(r() * 6);
  for (let k = 0; k < n; k++) {
    const az = k * 2.39996 + r() * 0.3; const ring = k / n;
    const elev = THREE.MathUtils.lerp(1.15, -0.55, ring) + (r() - 0.5) * 0.25;
    const L = 3.0 + r() * 1.4 - (ring < 0.15 ? 0.8 : 0);
    const g = frond(top, az, elev, L, r, ring, lod ? 16 : 10);
    const tint = new THREE.Color().setHSL(0.21 + r() * 0.04, 0.4 + r() * 0.15, ring > 0.85 ? 0.58 : 0.44 + r() * 0.12);
    if (ring > 0.9) tint.setHSL(0.1, 0.35, 0.55);
    paint(g, tint); fronds.push(g);
  }
  for (let k = 0; k < 5; k++) { const az = r() * 6.28; const g = frond(top.clone().add(new THREE.Vector3(0, -0.5, 0)), az, -1.35, 2.4 + r(), r, 1, 8); paint(g, new THREE.Color(0.62, 0.48, 0.32)); fronds.push(g); }
  const crown = mergeGeometries(fronds);
  const dates = [];
  for (let k = 0; k < 3; k++) {
    const az = r() * 6.28; const base = top.clone().add(new THREE.Vector3(Math.cos(az) * 0.35, -0.35, Math.sin(az) * 0.35));
    for (let s = 0; s < 10; s++) { const d = new THREE.IcosahedronGeometry(0.05, 0); d.scale(1, 1.35, 1); const hang = r() * 0.7; d.translate(base.x + Math.cos(az) * (0.1 + hang * 0.3) + (r() - 0.5) * 0.18, base.y - hang - 0.1, base.z + Math.sin(az) * (0.1 + hang * 0.3) + (r() - 0.5) * 0.18); dates.push(d); }
  }
  return { trunk, crown, dates: mergeGeometries(dates), H, top };
}
function paint(g, c) { const n = g.attributes.position.count; const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); }
function frond(o, az, elev, L, r, ring, SEG) {
  const pos = [], uv = [], idx = [];
  const d0 = new THREE.Vector3(Math.cos(az) * Math.cos(elev), Math.sin(elev), Math.sin(az) * Math.cos(elev));
  const droop = 0.12 + ring * 0.22 + r() * 0.06; const twist = (r() - 0.5) * 0.4;
  let p = o.clone(); const d = d0.clone(); const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG;
    const side = new THREE.Vector3().crossVectors(d, up).normalize(); if (side.lengthSq() < 0.1) side.set(1, 0, 0);
    const nrm = new THREE.Vector3().crossVectors(side, d).normalize();
    side.applyAxisAngle(d, twist * t);
    const w = t < 0.14 ? 0.04 : 0.72 * Math.pow(Math.sin(Math.PI * Math.min(1, (t - 0.1) * 1.05)), 0.6) + 0.02;
    const V = 0.42;
    const lft = p.clone().addScaledVector(side, -w * Math.cos(V)).addScaledVector(nrm, w * Math.sin(V));
    const rgt = p.clone().addScaledVector(side, w * Math.cos(V)).addScaledVector(nrm, w * Math.sin(V));
    pos.push(lft.x, lft.y, lft.z, p.x, p.y, p.z, rgt.x, rgt.y, rgt.z); uv.push(0, t, 0.5, t, 1, t);
    p = p.addScaledVector(d, L / SEG); d.y -= droop * (L / SEG) * (1 + t * 1.5); d.normalize();
  }
  for (let i = 0; i < SEG; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j, b = a + 3; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
// one InstancedMesh per variant and part; trunks are solid for walking and for the camera
let PALM_VARS = null;
export function palms(scene, places, { lod = true, shadows = true } = {}) {
  FROND_TEX = FROND_TEX || frondTexture();
  const trunkM = pbr("palm_tree_bark", [1, 1], { color: 0xd8c4a8 });
  const crownM = new THREE.MeshStandardMaterial({ map: FROND_TEX, vertexColors: true, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 });
  const datesM = new THREE.MeshStandardMaterial({ color: 0x9a3e16, roughness: 0.35 });
  const VAR = lod ? 5 : 3; PALM_VARS = PALM_VARS || Array.from({ length: VAR }, (_, i) => palmGeometry(100 + i * 17, lod));
  // one InstancedMesh per variant and 60 m cell: far cells are culled by the camera and by the shadow camera
  const groups = new Map();
  places.forEach((p, i) => { const v = (p.v ?? i) % VAR, key = v + ":" + Math.floor((p.x + 400) / 60) + ":" + Math.floor((p.z + 400) / 60); if (!groups.has(key)) groups.set(key, { v, list: [] }); groups.get(key).list.push(p); });
  groups.forEach(({ v: vi, list }) => {
    const v = PALM_VARS[vi];
    for (const [geo, mat] of [[v.trunk, trunkM], [v.crown, crownM], [v.dates, datesM]]) {
      const im = new THREE.InstancedMesh(geo, mat, list.length); im.castShadow = shadows; im.receiveShadow = true;
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
      list.forEach((p, k) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.ry); s.setScalar(p.s); m.compose(new THREE.Vector3(p.x, height(p.x, p.z) - 0.15, p.z), q, s); im.setMatrixAt(k, m); });
      im.computeBoundingSphere(); scene.add(im);
    }
  });
  places.forEach(p => COLLIDERS.push({ x: p.x, z: p.z, r: 0.42 * p.s, palm: true }));
}
export function palmPlaces(count = 90) {
  const r = rng(42); const out = [];
  const avoid = [[SPOTS.village, 15], [SPOTS.build, 9], [SPOTS.well, 8], [SPOTS.seedling, 4], [SPOTS.fire, 7], [SPOTS.spawn, 4]];
  const ok = (x, z) => avoid.every(([p, rr]) => Math.hypot(x - p.x, z - p.z) > rr) && out.every(o => Math.hypot(o.x - x, o.z - z) > 3.2);
  for (let i = 0; i < 500 && out.length < count; i++) {
    const a = r() * Math.PI * 2; const ring = r() < 0.55;
    const R = ring ? pondR(POND.x + Math.cos(a), POND.z + Math.sin(a)) + 2 + r() * 6 : 20 + r() * 34;
    const x = POND.x + Math.cos(a) * R + (ring ? 0 : 6), z = POND.z + Math.sin(a) * R * (ring ? 1 : 1.25);
    if (Math.hypot(x - 4, z) > 58 || !ok(x, z)) continue;
    out.push({ x, z, ry: r() * 6.28, s: 0.85 + r() * 0.35 });
  }
  return out;
}

/* ---------------- grass tufts (procedural, instanced) ---------------- */
export function grass(scene, places) {
  const blades = [];
  for (let k = 0; k < 3; k++) { const p = new THREE.PlaneGeometry(0.75, 0.5, 1, 2); p.translate(0, 0.25, 0); const pp = p.attributes.position; for (let i = 0; i < pp.count; i++) { const y = pp.getY(i); pp.setZ(i, (y / 0.5) ** 2 * 0.1); } p.rotateY(k * Math.PI / 3); blades.push(p); }
  const geo = mergeGeometries(blades);
  // normals pointing up: tufts are lit like the ground instead of flickering by face direction
  const nr = geo.attributes.normal; for (let i = 0; i < nr.count; i++) nr.setXYZ(i, 0, 1, 0);
  const m = new THREE.MeshStandardMaterial({ map: grassTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 });
  const im = new THREE.InstancedMesh(geo, m, places.length); im.receiveShadow = true;
  const mx = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  places.forEach((p, i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.ry); s.set(p.s, p.s * (0.7 + (i % 5) * 0.12), p.s); mx.compose(new THREE.Vector3(p.x, height(p.x, p.z) - 0.04, p.z), q, s); im.setMatrixAt(i, mx); });
  im.computeBoundingSphere(); scene.add(im); return im;
}

/* ---------------- tukul (round Sudanese hut) ---------------- */
let MAT = null;
export function mats() {
  if (MAT) return MAT;
  MAT = {
    mud: pbr("clay_plaster", [5, 1.2], { color: 0xf0c49a }),
    mudIn: new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 1, side: THREE.BackSide }),
    thatch: pbr("thatch_roof_angled", [7, 2], { color: 0xe8d2a6, side: THREE.DoubleSide }),
    fringe: new THREE.MeshStandardMaterial({ map: fringeTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 }),
    wood: pbr("palm_tree_bark", [1, 2], { color: 0x9c7b58 }),
    pole: new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.9 }),
    brick: pbr("brown_mud_dry", [0.4, 0.4], { color: 0xc49a72 }),
    rock: pbr("rock_face", [1, 1], { color: 0xd9c2a2 }),
    dirt: pbr("mud_cracked_dry_03", [2, 2], { color: 0xb08a66 }),
    rope: new THREE.MeshStandardMaterial({ color: 0xc8b088, roughness: 0.9 }),
    straw: new THREE.MeshStandardMaterial({ map: strawTexture(), color: 0xffffff, roughness: 1 }),
    cloth: new THREE.MeshStandardMaterial({ color: 0x8a2f2a, roughness: 0.95, side: THREE.DoubleSide }),
    metal: new THREE.MeshStandardMaterial({ color: 0x8c8f92, roughness: 0.35, metalness: 0.9 }),
  };
  return MAT;
}
export function tukul({ stage = 3, r = 2.3, wallH = 2.1, roofH = 2.9, door = 0 } = {}) {
  const M = mats(); const g = new THREE.Group();
  const gap = 0.5, ts = door + Math.PI / 2 + gap / 2;
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.25, r + 0.4, 0.25, 32), M.brick); plinth.position.y = 0.05; g.add(plinth);
  const hW = stage >= 3 ? wallH : stage === 2 ? wallH * 0.55 : 0.35;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.08, hW, 40, 1, true, ts, Math.PI * 2 - gap), M.mud); wall.position.y = hW / 2 + 0.15; g.add(wall);
  const win = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.18, r - 0.1, hW, 40, 1, true, ts, Math.PI * 2 - gap), M.mudIn); win.position.copy(wall.position); g.add(win);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.1, 6, 40), M.mud); lip.rotation.x = Math.PI / 2; lip.position.y = hW + 0.15; g.add(lip);
  const dx = Math.sin(door) * r, dz = Math.cos(door) * r, doorH = Math.min(hW, 1.75);
  [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, doorH + 0.1, 6), M.pole); p.position.set(dx + Math.cos(door) * s * 0.5, doorH / 2 + 0.15, dz - Math.sin(door) * s * 0.5); g.add(p); });
  if (stage >= 3) {
    const lin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.2), M.pole); lin.position.set(dx, doorH + 0.2, dz); lin.rotation.y = door; g.add(lin);
    const over = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.01, wallH - doorH, 8, 1, true, door - gap / 2 - Math.PI / 2 + Math.PI, gap), M.mud); over.position.y = doorH + 0.15 + (wallH - doorH) / 2; over.rotation.y = Math.PI; g.add(over);
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.95, doorH), M.cloth); curtain.position.set(dx * 0.96, doorH / 2 + 0.15, dz * 0.96); curtain.rotation.y = door; g.add(curtain);
    const top = wallH + 0.15;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(r + 0.85, roofH, 40, 3, true), M.thatch); roof.position.y = top + roofH / 2 - 0.25; g.add(roof);
    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(r * 0.72, roofH * 0.55, 32, 2, true), M.thatch); roof2.position.y = top + roofH * 0.62; g.add(roof2);
    const fr = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.85, r + 0.92, 0.5, 40, 1, true), M.fringe); fr.position.y = top - 0.48; g.add(fr);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.7, 8), M.pole); tip.position.y = top + roofH + 0.05; g.add(tip);
  } else if (stage === 2) {
    const top = wallH + 0.15, n = 14, apex = new THREE.Vector3(0, top + roofH + 0.4, 0);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.add(stick(new THREE.Vector3(Math.cos(a) * (r + 0.8), top - 0.25, Math.sin(a) * (r + 0.8)), apex, 0.045, M.pole)); }
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.material !== M.mudIn; o.receiveShadow = true; } });
  g.userData.r = r;
  return g;
}
export function stick(a, b, rad, mat) {
  const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.8, rad, d.length(), 6), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = true; return m;
}
export function brickPile(n = 60, seed = 3) {
  const M = mats(); const r = rng(seed); const geo = new THREE.BoxGeometry(0.36, 0.14, 0.2);
  const im = new THREE.InstancedMesh(geo, M.brick, n); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let k = 0; for (let layer = 0; k < n; layer++) for (let row = 0; row < 4 - (layer >> 1) && k < n; row++) for (let col = 0; col < 3 && k < n; col++, k++) {
    e.set((r() - 0.5) * 0.05, (r() - 0.5) * 0.12, (r() - 0.5) * 0.05); q.setFromEuler(e);
    m.compose(new THREE.Vector3(col * 0.39 - 0.39, 0.07 + layer * 0.145, row * 0.22 - 0.33 + layer * 0.05), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(k, m);
  }
  im.castShadow = im.receiveShadow = true; im.userData.full = n; return im;
}
// dry grass stalks along the bundle, golden with darker strands
let STRAW_TEX = null;
function strawTexture() {
  if (STRAW_TEX) return STRAW_TEX;
  const c = document.createElement("canvas"); c.width = 128; c.height = 64; const g = c.getContext("2d"); const r = rng(9);
  g.fillStyle = "#d9b467"; g.fillRect(0, 0, 128, 64);
  for (let i = 0; i < 220; i++) { const y = r() * 64, l = 30 + r() * 90, x = r() * 128; g.strokeStyle = `hsl(${38 + r() * 10},${45 + r() * 25}%,${48 + r() * 30}%)`; g.lineWidth = 0.6 + r(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - 0.5) * 3); g.stroke(); }
  STRAW_TEX = new THREE.CanvasTexture(c); STRAW_TEX.colorSpace = THREE.SRGBColorSpace; STRAW_TEX.wrapS = STRAW_TEX.wrapT = THREE.RepeatWrapping;
  return STRAW_TEX;
}
export function strawBundle() {
  const M = mats(); const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(0.22, 0.28, 1.5, 12, 1); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i) * 2); // stalks run along the bundle
  const b = new THREE.Mesh(geo, M.straw); b.rotation.z = Math.PI / 2; b.position.y = 0.25; g.add(b);
  [-0.4, 0.4].forEach(x => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.025, 5, 16), M.rope); t.rotation.y = Math.PI / 2; t.position.set(x, 0.25, 0); g.add(t); });
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return g;
}
export function zariba(cx, cz, R, a0, a1, seed = 9) {
  const M = mats(); const r = rng(seed); const n = Math.floor(R * (a1 - a0) * 6);
  const geo = new THREE.CylinderGeometry(0.025, 0.04, 1, 5); geo.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(geo, M.pole, n); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i / n) + (r() - 0.5) * 0.02; const x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R; e.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5); q.setFromEuler(e); m.compose(new THREE.Vector3(x, height(x, z) - 0.05, z), q, new THREE.Vector3(1, 0.9 + r() * 0.9, 1)); im.setMatrixAt(i, m); }
  im.castShadow = true; im.computeBoundingSphere(); return im;
}

/* ---------------- the well: dug in stages, then a stone ring, then the pulley frame ---------------- */
export const WELL = { digs: 12, stones: 8 };
export function wellSite() {
  const M = mats(); const g = new THREE.Group(); const r = rng(21);
  // pit: its depth follows the dig progress
  const pitM = M.dirt.clone(); pitM.side = THREE.BackSide; pitM.color.set(0x6b4f38);
  const pit = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.85, 1, 32, 1, true), pitM); g.add(pit);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.86, 32), new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 1 })); bottom.rotation.x = -Math.PI / 2; g.add(bottom);
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.86, 32), new THREE.MeshPhysicalMaterial({ color: 0x0b2a24, roughness: 0.04, clearcoat: 1 })); water.rotation.x = -Math.PI / 2; water.visible = false; g.add(water);
  // marking stakes and a rope ring show where to dig before anything happens
  const marks = new THREE.Group();
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.4; const s = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.6, 6), M.pole); s.position.set(Math.cos(a) * 1.25, 0.3, Math.sin(a) * 1.25); s.castShadow = true; marks.add(s); }
  const rope = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.012, 4, 48), M.rope); rope.rotation.x = Math.PI / 2; rope.position.y = 0.45; marks.add(rope); g.add(marks);
  // excavated mound grows next to the pit
  const mg = new THREE.SphereGeometry(1.3, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2); const mp = mg.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < mp.count; i++) { v.fromBufferAttribute(mp, i); const n = 1 + 0.18 * N.noise(v.x * 2.2, v.y * 2.2, v.z * 2.2) + 0.06 * N.noise(v.x * 7, v.y * 7, v.z * 7); v.multiplyScalar(n); v.y *= 0.55; mp.setXYZ(i, v.x, v.y, v.z); }
  mg.computeVertexNormals(); const mound = new THREE.Mesh(mg, M.dirt); mound.position.set(2.5, -0.05, -1.4); mound.castShadow = mound.receiveShadow = true; g.add(mound);
  // stone ring: instances appear one by one
  const stone = new THREE.DodecahedronGeometry(0.2, 0); const per = 12;
  const ring = new THREE.InstancedMesh(stone, M.rock, WELL.stones * 3); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let k = 0; k < WELL.stones * 3; k++) { const c = Math.floor(k / per), i = k % per; const a = (i + (c % 2) * 0.5) / per * Math.PI * 2; e.set(r(), r() * 6, r()); q.setFromEuler(e); m.compose(new THREE.Vector3(Math.cos(a) * 1.15, 0.12 + c * 0.22, Math.sin(a) * 1.15), q, new THREE.Vector3(1.35 + r() * 0.3, 0.8 + r() * 0.2, 1.2 + r() * 0.3)); ring.setMatrixAt(k, m); }
  ring.count = 0; ring.castShadow = ring.receiveShadow = true; ring.computeBoundingSphere(); g.add(ring);
  // pulley frame, shown when the ring is complete
  const frame = new THREE.Group(); const H = 2.6;
  [-1, 1].forEach(s => { frame.add(stick(new THREE.Vector3(s * 1.45, 0, -0.45), new THREE.Vector3(s * 1.0, H, 0), 0.07, M.wood)); frame.add(stick(new THREE.Vector3(s * 1.45, 0, 0.45), new THREE.Vector3(s * 1.0, H, 0), 0.07, M.wood)); });
  frame.add(stick(new THREE.Vector3(-1.15, H - 0.05, 0), new THREE.Vector3(1.15, H - 0.05, 0), 0.06, M.wood));
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 6, 20), M.wood); wheel.position.set(0, H - 0.25, 0); wheel.castShadow = true;
  // the pulling side of the rope runs to a peg beside the rim, with a coil on the ground
  const RX = 0.18, top = H - 0.25, peg = new THREE.Vector3(-0.55, 0.35, 1.55);
  frame.add(stick(new THREE.Vector3(-RX, top, 0), peg, 0.011, M.rope));
  frame.add(stick(new THREE.Vector3(peg.x, 0, peg.z), new THREE.Vector3(peg.x, 0.45, peg.z), 0.035, M.pole));
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.2 - i * 0.012, 0.016, 5, 22), M.rope); c.rotation.x = Math.PI / 2; c.position.set(peg.x - 0.32, 0.02 + i * 0.03, peg.z + 0.12); frame.add(c); }
  frame.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); mergeStatic(frame); frame.visible = false; g.add(frame);
  // the bucket side moves: a rope from the wheel to a bucket that is lowered into the water and pulled back up
  const hang = new THREE.Group(); hang.visible = false; g.add(hang); hang.add(wheel);
  const ropeGeo = new THREE.CylinderGeometry(0.011, 0.011, 1, 6); ropeGeo.translate(0, -0.5, 0);
  const line = new THREE.Mesh(ropeGeo, M.rope); line.position.set(RX, top, 0); line.castShadow = true; hang.add(line);
  const bk = new THREE.Group(); hang.add(bk); let bkTop = 0.44, bkWater = null;
  import("./gear.js").then(m => m.bucket(0.8)).then(b => { bk.add(b); bkTop = b.userData.top; bkWater = b.userData.water; }).catch(e => console.warn("well bucket", e));
  const REST = 1.25; let pull = 0, waterY = -1;
  const place = y => { bk.position.set(RX, y - bkTop, 0); line.scale.y = Math.max(0.05, top - y); };
  place(REST);
  g.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.material.side !== THREE.BackSide) { o.castShadow = true; o.receiveShadow = true; } });
  // progress setters
  const api = {
    group: g,
    set({ dug = 0, stones = 0, done = false }) {
      const f = Math.min(1, dug / WELL.digs), depth = 0.05 + f * 2.4;
      pit.visible = bottom.visible = f > 0; pit.scale.y = depth; pit.position.y = 0.32 - depth / 2; bottom.position.y = 0.33 - depth;
      water.visible = f >= 1; water.position.y = 0.33 - depth + 0.5;
      marks.visible = f < 1 && stones === 0;
      mound.scale.set(0.2 + f * 1.0, 0.1 + f * 0.9, 0.2 + f * 0.8); mound.visible = f > 0;
      ring.count = Math.min(stones, WELL.stones) * 3; ring.instanceMatrix.needsUpdate = true;
      frame.visible = hang.visible = done; waterY = water.position.y;
      return f;
    },
    // lower the bucket into the water and pull it back up full (2.4 s)
    pull() { if (hang.visible && pull <= 0) pull = 2.4; },
    tick(dt) {
      if (pull <= 0) return; pull = Math.max(0, pull - dt);
      const k = 1 - pull / 2.4, low = waterY + 0.1, d = k < 0.45 ? k / 0.45 : k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45, e = d * d * (3 - 2 * d);
      place(REST + (low - REST) * e); wheel.rotation.z = -e * 9;
      if (bkWater) bkWater.visible = k > 0.5 && pull > 0.05;
    },
  };
  return api;
}

/* ---------------- quest pick-ups ---------------- */
let DATE_GEO = null;
export function dateCluster() {
  if (!DATE_GEO) {
    const r = rng(5), parts = [];
    for (let i = 0; i < 9; i++) { const d = new THREE.IcosahedronGeometry(0.045, 1); d.scale(1, 1.4, 1); d.translate((r() - 0.5) * 0.22, 0.045 + (i > 5 ? 0.06 : 0), (r() - 0.5) * 0.18); paint(d, new THREE.Color().setHSL(0.04 + r() * 0.02, 0.7, 0.22 + r() * 0.1)); parts.push(d); }
    const stem = new THREE.CylinderGeometry(0.008, 0.01, 0.34, 4); stem.rotateZ(1.3); stem.translate(0, 0.05, 0); paint(stem, new THREE.Color(0.75, 0.6, 0.3)); parts.push(stem);
    DATE_GEO = mergeGeometries(parts.map(p => p.index ? p.toNonIndexed() : p));
    DATE_GEO.computeVertexNormals();
  }
  const m = new THREE.Mesh(DATE_GEO, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0 })); m.castShadow = true;
  return m;
}
export function stonePickup(seed) {
  const r = rng(seed); const g = new THREE.DodecahedronGeometry(0.22, 1); const p = g.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + (N.noise(v.x * 6 + seed, v.y * 6, v.z * 6) * 0.25)); p.setXYZ(i, v.x * (1.2 + r() * 0.3), v.y * 0.75, v.z); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, mats().rock); m.castShadow = true; m.receiveShadow = true; return m;
}
// a glowing ground ring under things the player can use
export function marker(radius = 0.7, color = 0xffd27a) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 30, 64, 64, 63); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.72, "rgba(255,255,255,0.0)"); gr.addColorStop(0.86, "rgba(255,255,255,0.95)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.8 }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 2; return m;
}
// the young palm the players water at the end of chapter one
export function seedling() {
  const g = new THREE.Group(); FROND_TEX = FROND_TEX || frondTexture();
  const fm = new THREE.MeshStandardMaterial({ map: FROND_TEX, vertexColors: true, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 });
  const r = rng(77); const fr = [];
  for (let k = 0; k < 9; k++) { const f = frond(new THREE.Vector3(0, 0.15, 0), k * 2.4, 0.9 - k * 0.06, 0.9 + r() * 0.3, r, k / 9, 8); paint(f, new THREE.Color().setHSL(0.22, 0.45, 0.42 + r() * 0.1)); fr.push(f); }
  const crown = new THREE.Mesh(mergeGeometries(fr), fm); crown.castShadow = true; g.add(crown);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.14, 20), new THREE.MeshStandardMaterial({ color: 0x5b4330, roughness: 1 })); soil.position.y = 0.04; soil.receiveShadow = true; g.add(soil);
  g.userData.soil = soil; g.userData.crown = crown;
  return g;
}

/* ---------------- fire ---------------- */
export function campfire(scene, p) {
  const g = new THREE.Group(); g.position.copy(p);
  const fm = new THREE.MeshBasicMaterial({ map: flameTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const r = rng(77); const flames = [];
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + r() * 0.3, 0.8 + r() * 0.5), fm); s.position.set((r() - 0.5) * 0.3, 0.5 + r() * 0.12, (r() - 0.5) * 0.3); s.rotation.y = i / 6 * Math.PI; g.add(s); flames.push(s); }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.6, 0.4), toneMapped: false })); core.position.y = 0.2; g.add(core);
  const L = new THREE.PointLight(0xff8a3a, 6, 14, 1.8); L.position.set(0, 1.0, 0); g.add(L);
  scene.add(g);
  // level: 0 cold embers … 1 full fire; it eases toward the wanted level
  g.userData.level = 1; let lv = 1;
  g.userData.tick = t => {
    lv += (g.userData.level - lv) * 0.04; const k = Math.max(0.04, lv);
    flames.forEach((f, i) => { f.visible = lv > 0.03; f.scale.set(0.4 + 0.6 * k, (1 + 0.18 * Math.sin(t * 9 + i * 1.7)) * k, 1); f.position.y = 0.2 + 0.3 * k + 0.04 * Math.sin(t * 7 + i); });
    core.scale.setScalar(0.5 + 0.5 * k); core.material.color.setRGB(1 + 3 * k, 0.35 + 1.25 * k, 0.1 + 0.3 * k);
    L.intensity = (5 + Math.sin(t * 13) * 0.8 + Math.sin(t * 7.3) * 0.6) * (0.08 + 0.92 * lv);
  };
  return g;
}

/* ---------------- chapter two: hut site, straw heap, firewood, cooking pot ---------------- */
// the new hut grows with the work: walls rise brick by brick, then roof poles, then thatch from the eaves up
export function hutSite({ r = 2.3, wallH = 2.1, roofH = 2.9, door = 0.9, bricks = 12, straw = 6 } = {}) {
  const M = mats(); const g = new THREE.Group();
  const gap = 0.5, ts = door + Math.PI / 2 + gap / 2, base = 0.35;
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.25, r + 0.4, 0.25, 32), M.brick); plinth.position.y = 0.05; g.add(plinth);
  const wg = new THREE.CylinderGeometry(r, r + 0.08, 1, 40, 1, true, ts, Math.PI * 2 - gap); wg.translate(0, 0.5, 0);
  const ig = new THREE.CylinderGeometry(r - 0.18, r - 0.1, 1, 40, 1, true, ts, Math.PI * 2 - gap); ig.translate(0, 0.5, 0);
  const wall = new THREE.Mesh(wg, M.mud), win = new THREE.Mesh(ig, M.mudIn); wall.position.y = win.position.y = 0.15; g.add(wall, win);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.1, 6, 40), M.mud); lip.rotation.x = Math.PI / 2; g.add(lip);
  // fresh bricks on the top course, so the rising wall reads as brickwork
  const course = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.14, 0.22), M.brick, 18);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let i = 0; i < 18; i++) { const a = ts + (i + 0.5) / 18 * (Math.PI * 2 - gap); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a); m4.compose(new THREE.Vector3(Math.sin(a) * (r - 0.04), 0, Math.cos(a) * (r - 0.04)), q, new THREE.Vector3(1, 1, 1)); course.setMatrixAt(i, m4); }
  course.computeBoundingSphere(); g.add(course);
  const dx = Math.sin(door) * r, dz = Math.cos(door) * r, doorH = 1.75;
  [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, doorH + 0.1, 6), M.pole); p.position.set(dx + Math.cos(door) * s * 0.5, doorH / 2 + 0.15, dz - Math.sin(door) * s * 0.5); g.add(p); });
  const finish = new THREE.Group(); g.add(finish);
  const lin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.2), M.pole); lin.position.set(dx, doorH + 0.2, dz); lin.rotation.y = door; finish.add(lin);
  const over = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.01, wallH - doorH, 8, 1, true, door - gap / 2 - Math.PI / 2 + Math.PI, gap), M.mud); over.position.y = doorH + 0.15 + (wallH - doorH) / 2; over.rotation.y = Math.PI; finish.add(over);
  const top = wallH + 0.15;
  const poles = new THREE.Group(); g.add(poles);
  const apex = new THREE.Vector3(0, top + roofH - 0.1, 0);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; poles.add(stick(new THREE.Vector3(Math.cos(a) * (r + 0.8), top - 0.25, Math.sin(a) * (r + 0.8)), apex, 0.045, M.pole)); }
  // thatch in bands from the eaves to the tip: one band per straw bundle
  const R0 = r + 0.85, y0 = top - 0.25, bands = [];
  for (let i = 0; i < straw; i++) {
    const f0 = i / straw, f1 = (i + 1) / straw, h = roofH * (f1 - f0) + 0.06;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(0.02, R0 * (1 - f1)), R0 * (1 - f0) + 0.04, h, 40, 1, true), M.thatch);
    b.position.y = y0 + roofH * (f0 + f1) / 2; g.add(b); bands.push(b);
  }
  const fr = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0 + 0.07, 0.5, 40, 1, true), M.fringe); fr.position.y = top - 0.48; g.add(fr);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.7, 8), M.pole); tip.position.y = top + roofH + 0.05; g.add(tip);
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.95, doorH), M.cloth); curtain.position.set(dx * 0.96, doorH / 2 + 0.15, dz * 0.96); curtain.rotation.y = door; g.add(curtain);
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.material !== M.mudIn; o.receiveShadow = true; } });
  return {
    group: g,
    set({ b = 0, s = 0 }) {
      const f = Math.min(1, b / bricks), h = base + (wallH - base) * f;
      wall.scale.y = win.scale.y = h; lip.position.y = h + 0.15; course.position.y = h + 0.15 + 0.07; course.count = f >= 1 ? 0 : Math.round(6 + 12 * ((b % 3) / 3)); course.visible = b > 0 && f < 1;
      finish.visible = f >= 1; poles.visible = f >= 1 && s < straw;
      bands.forEach((m, i) => { m.visible = i < s; }); fr.visible = s >= 1; tip.visible = curtain.visible = s >= straw;
      return f;
    },
  };
}
export function strawHeap() {
  const g = new THREE.Group(); const r = rng(61);
  for (let i = 0; i < 7; i++) { const b = strawBundle(); const layer = i < 4 ? 0 : i < 6 ? 1 : 2; b.position.set((i % 4 - 1.5) * 0.5 * (layer ? 0.7 : 1), layer * 0.42, (r() - 0.5) * 0.4); b.rotation.y = (r() - 0.5) * 0.4 + Math.PI / 2; g.add(b); }
  return g;
}
// a dry branch with a couple of twigs
let BRANCH = null;
export function branch(seed = 1) {
  if (!BRANCH) {
    const parts = []; const main = new THREE.CylinderGeometry(0.025, 0.035, 0.9, 6); main.rotateZ(Math.PI / 2); parts.push(main);
    [[0.15, 0.35, 0.6], [-0.2, -0.4, 0.5]].forEach(([x, a, l]) => { const t = new THREE.CylinderGeometry(0.01, 0.016, l * 0.5, 5); t.translate(0, l * 0.25, 0); t.rotateZ(-Math.PI / 2 + a); t.rotateY(a); t.translate(x, 0, 0); parts.push(t); });
    BRANCH = mergeGeometries(parts.map(p => p.toNonIndexed())); BRANCH.computeVertexNormals();
  }
  const m = new THREE.Mesh(BRANCH, new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.07, 0.35, 0.28 + (seed % 3) * 0.04), roughness: 0.95 }));
  m.position.y = 0.04; m.rotation.x = 0.1; const g = new THREE.Group(); g.add(m); m.castShadow = true; return g;
}
// a black iron pot on a tripod over the fire; water, then porridge that thickens as it is stirred, and steam
export function cookPot() {
  const M = mats(); const g = new THREE.Group();
  const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.06 + 0.3 * Math.sin(Math.min(1, t * 1.25) * Math.PI / 2) - (t > 0.85 ? (t - 0.85) * 0.35 : 0), t * 0.42)); }
  const pot = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), new THREE.MeshStandardMaterial({ color: 0x23201d, roughness: 0.45, metalness: 0.6, side: THREE.DoubleSide })); pot.castShadow = true; g.add(pot);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.018, 6, 28), pot.material); rim.rotation.x = Math.PI / 2; rim.position.y = 0.42; g.add(rim);
  const food = new THREE.Mesh(new THREE.CircleGeometry(0.3, 28), new THREE.MeshStandardMaterial({ color: 0x2b5a60, roughness: 0.2 })); food.rotation.x = -Math.PI / 2; food.position.y = 0.34; food.visible = false; g.add(food);
  const legs = new THREE.Group(); g.add(legs);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.3; legs.add(stick(new THREE.Vector3(Math.cos(a) * 0.75, -0.62, Math.sin(a) * 0.75), new THREE.Vector3(Math.cos(a) * 0.08, 1.05, Math.sin(a) * 0.08), 0.03, M.pole)); }
  const hook = stick(new THREE.Vector3(0, 1.05, 0), new THREE.Vector3(0, 0.42, 0), 0.008, M.metal); legs.add(hook);
  // steam: a few soft sprites rising and fading
  const c = document.createElement("canvas"); c.width = c.height = 64; const cg = c.getContext("2d"); const gr = cg.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); cg.fillStyle = gr; cg.fillRect(0, 0, 64, 64);
  const sm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, opacity: 0 }); const puffs = [];
  for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(sm.clone()); s.userData.o = i / 6; g.add(s); puffs.push(s); }
  let steam = 0;
  return {
    group: g,
    set({ water = false, cooked = 0 }) {
      food.visible = water; steam = water ? 0.5 + 0.5 * cooked : 0;
      food.material.color.setRGB(0.17 + (0.86 - 0.17) * cooked, 0.35 + (0.7 - 0.35) * cooked, 0.38 + (0.47 - 0.38) * cooked); food.material.roughness = 0.2 + 0.6 * cooked;
      food.position.y = 0.3 + 0.05 * cooked;
    },
    tick(t) {
      for (const s of puffs) { const k = (t * 0.35 + s.userData.o) % 1; s.position.set(Math.sin(k * 9 + s.userData.o * 20) * 0.08, 0.45 + k * 1.3, Math.cos(k * 7) * 0.08); s.scale.setScalar(0.25 + k * 0.6); s.material.opacity = steam * 0.6 * Math.sin(k * Math.PI); }
    },
  };
}

/* ---------------- Poly Haven models ---------------- */
const GL = new GLTFLoader(); const MODELS = new Map();
export function model(name) {
  if (!MODELS.has(name)) MODELS.set(name, GL.loadAsync(url(`${A}models/${name}.glb`)).then(g => { g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g.scene; }));
  return MODELS.get(name).then(s => s.clone(true));
}
export async function place(scene, name, x, z, { ry = 0, s = 1, y = 0, tilt = null, solid = 0, parent = null } = {}) {
  const o = await model(name); o.position.set(x, height(x, z) + y, z); o.rotation.y = ry; o.scale.setScalar(s); if (tilt) { o.rotation.x = tilt[0]; o.rotation.z = tilt[1]; }
  (parent || scene).add(o); if (solid) COLLIDERS.push({ x, z, r: solid }); return o;
}
export async function scatter(scene, name, places, shadows = true) {
  const src = await model(name); src.updateMatrixWorld(true); const out = [];
  src.traverse(o => {
    if (!o.isMesh) return;
    const im = new THREE.InstancedMesh(o.geometry, o.material, places.length); im.castShadow = shadows; im.receiveShadow = true;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion();
    places.forEach((p, i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.ry); m.compose(new THREE.Vector3(p.x, height(p.x, p.z) + (p.y || 0), p.z), q, new THREE.Vector3(p.s, p.s, p.s)); m.multiply(o.matrixWorld); im.setMatrixAt(i, m); });
    im.computeBoundingSphere(); scene.add(im); out.push(im);
  });
  return out;
}
