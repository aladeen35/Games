// المؤثرات: جسيمات في استدعاء رسم واحد، ودرع وثلج وخطوط سرعة.
import { THREE, damp } from './kit.js';

const MAX = 700;
const _c = new THREE.Color();

export class Particles {
  constructor(scene) {
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(MAX * 3); this.col = new Float32Array(MAX * 4); this.meta = new Float32Array(MAX * 2);
    this.vel = new Float32Array(MAX * 3); this.life = new Float32Array(MAX); this.max = new Float32Array(MAX); this.grav = new Float32Array(MAX); this.size = new Float32Array(MAX); this.spin = new Float32Array(MAX);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('tint', new THREE.BufferAttribute(this.col, 4)); g.setAttribute('meta', new THREE.BufferAttribute(this.meta, 2));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, toneMapped: false, uniforms: { px: { value: 400 } },
      vertexShader: 'attribute vec4 tint; attribute vec2 meta; uniform float px; varying vec4 vT; varying float vK; varying float vA; void main(){ vT = tint; vK = floor(meta.y); vA = fract(meta.y) * 6.2831; vec4 v = modelViewMatrix * vec4(position,1.0); gl_PointSize = clamp(meta.x * px / -v.z, 0.0, 90.0); gl_Position = projectionMatrix * v; }',
      fragmentShader: `varying vec4 vT; varying float vK; varying float vA; void main(){ vec2 p = gl_PointCoord - 0.5; float a;
        if (vK < 0.5) a = smoothstep(0.5, 0.1, length(p));
        else if (vK < 1.5) { float c = cos(vA), s = sin(vA); p = mat2(c,-s,s,c) * p; p.y /= max(0.25, abs(sin(vA*1.7))); a = step(max(abs(p.x)*1.7, abs(p.y)), 0.36); }
        else { float r = length(p); float star = max(0.0, 1.0 - 9.0 * abs(p.x) * abs(p.y) * 22.0) * smoothstep(0.5, 0.0, r); a = star; }
        if (a < 0.02) discard; gl_FragColor = vec4(vT.rgb, vT.a * a); \n#include <colorspace_fragment>\n}`,
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 5;
    scene.add(this.points); this.i = 0; this.scale = 1;
  }

  /** kind: 0 دخان، 1 قصاصة، 2 نجمة */
  emit(x, y, z, { n = 1, color = '#ffffff', kind = 0, speed = 1, up = 1, spread = 0.2, size = 0.3, life = 0.8, gravity = 2, alpha = 0.9, vx = 0 } = {}) {
    n = Math.max(1, Math.round(n * this.scale));
    for (let k = 0; k < n; k++) {
      const i = this.i; this.i = (i + 1) % MAX;
      const a = Math.random() * Math.PI * 2; const s = Math.random() * speed;
      this.pos[i * 3] = x + (Math.random() - 0.5) * spread; this.pos[i * 3 + 1] = y + (Math.random() - 0.5) * spread; this.pos[i * 3 + 2] = z + (Math.random() - 0.5) * spread;
      this.vel[i * 3] = Math.cos(a) * s + vx; this.vel[i * 3 + 1] = up * (0.4 + Math.random() * 0.6); this.vel[i * 3 + 2] = Math.sin(a) * s;
      _c.set(Array.isArray(color) ? color[Math.floor(Math.random() * color.length)] : color);
      this.col[i * 4] = _c.r; this.col[i * 4 + 1] = _c.g; this.col[i * 4 + 2] = _c.b; this.col[i * 4 + 3] = alpha; this.spin[i] = Math.random();
      this.life[i] = this.max[i] = life * (0.6 + Math.random() * 0.6); this.grav[i] = gravity; this.size[i] = size * (0.6 + Math.random() * 0.7); this.meta[i * 2 + 1] = kind;
      this.max[i] = this.life[i]; this.col[i * 4 + 3] = alpha;
    }
  }

  update(dt, height, fov) {
    this.mat.uniforms.px.value = height / (2 * Math.tan((fov * Math.PI) / 360));
    for (let i = 0; i < MAX; i++) {
      if (this.life[i] <= 0) { this.meta[i * 2] = 0; continue; }
      this.life[i] -= dt; const t = Math.max(0, this.life[i] / this.max[i]); const kind = Math.floor(this.meta[i * 2 + 1]);
      this.vel[i * 3 + 1] -= this.grav[i] * dt; const drag = Math.exp(-dt * (kind === 1 ? 1.6 : 2.2));
      this.vel[i * 3] *= drag; this.vel[i * 3 + 2] *= drag; if (kind === 1) this.vel[i * 3 + 1] = Math.max(this.vel[i * 3 + 1], -2.2);
      for (let k = 0; k < 3; k++) this.pos[i * 3 + k] += this.vel[i * 3 + k] * dt;
      if (this.pos[i * 3 + 1] < 0.05) { this.pos[i * 3 + 1] = 0.05; this.vel[i * 3 + 1] = 0; }
      this.meta[i * 2] = this.size[i] * (kind === 0 ? 1 + (1 - t) * 1.6 : 1);
      this.meta[i * 2 + 1] = kind + ((this.spin[i] + (1 - t) * 2) % 0.999);
      if (t < 0.45) this.col[i * 4 + 3] *= Math.exp(-dt * 6);
    }
    const a = this.points.geometry.attributes; a.position.needsUpdate = a.tint.needsUpdate = a.meta.needsUpdate = true;
  }

  dispose() { this.points.removeFromParent(); this.points.geometry.dispose(); this.mat.dispose(); }
}

/** فقاعة الدرع حول اللاعب. */
export function makeShield() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { t: { value: 0 }, k: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 v = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-v.xyz); vP = position; gl_Position = projectionMatrix * v; }',
    fragmentShader: 'uniform float t,k; varying vec3 vN,vV,vP; void main(){ float f = pow(1.0 - abs(dot(vN,vV)), 2.2); float hex = 0.5 + 0.5 * sin(vP.y * 16.0 - t * 5.0); vec3 c = mix(vec3(0.25,0.95,0.75), vec3(1.0,0.95,0.6), hex * 0.35); gl_FragColor = vec4(c, (f * 0.9 + 0.07 + hex * 0.05) * k); \n#include <colorspace_fragment>\n}' });
  const o = new THREE.Mesh(new THREE.SphereGeometry(1.28, 28, 20), m); o.scale.set(0.92, 1.05, 0.92); o.renderOrder = 6; o.visible = false;
  return o;
}

export function makeIce() {
  const o = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), new THREE.MeshPhongMaterial({ color: '#a9e6ff', transparent: true, opacity: 0.5, shininess: 140, specular: '#ffffff', flatShading: true, depthWrite: false }));
  o.scale.set(0.82, 1.12, 0.74); o.renderOrder = 6; o.visible = false; return o;
}

/** خطوط سرعة تمر بجانب الكاميرا. */
export class SpeedLines {
  constructor(scene) {
    const n = 34; this.n = n; this.mat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.018, 0.018), this.mat, n); this.mesh.frustumCulled = false; scene.add(this.mesh);
    this.d = Array.from({ length: n }, () => ({ x: Math.random() * 26 - 15, y: 0.5 + Math.random() * 4.4, z: Math.random() * 9 - 6.5, l: 1.4 + Math.random() * 3 })); this.k = 0; this.m = new THREE.Matrix4();
  }

  update(dt, x, target, speed) {
    this.k = damp(this.k, target, 6, dt); this.mat.opacity = this.k * 0.5; this.mesh.visible = this.k > 0.02; if (!this.mesh.visible) return;
    this.d.forEach((q, i) => { q.x += dt * (10 + speed * 1.7); if (q.x > 11) { q.x = -15; q.y = 0.5 + Math.random() * 4.4; q.z = Math.random() * 9 - 6.5; } this.m.makeScale(q.l, 1, 1); this.m.setPosition(x + q.x, q.y, q.z); this.mesh.setMatrixAt(i, this.m); });
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() { this.mesh.removeFromParent(); this.mesh.geometry.dispose(); this.mat.dispose(); }
}
