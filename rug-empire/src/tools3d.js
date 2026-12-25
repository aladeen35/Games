// Detailed cleaning-tool models, built lazily the first time a tool is used.
// Conventions: metres; the group origin is the contact point and y = 0 is the surface the tool rests on;
// handles reach toward the operator (+z). Each record tells the scene how to place and animate the tool:
//   hw/hd/round  footprint (half width along local x, half depth along local z, corner radius) for the rug shadow
//   mode         'contact' (rests on the pile) | 'held' (hovers in the hand: water, spray)
//   sink         how far into the pile it presses (fraction of pile height)
//   orient       'blade' (handle to the operator) | 'along' (hand brush, scrubs along its length) | 'fixed'
//   nozzle/stream/streamType/mist   where water or spray leaves the tool and what it looks like
//   cable/cableR/cableMat           hose or power cord attachment point (the scene lays it on the floor)
//   spinner, blur, flex(lx,lz), animate({active,dt,press}), setVariant(v)   moving parts
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mulberry32 } from './rng.js';
import { normalFromHeight } from './patterns.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V3(0, 1, 0);

// ---- procedural textures and shared materials ------------------------------------------------
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function tex(c, { srgb = true, repeat = [1, 1], rotate = 0 } = {}) {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]);
  if (rotate) { t.center.set(0.5, 0.5); t.rotation = rotate; }
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
let LIB = null;
function lib() {
  if (LIB) return LIB;
  const r = mulberry32(77);
  const wood = (light, dark) => canvas(256, 64, (g, w, h) => {
    g.fillStyle = light; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 28; k++) {
      const y0 = r() * h; g.strokeStyle = dark; g.globalAlpha = 0.1 + r() * 0.28; g.lineWidth = 0.6 + r() * 1.8; g.beginPath();
      for (let x = 0; x <= w; x += 6) { const y = y0 + Math.sin(x * 0.02 + k) * 3 + Math.sin(x * 0.07 + k * 1.7) * 1.2; if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
  });
  // rattan cane: pale with darker growth nodes; one copy with nodes along u (tubes), one along v (cylinders)
  const rattan = (alongV) => canvas(alongV ? 16 : 256, alongV ? 256 : 16, (g, w, h) => {
    const L = alongV ? h : w; g.fillStyle = '#cfa568'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,82,40' : '240,214,160'},${0.15 + r() * 0.2})`; const p = r() * L; if (alongV) g.fillRect(0, p, w, 1); else g.fillRect(p, 0, 1, h); }
    for (let p = 18; p < L; p += 62 + r() * 18) { g.fillStyle = 'rgba(105,68,32,.75)'; if (alongV) g.fillRect(0, p, w, 3); else g.fillRect(p, 0, 3, h); g.fillStyle = 'rgba(250,228,180,.6)'; if (alongV) g.fillRect(0, p + 3, w, 1); else g.fillRect(p + 3, 0, 1, h); }
  });
  const brushed = canvas(128, 8, (g, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x += 2) { const v = 95 + Math.floor(r() * 70); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 2 + Math.floor(r() * 6), 1); } });
  const knurlH = canvas(64, 64, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#fff'; g.lineWidth = 2.2; for (let k = -64; k < 128; k += 8) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 64, 64); g.stroke(); g.beginPath(); g.moveTo(k + 64, 0); g.lineTo(k, 64); g.stroke(); } });
  const ribH = canvas(64, 16, (g) => { for (let x = 0; x < 64; x++) { const v = Math.round(127 + 127 * Math.sin(x / 64 * Math.PI * 2 * 8)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, 16); } });
  const knurlN = tex(normalFromHeight(knurlH, 3), { srgb: false, repeat: [6, 2] });
  const ribN = tex(normalFromHeight(ribH, 4), { srgb: false, repeat: [24, 1] });
  const std = (o) => { const m = new THREE.MeshStandardMaterial(o); m.userData.shared = true; return m; };
  LIB = {
    rattanU: std({ map: tex(rattan(false), { repeat: [3, 1] }), roughness: 0.72 }),
    rattanV: std({ map: tex(rattan(true), { repeat: [1, 3] }), roughness: 0.72 }),
    beech: std({ map: tex(wood('#c58a50', '#7b4a22')), roughness: 0.55 }),
    maple: std({ map: tex(wood('#e2bf8a', '#a57844')), roughness: 0.5 }),
    alu: std({ color: 0xd3d9df, metalness: 1, roughness: 0.34, roughnessMap: tex(brushed, { srgb: false, repeat: [1, 6] }) }),
    chrome: std({ color: 0xf2f4f6, metalness: 1, roughness: 0.1 }),
    steel: std({ color: 0xa7b1bb, metalness: 0.75, roughness: 0.3 }),
    paintGrey: std({ color: 0x9aa6b2, metalness: 0.55, roughness: 0.34 }),
    paintBlue: std({ color: 0x1d4f9e, metalness: 0.35, roughness: 0.32 }),
    blue: std({ color: 0x1f6fd1, roughness: 0.32 }), blueDeep: std({ color: 0x1a4fa0, roughness: 0.38 }),
    red: std({ color: 0xc8312a, roughness: 0.34 }), yellow: std({ color: 0xf2b705, roughness: 0.33 }), orange: std({ color: 0xf06c1b, roughness: 0.35 }),
    green: std({ color: 0x2f9e44, roughness: 0.5 }), greenDark: std({ color: 0x1f6f32, roughness: 0.55 }),
    black: std({ color: 0x1b1d20, roughness: 0.5 }), grey: std({ color: 0x5c636b, roughness: 0.45 }), greyLight: std({ color: 0xb8bfc6, roughness: 0.4 }), white: std({ color: 0xf3f5f7, roughness: 0.3 }),
    rubber: std({ color: 0x131313, roughness: 0.88 }),
    grip: std({ color: 0x16181a, roughness: 0.75, normalMap: knurlN, normalScale: new THREE.Vector2(0.6, 0.6) }),
    hoseGreen: std({ color: 0x2e8b3a, roughness: 0.5, normalMap: ribN }), hoseGrey: std({ color: 0x7c838a, roughness: 0.5, normalMap: ribN }), hoseBlack: std({ color: 0x1a1a1a, roughness: 0.45, normalMap: ribN }),
    brass: std({ color: 0xc9a24b, metalness: 1, roughness: 0.27 }),
    bristleDark: std({ color: 0x2b2724, roughness: 0.9 }), bristleWhite: std({ color: 0xede4cf, roughness: 0.85 }), bristleGrey: std({ color: 0x3d3d3d, roughness: 0.9 }),
    leather: std({ color: 0x6b3f22, roughness: 0.7 }),
    clear: (() => { const m = new THREE.MeshStandardMaterial({ color: 0xe6f3ff, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.32, depthWrite: false }); m.userData.shared = true; return m; })(),
  };
  return LIB;
}

// ---- geometry helpers ------------------------------------------------------------------------
const mk = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };
const rbox = (w, h, d, r, mat, x, y, z) => mk(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), mat, x, y, z);
const cylX = (r, len, mat, x, y, z, seg = 16) => { const m = mk(new THREE.CylinderGeometry(r, r, len, seg), mat, x, y, z); m.rotation.z = Math.PI / 2; return m; };
const lathe = (pts, mat, seg = 32) => mk(new THREE.LatheGeometry(pts.map(([rr, y]) => new THREE.Vector2(rr, y)), seg), mat);
const tube = (pts, r, mat, segs = 32, radial = 8, closed = false) => mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'catmullrom', 0.5), segs, r, radial, closed), mat);
// a straight rod between two points
function rod(a, b, r, mat, radial = 12, r2 = r) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const m = mk(new THREE.CylinderGeometry(r2, r, len, radial), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
}
// ring (torus) around an axis, e.g. bindings around a handle
function ring(center, axis, radius, thick, mat) {
  const m = mk(new THREE.TorusGeometry(radius, thick, 6, 20), mat); m.position.copy(center);
  m.quaternion.setFromUnitVectors(V3(0, 0, 1), axis.clone().normalize()); return m;
}
// side profile in (forward, up) extruded across x; forward is -z
function sideProfile(pts, width, mat, bevel = 0.003) {
  const s = new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v)));
  const geo = new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 10 });
  geo.translate(0, 0, -width / 2); geo.rotateY(Math.PI / 2); // shape x → -z, extrusion → x
  return mk(geo, mat);
}
// top-view outline (x, z) extruded upward from y0
function topProfile(shape, height, mat, y0, bevel = 0.004) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 16 });
  geo.rotateX(-Math.PI / 2); // shape y → -z, extrusion → +y
  geo.translate(0, y0, 0); return mk(geo, mat);
}
// bristle tufts set into a block; pivot at the top so the tips swing when scrubbing
function tuftField(pts, hgt, rad, mat, seed = 1, jitter = 0.07) {
  const geo = new THREE.CylinderGeometry(rad * 0.7, rad, hgt, 6, 1); geo.translate(0, -hgt / 2, 0);
  const im = new THREE.InstancedMesh(geo, mat, pts.length); im.castShadow = true; im.receiveShadow = true;
  const r = mulberry32(seed), base = pts.map(([x, z]) => ({ x, z, ax: (r() - 0.5) * jitter, az: (r() - 0.5) * jitter }));
  const q = new THREE.Object3D();
  const flex = (lx = 0, lz = 0) => {
    for (let i = 0; i < base.length; i++) { const b = base[i]; q.position.set(b.x, hgt, b.z); q.rotation.set(b.ax + lz, 0, b.az - lx); q.updateMatrix(); im.setMatrixAt(i, q.matrix); }
    im.instanceMatrix.needsUpdate = true;
  };
  flex(); return { mesh: im, flex };
}
// handle leaning toward the operator: from p0 at `lean` radians from vertical, length len
const leanDir = (lean) => V3(0, Math.cos(lean), Math.sin(lean));
const along = (p0, lean, t) => p0.clone().addScaledVector(leanDir(lean), t);
function telescopic(p0, lean, len, tubeMat, gripMat, rr = 0.0115) { // aluminium pole with a foam grip and hang cap
  const g = new THREE.Group(), top = along(p0, lean, len);
  g.add(rod(p0, along(p0, lean, len * 0.55), rr, tubeMat), rod(along(p0, lean, len * 0.5), top, rr * 0.88, tubeMat));
  g.add(ring(along(p0, lean, len * 0.52), leanDir(lean), rr * 1.15, rr * 0.45, LIB.black));
  g.add(rod(along(p0, lean, len * 0.78), along(p0, lean, len * 0.98), rr * 1.35, gripMat, 12));
  g.add(rod(top, along(p0, lean, len + 0.025), rr * 1.1, LIB.blueDeep, 10));
  return { group: g, top };
}

// ---- the tools -------------------------------------------------------------------------------
const BUILD = {
  // Rattan carpet beater (منفضة): woven trefoil loops lying flat, a wrapped cane handle. Beats when used.
  beater() {
    const L = lib(), g = new THREE.Group(), R = 0.0045;
    const loop = (r0, amp, rot, cz) => { const pts = []; for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, rr = r0 + amp * Math.cos(3 * (a - rot)); pts.push(V3(Math.sin(a) * rr, R, cz + Math.cos(a) * rr)); } return pts; };
    g.add(tube(loop(0.112, 0.03, Math.PI / 3, -0.01), R, L.rattanU, 160, 6, true), tube(loop(0.104, 0.03, Math.PI / 3, -0.01), R * 0.8, L.rattanU, 160, 6, true));
    g.add(tube(loop(0.05, 0.018, 0, -0.02), R * 0.9, L.rattanU, 90, 6, true));
    for (const s of [-1, 1]) g.add(tube([V3(s * 0.016, R, 0.07), V3(s * 0.011, 0.012, 0.14), V3(s * 0.006, 0.032, 0.205), V3(s * 0.003, 0.046, 0.245)], 0.0052, L.rattanU, 24, 6));
    const lean = 1.1, p0 = V3(0, 0.046, 0.245), top = along(p0, lean, 0.58), ax = leanDir(lean);
    g.add(rod(p0, top, 0.011, L.rattanV, 12));
    const hel = []; for (let i = 0; i <= 120; i++) { const t = i / 120, a = t * Math.PI * 2 * 9, c = along(p0, lean, 0.04 + t * 0.5); const n = V3(Math.cos(a), 0, 0).add(V3(0, -Math.sin(a) * ax.z, Math.sin(a) * ax.y).multiplyScalar(1)); hel.push(c.addScaledVector(n.normalize(), 0.0115)); }
    g.add(tube(hel, 0.0024, L.rattanU, 240, 5));
    for (let k = 0; k < 7; k++) g.add(ring(along(p0, lean, 0.005 + k * 0.007), ax, 0.0125, 0.0026, L.rattanU));
    for (let k = 0; k < 12; k++) g.add(ring(along(p0, lean, 0.46 + k * 0.009), ax, 0.0128, 0.0028, L.leather));
    g.add(mk(new THREE.SphereGeometry(0.0135, 12, 8), L.leather, top.x, top.y, top.z));
    for (let k = 0; k < 4; k++) g.add(ring(V3(0, 0.012, 0.1 + k * 0.012), V3(0, 0.1, 1), 0.02, 0.0022, L.rattanU)); // binding where the canes meet
    let phase = 0;
    return { g, hw: 0.13, hd: 0.14, round: 0.12, shadow: 0.3, sink: 0.25, orient: 'blade',
      animate({ active, dt }) {
        if (!active) { phase = 0; return { lift: 0, pitch: 0 }; }
        const prev = phase; phase += dt * 3.0 * Math.PI * 2;
        const c = 0.5 - 0.5 * Math.cos(phase), h = 0.1 * c * c;
        return { lift: h, pitch: h / 0.7, impact: Math.floor(phase / (Math.PI * 2)) > Math.floor(prev / (Math.PI * 2)) };
      } };
  },
  // Canister-vacuum floor nozzle on a telescopic chrome wand with a ribbed hose.
  vacuum() {
    const L = lib(), g = new THREE.Group();
    g.add(rbox(0.28, 0.032, 0.068, 0.012, L.grey, 0, 0.018, 0), rbox(0.23, 0.007, 0.036, 0.003, L.greyLight, 0, 0.036, -0.004));
    g.add(mk(new THREE.BoxGeometry(0.262, 0.008, 0.006), L.bristleGrey, 0, 0.004, -0.031), mk(new THREE.BoxGeometry(0.262, 0.004, 0.004), L.rubber, 0, 0.002, 0.03));
    for (const s of [-1, 1]) g.add(cylX(0.011, 0.012, L.black, s * 0.112, 0.011, 0.024, 14));
    g.add(mk(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 16), L.red, 0.095, 0.038, 0.01));
    g.add(mk(new THREE.SphereGeometry(0.02, 16, 12), L.grey, 0, 0.04, 0.03));
    const lean = 0.95, p0 = V3(0, 0.05, 0.035), mid = along(p0, lean, 0.45), top = along(p0, lean, 0.92);
    g.add(rod(p0, mid, 0.0155, L.chrome, 14), rod(along(p0, lean, 0.42), top, 0.0175, L.chrome, 14), ring(along(p0, lean, 0.43), leanDir(lean), 0.019, 0.005, L.black));
    g.add(rbox(0.03, 0.03, 0.045, 0.01, L.black, ...along(p0, lean, 0.44).toArray()));
    const h1 = top.clone(), h2 = along(p0, lean, 1.0).add(V3(0, 0.03, 0.03));
    g.add(tube([h1, h1.clone().lerp(h2, 0.5).add(V3(0, 0.02, -0.01)), h2], 0.02, L.grey, 12, 10));
    g.add(mk(new THREE.BoxGeometry(0.012, 0.006, 0.03), L.red, h2.x, h2.y + 0.018, h2.z - 0.02));
    return { g, hw: 0.14, hd: 0.035, round: 0.012, sink: 0.5, orient: 'blade', cable: h2.clone(), cableR: 0.019, cableMat: L.hoseGrey };
  },
  // Ten-litre plastic bucket (جردل) tipped to pour: lathe-turned shell with stacking ribs, wire handle.
  bucket() {
    const L = lib(), g = new THREE.Group(), b = new THREE.Group();
    const shell = lathe([[0, 0.004], [0.104, 0.004], [0.112, 0.012], [0.117, 0.05], [0.121, 0.051], [0.122, 0.09], [0.126, 0.091], [0.129, 0.13], [0.133, 0.131], [0.139, 0.2], [0.148, 0.205], [0.151, 0.222], [0.145, 0.226], [0.138, 0.22], [0.132, 0.2], [0.103, 0.014], [0, 0.014]], L.blue, 40);
    shell.material = L.blue; shell.geometry.computeVertexNormals(); b.add(shell);
    const water = mk(new THREE.CircleGeometry(0.118, 32), new THREE.MeshStandardMaterial({ color: 0x7fb6e0, roughness: 0.05, transparent: true, opacity: 0.7 }), 0, 0.12, 0); water.rotation.x = -Math.PI / 2; b.add(water);
    for (const s of [-1, 1]) b.add(rbox(0.016, 0.03, 0.022, 0.004, L.blueDeep, s * 0.146, 0.195, 0));
    const arc = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; arc.push(V3(Math.cos(a) * 0.148, 0.205 + Math.sin(a) * 0.15, 0)); }
    b.add(tube(arc, 0.0028, L.steel, 48, 6), cylX(0.011, 0.085, L.black, 0, 0.356, 0, 12));
    b.position.set(0, 0.31, 0.2); b.rotation.x = -1.95; g.add(b); // tipped toward the rug, mouth down
    // the lowest point of the rim is where the water leaves
    b.updateMatrix(); let low = null;
    for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2, p = V3(Math.cos(a) * 0.151, 0.222, Math.sin(a) * 0.151).applyMatrix4(b.matrix); if (!low || p.y < low.y) low = p; }
    return { g, mode: 'held', hw: 0.09, hd: 0.09, round: 0.09, shadow: 0.35, orient: 'fixed', nozzle: low, stream: [0.024, 0.024], streamType: 'arc' };
  },
  // Garden hose with a pistol spray nozzle: grip, trigger, pattern dial, brass coupling.
  hose() {
    const L = lib(), g = new THREE.Group(), n = new THREE.Group();
    n.add(sideProfile([[-0.06, 0.012], [0.07, 0.012], [0.07, -0.012], [-0.02, -0.012], [-0.045, -0.09], [-0.07, -0.09], [-0.065, -0.03]], 0.024, L.black, 0.004));
    const over = sideProfile([[-0.043, -0.02], [-0.022, -0.02], [-0.046, -0.086], [-0.066, -0.086]], 0.026, L.green, 0.003); n.add(over);
    n.add(sideProfile([[-0.012, -0.016], [0.0, -0.016], [-0.022, -0.075], [-0.032, -0.07]], 0.012, L.greyLight, 0.002));
    const dial = mk(new THREE.CylinderGeometry(0.02, 0.02, 0.016, 16), L.yellow, 0, 0, -0.078); dial.rotation.x = Math.PI / 2; n.add(dial);
    const tip = mk(new THREE.CylinderGeometry(0.007, 0.01, 0.014, 12), L.black, 0, 0, -0.092); tip.rotation.x = Math.PI / 2; n.add(tip);
    const cup = mk(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 14), L.brass, 0, -0.096, 0.058); n.add(cup);
    // aim the barrel from the hand position at the rug
    const P = V3(0, 0.33, 0.25), aim = new THREE.Vector3().subVectors(V3(0, 0.02, 0), P).normalize();
    n.position.copy(P); n.quaternion.setFromUnitVectors(V3(0, 0, -1), aim); g.add(n); n.updateMatrix();
    return { g, mode: 'held', hw: 0.05, hd: 0.05, round: 0.05, shadow: 0.35, orient: 'fixed', nozzle: V3(0, 0, -0.1).applyMatrix4(n.matrix), stream: [0.004, 0.05], streamType: 'jet',
      cable: V3(0, -0.11, 0.058).applyMatrix4(n.matrix), cableR: 0.011, cableMat: L.hoseGreen };
  },
  // Pressure-washer gun and lance with a green 25° fan tip: the jet is a flat sheet.
  washer() {
    const L = lib(), g = new THREE.Group(), w = new THREE.Group();
    w.add(rod(V3(0, 0, 0), V3(0, 0, -0.56), 0.0075, L.steel, 12), rod(V3(0, 0, -0.03), V3(0, 0, -0.16), 0.015, L.grip, 14));
    w.add(rod(V3(0, 0, -0.56), V3(0, 0, -0.585), 0.011, L.brass, 10), rod(V3(0, 0, -0.585), V3(0, 0, -0.602), 0.01, L.green, 6));
    w.add(sideProfile([[0.02, 0.022], [-0.06, 0.022], [-0.07, 0.0], [-0.1, -0.12], [-0.065, -0.12], [-0.04, -0.03], [0.02, -0.02]], 0.03, L.yellow, 0.005));
    w.add(sideProfile([[-0.008, -0.025], [0.0, -0.025], [-0.03, -0.1], [-0.04, -0.095]], 0.014, L.black, 0.002), sideProfile([[0.015, -0.02], [0.022, -0.02], [-0.02, -0.12], [-0.03, -0.118]], 0.01, L.black, 0.002));
    const P = V3(0, 0.62, 0.5), aim = new THREE.Vector3().subVectors(V3(0, 0.0, 0.02), P).normalize();
    w.position.copy(P); w.quaternion.setFromUnitVectors(V3(0, 0, -1), aim); g.add(w); w.updateMatrix();
    return { g, mode: 'held', hw: 0.12, hd: 0.04, round: 0.03, shadow: 0.3, orient: 'fixed', nozzle: V3(0, 0, -0.6).applyMatrix4(w.matrix), streamType: 'fan', fanWidth: 0.16,
      cable: V3(0, -0.11, 0.08).applyMatrix4(w.matrix), cableR: 0.008, cableMat: L.hoseBlack };
  },
  // 750 ml trigger spray bottle: clear body with the detergent inside, label naming it, trigger head.
  chem() {
    const L = lib(), g = new THREE.Group(), b = new THREE.Group();
    const body = lathe([[0, 0], [0.03, 0], [0.036, 0.004], [0.038, 0.012], [0.038, 0.13], [0.034, 0.155], [0.022, 0.172], [0.0145, 0.178], [0.0145, 0.19], [0, 0.19]], L.clear, 32);
    body.scale.z = 0.72; body.renderOrder = 3; body.castShadow = false;
    const liquidMat = new THREE.MeshStandardMaterial({ color: 0x3aa0ff, roughness: 0.15, transparent: true, opacity: 0.88 });
    const liquid = lathe([[0, 0.005], [0.033, 0.005], [0.035, 0.012], [0.035, 0.118], [0, 0.118]], liquidMat, 28); liquid.scale.z = 0.7;
    const labelCv = document.createElement('canvas'); labelCv.width = 512; labelCv.height = 160;
    const labelTex = new THREE.CanvasTexture(labelCv); labelTex.colorSpace = THREE.SRGBColorSpace; labelTex.anisotropy = 4;
    const label = mk(new THREE.CylinderGeometry(0.0386, 0.0386, 0.075, 32, 1, true, Math.PI, Math.PI * 2), new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.55 }), 0, 0.075, 0); label.scale.z = 0.725;
    b.add(liquid, label, body, rod(V3(0, 0.188, 0), V3(0, 0.01, -0.004), 0.0022, L.greyLight, 6));
    b.add(mk(new THREE.CylinderGeometry(0.0175, 0.0175, 0.016, 20), L.white, 0, 0.196, 0));
    const head = sideProfile([[0.022, 0.202], [0.022, 0.235], [-0.01, 0.25], [-0.055, 0.248], [-0.062, 0.232], [-0.03, 0.225], [-0.018, 0.204]], 0.03, L.red, 0.004); b.add(head);
    const noz = mk(new THREE.CylinderGeometry(0.008, 0.007, 0.014, 6), L.orange, 0, 0.239, -0.069); noz.rotation.x = Math.PI / 2; b.add(noz);
    b.add(sideProfile([[-0.024, 0.224], [-0.034, 0.224], [-0.03, 0.17], [-0.022, 0.172]], 0.016, L.red, 0.003));
    b.position.set(0, 0.25, 0.2); b.rotation.x = -0.75; g.add(b); b.updateMatrix();
    const drawLabel = (name, ph, color) => {
      const c = labelCv.getContext('2d'), W = 512, H = 160, rtl = /[\u0600-\u06FF]/.test(name);
      c.fillStyle = '#fbfbf8'; c.fillRect(0, 0, W, H);
      c.fillStyle = color; c.fillRect(0, 0, W, 34); c.fillRect(0, H - 22, W, 22);
      c.fillStyle = '#14234b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = rtl ? 'rtl' : 'ltr';
      let fs = 46; c.font = `900 ${fs}px Cairo, sans-serif`; while (c.measureText(name).width > 230 && fs > 18) { fs -= 2; c.font = `900 ${fs}px Cairo, sans-serif`; }
      c.fillText(name, W / 2, 78); c.font = '700 26px Cairo, sans-serif'; c.direction = 'ltr'; c.fillText(ph, W / 2, 118);
      c.fillStyle = color; c.beginPath(); c.moveTo(W / 2 - 150, 58); c.quadraticCurveTo(W / 2 - 132, 92, W / 2 - 150, 100); c.quadraticCurveTo(W / 2 - 168, 92, W / 2 - 150, 58); c.fill();
      labelTex.needsUpdate = true;
    };
    drawLabel('Shampoo', 'pH 7', '#3aa0ff');
    return { g, mode: 'held', hw: 0.05, hd: 0.035, round: 0.03, shadow: 0.4, orient: 'fixed', nozzle: V3(0, 0.239, -0.076).applyMatrix4(b.matrix), mist: true,
      setVariant({ color, name, ph }) { liquidMat.color.set(color); drawLabel(name, ph, color); } };
  },
  // Iron-shaped scrubbing brush: beech block with a D handle, stiff dark bristles in staggered tufts.
  brush() {
    const L = lib(), g = new THREE.Group();
    const half = 0.0375, nose = 0.035, s = new THREE.Shape();
    s.moveTo(-0.088, -half); s.lineTo(nose, -half); s.quadraticCurveTo(0.088, -0.03, 0.1, 0); s.quadraticCurveTo(0.088, 0.03, nose, half);
    s.lineTo(-0.088, half); s.quadraticCurveTo(-0.1, half, -0.1, 0.025); s.lineTo(-0.1, -0.025); s.quadraticCurveTo(-0.1, -half, -0.088, -half);
    const H = 0.03, inside = (x, z, m) => (x < nose ? Math.abs(z) < half - m && x > -0.1 + m : Math.abs(z) < (half - m) * (1 - Math.pow((x - nose) / (0.1 - nose), 1.7)));
    g.add(topProfile(s, 0.02, L.beech, H));
    g.add(sideProfile([[-0.07, 0.054], [-0.07, 0.06], [-0.045, 0.098], [0.035, 0.1], [0.06, 0.06], [0.06, 0.054], [0.045, 0.054], [0.03, 0.086], [-0.035, 0.084], [-0.055, 0.054]].map(([u, v]) => [-u, v]), 0.024, L.beech, 0.004));
    const pts = []; for (let x = -0.094, row = 0; x < 0.1; x += 0.0105, row++) for (let z = -half; z <= half; z += 0.0115) { const zz = z + (row % 2 ? 0.0057 : 0); if (inside(x, zz, 0.006)) pts.push([x, zz]); }
    const t = tuftField(pts, H, 0.0042, L.bristleDark, 3); g.add(t.mesh);
    return { g, hw: 0.1, hd: 0.04, round: 0.02, shadow: 0.8, sink: 0.75, orient: 'along', flex: t.flex };
  },
  // Soft brush for delicate rugs: oval maple back with a leather hand strap, long soft white bristles.
  softbrush() {
    const L = lib(), g = new THREE.Group(), s = new THREE.Shape();
    s.absellipse(0, 0, 0.092, 0.042, 0, Math.PI * 2, false, 0);
    const H = 0.034;
    g.add(topProfile(s, 0.022, L.maple, H, 0.005));
    const strap = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20; strap.push(V3(Math.cos(a) * 0.075, H + 0.026 + Math.sin(a) * 0.03, 0)); }
    const st = tube(strap, 0.006, L.leather, 30, 6); st.scale.z = 3.5; g.add(st);
    for (const sx of [-1, 1]) g.add(mk(new THREE.CylinderGeometry(0.005, 0.005, 0.004, 10), L.brass, sx * 0.075, H + 0.028, 0));
    const pts = []; for (let x = -0.09, row = 0; x < 0.092; x += 0.0095, row++) for (let z = -0.042; z <= 0.042; z += 0.0098) { const zz = z + (row % 2 ? 0.0049 : 0); if ((x * x) / (0.084 * 0.084) + (zz * zz) / (0.035 * 0.035) < 1) pts.push([x, zz]); }
    const t = tuftField(pts, H, 0.0044, L.bristleWhite, 5, 0.1); g.add(t.mesh);
    return { g, hw: 0.095, hd: 0.045, round: 0.04, shadow: 0.8, sink: 0.85, orient: 'along', flex: t.flex };
  },
  // Single-disc rotary floor machine (like the one in the reference video): 17" brush, finned motor, long handle.
  rotary() {
    const L = lib(), g = new THREE.Group(), pad = new THREE.Group();
    pad.add(mk(new THREE.CylinderGeometry(0.205, 0.205, 0.012, 40), L.black, 0, 0.02, 0));
    const ringPts = (r, n) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return p; };
    const br = tuftField([...ringPts(0.198, 64), ...ringPts(0.18, 58), ...ringPts(0.16, 52), ...ringPts(0.135, 44), ...ringPts(0.1, 34), ...ringPts(0.065, 22)], 0.016, 0.0055, L.bristleGrey, 9, 0.05);
    pad.add(br.mesh);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, m = mk(new THREE.BoxGeometry(0.11, 0.004, 0.014), L.steel, Math.cos(a) * 0.12, 0.027, Math.sin(a) * 0.12); m.rotation.y = -a; pad.add(m); }
    g.add(pad);
    const blurCv = canvas(256, 256, (c) => { const gr = c.createRadialGradient(128, 128, 60, 128, 128, 128); gr.addColorStop(0, 'rgba(60,60,60,0)'); gr.addColorStop(0.75, 'rgba(70,70,70,.55)'); gr.addColorStop(1, 'rgba(40,40,40,.0)'); c.fillStyle = gr; c.fillRect(0, 0, 256, 256);
      c.strokeStyle = 'rgba(200,200,200,.18)'; for (let k = 0; k < 40; k++) { c.lineWidth = 1 + (k % 3); c.beginPath(); c.arc(128, 128, 70 + k * 1.4, k, k + 1.2); c.stroke(); } });
    const blur = mk(new THREE.CircleGeometry(0.236, 40), new THREE.MeshBasicMaterial({ map: tex(blurCv), transparent: true, depthWrite: false }), 0, 0.034, 0);
    blur.rotation.x = -Math.PI / 2; blur.castShadow = false; blur.visible = false; g.add(blur);
    const skirt = mk(new THREE.CylinderGeometry(0.237, 0.24, 0.026, 44, 1, true), L.rubber, 0, 0.03, 0); skirt.material.side = THREE.DoubleSide; g.add(skirt);
    g.add(lathe([[0.236, 0.042], [0.236, 0.056], [0.226, 0.074], [0.19, 0.088], [0.13, 0.095], [0, 0.097]], L.paintGrey, 48));
    const motor = [[0.105, 0.095]]; for (let y = 0.1; y < 0.27; y += 0.012) motor.push([0.112, y], [0.118, y + 0.004], [0.118, y + 0.008], [0.112, y + 0.012]);
    motor.push([0.112, 0.276], [0.1, 0.29], [0.072, 0.305], [0.03, 0.312], [0, 0.313]);
    g.add(lathe(motor, L.paintBlue, 40));
    g.add(lathe([[0.04, 0.312], [0.04, 0.322], [0.03, 0.33], [0, 0.331]], L.paintGrey, 24));
    const badgeCv = canvas(256, 64, (c) => { c.fillStyle = '#0f2f6b'; c.fillRect(0, 0, 256, 64); c.fillStyle = '#ffd25e'; c.font = '900 30px Cairo, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RUG EMPIRE · 17"', 128, 33); });
    const badge = mk(new THREE.CylinderGeometry(0.1185, 0.1185, 0.04, 24, 1, true, -0.6, 1.2), new THREE.MeshStandardMaterial({ map: tex(badgeCv), roughness: 0.4, metalness: 0.2 }), 0, 0.2, 0); badge.castShadow = false; g.add(badge);
    for (const s of [-1, 1]) { g.add(cylX(0.05, 0.03, L.rubber, s * 0.15, 0.06, 0.2, 24), cylX(0.026, 0.034, L.greyLight, s * 0.15, 0.06, 0.2, 16)); g.add(rod(V3(s * 0.08, 0.09, 0.14), V3(s * 0.03, 0.15, 0.22), 0.012, L.steel)); }
    g.add(cylX(0.008, 0.3, L.steel, 0, 0.06, 0.2, 8));
    const lean = 0.78, p0 = V3(0, 0.15, 0.22), top = along(p0, lean, 1.02);
    g.add(rod(p0, top, 0.017, L.chrome, 14), ring(along(p0, lean, 0.62), leanDir(lean), 0.02, 0.004, L.black));
    g.add(cylX(0.016, 0.5, L.chrome, top.x, top.y, top.z, 14));
    for (const s of [-1, 1]) { g.add(cylX(0.02, 0.12, L.grip, s * 0.19, top.y, top.z, 14)); g.add(tube([V3(s * 0.21, top.y, top.z), V3(s * 0.2, top.y - 0.045, top.z - 0.03), V3(s * 0.08, top.y - 0.055, top.z - 0.035)], 0.006, L.red, 16, 6)); }
    g.add(rbox(0.07, 0.05, 0.05, 0.01, L.black, top.x, top.y - 0.01, top.z + 0.02), mk(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 12), L.red, top.x, top.y + 0.02, top.z + 0.02));
    g.add(rbox(0.03, 0.05, 0.02, 0.005, L.black, ...along(p0, lean, 0.45).add(V3(0, 0, 0.02)).toArray()));
    return { g, hw: 0.236, hd: 0.236, round: 0.236, shadow: 0.7, sink: 0.55, orient: 'blade', spinner: pad, blur, cable: top.clone().add(V3(0, -0.03, 0.04)), cableR: 0.007, cableMat: L.black };
  },
  // Floor squeegee: double rubber blade in an aluminium channel, threaded socket, telescopic handle.
  squeegee() {
    const L = lib(), g = new THREE.Group();
    const blade = (z) => g.add(mk(new THREE.BoxGeometry(0.45, 0.034, 0.004), L.rubber, 0, 0.017, z));
    blade(-0.006); blade(0.006);
    g.add(sideProfile([[-0.014, 0.03], [0.014, 0.03], [0.014, 0.05], [0.006, 0.058], [-0.006, 0.058], [-0.014, 0.05]], 0.46, L.alu, 0.002));
    for (const s of [-1, 1]) g.add(rbox(0.012, 0.03, 0.032, 0.004, L.blueDeep, s * 0.236, 0.045, 0));
    const lean = 1.0, p0 = V3(0, 0.07, 0.012);
    g.add(rod(V3(0, 0.055, 0.0), p0.clone().addScaledVector(leanDir(lean), 0.06), 0.016, L.blueDeep, 12, 0.011));
    const pole = telescopic(along(p0, lean, 0.05), lean, 1.18, L.alu, L.blue); g.add(pole.group);
    return { g, hw: 0.225, hd: 0.012, round: 0.006, sink: 0.5, orient: 'blade' };
  },
  // Wet pick-up tool: yellow head with a clear window showing the water it pulls up, rubber lips, wand and hose.
  wetvac() {
    const L = lib(), g = new THREE.Group();
    g.add(rbox(0.3, 0.03, 0.064, 0.01, L.yellow, 0, 0.022, 0));
    for (const z of [-0.031, 0.031]) g.add(mk(new THREE.BoxGeometry(0.296, 0.012, 0.004), L.rubber, 0, 0.006, z));
    const water = mk(new THREE.BoxGeometry(0.19, 0.012, 0.026), new THREE.MeshStandardMaterial({ color: 0x6b4a2c, roughness: 0.1, transparent: true, opacity: 0.0 }), 0, 0.034, 0);
    g.add(water, mk(new THREE.BoxGeometry(0.2, 0.02, 0.032), L.clear, 0, 0.04, 0));
    g.add(mk(new THREE.SphereGeometry(0.02, 16, 12), L.black, 0, 0.04, 0.03));
    const lean = 0.95, p0 = V3(0, 0.05, 0.035), top = along(p0, lean, 0.92);
    g.add(rod(p0, along(p0, lean, 0.48), 0.017, L.chrome, 14), rod(along(p0, lean, 0.45), top, 0.0185, L.chrome, 14), ring(along(p0, lean, 0.46), leanDir(lean), 0.021, 0.005, L.black));
    const h2 = along(p0, lean, 0.98).add(V3(0, 0.02, 0.02));
    g.add(tube([top, top.clone().lerp(h2, 0.5).add(V3(0, 0.02, -0.01)), h2], 0.022, L.black, 12, 10));
    let fill = 0;
    return { g, hw: 0.15, hd: 0.034, round: 0.01, sink: 0.5, orient: 'blade', cable: h2.clone(), cableR: 0.021, cableMat: L.hoseBlack,
      animate({ active, dt }) { fill += ((active ? 1 : 0) - fill) * Math.min(1, dt * 4); water.material.opacity = fill * (0.6 + 0.25 * Math.sin(performance.now() / 90)); water.scale.y = 0.4 + fill * 0.6; return null; } };
  },
  // Carpet pile rake: blue head with two staggered rows of white tines and an aluminium handle.
  comb() {
    const L = lib(), g = new THREE.Group();
    g.add(rbox(0.46, 0.022, 0.036, 0.008, L.blue, 0, 0.062, 0), rbox(0.4, 0.008, 0.016, 0.004, L.blueDeep, 0, 0.076, 0));
    const pts = []; for (let i = 0; i < 30; i++) { const x = -0.215 + i * 0.0148; pts.push([x, -0.008], [x + 0.0074, 0.008]); }
    const t = tuftField(pts, 0.052, 0.0026, L.white, 11, 0.03); g.add(t.mesh);
    const lean = 0.95, p0 = V3(0, 0.08, 0.012);
    g.add(rod(V3(0, 0.07, 0), along(p0, lean, 0.05), 0.016, L.blueDeep, 12, 0.011));
    const pole = telescopic(along(p0, lean, 0.04), lean, 1.12, L.alu, L.blue); g.add(pole.group);
    return { g, hw: 0.23, hd: 0.012, round: 0.006, sink: 0.7, orient: 'blade', flex: t.flex };
  },
};

// Builds (once) and returns the record for a tool id; the group is added to `parent` hidden.
export function buildTool(id, parent) {
  const make = BUILD[id]; if (!make) return null;
  const rec = { id, hw: 0.1, hd: 0.05, round: 0.01, shadow: 0.72, mode: 'contact', sink: 0.6, orient: 'blade', ...make() };
  rec.g.visible = false; rec.g.traverse((o) => { if (o.isMesh && o.castShadow === undefined) o.castShadow = true; });
  parent.add(rec.g); return rec;
}
export const TOOL_IDS = Object.keys(BUILD);
