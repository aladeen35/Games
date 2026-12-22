// Three.js scene: shell-textured rug driven by the simulation masks, grounded tool models,
// particles, floor puddles, three environments (courtyard, workshop, showroom) and lighting.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { groundMaps, plasterCanvas, spriteCanvas, streamCanvas, rugCanvas } from './patterns.js';
import { STAINS, STAIN_IDS } from './content.js';

const RUG_VERT = /* glsl */`
attribute float aLayer; varying vec2 vUv; varying float vLayer; varying vec3 vWorld;
uniform float uPile;
void main(){ vUv = uv; vLayer = aLayer; vec3 p = position; p.y += aLayer * uPile;
  vec4 w = modelMatrix * vec4(p,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

const RUG_FRAG = /* glsl */`
precision highp float;
varying vec2 vUv; varying float vLayer; varying vec3 vWorld;
uniform sampler2D tPattern, tA, tB, tC, tD;
uniform vec2 uSize; uniform float uDensity, uPile, uTime, uOverlay, uFade, uShells, uWeave, uSheen, uFlat;
uniform vec3 uSun, uSunCol, uAmb, uDye, uSky;
uniform vec4 uToolA, uToolB, uToolC; // tool: (x, z, cos yaw, sin yaw) (half width, half depth, lift, press) (corner radius, shadow strength, -, -)
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
// signed distance (metres) from a world xz point to the tool's footprint, a rounded rectangle
float toolBox(vec2 p){ vec2 d = p - uToolA.xy; vec2 l = vec2(d.x*uToolA.z - d.y*uToolA.w, d.x*uToolA.w + d.y*uToolA.z);
  vec2 q = abs(l) - uToolB.xy + uToolC.x; return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - uToolC.x; }
float lather(vec2 p){ return noise(p*9.0)*0.55 + noise(p*23.0)*0.3 + noise(p*61.0)*0.15; }
// soap bubbles in two sizes: xyz = sphere normal, w = inside a bubble
vec4 bubbles(vec2 p, float dens){
  vec4 best = vec4(0.0);
  for (int s = 0; s < 2; s++){
    float sc = s == 0 ? 48.0 : 118.0;
    vec2 g = p * sc; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    if (hash(id + float(s)*31.7) > dens * (s == 0 ? 1.1 : 1.35)) continue;
    vec2 o = (vec2(hash(id+5.1), hash(id+9.3)) - 0.5) * 0.35;
    float rr = mix(0.26, 0.47, hash(id+2.7));
    vec2 d = (f - o) / rr; float dd = dot(d,d);
    if (dd < 1.0 && best.w < 0.5) best = vec4(d.x, sqrt(1.0-dd), d.y, 1.0);
  }
  return best;
}
void main(){
  vec4 C0 = texture2D(tC, vUv); vec2 nap = C0.xy*2.0-1.0;
  float wet0 = min(1.0, texture2D(tA, vUv).a*1.5);
  // strands lean with the nap and mat down when wet
  vec2 uv = vUv - nap * vLayer * uPile * (0.8 + wet0) / uSize;
  vec2 P = uv * uSize;
  vec4 A = texture2D(tA, uv), B = texture2D(tB, uv), C = texture2D(tC, uv);
  float dust=A.r, soil=A.g, stain=A.b, wet=min(1.0,A.a*1.5), foam=B.r, soap=B.g, bleed=B.b, stress=B.a, slurry=C.b;
  // lather: patchy clumps whose size follows how much foam there is
  float lat = foam > 0.03 ? lather(P) : 0.0;
  float cover = foam > 0.03 ? smoothstep(0.32, 0.72, foam*1.2 + (lat-0.5)*0.95) : 0.0;
  vec4 bub = cover > 0.05 ? bubbles(P, 0.9) : vec4(0.0);
  float sdf = toolBox(vWorld.xz);
  float press = uToolB.w * (1.0 - smoothstep(-0.005, 0.02, sdf)); // pile squashed under a tool that touches it
  vec2 cell = P * uDensity; float h = hash(floor(cell));
  float foamH = cover * (0.75 + 0.5*lat);            // lather sits on top of the pile, thicker where it clumps
  bool onFoam = cover > 0.02 && uShells < 1.5;
  if (uShells > 1.5 && vLayer > 0.001) {
    float keep = (0.62 + 0.38*h) * (1.0 - stress*0.7) * (1.0 - wet*0.3);       // dense pile: most tufts reach near the top
    vec2 f = fract(cell) - 0.5 - (vec2(hash(floor(cell)+1.3), hash(floor(cell)+4.1)) - 0.5) * 0.35;
    bool strand = keep > vLayer && vLayer < 1.0 - press*0.85 && length(f) < 0.5*(1.3 - vLayer*0.5);
    bool inFoam = vLayer < foamH * (1.0 - press*0.8);
    if (!strand && !inFoam) discard;
    onFoam = inFoam;
  } else if (uShells > 1.5) onFoam = cover > 0.6;
  float tip = uShells > 1.5 ? vLayer : 1.0;
  // --- dyed wool: every knot slightly different, dye-lot banding (abrash), weave for flatweaves
  vec2 kn = P * uWeave; vec2 kc = floor(kn);
  vec3 col = texture2D(tPattern, (kc + 0.5) / (uSize * uWeave)).rgb;
  col *= 0.93 + 0.14 * hash(kc + 3.0);
  col *= 1.0 + 0.09 * (noise(vec2(P.y * 1.6, 0.5)) - 0.5);
  if (uFlat > 0.5) { vec2 wf = fract(kn * vec2(1.0, 2.0)); float ov = mod(kc.x + floor(kn.y*2.0), 2.0); col *= 0.84 + 0.16 * mix(sin(wf.x*3.1416), sin(wf.y*3.1416), ov); }
  col = mix(col, vec3(dot(col, vec3(0.3,0.5,0.2))) * 1.1, uFade*0.6);
  col = mix(col, mix(col, uDye, 0.75), smoothstep(0.03, 0.5, bleed));                         // dye that ran
  // --- dirt
  float clump = noise(P*55.0)*0.6 + noise(P*170.0)*0.4;
  vec3 mud = vec3(0.33,0.25,0.17) * (0.75 + 0.5*clump);
  col = mix(col, mix(col*0.45, mud, 0.55), clamp(soil*1.2*(0.8+0.4*clump), 0.0, 1.0));      // ground-in soil
  vec3 stainCol = texture2D(tD, uv).rgb;
  float tide = smoothstep(0.06, 0.18, stain) * (1.0 - smoothstep(0.22, 0.5, stain));          // dried tide mark at the edge
  col = mix(col, stainCol * (0.6 + 0.4*col), clamp(stain*0.95,0.0,1.0)); col *= 1.0 - tide*0.28;
  float fluff = noise(P*40.0)*0.5 + noise(P*130.0)*0.5;
  col = mix(col, vec3(0.66,0.6,0.5)*(0.88+0.24*fluff), clamp(dust*(0.55+0.45*fluff),0.0,0.82)*(0.7+0.3*tip)); // dust film: the pattern still shows faintly through it
  // --- water: darker, richer colour, dirty water sitting in the pile
  col = mix(col, pow(col, vec3(1.3)) * 0.72, wet);
  col = mix(col, col*vec3(0.55,0.44,0.33), clamp(slurry*1.3,0.0,1.0)*wet);
  // --- light: fibre (Kajiya-Kay) model following the nap
  vec3 V = normalize(cameraPosition - vWorld), L = normalize(uSun);
  vec3 T = normalize(vec3(nap.x*0.75, 1.0, nap.y*0.75));
  float TL = dot(T,L), TV = dot(T,V), sTL = sqrt(max(0.0,1.0-TL*TL)), sTV = sqrt(max(0.0,1.0-TV*TV));
  float diff = mix(0.6, 1.0, sTL);
  float fspec = pow(max(0.0, TL*TV + sTL*sTV), 28.0) * uSheen * (1.0 - wet*0.6);
  float ao = uShells > 1.5 ? 0.78 + 0.22*vLayer : 1.0;
  float fibre = 0.9 + 0.2*hash(floor(cell)+7.0);
  // tool shadow on the pile: soft cast shadow away from the sun + contact darkening where it presses
  vec2 so = -L.xz / max(L.y, 0.3) * uToolB.z;
  float ds = toolBox(vWorld.xz - so), soft = 0.045 + uToolB.z*0.35;
  float castSh = (ds < 0.0 ? 1.0 : exp(-ds / soft)) * uToolC.y * mix(1.0, 0.55, clamp(uToolB.z*3.0, 0.0, 1.0));
  float contact = (1.0 - smoothstep(0.0, 0.02, sdf)) * (press*0.5 + uToolC.y*0.3*(1.0 - clamp(uToolB.z*8.0, 0.0, 1.0)));
  float shade = (1.0 - castSh) * (1.0 - contact);
  vec3 lit = col * fibre * (uAmb * ao * (1.0 - castSh*0.45) * (1.0 - contact) + uSunCol * max(L.y,0.0) * diff * ao * shade);
  lit += uSunCol * fspec * tip * shade * 0.6;
  float fres = 0.04 + 0.5*pow(1.0 - max(V.y, 0.0), 4.0);
  lit += uSky * fres * wet * 0.45 * tip;                                                       // wet pile reflects the sky
  vec3 R = reflect(-L, vec3(0.0,1.0,0.0));
  lit += uSunCol * step(0.972, hash(floor(P*520.0))) * pow(max(dot(R, V), 0.0), 6.0) * wet * 1.5 * shade * tip; // glints
  // --- suds
  if (onFoam || cover > 0.02) {
    // volume from the lather height field, white suds turning brown as dirt comes out
    float e = 0.006; vec2 gr = vec2(lather(P+vec2(e,0.0)) - lather(P-vec2(e,0.0)), lather(P+vec2(0.0,e)) - lather(P-vec2(0.0,e))) / (2.0*e);
    vec3 n = normalize(vec3(-gr.x*0.02, 1.0, -gr.y*0.02));
    vec3 fc = mix(vec3(0.86,0.89,0.93), vec3(0.66,0.55,0.41), clamp(slurry*1.7,0.0,1.0));
    float wrapL = 0.4 + 0.6*max(dot(n,L),0.0);
    float crev = 0.62 + 0.38*smoothstep(0.25, 0.8, lat);                          // darker in the folds between clumps
    vec3 fcol = fc * crev * (uAmb*1.1*(0.8 + 0.2*(uShells > 1.5 ? vLayer/max(foamH,0.01) : 1.0)) + uSunCol*wrapL*0.85) * shade;
    if (bub.w > 0.5) { vec3 bn = normalize(bub.xyz); fcol *= 0.78 + 0.3*bn.y; fcol += uSunCol * pow(max(dot(reflect(-L, bn), V), 0.0), 40.0) * 0.9 * shade; }
    else fcol *= 0.9;
    fcol += uSunCol * pow(max(dot(reflect(-L, n), V), 0.0), 18.0) * 0.18 * shade;
    float edge = smoothstep(0.02, 0.35, cover);                                     // thin, see-through lather at the edges
    lit = mix(lit, fcol, onFoam ? edge : cover*0.6);
  }
  if (uOverlay > 0.5 && uOverlay < 1.5) { float d = clamp(dust+soil+stain,0.0,1.0); lit = mix(lit*0.35, mix(vec3(0.1,0.75,0.3), vec3(0.95,0.15,0.1), d), 0.75); }
  if (uOverlay > 1.5 && uOverlay < 2.5) lit = mix(lit*0.35, mix(vec3(0.95,0.85,0.2), vec3(0.1,0.3,0.95), wet), 0.75);
  if (uOverlay > 2.5) lit = mix(lit*0.3, mix(vec3(0.15,0.15,0.2), vec3(0.6,0.3,1.0), clamp(soap*1.5,0.0,1.0)), 0.8);
  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const PART_VERT = /* glsl */`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`;
const PART_FRAG = /* glsl */`
uniform sampler2D tSprite; varying float vA; varying vec3 vC;
void main(){ vec4 t = texture2D(tSprite, gl_PointCoord); float a = t.a * vA; if (a < 0.01) discard; gl_FragColor = vec4(vC, a);
  #include <colorspace_fragment>
}`;

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; // reflections for metal, plastic, glaze and puddles
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 80);
  const hemi = new THREE.HemisphereLight(0xcfe6ff, 0x8a6a45, 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.4); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 30 }); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02;
  scene.add(sun); scene.add(sun.target);
  const spot = new THREE.SpotLight(0xffe2b0, 0, 14, 0.55, 0.65, 1.2); spot.position.set(0, 5, 1.5); scene.add(spot); scene.add(spot.target);

  const S = { renderer, scene, camera, quality: 1, view: 'work', envKind: null, rug: null, time: 0,
    sunDir: new THREE.Vector3(0.4, 0.8, 0.3), sunCol: new THREE.Color(1, 0.95, 0.85), amb: new THREE.Color(0.45, 0.47, 0.5), sky: new THREE.Color(0.55, 0.7, 0.95), hud: { top: 120, bottom: 210 } };
  const env = new THREE.Group(); scene.add(env);
  const rugGroup = new THREE.Group(); scene.add(rugGroup);
  const toolGroup = new THREE.Group(); scene.add(toolGroup);
  const std = (color, rough = 0.85, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const mesh = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m; };
  const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const cyl = (r1, r2, h, mat, x, y, z, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z);
  const canvasTex = (cv, repeat = 1, srgb = true) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  // ---- environments -------------------------------------------------------------------------
  const texCache = {};
  function floorMaterial(kind) {
    if (!texCache[kind]) {
      const m = groundMaps(kind), rep = kind === 'yard' ? 9 : kind === 'hall' ? 8 : 12;
      texCache[kind] = { map: canvasTex(m.color, rep), normalMap: canvasTex(m.normal, rep, false), roughnessMap: canvasTex(m.rough, rep, false) };
    }
    const t = texCache[kind];
    return new THREE.MeshStandardMaterial({ ...t, roughness: 1, metalness: 0, normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: kind === 'yard' ? 0.25 : 1 });
  }
  function hangingRug(seed, pattern, w, h, x, y, z, sag = 0.06) { // a rug hung on a line or wall, with a little sag
    const spec = { seed, w, h, pattern, material: 'wool' };
    const geo = new THREE.PlaneGeometry(w, h, 12, 1);
    const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) / w + 0.5; pos.setZ(i, Math.sin(u * Math.PI) * sag); }
    geo.computeVertexNormals();
    const m = mesh(geo, new THREE.MeshStandardMaterial({ map: canvasTex(rugCanvas(spec, 256)), roughness: 0.95, side: THREE.DoubleSide }), x, y, z);
    m.material.map.repeat.set(1, 1); return m;
  }
  function setEnv(kind) {
    if (S.envKind === kind) return; S.envKind = kind;
    env.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); env.clear();
    const ground = mesh(new THREE.PlaneGeometry(30, 30), floorMaterial(kind), 0, 0, 0, false);
    ground.rotation.x = -Math.PI / 2; env.add(ground);
    if (kind === 'yard') { // a family courtyard (hosh): lime-plaster walls, metal gate, water barrel, neem tree, zeer pots, rugs on the line
      const wall = new THREE.MeshStandardMaterial({ map: canvasTex(plasterCanvas('#dcc39a', 3), 3), roughness: 0.95 });
      const trim = std(0x1fa6a0, 0.45, 0.4);
      env.add(box(14, 2.6, 0.25, wall, 0, 1.3, -5.2), box(0.25, 2.6, 12, wall, -6.2, 1.3, 0), box(0.25, 2.6, 12, wall, 6.2, 1.3, 0));
      env.add(box(14.1, 0.12, 0.32, std(0xb8946a), 0, 2.66, -5.2), box(14, 0.25, 0.27, std(0xa8845c), 0, 0.125, -5.18));
      const gate = box(1.9, 2.2, 0.06, trim, 3.4, 1.1, -5.05); env.add(gate);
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
  }

  // ---- rug ----------------------------------------------------------------------------------
  let masks = null;
  const PILE = (rug) => 0.004 + rug.mat.pile * 0.011;
  function setRug(rug, patternCanvas) {
    rugGroup.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); rugGroup.clear();
    if (masks) for (const t of masks.tex) t.dispose();
    S.rug = rug; resetPuddles(); if (!rug) return;
    const { w, h } = rug.spec, pile = rug.mat.pile;
    const shells = S.quality === 0 ? 1 : pile > 1 ? (S.quality === 2 ? 22 : 13) : pile > 0.3 ? (S.quality === 2 ? 12 : 8) : 4;
    const pos = [], uv = [], lay = [], idx = [];
    for (let k = 0; k < shells; k++) {
      const l = shells === 1 ? 0 : k / (shells - 1), o = k * 4;
      pos.push(-w / 2, 0, -h / 2, w / 2, 0, -h / 2, w / 2, 0, h / 2, -w / 2, 0, h / 2);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1); lay.push(l, l, l, l); idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('aLayer', new THREE.Float32BufferAttribute(lay, 1)); geo.setIndex(idx);
    const mk = () => { const t = new THREE.DataTexture(new Uint8Array(rug.n * 4), rug.W, rug.H, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
    masks = { tex: [mk(), mk(), mk(), mk()] };
    const D = masks.tex[3].image.data;
    for (let i = 0; i < rug.n; i++) { const c = rug.stainType[i] ? STAINS[STAIN_IDS[rug.stainType[i] - 1]].color : [0.4, 0.3, 0.2]; D[i * 4] = c[0] * 255; D[i * 4 + 1] = c[1] * 255; D[i * 4 + 2] = c[2] * 255; D[i * 4 + 3] = 255; }
    const pat = new THREE.CanvasTexture(patternCanvas); pat.colorSpace = THREE.SRGBColorSpace; pat.anisotropy = 8; pat.flipY = false;
    const px = (x, y) => patternCanvas.getContext('2d').getImageData(x, y, 1, 1).data;
    const dye = px(patternCanvas.width >> 1, patternCanvas.height >> 3), edge = px(2, patternCanvas.height >> 1);
    const material = rug.spec.material;
    const mat = new THREE.ShaderMaterial({ vertexShader: RUG_VERT, fragmentShader: RUG_FRAG, uniforms: {
      tPattern: { value: pat }, tA: { value: masks.tex[0] }, tB: { value: masks.tex[1] }, tC: { value: masks.tex[2] }, tD: { value: masks.tex[3] },
      uSize: { value: new THREE.Vector2(w, h) }, uDensity: { value: pile > 1 ? 230 : 420 }, uPile: { value: PILE(rug) }, uTime: { value: 0 }, uOverlay: { value: 0 },
      uFade: { value: 0 }, uShells: { value: shells }, uWeave: { value: material === 'handwoven' ? 360 : material === 'shag' ? 140 : 260 },
      uSheen: { value: material === 'wool' || material === 'handwoven' ? 0.55 : material === 'polyester' ? 0.35 : material === 'polypropylene' ? 0.28 : 0.12 },
      uFlat: { value: pile < 0.3 ? 1 : 0 }, uSun: { value: S.sunDir }, uSunCol: { value: S.sunCol }, uAmb: { value: S.amb }, uSky: { value: S.sky },
      uToolA: { value: new THREE.Vector4(0, -99, 1, 0) }, uToolB: { value: new THREE.Vector4(0.1, 0.1, 0, 0) }, uToolC: { value: new THREE.Vector4(0.02, 0, 0, 0) },
      uDye: { value: new THREE.Color().setRGB(dye[0] / 255, dye[1] / 255, dye[2] / 255, THREE.SRGBColorSpace) } } });
    const m = new THREE.Mesh(geo, mat); m.position.y = 0.022; m.frustumCulled = false; rugGroup.add(m);
    // backing and the overcast cord on the long sides take the border colour
    const edgeCol = new THREE.Color().setRGB(edge[0] / 255, edge[1] / 255, edge[2] / 255, THREE.SRGBColorSpace);
    rugGroup.add(box(w + 0.006, 0.022, h + 0.006, std(edgeCol.clone().multiplyScalar(0.55), 1), 0, 0.011, 0));
    for (const sx of [-1, 1]) { const cord = cyl(0.011, 0.011, h, std(edgeCol, 0.95), sx * (w / 2 + 0.002), 0.02, 0, 8); cord.rotation.x = Math.PI / 2; rugGroup.add(cord); }
    // fringes on the short ends: one instanced mesh, slightly uneven like real warp threads
    const n = Math.floor(w / 0.012), fringe = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0022, 0.0022, 1, 4), std(0xeee6d2, 1), n * 2);
    const q = new THREE.Object3D(), fr = mulberry(rug.spec.seed);
    let k = 0;
    for (const sz of [-1, 1]) for (let i = 0; i < n; i++) {
      const len = 0.05 + fr() * 0.025;
      q.position.set(-w / 2 + (i + 0.5) * w / n + (fr() - 0.5) * 0.004, 0.004, sz * (h / 2 + len / 2));
      q.rotation.set(Math.PI / 2, 0, (fr() - 0.5) * 0.25); q.scale.set(1, len, 1); q.updateMatrix(); fringe.setMatrixAt(k++, q.matrix);
    }
    fringe.castShadow = true; fringe.receiveShadow = true; rugGroup.add(fringe);
    S.rugMat = mat; rugGroup.rotation.y = 0; rugGroup.position.set(0, S.envKind === 'hall' ? 0.17 : 0, 0);
    updateMasks(); fit();
  }
  function mulberry(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function updateMasks() {
    const rug = S.rug; if (!rug) return;
    const [A, B, C] = masks.tex.map((t) => t.image.data);
    for (let i = 0, j = 0; i < rug.n; i++, j += 4) {
      A[j] = rug.dust[i] * 255; A[j + 1] = rug.soil[i] * 255; A[j + 2] = rug.stain[i] * 255; A[j + 3] = rug.wet[i] * 170;
      B[j] = rug.foam[i] * 255; B[j + 1] = rug.soap[i] * 255; B[j + 2] = rug.bleed[i] * 255; B[j + 3] = rug.stress[i] * 255;
      C[j] = rug.napX[i] * 127 + 128; C[j + 1] = rug.napY[i] * 127 + 128; C[j + 2] = rug.slurry[i] * 255; C[j + 3] = 255;
    }
    masks.tex[0].needsUpdate = masks.tex[1].needsUpdate = masks.tex[2].needsUpdate = true;
    S.rugMat.uniforms.uFade.value = rug.fade || 0;
  }
  // Height of whatever is under (x, z): the top of the pile on the rug, else the floor. cov = share of a footprint on the rug.
  function surfaceAt(x, z, hw = 0, hd = 0) {
    const base = rugGroup.position.y;
    if (!S.rug || S.view === 'show') return { y: base, cov: 0, top: base };
    const { w, h } = S.rug.spec, e = Math.max(hw, hd, 0.005);
    const ox = Math.max(0, Math.min(x + e, w / 2) - Math.max(x - e, -w / 2)) / (2 * e), oz = Math.max(0, Math.min(z + e, h / 2) - Math.max(z - e, -h / 2)) / (2 * e);
    const cov = ox * oz, top = base + 0.022 + PILE(S.rug);
    return { y: cov > 0.12 ? top : base, cov, top };
  }

  // ---- floor puddles: water pushed off the rug or sprayed past it -----------------------------
  const PUD = 256, pudCanvas = document.createElement('canvas'); pudCanvas.width = pudCanvas.height = PUD;
  const pg = pudCanvas.getContext('2d'), pudTex = new THREE.CanvasTexture(pudCanvas); pudTex.colorSpace = THREE.SRGBColorSpace;
  const PSIZE = 6;
  const puddle = new THREE.Mesh(new THREE.PlaneGeometry(PSIZE, PSIZE), new THREE.MeshStandardMaterial({ map: pudTex, transparent: true, roughness: 0.04, metalness: 0, depthWrite: false, envMapIntensity: 1.6, polygonOffset: true, polygonOffsetFactor: -2 }));
  puddle.rotation.x = -Math.PI / 2; puddle.position.y = 0.003; puddle.receiveShadow = true; puddle.renderOrder = 1; scene.add(puddle);
  let pudDirty = false;
  function resetPuddles() { pg.clearRect(0, 0, PUD, PUD); pudTex.needsUpdate = true; puddle.visible = S.envKind !== 'hall'; }
  function addPuddle(x, z, litres, dirt = 0) {
    const px = (x / PSIZE + 0.5) * PUD, py = (z / PSIZE + 0.5) * PUD, rr = Math.min(28, 4 + Math.sqrt(litres) * 40);
    const gr = pg.createRadialGradient(px, py, 0, px, py, rr);
    const c = dirt > 0.05 ? `${Math.round(92 - dirt * 30)},${Math.round(66 - dirt * 22)},${Math.round(40 - dirt * 12)}` : '60,62,68';
    gr.addColorStop(0, `rgba(${c},0.32)`); gr.addColorStop(0.7, `rgba(${c},0.18)`); gr.addColorStop(1, `rgba(${c},0)`);
    pg.fillStyle = gr; pg.beginPath(); pg.ellipse(px, py, rr * (0.8 + Math.random() * 0.5), rr * (0.8 + Math.random() * 0.5), Math.random() * 3, 0, 7); pg.fill();
    pudDirty = true;
  }

  // ---- tools: every model is built with its contact point at y = 0 -------------------------
  const T = {}; // id -> tool record
  const M = {
    metal: std(0xc5ccd3, 0.25, 1), chrome: std(0xe8ecef, 0.12, 1), dark: std(0x2a2d32, 0.55, 0.1), rubber: std(0x151515, 0.8),
    wood: std(0x9a6232, 0.6), woodL: std(0xc9955a, 0.55), straw: std(0xc9a25c, 0.95), bristle: std(0x2b2b2b, 0.9), bristleW: std(0xe9e1cf, 0.9),
    blue: std(0x1c56b8, 0.35, 0.05), red: std(0xc8372d, 0.35), yellow: std(0xf0b429, 0.35), green: std(0x2e8b3a, 0.55), white: std(0xf4f6f8, 0.3),
    clear: new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, roughness: 0.05, transmission: 0.6, thickness: 0.02, transparent: true, opacity: 0.6 }),
  };
  const group = (...parts) => { const g = new THREE.Group(); g.add(...parts); g.visible = false; toolGroup.add(g); return g; };
  // a pole from (0, y0, z0) leaning toward the camera (+z) by `lean` radians from vertical
  const pole = (len, lean, y0 = 0.06, z0 = 0, r = 0.013, mat = M.metal) => { const p = cyl(r, r, len, mat, 0, y0 + Math.cos(lean) * len / 2, z0 + Math.sin(lean) * len / 2, 10); p.rotation.x = lean; return p; };
  const poleTop = (len, lean, y0 = 0.06, z0 = 0) => new THREE.Vector3(0, y0 + Math.cos(lean) * len, z0 + Math.sin(lean) * len);
  // tufts: n×m little cylinders under a head, as one instanced mesh
  const tufts = (nx, nz, w, d, hgt, mat, r = 0.005) => {
    const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(r * 0.8, r, hgt, 5), mat, nx * nz), q = new THREE.Object3D(); let k = 0;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { q.position.set(-w / 2 + (i + 0.5) * w / nx, hgt / 2, -d / 2 + (j + 0.5) * d / nz); q.rotation.set((j / (nz - 1 || 1) - 0.5) * 0.25, 0, (i / (nx - 1) - 0.5) * 0.2); q.updateMatrix(); im.setMatrixAt(k++, q.matrix); }
    im.castShadow = true; return im;
  };
  const def = (id, g, o) => { T[id] = { g, id, hw: 0.1, hd: 0.05, round: 0.01, shadow: 0.72, mode: 'contact', sink: 0.6, orient: 'blade', ...o }; };
  {
    // broom (beater slot): straw bristles, wooden block, long handle
    def('beater', group(tufts(18, 3, 0.32, 0.05, 0.075, M.straw, 0.0075), box(0.34, 0.035, 0.06, M.wood, 0, 0.09, 0), box(0.36, 0.012, 0.064, M.red, 0, 0.073, 0), pole(1.15, 0.9, 0.1, 0, 0.012, M.woodL)), { hw: 0.17, hd: 0.035 });
    // upright vacuum nozzle + wand + hose
    def('vacuum', group(box(0.3, 0.035, 0.075, M.dark, 0, 0.0175, 0), box(0.3, 0.006, 0.02, M.rubber, 0, 0.003, -0.03), cyl(0.025, 0.03, 0.06, M.dark, 0, 0.05, 0.02, 12), pole(0.95, 0.75, 0.07, 0.025, 0.017, M.chrome)),
      { hw: 0.15, hd: 0.04, cable: poleTop(0.95, 0.75, 0.07, 0.025), cableR: 0.018, cableMat: std(0x6e7378, 0.6) });
    // pouring jug (bucket slot): held above, the water falls as a stream
    const jug = new THREE.Group(); jug.add(cyl(0.07, 0.078, 0.17, M.blue, 0, 0, 0, 20), cyl(0.032, 0.05, 0.05, M.blue, 0, 0.105, 0, 14), mesh(new THREE.TorusGeometry(0.045, 0.01, 8, 16, Math.PI), M.blue, 0, 0.03, 0.075).rotateY(Math.PI / 2).rotateZ(-Math.PI / 2));
    jug.position.set(0, 0.37, -0.075); jug.rotation.x = 2.3; // tipped forward so the spout pours straight down
    def('bucket', group(jug), { mode: 'held', hw: 0.07, hd: 0.07, round: 0.07, shadow: 0.4, orient: 'fixed', nozzle: new THREE.Vector3(0, 0.3, 0.0), stream: [0.014, 0.05] });
    // garden hose with a brass nozzle
    const noz = new THREE.Group(); noz.add(cyl(0.012, 0.018, 0.09, std(0xc9a24b, 0.3, 1), 0, 0, 0, 12), cyl(0.02, 0.02, 0.05, M.green, 0, 0.06, 0, 12)); noz.position.set(0, 0.3, 0.06); noz.rotation.x = -0.45;
    def('hose', group(noz), { mode: 'held', hw: 0.05, hd: 0.05, round: 0.05, shadow: 0.35, orient: 'fixed', nozzle: new THREE.Vector3(0, 0.26, 0.04), stream: [0.005, 0.06], cable: new THREE.Vector3(0, 0.34, 0.08), cableR: 0.011, cableMat: M.green });
    // pressure-washer gun with a lance
    const gun = new THREE.Group(); gun.add(cyl(0.007, 0.007, 0.5, M.metal, 0, 0.25, 0, 8), box(0.04, 0.12, 0.06, M.yellow, 0, 0.53, 0.03), box(0.035, 0.08, 0.03, M.dark, 0, 0.47, 0.07), cyl(0.01, 0.01, 0.03, M.dark, 0, 0.005, 0, 8));
    gun.position.set(0, 0.17, 0.02); gun.rotation.x = 0.55;
    def('washer', group(gun), { mode: 'held', hw: 0.04, hd: 0.04, round: 0.04, shadow: 0.35, orient: 'fixed', nozzle: new THREE.Vector3(0, 0.17, 0.02), stream: [0.003, 0.09], cable: new THREE.Vector3(0, 0.6, 0.35), cableR: 0.008, cableMat: M.dark });
    // trigger spray bottle, mist cone
    const bottle = new THREE.Group(); const body = cyl(0.045, 0.05, 0.17, std(0xf2f4f7, 0.25), 0, 0, 0, 18); body.scale.z = 0.62;
    bottle.add(body, cyl(0.046, 0.051, 0.07, std(0x2a9d8f, 0.4), 0, -0.02, 0, 18).translateY(0), cyl(0.018, 0.022, 0.04, M.dark, 0, 0.105, 0, 10), box(0.03, 0.035, 0.07, M.red, 0, 0.14, -0.02), box(0.015, 0.05, 0.015, M.red, 0, 0.1, -0.045));
    bottle.children[1].scale.z = 0.63; bottle.position.set(0, 0.36, 0.14); bottle.rotation.x = -0.5; // trigger head tipped toward the rug
    def('chem', group(bottle), { mode: 'held', hw: 0.05, hd: 0.035, round: 0.03, shadow: 0.4, orient: 'fixed', nozzle: new THREE.Vector3(0, 0.46, 0.03), mist: true });
    // hand scrubbing brushes: tufts under a wooden back with a grip
    const hand = (bmat, wmat) => group(tufts(10, 4, 0.19, 0.07, 0.035, bmat, 0.0055), box(0.2, 0.022, 0.08, wmat, 0, 0.046, 0), box(0.12, 0.028, 0.035, wmat, 0, 0.07, 0), box(0.02, 0.03, 0.035, wmat, -0.05, 0.06, 0), box(0.02, 0.03, 0.035, wmat, 0.05, 0.06, 0));
    def('brush', hand(M.bristle, M.wood), { hw: 0.1, hd: 0.042, orient: 'along', sink: 0.75, shadow: 0.8 });
    def('softbrush', hand(M.bristleW, M.woodL), { hw: 0.1, hd: 0.042, orient: 'along', sink: 0.85, shadow: 0.8 });
    // rotary scrubber: spinning pad, housing, motor, splash guard, wheels, handle, cable
    const pad = new THREE.Group(); pad.add(cyl(0.232, 0.232, 0.014, M.bristle, 0, 0.02, 0, 32), tufts(12, 12, 0.4, 0.4, 0.016, std(0x3a3a3a, 0.9), 0.008));
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; pad.add(box(0.07, 0.006, 0.012, std(0xd0d4d8, 0.4, 0.6), Math.cos(a) * 0.15, 0.03, Math.sin(a) * 0.15).rotateY(-a)); }
    const rot = group(pad, cyl(0.25, 0.25, 0.045, M.metal, 0, 0.052, 0, 36), mesh(new THREE.TorusGeometry(0.25, 0.012, 8, 40), M.rubber, 0, 0.035, 0).rotateX(Math.PI / 2),
      cyl(0.13, 0.15, 0.17, M.blue, 0, 0.16, 0, 24), cyl(0.1, 0.13, 0.05, std(0xb8bec6, 0.3, 0.8), 0, 0.27, 0, 24),
      cyl(0.045, 0.045, 0.05, M.rubber, -0.19, 0.045, 0.2, 16).rotateZ(Math.PI / 2), cyl(0.045, 0.045, 0.05, M.rubber, 0.19, 0.045, 0.2, 16).rotateZ(Math.PI / 2),
      pole(1.05, 0.6, 0.27, 0.05, 0.018, M.metal), cyl(0.016, 0.016, 0.46, M.dark, 0, 0, 0, 10));
    const top = poleTop(1.05, 0.6, 0.27, 0.05); rot.children[rot.children.length - 1].position.copy(top); rot.children[rot.children.length - 1].rotation.z = Math.PI / 2;
    def('rotary', rot, { hw: 0.24, hd: 0.24, round: 0.24, orient: 'fixed', sink: 0.55, spinner: pad, cable: top.clone(), cableR: 0.007, cableMat: std(0x111111, 0.5) });
    // squeegee: rubber blade, aluminium holder, long handle
    def('squeegee', group(box(0.42, 0.035, 0.01, M.rubber, 0, 0.0175, 0), box(0.43, 0.02, 0.03, M.metal, 0, 0.045, 0), cyl(0.02, 0.02, 0.04, M.dark, 0, 0.07, 0.01, 10), pole(1.2, 0.95, 0.075, 0.015, 0.012, M.yellow)), { hw: 0.21, hd: 0.012, sink: 0.5 });
    // wet vac: clear-window floor tool, wand, hose
    def('wetvac', group(box(0.3, 0.03, 0.07, M.dark, 0, 0.015, 0), box(0.26, 0.022, 0.04, M.clear, 0, 0.04, 0), box(0.3, 0.006, 0.012, M.rubber, 0, 0.003, -0.03), pole(0.95, 0.75, 0.05, 0.025, 0.017, M.chrome)),
      { hw: 0.15, hd: 0.04, cable: poleTop(0.95, 0.75, 0.05, 0.025), cableR: 0.02, cableMat: std(0x7a7f85, 0.5) });
    // pile rake (groom slot): fine tines under a bar, long handle
    def('comb', group(tufts(26, 1, 0.42, 0.01, 0.055, M.metal, 0.0028), box(0.44, 0.02, 0.03, M.woodL, 0, 0.064, 0), pole(1.15, 0.9, 0.074, 0, 0.012, M.woodL)), { hw: 0.21, hd: 0.012, sink: 0.7 });
  }
  // stream of water, spray mist, a soft blob shadow for the floor, and a hose/cable that lies on the ground
  const streamTex = canvasTex(streamCanvas(), 1); streamTex.repeat.set(1, 2);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 14, 1, true), new THREE.MeshBasicMaterial({ map: streamTex, transparent: true, opacity: 0.78, depthWrite: false, color: 0xe6f4ff }));
  const mist = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
  const blobCv = document.createElement('canvas'); blobCv.width = blobCv.height = 64; { const bg = blobCv.getContext('2d'), gr = bg.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); bg.fillStyle = gr; bg.fillRect(0, 0, 64, 64); }
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(blobCv), transparent: true, depthWrite: false, opacity: 0.5 }));
  blob.rotation.x = -Math.PI / 2; blob.renderOrder = 2;
  let hose = null, hoseKey = '';
  toolGroup.add(stream, mist, blob); stream.visible = mist.visible = blob.visible = false;
  const up = new THREE.Vector3(0, 1, 0), tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function placeBetween(m, from, to, r1) { // from = top (nozzle), to = bottom (surface); r1 = radius at the bottom
    const d = tmpA.subVectors(from, to), len = d.length();
    m.position.copy(to).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); m.scale.set(r1, len, r1);
  }
  // the stream is a cylinder; taper it by scaling the top ring once
  { const p = stream.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * 0.25); p.setZ(i, p.getZ(i) * 0.25); } p.needsUpdate = true; }
  function updateHose(rec, attach) {
    const key = `${attach.x.toFixed(3)},${attach.y.toFixed(3)},${attach.z.toFixed(3)}`;
    if (hose && key === hoseKey && hose.userData.id === rec.id) { hose.visible = true; return; }
    hoseKey = key;
    if (hose) { toolGroup.remove(hose); hose.geometry.dispose(); }
    const rugH = S.rug ? S.rug.spec.h : 2, ax = attach.x * 0.5 + 0.35, az = rugH / 2 + 1.6;
    const lie = (x, z) => surfaceAt(x, z).y + rec.cableR + 0.002; // rests on the rug where it crosses it
    const p2x = attach.x + (ax - attach.x) * 0.2, p2z = attach.z + 0.35, p3x = attach.x + (ax - attach.x) * 0.6, p3z = attach.z + 0.85;
    const curve = new THREE.CatmullRomCurve3([attach.clone(), new THREE.Vector3(attach.x, Math.max(lie(attach.x, attach.z + 0.12) + 0.05, attach.y * 0.45), attach.z + 0.14),
      new THREE.Vector3(p2x, lie(p2x, p2z), p2z), new THREE.Vector3(p3x, lie(p3x, p3z), p3z), new THREE.Vector3(ax, lie(ax, az), az)], false, 'centripetal');
    hose = mesh(new THREE.TubeGeometry(curve, 36, rec.cableR, 7), rec.cableMat); hose.userData.id = rec.id; toolGroup.add(hose);
  }
  let cur = null, yaw = 0, sway = 0;
  // id: tool id (beater, vacuum, bucket, ...) or null; active: pressing on the rug; press: pressure 0..1
  function setTool(id, x, z, active, dx = 0, dz = 0, spin = 0, press = 0.6) {
    const rec = id ? T[id] : null;
    for (const k in T) T[k].g.visible = T[k] === rec;
    stream.visible = mist.visible = false; if (hose) hose.visible = false;
    const u = S.rugMat && S.rugMat.uniforms;
    if (!rec) { cur = null; blob.visible = false; if (u) u.uToolA.value.set(0, -99, 1, 0); return; }
    const g = rec.g, fresh = cur !== rec; cur = rec;
    // orientation: blades face the stroke with the handle toward the player, hand brushes scrub along their length
    const sp = Math.hypot(dx, dz), turn = (tgt, k) => { let d = tgt - yaw; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; yaw += d * (fresh ? 1 : k); };
    if (rec.orient === 'along') { // a hand brush scrubs along its length
      if (sp > 0.002) { let tgt = Math.atan2(-dz, dx), d0 = tgt - yaw; while (d0 > Math.PI) d0 -= 2 * Math.PI; while (d0 < -Math.PI) d0 += 2 * Math.PI; if (Math.abs(d0) > Math.PI / 2) tgt += Math.PI; turn(tgt, 0.22); }
    } else { // long-handled tools and the machine: the handle points back to the operator in front of the rug
      const opZ = (S.rug ? S.rug.spec.h / 2 : 1) + 0.9, opX = x * 0.35;
      turn(Math.atan2(opX - x, opZ - z) * (rec.mode === 'held' ? 0.5 : 1), 0.3);
    }
    // height: resting on the pile (pressed into it) or on the floor; held tools hover at hand height
    const s = surfaceAt(x, z, rec.hw, rec.hd), pileH = S.rug ? PILE(S.rug) : 0;
    let y = s.y;
    if (rec.mode === 'contact') y += active ? -(rec.sink * pileH * (0.45 + press * 0.55)) * (s.cov > 0.12 ? 1 : 0) : 0.012;
    else y += active ? 0 : 0.05;
    if (fresh) g.position.set(x, y, z); else { g.position.x += (x - g.position.x) * 0.6; g.position.z += (z - g.position.z) * 0.6; g.position.y = y; }
    // a little life: brushes rock with the stroke, the rotary hums
    sway += ((active ? Math.min(1, sp * 30) : 0) - sway) * 0.2;
    g.rotation.order = 'YXZ'; g.rotation.set(rec.orient === 'blade' ? -sway * 0.06 : 0, yaw, rec.orient === 'along' ? Math.sin(S.time * 18) * sway * 0.05 : 0);
    if (rec.spinner) { rec.spinner.rotation.y += spin; if (active) { g.position.x += (Math.random() - 0.5) * 0.003; g.position.z += (Math.random() - 0.5) * 0.003; } }
    // shadow and pressed pile on the rug
    const lift = rec.mode === 'held' ? rec.nozzle.y + (active ? 0 : 0.05) : Math.max(0, g.position.y - s.top) + 0.03;
    if (u) {
      u.uToolA.value.set(g.position.x, g.position.z, Math.cos(yaw), Math.sin(yaw));
      u.uToolB.value.set(rec.hw, rec.hd, lift, rec.mode === 'contact' && active && s.cov > 0.12 ? 0.45 + press * 0.55 : 0);
      u.uToolC.value.set(rec.round, s.cov > 0.05 ? rec.shadow : 0, 0, 0);
    }
    // a soft blob shadow wherever the tool is over the floor
    blob.visible = s.cov < 0.9; blob.material.opacity = 0.5 * (1 - s.cov) * (rec.mode === 'held' ? 0.6 : 1);
    blob.position.set(g.position.x, rugGroup.position.y + 0.004, g.position.z); blob.scale.set(rec.hw * 2.6 + 0.05, rec.hd * 2.6 + 0.05, 1); blob.rotation.z = yaw;
    g.updateMatrixWorld(true);
    if (rec.mode === 'held' && active) {
      const n = g.localToWorld(tmpB.copy(rec.nozzle)), bottom = new THREE.Vector3(x, s.y + 0.004, z);
      if (rec.stream) { stream.visible = true; placeBetween(stream, n, bottom, rec.stream[1]); streamTex.offset.y = -S.time * 3; }
      if (rec.mist) { mist.visible = true; placeBetween(mist, n, bottom, 0.16); }
    }
    if (rec.cable) updateHose(rec, g.localToWorld(new THREE.Vector3().copy(rec.cable)));
  }

  // ---- particles: round sprites with size, fade and simple physics ---------------------------
  const PN = 420, pPos = new Float32Array(PN * 3), pCol = new Float32Array(PN * 3), pVel = new Float32Array(PN * 3), pLife = new Float32Array(PN), pMax = new Float32Array(PN),
    pSize = new Float32Array(PN), pS0 = new Float32Array(PN), pS1 = new Float32Array(PN), pA = new Float32Array(PN), pA0 = new Float32Array(PN), pGrav = new Float32Array(PN), pFloor = new Float32Array(PN);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('aColor', new THREE.BufferAttribute(pCol, 3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1)); pGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pA, 1));
  const pMat = new THREE.ShaderMaterial({ vertexShader: PART_VERT, fragmentShader: PART_FRAG, transparent: true, depthWrite: false,
    uniforms: { tSprite: { value: new THREE.CanvasTexture(spriteCanvas()) }, uScale: { value: 400 } } });
  const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; scene.add(points); let pNext = 0;
  for (let i = 0; i < PN; i++) pPos[i * 3 + 1] = -5;
  const rnd = Math.random;
  function spawn(x, y, z, vx, vy, vz, life, s0, s1, a0, col, grav) {
    const i = pNext = (pNext + 1) % PN;
    pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z; pVel[i * 3] = vx; pVel[i * 3 + 1] = vy; pVel[i * 3 + 2] = vz;
    pLife[i] = pMax[i] = life; pS0[i] = s0; pS1[i] = s1; pA0[i] = a0; pGrav[i] = grav; pFloor[i] = y - 0.02;
    pCol[i * 3] = col[0]; pCol[i * 3 + 1] = col[1]; pCol[i * 3 + 2] = col[2];
  }
  // kind: water (splash), chem (mist), dust (puff), foam (bubbles; flung off the rim for the rotary), drip
  function emit(x, z, kind, count = 3) {
    const s = surfaceAt(x, z), y = s.y + 0.01;
    for (let k = 0; k < count; k++) {
      const a = rnd() * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      if (kind === 'water') { const v = 0.3 + rnd() * 0.7; spawn(x + c * 0.03, y, z + sn * 0.03, c * v, 0.5 + rnd() * 0.9, sn * v, 0.35 + rnd() * 0.3, 0.012, 0.008, 0.85, [0.78, 0.9, 1], -5); }
      else if (kind === 'chem') spawn(x + c * rnd() * 0.15, y + 0.12 + rnd() * 0.1, z + sn * rnd() * 0.15, c * 0.05, -0.25, sn * 0.05, 0.45, 0.009, 0.006, 0.5, [0.85, 1, 0.92], -0.5);
      else if (kind === 'dust') spawn(x + c * 0.08, y, z + sn * 0.08, c * 0.12 + (rnd() - 0.5) * 0.1, 0.12 + rnd() * 0.15, sn * 0.12, 1.1 + rnd() * 0.7, 0.04, 0.13, 0.32, [0.8, 0.72, 0.6], 0.06);
      else if (kind === 'drip') { const v = 0.2 + rnd() * 0.3; spawn(x, 0.01, z, c * v, 0.3 + rnd() * 0.4, sn * v, 0.4, 0.01, 0.007, 0.8, [0.55, 0.42, 0.3], -5); }
      else if (cur && cur.id === 'rotary') { // flung off the spinning pad, tangentially
        const r = 0.25, px = cur.g.position.x + c * r, pz = cur.g.position.z + sn * r;
        spawn(px, y + 0.02, pz, -sn * 1.1 + c * 0.4, 0.35 + rnd() * 0.5, c * 1.1 + sn * 0.4, 0.5 + rnd() * 0.3, 0.022 + rnd() * 0.018, 0.012, 0.95, [0.96, 0.97, 1], -3.5);
      } else spawn(x + (rnd() - 0.5) * 0.15, y, z + (rnd() - 0.5) * 0.15, 0, 0.08, 0, 0.6, 0.012, 0.03, 0.8, [0.97, 0.98, 1], 0);
    }
  }
  function stepParticles(dt) {
    for (let i = 0; i < PN; i++) {
      if (pLife[i] <= 0) { pA[i] = 0; continue; }
      pLife[i] -= dt; pVel[i * 3 + 1] += pGrav[i] * dt;
      pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt;
      const t = 1 - pLife[i] / pMax[i]; pSize[i] = pS0[i] + (pS1[i] - pS0[i]) * t; pA[i] = pA0[i] * (1 - t * t);
      if (pLife[i] <= 0 || pPos[i * 3 + 1] < pFloor[i]) { pLife[i] = 0; pA[i] = 0; pPos[i * 3 + 1] = -5; }
    }
    for (const k of ['position', 'aColor', 'aSize', 'aAlpha']) pGeo.attributes[k].needsUpdate = true;
  }

  // ---- camera, light, sizing ----------------------------------------------------------------
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    const pr = Math.min(devicePixelRatio || 1, S.quality === 0 ? 1 : S.quality === 1 ? 1.5 : 2);
    renderer.setPixelRatio(pr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    pMat.uniforms.uScale.value = h * pr / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)); fit();
  }
  function fit() {
    const rug = S.rug, w = rug ? rug.spec.w : 2, h = rug ? rug.spec.h : 3;
    const ch = canvas.clientHeight || innerHeight, usable = Math.max(0.35, 1 - (S.hud.top + S.hud.bottom) / ch);
    const vf = THREE.MathUtils.degToRad(camera.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
    if (S.view === 'top') {
      const d = Math.max((h * 1.12) / (2 * Math.tan(vf / 2)), (w * 1.12) / (2 * Math.tan(hf / 2)));
      camera.position.set(0, d, 0.001); camera.up.set(0, 0, -1); camera.lookAt(0, 0, 0); tuneDensity(d); return;
    }
    camera.up.set(0, 1, 0);
    if (S.view === 'show') { camera.position.set(0, 2.6, 4.6); camera.lookAt(0, 0.3, 0); return; }
    const tilt = 1.0; // radians above the horizon
    const d = Math.max((h * Math.sin(tilt) * 1.1) / (2 * Math.tan(vf / 2) * usable), (w * 1.18) / (2 * Math.tan(hf / 2)));
    const off = (S.hud.bottom - S.hud.top) / ch * d * Math.tan(vf / 2) * 1.0;
    camera.position.set(0, d * Math.sin(tilt), d * Math.cos(tilt) + off); camera.lookAt(0, 0, off); tuneDensity(d);
  }
  function setView(v) { S.view = v; fit(); }
  // Strands narrower than a pixel shimmer as noise: size them from how many pixels a metre of rug covers.
  function tuneDensity(dist) {
    if (!S.rugMat || !S.rug) return;
    const pxm = renderer.domElement.height / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    S.rugMat.uniforms.uDensity.value = Math.max(60, Math.min(S.rug.mat.pile > 1 ? 230 : 420, pxm / 2.4));
  }
  function setLight(hour, weather, indoor) {
    const t = (hour - 6) / 12; // 0 sunrise .. 1 sunset
    const day = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, t))));
    const night = hour < 5.5 || hour > 18.5;
    const el = Math.max(0.12, day), az = (t - 0.5) * 2.2;
    S.sunDir.set(Math.sin(az) * 0.8, el * 1.1, 0.45).normalize();
    const warm = 1 - day; // warmer near the horizon
    S.sunCol.setRGB(1.0, 0.93 - warm * 0.25, 0.8 - warm * 0.4).multiplyScalar(night ? 0.12 : (weather === 'clear' ? 1.05 : 0.55) * (0.5 + day * 0.6));
    const haze = weather === 'dust' ? new THREE.Color(0.85, 0.66, 0.42) : weather === 'rain' ? new THREE.Color(0.5, 0.55, 0.62) : new THREE.Color(0.55, 0.75, 0.98);
    const sky = S.envKind === 'hall' ? new THREE.Color(0.05, 0.04, 0.06) : night ? new THREE.Color(0.04, 0.06, 0.14) : haze.clone().lerp(new THREE.Color(0.98, 0.62, 0.35), warm * 0.7);
    scene.background = sky; scene.fog = weather === 'dust' && S.envKind === 'yard' ? new THREE.Fog(sky, 3, 16) : null;
    S.sky.copy(indoor ? new THREE.Color(0.75, 0.75, 0.72) : sky);
    if (S.envKind === 'hall') {
      S.amb.setRGB(0.3, 0.27, 0.25); S.sunCol.setRGB(1.1, 0.95, 0.75); S.sunDir.set(0, 1, 0.25).normalize(); spot.intensity = 60; hemi.intensity = 0.25; sun.intensity = 0.2; scene.environmentIntensity = 0.45;
    } else {
      spot.intensity = night || indoor ? 25 : 0;
      const a = night ? 0.3 : indoor ? 0.62 : 0.42 + day * 0.12;
      S.amb.setRGB(a, a * (night ? 1.02 : 1), a * (night ? 1.25 : 1.05));
      if (indoor && !night) S.sunCol.multiplyScalar(0.55);
      hemi.intensity = night ? 0.35 : 0.95; sun.intensity = night ? 0.25 : (weather === 'clear' ? 2.5 : 1.2) * (indoor ? 0.5 : 1) * (0.4 + day * 0.7);
      scene.environmentIntensity = night ? 0.15 : indoor ? 0.55 : 0.35;
    }
    sun.color.copy(S.sunCol).multiplyScalar(1 / Math.max(0.2, Math.max(S.sunCol.r, S.sunCol.g, S.sunCol.b)));
    sun.position.copy(S.sunDir).multiplyScalar(9);
  }

  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.03), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
  // Screen point -> metres from the rug's corner (may be outside the rug) + world x/z.
  function pick(cx, cy) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, hit) || !S.rug) return null;
    return { x: hit.x, z: hit.z, mx: hit.x + S.rug.spec.w / 2, my: hit.z + S.rug.spec.h / 2 };
  }
  let pudT = 0;
  function render(dt = 0.016) {
    S.time += dt; if (S.rugMat) S.rugMat.uniforms.uTime.value = S.time;
    if (S.view === 'show') rugGroup.rotation.y += dt * 0.25;
    pudT -= dt; if (pudDirty && pudT <= 0) { pudTex.needsUpdate = true; pudDirty = false; pudT = 0.15; }
    stepParticles(dt); renderer.render(scene, camera);
  }
  // Top-down picture of the rug only (used for before/after thumbnails).
  function snapshot(px = 256) {
    const prev = S.view, vis = toolGroup.visible, ov = S.rugMat.uniforms.uOverlay.value, sz = renderer.getSize(new THREE.Vector2()), pr = renderer.getPixelRatio(), asp = camera.aspect;
    const w = px, h = Math.round(px * S.rug.spec.h / S.rug.spec.w), tA = S.rugMat.uniforms.uToolA.value.clone();
    toolGroup.visible = false; points.visible = false; puddle.visible = false; S.rugMat.uniforms.uOverlay.value = 0; S.rugMat.uniforms.uToolA.value.set(0, -99, 1, 0);
    renderer.setPixelRatio(1); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    const d = (S.rug.spec.h * 1.02) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    camera.position.set(0, d, 0.001); camera.up.set(0, 0, -1); camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    let url = ''; try { url = canvas.toDataURL('image/webp', 0.8); if (!url.startsWith('data:image/webp')) url = canvas.toDataURL('image/jpeg', 0.8); } catch { /* ignore */ }
    toolGroup.visible = vis; points.visible = true; puddle.visible = S.envKind !== 'hall'; S.rugMat.uniforms.uOverlay.value = ov; S.rugMat.uniforms.uToolA.value.copy(tA);
    renderer.setPixelRatio(pr); renderer.setSize(sz.x, sz.y, false); camera.aspect = asp; camera.updateProjectionMatrix(); S.view = prev; fit();
    return url;
  }
  // Brand watermark laid on the rug's corner so it is part of the recorded time-lapse frames.
  let mark = null;
  function setMark(cv) {
    if (mark) { scene.remove(mark); mark.material.map.dispose(); mark.material.dispose(); mark.geometry.dispose(); mark = null; }
    if (!cv || !S.rug) return;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const w = Math.min(0.7, S.rug.spec.w * 0.42);
    mark = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, toneMapped: false }));
    mark.rotation.x = -Math.PI / 2; mark.position.set(S.rug.spec.w / 2 - w / 2 - 0.03, 0.09, S.rug.spec.h / 2 - w / 4 - 0.03); scene.add(mark);
  }
  const setOverlay = (m) => { if (S.rugMat) S.rugMat.uniforms.uOverlay.value = m; };
  const setQuality = (q) => { S.quality = q; renderer.shadowMap.enabled = q > 0; sun.shadow.mapSize.set(q === 2 ? 2048 : 1024, q === 2 ? 2048 : 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } resize(); };
  setEnv('yard'); setLight(10, 'clear', false);
  return Object.assign(S, { setEnv, setRug, updateMasks, setTool, emit, addPuddle, surfaceAt, resize, fit, setView, setLight, pick, render, snapshot, setOverlay, setQuality, setMark, rugGroup, tools: T });
}
