/* TRAIN3D: the 3D view of Atbara Train (three.js through js/three-lib.js).
   The game logic in train.js stays in metres (x across, y up, z forward); here z maps to -Z.
   Everything is modelled in code with painted canvas textures; any GLB named in MODELS that
   exists under img/train/ replaces the built-in model of the same name (art arrives later). */
(function () {
  'use strict';
  if (!window.T3) return;
  const { THREE, GLTFLoader, RoomEnvironment, BufferGeometryUtils } = window.T3;
  const R = {}; // public API
  let renderer, scene, camera, sun, hemi, lantern, pmrem;
  let A = null; // the api object passed by train.js each frame
  const TAU = Math.PI * 2;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ============================================================ textures */
  function canvasTex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function rndr(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function noise(g, w, h, base, cols, n, rmax, seed) {
    g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rndr(seed || 7);
    for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; const s = 1 + r() * rmax; g.beginPath(); g.arc(r() * w, r() * h, s, 0, TAU); g.fill(); }
  }
  const TEX = {};
  function makeTextures() {
    TEX.earth = canvasTex(256, 256, (g, w, h) => noise(g, w, h, '#C46A3E', ['#B85E34', '#D07A48', '#A8552E', '#D88A58', '#9C4E2A'], 1400, 3, 3), true);
    TEX.sand = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, '#E0A060', ['#D89452', '#E8B070', '#CC8848', '#F0C080'], 1200, 2.5, 5); g.strokeStyle = 'rgba(160,90,40,.25)'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, i * 32 + Math.sin(x / 20 + i) * 5); g.stroke(); } }, true);
    TEX.gravel = canvasTex(256, 256, (g, w, h) => noise(g, w, h, '#7E6A5C', ['#6A5850', '#8E7A6A', '#5A4A42', '#9A8878', '#72625A'], 2600, 2.2, 9), true);
    TEX.dark = canvasTex(256, 256, (g, w, h) => noise(g, w, h, '#2A2420', ['#322A24', '#221C18', '#3A302A'], 1600, 3, 11), true);
    TEX.factoryFloor = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, '#5A4A3C', ['#4E4034', '#665444', '#52463A'], 900, 3, 13); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, true);
    TEX.water = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2A88C4'); gr.addColorStop(1, '#1F6EA8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; const r = rndr(21); for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 3, x + 16, y); g.stroke(); } }, true);
    TEX.sleeper = canvasTex(128, 32, (g, w, h) => { g.fillStyle = '#5A3A26'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 4 + i * 5); g.bezierCurveTo(40, 2 + i * 5, 80, 7 + i * 5, w, 4 + i * 5); g.stroke(); } });
    TEX.crate = canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#A06A38'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#9A6234' : '#A8723E'; g.fillRect(0, i * 51, w, 50); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, i * 51 + 49, w, 3); }
      g.strokeStyle = '#6A4020'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26); g.beginPath(); g.moveTo(26, 26); g.lineTo(w - 26, h - 26); g.stroke();
      g.fillStyle = '#4A4A52'; [[0, 0], [w - 34, 0], [0, h - 34], [w - 34, h - 34]].forEach(([x, y]) => g.fillRect(x, y, 34, 34));
      g.fillStyle = '#C8C8D0'; [[17, 17], [w - 17, 17], [17, h - 17], [w - 17, h - 17]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 4, 0, TAU); g.fill(); });
    });
    TEX.gift = canvasTex(256, 256, (g, w, h) => { g.drawImage(TEX.crate.image, 0, 0); g.fillStyle = '#E2B33C'; g.fillRect(w / 2 - 18, 0, 36, h); g.fillRect(0, h / 2 - 18, w, 36); g.fillStyle = '#FFE58A'; g.beginPath(); g.arc(w / 2, h / 2, 30, 0, TAU); g.fill(); });
    TEX.hazard = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#F2C14E'; g.fillRect(0, 0, w, h); g.fillStyle = '#231A14'; for (let x = -64; x < w + 64; x += 64) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 32, h); g.lineTo(x + 64, 0); g.lineTo(x + 32, 0); g.fill(); } });
    TEX.stone = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#5E4E44'; g.fillRect(0, 0, w, h); const r = rndr(31); for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * -32; x < w; x += 64) { const k = 0.8 + r() * 0.4; g.fillStyle = `rgb(${110 * k | 0},${92 * k | 0},${80 * k | 0})`; g.fillRect(x + 2, y + 2, 60, 28); } }, true);
    TEX.brick = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#6A3A2A'; g.fillRect(0, 0, w, h); const r = rndr(41); for (let y = 0; y < h; y += 16) for (let x = (y / 16 % 2) * -16; x < w; x += 32) { const k = 0.8 + r() * 0.35; g.fillStyle = `rgb(${160 * k | 0},${80 * k | 0},${56 * k | 0})`; g.fillRect(x + 1, y + 1, 30, 14); } }, true);
    TEX.puff = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    TEX.glow = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(0.3, 'rgba(255,200,110,.5)'); gr.addColorStop(1, 'rgba(255,180,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    TEX.signalX = canvasTex(64, 64, (g) => { g.fillStyle = '#FF2A1E'; g.beginPath(); g.arc(32, 32, 30, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(18, 18); g.lineTo(46, 46); g.moveTo(46, 18); g.lineTo(18, 46); g.stroke(); });
    TEX.arrow = canvasTex(128, 128, (g) => { g.fillStyle = '#C9A23B'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#2B1A12'; g.beginPath(); g.moveTo(112, 64); g.lineTo(60, 20); g.lineTo(60, 46); g.lineTo(16, 46); g.lineTo(16, 82); g.lineTo(60, 82); g.lineTo(60, 108); g.fill(); g.strokeStyle = '#7A5A1E'; g.lineWidth = 8; g.strokeRect(4, 4, 120, 120); });
    TEX.dot = canvasTex(128, 128, (g) => { g.fillStyle = '#C9A23B'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#2B1A12'; g.beginPath(); g.arc(64, 64, 30, 0, TAU); g.fill(); });
    TEX.ramp = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#9A7A4E'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 24) { g.fillStyle = 'rgba(60,40,20,.5)'; g.fillRect(0, y, w, 4); } g.fillStyle = '#F2C14E'; g.fillRect(0, 0, 12, h); g.fillRect(w - 12, 0, 12, h); });
    TEX.platform = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#C9B08A'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2C14E'; g.fillRect(0, 0, w, 8); g.strokeStyle = 'rgba(0,0,0,.15)'; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 8); g.lineTo(x, h); g.stroke(); } }, true);
  }
  // wagon sides: planks, metal bands and rivets in the wagon's colour
  const sideTex = {};
  function wagonTex(col, kind) {
    const k = kind + col;
    if (sideTex[k]) return sideTex[k];
    sideTex[k] = canvasTex(512, 256, (g, w, h) => {
      g.fillStyle = col; g.fillRect(0, 0, w, h);
      if (kind === 'plank') { for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 0, 3, h); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 3, 0, 6, h); } }
      if (kind === 'metal') { for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 0, 4, h); } }
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 22, w, 22);
      g.fillStyle = 'rgba(255,255,255,.4)'; for (let x = 12; x < w; x += 32) { g.beginPath(); g.arc(x, 11, 3, 0, TAU); g.arc(x, h - 11, 3, 0, TAU); g.fill(); }
      const r = rndr(col.length * 97); g.fillStyle = 'rgba(80,40,20,.18)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(r() * w, h - r() * 70, 10 + r() * 30, 4 + r() * 10, 0, 0, TAU); g.fill(); }
      if (kind === 'plank') { g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 6; g.strokeRect(w * 0.38, 36, w * 0.24, h - 72); g.beginPath(); g.moveTo(w * 0.38, 36); g.lineTo(w * 0.62, h - 36); g.stroke(); }
    });
    return sideTex[k];
  }

  /* ============================================================ materials */
  const M = {};
  function std(o) { return new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.8, metalness: 0 }, o)); }
  function makeMaterials() {
    M.dark = std({ color: 0x23201f, roughness: 0.7, metalness: 0.4 });
    M.iron = std({ color: 0x4a4a52, roughness: 0.5, metalness: 0.7 });
    M.rust = std({ color: 0x7a4a30, roughness: 0.85, metalness: 0.3 });
    M.rail = std({ color: 0xc8d0d8, roughness: 0.25, metalness: 0.9 });
    M.sleeper = std({ map: TEX.sleeper });
    M.gravel = std({ map: TEX.gravel });
    M.crate = std({ map: TEX.crate }); M.gift = std({ map: TEX.gift, emissive: 0x3a2a00, emissiveIntensity: 0.4 });
    M.hazard = std({ map: TEX.hazard });
    M.wood = std({ color: 0x8a5a34 });
    M.gold = std({ color: 0xf2c14e, metalness: 1, roughness: 0.28 });
    M.goldDark = std({ color: 0xb08a2e, metalness: 1, roughness: 0.35 });
    M.red = std({ color: 0xd8483b, roughness: 0.5 });
    M.redGlow = std({ color: 0xff3b2e, emissive: 0xff2010, emissiveIntensity: 2.2 });
    M.greenGlow = std({ color: 0x5cff6a, emissive: 0x30ff40, emissiveIntensity: 2 });
    M.lampGlow = std({ color: 0xffe08a, emissive: 0xffc860, emissiveIntensity: 2.5 });
    M.cyanGlow = std({ color: 0x7cf2ff, emissive: 0x40e0ff, emissiveIntensity: 2.5 });
    M.signalX = std({ map: TEX.signalX, emissive: 0xffffff, emissiveMap: TEX.signalX, emissiveIntensity: 1.6 });
    M.arrowPlate = std({ map: TEX.arrow, emissive: 0x403000, emissiveIntensity: 0.5 });
    M.dotPlate = std({ map: TEX.dot });
    M.ramp = std({ map: TEX.ramp });
    M.stone = std({ map: TEX.stone }); M.brick = std({ map: TEX.brick });
    M.white = std({ color: 0xf4efe4 }); M.cream = std({ color: 0xc9b08a });
    M.leaf = std({ color: 0x6a8a40, roughness: 0.9 }); M.leaf2 = std({ color: 0x86a64e, roughness: 0.9 }); M.flower = std({ color: 0xf2c14e, emissive: 0x403000 });
    M.trunk = std({ color: 0x5a3a26 });
    M.rock = std({ color: 0xa25c38, roughness: 0.95, flatShading: true });
    M.dune = std({ color: 0xe0a05a, roughness: 1 });
    M.steel = std({ color: 0x5a6470, roughness: 0.5, metalness: 0.7 });
    M.fog = std({ color: 0x2e2a3a, roughness: 0.6, metalness: 0.3 });
    M.smoke = new THREE.SpriteMaterial({ map: TEX.puff, color: 0x3a3646, transparent: true, depthWrite: false, opacity: 0.8 });
    M.steam = new THREE.SpriteMaterial({ map: TEX.puff, color: 0xffffff, transparent: true, depthWrite: false, opacity: 0.7 });
    M.glow = new THREE.SpriteMaterial({ map: TEX.glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    M.water = std({ map: TEX.water, roughness: 0.15, metalness: 0.2 });
    M.pit = std({ color: 0x140c0a, roughness: 1 });
    M.bubble = new THREE.MeshStandardMaterial({ color: 0xbfffcf, transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0, emissive: 0x2a8a3e, emissiveIntensity: 0.3, depthWrite: false });
    M.platform = std({ map: TEX.platform });
    M.wagon = {};
    for (const [k, c, t] of [['brown', '#7A4A2E', 'plank'], ['red', '#A8392C', 'plank'], ['green', '#3E6B4A', 'plank'], ['blue', '#2F5A8A', 'metal'], ['shop', '#6A5A8A', 'metal'], ['fog', '#3A3446', 'metal']]) M.wagon[k] = std({ map: wagonTex(c, t), roughness: 0.75, metalness: t === 'metal' ? 0.3 : 0 });
    M.wagon.gold = std({ map: wagonTex('#C9A23B', 'metal'), metalness: 0.9, roughness: 0.3 });
    M.wagon.water = std({ color: 0x2e7fb8, roughness: 0.4, metalness: 0.5 });
    M.loco = std({ color: 0x23252e, roughness: 0.45, metalness: 0.6 });
  }

  /* ============================================================ geometry helpers */
  const G3 = {};
  function merge(parts) { // parts: [[geometry, material]] -> one mesh per material
    const by = new Map();
    for (const [g, m] of parts) { if (!by.has(m)) by.set(m, []); by.get(m).push(g.index ? g.toNonIndexed() : g); }
    const grp = new THREE.Group();
    for (const [m, gs] of by) {
      gs.forEach(g => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); });
      const mesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(gs), m); mesh.castShadow = true; mesh.receiveShadow = true; grp.add(mesh);
    }
    return grp;
  }
  const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x || 0, y || 0, z || 0);
  const cyl = (r1, r2, h, x, y, z, seg, rx, rz) => { const g = new THREE.CylinderGeometry(r1, r2, h, seg || 14); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); return g.translate(x || 0, y || 0, z || 0); };
  function gearShape(teeth, r1, r2, hole) {
    const s = new THREE.Shape();
    for (let i = 0; i < teeth * 2; i++) {
      const a0 = i / (teeth * 2) * TAU, a1 = (i + 1) / (teeth * 2) * TAU, r = i % 2 ? r1 : r2;
      const p0 = [Math.cos(a0) * r, Math.sin(a0) * r], p1 = [Math.cos(a1) * r, Math.sin(a1) * r];
      i ? s.lineTo(p0[0], p0[1]) : s.moveTo(p0[0], p0[1]); s.lineTo(p1[0], p1[1]);
    }
    if (hole) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, TAU, true); s.holes.push(h); }
    return s;
  }
  function gearGeo(scale) { const g = new THREE.ExtrudeGeometry(gearShape(10, 0.34, 0.44, 0.12), { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 1, curveSegments: 6 }); g.translate(0, 0, -0.05); g.scale(scale, scale, scale); g.computeVertexNormals(); return g; }
  function wedge(w, h, len) { // a ramp: rises from the near end (z=0) to h at the far end (z=-len)
    const x = w / 2, p = [[-x, 0, 0], [x, 0, 0], [x, h, -len], [-x, h, -len], [-x, 0, -len], [x, 0, -len]];
    const tri = [[0, 1, 2], [0, 2, 3], [1, 5, 2], [0, 3, 4], [3, 2, 5], [3, 5, 4], [0, 4, 5], [0, 5, 1]];
    const pos = [], uv = [];
    for (const t of tri) for (const i of t) { pos.push(...p[i]); uv.push((p[i][0] + x) / w, -p[i][2] / len); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
  }

  /* ============================================================ models (built once, cloned from pools) */
  const BUILD = {
    wagon(o) {
      const L = o.len, k = o.kind, parts = [];
      // underframe, bogies and wheels
      parts.push([box(1.7, 0.22, L - 0.3, 0, 0.5, -L / 2), M.dark]);
      for (const zz of [0.9, L - 0.9]) {
        parts.push([box(1.5, 0.25, 1.6, 0, 0.35, -zz), M.iron]);
        for (const dz of [-0.5, 0.5]) for (const sx of [-0.72, 0.72]) parts.push([cyl(0.33, 0.33, 0.12, sx, 0.33, -zz + dz, 16, 0, Math.PI / 2), M.dark]);
      }
      parts.push([box(0.5, 0.3, 0.35, 0, 0.62, 0.1), M.iron], [box(0.5, 0.3, 0.35, 0, 0.62, -L - 0.1), M.iron]); // couplers
      if (k === 'loco') {
        parts.push([cyl(0.78, 0.78, L * 0.62, 0, 1.55, -L * 0.33, 20, Math.PI / 2), M.loco]);
        parts.push([cyl(0.82, 0.82, 0.18, 0, 1.55, -0.05, 20, Math.PI / 2), M.iron]);
        parts.push([cyl(0.6, 0.6, 0.05, 0, 1.55, 0.06, 20, Math.PI / 2), M.dark]);
        parts.push([cyl(0.2, 0.26, 0.9, 0, 2.6, -0.9), M.loco], [cyl(0.3, 0.2, 0.2, 0, 3.05, -0.9), M.loco]);
        parts.push([box(1.95, 2.0, L * 0.34, 0, 1.6, -L * 0.83), M.loco], [box(2.1, 0.14, L * 0.4, 0, 2.66, -L * 0.83), M.dark]);
        parts.push([box(1.9, 0.35, 0.5, 0, 0.45, 0.2), M.red]); // cow-catcher
        parts.push([cyl(0.18, 0.18, 0.22, 0, 2.35, 0.02, 14, Math.PI / 2), M.lampGlow]);
        parts.push([box(1.98, 0.08, L * 0.62, 0, 0.82, -L * 0.33), M.red]);
        return merge(parts);
      }
      if (k === 'water') {
        parts.push([box(1.9, 0.18, L, 0, 0.7, -L / 2), M.dark]);
        parts.push([cyl(0.95, 0.95, L - 0.6, 0, 1.68, -L / 2, 24, Math.PI / 2), M.wagon.water]);
        parts.push([cyl(0.3, 0.3, 0.3, 0, 2.7, -L / 2), M.iron]);
        parts.push([box(2.0, 0.08, L - 0.6, 0, 2.58, -L / 2), M.iron]); // a walkway on top keeps the roof at the usual height
        return merge(parts);
      }
      const mat = M.wagon[k] || M.wagon.brown;
      parts.push([box(1.95, 1.98, L, 0, 1.6, -L / 2), mat]);
      parts.push([box(2.08, 0.14, L + 0.08, 0, 2.6, -L / 2), k === 'gold' ? M.goldDark : M.dark]);
      if (k === 'fog') parts.push([box(0.3, 0.16, 0.05, -0.55, 2.2, 0.02), M.redGlow], [box(0.3, 0.16, 0.05, 0.55, 2.2, 0.02), M.redGlow]);
      if (k === 'shop') parts.push([gearGeo(1.3).translate(0, 1.6, 0.06), M.gold]);
      return merge(parts);
    },
    ramp(o) { const m = new THREE.Mesh(wedge(1.95, 2.6, o.len), M.ramp); m.castShadow = m.receiveShadow = true; const g = new THREE.Group(); g.add(m); return g; },
    crate(o) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 1.1).translate(0, 0.5, -0.55), o.gift ? M.gift : M.crate); m.castShadow = m.receiveShadow = true; const g = new THREE.Group(); g.add(m); return g; },
    cart() {
      return merge([[box(1.6, 0.6, 2.2, 0, 0.6, -1.1), M.wagon.red], [box(1.4, 0.05, 2, 0, 0.92, -1.1), M.dark], [box(1.5, 0.12, 0.12, 0, 1.25, -0.4), M.iron], [box(0.1, 0.4, 0.1, -0.7, 1.05, -0.4), M.iron], [box(0.1, 0.4, 0.1, 0.7, 1.05, -0.4), M.iron],
        [cyl(0.22, 0.22, 0.1, -0.72, 0.22, -0.5, 12, 0, Math.PI / 2), M.dark], [cyl(0.22, 0.22, 0.1, 0.72, 0.22, -0.5, 12, 0, Math.PI / 2), M.dark], [cyl(0.22, 0.22, 0.1, -0.72, 0.22, -1.7, 12, 0, Math.PI / 2), M.dark], [cyl(0.22, 0.22, 0.1, 0.72, 0.22, -1.7, 12, 0, Math.PI / 2), M.dark],
        [box(0.25, 0.18, 0.05, -0.5, 0.7, 0.02), M.lampGlow], [box(0.25, 0.18, 0.05, 0.5, 0.7, 0.02), M.lampGlow]]);
    },
    barrier() {
      return merge([[box(0.14, 1.1, 0.14, -0.85, 0.55, 0), M.rust], [box(0.14, 1.1, 0.14, 0.85, 0.55, 0), M.rust], [box(0.4, 0.06, 0.4, -0.85, 0.03, 0), M.rust], [box(0.4, 0.06, 0.4, 0.85, 0.03, 0), M.rust],
        [box(1.8, 0.32, 0.08, 0, 0.88, 0), M.hazard], [box(1.7, 0.12, 0.08, 0, 0.5, 0), M.rust], [box(1.7, 0.12, 0.08, 0, 0.25, 0), M.rust]]);
    },
    wire() {
      const curve = new THREE.QuadraticBezierCurve3(V(-1.15, 1.55, 0), V(0, 1.2, 0), V(1.15, 1.55, 0));
      const parts = [[new THREE.TubeGeometry(curve, 16, 0.035, 6), M.dark], [box(0.1, 1.6, 0.1, -1.15, 0.8, 0), M.iron], [box(0.1, 1.6, 0.1, 1.15, 0.8, 0), M.iron]];
      for (const t of [0.25, 0.5, 0.75]) { const p = curve.getPoint(t); const f = new THREE.BufferGeometry().setFromPoints([V(p.x - 0.14, p.y, 0), V(p.x + 0.14, p.y, 0), V(p.x, p.y - 0.3, 0)]); f.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2)); f.computeVertexNormals(); parts.push([f, M.red]); }
      return merge(parts);
    },
    gate() {
      const parts = [[box(0.2, 3.8, 0.3, -1.0, 1.9, -0.3), M.rust], [box(0.2, 3.8, 0.3, 1.0, 1.9, -0.3), M.rust], [box(2.2, 0.25, 0.3, 0, 3.7, -0.3), M.rust]];
      for (let i = 0; i < 5; i++) parts.push([box(0.12, 3.4, 0.12, -0.7 + i * 0.35, 1.8, -0.3), M.iron]);
      parts.push([box(1.9, 0.3, 0.16, 0, 1.2, -0.3), M.wood], [box(1.9, 0.3, 0.16, 0, 2.6, -0.3), M.wood]);
      parts.push([gearGeo(1.2).translate(0, 1.9, -0.1), M.gold]);
      return merge(parts);
    },
    signal(o) {
      const g = merge([[cyl(0.06, 0.08, 2.6, 0, 1.3, 0), M.iron], [cyl(0.32, 0.32, 0.25, 0, 2.75, 0, 18, Math.PI / 2), M.dark], [box(0.4, 0.1, 0.4, 0, 0.05, 0), M.iron]]);
      const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.25, 20), M.signalX); lamp.position.set(0, 2.75, 0.13); lamp.rotation.y = Math.PI; g.add(lamp); g.userData.lamp = lamp;
      return g;
    },
    gantry() {
      const g = merge([[box(0.15, 3.5, 0.15, -1.05, 1.75, 0), M.steel], [box(0.15, 3.5, 0.15, 1.05, 1.75, 0), M.steel], [box(2.3, 0.2, 0.2, 0, 3.4, 0), M.steel], [cyl(0.3, 0.3, 0.2, 0, 3.0, 0, 16, Math.PI / 2), M.dark]]);
      const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.22, 18), M.signalX); lamp.position.set(0, 3.0, 0.11); lamp.rotation.y = Math.PI; g.add(lamp); g.userData.lamp = lamp;
      return g;
    },
    switch(o) {
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4).rotateX(-Math.PI / 2).translate(0, 0.04, -0.7), o.to == null ? M.dotPlate : M.arrowPlate);
      plate.receiveShadow = true;
      const g = merge([[box(0.5, 0.15, 0.5, 1.1, 0.08, -0.6), M.wood], [cyl(0.04, 0.04, 0.9, 1.1, 0.5, -0.6, 8, 0, -0.4), M.iron], [new THREE.SphereGeometry(0.09, 10, 8).translate(1.28, 0.92, -0.6), M.red]]);
      g.add(plate); g.userData.plate = plate; return g;
    },
    arrow() {
      const s = new THREE.Shape(); s.moveTo(0.55, 0); s.lineTo(0.05, 0.35); s.lineTo(0.05, 0.12); s.lineTo(-0.45, 0.12); s.lineTo(-0.45, -0.12); s.lineTo(0.05, -0.12); s.lineTo(0.05, -0.35); s.closePath();
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }), std({ color: 0xffd45e, emissive: 0xffa020, emissiveIntensity: 0.8 }));
      const g = new THREE.Group(); g.add(m); g.userData.arrow = m; return g;
    },
    pow(o) {
      const g = new THREE.Group();
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 14), M.bubble); g.add(b);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTex(o.p), transparent: true, depthWrite: false })); sp.scale.set(0.62, 0.62, 1); g.add(sp);
      return g;
    },
    worker() {
      const g = merge([[new THREE.CapsuleGeometry(0.26, 0.8, 6, 12).translate(0, 0.75, 0), M.fog], [new THREE.SphereGeometry(0.2, 14, 10).translate(0, 1.42, 0), M.fog], [cyl(0.22, 0.24, 0.12, 0, 1.58, 0), M.dark], [box(0.07, 0.04, 0.03, -0.07, 1.44, 0.18), M.redGlow], [box(0.07, 0.04, 0.03, 0.07, 1.44, 0.18), M.redGlow]]);
      g.rotation.y = Math.PI; return g;
    },
    ball() { return merge([[new THREE.SphereGeometry(0.3, 12, 8), M.fog]]); },
    spider() {
      const parts = [[new THREE.SphereGeometry(0.25, 14, 10), M.fog], [box(0.06, 0.04, 0.03, -0.08, 0.05, 0.24), M.cyanGlow], [box(0.06, 0.04, 0.03, 0.08, 0.05, 0.24), M.cyanGlow]];
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) parts.push([cyl(0.025, 0.025, 0.6, s * 0.35, -0.05, -0.15 + i * 0.12, 6, 0, s * 1.1), M.iron]);
      const g = merge(parts);
      const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 2.2, 4).translate(0, 1.15, 0), M.white); g.add(thread);
      return g;
    },
    catenary() { return merge([[cyl(0.02, 0.02, 9, 0, 3.3, 0, 4, 0, Math.PI / 2), M.dark], [box(0.12, 3.5, 0.12, -4.4, 1.75, 0), M.iron], [box(0.12, 3.5, 0.12, 4.4, 1.75, 0), M.iron]]); },
    crow() {
      const g = merge([[new THREE.SphereGeometry(0.22, 12, 8).scale(1, 0.8, 1.6), M.dark], [new THREE.SphereGeometry(0.12, 10, 8).translate(0, 0.08, 0.3), M.dark], [new THREE.ConeGeometry(0.05, 0.15, 6).rotateX(Math.PI / 2).translate(0, 0.06, 0.45), M.gold]]);
      const wing = () => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.32).translate(0.35, 0, 0), new THREE.MeshStandardMaterial({ color: 0x1e1a22, side: THREE.DoubleSide })); return w; };
      const l = wing(), r = wing(); r.scale.x = -1; g.add(l, r); g.userData.wings = [l, r];
      return g;
    },
    drop(o) {
      const g = new THREE.Group();
      const body = o.kind === 'beam' ? merge([[box(1.5, 0.22, 0.3), M.steel]]) : merge([[new THREE.IcosahedronGeometry(0.28, 0), std({ color: 0x1e1c20, emissive: 0x401000, emissiveIntensity: 0.6, flatShading: true })]]);
      g.add(body); g.userData.body = body;
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3a28, transparent: true, opacity: 0.8 }));
      ring.position.y = 0.05; g.add(ring); g.userData.ring = ring;
      return g;
    },
    coal(o) { return BUILD.drop(o); },
    secretArch() {
      const parts = [[box(0.5, 2.6, 0.6, -1.3, 1.3, 0), M.stone], [box(0.5, 2.6, 0.6, 1.3, 1.3, 0), M.stone], [new THREE.TorusGeometry(1.3, 0.28, 8, 16, Math.PI).translate(0, 2.6, 0), M.stone]];
      const g = merge(parts);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(1.05, 20, 0, Math.PI).translate(0, 2.6, -0.2), M.pit); const holeR = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.6).translate(0, 1.3, -0.2), M.pit);
      g.add(hole, holeR);
      const glow = new THREE.Sprite(M.glow); glow.position.set(0, 3.3, 0.3); glow.scale.set(1.2, 1.2, 1); g.add(glow);
      return g;
    },
    // ---- props
    pole() { return merge([[cyl(0.09, 0.11, 6, 0, 3, 0, 8), M.trunk], [box(1.3, 0.1, 0.1, 0, 5.6, 0), M.trunk], [cyl(0.05, 0.05, 0.12, -0.5, 5.72, 0, 6), M.white], [cyl(0.05, 0.05, 0.12, 0.5, 5.72, 0, 6), M.white]]); },
    acacia() {
      const r = rndr(17), parts = [[cyl(0.1, 0.16, 2.2, 0, 1.1, 0, 8), M.trunk], [cyl(0.05, 0.08, 1.2, 0.4, 2.0, 0, 6, 0, -0.6), M.trunk], [cyl(0.05, 0.08, 1.2, -0.4, 2.0, 0, 6, 0, 0.6), M.trunk]];
      parts.push([new THREE.SphereGeometry(1, 10, 6).scale(2.0, 0.4, 1.6).translate(0, 2.55, 0), M.leaf], [new THREE.SphereGeometry(1, 10, 6).scale(1.3, 0.32, 1.1).translate(-0.4, 2.8, 0.2), M.leaf2]);
      for (let i = 0; i < 9; i++) parts.push([new THREE.SphereGeometry(0.08, 6, 4).translate(-1.6 + r() * 3.2, 2.5 + r() * 0.5, -1 + r() * 2), M.flower]);
      return merge(parts);
    },
    rock() { return merge([[new THREE.DodecahedronGeometry(0.9, 0).scale(1.2, 0.8, 1).translate(0, 0.4, 0), M.rock], [new THREE.DodecahedronGeometry(0.5, 0).translate(0.9, 0.25, 0.3), M.rock]]); },
    dune() { return merge([[new THREE.SphereGeometry(1, 16, 8, 0, TAU, 0, Math.PI / 2).scale(4, 1.1, 2.5), M.dune]]); },
    shed() {
      const roof = s => new THREE.BoxGeometry(4.4, 0.12, 2.0).rotateX(s * 0.45).translate(0, 3.0, s * 0.86);
      const gable = new THREE.BufferGeometry().setFromPoints([V(0, 2.6, -1.6), V(0, 2.6, 1.6), V(0, 3.4, 0)]); gable.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2)); gable.computeVertexNormals();
      return merge([[box(4, 2.6, 3.2, 0, 1.3, 0), M.cream], [roof(1), M.rust], [roof(-1), M.rust], [gable.clone().translate(2, 0, 0), M.cream], [gable.clone().scale(-1, 1, 1).translate(-2, 0, 0), M.cream], [box(1.3, 1.7, 0.1, 0, 0.85, 1.62), M.dark], [box(0.8, 0.6, 0.1, 1.2, 1.5, 1.62), M.dark]]);
    },
    stack() { return merge([[box(0.95, 0.95, 0.95, -0.5, 0.475, 0), M.crate], [box(0.95, 0.95, 0.95, 0.5, 0.475, 0), M.crate], [box(0.95, 0.95, 0.95, 0, 1.425, 0), M.crate], [cyl(0.4, 0.4, 1.1, 1.4, 0.55, 0.3, 12), M.wood]]); },
    tank() { return merge([[cyl(0.9, 0.9, 1.8, 0, 2.6, 0, 16), M.steel], [box(0.12, 1.8, 0.12, -0.6, 0.9, 0), M.trunk], [box(0.12, 1.8, 0.12, 0.6, 0.9, 0), M.trunk]]); },
    lamp() { const g = merge([[box(0.1, 0.5, 0.1, 0, 2.1, 0), M.dark]]); const b = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8).translate(0, 1.8, 0), M.lampGlow); g.add(b); const s = new THREE.Sprite(M.glow); s.position.y = 1.8; s.scale.set(2.2, 2.2, 1); g.add(s); return g; },
    pillar() { return merge([[box(0.8, 8, 0.8, 0, 4, 0), M.brick], [box(1.1, 0.4, 1.1, 0, 7.8, 0), M.iron]]); },
    bigear(p) { const g = new THREE.Group(); const m = new THREE.Mesh(gearGeo(p.r * 2.2), M.goldDark); m.castShadow = true; g.add(m); g.userData.spin = m; return g; },
    platform(p) { return merge([[box(LWv() * 1.1, 1.0, p.len, 0, 0.5, -p.len / 2), M.platform]]); },
    rib() { // a tunnel segment: arch ring, walls and vault
      const R0 = 5.2, parts = [[new THREE.TorusGeometry(R0, 0.35, 6, 20, Math.PI).translate(0, 2.4, 0), M.stone]];
      parts.push([box(0.7, 2.4, 0.7, -R0, 1.2, 0), M.stone], [box(0.7, 2.4, 0.7, R0, 1.2, 0), M.stone]);
      const vault = new THREE.CylinderGeometry(R0 + 0.3, R0 + 0.3, 8, 16, 1, true, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2).rotateY(0);
      const v = new THREE.Mesh(vault, new THREE.MeshStandardMaterial({ map: TEX.stone, side: THREE.BackSide, color: 0x8a7a6a, roughness: 0.95 }));
      v.geometry.rotateZ(0); v.position.set(0, 2.4, -4); v.rotation.set(0, 0, Math.PI / 2); v.receiveShadow = true;
      const g = merge(parts); g.add(v);
      const wl = new THREE.Mesh(new THREE.PlaneGeometry(8, 2.4).rotateY(Math.PI / 2).translate(-R0 - 0.3, 1.2, -4), M.stone); const wr = new THREE.Mesh(new THREE.PlaneGeometry(8, 2.4).rotateY(-Math.PI / 2).translate(R0 + 0.3, 1.2, -4), M.stone);
      g.add(wl, wr); return g;
    },
    truss(p) { // one 7 m bay of the bridge's side frame (built per side)
      const s = p.side, x = 0, parts = [];
      parts.push([box(0.25, 0.25, 7, x, 4.2, -3.5), M.steel], [box(0.3, 0.3, 7, x, 0.05, -3.5), M.steel], [box(0.22, 4.2, 0.22, x, 2.1, 0), M.steel]);
      const diag = new THREE.BoxGeometry(0.16, 8.2, 0.16); diag.rotateX(Math.atan2(7, 4.2)); diag.translate(x, 2.1, -3.5); parts.push([diag, M.steel]);
      parts.push([box(1.0, 0.12, 7, -s * 0.5, -0.02, -3.5), M.steel]);
      return merge(parts);
    },
    // the Fog Locomotive (front for the chase, rear for the final)
    fogFront() {
      const parts = [[cyl(1.05, 1.05, 4, 0, 1.75, -2, 24, Math.PI / 2), M.fog], [cyl(1.1, 1.1, 0.25, 0, 1.75, 0, 24, Math.PI / 2), M.dark], [box(2.2, 0.6, 1.2, 0, 0.45, -0.4), M.dark],
        [cyl(0.3, 0.38, 1.2, 0, 3.1, -1.0, 12), M.fog], [box(0.32, 0.18, 0.05, -0.45, 2.1, 0.14), M.redGlow], [box(0.32, 0.18, 0.05, 0.45, 2.1, 0.14), M.redGlow],
        [box(1.2, 0.12, 0.05, 0, 1.3, 0.14), M.redGlow]];
      return merge(parts);
    },
    fogBack() { return merge([[box(2.2, 2.6, 11, 0, 1.75, 5.5), M.fog], [box(2.3, 0.16, 11.2, 0, 3.1, 5.5), M.dark], [box(0.3, 0.16, 0.05, -0.7, 1.0, -0.02), M.redGlow], [box(0.3, 0.16, 0.05, 0.7, 1.0, -0.02), M.redGlow], [box(1.8, 0.35, 0.3, 0, 0.35, -0.1), M.iron]]); }
  };
  let LWv = () => 2.2;
  const iconCache = {};
  function iconTex(p) { const k = p + (A.art['pw_' + p] ? '+' : ''); if (!iconCache[k]) { const c = A.iconCanvas(p, 48); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; iconCache[k] = t; } return iconCache[k]; }

  /* ============================================================ the owner's painted art (img/train/*.webp)
     Painted pieces become cut-out cards in the 3D world: wagon and loco ends, obstacles facing the track,
     creatures and roadside props turned toward the camera. Without the image the built-in model is used. */
  const artTexC = {}, artMatC = {};
  const has = n => { const im = A && A.art[n]; return !!(im && im.complete && im.naturalWidth); };
  const HUE = { red: 'hue-rotate(-28deg) saturate(1.35)', green: 'hue-rotate(80deg) saturate(.9)', blue: 'hue-rotate(185deg) saturate(1.1)' };
  function artTex(n, tint) {
    const k = n + (tint || '');
    if (!artTexC[k]) {
      let src = A.art[n];
      if (tint) { const c = document.createElement('canvas'); c.width = src.naturalWidth; c.height = src.naturalHeight; const g = c.getContext('2d'); g.filter = HUE[tint]; g.drawImage(src, 0, 0); src = c; }
      const t = new THREE.Texture(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; artTexC[k] = t;
    }
    return artTexC[k];
  }
  function artMat(n, tint) {
    const k = n + (tint || '');
    if (!artMatC[k]) { const map = artTex(n, tint); artMatC[k] = new THREE.MeshStandardMaterial({ map, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.9, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.16 }); }
    return artMatC[k];
  }
  // a card standing on y=0 (or centred on it), w x h metres; w or h may be null to keep the image's shape
  function card(n, w, h, o) {
    o = o || {}; const im = A.art[n], asp = im.naturalWidth / im.naturalHeight;
    if (w == null) w = h * asp; if (h == null) h = w / asp;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, o.center ? 0 : h / 2, 0), artMat(n, o.tint));
    m.castShadow = !o.noShadow; m.receiveShadow = false; m.position.z = o.z || 0;
    const g = new THREE.Group(); g.add(m); g.userData.card = m; if (o.bill) g.userData.bill = true; return g;
  }
  const WAGART = { loco: 'loco_front', fog: 'wagon_fog', water: 'wagon_water', shop: 'wagon_shop', gold: 'wagon_gold' };
  function artFor(o) {
    let n = null;
    switch (o.t) {
      case 'wagon': n = WAGART[o.kind] || 'wagon_back'; break;
      case 'crate': n = o.gift ? 'giftcrate' : 'crate'; break;
      case 'signal': n = 'signal_red'; break;
      case 'secretArch': n = 'arch'; break;
      case 'drop': n = o.kind === 'coal' ? 'coal' : null; break;
      case 'barrier': case 'wire': case 'gate': case 'cart': case 'worker': case 'spider': case 'crow': case 'switch':
      case 'acacia': case 'rock': case 'shed': case 'stack': case 'lamp': n = o.t; break;
    }
    return n && has(n) ? n : null;
  }
  const ART_BUILD = {
    wagon(o, n) {
      const g = BUILD.wagon(o), loco = o.kind === 'loco';
      const c = card(n, loco ? 2.3 : 2.2, loco ? 3.25 : 2.85, { tint: HUE[o.kind] ? o.kind : null, z: loco ? 0.5 : 0.05, noShadow: true });
      g.add(c); return g;
    },
    crate(o, n) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 1.1).translate(0, 0.5, -0.55), new THREE.MeshStandardMaterial({ map: artTex(n), roughness: 0.8 })); m.castShadow = m.receiveShadow = true; const g = new THREE.Group(); g.add(m); return g; },
    barrier(o, n) { return card(n, 2.0, 1.25); },
    wire(o, n) { return card(n, 2.4, 1.72); },
    gate(o, n) { return card(n, 2.4, 3.9, { z: -0.3 }); },
    cart(o, n) { return card(n, 1.55, 1.5, { z: -0.1 }); },
    signal(o, n) { return card(n, null, 3.1, { bill: true }); },
    switch(o, n) { const g = BUILD.switch(o); g.children.filter(c => c !== g.userData.plate).forEach(c => g.remove(c)); const c = card(n, null, 1.15, { bill: true }); c.position.x = 1.15; c.position.z = -0.6; g.add(c); return g; },
    worker(o, n) { return card(n, null, 1.8, { bill: true }); },
    spider(o, n) { const g = card(n, null, 0.95, { bill: true, center: true }); g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 2.2, 4).translate(0, 1.4, 0), M.white)); return g; },
    crow(o, n) { return card(n, null, 1.1, { bill: true, center: true }); },
    drop(o, n) {
      const g = new THREE.Group(), body = card(n, null, 0.75, { bill: true, center: true }); g.add(body); g.userData.body = body;
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3a28, transparent: true, opacity: 0.8 })); ring.position.y = 0.05; g.add(ring); g.userData.ring = ring;
      g.userData.bill = true; return g;
    },
    secretArch(o, n) { const g = card(n, 3.3, 3.3); const glow = new THREE.Sprite(M.glow); glow.position.set(0, 2.9, 0.3); glow.scale.set(1.2, 1.2, 1); g.add(glow); return g; },
    acacia(o, n) { return card(n, null, 4.6, { bill: true }); },
    rock(o, n) { return card(n, null, 1.7, { bill: true }); },
    shed(o, n) { return card(n, null, 4.4, { bill: true }); },
    stack(o, n) { return card(n, null, 2.3, { bill: true }); },
    lamp(o, n) { const g = card(n, null, 0.75, { bill: true, center: true, noShadow: true }); g.userData.card.position.y = 1.8; const s = new THREE.Sprite(M.glow); s.position.y = 1.8; s.scale.set(2.4, 2.4, 1); g.add(s); return g; }
  };

  // optional GLB replacements (by the owner); loaded lazily, used when ready
  const GLB = {};
  const GLB_NAMES = ['wagon_brown', 'loco', 'crate', 'barrier', 'gate', 'cart', 'worker', 'spider', 'crow', 'fog_front', 'fog_back', 'acacia', 'shed', 'rock'];
  function loadGlbs() {
    const loader = new GLTFLoader();
    for (const n of GLB_NAMES) loader.load(`img/train/models/${n}.glb`, g => { g.scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); GLB[n] = g.scene; }, undefined, () => {});
  }

  /* ============================================================ pools of scene nodes per game object */
  const live = new Map(); // game object -> node
  const pools = {};
  function keyOf(o) { const a = artFor(o); return keyOf0(o) + (a ? '|' + a : ''); }
  function keyOf0(o) {
    if (o.t === 'wagon') return 'wagon:' + o.kind + ':' + o.len;
    if (o.t === 'crate') return o.gift ? 'gift' : 'crate';
    if (o.t === 'switch') return 'switch:' + (o.to == null ? 'x' : 'a');
    if (o.t === 'pow') return 'pow:' + o.p;
    if (o.t === 'drop' || o.t === 'coal') return 'drop:' + o.kind;
    if (o.t === 'truss') return 'truss:' + o.side;
    if (o.t === 'bigear') return 'bigear:' + Math.round(o.r * 2);
    if (o.t === 'platform') return 'platform:' + o.len;
    return o.t;
  }
  function getNode(o) {
    let n = live.get(o); if (n) return n;
    const k = keyOf(o), pool = pools[k] || (pools[k] = []);
    n = pool.pop();
    if (!n) {
      const gl = o.t === 'wagon' ? GLB[o.kind === 'loco' ? 'loco' : 'wagon_' + o.kind] : GLB[o.t], an = artFor(o);
      if (gl && o.t !== 'wagon') n = gl.clone();
      else if (an && ART_BUILD[o.t]) n = ART_BUILD[o.t](o, an);
      else { const b = BUILD[o.t]; if (!b) return null; n = b(o); }
      n.userData.key = k;
      if (o.t === 'pow' || o.t === 'lamp' || o.t === 'arrow') n.traverse(c => { c.castShadow = false; });
    }
    scene.add(n); live.set(o, n); return n;
  }
  function faceCam(n) { n.rotation.set(0, Math.atan2(camera.position.x - n.position.x, camera.position.z - n.position.z), 0); }
  function release(o, n) { scene.remove(n); live.delete(o); (pools[n.userData.key] || (pools[n.userData.key] = [])).push(n); }

  /* ============================================================ instanced track, gears, puffs */
  let sleepers, rails, bed, ground, water, gearsI = {}, puffs = [], fx = [];
  const NS = 330, NR = 180;
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), tmpP = new THREE.Vector3(), tmpE = new THREE.Euler();
  function makeTrack() {
    sleepers = new THREE.InstancedMesh(new THREE.BoxGeometry(2.0, 0.16, 0.26), M.sleeper, NS); sleepers.receiveShadow = true; sleepers.frustumCulled = false; scene.add(sleepers);
    rails = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.14, 3.15), M.rail, NR); rails.receiveShadow = true; rails.frustumCulled = false; scene.add(rails);
    bed = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), M.gravel); bed.receiveShadow = true; scene.add(bed);
    TEX.gravel.repeat.set(3, 80);
    ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2), std({ map: TEX.earth })); ground.receiveShadow = true; ground.position.y = -0.02; scene.add(ground);
    TEX.earth.repeat.set(90, 90); TEX.sand.repeat.set(90, 90); TEX.dark.repeat.set(90, 90); TEX.factoryFloor.repeat.set(120, 120); TEX.water.repeat.set(60, 60);
    water = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2), M.water); water.position.y = -5; scene.add(water);
    for (const k of ['n', 'x2', 'heart', 'blue', 'key']) {
      const mat = k === 'n' || k === 'key' ? M.gold : k === 'x2' ? std({ color: 0xffa83a, metalness: 1, roughness: 0.3, emissive: 0x401000 }) : k === 'heart' ? std({ color: 0xe0503f, metalness: 0.7, roughness: 0.3, emissive: 0x500000 }) : std({ color: 0x56c6ff, metalness: 0.5, roughness: 0.2, emissive: 0x1060b0, emissiveIntensity: 1.2 });
      const im = new THREE.InstancedMesh(gearGeo(k === 'heart' || k === 'key' ? 1.25 : 1), mat, 260); im.castShadow = true; im.frustumCulled = false; scene.add(im); gearsI[k] = im;
    }
    for (let i = 0; i < 90; i++) { const s = new THREE.Sprite(M.steam.clone()); s.visible = false; scene.add(s); puffs.push({ s, t: 0, life: 1 }); }
    for (let i = 0; i < 120; i++) { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(0.09), new THREE.MeshBasicMaterial({ color: 0xffd45e })); m.visible = false; scene.add(m); fx.push(m); }
  }
  function puff(x, y, z, dark, size, vx, vy) {
    const p = puffs.find(q => q.t <= 0); if (!p) return;
    p.t = p.life = 1.1 + Math.random() * 0.6; p.v = [vx || (Math.random() - 0.5) * 0.6, vy || 1.6 + Math.random(), (Math.random() - 0.5) * 0.4]; p.size = size || 1;
    p.s.position.set(x, y, z); p.s.material.map = dark && M.smokeArt ? M.smokeArt : TEX.puff; p.s.material.color.set(dark ? (M.smokeArt ? 0x8a8494 : 0x3a3646) : 0xffffff); p.s.material.opacity = dark ? 0.85 : 0.75; p.s.visible = true;
  }

  /* ============================================================ the hero */
  const HERO = { ready: false, root: null, pivot: null, mixer: null, actions: {}, cur: null, pose: '', feet: [], v3: new THREE.Vector3(), ground: null };
  const NAMES = { run: ['run', 'running', 'sprint', 'jog'], jump: ['jump', 'jumping', 'jump_up'], slide: ['slide', 'sliding', 'running_slide', 'roll', 'crouch'], fall: ['fall', 'falling', 'death', 'die', 'stumble', 'hit'], idle: ['idle', 'breathing_idle', 'stand', 'standing'], cheer: ['cheer', 'victory', 'wave', 'yes', 'thumbsup', 'dance'], dance: ['dance', 'dancing', 'victory', 'cheer'] };
  function loadHero(urls) {
    const loader = new GLTFLoader(), list = urls.slice();
    const next = () => { const u = list.shift(); if (!u) return; loader.load(u, setupHero, undefined, next); };
    next();
  }
  function setupHero(g) {
    const model = g.scene;
    model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    const b = new THREE.Box3().setFromObject(model), k = 1.75 / b.getSize(new THREE.Vector3()).y;
    model.scale.setScalar(k);
    const b2 = new THREE.Box3().setFromObject(model), c = b2.getCenter(new THREE.Vector3());
    model.position.set(-c.x, -b2.min.y, -c.z);
    model.traverse(o => { if (o.isBone && /(Left|Right)(Foot|ToeBase)$/.test(o.name)) HERO.feet.push(o); });
    HERO.pivot = new THREE.Group(); HERO.pivot.add(model); HERO.root = new THREE.Group(); HERO.root.add(HERO.pivot);
    HERO.root.rotation.y = Math.PI; // models face +Z; the hero runs toward -Z
    scene.add(HERO.root);
    HERO.shield = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16).scale(0.75, 1.1, 0.75).translate(0, 1.0, 0), new THREE.MeshStandardMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.28, emissive: 0x3ab8e0, emissiveIntensity: 0.6, depthWrite: false })); HERO.root.add(HERO.shield);
    HERO.mixer = new THREE.AnimationMixer(model);
    const clips = g.animations || [];
    // in-place: the game moves the hero, so drop the clips' forward/sideways root travel (keep the bounce)
    for (const c of clips) for (const t of c.tracks) {
      if (!/hips\.position$/i.test(t.name)) continue;
      const v = t.values, x0 = v[0], z0 = v[2];
      for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; }
    }
    const find = p => { for (const n of NAMES[p]) { const c = clips.find(c => c.name.toLowerCase().replace(/[\s|-]+/g, '_').endsWith(n)); if (c) return c; } for (const n of NAMES[p]) { const c = clips.find(c => c.name.toLowerCase().includes(n)); if (c) return c; } return null; };
    for (const p in NAMES) { const c = find(p); if (c) HERO.actions[p] = HERO.mixer.clipAction(c); }
    for (const p of ['jump', 'fall', 'cheer']) if (HERO.actions[p]) { HERO.actions[p].setLoop(THREE.LoopOnce); HERO.actions[p].clampWhenFinished = true; }
    HERO.ready = true; setPose('run');
  }
  // outfits: models/nur_<outfit>.glb (the same model retextured); only its texture is taken
  const fitMaps = {};
  function setOutfit(k) {
    HERO.outfit = k;
    const meshes = []; HERO.root.traverse(o => { if (o.isSkinnedMesh || o.isMesh) if (o.material && o.material.map) meshes.push(o); });
    if (!HERO.baseMap) HERO.baseMap = meshes.length && meshes[0].material.map;
    const apply = map => { if (HERO.outfit !== k) return; meshes.forEach(m => { m.material.map = map; m.material.needsUpdate = true; }); };
    if (k === 'nour' || !k) return apply(HERO.baseMap);
    if (fitMaps[k] !== undefined) return apply(fitMaps[k] || HERO.baseMap);
    new GLTFLoader().load(`models/nur_${k}.glb`, g => { let map = null; g.scene.traverse(o => { if (!map && o.isMesh && o.material && o.material.map) map = o.material.map; }); fitMaps[k] = map; apply(map || HERO.baseMap); }, undefined, () => { fitMaps[k] = null; });
  }
  function setPose(p) {
    if (p === HERO.pose) return; HERO.pose = p;
    const a = HERO.actions[p] || (p === 'slide' ? HERO.actions.run : p === 'dance' ? HERO.actions.cheer || HERO.actions.idle : HERO.actions.idle || HERO.actions.run);
    if (!a || a === HERO.cur) return;
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.fadeIn(0.14).play();
    if (HERO.cur) HERO.cur.fadeOut(0.14);
    HERO.cur = a;
  }

  /* ============================================================ sky and backdrop */
  let sky, backdrop, backdropMat, curBg = null;
  function makeSky() {
    sky = new THREE.Mesh(new THREE.SphereGeometry(480, 24, 12), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(0x7ec8f2) }, bottom: { value: new THREE.Color(0xffe3b0) } },
      vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bottom; varying float h; void main(){ float k = smoothstep(-0.05, 0.45, h); gl_FragColor = vec4(mix(bottom, top, k), 1.0); }'
    }));
    scene.add(sky);
    // the painted city on the horizon: a wide curved strip that fades into the sky at its top
    const alpha = canvasTex(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#000'); gr.addColorStop(0.22, '#fff'); gr.addColorStop(1, '#fff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    alpha.colorSpace = THREE.NoColorSpace;
    backdropMat = new THREE.MeshBasicMaterial({ transparent: true, alphaMap: alpha, fog: false, depthWrite: false, side: THREE.BackSide, color: 0xffffff });
    backdrop = new THREE.Mesh(new THREE.CylinderGeometry(380, 380, 1, 48, 1, true, -Math.PI * 0.42, Math.PI * 0.84), backdropMat);
    backdrop.rotation.y = Math.PI; backdrop.position.y = 0; backdrop.renderOrder = -1; scene.add(backdrop);
  }
  const bgTex = new Map();
  function setBackdrop(img) {
    if (!img || !img.complete || !img.naturalWidth) { backdrop.visible = false; curBg = null; return; }
    if (curBg === img) return; curBg = img;
    let t = bgTex.get(img);
    if (!t) { t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; bgTex.set(img, t); }
    backdropMat.map = t; backdropMat.needsUpdate = true; backdrop.visible = true;
    const hgt = 380 * Math.PI * 0.84 * img.naturalHeight / img.naturalWidth; // keep the painting's proportions
    backdrop.scale.y = hgt; backdrop.userData.h = hgt;
  }

  /* ============================================================ chapter looks */
  const LOOK = [
    { top: 0x6fb8e8, bottom: 0xffe0b0, fog: 0xf6d6a8, near: 60, far: 210, sun: 0xfff0d8, sunI: 2.6, hemiI: 1.5, ground: 'earth', ex: 1.0 },
    { top: 0x7fb0d8, bottom: 0xffd8a0, fog: 0xeccaa0, near: 55, far: 200, sun: 0xffe8c8, sunI: 2.4, hemiI: 1.5, ground: 'earth', ex: 1.0 },
    { top: 0x8ac8f0, bottom: 0xfff0d0, fog: 0xdcebf5, near: 70, far: 230, sun: 0xffffff, sunI: 2.8, hemiI: 1.6, ground: 'water', ex: 1.05 },
    { top: 0xd89a60, bottom: 0xffe0a8, fog: 0xebbe88, near: 50, far: 190, sun: 0xffe0b0, sunI: 3.0, hemiI: 1.4, ground: 'sand', ex: 1.05 },
    { top: 0x101218, bottom: 0x22242c, fog: 0x0e0d12, near: 10, far: 70, sun: 0xffb070, sunI: 0.25, hemiI: 0.25, ground: 'dark', ex: 1.0, dark: true, env: 0.06 },
    { top: 0x3a3028, bottom: 0x7c6448, fog: 0x5a4a3a, near: 25, far: 120, sun: 0xffb060, sunI: 1.6, hemiI: 0.9, ground: 'factory', ex: 1.1, env: 0.35 },
    { top: 0x5c6478, bottom: 0xa9a6a8, fog: 0x9a98a2, near: 4, far: 55, sun: 0xd8dce8, sunI: 1.5, hemiI: 1.3, ground: 'earth', ex: 1.0 },
    { top: 0xd86a5a, bottom: 0xffc890, fog: 0xf0b088, near: 50, far: 190, sun: 0xffc090, sunI: 2.6, hemiI: 1.4, ground: 'earth', ex: 1.05 }
  ];
  const lookNow = { top: new THREE.Color(), bottom: new THREE.Color(), fog: new THREE.Color(), sun: new THREE.Color(), near: 60, far: 200, sunI: 2.6, hemiI: 1.5 };
  let lookInit = false;
  function blendLook(ci, dt, sand) {
    const L = LOOK[ci], k = lookInit ? Math.min(1, dt * 1.2) : 1; lookInit = true;
    lookNow.top.lerp(new THREE.Color(L.top), k); lookNow.bottom.lerp(new THREE.Color(L.bottom), k); lookNow.fog.lerp(new THREE.Color(L.fog), k); lookNow.sun.lerp(new THREE.Color(L.sun), k);
    for (const p of ['near', 'far', 'sunI', 'hemiI']) lookNow[p] += (L[p] - lookNow[p]) * k;
    sky.material.uniforms.top.value.copy(lookNow.top); sky.material.uniforms.bottom.value.copy(lookNow.bottom);
    const sandC = new THREE.Color(0xd69650);
    scene.fog.color.copy(lookNow.fog).lerp(sandC, sand * 0.8);
    scene.fog.near = lookNow.near * (1 - sand * 0.85); scene.fog.far = lookNow.far * (1 - sand * 0.7);
    sun.color.copy(lookNow.sun); sun.intensity = lookNow.sunI; hemi.intensity = lookNow.hemiI;
    hemi.color.copy(lookNow.top).lerp(new THREE.Color(0xffffff), 0.5); hemi.groundColor.set(L.ground === 'water' ? 0x5a8ab0 : 0xa0603a);
    renderer.toneMappingExposure = L.ex; scene.environmentIntensity += ((L.env != null ? L.env : 0.6) - scene.environmentIntensity) * k;
    const gm = L.ground === 'sand' ? TEX.sand : L.ground === 'dark' ? TEX.dark : L.ground === 'factory' ? TEX.factoryFloor : TEX.earth;
    if (ground.material.map !== gm) { ground.material.map = gm; ground.material.needsUpdate = true; }
    ground.visible = L.ground !== 'water'; water.visible = L.ground === 'water';
    lantern.intensity = L.dark ? 28 : ci === 5 ? 6 : 0;
  }

  /* ============================================================ quality */
  const Q = { level: +(localStorage.getItem('nile.train.q') || 2), t: 0, n: 0, acc: 0 };
  function applyQuality() {
    const dpr = Math.min(window.devicePixelRatio || 1, [1, 1.25, 1.5][Q.level]);
    renderer.setPixelRatio(dpr);
    renderer.shadowMap.enabled = Q.level >= 1; sun.castShadow = Q.level >= 1;
    sun.shadow.mapSize.set(Q.level >= 2 ? 2048 : 1024, Q.level >= 2 ? 2048 : 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    resize();
  }
  function watchFps(dt) {
    Q.acc += dt; Q.n++;
    if (Q.acc > 3) {
      const ms = Q.acc / Q.n * 1000; Q.acc = 0; Q.n = 0;
      if (ms > 26 && Q.level > 0) { Q.level--; localStorage.setItem('nile.train.q', Q.level); applyQuality(); }
    }
  }

  /* ============================================================ init + frame */
  let cv3;
  R.init = function (canvas) {
    try {
      cv3 = canvas;
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch (e) { return false; }
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xf6d6a8, 60, 210);
    camera = new THREE.PerspectiveCamera(62, 1, 0.3, 900);
    pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.6;
    hemi = new THREE.HemisphereLight(0xfff1dc, 0xa0603a, 1.5); scene.add(hemi);
    sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
    sun.shadow.camera.left = -16; sun.shadow.camera.right = 16; sun.shadow.camera.top = 22; sun.shadow.camera.bottom = -14; sun.shadow.camera.near = 1; sun.shadow.camera.far = 80; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
    scene.add(sun); scene.add(sun.target);
    lantern = new THREE.PointLight(0xffb060, 0, 16, 1.6); scene.add(lantern);
    makeTextures(); makeMaterials(); makeTrack(); makeSky();
    addEventListener('resize', resize);
    applyQuality();
    loadHero(['models/nur_hero.glb']);
    loadGlbs();
    R.ok = true;
    return true;
  };
  function resize() { if (!renderer) return; renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }

  let lastT = performance.now(), chaser = null, boss = null;
  const REDUCED = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || localStorage.getItem('nile.calm') === '1');
  const camS = { x: 0, y: 3.4, fov: 62, win: 0 };
  R.frame = function (api) {
    A = api; LWv = () => api.LW;
    const now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    const G = api.G, P = G.P, LW = api.LW, ci = G.ch;
    if (api.playing) watchFps(dt);
    blendLook(ci, dt, G.sand || 0);
    setBackdrop(LOOK[ci].dark ? null : api.backdrop);

    // camera: behind and above the hero, following him onto the roofs; it widens with speed
    camS.x += (P.x * 0.55 - camS.x) * (1 - Math.exp(-dt * 8));
    camS.y += (4.1 + Math.max(0, P.y) * 0.75 - camS.y) * (1 - Math.exp(-dt * 6));
    camS.fov += (58 + Math.min(14, (G.speed - 11) * 0.8) + (G.golden > 0 ? 8 : 0) - camS.fov) * (1 - Math.exp(-dt * 2));
    // trauma shake: squared, summed sines (smooth, no static), added after the follow
    const tr = Math.min(1, Math.max(0, G.shake) * 2), sh = tr * tr * (REDUCED ? 0.12 : 0.32), st = now / 1000;
    camS.win += ((api.pose === 'dance' ? 1 : 0) - (camS.win || 0)) * Math.min(1, dt * 1.6);
    if (camS.win > 0.01) { // the win: the camera swings round to face the dancing hero
      const a = camS.win * Math.PI * 0.82, r = 6.2 - camS.win * 1.9, hy = P.y + 1.0;
      camera.position.set(P.x + Math.sin(a) * r * 0.9, hy + 2.3 - camS.win * 0.9, -(P.z - Math.cos(a) * r));
      const k = Math.min(1, camS.win * 4);
      camera.lookAt(P.x * k + camS.x * 0.7 * (1 - k), hy - 0.1 + (1 - k) * 0.4, -(P.z + 10 * (1 - k)));
    } else {
      camera.position.set(camS.x + sh * (Math.sin(st * 41) * 0.6 + Math.sin(st * 73) * 0.4), camS.y + sh * (Math.sin(st * 53 + 1) * 0.6 + Math.sin(st * 89) * 0.4), -(P.z - 6.0));
      camera.lookAt(camS.x * 0.7, 0.2 + Math.max(0, P.y) * 0.85, -(P.z + 13));
      if (sh) camera.rotateZ(sh * 0.12 * Math.sin(st * 31));
    }
    if (Math.abs(camera.fov - camS.fov) > 0.05) { camera.fov = camS.fov; camera.updateProjectionMatrix(); }
    const cz = camera.position.z;
    sky.position.set(camera.position.x, 0, cz); backdrop.position.set(camera.position.x * 0.9, (backdrop.userData.h || 150) / 2 - 6, cz);
    sun.position.set(P.x - 8, 18, -(P.z) + 10); sun.target.position.set(P.x, 0, -(P.z + 6));
    lantern.position.set(P.x, P.y + 2.2, -(P.z + 1.5));

    // ground and track follow the camera; textures are offset so they stay fixed in the world
    ground.position.set(camera.position.x, -0.02, cz - 200); water.position.set(camera.position.x, -5, cz - 200);
    TEX.earth.offset.set(0, (P.z / (600 / 90)) % 1); TEX.sand.offset.copy(TEX.earth.offset); TEX.dark.offset.copy(TEX.earth.offset); TEX.factoryFloor.offset.set(0, (P.z / 5) % 1);
    TEX.water.offset.set(G.t * 0.01, (P.z / 10 + G.t * 0.02) % 1);
    const lmin = api.lmin, xl = lmin * LW - LW / 2 - 0.45, xr = 1.5 * LW + 0.45, span = 240;
    bed.scale.set(xr - xl, 1, span); bed.position.set((xl + xr) / 2, 0.01, cz - span / 2 + 5); TEX.gravel.repeat.set(3, span / 3); TEX.gravel.offset.set(0, ((P.z - 6.2) / 3) % 1);
    const gaps = G.objs.filter(o => o.t === 'gap' && !o.gone);
    const inGap = (l, z) => gaps.some(o => o.lane === l && z > o.z - 0.1 && z < o.z + o.len + 0.1);
    let si = 0, ri = 0;
    const z0 = Math.floor((P.z - 7) / 1.05) * 1.05, zr0 = Math.floor((P.z - 7) / 3.15) * 3.15;
    for (let l = lmin; l <= 1; l++) {
      for (let k = 0; k < NS / 3 && si < NS; k++) { const z = z0 + k * 1.05; if (inGap(l, z)) continue; tmpM.makeTranslation(l * LW, 0.08, -z); sleepers.setMatrixAt(si++, tmpM); }
      for (let k = 0; k < 23; k++) { const z = zr0 + k * 3.15 + 1.575; if (inGap(l, z)) continue; for (const s of [-0.72, 0.72]) { if (ri >= NR) break; tmpM.makeTranslation(l * LW + s, 0.23, -z); rails.setMatrixAt(ri++, tmpM); } }
    }
    if (chaser && chaser.visible) for (let k = 0; k < 10 && ri < NR - 1; k++) { const z = zr0 + k * 3.15 + 1.575; for (const sx of [-0.72, 0.72]) { tmpM.makeTranslation(2 * LW + 0.6 + sx, 0.23, -z); rails.setMatrixAt(ri++, tmpM); } }
    sleepers.count = si; sleepers.instanceMatrix.needsUpdate = true; rails.count = ri; rails.instanceMatrix.needsUpdate = true;

    // painted coins replace the modelled gears once their images have loaded
    for (const k in gearsI) {
      const n = k === 'n' ? 'gear' : 'gear_' + k;
      if (!gearsI[k].userData.painted && has(n)) {
        const old = gearsI[k], im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 0.9), artMat(n), 260);
        im.material.emissiveIntensity = 0.45; im.castShadow = true; im.frustumCulled = false; im.userData.painted = true; im.count = 0;
        scene.remove(old); scene.add(im); gearsI[k] = im;
      }
    }
    if (!M.smokeArt && has('smoke')) M.smokeArt = artTex('smoke');
    // objects
    const seen = new Set(), gcount = { n: 0, x2: 0, heart: 0, blue: 0, key: 0 }, far = P.z + Math.min(scene.fog.far, 190);
    for (const o of G.objs) {
      if (o.gone || o.t === 'gap') continue;
      if (o.z > far || o.z + (o.len || 1) < P.z - 9) continue;
      if (o.t === 'gear') {
        const im = gearsI[o.k], i = gcount[o.k]++; if (i >= 260) continue;
        tmpE.set(0, G.t * 3 + o.z * 0.3, 0); tmpQ.setFromEuler(tmpE); tmpP.set(o.x, o.y, -o.z); tmpS.set(1, 1, 1);
        if (im.userData.painted) tmpS.setScalar(o.k === 'n' ? 0.95 : 1.15);
        tmpM.compose(tmpP, tmpQ, tmpS); im.setMatrixAt(i, tmpM);
        continue;
      }
      const n = getNode(o); if (!n) continue; seen.add(o);
      place(o, n, G, LW, dt);
      if (n.userData.bill) { const y = n.position.y; faceCam(n); n.position.y = y; }
    }
    for (const k in gearsI) { gearsI[k].count = Math.min(260, gcount[k]); gearsI[k].instanceMatrix.needsUpdate = true; }
    for (const p of G.props) {
      if (p.z > far || p.z < P.z - 9) continue;
      const n = getNode(p); if (!n) continue; seen.add(p);
      n.position.set(p.x != null ? p.x : 0, 0, -p.z);
      if (p.t === 'truss') n.position.x = p.x; if (p.t === 'platform') n.position.x = -LW - 0.1;
      if (p.t === 'rib') n.position.x = LW * 0.5 * (lmin === 0 ? 1 : 0);
      if (p.t === 'bigear') { n.position.y = 3; n.userData.spin.rotation.z = G.t * 0.6 * (p.x > 0 ? 1 : -1); n.rotation.y = Math.PI / 2; }
      if (p.t === 'acacia' || p.t === 'rock' || p.t === 'stack' || p.t === 'shed' || p.t === 'tank' || p.t === 'dune') { const s = p.s || 1; n.scale.setScalar(s); n.rotation.y = (p.z * 1.7) % TAU; }
      if (p.t === 'shed') n.rotation.y = p.x > 0 ? -Math.PI / 2 : Math.PI / 2;
      if (n.userData.bill) faceCam(n);
    }
    for (const [o, n] of live) if (!seen.has(o)) release(o, n);

    // the Fog Locomotive: behind the hero during a chase, ahead of him in the final
    if (!chaser) { chaser = GLB.fog_front ? GLB.fog_front.clone() : BUILD.fogFront(); scene.add(chaser); }
    const ck = G.chase || 0;
    chaser.visible = ck > 0.08 && !G.won;
    if (chaser.visible) { // on a parallel track beside the line, creeping up on the hero as the meter fills
      const zf = P.z - 11 + ck * 10.5;
      chaser.position.set(2 * LW + 0.6, 0, -zf); chaser.rotation.y = 0;
      if (Math.random() < dt * 16) puff(chaser.position.x, 3.9, -(zf - 1), true, 1.6, 0, 2.5);
      if (Math.random() < dt * 10) puff(chaser.position.x + (Math.random() - 0.5) * 2, 0.5, -(zf - 2 - Math.random() * 3), true, 1.2, 0, 0.3);
    }
    const f = G.final;
    if (f && f.seg === 2 && f.boss) {
      if (!boss) { boss = GLB.fog_back ? GLB.fog_back.clone() : BUILD.fogBack(); if (!GLB.fog_back && has('fog_back')) { const c = card('fog_back', 2.5, 3.5, { z: 11.06, noShadow: true }); boss.add(c); } scene.add(boss); }
      boss.visible = true; boss.position.set(f.boss.x, 0, -f.boss.z);
      if (Math.random() < dt * 12) puff(f.boss.x, 3.6, -(f.boss.z + 2), !G.won, 1.8, 0, 2.6);
    } else if (boss) boss.visible = false;

    // hero
    if (HERO.ready) {
      HERO.root.visible = !(P.inv > 0 && G.golden <= 0 && (G.t * 12 | 0) % 2);
      HERO.root.position.set(P.x, P.y, -P.z);
      setPose(api.pose);
      HERO.shield.visible = !!G.shield; HERO.shield.material.opacity = 0.22 + 0.08 * Math.sin(G.t * 6);
      const a = HERO.actions;
      if (HERO.cur === a.run) HERO.cur.timeScale = Math.min(2, Math.max(0.7, G.speed / 11));
      if (api.pose === 'jump' && a.jump) a.jump.timeScale = a.jump.getClip().duration / Math.max(0.4, api.airT);
      if (api.pose === 'slide' && a.slide) a.slide.timeScale = a.slide.getClip().duration / 0.8;
      if (api.outfit !== HERO.outfit) setOutfit(api.outfit);
      HERO.mixer.update(api.playing ? dt * (G.slowmo || 1) : dt * 0.2);
      if (HERO.feet.length && (api.pose === 'run' || api.pose === 'dance' || api.pose === 'cheer')) { // soles on the roof or the sleepers
        HERO.root.updateMatrixWorld(true); let mn = 1e9; for (const b of HERO.feet) mn = Math.min(mn, b.getWorldPosition(HERO.v3).y - HERO.root.position.y - HERO.pivot.position.y);
        HERO.ground = (HERO.ground == null ? -(mn - 0.06) : HERO.ground + (-(mn - 0.06) - HERO.ground) * Math.min(1, dt * 10));
      }
      const fake = api.pose === 'slide' && !a.slide;
      HERO.pivot.rotation.z += (-(P.lean || 0) * 0.9 - HERO.pivot.rotation.z) * Math.min(1, dt * 12);
      HERO.root.rotation.y += (Math.PI + (P.lean || 0) * 0.6 - HERO.root.rotation.y) * Math.min(1, dt * 10);
      HERO.pivot.rotation.x += ((fake ? 1.05 : 0) - HERO.pivot.rotation.x) * Math.min(1, dt * 14);
      HERO.pivot.position.y += ((fake ? 0.35 : 0) + (HERO.ground || 0) - HERO.pivot.position.y) * Math.min(1, dt * 14);
      if (G.golden > 0 && Math.random() < dt * 30) puff(P.x + (Math.random() - 0.5), P.y + 0.8, -(P.z - 0.5), false, 0.6, 0, 0.5);
    }
    // particles
    for (const p of puffs) {
      if (p.t <= 0) continue; p.t -= dt;
      if (p.t <= 0) { p.s.visible = false; continue; }
      const k = 1 - p.t / p.life;
      p.s.position.x += p.v[0] * dt; p.s.position.y += p.v[1] * dt; p.s.position.z += p.v[2] * dt;
      const sc = (0.8 + k * 2.2) * p.size; p.s.scale.set(sc, sc, 1); p.s.material.opacity = (1 - k) * 0.8;
    }
    let fi = 0;
    for (const q of G.fx) { if (fi >= fx.length) break; const m = fx[fi++]; m.visible = true; m.position.set(q.x, q.y, -q.z); m.material.color.set(q.col); m.rotation.x += dt * 9; m.rotation.y += dt * 7; const s = Math.min(1, q.t * 2); m.scale.setScalar(s); }
    for (; fi < fx.length; fi++) fx[fi].visible = false;

    renderer.render(scene, camera);
  };

  function place(o, n, G, LW, dt) {
    const P = G.P;
    n.position.set(o.x, 0, -o.z); n.rotation.set(0, 0, 0); n.visible = true;
    switch (o.t) {
      case 'wagon':
        if ((o.kind === 'loco' || o.kind === 'fog') && Math.random() < dt * 8) puff(o.x, 3.3, -(o.z + 0.9), o.kind === 'fog' && !G.won, 1.2, 0, 2.2);
        break;
      case 'barrier': case 'wire': n.position.z = -o.z - (o.len || 0) / 2; break;
      case 'signal': n.position.x = o.x + o.side * 1.3; if (n.userData.lamp) n.userData.lamp.material = (G.t % 0.6 < 0.4) ? M.signalX : M.dark; break;
      case 'gantry': n.position.z = -o.z; n.userData.lamp.material = o.on ? M.greenGlow : ((G.t % 0.6 < 0.4) ? M.signalX : M.dark); break;
      case 'switch': n.userData.plate.material = o.used ? M.dotPlate : (o.to == null ? M.dotPlate : M.arrowPlate); if (o.to != null) n.userData.plate.rotation.y = o.to > o.lane ? 0 : Math.PI; break;
      case 'arrow': { const d = Math.sign(o.to - o.lane); n.position.y = (o.y || 0.6) + Math.sin(G.t * 5) * 0.08; n.rotation.set(-Math.PI / 2, 0, d > 0 ? 0 : Math.PI); n.position.z = -o.z; break; }
      case 'pow': n.position.y = o.y + Math.sin(G.t * 3) * 0.12; n.rotation.y = G.t * 1.5; break;
      case 'worker': n.position.y = 2.6; if (Math.random() < dt * 3) puff(o.x, 4.2, -o.z, true, 0.7); break;
      case 'ball': n.position.y = o.y0; break;
      case 'smoke': n.visible = false; if (Math.random() < dt * 25) puff(o.x + (Math.random() - 0.5) * 1.6, 0.3 + Math.random() * 1.2, -(o.z + 1 + Math.random()), true, 1.1, 0, 0.4); break;
      case 'spider': n.position.set(o.x, o.y0 + 0.3, -o.z); break;
      case 'crow': n.position.y = o.y0; n.rotation.y = Math.PI; if (n.userData.wings) { const w = n.userData.wings, a = Math.sin(G.t * 14) * 0.7; w[0].rotation.z = a; w[1].rotation.z = -a; } else n.userData.card.scale.y = 1 + Math.sin(G.t * 14) * 0.12; break;
      case 'drop': case 'coal': n.userData.body.position.y = o.y0 + 0.2; n.userData.ring.visible = o.t === 'drop'; n.userData.ring.position.y = 0.05 - o.y0 * 0; n.userData.ring.material.opacity = 0.5 + 0.4 * Math.sin(G.t * 10); if (!n.userData.bill) n.userData.body.rotation.x += dt * 4; n.position.z = -o.z - 0.5; break;
      case 'secretArch': n.position.z = -o.z; break;
    }
  }

  R.available = () => !!R.ok;
  window.TRAIN3D = R;
})();
