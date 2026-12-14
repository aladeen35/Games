// Characters: realistic Rocketbox avatars (MIT) driven by motion-capture clips, adapted from the Ameer Gift museum.
// Speed-matched walk/jog blending, lean and bank layered on top, head look-at, name label above the head.
import * as THREE from "three";
import { GLTFLoader, MeshoptDecoder, SkeletonUtils, mergeGeometries } from "three/addons";
import { url } from "./paths.js";

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const loadGLB = url => new Promise((res, rej) => loader.load(url, res, undefined, rej));
export const KIND_H = { man: 1.76, woman: 1.66, boy: 1.3, girl: 1.28 };

function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function blobShadow(size = 64) {
  const [c, g] = cv(size, size); const gr = g.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2 - 1);
  gr.addColorStop(0, "rgba(40,24,10,0.55)"); gr.addColorStop(1, "rgba(40,24,10,0)"); g.fillStyle = gr; g.fillRect(0, 0, size, size); return c;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// name tag above a character; color marks the player on the map and in the list
export function makeLabel(name, color = "#F2C46D") {
  const [c, g] = cv(512, 128); const t = canvasTex(c);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  spr.scale.set(1.1, 0.275, 1); spr.renderOrder = 10;
  g.font = "800 50px Tajawal, sans-serif"; g.direction = "rtl";
  const tw = Math.min(380, g.measureText(name).width), w = tw + 80, x = (512 - w) / 2;
  g.fillStyle = "rgba(13,40,38,.82)"; rr(g, x, 16, w, 96, 48); g.fill();
  g.fillStyle = color; g.beginPath(); g.arc(x + w - 34, 64, 13, 0, 7); g.fill();
  g.fillStyle = "#FFF6DE"; g.textAlign = "center"; g.fillText(name, x + (w - 40) / 2, 82, 380);
  t.needsUpdate = true;
  return spr;
}

/* ---------- library ---------- */
export class AvatarLib {
  constructor(base) { this.base = base; this.manifest = null; this.cache = new Map(); this.anims = new Map(); }
  async init() {
    try { this.manifest = await (await fetch(this.base + "models/avatars.json")).json(); } catch (e) { this.manifest = { avatars: [], anims: {} }; }
    return this.manifest;
  }
  info(id) { return (this.manifest?.avatars || []).find(a => a.id === id); }
  async real(id) {
    if (!this.cache.has(id)) {
      const a = this.info(id); if (!a) throw new Error("unknown avatar " + id);
      this.cache.set(id, loadGLB(url(this.base + a.file)).then(g => ({ gltf: g, info: a })));
    }
    return this.cache.get(id);
  }
  async clips(g) {
    if (!this.anims.has(g)) {
      const a = this.manifest.anims[g];
      this.anims.set(g, loadGLB(url(this.base + a.file)).then(gl => ({ clips: gl.animations, meta: a.clips })));
    }
    return this.anims.get(g);
  }
}

const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
// rotate a bone by a world-space rotation, keeping the result in its local frame
function worldRotate(bone, axis, angle) {
  if (!bone || !angle) return;
  bone.parent.getWorldQuaternion(tmpQ);
  tmpQ2.setFromAxisAngle(axis, angle);
  bone.quaternion.premultiply(tmpQ.clone().invert().multiply(tmpQ2).multiply(tmpQ));
}

// Sudanese imma: a white turban wound in layers, fixed to the head bone so it follows every movement
let immaGeo = null, immaMat = null;
function immaParts() {
  if (immaGeo) return [immaGeo, immaMat];
  const c = document.createElement("canvas"); c.width = 64; c.height = 256; const g = c.getContext("2d");
  g.fillStyle = "#F7F6F1"; g.fillRect(0, 0, 64, 256);
  for (let y = 0; y < 256; y += 3) { g.fillStyle = `rgba(150,145,135,${0.05 + Math.random() * 0.12})`; g.fillRect(0, y, 64, 1); } // fabric folds
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  immaMat = new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, roughness: 0.9 });
  const parts = [];
  // wraps: tori stacked and slightly tilted, wider at the middle
  // a wide, low wrap: round band over the forehead, a second band crossing it, a soft crown
  const wraps = [[0.098, 0.028, 0.0, 0.0], [0.101, 0.03, 0.035, 0.18], [0.096, 0.028, 0.065, -0.16], [0.08, 0.026, 0.09, 0.1]];
  for (const [R, r, y, tilt] of wraps) { const t = new THREE.TorusGeometry(R, r, 10, 40); t.rotateX(Math.PI / 2); t.rotateZ(tilt * 0.4); t.translate(0, y, 0); parts.push(t); }
  const dome = new THREE.SphereGeometry(0.093, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1, 0.62, 1.05); dome.translate(0, 0.075, 0); parts.push(dome);
  const tail = new THREE.CylinderGeometry(0.026, 0.02, 0.1, 8); tail.rotateX(0.5); tail.translate(0, 0.04, -0.1); parts.push(tail);
  immaGeo = mergeGeometries(parts.map(p => p.toNonIndexed()));
  immaGeo.computeVertexNormals();
  return [immaGeo, immaMat];
}
function attachImma(obj) {
  let head = null, neck = null; obj.traverse(o => { if (o.isBone && o.name === "Bip01_Head") head = o; if (o.isBone && o.name === "Bip01_Neck") neck = o; });
  if (!head) return;
  obj.updateMatrixWorld(true);
  const hp = head.getWorldPosition(new THREE.Vector3()), np = neck ? neck.getWorldPosition(new THREE.Vector3()) : hp.clone().add(new THREE.Vector3(0, -0.08, 0));
  const up = hp.clone().sub(np).normalize(); if (up.y < 0.5) up.set(0, 1, 0);
  const [geo, mat] = immaParts();
  const t = new THREE.Mesh(geo, mat); t.name = "imma"; t.castShadow = true; t.frustumCulled = false;
  // the band sits on the forehead line, about 13 cm above the head bone pivot, slightly back
  t.position.copy(hp).addScaledVector(up, 0.135).add(new THREE.Vector3(0, 0, -0.018));
  obj.add(t); t.updateMatrixWorld(true); head.attach(t);
}

/* ---------- one avatar in the world ---------- */
export class Avatar {
  // spec: {kind, id (real variant), look:[skin,hair,outfit] (lite), h (height scale), name, photo}
  constructor(lib, spec, { shadows = false } = {}) {
    this.lib = lib; this.spec = { ...spec }; this.shadows = shadows;
    this.root = new THREE.Group(); this.model = new THREE.Group(); this.root.add(this.model);
    if (!Avatar.blobTex) Avatar.blobTex = canvasTex(blobShadow());
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: Avatar.blobTex, transparent: true, depthWrite: false, opacity: 0.9 }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.012; this.blob.scale.setScalar(0.95); this.root.add(this.blob);
    this.label = null; this.ready = false; this.kind = spec.kind;
    this.speed = 0; this.phase = 0; this.breath = Math.random() * 6; this.lean = 0; this.bank = 0; this.sitting = false; this.lookAt = null; this.lookW = 0;
  }
  get height() { return (KIND_H[this.kind] || 1.7) * (this.spec.h || 1); }
  async load() {
    const s = this.spec; this.kind = s.kind;
    let ok = false;
    if (s.id) { try { await this._loadReal(s.id); ok = true; } catch (e) { console.warn("avatar failed, using a simple figure", e); } }
    if (!ok) this._loadSimple();
    this.model.scale.setScalar(s.h || 1);
    this.setLabel(s.name, s.color);
    this.ready = true; return this;
  }
  _clear() { while (this.model.children.length) { const c = this.model.children[0]; this.model.remove(c); c.traverse?.(o => { if (o.isMesh) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose?.()); } }); } this.mixer = null; this.rig = null; this.actions = null; }
  async _loadReal(id) {
    const { gltf, info } = await this.lib.real(id);
    const { clips, meta } = await this.lib.clips(info.g);
    this._clear();
    const obj = SkeletonUtils.clone(gltf.scene);
    obj.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = this.shadows; o.receiveShadow = false; const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { m.envMapIntensity = 0.7; if (m.alphaTest) { m.transparent = true; m.alphaTest = 0.04; m.depthWrite = true; } }); } });
    if (info.accessory === "imma") attachImma(obj);
    this.model.add(obj); this.real = true; this.info = info;
    this.mixer = new THREE.AnimationMixer(obj); this.actions = {}; this.meta = meta;
    const ratio = info.hip && meta.idle?.hip ? info.hip / meta.idle.hip : 1;
    for (const c of clips) {
      let clip = c;
      if (Math.abs(ratio - 1) > 0.02) { // children: shorter legs, scale the hip height track
        clip = c.clone(); const t = clip.tracks.find(t => /Bip01\.position$/.test(t.name)); if (t) { t.values = t.values.slice(); for (let i = 0; i < t.values.length; i++) t.values[i] *= ratio; }
      }
      const a = this.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); this.actions[c.name] = a;
    }
    for (const k of ["wave", "clap", "look"]) if (this.actions[k]) { this.actions[k].stop(); this.actions[k].setLoop(THREE.LoopOnce, 1); this.actions[k].clampWhenFinished = false; }
    this.bones = {}; obj.traverse(o => { if (o.isBone) this.bones[o.name] = o; });
    this.w = { idle: 1, walk: 0, jog: 0, sit: 0 };
    this.walkSpeed = (meta.walk?.speed || 1.35) * ratio; this.jogSpeed = (meta.jog?.speed || 2.3) * ratio;
    this.blob.scale.setScalar(this.kind === "boy" || this.kind === "girl" ? 0.75 : 0.95);
  }
  // fallback when a model cannot load: a soft capsule figure
  _loadSimple() {
    this._clear(); this.real = false;
    const h = KIND_H[this.kind] || 1.7, m = new THREE.MeshStandardMaterial({ color: 0xe8dcc6, roughness: 0.8 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(h * 0.16, h * 0.55, 4, 12), m); body.position.y = h * 0.45; body.castShadow = this.shadows;
    const head = new THREE.Mesh(new THREE.SphereGeometry(h * 0.075, 16, 12), new THREE.MeshStandardMaterial({ color: 0x8a5a3c, roughness: 0.7 })); head.position.y = h * 0.92; head.castShadow = this.shadows;
    this.model.add(body, head); this.simple = true;
  }
  setLabel(name, color) {
    if (this.label) { this.root.remove(this.label); this.label.material.map.dispose(); this.label = null; }
    if (!name) return;
    this.label = makeLabel(name, color); this.label.position.y = this.height + 0.32; this.root.add(this.label);
  }
  setHeightScale(h) { this.spec.h = h; this.model.scale.setScalar(h); if (this.label) this.label.position.y = this.height + 0.3; }
  emote(name) {
    if (this.sitting && name !== "sit") return;
    if (this.real && this.actions?.[name]) { const a = this.actions[name]; a.reset(); a.setEffectiveWeight(1); a.fadeIn(0.3); a.play(); this.emoting = name; this.emoteT = a.getClip().duration; }
    else if (!this.real) { this.emoting = name; this.emoteT = 2.2; }
  }
  // per-frame: speed in m/s, turnRate rad/s, accel m/s²
  // work: 0..1 weight of a procedural bend-and-swing layer used for digging, picking up and carrying
  update(dt, { speed = 0, turnRate = 0, accel = 0, sitting = false, lookAt = null, work = 0 } = {}) {
    if (!this.ready) return;
    this.breath += dt * 1.6; this.sitting = sitting;
    this.lean += (THREE.MathUtils.clamp(accel * 0.02 + speed * 0.025, -0.1, 0.14) - this.lean) * (1 - Math.exp(-dt * 6));
    this.bank += (THREE.MathUtils.clamp(-turnRate * speed * 0.03, -0.14, 0.14) - this.bank) * (1 - Math.exp(-dt * 6));
    if (this.emoting) { this.emoteT -= dt; if (this.emoteT <= 0 || speed > 0.3) { if (this.real && this.actions?.[this.emoting]) this.actions[this.emoting].fadeOut(0.35); this.emoting = null; } }
    this.workW = (this.workW || 0) + (work - (this.workW || 0)) * (1 - Math.exp(-dt * 10)); this.workT = (this.workT || 0) + dt;
    this.holdW = (this.holdW || 0) + ((this.carryW || 0) * (1 - Math.min(1, work)) - (this.holdW || 0)) * (1 - Math.exp(-dt * 8));
    if (this.real) { this._updateReal(dt, speed, sitting, lookAt); if (this.holdW > 0.01) this._hold(); if (this.workW > 0.01) this._work(); }
    else if (this.simple) { this.phase += dt * speed * 4; this.model.position.y = Math.abs(Math.sin(this.phase)) * 0.04 * Math.min(1, speed); }
    this.gear?.update();
  }
  // world position of a hand (the palm, a little past the wrist bone)
  hand(side, out = new THREE.Vector3()) {
    const b = this.bones?.[`Bip01_${side}_Hand`];
    if (b) { b.getWorldPosition(out); const f = this.bones[`Bip01_${side}_Forearm`]; if (f) { const fw = f.getWorldPosition(tmpV2); out.addScaledVector(out.clone().sub(fw).normalize(), 0.07); } return out; }
    return this.root.localToWorld(out.set(side === "L" ? 0.24 : -0.24, this.height * 0.45, 0.04));
  }
  // top of the head (a load carried on the head rests here)
  headTop(out = new THREE.Vector3()) {
    const b = this.bones?.Bip01_Head;
    if (b) { b.getWorldPosition(out); out.y += this.kind === "boy" || this.kind === "girl" ? 0.13 : 0.16; if (this.info?.accessory === "imma") out.y += 0.08; return out; }
    return this.root.localToWorld(out.set(0, this.height + 0.02, 0));
  }
  // both forearms forward, hugging a load against the belly
  _hold() {
    const b = this.bones, w = this.holdW;
    const fwd = tmpV.set(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y)), right = new THREE.Vector3(fwd.z, 0, -fwd.x);
    this.model.updateMatrixWorld(true);
    worldRotate(b.Bip01_L_UpperArm, right, -0.35 * w); worldRotate(b.Bip01_R_UpperArm, right, -0.35 * w);
    worldRotate(b.Bip01_L_UpperArm, fwd, -0.12 * w); worldRotate(b.Bip01_R_UpperArm, fwd, 0.12 * w);
    worldRotate(b.Bip01_L_Forearm, right, -1.15 * w); worldRotate(b.Bip01_R_Forearm, right, -1.15 * w);
  }
  _updateReal(dt, speed, sitting, lookAt) {
    const A = this.actions, ws = this.walkSpeed, js = this.jogSpeed;
    let wIdle = 0, wWalk = 0, wJog = 0, wSit = sitting ? 1 : 0;
    if (!sitting) {
      if (speed < 0.08) wIdle = 1;
      else if (speed < ws) { const t = THREE.MathUtils.smoothstep(speed, 0.08, ws * 0.7); wIdle = 1 - t; wWalk = t; }
      else { const t = THREE.MathUtils.clamp((speed - ws) / (js - ws), 0, 1); wWalk = 1 - t; wJog = t; }
    }
    const k = 1 - Math.exp(-dt * 8), W = this.w;
    W.idle += (wIdle - W.idle) * k; W.walk += (wWalk - W.walk) * k; W.jog += (wJog - W.jog) * k; W.sit += (wSit - W.sit) * (1 - Math.exp(-dt * 5));
    const emoteW = this.emoting && A[this.emoting] ? A[this.emoting].getEffectiveWeight() : 0;
    const base = 1 - Math.min(1, emoteW);
    A.idle?.setEffectiveWeight(W.idle * base); A.walk?.setEffectiveWeight(W.walk); A.jog?.setEffectiveWeight(W.jog); A.sit?.setEffectiveWeight(W.sit);
    A.look?.setEffectiveWeight(0);
    // speed-matched cadence: feet do not slide
    if (A.walk) A.walk.timeScale = speed > 0.08 ? THREE.MathUtils.clamp(speed / ws, 0.55, 1.5) : 1;
    if (A.jog) A.jog.timeScale = speed > ws ? THREE.MathUtils.clamp(speed / js, 0.7, 1.4) : 1;
    if (A.walk && A.jog && W.walk > 0.05 && W.jog > 0.05) A.jog.time = (A.walk.time / A.walk.getClip().duration) * A.jog.getClip().duration;
    this.mixer.update(dt);
    // procedural layers on top of the mocap: lean into acceleration, bank into turns, look at the nearest painting
    const b = this.bones;
    const fwd = tmpV.set(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
    const right = new THREE.Vector3(fwd.z, 0, -fwd.x);
    this.root.updateMatrixWorld(true);
    worldRotate(b.Bip01_Spine1, right, this.lean * 0.6);
    worldRotate(b.Bip01_Spine1, fwd, this.bank);
    const want = lookAt && !sitting ? 1 : 0; this.lookW += (want - this.lookW) * (1 - Math.exp(-dt * 3));
    if (lookAt) this._lastLook = lookAt;
    if (this.lookW > 0.01 && this._lastLook && b.Bip01_Head) {
      const head = b.Bip01_Head.getWorldPosition(new THREE.Vector3());
      const d = this._lastLook.clone().sub(head); const yawTo = Math.atan2(d.x, d.z) - this.root.rotation.y; const yw = Math.atan2(Math.sin(yawTo), Math.cos(yawTo));
      const yawC = THREE.MathUtils.clamp(yw, -1.0, 1.0) * this.lookW; const pitch = THREE.MathUtils.clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.4, 0.35) * this.lookW;
      worldRotate(b.Bip01_Neck, UP, yawC * 0.4); worldRotate(b.Bip01_Head, UP, yawC * 0.6);
      const r2 = new THREE.Vector3(Math.cos(this.root.rotation.y + yawC), 0, -Math.sin(this.root.rotation.y + yawC));
      worldRotate(b.Bip01_Head, r2, -pitch * 0.8);
    }
  }
  _work() {
    const b = this.bones, w = this.workW, sw = Math.sin(this.workT * 7.5);
    const fwd = tmpV.set(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y)), right = new THREE.Vector3(fwd.z, 0, -fwd.x);
    worldRotate(b.Bip01_Spine1, right, w * (0.55 + 0.22 * sw));
    worldRotate(b.Bip01_Spine2 || b.Bip01_Spine1, right, w * 0.2);
    worldRotate(b.Bip01_L_UpperArm, right, -w * (0.9 + 0.35 * sw)); worldRotate(b.Bip01_R_UpperArm, right, -w * (0.9 + 0.35 * sw));
    worldRotate(b.Bip01_Head, right, -w * 0.25);
  }
  dispose() { this.gear?.dispose(); this._clear(); if (this.label) this.label.material.map.dispose(); this.root.parent?.remove(this.root); }
}
