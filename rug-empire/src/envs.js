// Environments around the rug: the family courtyard (yard), the rented workshop (shop) and the showroom (hall).
// buildEnvironment(kind, { quality, brand, lang }) returns a THREE.Group centred on the rug at the origin.
// The rug lies at the origin (up to ~2.5 m × 3.4 m); the work camera looks down at it from +z, so the far wall
// (z ≈ -5) and the tops of the side walls are what the player sees around the rug.
import * as THREE from 'three';
import { groundMaps, plasterCanvas, rugCanvas } from './patterns.js';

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

export function buildEnvironment(kind, opts = {}) {
  const env = new THREE.Group();
  const ground = mesh(new THREE.PlaneGeometry(30, 30), floorMaterial(kind), 0, 0, 0, false);
  ground.rotation.x = -Math.PI / 2; env.add(ground);
  if (kind === 'yard') { // a family courtyard (hosh): lime-plaster walls, metal gate, water barrel, neem tree, zeer pots, rugs on the line
    const wall = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#dcc39a', 3), 3), roughness: 0.95 });
    const trim = std(0x1fa6a0, 0.45, 0.4);
    env.add(box(14, 2.6, 0.25, wall, 0, 1.3, -5.2), box(0.25, 2.6, 12, wall, -6.2, 1.3, 0), box(0.25, 2.6, 12, wall, 6.2, 1.3, 0));
    env.add(box(14.1, 0.12, 0.32, std(0xb8946a), 0, 2.66, -5.2), box(14, 0.25, 0.27, std(0xa8845c), 0, 0.125, -5.18));
    env.add(box(1.9, 2.2, 0.06, trim, 3.4, 1.1, -5.05));
    for (let k = 0; k < 9; k++) env.add(box(0.025, 2.1, 0.03, std(0x0f6f6a, 0.4, 0.5), 2.55 + k * 0.21, 1.1, -5.0));
    env.add(box(1.2, 1.0, 0.06, std(0x6b8fae, 0.15, 0.2), -3.2, 1.6, -5.05), box(1.3, 0.08, 0.1, std(0x7a5a3a), -3.2, 1.05, -5.0));
    env.add(cyl(0.38, 0.38, 1.0, std(0x2f6fb0, 0.35, 0.1), -5.3, 0.5, -4.2), cyl(0.4, 0.4, 0.04, std(0x1f4f80, 0.3), -5.3, 1.02, -4.2));
    env.add(cyl(0.16, 0.22, 2.2, std(0x6b4a2b, 0.95), 5.0, 1.1, -3.8, 9));
    const leaf = std(0x4f7d3a, 0.9, 0, { flatShading: true });
    for (const [x, y, z, r] of [[5, 2.7, -3.8, 1.2], [4.4, 2.3, -3.3, 0.8], [5.6, 2.4, -4.2, 0.9], [4.8, 3.2, -4.3, 0.7]]) env.add(mesh(new THREE.IcosahedronGeometry(r, 1), leaf, x, y, z));
    for (const x of [-5.2, -4.5]) { env.add(mesh(new THREE.SphereGeometry(0.3, 18, 14), std(0xb5654a, 0.92), x, 0.42, -4.5), cyl(0.2, 0.26, 0.12, std(0x5a3a2a), x, 0.06, -4.5)); }
    env.add(cyl(0.012, 0.012, 9, std(0x555555, 0.5, 0.6), 0, 2.2, -4.6, 6).rotateZ(Math.PI / 2));
    env.add(hangingRug(101, 'kilim', 1.0, 1.25, -1.6, 1.58, -4.6), hangingRug(102, 'medallion', 1.1, 1.3, 0.1, 1.55, -4.6), hangingRug(103, 'bursh', 0.9, 1.1, 1.75, 1.65, -4.6));
  } else if (kind === 'shop') { // rented workshop: glazed tile floor, tiled dado, racks of rolled rugs, counter, drain
    const tiles = groundMaps('shop');
    const dado = new THREE.MeshStandardMaterial({ map: canvasTex(tiles.color, 4), normalMap: canvasTex(tiles.normal, 4, false), roughness: 0.25 });
    const wall = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#f1efe8', 5), 3), roughness: 0.9 });
    env.add(box(14, 3.2, 0.2, wall, 0, 1.6, -4.6), box(0.2, 3.2, 12, wall, -5.6, 1.6, 0), box(0.2, 3.2, 12, wall, 5.6, 1.6, 0));
    env.add(box(14, 1.2, 0.22, dado, 0, 0.6, -4.58), box(0.22, 1.2, 12, dado, -5.58, 0.6, 0), box(0.22, 1.2, 12, dado, 5.58, 0.6, 0));
    env.add(box(14, 0.06, 0.24, std(0x1c2452, 0.5), 0, 1.22, -4.57));
    env.add(box(2.6, 0.9, 0.7, std(0x7a5a3a, 0.55), -3.6, 0.45, -3.9), box(2.7, 0.06, 0.8, std(0xc47a3d, 0.35), -3.6, 0.93, -3.9));
    env.add(box(2.4, 0.05, 0.6, std(0x8a8f96, 0.4, 0.8), 2.85, 1.2, -4.2), box(2.4, 0.05, 0.6, std(0x8a8f96, 0.4, 0.8), 2.85, 0.4, -4.2));
    for (let k = 0; k < 5; k++) { // rolled rugs on the rack, showing their pattern
      const roll = mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.6, 24), new THREE.MeshStandardMaterial({ map: canvasTex(rugCanvas({ seed: 200 + k, w: 1.4, h: 2, pattern: ['medallion', 'kilim', 'geo', 'floral', 'stripes'][k] }, 128)), roughness: 0.95 }), 1.95 + k * 0.45, 0.58, -4.15);
      roll.rotation.z = Math.PI / 2; roll.rotation.y = Math.PI / 2; env.add(roll);
    }
    env.add(cyl(0.12, 0.12, 0.012, std(0x9aa3ad, 0.3, 0.9), 0, 0.006, -2.2, 24)); // floor drain
    env.add(cyl(0.3, 0.26, 0.42, std(0x2f6fb0, 0.4), 4.6, 0.21, -3.6), cyl(0.32, 0.32, 0.02, std(0x1f4f80, 0.4), 4.6, 0.42, -3.6));
  } else { // showroom hall: polished marble, columns, gold trim, rugs hung under spotlights
    const wall = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#3a2c38', 7), 4), roughness: 0.85 }), gold = std(0xc9a24b, 0.25, 1);
    env.add(box(16, 5, 0.3, wall, 0, 2.5, -5), box(0.3, 5, 14, wall, -6.5, 2.5, 0), box(0.3, 5, 14, wall, 6.5, 2.5, 0));
    env.add(box(16, 0.08, 0.32, gold, 0, 0.9, -4.98), box(16, 0.08, 0.32, gold, 0, 4.2, -4.98));
    for (const x of [-4.2, 4.2]) { env.add(cyl(0.18, 0.22, 4.2, std(0xe8dcc4, 0.35), x, 2.1, -4.4, 24), box(0.55, 0.14, 0.55, gold, x, 4.25, -4.4), box(0.55, 0.14, 0.55, gold, x, 0.07, -4.4)); }
    for (const [x, s, pt] of [[-2.1, 301, 'medallion'], [0, 302, 'prayer'], [2.1, 303, 'kilim']]) env.add(hangingRug(s, pt, 1.3, 1.9, x, 2.45, -4.78, 0.02));
    env.add(cyl(1.9, 2.0, 0.16, std(0x3a2f3f, 0.18, 0.1), 0, 0.08, 0, 48), mesh(new THREE.TorusGeometry(1.95, 0.03, 10, 72), gold, 0, 0.17, 0).rotateX(Math.PI / 2));
  }
  return env;
}
