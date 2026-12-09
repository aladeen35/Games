/* NOUR3D: the 3D Nour (models/nur_hero.glb) for Nile Adventure's side view.
   The model is rendered from the side into a small offscreen WebGL canvas each frame and drawn into the
   game's 2D canvas where the painted hero used to be (ART.drawHero hands over when this is ready).
   World units: the painted hero is 84 tall, so one metre of the model = 48 units (one tile). */
(function () {
  'use strict';
  if (!window.T3) return;
  const { THREE, GLTFLoader } = window.T3;
  const U = 48;                                   // world units per metre
  const BOX = { l: -1.4, r: 1.4, b: -0.5, t: 2.3 };  // the rendered frame around the feet, metres
  const R = { ready: false };
  let renderer, scene, cam, cv, root, pivot, mixer, outlineMat;
  const acts = {}, feet = [], V3 = new THREE.Vector3(); let groundY = null, cur = null, curPose = '', lastT = null, face = Math.PI / 2, frameScale = 0;

  // game pose -> clip names in the model (first match wins)
  const CLIPS = {
    idle: ['Idle'], walk: ['Walk'], run: ['Run'], dash: ['Sprint', 'Run'], jump: ['Jump'], fall: ['@air', 'Fall'],
    land: ['Landing'], skid: ['Running_Turn', 'Idle'], hurt: ['Hit_Reaction', 'Fall'], wall: ['Wall_Hang', '@air'],
    swim: ['Swim'], tread: ['Treading_Water', 'Swim'], cheer: ['Dance_RobotHipHop', 'Victory'], hang: ['Hanging_Idle_Rope', '@air'], sit: ['Sitting_Idle', 'Idle']
  };
  const GROUND = { idle: 1, walk: 1, run: 1, dash: 1, skid: 1, land: 1, cheer: 1, hurt: 1 };
  const ONCE = { jump: 1, land: 1, hurt: 1, skid: 1 };
  // where the feet go in the frame for poses whose hands or seat are the contact point (world units, + = down)
  const DROP = { hang: 36, sit: 24 };

  function init() {
    cv = document.createElement('canvas'); cv.width = 128; cv.height = 128;
    try { renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true }); }
    catch (e) { return false; }
    renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
    scene = new THREE.Scene();
    cam = new THREE.OrthographicCamera(BOX.l, BOX.r, BOX.t, BOX.b, 0.1, 20);
    cam.position.set(0, 0, 8); cam.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xfff4e0, 0x8a6a50, 1.9));
    const key = new THREE.DirectionalLight(0xfff0d8, 2.2); key.position.set(-2, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd090, 1.3); rim.position.set(3, 2, -3); scene.add(rim);
    // ink outline: the skinned mesh again, pushed out along its normals and drawn from the back
    outlineMat = new THREE.MeshBasicMaterial({ color: 0x2b1a12, side: THREE.BackSide });
    outlineMat.onBeforeCompile = sh => { sh.uniforms.ow = { value: R.ow || 0.01 }; outlineMat.userData.sh = sh; sh.vertexShader = 'uniform float ow;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += normalize(normal) * ow;'); };
    return true;
  }

  R.load = function (url) {
    if (!init()) return;
    new GLTFLoader().load(url, g => {
      const model = g.scene;
      const meshes = []; model.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); if (o.isMesh) o.frustumCulled = false; });
      const b = new THREE.Box3().setFromObject(model), k = 1.75 / b.getSize(new THREE.Vector3()).y;
      model.scale.setScalar(k);
      const b2 = new THREE.Box3().setFromObject(model), c = b2.getCenter(new THREE.Vector3());
      model.position.set(-c.x, -b2.min.y, -c.z);
      for (const m of meshes) {
        m.geometry.computeBoundingBox(); const gh = m.geometry.boundingBox.getSize(new THREE.Vector3()).y;
        R.ow = gh * 0.012;
        const o = new THREE.SkinnedMesh(m.geometry, outlineMat); o.bind(m.skeleton, m.bindMatrix); o.frustumCulled = false; m.parent.add(o);
      }
      model.traverse(o => { if (o.isBone && /(Left|Right)(Foot|ToeBase)$/.test(o.name)) feet.push(o); });
      pivot = new THREE.Group(); pivot.add(model); root = new THREE.Group(); root.add(pivot); scene.add(root);
      mixer = new THREE.AnimationMixer(model);
      for (const cl of g.animations) for (const t of cl.tracks) if (/hips\.position$/i.test(t.name)) { const v = t.values, x0 = v[0], z0 = v[2]; for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; } }
      // '@air': the airborne middle of the jump, swinging gently, for falls
      const jc = g.animations.find(a => a.name === 'Jump');
      if (jc) { const fps = 30, n = Math.round(jc.duration * fps); const air = THREE.AnimationUtils.subclip(jc, '@air', Math.round(n * 0.48), Math.round(n * 0.72), fps); g.animations.push(air); }
      for (const p in CLIPS) {
        const cl = CLIPS[p].map(n => g.animations.find(a => a.name === n)).find(Boolean); if (!cl) continue;
        const a = mixer.clipAction(cl); if (cl.name === '@air') a.setLoop(THREE.LoopPingPong); if (ONCE[p]) { a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; } acts[p] = a;
      }
      R.ready = !!acts.run;
    }, undefined, () => {});
  };

  function setPose(p) {
    if (p === curPose) return; curPose = p;
    const a = acts[p] || acts.idle; if (!a) return;
    if (a === cur) { if (ONCE[p]) a.reset().play(); return; }
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.fadeIn(p === 'land' || p === 'hurt' ? 0.06 : 0.12).play();
    if (cur) cur.fadeOut(0.12);
    cur = a;
  }

  // p: the same object ART.drawHero receives
  R.draw = function (c, p) {
    const f = p.form || {};
    if (!f.ghost) {
      let pose = p.pose;
      if (pose === 'run' && (p.speed || 0) < 0.42) pose = 'walk';
      setPose(pose);
      const dt = lastT == null ? 0 : Math.max(0, Math.min(0.05, p.t - lastT)); lastT = p.t;
      if (cur === acts.run) cur.timeScale = 0.75 + (p.speed || 0) * 0.55;
      if (cur === acts.walk) cur.timeScale = 0.8 + (p.speed || 0) * 1.2;
      if (cur === acts.land) cur.timeScale = 2.4;
      if (cur === acts.skid) cur.timeScale = 1.6;
      mixer.update(dt);
      // keep the soles on the ground: the clips' hip height differs from the bind pose
      if (feet.length && GROUND[pose]) {
        root.updateMatrixWorld(true); let mn = 1e9; for (const b of feet) mn = Math.min(mn, b.getWorldPosition(V3).y - pivot.position.y);
        const want = -(mn - 0.06); groundY = groundY == null ? want : groundY + (want - groundY) * Math.min(1, dt * 10 + (dt === 0 ? 1 : 0));
      }
      pivot.position.y = groundY || 0;
      // turn to face the way he is going, three quarters toward the viewer
      const want = pose === 'cheer' ? 0.25 * (p.dir < 0 ? -1 : 1) : (p.dir < 0 ? -1 : 1) * (Math.PI / 2 - (pose === 'swim' ? 0.05 : 0.42));
      face += (want - face) * Math.min(1, dt * 14);
      root.rotation.y = face;
      // render size follows the canvas zoom so the model stays sharp
      const m = c.getTransform(), zs = Math.hypot(m.a, m.b) || 1;
      const s = Math.min(3, Math.max(0.6, zs)) * U;
      if (Math.abs(s - frameScale) > 2) { frameScale = s; renderer.setSize(Math.round((BOX.r - BOX.l) * s), Math.round((BOX.t - BOX.b) * s), false); }
      renderer.render(scene, cam);
    }
    if (!cur) return;
    // draw: feet at (p.x, p.y)
    const w = (BOX.r - BOX.l) * U, h = (BOX.t - BOX.b) * U, sq = p.squash || 0;
    const sx = 1 + sq * 0.14, sy = 1 - sq * 0.14, drop = DROP[p.pose] || 0;
    c.save();
    if (f.rhythm) c.filter = `drop-shadow(0 0 5px hsl(${(p.t * 400) % 360},95%,62%)) drop-shadow(0 0 2px #fff)`;
    else if (f.vest) c.filter = 'drop-shadow(0 0 4px rgba(255,213,74,.95))';
    if (f.ghost) { c.globalAlpha *= f.ghost * 0.8; c.filter = 'brightness(1.6) saturate(.4)'; }
    if (!f.ghost) { const m = c.getTransform(); R.at = [m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f, m.a]; }
    c.translate(p.x, p.y + drop); c.scale(sx, sy);
    c.drawImage(cv, BOX.l * U, -BOX.t * U, w, h);
    c.restore();
    if (f.vest && !f.ghost) { c.save(); c.globalAlpha *= 0.35 + Math.sin(p.t * 5) * 0.12; c.strokeStyle = '#FFE08A'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(p.x, p.y - 42, 34, 50, 0, 0, Math.PI * 2); c.stroke(); c.restore(); }
    return true;
  };

  R.canvas = () => cv;
  window.NOUR3D = R;
  R.load('models/nur_hero.glb');
})();
