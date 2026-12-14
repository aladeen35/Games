// «رحلة الواحة» — Oasis Journey, chapters one and two. Boot, world, quests, online play and the frame loop.
import * as THREE from "three";
import { Water, EffectComposer, RenderPass, UnrealBloomPass, OutputPass } from "three/addons";
import * as W from "./world.js";
import { AvatarLib, Avatar } from "./avatars.js";
import { Gear } from "./gear.js";
import { Input, Player, Remote } from "./player.js";
import { connect, newCode, cleanCode, Sender, MAX_PLAYERS } from "./net.js";
import { emptyWorld, mergeWorld, total, bump, STEPS, STORY, stepIndex, GOALS, CARRY, CHAPTERS, chapterOf } from "./quests.js";
import { Sfx } from "./sfx.js";
import { mergeStatic } from "./merge.js";
import { loadPaths, url } from "./paths.js";

const $ = s => document.querySelector(s);
const q = new URLSearchParams(location.search);
const store = {
  get(k, d = null) { try { const v = localStorage.getItem("oasis:v1:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("oasis:v1:" + k, JSON.stringify(v)); } catch { /* storage may be off */ } },
  del(k) { try { localStorage.removeItem("oasis:v1:" + k); } catch { /* storage may be off */ } },
  keys(prefix) { try { return Object.keys(localStorage).filter(k => k.startsWith("oasis:v1:" + prefix)).map(k => k.slice(9)); } catch { return []; } },
};
const touch = matchMedia("(pointer: coarse)").matches;
const TIER = q.get("q") || store.get("quality") || (touch ? "medium" : "high");
const Q = {
  low: { dpr: 1, shadows: 0, palms: 55, grass: 1200, shrubs: 0, water: "simple", post: false, seg: 160, lod: false },
  medium: { dpr: 1.5, shadows: 1024, palms: 80, grass: 2600, shrubs: 0, water: "simple", post: false, seg: 224, lod: false },
  high: { dpr: 2, shadows: 2048, palms: 95, grass: 4800, shrubs: 45, water: "reflect", post: true, seg: 300, lod: true },
}[TIER] || null;
const QT = Q ? TIER : "medium", QS = Q || { dpr: 1.5, shadows: 1024, palms: 80, grass: 2600, shrubs: 0, water: "simple", post: false, seg: 224, lod: false };

/* ---------- renderer ---------- */
const canvas = $("#gl");
let R;
try { R = new THREE.WebGLRenderer({ canvas, antialias: !QS.post, powerPreference: "high-performance" }); }
catch (e) { $("#loadMsg").textContent = "هذا المتصفح لا يدعم الرسوم ثلاثية الأبعاد (WebGL). جرّب Chrome على الجوال أو فعّل تسريع الرسوم."; $("#loadBar").parentElement.hidden = true; throw e; }
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.62;
R.shadowMap.enabled = !!QS.shadows; R.shadowMap.type = THREE.PCFShadowMap;
W.setAniso(Math.min(QT === "high" ? 8 : 4, R.capabilities.getMaxAnisotropy()));
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(52, 1, 0.1, 1600);
let composer = null, bloom = null, resScale = 1;
function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio, QS.dpr) * resScale;
  R.setPixelRatio(pr); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 0.8 ? 60 : 50; cam.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(pr); composer.setSize(w, h); }
}
if (QS.post) {
  composer = new EffectComposer(R, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, cam));
  bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.18, 0.5, 0.95); composer.addPass(bloom);
  composer.addPass(new OutputPass());
}
addEventListener("resize", resize); resize();

/* ---------- loading progress ---------- */
const LM = THREE.DefaultLoadingManager; let loadDone = 0, loadTotal = 1;
LM.onProgress = (_u, a, b) => { loadDone = a; loadTotal = b; $("#loadBar").style.width = Math.round(a / Math.max(1, b) * 100) + "%"; };

/* ---------- sky and sun ---------- */
const sun = new THREE.DirectionalLight(0xffffff, 4.2); sun.castShadow = !!QS.shadows;
if (QS.shadows) { sun.shadow.mapSize.set(QS.shadows, QS.shadows); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; const s = QS.shadows > 1024 ? 30 : 22; Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 220 }); sun.shadow.camera.updateProjectionMatrix(); }
scene.add(sun, sun.target);
// soft sky/ground fill so walls in shade keep their colour
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0xc89a66, 0.55));
const sunDir = new THREE.Vector3(0.5, 0.6, 0.3).normalize();
// the sky ships as an 8-bit log-encoded PNG (artifact pages serve no .hdr): decode it back to linear floats
async function sky() {
  const ROT = 2.35;
  const meta = await (await fetch("assets/sky/day.json")).json();
  const bmp = await createImageBitmap(await (await fetch("assets/sky/day.png")).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const cv = document.createElement("canvas"); cv.width = bmp.width; cv.height = bmp.height; const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bmp, 0, 0);
  // half floats: filterable on every WebGL2 phone (32-bit float textures often are not)
  const px = g.getImageData(0, 0, bmp.width, bmp.height).data, n = bmp.width * bmp.height, data = new Uint16Array(n * 4), L = Math.log(25), lut = new Uint16Array(256), one = THREE.DataUtils.toHalfFloat(1);
  for (let i = 0; i < 256; i++) lut[i] = THREE.DataUtils.toHalfFloat(Math.exp(i / 255 * L) - 1);
  for (let i = 0; i < n; i++) { data[i * 4] = lut[px[i * 4]]; data[i * 4 + 1] = lut[px[i * 4 + 1]]; data[i * 4 + 2] = lut[px[i * 4 + 2]]; data[i * 4 + 3] = one; }
  const t = new THREE.DataTexture(data, bmp.width, bmp.height, THREE.RGBAFormat, THREE.HalfFloatType);
  t.flipY = true; t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(R); const env = pm.fromEquirectangular(t).texture; pm.dispose();
  const rot = new THREE.Euler(0, ROT, 0);
  scene.background = t; scene.environment = env; scene.backgroundRotation.copy(rot); scene.environmentRotation.copy(rot);
  scene.environmentIntensity = 0.9; scene.fog = new THREE.FogExp2(0xe9c9a2, 0.0016);
  sunDir.fromArray(meta.sun.dir).applyEuler(new THREE.Euler(0, -ROT, 0)); if (sunDir.y < 0.25) sunDir.y = 0.25; sunDir.normalize();
  sun.color.fromArray(meta.sun.col).lerp(new THREE.Color(1, 1, 1), 0.35);
}

/* ---------- world ---------- */
const V = W.SPOTS, hY = (x, z) => W.height(x, z);
const ticks = [];
let ground, water, well, sapling, grandma = null, fire, hut, pot, pile, heap;
const items = []; // {id, kind: "d" date | "s" stone | "w" firewood, obj, ring, pos}
const statics = new THREE.Group(); scene.add(statics); // never moves: merged after building
function put(o, x, z, ry = 0, y = 0, parent = scene) { o.position.set(x, hY(x, z) + y, z); o.rotation.y = ry; parent.add(o); return o; }
async function buildWorld() {
  ground = W.terrain({ seg: QS.seg }); scene.add(ground);
  if (QS.water === "reflect") {
    water = new Water(new THREE.CircleGeometry(30, 72), { textureWidth: 512, textureHeight: 512, waterNormals: W.waterNormals(), sunDirection: sunDir.clone(), sunColor: 0xfff0d0, waterColor: 0x0a3a31, distortionScale: 1.1, fog: true });
    water.rotation.x = -Math.PI / 2; water.position.set(W.POND.x, W.POND.y, W.POND.z); water.material.uniforms.size.value = 3.5;
    ticks.push(t => { water.material.uniforms.time.value = t * 0.5; });
  } else { water = W.simpleWater(30); ticks.push(water.userData.tick); }
  scene.add(water);
  const palms = W.palmPlaces(QS.palms);
  W.palms(scene, palms, { lod: QS.lod, shadows: !!QS.shadows });
  W.palms(scene, [{ x: -48, z: 44, ry: 1, s: 1.05, v: 2 }, { x: 60, z: -50, ry: 3, s: 1, v: 1 }], { lod: QS.lod, shadows: false });
  // village: four finished huts around the fire, a thorn fence
  [[V.village.x - 5, V.village.z - 4, 0.6, 2.6, 3.2], [V.village.x + 5, V.village.z - 5, -0.5, 2.2, 2.8], [V.village.x + 7, V.village.z + 4, -1.9, 2.2, 2.8], [V.village.x - 6, V.village.z + 6, 2.2, 2.2, 2.8]]
    .forEach(([x, z, d, r, rh]) => { put(W.tukul({ stage: 3, door: d, r, roofH: rh }), x, z, 0, -0.1, statics); W.COLLIDERS.push({ x, z, r: r + 0.4 }); });
  scene.add(W.zariba(V.village.x, V.village.z, 12.5, -2.2, 2.6));
  fire = W.campfire(scene, new THREE.Vector3(V.fire.x, hY(V.fire.x, V.fire.z) + 0.05, V.fire.z)); ticks.push(fire.userData.tick);
  pot = W.cookPot(); put(pot.group, V.fire.x, V.fire.z, 0, 0.62); ticks.push(pot.tick);
  W.COLLIDERS.push({ x: V.fire.x, z: V.fire.z, r: 0.95 });
  // chapter two's hut: it grows with the shared work
  hut = W.hutSite({ door: 0.9, bricks: GOALS.bricks, straw: GOALS.straw }); put(hut.group, V.build.x, V.build.z, 0, -0.1); W.COLLIDERS.push({ x: V.build.x, z: V.build.z, r: 2.7 });
  pile = put(W.brickPile(50, 4), V.build.x + 3.6, V.build.z + 1.6, 0.6); W.COLLIDERS.push({ x: V.build.x + 3.6, z: V.build.z + 1.6, r: 0.7 });
  [[3.4, -1.8, 0.3], [4.3, -2.4, 0.1]].forEach(([dx, dz, r]) => put(W.strawBundle(), V.build.x + dx, V.build.z + dz, r, 0, statics));
  // the well site and the young palm
  well = W.wellSite(); put(well.group, V.well.x, V.well.z, 0.2, 0); W.COLLIDERS.push({ x: V.well.x, z: V.well.z, r: 1.35 });
  sapling = W.seedling(); put(sapling, V.seedling.x, V.seedling.z, 0.4, -0.02); W.COLLIDERS.push({ x: V.seedling.x, z: V.seedling.z, r: 0.55 });
  // straw heap: the first open spot north of the hut, clear of palm trunks
  V.straw = [[12, 35], [4, 36], [17, 33], [9, 39], [20, 30]].map(([x, z]) => new THREE.Vector3(x, 0, z)).find(p => hY(p.x, p.z) > W.POND.y + 0.3 && !W.COLLIDERS.some(c => Math.hypot(p.x - c.x, p.z - c.z) < c.r + 1.6)) || new THREE.Vector3(15, 0, 31);
  heap = put(W.strawHeap(), V.straw.x, V.straw.z, 0.3); W.COLLIDERS.push({ x: V.straw.x, z: V.straw.z, r: 1.1 });
  // grass around the pond and in the grove
  const r = W.rng(99), gp = [];
  for (let i = 0; i < QS.grass * 2 && gp.length < QS.grass; i++) {
    const ring = r() < 0.6, a = r() * 6.28;
    const R2 = ring ? W.pondR(W.POND.x + Math.cos(a), W.POND.z + Math.sin(a)) - 1.2 + Math.pow(r(), 1.6) * 14 : 8 + Math.pow(r(), 0.8) * 46;
    const x = ring ? W.POND.x + Math.cos(a) * R2 : 4 + Math.cos(a) * R2, z = ring ? W.POND.z + Math.sin(a) * R2 : Math.sin(a) * R2;
    if (hY(x, z) < W.POND.y + 0.05 || [V.village, V.well, V.seedling, V.fire, V.build, V.straw].some(p => Math.hypot(x - p.x, z - p.z) < 4.5)) continue;
    gp.push({ x, z, ry: r() * 6.28, s: 0.6 + r() * 0.7 });
  }
  W.grass(scene, gp);
  // dates under the palms closest to the village and the pond
  const near = palms.map(p => ({ p, d: Math.hypot(p.x - 14, p.z - 6) })).sort((a, b) => a.d - b.d).slice(0, 18).filter((_, i) => i % 2 === 0).slice(0, 10);
  near.forEach(({ p }, i) => {
    let x = p.x, z = p.z; for (let k = 0; k < 8; k++) { const a = i * 1.7 + k * 0.8; x = p.x + Math.cos(a) * 1.3; z = p.z + Math.sin(a) * 1.3; if (hY(x, z) > W.POND.y + 0.1) break; }
    const o = put(W.dateCluster(), x, z, r() * 6, 0.0); addItem("d" + i, "d", o);
  });
  // stones on the dunes between the well and the grove
  const sr = W.rng(31); let si = 0;
  for (let k = 0; k < 200 && si < 12; k++) {
    const a = sr() * 6.28, d = 6 + sr() * 16, x = V.well.x + Math.cos(a) * d, z = V.well.z + Math.sin(a) * d;
    if (hY(x, z) < W.POND.y + 0.2 || W.COLLIDERS.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 1.2) || items.some(it => it.pos.distanceTo(new THREE.Vector3(x, it.pos.y, z)) < 2.5)) continue;
    const o = put(W.stonePickup(si + 3), x, z, sr() * 6, 0.08); addItem("s" + si, "s", o); si++;
  }
  // dry branches for the fire, around the village and the grove
  const wr = W.rng(43); let wi = 0;
  for (let k = 0; k < 300 && wi < 9; k++) {
    const a = wr() * 6.28, d = 9 + wr() * 18, x = V.fire.x - 6 + Math.cos(a) * d, z = V.fire.z + 4 + Math.sin(a) * d;
    if (hY(x, z) < W.POND.y + 0.2 || W.COLLIDERS.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 1) || Math.hypot(x - V.village.x, z - V.village.z) < 13.5 || items.some(it => Math.hypot(it.pos.x - x, it.pos.z - z) < 2.5)) continue;
    const o = put(W.branch(wi), x, z, wr() * 6); addItem("w" + wi, "w", o); wi++;
  }
  // a few props (CC0 models)
  const P = (n, x, z, o) => W.place(scene, n, x, z, { ...o, parent: statics }).catch(e => console.warn(n, e));
  await Promise.all([
    P("stone_fire_pit", V.fire.x, V.fire.z, { s: 1.1, y: -0.02 }),
    P("wooden_bucket_01", V.well.x + 1.9, V.well.z + 1.4, { s: 1 }), P("wooden_bucket_01", V.grandma.x - 1.2, V.grandma.z + 0.5, { s: 1, ry: 1 }),
    P("ceramic_pot", V.grandma.x + 1.1, V.grandma.z - 0.3, { s: 1.2, solid: 0.35 }), P("ceramic_pot", V.village.x + 4, V.village.z - 9, { s: 1.3, solid: 0.3 }),
    P("ceramic_pot", V.village.x - 3, V.village.z - 8.5, { s: 1.2, solid: 0.3 }),
  ]);
  if (QS.shrubs) {
    const sp = []; const rr = W.rng(7);
    for (let i = 0; i < 400 && sp.length < QS.shrubs; i++) { const a = rr() * 6.28, d = 10 + rr() * 50, x = 4 + Math.cos(a) * d, z = Math.sin(a) * d; if (hY(x, z) < W.POND.y + 0.1 || W.COLLIDERS.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 2) || items.some(it => Math.hypot(it.pos.x - x, it.pos.z - z) < 2.5) || [V.well, V.seedling, V.spawn, V.grandma].some(p => Math.hypot(x - p.x, z - p.z) < 6)) continue; sp.push({ x, z, ry: rr() * 6.28, s: 0.7 + rr() * 0.8, y: -0.05 }); }
    await W.scatter(scene, "shrub_03", sp, QT === "high").catch(e => console.warn(e));
  }
  const m = mergeStatic(statics); console.info("static meshes", m.before, "->", m.after);
}
function addItem(id, kind, obj) {
  const ring = W.marker(kind === "s" ? 0.6 : kind === "w" ? 0.65 : 0.55, { d: 0xffd27a, s: 0xbfe7ff, w: 0xff9a4a }[kind]); ring.position.copy(obj.position); ring.position.y += 0.03; scene.add(ring);
  items.push({ id, kind, obj, ring, pos: obj.position.clone() });
}

// a soft light column over the current goal
const beacon = (() => {
  const c = document.createElement("canvas"); c.width = 4; c.height = 128; const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 128, 0, 0); gr.addColorStop(0, "rgba(255,196,90,.8)"); gr.addColorStop(0.6, "rgba(255,196,90,.25)"); gr.addColorStop(1, "rgba(255,196,90,0)"); g.fillStyle = gr; g.fillRect(0, 0, 4, 128);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 9, 16, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, opacity: 0.55 }));
  m.geometry.translate(0, 4.5, 0); m.visible = false; scene.add(m); return m;
})();

/* ---------- people ---------- */
const lib = new AvatarLib("assets/avatars/");
export const LOOKS = [
  { id: "m-sudan-jalabiya", kind: "man", t: "جلابية وعمّة", c: "#f4f1ea" }, { id: "m-thobe-shemagh", kind: "man", t: "ثوب وشماغ", c: "#c8372d" },
  { id: "f-hijab-white", kind: "woman", t: "حجاب أبيض", c: "#e9e4dc" }, { id: "f-sudan-toub-teal", kind: "woman", t: "ثوب سوداني", c: "#1f8f8a" },
  { id: "b-blue", kind: "boy", t: "ولد", c: "#3a6ec9" }, { id: "g-hijab-green", kind: "girl", t: "بنت بحجاب", c: "#3f9a55" },
];
const COLORS = ["#F2C46D", "#3EC1D3", "#9BD45B", "#FF8A65", "#C9A0FF"];
const newId = () => { const a = new Uint32Array(2); crypto.getRandomValues(a); return "p" + a[0].toString(36) + a[1].toString(36).slice(0, 4); };
// players on this device: each has its own id (used in shared progress), name, look and saves ("save-<id>-<room>")
let profiles = store.get("profiles");
if (!Array.isArray(profiles) || !profiles.length) {
  const old = store.get("profile", { name: "", look: 0 }), id = store.get("pid") || newId();
  profiles = [{ id, name: old.name || "", look: old.look | 0 }];
  for (const k of store.keys("save-")) if (!k.startsWith("save-" + id + "-") && /^save-(solo|room-[A-Z0-9]{4})$/.test(k)) { store.set(k.replace("save-", "save-" + id + "-"), store.get(k)); store.del(k); }
  store.set("profiles", profiles); store.set("cur", id);
}
let profile = profiles.find(p => p.id === store.get("cur")) || profiles[0];
let pid = profile.id;
const saveKey = room => "save-" + pid + "-" + room;
const colorOf = id => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };

async function spawnGrandma() {
  const a = new Avatar(lib, { kind: "woman", id: "f-sudan-toub-orange", name: "الجدّة حليمة", color: "#E9A23B" }, { shadows: !!QS.shadows });
  await a.load(); a.root.position.set(V.grandma.x, hY(V.grandma.x, V.grandma.z), V.grandma.z); a.root.rotation.y = Math.atan2(V.spawn.x - V.grandma.x, V.spawn.z - V.grandma.z);
  scene.add(a.root); W.COLLIDERS.push({ x: V.grandma.x, z: V.grandma.z, r: 0.45 }); grandma = a;
}

/* ---------- game state ---------- */
const G = {
  started: false, room: null, transport: null, sender: null, roomKey: "solo",
  world: emptyWorld(), inv: { dates: 0, stones: 0, water: 0, bricks: 0, straw: 0, wood: 0, bowl: 0 }, step: 0, remotes: new Map(), peers: [], dialog: null, near: null, saveAt: 0, intro: 0,
};
let input = null, player = null, me = null; const sfx = new Sfx();

/* ---------- start screen ---------- */
function selectProfile(p) {
  profile = p; pid = p.id; store.set("cur", pid);
  $("#name").value = p.name || "";
  $("#looks").querySelectorAll("button").forEach(b => b.setAttribute("aria-checked", +b.dataset.i === (p.look | 0)));
  renderProfiles();
}
// how far a player has got (solo save), for the player cards
function progressText(p) {
  const sv = store.get("save-" + p.id + "-solo"); if (!sv?.w) return "لم يبدأ بعد";
  const w = emptyWorld(); mergeWorld(w, sv.w); const i = stepIndex(w);
  return i >= STEPS.length ? "أنهى الفصل الثاني" : CHAPTERS[chapterOf(i)].split(" · ")[0] + " · " + toAr(i + 1) + "/" + toAr(STEPS.length);
}
function renderProfiles() {
  const box = $("#profiles"); box.textContent = "";
  for (const p of profiles) {
    const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", p.id === pid);
    const look = LOOKS[p.look | 0] || LOOKS[0];
    const im = document.createElement("img"); im.src = url("assets/looks/" + look.id + ".webp"); im.alt = ""; im.onerror = () => im.remove();
    const n = document.createElement("b"); n.textContent = p.name || "لاعب جديد";
    const sm = document.createElement("small"); sm.textContent = progressText(p);
    const tx = document.createElement("span"); tx.append(n, sm); b.append(im, tx);
    b.onclick = () => selectProfile(p); box.append(b);
  }
  const add = document.createElement("button"); add.type = "button"; add.className = "add"; add.textContent = "+ لاعب جديد";
  add.onclick = () => { if (profiles.length >= 8) { $("#startMsg").textContent = "يكفي ثمانية لاعبين على هذا الجهاز"; return; } const p = { id: newId(), name: "", look: 0 }; profiles.push(p); store.set("profiles", profiles); selectProfile(p); $("#name").focus(); };
  box.append(add);
}
function startScreen() {
  $("#name").value = profile.name || "";
  const box = $("#looks");
  box.innerHTML = LOOKS.map((l, i) => `<button role="radio" aria-checked="${i === profile.look}" data-i="${i}"><img src="${url("assets/looks/" + l.id + ".webp")}" alt="" width="200" height="280" decoding="async"><span>${l.t}</span></button>`).join("");
  box.querySelectorAll("img").forEach(im => { im.onerror = () => im.replaceWith(Object.assign(document.createElement("i"), { style: "background:" + LOOKS[+im.parentElement.dataset.i].c })); });
  box.onclick = e => { const b = e.target.closest("button"); if (!b) return; profile.look = +b.dataset.i; store.set("profiles", profiles); box.querySelectorAll("button").forEach(x => x.setAttribute("aria-checked", x === b)); renderProfiles(); };
  $("#name").onchange = () => { profile.name = ($("#name").value || "").trim().slice(0, 14); store.set("profiles", profiles); renderProfiles(); };
  renderProfiles();
  const last = store.get("lastRoom"); if (last) $("#code").value = last;
  $("#solo").onclick = () => begin(null);
  $("#create").onclick = () => begin(newCode());
  $("#joinForm").onsubmit = e => { e.preventDefault(); const c = cleanCode($("#code").value); if (c.length !== 4) { $("#startMsg").textContent = "رمز الغرفة أربعة أحرف إنجليزية"; return; } begin(c); };
  $("#code").oninput = e => { e.target.value = cleanCode(e.target.value); };
  $("#load").classList.add("hidden"); $("#start").classList.remove("hidden");
  if (q.get("auto")) begin(q.get("room") ? cleanCode(q.get("room")) : null);
}

async function begin(code) {
  if (G.started) return; G.started = true;
  sfx.unlock();
  profile.name = ($("#name").value || "").trim().slice(0, 14) || "ضيف"; store.set("profiles", profiles); store.set("cur", pid);
  const look = LOOKS[profile.look] || LOOKS[0];
  $("#startMsg").textContent = code ? "نتصل بالغرفة…" : "";
  if (code) {
    const t = await connect(code, pid, { prefer: q.get("net") || "auto" });
    if (t) { G.transport = t; G.room = code; G.roomKey = "room-" + code; store.set("lastRoom", code); }
    else toast("اللعب الجماعي غير متاح هنا، ستلعب وحدك الآن");
  }
  // restore progress for this room (or solo)
  const saved = store.get(saveKey(G.roomKey));
  if (saved) { mergeWorld(G.world, saved.w); Object.assign(G.inv, saved.inv || {}); }
  me = new Avatar(lib, { kind: look.kind, id: look.id, name: "", color: colorOf(pid) }, { shadows: !!QS.shadows });
  await me.load(); scene.add(me.root); new Gear(me);
  player = new Player(me, cam);
  const sp = saved?.pos || [V.spawn.x, V.spawn.z, Math.atan2(V.grandma.x - V.spawn.x, V.grandma.z - V.spawn.z)];
  player.place(sp[0], sp[1], sp[2]);
  for (const k of Object.keys(G.inv)) G.inv[k] = Math.max(0, Math.min(9, G.inv[k] | 0)); carried();
  player.camPos.copy(cam.position); player.camLook.set(V.village.x, 2, V.village.z); player.intro = 3;
  input = new Input(canvas, $("#joy"), $("#act"));
  $("#start").classList.add("hidden"); $("#hud").classList.remove("hidden");
  if (G.transport) {
    $("#roomTag").classList.remove("hidden"); $("#roomCode").textContent = G.room;
    G.sender = new Sender(G.transport, 8);
    let first = true;
    G.transport.start(peers => {
      if (first) { first = false; if (peers.length >= MAX_PLAYERS) { toast("الغرفة ممتلئة (أربعة لاعبين)، ستلعب وحدك"); G.transport.leave(); G.transport = null; G.sender = null; $("#roomTag").classList.add("hidden"); updatePlayers(); return; } }
      onPeers(peers);
    });
    if (G.transport.kind === "local" && !globalThis.claude) toast("وضع تجريبي: الغرفة تعمل بين نوافذ هذا المتصفح فقط");
    else toast("شارك الرمز " + G.room + " مع عائلتك");
  }
  G.step = stepIndex(G.world); applyWorld(true); updateQuest(true); updatePlayers(); updateInv();
  if (G.step === 0) setTimeout(() => toast("اذهب إلى الجدّة حليمة قرب النار"), 3200);
}

/* ---------- online ---------- */
function onPeers(peers) {
  const seen = new Set(); let changed = false;
  for (const p of peers.slice(0, MAX_PLAYERS - 1)) {
    const s = p.state; if (!s || typeof s !== "object") continue;
    const id = String(s.pid || p.id).slice(0, 24); seen.add(id);
    if (mergeWorld(G.world, s.wd)) changed = true;
    let r = G.remotes.get(id);
    const lookI = LOOKS.findIndex(l => l.id === s.a); const look = LOOKS[lookI < 0 ? 0 : lookI];
    const name = String(s.n || "ضيف").slice(0, 14);
    if (!r) {
      const av = new Avatar(lib, { kind: look.kind, id: look.id, name, color: colorOf(id) }, { shadows: false });
      new Gear(av); r = new Remote(av); r.name = name; r.look = look.id; G.remotes.set(id, r); scene.add(av.root); av.load();
      toast(name + " انضمّ إلى الواحة"); sfx.join();
    }
    if (Array.isArray(s.p) && s.p.length >= 3 && s.p.every(Number.isFinite)) r.target(s.p[0], s.p[1], s.p[2], s.w ? 1 : 0);
    if (Array.isArray(s.c) && s.c.length >= 4) {
      const c = s.c.slice(0, 8).map(v => Math.max(0, Math.min(9, v | 0))), prev = r.av.gear.state.bucket;
      r.av.gear.set({ dates: c[0], stones: Math.min(CARRY.stones, c[1]), bucket: Math.min(2, c[2]), tool: Math.min(2, c[3]), bricks: Math.min(CARRY.bricks, c[4] || 0), straw: Math.min(1, c[5] || 0), wood: Math.min(CARRY.wood, c[6] || 0), bowl: Math.min(1, c[7] || 0) });
      if (prev === 1 && c[2] === 2 && r.x !== null && Math.hypot(r.x - V.well.x, r.z - V.well.z) < 4) well.pull(); // they drew water
    }
  }
  for (const [id, r] of G.remotes) if (!seen.has(id)) { r.av.dispose(); G.remotes.delete(id); toast(r.name + " غادر"); }
  G.peers = peers;
  if (changed) applyWorld();
  updatePlayers();
}
function netState() {
  return { pid, n: profile.name, a: LOOKS[profile.look]?.id, p: [+player.x.toFixed(2), +player.z.toFixed(2), +player.yaw.toFixed(2)], w: player.workT > 0 ? 1 : 0, c: gearState(), wd: G.world };
}
// what the player holds: [dates, stones, bucket 0 none/1 empty/2 full, tool 1 hoe/2 stirring stick, bricks, straw, wood, bowl]
function gearState() {
  const S = STEPS[G.step]?.id, I = G.inv, tool = player.workT > 0 ? { hoe: 1, stir: 2 }[player.tool] || 0 : 0;
  return [Math.min(9, I.dates), I.stones, S === "water" || S === "pour" ? (I.water ? 2 : 1) : 0, tool, I.bricks, I.straw, I.wood, I.bowl];
}

/* ---------- world progress → visuals ---------- */
function applyWorld(first = false) {
  const want = STEPS[stepIndex(G.world)]?.target;
  const ringFor = { d: "dates", s: "stones", w: "wood" };
  for (const it of items) { const got = !!G.world.got[it.id]; it.obj.visible = !got; it.ring.visible = !got && ringFor[it.kind] === want; }
  const dug = total(G.world, "dig"), stones = total(G.world, "stone"), water2 = total(G.world, "water");
  const step = stepIndex(G.world);
  well.set({ dug, stones, done: stones >= GOALS.stones });
  ground.userData.U.digR.value = dug > 0 ? 0.93 : 0;
  const g = Math.min(water2, GOALS.water) / GOALS.water; sapling.userData.crown.scale.setScalar(0.6 + g * 1.4);
  // chapter two: hut, brick pile, fire, pot
  const W2 = k => total(G.world, k), bricks = W2("brick"), wood = W2("wood"), stir = W2("stir");
  hut.set({ b: bricks, s: W2("straw") });
  pile.count = Math.max(8, pile.userData.full - bricks - G.inv.bricks);
  const meet2 = STEPS.findIndex(x => x.id === "meet2"), woodI = STEPS.findIndex(x => x.id === "wood");
  // the fire burns in chapter one, goes out overnight, and is lit again with the firewood
  fire.userData.level = step < meet2 ? 1 : step <= woodI ? 0.05 + 0.95 * Math.min(1, wood / GOALS.wood) : 1;
  pot.set({ water: W2("pour") > 0, cooked: Math.min(1, stir / GOALS.stir) });
  if (step !== G.step) {
    const prev = G.step; G.step = step;
    if (!first && step > prev) {
      const done = STEPS[prev]; sfx.done();
      if (step >= STEPS.length) win("انتهى الفصل الثاني!", "بيتٌ جديد ونارٌ وعصيدة. بارك الله فيكم.");
      else if (chapterOf(step) > chapterOf(prev)) win("انتهى الفصل الأول!", "بدأ الفصل الثاني: البيت والنار. كلّم الجدّة حليمة.");
      else win("أحسنت!", done.title + " ✓");
    }
    updateQuest(true);
  } else updateQuest();
  save();
}
function save(force = false) {
  if (G.resetting) return;
  const now = performance.now(); if (!force && now - G.saveAt < 2500) return; G.saveAt = now;
  if (player) store.set(saveKey(G.roomKey), { w: G.world, inv: G.inv, pos: [+player.x.toFixed(2), +player.z.toFixed(2), +player.yaw.toFixed(2)] });
}
addEventListener("pagehide", () => save(true));
document.addEventListener("visibilitychange", () => { if (document.hidden) save(true); });

/* ---------- interactions ---------- */
const IC = { talk: "#i-talk", dig: "#i-dig", stone: "#i-stone", drop: "#i-drop", hand: "#i-hand", date: "#i-date", brick: "#i-brick", straw: "#i-straw", wood: "#i-wood", stir: "#i-stir", bowl: "#i-bowl" };
const V3 = p => new THREE.Vector3(p.x, 0, p.z);
function interactables() {
  const out = [], st = G.step, S = STEPS[st]?.id;
  const gp = new THREE.Vector3(V.grandma.x, 0, V.grandma.z);
  if (grandma) {
    if (S === "back" && G.inv.dates > 0) out.push({ pos: gp, r: 2.6, label: "أعطِ التمر", icon: "date", act: () => talk("back") });
    else if (S === "serve" && G.inv.bowl) out.push({ pos: gp, r: 2.6, label: "قدّم العصيدة", icon: "bowl", act: () => talk("serve") });
    else out.push({ pos: gp, r: 2.6, label: "تحدّث", icon: "talk", act: () => talk({ meet: "meet", meet2: "meet2", back: "needDates" }[S] || (st >= STEPS.length ? "done2" : "idle")) });
  }
  for (const it of items) {
    if (G.world.got[it.id]) continue;
    if (it.kind === "d") out.push({ pos: it.pos, r: 1.5, label: "التقط التمر", icon: "date", act: () => pick(it) });
    else if (it.kind === "w") { if (S === "wood") out.push({ pos: it.pos, r: 1.5, label: G.inv.wood >= CARRY.wood ? "يداك ممتلئتان" : "التقط الحطب", icon: "wood", act: () => pick(it), off: G.inv.wood >= CARRY.wood }); }
    else if (S === "stones" && total(G.world, "stone") + G.inv.stones < GOALS.stones + 4) out.push({ pos: it.pos, r: 1.5, label: G.inv.stones >= 3 ? "يداك ممتلئتان" : "احمل الحجر", icon: "stone", act: () => pick(it), off: G.inv.stones >= 3 });
  }
  const wp = new THREE.Vector3(V.well.x, 0, V.well.z);
  if (S === "dig") out.push({ pos: wp, r: 2.5, label: "احفر", icon: "dig", hold: true, act: dig });
  else if (S === "stones" && G.inv.stones > 0) out.push({ pos: wp, r: 2.6, label: "ضع الحجارة", icon: "stone", act: placeStones });
  else if ((S === "water" || S === "pour") && !G.inv.water && !G.filling) out.push({ pos: wp, r: 2.6, label: "املأ الدلو", icon: "drop", act: fill });
  if (S === "water" && G.inv.water) out.push({ pos: V3(V.seedling), r: 2.2, label: "اسقِ النخلة", icon: "drop", act: waterPalm });
  // chapter two
  const pileP = new THREE.Vector3(V.build.x + 3.6, 0, V.build.z + 1.6), hutP = V3(V.build), fireP = V3(V.fire);
  if (S === "bricks") {
    const need = GOALS.bricks - total(G.world, "brick") - G.inv.bricks;
    if (need > 0 || !G.inv.bricks) out.push({ pos: pileP, r: 1.9, label: G.inv.bricks >= CARRY.bricks ? "يداك ممتلئتان" : "احمل الطوب", icon: "brick", act: takeBrick, off: G.inv.bricks >= CARRY.bricks || need <= 0 });
    if (G.inv.bricks) out.push({ pos: hutP, r: 4.0, label: "ضع الطوب في الجدار", icon: "brick", act: placeBricks });
  }
  if (S === "straw") {
    if (!G.inv.straw) out.push({ pos: V3(V.straw), r: 2.4, label: "احمل حزمة قش", icon: "straw", act: takeStraw });
    else out.push({ pos: hutP, r: 4.0, label: "ضع القش على السقف", icon: "straw", act: placeStraw });
  }
  if (S === "wood" && G.inv.wood) out.push({ pos: fireP, r: 2.4, label: "ضع الحطب في النار", icon: "wood", act: feedFire });
  if (S === "pour" && G.inv.water) out.push({ pos: fireP, r: 2.4, label: "اسكب الماء في القدر", icon: "drop", act: pour });
  if (S === "stir") out.push({ pos: fireP, r: 2.4, label: "حرّك", icon: "stir", hold: true, act: stirPot });
  if (S === "serve" && !G.inv.bowl) out.push({ pos: fireP, r: 2.4, label: "اغرف العصيدة", icon: "bowl", act: ladle });
  return out;
}
function nearest() {
  let best = null, bd = 1e9;
  for (const o of interactables()) { const d = Math.hypot(o.pos.x - player.x, o.pos.z - player.z); if (d < o.r && d < bd) { bd = d; best = o; } }
  return best;
}
function pick(it) {
  if (it.kind === "s" && G.inv.stones >= CARRY.stones) { toast("تستطيع حمل ثلاثة حجارة فقط"); return; }
  if (it.kind === "w" && G.inv.wood >= CARRY.wood) { toast("تستطيع حمل ثلاثة أعواد فقط"); return; }
  player.face = it.pos; player.doWork(0.45);
  G.world.got[it.id] = 1;
  if (it.kind === "d") { G.inv.dates++; floatText("+١ تمر"); sfx.pick(); } else if (it.kind === "w") { G.inv.wood++; floatText("+١ حطب"); sfx.pick(); } else { G.inv.stones++; floatText("+١ حجر"); sfx.stone(); }
  carried(); updateInv(); applyWorld(); pushNet(true);
}
function dig() {
  if (player.workT > 0) return;
  player.face = new THREE.Vector3(V.well.x, 0, V.well.z); player.doWork(0.7); player.tool = "hoe"; pushNet(true);
  setTimeout(() => { bump(G.world, "dig", pid); sfx.dig(); dust(); const n = total(G.world, "dig"); if (n < GOALS.digs) floatText(toAr(n) + " / " + toAr(GOALS.digs)); else floatText("ظهر الماء!"); applyWorld(); pushNet(true); }, 380);
}
function placeStones() {
  player.face = new THREE.Vector3(V.well.x, 0, V.well.z); player.doWork(0.8);
  const n = Math.min(G.inv.stones, GOALS.stones - total(G.world, "stone"));
  bump(G.world, "stone", pid, Math.max(0, n)); G.inv.stones = 0; carried(); sfx.stone(); floatText("+" + toAr(n) + " حجارة للحافة");
  updateInv(); applyWorld(); pushNet(true);
}
// the well's own bucket goes down on its rope and comes back full, then is poured into the player's bucket
function fill() {
  if (G.filling) return; G.filling = true;
  player.face = new THREE.Vector3(V.well.x, 0, V.well.z); player.doWork(2.2); player.tool = null; well.pull(); sfx.dig();
  setTimeout(() => { G.filling = false; G.inv.water = 1; sfx.water(); floatText("امتلأ الدلو"); updateInv(); pushNet(true); save(true); }, 2100);
}
function waterPalm() {
  player.face = new THREE.Vector3(V.seedling.x, 0, V.seedling.z); player.doWork(1.0); G.inv.water = 0; bump(G.world, "water", pid); sfx.water();
  const n = total(G.world, "water"); floatText(n >= GOALS.water ? "النخلة ارتوت!" : "سقيتها " + toAr(n) + " / " + toAr(GOALS.water)); updateInv(); applyWorld(); pushNet(true);
}
// a loaded player walks a little slower
function carried() { const I = G.inv; player.carry = I.stones + I.bricks + I.wood + I.straw + I.bowl; }
function workAt(p, sec, tool = null) { player.face = V3(p); player.doWork(sec); player.tool = tool; }
function takeBrick() {
  if (G.inv.bricks >= CARRY.bricks) return;
  workAt({ x: V.build.x + 3.6, z: V.build.z + 1.6 }, 0.45); G.inv.bricks++; sfx.stone(); floatText("+١ طوبة");
  carried(); updateInv(); applyWorld(); pushNet(true); save(true);
}
function placeBricks() {
  workAt(V.build, 0.9); const n = Math.min(G.inv.bricks, GOALS.bricks - total(G.world, "brick"));
  bump(G.world, "brick", pid, Math.max(0, n)); G.inv.bricks = 0; carried(); sfx.stone(); dust(V.build, 2.4);
  floatText("الجدار يرتفع: " + toAr(Math.min(GOALS.bricks, total(G.world, "brick"))) + " / " + toAr(GOALS.bricks)); updateInv(); applyWorld(); pushNet(true);
}
function takeStraw() { workAt(V.straw, 0.6); G.inv.straw = 1; sfx.pick(); floatText("حملت حزمة قش"); carried(); updateInv(); pushNet(true); save(true); }
function placeStraw() {
  workAt(V.build, 0.9); bump(G.world, "straw", pid); G.inv.straw = 0; carried(); sfx.pick();
  floatText("السقف: " + toAr(Math.min(GOALS.straw, total(G.world, "straw"))) + " / " + toAr(GOALS.straw)); updateInv(); applyWorld(); pushNet(true);
}
function feedFire() {
  workAt(V.fire, 0.8); const n = Math.min(G.inv.wood, GOALS.wood - total(G.world, "wood"));
  bump(G.world, "wood", pid, Math.max(0, n)); G.inv.wood = 0; carried(); sfx.done();
  const t = total(G.world, "wood"); floatText(t >= GOALS.wood ? "اشتعلت النار!" : "النار تكبر: " + toAr(t) + " / " + toAr(GOALS.wood)); updateInv(); applyWorld(); pushNet(true);
}
function pour() { workAt(V.fire, 1.0); G.inv.water = 0; bump(G.world, "pour", pid); sfx.water(); floatText("الماء في القدر"); updateInv(); applyWorld(); pushNet(true); }
function stirPot() {
  if (player.workT > 0) return;
  workAt(V.fire, 0.75, "stir"); pushNet(true);
  setTimeout(() => { bump(G.world, "stir", pid); sfx.dig(); const n = total(G.world, "stir"); floatText(n >= GOALS.stir ? "نضجت العصيدة!" : toAr(Math.min(n, GOALS.stir)) + " / " + toAr(GOALS.stir)); applyWorld(); pushNet(true); }, 420);
}
function ladle() { workAt(V.fire, 0.7); G.inv.bowl = 1; sfx.pick(); floatText("امتلأ الصحن"); carried(); updateInv(); pushNet(true); save(true); }
function talk(kind) {
  if (kind === "needDates") { openDialog(["أين التمر يا صغيري؟ العذوق تحت النخيل، تلمع بحلقة ذهبية."], null); return; }
  const lines = STORY[kind] || STORY.idle;
  openDialog(lines, () => {
    if (kind === "meet") bump(G.world, "talk", pid);
    if (kind === "back") { bump(G.world, "gave", pid); G.inv.dates = 0; updateInv(); }
    if (kind === "meet2") bump(G.world, "talkb", pid);
    if (kind === "serve") { bump(G.world, "serve", pid); G.inv.bowl = 0; carried(); updateInv(); }
    applyWorld(); pushNet(true);
  });
  if (grandma?.real) grandma.emote("wave");
}
function openDialog(lines, done) {
  G.dialog = { lines, i: 0, done }; input.enabled = false;
  $("#dlg").classList.remove("hidden"); $("#dlgTxt").textContent = lines[0]; $("#dlgNext").textContent = lines.length > 1 ? "التالي" : "حسنًا"; $("#dlgNext").focus({ preventScroll: true });
}
$("#dlgNext").onclick = () => {
  const d = G.dialog; if (!d) return; d.i++;
  if (d.i < d.lines.length) { $("#dlgTxt").textContent = d.lines[d.i]; $("#dlgNext").textContent = d.i === d.lines.length - 1 ? "حسنًا" : "التالي"; return; }
  $("#dlg").classList.add("hidden"); G.dialog = null; input.enabled = true; canvas.focus({ preventScroll: true }); d.done?.();
};
function pushNet(force = false) { if (G.sender && player) G.sender.push(netState(), force); }

/* ---------- small effects ---------- */
const dustGeo = new THREE.BufferGeometry(); const dustPts = new Float32Array(30 * 3); dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPts, 3));
const dustM = new THREE.PointsMaterial({ color: 0xc8a070, size: 0.09, transparent: true, opacity: 0, depthWrite: false });
const dustP = new THREE.Points(dustGeo, dustM); dustP.frustumCulled = false; scene.add(dustP); const dustV = new Float32Array(30 * 3); let dustT = 0;
function dust(at = V.well, spread = 1.2) {
  const c = new THREE.Vector3(at.x, hY(at.x, at.z) + 0.3, at.z);
  for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, d = spread > 2 ? spread * (0.9 + Math.random() * 0.25) : Math.random() * spread * 0.7; dustPts.set([c.x + Math.cos(a) * d, c.y + (spread > 2 ? 1 : 0), c.z + Math.sin(a) * d], i * 3); dustV.set([(Math.random() - 0.5) * 1.5, 1 + Math.random() * 1.6, (Math.random() - 0.5) * 1.5], i * 3); }
  dustT = 1; dustM.opacity = 0.9;
}
function stepDust(dt) {
  if (dustT <= 0) return; dustT -= dt * 1.2; dustM.opacity = Math.max(0, dustT) * 0.9;
  for (let i = 0; i < 30; i++) { dustV[i * 3 + 1] -= 4 * dt; for (let k = 0; k < 3; k++) dustPts[i * 3 + k] += dustV[i * 3 + k] * dt; }
  dustGeo.attributes.position.needsUpdate = true;
}

/* ---------- HUD ---------- */
const toAr = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
function toast(text) { const d = document.createElement("div"); d.textContent = text; $("#toasts").append(d); setTimeout(() => d.remove(), 2700); while ($("#toasts").children.length > 3) $("#toasts").firstChild.remove(); }
const floatText = toast;
let winT = 0;
function win(t, s) { $("#winT").textContent = t; $("#winS").textContent = s; $("#win").classList.remove("hidden"); clearTimeout(winT); winT = setTimeout(() => $("#win").classList.add("hidden"), 3800); }
function updateQuest(changed = false) {
  const st = G.step, S = STEPS[st];
  $("#qChap").textContent = CHAPTERS[chapterOf(st)];
  if (!S) { $("#qTitle").textContent = "انتهى الفصل الثاني"; $("#qHint").textContent = "تجوّل في الواحة مع عائلتك، والفصول القادمة في الطريق."; $("#qProg").classList.add("hidden"); return; }
  if (changed) { $("#qTitle").textContent = S.title; $("#qHint").textContent = S.hint; }
  if (S.goal) { const h = Math.min(S.goal, S.have(G.world)); $("#qProg").classList.remove("hidden"); $("#qBar").style.width = (h / S.goal * 100) + "%"; $("#qNum").textContent = toAr(h) + " / " + toAr(S.goal); }
  else $("#qProg").classList.add("hidden");
}
function updateInv() {
  const ch = [];
  if (G.inv.dates) ch.push(`<span><svg><use href="#i-date"/></svg>${toAr(G.inv.dates)} تمر</span>`);
  if (G.inv.stones) ch.push(`<span><svg><use href="#i-stone"/></svg>${toAr(G.inv.stones)} حجارة</span>`);
  if (G.inv.water) ch.push(`<span><svg><use href="#i-drop"/></svg>دلو ماء</span>`);
  if (G.inv.bricks) ch.push(`<span><svg><use href="#i-brick"/></svg>${toAr(G.inv.bricks)} طوب</span>`);
  if (G.inv.straw) ch.push(`<span><svg><use href="#i-straw"/></svg>حزمة قش</span>`);
  if (G.inv.wood) ch.push(`<span><svg><use href="#i-wood"/></svg>${toAr(G.inv.wood)} حطب</span>`);
  if (G.inv.bowl) ch.push(`<span><svg><use href="#i-bowl"/></svg>صحن عصيدة</span>`);
  $("#inv").innerHTML = ch.join("");
}
function updatePlayers() {
  const ul = $("#players"); ul.textContent = "";
  const rows = [[profile.name + " (أنت)", colorOf(pid)], ...[...G.remotes].map(([id, r]) => [r.name, colorOf(id)])];
  if (!G.transport) rows.length = 1;
  for (const [n, c] of rows) { const li = document.createElement("li"); const i = document.createElement("i"); i.style.background = c; li.append(i, document.createTextNode(n)); ul.append(li); }
}
$("#copyCode").onclick = async () => { try { await navigator.clipboard.writeText(G.room); toast("نُسخ الرمز"); } catch { toast("الرمز: " + G.room); } };
$("#menuBtn").onclick = () => { $("#menu").classList.remove("hidden"); if (input) input.enabled = false; $("#qual").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.q === QT)); };
$("#menuClose").onclick = () => { $("#menu").classList.add("hidden"); if (input && !G.dialog) input.enabled = true; };
$("#qual").onclick = e => { const b = e.target.closest("button"); if (!b || b.dataset.q === QT) return; store.set("quality", b.dataset.q); save(true); location.reload(); };
$("#leave").onclick = () => { save(true); G.transport?.leave(); location.reload(); };
// start over: wipes this player's saves (solo and rooms); a second tap within 6 s confirms
let resetArm = 0;
$("#reset").onclick = () => {
  const b = $("#reset");
  if (performance.now() - resetArm > 6000) { resetArm = performance.now(); b.textContent = "اضغط مرة أخرى للتأكيد"; b.classList.add("warn"); setTimeout(() => { if (performance.now() - resetArm >= 6000) { b.textContent = "ابدأ من جديد"; b.classList.remove("warn"); } }, 6100); return; }
  G.resetting = true; for (const k of store.keys("save-" + pid + "-")) store.del(k);
  G.transport?.leave(); location.reload();
};

// minimap: north-up, 45 m around the player
const mini = $("#mini"), mg = mini.getContext("2d");
function drawMini(target) {
  const S = mini.width, C = S / 2, sc = C / 45, px = player.x, pz = player.z;
  const m = (x, z) => [C + (x - px) * sc, C + (z - pz) * sc];
  mg.save(); mg.clearRect(0, 0, S, S); mg.beginPath(); mg.arc(C, C, C, 0, 7); mg.clip();
  mg.fillStyle = "#dcb57c"; mg.fillRect(0, 0, S, S);
  mg.fillStyle = "#9bb36a"; mg.beginPath(); { const [x, y] = m(4, 2); mg.arc(x, y, 50 * sc, 0, 7); } mg.fill();
  mg.fillStyle = "#2f8f9a"; mg.beginPath(); for (let a = 0; a <= 6.3; a += 0.2) { const r = W.pondR(W.POND.x + Math.cos(a), W.POND.z + Math.sin(a)) - 3; const [x, y] = m(W.POND.x + Math.cos(a) * r, W.POND.z + Math.sin(a) * r); a ? mg.lineTo(x, y) : mg.moveTo(x, y); } mg.fill();
  mg.fillStyle = "#8a5a32"; for (const c of W.COLLIDERS) if (c.r > 1.2 && c !== W.COLLIDERS.find(k => k.x === V.well.x)) { const [x, y] = m(c.x, c.z); mg.beginPath(); mg.arc(x, y, c.r * sc, 0, 7); mg.fill(); }
  { const [x, y] = m(V.well.x, V.well.z); mg.strokeStyle = "#0D4B4A"; mg.lineWidth = 3; mg.beginPath(); mg.arc(x, y, 5, 0, 7); mg.stroke(); }
  if (target) { const [x, y] = m(target.x, target.z); mg.fillStyle = "#fff"; mg.beginPath(); mg.arc(x, y, 7, 0, 7); mg.fill(); mg.fillStyle = "#E9A23B"; mg.beginPath(); mg.arc(x, y, 4.5, 0, 7); mg.fill(); }
  for (const [id, r] of G.remotes) if (r.x !== null) { const [x, y] = m(r.x, r.z); mg.fillStyle = colorOf(id); mg.strokeStyle = "#fff"; mg.lineWidth = 2; mg.beginPath(); mg.arc(x, y, 6, 0, 7); mg.fill(); mg.stroke(); }
  mg.translate(C, C); mg.rotate(-player.yaw + Math.PI); mg.fillStyle = "#fff"; mg.strokeStyle = "#E5482F"; mg.lineWidth = 3; mg.beginPath(); mg.moveTo(0, -10); mg.lineTo(7, 8); mg.lineTo(0, 4); mg.lineTo(-7, 8); mg.closePath(); mg.fill(); mg.stroke();
  mg.restore();
}
function goalPos() {
  const S = STEPS[G.step]; if (!S) return null;
  if (S.target === "grandma") return V.grandma;
  if (S.target === "well") return V.well;
  if (S.target === "seedling") return G.inv.water ? V.seedling : V.well;
  if (S.target === "stones" && G.inv.stones >= CARRY.stones) return V.well;
  const I = G.inv, pileP = { x: V.build.x + 3.6, z: V.build.z + 1.6 };
  if (S.target === "bricks") return I.bricks >= CARRY.bricks || (I.bricks && total(G.world, "brick") + I.bricks >= GOALS.bricks) ? V.build : pileP;
  if (S.target === "straw") return I.straw ? V.build : V.straw;
  if (S.target === "pot") return S.id === "pour" && !I.water ? V.well : V.fire;
  if (S.target === "serve") return I.bowl ? V.grandma : V.fire;
  if (S.target === "wood" && (I.wood >= CARRY.wood || (I.wood && total(G.world, "wood") + I.wood >= GOALS.wood))) return V.fire;
  const kind = { dates: "d", stones: "s", wood: "w" }[S.target]; if (!kind) return null;
  let best = null, bd = 1e9; for (const it of items) if (it.kind === kind && !G.world.got[it.id]) { const d = Math.hypot(it.pos.x - player.x, it.pos.z - player.z); if (d < bd) { bd = d; best = it.pos; } }
  if (S.target === "stones" && !best && G.inv.stones) return V.well;
  if (S.target === "wood" && !best && G.inv.wood) return V.fire;
  return best;
}

/* ---------- frame loop ---------- */
const clock = new THREE.Timer(); let t = 0, fpsAcc = 0, fpsN = 0, hudAt = 0, lastNear = null;
function frame() {
  clock.update(); const dt = Math.min(0.05, clock.getDelta()); t += dt;
  for (const f of ticks) f(t);
  for (const it of items) if (it.ring.visible) { it.obj.rotation.y += dt * 0.6; it.ring.material.opacity = 0.55 + 0.3 * Math.sin(t * 3); }
  stepDust(dt); well?.tick(dt);
  if (player) {
    if (player.workT <= 0) player.tool = null;
    const gs = gearState(); me.gear.set({ dates: gs[0], stones: gs[1], bucket: gs[2], tool: gs[3], bricks: gs[4], straw: gs[5], wood: gs[6], bowl: gs[7] });
    player.step(dt, input);
    for (const r of G.remotes.values()) r.step(dt);
    if (grandma) { const d = Math.hypot(player.x - V.grandma.x, player.z - V.grandma.z); grandma.update(dt, { lookAt: d < 7 ? new THREE.Vector3(player.x, hY(player.x, player.z) + me.height * 0.9, player.z) : null }); }
    // interaction button
    const near = G.dialog ? null : nearest();
    if (near?.label !== lastNear?.label || !!near !== !!lastNear) {
      $("#act").classList.toggle("hidden", !near); if (near) { $("#actTxt").textContent = near.label; $("#actIco").setAttribute("href", IC[near.icon] || IC.hand); $("#act").classList.toggle("pulse", !near.off); }
    }
    lastNear = near;
    if (near && !near.off && (input.takeTap() || (near.hold && input.action))) near.act(); else input.takeTap();
    // shadows follow the player
    if (QS.shadows) { const c = new THREE.Vector3(player.x, hY(player.x, player.z), player.z); sun.position.copy(c).addScaledVector(sunDir, 90); sun.target.position.copy(c); }
    const gp = goalPos(); beacon.visible = !!gp; if (gp) { beacon.position.set(gp.x, hY(gp.x, gp.z), gp.z); beacon.material.opacity = 0.3 + 0.12 * Math.sin(t * 2.5); }
    if (t - hudAt > 0.12) { hudAt = t; drawMini(gp); }
    pushNet();
    save();
  } else {
    // start screen: slow orbit over the oasis
    if (grandma) grandma.update(dt, {});
    const a = t * 0.05 + 0.6; cam.position.set(6 + Math.cos(a) * 46, 16, 6 + Math.sin(a) * 46); cam.lookAt(8, 1, 8);
    sun.position.copy(new THREE.Vector3(8, 0, 8)).addScaledVector(sunDir, 90); sun.target.position.set(8, 0, 8);
  }
  // keep the frame rate: lower the resolution a little when frames are slow
  fpsAcc += dt; fpsN++;
  if (fpsAcc > 2) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; const old = resScale; if (fps < 40 && resScale > 0.6) resScale -= 0.1; else if (fps > 57 && resScale < 1) resScale = Math.min(1, resScale + 0.05); if (old !== resScale) resize(); window.__fps = fps; }
  if (composer) composer.render(); else R.render(scene, cam);
}

/* ---------- boot ---------- */
(async () => {
  try {
    $("#loadMsg").textContent = "نحضّر الواحة…";
    await loadPaths();
    await Promise.all([lib.init(), sky()]);
    await buildWorld();
    await spawnGrandma().catch(e => console.warn("grandma", e));
    // warm up: compile shaders before the first visible frame
    cam.position.set(40, 16, 40); cam.lookAt(8, 1, 8); R.compile(scene, cam);
    R.setAnimationLoop(frame);
    startScreen();
    document.body.dataset.ready = "1";
  } catch (e) {
    console.error(e); $("#loadMsg").textContent = "تعذّر تحميل اللعبة. أعد فتح الصفحة.";
  }
})();
// hooks for automated tests
window.__game = {
  G, W, items, R, cam, get player() { return player; }, get me() { return me; }, get well() { return well; },
  near: () => nearest()?.label || null, act: () => { const n = nearest(); if (n && !n.off) n.act(); return n?.label || null; },
  tp: (x, z) => { player.place(x, z, player.yaw); player.camPos.set(x + 3, W.height(x, z) + 3, z + 3); player.intro = 0; },
  dlg: () => { while (G.dialog) $("#dlgNext").click(); }, sendNow: () => pushNet(true), apply: () => applyWorld(), V,
};
