// Input (joystick, keys, drag to look, pinch/wheel to zoom), the walking controller and the follow camera.
import * as THREE from "three";
import { height, COLLIDERS, BOUNDS, POND } from "./world.js";

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export class Input {
  constructor(canvas, joy, act) {
    this.joyV = new THREE.Vector2(); this.keys = new Set(); this.look = { dx: 0, dy: 0, zoom: 0 }; this.action = false; this.actionTap = false; this.enabled = true;
    const knob = joy.querySelector("i"); let joyId = null;
    const moveJoy = e => {
      const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const m = Math.hypot(dx, dy), M = r.width * 0.32; if (m > M) { dx *= M / m; dy *= M / m; }
      knob.style.transform = `translate(${dx}px,${dy}px)`; this.joyV.set(dx / M, dy / M);
    };
    joy.addEventListener("pointerdown", e => { joyId = e.pointerId; joy.setPointerCapture(e.pointerId); joy.classList.add("on"); moveJoy(e); e.preventDefault(); });
    joy.addEventListener("pointermove", e => { if (e.pointerId === joyId) moveJoy(e); });
    const endJoy = e => { if (e.pointerId !== joyId) return; joyId = null; this.joyV.set(0, 0); knob.style.transform = ""; joy.classList.remove("on"); };
    joy.addEventListener("pointerup", endJoy); joy.addEventListener("pointercancel", endJoy);
    // action button: hold to repeat (digging), tap for the rest
    act.addEventListener("pointerdown", e => { this.action = true; this.actionTap = true; act.setPointerCapture(e.pointerId); e.preventDefault(); });
    const endAct = () => { this.action = false; }; act.addEventListener("pointerup", endAct); act.addEventListener("pointercancel", endAct);
    // look around: drag anywhere on the canvas; two fingers pinch to zoom
    const pts = new Map(); let pinch = 0;
    canvas.addEventListener("pointerdown", e => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.setPointerCapture(e.pointerId); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); } });
    canvas.addEventListener("pointermove", e => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 1) { this.look.dx += e.clientX - p.x; this.look.dy += e.clientY - p.y; }
      p.x = e.clientX; p.y = e.clientY;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) this.look.zoom += (pinch - d) * 0.006; pinch = d; }
    });
    const up = e => { pts.delete(e.pointerId); pinch = 0; };
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("wheel", e => { this.look.zoom += Math.sign(e.deltaY) * 0.12; e.preventDefault(); }, { passive: false });
    addEventListener("keydown", e => {
      if (e.target.closest?.("input,textarea,button,select")) return;
      const k = e.key.toLowerCase(); this.keys.add(k);
      if (k === " " || k === "e" || k === "enter") { if (!this.action) this.actionTap = true; this.action = true; e.preventDefault(); }
    });
    addEventListener("keyup", e => { const k = e.key.toLowerCase(); this.keys.delete(k); if (k === " " || k === "e" || k === "enter") this.action = false; });
    addEventListener("blur", () => { this.keys.clear(); this.joyV.set(0, 0); this.action = false; });
  }
  move() {
    let x = this.joyV.x, y = this.joyV.y; const K = this.keys;
    if (K.has("w") || K.has("arrowup")) y = -1; if (K.has("s") || K.has("arrowdown")) y = 1;
    if (K.has("a") || K.has("arrowleft")) x = -1; if (K.has("d") || K.has("arrowright")) x = 1;
    if (!this.enabled) x = y = 0;
    return [x, y, K.has("shift")];
  }
  takeTap() { const t = this.actionTap; this.actionTap = false; return t; }
}

// push a circle at (x, z) radius r out of the solid circles, the deep pond and the edge of the play area
export function collide(ox, oz, nx, nz, r = 0.32) {
  for (const c of COLLIDERS) {
    const dx = nx - c.x, dz = nz - c.z, rr = c.r + r, d2 = dx * dx + dz * dz;
    if (d2 < rr * rr) { const d = Math.sqrt(d2) || 1e-4; nx = c.x + dx / d * rr; nz = c.z + dz / d * rr; }
  }
  const deep = (x, z) => height(x, z) < POND.y - 0.45;
  if (deep(nx, nz)) { if (!deep(nx, oz)) nz = oz; else if (!deep(ox, nz)) nx = ox; else { nx = ox; nz = oz; } }
  const bx = nx - BOUNDS.x, bz = nz - BOUNDS.z, bd = Math.hypot(bx, bz);
  if (bd > BOUNDS.r) { nx = BOUNDS.x + bx / bd * BOUNDS.r; nz = BOUNDS.z + bz / bd * BOUNDS.r; }
  return [nx, nz];
}

export class Player {
  constructor(avatar, camera) {
    this.av = avatar; this.cam = camera;
    this.x = 0; this.z = 0; this.yaw = 0; this.vx = 0; this.vz = 0; this.sp = 0; this.work = 0; this.workT = 0; this.carry = 0;
    this.camYaw = 0; this.camYawT = 0; this.pitch = 0.32; this.pitchT = 0.32; this.zoom = 1; this.zoomT = 1; this.intro = 0;
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3(); this.tgt = new THREE.Vector3(); this.want = new THREE.Vector3();
    this.face = null;
  }
  place(x, z, yaw = 0) {
    this.x = x; this.z = z; this.yaw = yaw; this.camYaw = this.camYawT = yaw + Math.PI; this.vx = this.vz = 0;
    this.av.root.position.set(x, height(x, z), z); this.av.root.rotation.y = yaw;
  }
  // a short burst of work animation (dig, pick up, place)
  doWork(sec = 0.6) { this.workT = Math.max(this.workT, sec); }
  step(dt, input) {
    const [jx, jy, run] = input.move();
    // camera controls
    const L = input.look;
    if (L.dx || L.dy) { this.camYawT -= L.dx * 0.006; this.pitchT = THREE.MathUtils.clamp(this.pitchT + L.dy * 0.004, -0.05, 1.1); L.dx = L.dy = 0; }
    if (L.zoom) { this.zoomT = THREE.MathUtils.clamp(this.zoomT + L.zoom, 0.55, 2.2); L.zoom = 0; }
    const cs = 1 - Math.exp(-dt * 10); this.camYaw += (this.camYawT - this.camYaw) * cs; this.pitch += (this.pitchT - this.pitch) * cs; this.zoom += (this.zoomT - this.zoom) * cs;
    // walking: input is relative to the camera
    let mag = Math.min(1, Math.hypot(jx, jy)); if (mag < 0.1) mag = 0;
    if (this.workT > 0) { this.workT -= dt; mag = 0; }
    const s = Math.sin(this.camYaw), c = Math.cos(this.camYaw); let dx = 0, dz = 0;
    if (mag) { dx = -s * (-jy) + c * jx; dz = -c * (-jy) - s * jx; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; }
    const kid = this.av.kind === "boy" || this.av.kind === "girl";
    const top = (kid ? 2.2 : 2.6) * (run || mag > 0.92 ? 1.25 : 1) * (this.carry ? 0.72 : 1);
    const tv = top * Math.pow(mag, 1.2), k = mag ? 5 : 8, a = 1 - Math.exp(-dt * k);
    const pvx = this.vx, pvz = this.vz;
    this.vx += (dx * tv - this.vx) * a; this.vz += (dz * tv - this.vz) * a;
    const ox = this.x, oz = this.z;
    [this.x, this.z] = collide(ox, oz, ox + this.vx * dt, oz + this.vz * dt, kid ? 0.26 : 0.32);
    if (dt > 0) { this.vx = (this.x - ox) / dt; this.vz = (this.z - oz) / dt; }
    this.sp = Math.hypot(this.vx, this.vz);
    const prevYaw = this.yaw;
    if (this.face && this.workT > 0) { const want = Math.atan2(this.face.x - this.x, this.face.z - this.z); let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-dt * 10)); }
    else if (mag || this.sp > 0.15) { const want = mag ? Math.atan2(dx, dz) : Math.atan2(this.vx, this.vz); let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-dt * (6 + this.sp * 2))); }
    const turnRate = Math.atan2(Math.sin(this.yaw - prevYaw), Math.cos(this.yaw - prevYaw)) / Math.max(dt, 1e-3);
    const accel = ((this.vx - pvx) * Math.sin(this.yaw) + (this.vz - pvz) * Math.cos(this.yaw)) / Math.max(dt, 1e-3);
    const y = height(this.x, this.z);
    this.av.root.position.set(this.x, y, this.z); this.av.root.rotation.y = this.yaw;
    this.av.update(dt, { speed: this.sp, turnRate, accel, work: this.workT > 0 ? 1 : 0 });
    // camera drifts behind the walker when moving forward
    if (mag && jy < -0.3) { let d = (this.yaw + Math.PI) - this.camYawT; d = Math.atan2(Math.sin(d), Math.cos(d)); this.camYawT += d * (1 - Math.exp(-dt * 1.2 * this.sp / top)); }
    this.updateCamera(dt, y);
    return { moving: this.sp > 0.2 };
  }
  updateCamera(dt, y) {
    const H = this.av.height, portrait = innerWidth / innerHeight < 0.8;
    const dist = (portrait ? 5.6 : 5.0) * this.zoom;
    this.tgt.set(this.x, y + H * 0.85 + 0.25 * this.zoom, this.z);
    const cp = Math.cos(this.pitch), ux = Math.sin(this.camYaw) * cp, uz = Math.cos(this.camYaw) * cp, uy = Math.sin(this.pitch);
    // shorten the boom when it would pass through a hut, a palm trunk or a dune
    let f = 1;
    for (const c of COLLIDERS) {
      if (c.palm || c.r < 0.3) continue;
      const ex = this.x - c.x, ez = this.z - c.z, hx = Math.sin(this.camYaw), hz = Math.cos(this.camYaw);
      const b = ex * hx + ez * hz, cc = ex * ex + ez * ez - (c.r + 0.25) ** 2, disc = b * b - cc;
      if (cc > 0 && disc > 0) { const sHit = -b - Math.sqrt(disc), t = sHit / Math.max(cp, 0.2); if (sHit > 0 && t / dist < f) f = Math.max(0.25, t / dist - 0.04); }
    }
    for (let i = 1; i <= 6; i++) { const t = i / 6 * dist * f, px = this.tgt.x + ux * t, pz = this.tgt.z + uz * t; if (height(px, pz) + 0.35 > this.tgt.y + uy * t) { f = Math.max(0.25, (i - 1) / 6 * f); break; } }
    this.want.set(this.tgt.x + ux * dist * f, this.tgt.y + uy * dist * f, this.tgt.z + uz * dist * f);
    this.want.y = Math.max(this.want.y, height(this.want.x, this.want.z) + 0.35);
    if (this.intro > 0) {
      this.intro -= dt; const e = 1 - Math.max(0, this.intro / 3); const k2 = e * e * (3 - 2 * e);
      this.camPos.lerp(this.want, 0.015 + k2 * 0.2); this.camLook.lerp(this.tgt, 0.03 + k2 * 0.25);
    } else {
      const kk = reduceMotion() ? 1 : 1 - Math.exp(-dt * 9); this.camPos.lerp(this.want, kk); this.camLook.lerp(this.tgt, reduceMotion() ? 1 : 1 - Math.exp(-dt * 12));
    }
    this.cam.position.copy(this.camPos); this.cam.lookAt(this.camLook);
  }
}

// another player: follows the received positions smoothly and animates from its own movement
export class Remote {
  constructor(avatar) { this.av = avatar; this.x = null; this.z = 0; this.yaw = 0; this.tx = 0; this.tz = 0; this.tyaw = 0; this.sp = 0; this.work = 0; this.seen = performance.now(); }
  target(x, z, yaw, work) { if (this.x === null) { this.x = x; this.z = z; this.yaw = yaw; } this.tx = x; this.tz = z; this.tyaw = yaw; this.work = work; this.seen = performance.now(); }
  step(dt) {
    if (this.x === null) return;
    const ox = this.x, oz = this.z, k = 1 - Math.exp(-dt * 8);
    const far = Math.hypot(this.tx - this.x, this.tz - this.z) > 12;
    this.x = far ? this.tx : this.x + (this.tx - this.x) * k; this.z = far ? this.tz : this.z + (this.tz - this.z) * k;
    let d = this.tyaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); const py = this.yaw; this.yaw += d * (1 - Math.exp(-dt * 8));
    const sp = Math.hypot(this.x - ox, this.z - oz) / Math.max(dt, 1e-3); this.sp += (sp - this.sp) * (1 - Math.exp(-dt * 6));
    this.av.root.position.set(this.x, height(this.x, this.z), this.z); this.av.root.rotation.y = this.yaw;
    this.av.update(dt, { speed: this.sp < 0.1 ? 0 : this.sp, turnRate: (this.yaw - py) / Math.max(dt, 1e-3), work: this.work });
  }
}
