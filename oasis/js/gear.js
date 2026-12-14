// Things a character holds, placed on the hands every frame after the pose is final:
// a palm-leaf basket that fills with dates, stones hugged in both arms, a wooden bucket (empty or full) and a digging hoe.
import * as THREE from "three";
import { model, mats, dateCluster, stonePickup } from "./world.js";

const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const BASKET_DATES = 6;

// woven palm-leaf texture for the basket (قفة)
let weaveTex = null;
function weave() {
  if (weaveTex) return weaveTex;
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? "#c9a265" : "#e2c48a"; g.fillRect(x * 8, y * 8, 8, 8); g.fillStyle = "rgba(90,60,25,.25)"; g.fillRect(x * 8, y * 8 + 7, 8, 1); }
  weaveTex = new THREE.CanvasTexture(c); weaveTex.colorSpace = THREE.SRGBColorSpace; weaveTex.wrapS = weaveTex.wrapT = THREE.RepeatWrapping; weaveTex.repeat.set(4, 1);
  return weaveTex;
}
function basket() {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ map: weave(), roughness: 0.95, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.085, 0.13, 18, 1, true), m); body.position.y = 0.065; g.add(body);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(0.085, 18), m); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.004; g.add(floor);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.008, 5, 24), mats().rope); rim.rotation.x = Math.PI / 2; rim.position.y = 0.13; g.add(rim);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.009, 5, 20, Math.PI), mats().rope); handle.position.y = 0.13; g.add(handle);
  const dates = [];
  for (let i = 0; i < BASKET_DATES; i++) { const d = dateCluster(); d.scale.setScalar(0.55); const a = i * 2.4; d.position.set(Math.cos(a) * 0.04 * (i % 3), 0.03 + Math.floor(i / 3) * 0.045, Math.sin(a) * 0.04 * (i % 3)); d.rotation.y = a; d.visible = false; g.add(d); dates.push(d); }
  g.userData.dates = dates; g.userData.top = 0.13 + 0.115; // handle apex above the base
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function stones() {
  const g = new THREE.Group(); const out = [];
  [[0, 0, 0], [0.07, 0.1, 0.02], [-0.06, 0.11, -0.02]].forEach(([x, y, z], i) => { const s = stonePickup(40 + i); s.scale.setScalar(0.4); s.position.set(x * 0.8, y * 0.75, z); s.rotation.set(i, i * 2, 0); s.visible = false; g.add(s); out.push(s); });
  g.userData.stones = out; return g;
}
// a long-handled hoe (طورية): wooden handle, iron blade at the far end
function hoe() {
  const M = mats(); const g = new THREE.Group();
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 1, 8), M.pole); h.position.y = 0.5; g.add(h);
  // the blade leaves the handle at a right angle (local +z), so it points at the ground on the down-swing
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.012, 0.17), M.metal); blade.position.set(0, 0.99, 0.085); g.add(blade);
  const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 8), M.metal); eye.position.y = 0.98; g.add(eye);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
// wooden bucket (Poly Haven, CC0) with a water surface; handle apex at `top`
export async function bucket(scale = 0.62) {
  const b = await model("wooden_bucket_01"); b.scale.setScalar(scale);
  const g = new THREE.Group(); g.add(b);
  const w = new THREE.Mesh(new THREE.CircleGeometry(0.158, 20), new THREE.MeshPhysicalMaterial({ color: 0x1d5a63, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.9 }));
  w.rotation.x = -Math.PI / 2; w.position.y = 0.3 * scale; w.scale.setScalar(scale); w.visible = false; g.add(w);
  g.userData.water = w; g.userData.top = 0.55 * scale;
  return g;
}

export class Gear {
  constructor(av) {
    this.av = av; this.state = { dates: 0, stones: 0, bucket: 0, tool: 0 };
    this.basket = basket(); this.stones = stones(); this.hoe = hoe(); this.bucket = null;
    for (const o of [this.basket, this.stones, this.hoe]) { o.visible = false; av.root.add(o); }
    bucket(av.kind === "boy" || av.kind === "girl" ? 0.58 : 0.72).then(b => { this.bucket = b; b.visible = false; av.root.add(b); this.set(this.state, true); }).catch(e => console.warn("bucket", e));
    av.gear = this;
  }
  // dates: count carried, stones: 0..3, bucket: 0 none / 1 empty / 2 full, tool: 1 while digging
  set(s, force = false) {
    const n = { ...this.state, ...s }; const o = this.state;
    if (!force && n.dates === o.dates && n.stones === o.stones && n.bucket === o.bucket && n.tool === o.tool) return;
    this.state = n;
    this.basket.visible = n.dates > 0; this.basket.userData.dates.forEach((d, i) => { d.visible = i < Math.min(n.dates, BASKET_DATES); });
    this.stones.visible = n.stones > 0; this.stones.userData.stones.forEach((d, i) => { d.visible = i < n.stones; });
    this.hoe.visible = !!n.tool;
    if (this.bucket) { this.bucket.visible = n.bucket > 0 && !n.tool; this.bucket.userData.water.visible = n.bucket === 2; }
    this.av.carryW = n.stones > 0 ? 1 : 0;
  }
  // called by the avatar at the end of its update, once the pose is final
  update() {
    const av = this.av, root = av.root, s = this.state;
    if (!s.dates && !s.stones && !s.tool && !s.bucket) return;
    root.updateMatrixWorld(true);
    const L = av.hand("L", V1), R = av.hand("R", V2);
    const toLocal = v => root.worldToLocal(v);
    if (this.basket.visible) { this.basket.position.copy(toLocal(L.clone())); this.basket.position.y -= this.basket.userData.top - 0.02; this.basket.position.x += 0.02; }
    if (this.bucket?.visible) { this.bucket.position.copy(toLocal(R.clone())); this.bucket.position.y -= this.bucket.userData.top - 0.02; this.bucket.position.x -= 0.03; }
    if (this.stones.visible) { const m = toLocal(L.clone().add(R).multiplyScalar(0.5)); this.stones.position.set(m.x * 0.3, m.y + 0.03, Math.max(m.z - 0.05, 0.16)); }
    if (this.hoe.visible) {
      // the handle runs from behind the hands, through them, toward the ground in front
      const hands = toLocal(L.clone().add(R).multiplyScalar(0.5)), chest = V3.set(0, av.height * 0.72, 0.05);
      const dir = hands.clone().sub(chest).normalize();
      this.hoe.position.copy(hands).addScaledVector(dir, -0.25);
      this.hoe.quaternion.setFromUnitVectors(UP, dir);
    }
  }
  dispose() { for (const o of [this.basket, this.stones, this.hoe, this.bucket]) o?.parent?.remove(o); }
}
