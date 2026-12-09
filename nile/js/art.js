/* All game art is drawn in code: a soft cartoon style with dark outlines.
   World units: one tile = 48. Every draw function works in world units. */
(function () {
  const T = 48;
  const INK = '#2B1A12';
  const C = {
    skin: '#9A6440', skinD: '#7A4A2C', hair: '#1B130F', white: '#FBFAF6', whiteD: '#E3DDD0',
    vest: '#4A3B30', vestD: '#3A2E25', gold: '#E2B33C', goldD: '#B8892A', red: '#D8483B', teal: '#19A89F',
    shoe: '#7A4B2A', bag: '#8B5A2B', bagD: '#6B421E', nile: '#1E88C8', nileL: '#7FD0F0'
  };
  const SCARF = ['#D8483B', '#F2C230', '#2E9E4F', '#2A6FBF', '#F08A24'];

  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function fs(c, fill, lw) { c.fillStyle = fill; c.fill(); c.lineWidth = lw || 2.5; c.strokeStyle = INK; c.stroke(); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); }


  /* --------------------------------------------------- image sprites (AI art) */
  const IMG = {}, TIMG = {};
  const one = (src, done) => new Promise(res => { const im = new Image(); im.onload = () => { done(im); res(); }; im.onerror = res; im.src = src; });
  function loadSprites(base) {
    const M = window.SPRITE_META || {}, TM = window.TILE_META || {};
    return Promise.all([
      ...Object.keys(M).map(n => one(base + n + '.png', im => { IMG[n] = im; })),
      ...Object.keys(TM).flatMap(city => Object.keys(TM[city]).map(n => one('img/tiles/' + city + '/' + n + '.png', im => { (TIMG[city] = TIMG[city] || {})[n] = im; }))),
      ...Object.keys(TM).map(city => one('img/bg/' + city + '.jpg', im => { IMG['bg_' + city] = im; }))
    ]);
  }
  // draws sprite `name` with its anchor at (x,y) at its natural world size times `s`
  function spr(c, name, x, y, s, flip, rot, sx, sy) {
    const im = IMG[name]; if (!im) return false;
    const m = window.SPRITE_META[name];
    s = (s == null ? 1 : s) * m.k;
    c.save(); c.translate(x, y); if (rot) c.rotate(rot);
    c.scale((flip ? -s : s) * (sx || 1), s * (sy || 1));
    c.drawImage(im, -m.ax * m.w, -m.ay * m.h, m.w, m.h);
    c.restore(); return true;
  }
  function heroSprite(c, p) {
    const pose = p.pose, t = p.t, sq = p.squash || 0;
    let name = 'hero_idle', rot = 0, sx = 1 + sq * 0.16, sy = 1 - sq * 0.16, y = p.y;
    if (pose === 'idle') sy *= 1 + Math.sin(t * 2.6) * 0.012;
    if (pose === 'run') {
      name = 'hero_run' + (1 + (Math.floor(p.phase / (Math.PI / 3)) % 6 + 6) % 6);
      y += -Math.abs(Math.sin(p.phase)) * 1.5;
    }
    if (pose === 'land') name = 'hero_crouch';
    if (pose === 'skid') name = 'hero_skid';
    if (pose === 'jump') name = 'hero_jump';
    if (pose === 'fall') name = 'hero_fall';
    if (pose === 'hurt') name = 'hero_hurt';
    if (pose === 'dash') name = 'hero_dash';
    if (pose === 'swim') { if (IMG.hero_swim) { name = 'hero_swim'; rot = Math.sin(t * 6) * 0.04; y += Math.sin(t * 6) * 2 - 4; } else { name = 'hero_dash'; rot = 0.32; y += Math.sin(t * 6) * 3; } }
    if (pose === 'wall') { if (IMG.hero_wall) name = 'hero_wall'; else { name = 'hero_fall'; sx *= 0.96; } }
    if (pose === 'tread') { name = IMG.hero_tread ? 'hero_tread' : 'hero_fall'; y += Math.sin(t * 3) * 4 + (IMG.hero_tread ? 8 : 0); }
    if (pose === 'cheer') { name = 'hero_cheer'; y -= Math.abs(Math.sin(t * 7)) * 8; }
    const f = p.form || {};
    c.save();
    if (f.rhythm) c.filter = `drop-shadow(0 0 5px hsl(${(t * 400) % 360},95%,62%)) drop-shadow(0 0 2px #fff)`;
    else if (f.vest) c.filter = 'drop-shadow(0 0 4px rgba(255,213,74,.95)) drop-shadow(0 0 1px #FFF2B0)';
    if (f.ghost) { c.globalAlpha *= f.ghost; c.filter = 'brightness(1.6) saturate(.4)'; }
    spr(c, name, p.x, y, 1, p.dir < 0, rot * p.dir, sx, sy);
    c.restore();
    if (f.vest && !f.ghost) { // a faint golden shield ring
      c.save(); c.globalAlpha *= 0.35 + Math.sin(t * 5) * 0.12; c.strokeStyle = '#FFE08A'; c.lineWidth = 2.5;
      ell(c, p.x, p.y - 42, 34, 50); c.stroke(); c.restore();
    }
  }

  /* ------------------------------------------------------------------ hero */
  function limb(c, x0, y0, x1, y1, w, col) {
    c.lineCap = 'round';
    c.strokeStyle = INK; c.lineWidth = w + 5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  }
  function arm(c, sx, sy, ang, len, fist) {
    const ex = sx + Math.sin(ang) * len, ey = sy + Math.cos(ang) * len;
    limb(c, sx, sy, ex, ey, 9, C.white);
    circ(c, ex + Math.sin(ang) * 3, ey + Math.cos(ang) * 3, fist ? 5 : 4.4); fs(c, C.skin, 2);
  }
  function shoe(c, x, y, tilt) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-6, -7, 2, -7); c.quadraticCurveTo(10, -6, 10, -1); c.lineTo(10, 0); c.closePath();
    fs(c, C.shoe, 2.2); c.restore();
  }
  function scarfTail(c, x, y, t, speed, len, phase) {
    const n = 6, seg = len / n, sp = Math.min(1, speed);
    let px = x, py = y;
    for (let i = 0; i < n; i++) {
      const k = (i + 1) / n;
      const ang = (0.12 + 0.78 * sp) * Math.PI / 2 + Math.sin(t * 9 + i * 0.8 + phase) * (0.08 + 0.25 * sp) * k;
      const nx = px - Math.sin(ang) * seg, ny = py + Math.cos(ang) * seg;
      c.lineCap = 'butt';
      c.strokeStyle = INK; c.lineWidth = 7.5; c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke();
      c.strokeStyle = SCARF[i % SCARF.length]; c.lineWidth = 4.8; c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke();
      px = nx; py = ny;
    }
    c.lineCap = 'round';
  }

  // p: {x,y,dir,pose,phase,t,speed(0..1),blink,squash,hurt}
  function drawHero(c, p) {
    if (window.NOUR3D && NOUR3D.ready && NOUR3D.draw(c, p)) return; // the 3D model (js/nour3d.js)
    if (IMG.hero_idle) return heroSprite(c, p);
    const t = p.t, pose = p.pose;
    c.save(); c.translate(p.x, p.y); c.scale(p.dir, 1);
    const sq = p.squash || 0; c.scale(1 + sq * 0.18, 1 - sq * 0.18);

    let s = Math.sin(p.phase), co = Math.cos(p.phase);
    let ff = { x: 4, y: 0, r: 0 }, fb = { x: -5, y: 0, r: 0 };
    let aF = 0.25, aB = -0.2, lean = 0, bob = 0, crouch = 0, hem = 0, fistF = false, fistB = false;
    if (pose === 'idle') { bob = Math.sin(t * 2.6) * 0.8; aF = 0.15 + Math.sin(t * 2.6) * 0.04; aB = -0.1; }
    if (pose === 'run') {
      ff = { x: s * 11, y: -Math.max(0, co) * 7, r: -s * 0.25 };
      fb = { x: -s * 11, y: -Math.max(0, -co) * 7, r: s * 0.25 };
      aF = -s * 0.9; aB = s * 0.9; bob = -Math.abs(co) * 3; lean = 0.08 + 0.06 * (p.speed || 0); hem = -s * 3; fistF = fistB = true;
    }
    if (pose === 'skid') { ff = { x: 11, y: 0, r: -0.2 }; fb = { x: -3, y: 0, r: 0 }; lean = -0.18; aF = 0.9; aB = 0.6; hem = 4; }
    if (pose === 'jump') { ff = { x: 9, y: -9, r: -0.3 }; fb = { x: -7, y: -4, r: 0.4 }; aF = 1.95; aB = -0.9; hem = -3; fistF = true; lean = 0.05; }
    if (pose === 'fall') { ff = { x: 6, y: -2, r: 0.2 }; fb = { x: -7, y: -1, r: 0.2 }; aF = 1.7; aB = -1.6; hem = -5; }
    if (pose === 'crouch') { crouch = 1; ff = { x: 8, y: 0, r: 0 }; fb = { x: -8, y: 0, r: 0 }; aF = 0.7; aB = 0.3; }
    if (pose === 'hurt') { ff = { x: 9, y: -6, r: 0.4 }; fb = { x: -4, y: -2, r: 0 }; aF = 2.2 + Math.sin(t * 30) * 0.3; aB = -2.2; lean = -0.3; }
    if (pose === 'cheer') { const j = Math.abs(Math.sin(t * 7)); bob = -j * 8; aF = 1.9 + Math.sin(t * 7) * 0.3; aB = -2.8; fistF = fistB = true; ff = { x: 6, y: -j * 4, r: 0 }; fb = { x: -6, y: -j * 4, r: 0 }; }

    const top = crouch ? 12 : 0; // vertical shift of upper body when crouching
    c.translate(0, bob);

    // scarf tails behind everything
    scarfTail(c, -6, -47 + top, t, Math.max(p.speed || 0, pose === 'jump' || pose === 'fall' ? 0.7 : 0), 26, 0);
    scarfTail(c, -3, -46 + top, t, Math.max(p.speed || 0, pose === 'jump' || pose === 'fall' ? 0.6 : 0), 20, 1.7);

    c.save(); c.rotate(lean);
    // back arm
    arm(c, -4, -46 + top, aB, 17, fistB);
    c.restore();

    // legs + shoes
    limb(c, -3, -14, fb.x, fb.y - 4, 6, C.whiteD);
    limb(c, 3, -14, ff.x, ff.y - 4, 6, C.whiteD);
    shoe(c, fb.x, fb.y, fb.r); shoe(c, ff.x, ff.y, ff.r);

    c.save(); c.rotate(lean);
    // jalabiya body
    const hb = -12 + (crouch ? 2 : 0);
    c.beginPath();
    c.moveTo(-11, -50 + top);
    c.quadraticCurveTo(-14, -30 + top, -17 + hem * 0.6, hb);
    c.quadraticCurveTo(0, hb + 3, 17 + hem, hb);
    c.quadraticCurveTo(13, -30 + top, 11, -50 + top);
    c.closePath(); fs(c, C.white);
    c.save(); c.clip(); c.fillStyle = 'rgba(120,100,80,.12)'; c.fillRect(-20, -52 + top, 12, 50); c.restore();
    // embroidered hem line
    c.strokeStyle = C.goldD; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-15 + hem * 0.6, hb - 4); c.quadraticCurveTo(0, hb - 1, 15 + hem, hb - 4); c.stroke();

    // vest
    c.beginPath(); c.moveTo(-11, -50 + top); c.lineTo(5, -50 + top); c.lineTo(6, -27 + top); c.quadraticCurveTo(-4, -25 + top, -13, -28 + top); c.closePath();
    fs(c, C.vest);
    c.beginPath(); c.moveTo(8.5, -50 + top); c.lineTo(11, -50 + top); c.quadraticCurveTo(12.5, -38 + top, 12.5, -28 + top); c.lineTo(9, -27 + top); c.closePath(); fs(c, C.vest, 2);
    // embroidery band
    const emb = [C.gold, C.red, C.teal];
    for (let i = 0; i < 6; i++) {
      c.fillStyle = emb[i % 3]; const yy = -48 + top + i * 3.6;
      c.beginPath(); c.moveTo(2, yy); c.lineTo(5, yy + 1.8); c.lineTo(2, yy + 3.6); c.fill();
    }
    c.fillStyle = C.gold; c.fillRect(-11, -31 + top, 16, 1.6);
    c.fillStyle = C.red; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-9 + i * 4, -31 + top); c.lineTo(-7 + i * 4, -34 + top); c.lineTo(-5 + i * 4, -31 + top); c.fill(); }

    // bag strap + bag
    c.strokeStyle = INK; c.lineWidth = 4.5; c.beginPath(); c.moveTo(-9, -49 + top); c.lineTo(9, -27 + top); c.stroke();
    c.strokeStyle = C.bag; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-9, -49 + top); c.lineTo(9, -27 + top); c.stroke();
    rr(c, 3, -31 + top, 15, 13, 3); fs(c, C.bag, 2.2);
    c.beginPath(); c.moveTo(3, -27 + top); c.quadraticCurveTo(10.5, -22 + top, 18, -27 + top); c.lineTo(18, -31 + top); c.lineTo(3, -31 + top); c.closePath(); fs(c, C.bagD, 1.8);
    circ(c, 10.5, -25.5 + top, 1.4); c.fillStyle = C.gold; c.fill();

    // ---- head
    const hx = 3, hy = -64 + top;
    const tw = Math.sin(t * 8) * 2 * (0.3 + (p.speed || 0));
    // turban tail hanging behind the neck
    c.beginPath(); c.moveTo(hx - 9, hy - 10);
    c.quadraticCurveTo(hx - 20 - tw, hy + 2, hx - 18 - tw * 2, hy + 16);
    c.lineTo(hx - 11 - tw * 2, hy + 17);
    c.quadraticCurveTo(hx - 12, hy + 2, hx - 3, hy - 8); c.closePath(); fs(c, C.white, 2);
    // curly hair behind
    c.fillStyle = C.hair; c.strokeStyle = INK; c.lineWidth = 2;
    [[-11, -2, 5], [-12, 4, 4.5], [-8, 9, 4], [-13, -7, 4]].forEach(h => { circ(c, hx + h[0], hy + h[1], h[2]); c.fill(); c.stroke(); });
    circ(c, hx, hy, 15); fs(c, C.skin);
    ell(c, hx - 6, hy + 1, 3, 4); fs(c, C.skinD, 1.6);
    // sideburn curls
    c.fillStyle = C.hair; circ(c, hx - 8, hy - 5, 3.2); c.fill(); circ(c, hx - 5, hy - 9, 3); c.fill();
    // beard (jaw + chin), leaves the cheeks visible
    c.beginPath();
    c.moveTo(hx - 9, hy + 1);
    c.quadraticCurveTo(hx - 9, hy + 15, hx + 2, hy + 18);
    c.quadraticCurveTo(hx + 14, hy + 19, hx + 16, hy + 7);
    c.lineTo(hx + 15, hy + 4);
    c.quadraticCurveTo(hx + 10, hy + 9, hx + 4, hy + 8);
    c.quadraticCurveTo(hx - 3, hy + 7, hx - 4, hy + 1);
    c.closePath(); fs(c, C.hair, 2);
    // mustache
    c.strokeStyle = C.hair; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(hx + 6, hy + 4); c.quadraticCurveTo(hx + 10.5, hy + 2, hx + 15, hy + 4); c.stroke();
    // mouth
    if (pose === 'hurt') { ell(c, hx + 10.5, hy + 9, 2.4, 2.8); c.fillStyle = '#5a1a1a'; c.fill(); }
    else { c.beginPath(); c.moveTo(hx + 7, hy + 7.5); c.quadraticCurveTo(hx + 11, hy + 12, hx + 14.5, hy + 7); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); }
    // nose
    c.beginPath(); c.moveTo(hx + 13, hy - 4); c.quadraticCurveTo(hx + 19, hy + 1, hx + 13.5, hy + 2.5); c.fillStyle = C.skin; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.8; c.stroke();
    // eyebrows
    c.strokeStyle = C.hair; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(hx + 5, hy - 10.5); c.quadraticCurveTo(hx + 9, hy - 12, hx + 13, hy - 10.5); c.stroke();
    // eyes inside the lenses
    if (p.blink || pose === 'hurt') { c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.moveTo(hx + 7.5, hy - 4); c.lineTo(hx + 11.5, hy - 4); c.stroke(); }
    else {
      ell(c, hx + 9.5, hy - 4.2, 2.8, 3.2); c.fillStyle = '#fff'; c.fill();
      circ(c, hx + 10.3, hy - 4, 1.7); c.fillStyle = INK; c.fill();
      circ(c, hx + 10.8, hy - 4.8, 0.6); c.fillStyle = '#fff'; c.fill();
    }
    // rectangular black glasses
    c.fillStyle = 'rgba(210,235,255,.28)'; c.strokeStyle = '#141414'; c.lineWidth = 2.2;
    rr(c, hx + 4.5, hy - 8.5, 10, 8, 1.5); c.fill(); c.stroke();
    rr(c, hx - 2, hy - 8.5, 4, 8, 1.5); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(hx + 2, hy - 5.5); c.lineTo(hx + 4.5, hy - 5.5); c.stroke();
    c.beginPath(); c.moveTo(hx - 2, hy - 6); c.lineTo(hx - 8, hy - 3.5); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(hx + 12, hy - 7); c.lineTo(hx + 13.5, hy - 5); c.stroke();
    // turban
    c.beginPath();
    c.moveTo(hx - 15, hy - 6);
    c.quadraticCurveTo(hx - 19, hy - 25, hx, hy - 27);
    c.quadraticCurveTo(hx + 19, hy - 26, hx + 16, hy - 8);
    c.quadraticCurveTo(hx, hy - 13, hx - 15, hy - 6);
    c.closePath(); fs(c, C.white);
    c.strokeStyle = 'rgba(120,100,80,.45)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(hx - 13, hy - 12); c.quadraticCurveTo(hx + 2, hy - 21, hx + 15, hy - 12); c.stroke();
    c.beginPath(); c.moveTo(hx - 11, hy - 19); c.quadraticCurveTo(hx + 3, hy - 25, hx + 12, hy - 19); c.stroke();

    // scarf wrap at neck
    rr(c, -10, -52 + top, 22, 7, 3.5); fs(c, SCARF[0], 2);
    for (let i = 0; i < 5; i++) { c.fillStyle = SCARF[(i + 1) % 5]; c.fillRect(-8 + i * 4.2, -51.2 + top, 2, 5.4); }
    c.restore();

    // front arm
    c.save(); c.rotate(lean); arm(c, 5, -46 + top, aF, 17, fistF); c.restore();
    c.restore();
  }

  /* --------------------------------------------------------------- enemies */
  function drawMist(c, x, y, t, dir, squash, flying, tilt, own) {
    if (flying && (own || skin.fly) && IMG[own || skin.fly]) { // a city's own flier: crow flaps, pelican glides, weaver flutters
      const fk = own || skin.fly, glide = ['pelican', 'egret', 'eagle', 'gull', 'crane', 'kite', 'shark'].includes(fk), flap = glide ? Math.sin(t * 2.2) * 0.03 : Math.sin(t * (fk === 'weaver' || fk === 'bee' || fk === 'sparrow' ? 22 : fk === 'bat' ? 14 : 9));
      if (squash) spr(c, fk + '_flat', x, y - 10, 1, dir < 0);
      else spr(c, fk, x, y - 22 + Math.sin(t * 5) * (glide ? 1 : 4), 1, dir < 0, (tilt || 0) * (dir < 0 ? -1 : 1) + Math.sin(t * 7) * 0.05, 1 - Math.abs(flap) * 0.05, 1 + flap * 0.07);
      return;
    }
    if (IMG.mist) {
      const b = flying ? Math.sin(t * 5) * 3 : -Math.abs(Math.sin(t * 6)) * 5;
      const land = flying ? 0 : Math.max(0, Math.cos(t * 12)) * 0.06;
      if (squash) spr(c, 'mist_flat', x, y, 1, dir < 0);
      else spr(c, flying ? 'mist_fly' : 'mist', x, y + b, 1, dir < 0, 0, 1 + land, 1 - land);
      return;
    }
    c.save(); c.translate(x, y);
    const b = flying ? Math.sin(t * 5) * 3 : Math.abs(Math.sin(t * 6)) * -5;
    const sx = 1 + (squash || 0) * 0.6, sy = 1 - (squash || 0) * 0.65;
    c.translate(0, b); c.scale(sx, sy);
    // horns
    c.beginPath(); c.moveTo(-12, -30); c.quadraticCurveTo(-20, -44, -10, -46); c.quadraticCurveTo(-12, -38, -5, -33); c.closePath(); fs(c, '#E2BC78', 2);
    c.beginPath(); c.moveTo(12, -30); c.quadraticCurveTo(20, -44, 10, -46); c.quadraticCurveTo(12, -38, 5, -33); c.closePath(); fs(c, '#E2BC78', 2);
    // cloud body
    c.beginPath();
    c.moveTo(-20, -4);
    c.arc(-14, -14, 10, Math.PI * 0.75, Math.PI * 1.5);
    c.arc(-2, -25, 12, Math.PI * 1.1, Math.PI * 1.85);
    c.arc(12, -17, 11, Math.PI * 1.35, Math.PI * 0.2);
    c.quadraticCurveTo(20, -1, 10, -1); c.quadraticCurveTo(0, 2, -10, -1); c.quadraticCurveTo(-20, 1, -20, -4);
    c.closePath(); fs(c, '#BFC6D2');
    c.save(); c.clip(); c.fillStyle = '#9AA3B3'; c.fillRect(-25, -9, 50, 12); c.restore();
    // marks
    c.strokeStyle = '#2B3F6B'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-15, -11); c.lineTo(-11, -9); c.moveTo(15, -11); c.lineTo(11, -9); c.stroke();
    // eyes
    const ex = dir * 2.5;
    ell(c, -6, -19, 5, 6.5); fs(c, '#fff', 2); ell(c, 6, -19, 5, 6.5); fs(c, '#fff', 2);
    circ(c, -6 + ex, -18, 2.6); c.fillStyle = '#13294B'; c.fill(); circ(c, 6 + ex, -18, 2.6); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, -8); c.quadraticCurveTo(0, -6, 4, -8); c.stroke();
    if (flying) {
      c.globalAlpha = 0.6; c.fillStyle = '#DDE2EA';
      for (let i = 0; i < 3; i++) { circ(c, -dir * (24 + i * 8), -14 + Math.sin(t * 8 + i) * 3, 5 - i * 1.4); c.fill(); }
      c.globalAlpha = 1;
    }
    c.restore();
  }

  function drawBug(c, x, y, t, dir, squash, pose) {
    const bn = skin.bug && IMG[skin.bug] ? skin.bug : 'bug';
    if (IMG[bn]) {
      if (squash) { spr(c, bn + '_flat', x, y, 1, dir < 0); return; }
      if (!pose) { spr(c, bn, x, y - Math.abs(Math.sin(t * 9)) * (bn === 'bug' ? 0 : 2), 1, dir < 0, Math.sin(t * 18) * 0.04); return; }
      const f = pose.look ? -dir : dir;
      if (pose.hop > 6) { c.save(); c.globalAlpha *= 0.22; c.fillStyle = '#3A2A18'; ell(c, x, y + pose.hop, 16 - pose.hop * 0.2, 4); c.fill(); c.restore(); }
      if (pose.roll) { // curled up and rolling about its centre
        const m = window.SPRITE_META[bn], hh = m.h * m.ay * m.k * 0.42;
        c.save(); c.translate(x, y - hh); c.rotate(pose.roll); spr(c, bn, 0, hh, 0.9, f < 0, 0, 1, 0.82); c.restore();
        return;
      }
      spr(c, bn, x, y, 1, f < 0, pose.lean * f, pose.sx, pose.sy);
      return;
    }
    c.save(); c.translate(x, y); c.scale(dir, 1 - (squash || 0) * 0.6);
    const k = Math.sin(t * 18);
    c.strokeStyle = INK; c.lineWidth = 2.6; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const lx = -10 + i * 9, sw = (i % 2 ? k : -k) * 3;
      c.beginPath(); c.moveTo(lx, -6); c.lineTo(lx + sw - 3, 0); c.stroke();
    }
    // head
    circ(c, 15, -9, 7); fs(c, '#6B4A2A', 2.2);
    c.beginPath(); c.moveTo(17, -15); c.quadraticCurveTo(20, -24, 26, -24); c.moveTo(14, -15); c.quadraticCurveTo(14, -24, 18, -26); c.stroke();
    circ(c, 18, -10, 2.6); c.fillStyle = '#fff'; c.fill(); circ(c, 18.8, -10, 1.3); c.fillStyle = INK; c.fill();
    // shell
    c.beginPath(); c.moveTo(-18, -4); c.quadraticCurveTo(-17, -26, 0, -26); c.quadraticCurveTo(16, -26, 15, -4); c.closePath();
    fs(c, '#E7B53A');
    c.save(); c.clip();
    c.fillStyle = '#C08A28'; c.fillRect(-20, -9, 40, 6);
    c.strokeStyle = '#B07A1F'; c.lineWidth = 2; c.beginPath(); c.moveTo(-1, -26); c.lineTo(-1, -4); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, -7, -19, 6, 3, -0.4); c.fill();
    c.fillStyle = '#8A5A1A'; [[-11, -12], [6, -15], [-3, -20]].forEach(d => { circ(c, d[0], d[1], 1.8); c.fill(); });
    c.restore();
    c.restore();
  }

  function drawGuardian(c, x, y, t, dir, calm, hitFlash) {
    if (IMG.guardian) {
      const step = calm ? 0 : Math.sin(t * 4);
      if (!calm) {
        c.save(); c.globalAlpha = 0.45; c.fillStyle = '#C9D0DC';
        for (let i = 0; i < 4; i++) { circ(c, x + Math.sin(t * 2 + i * 1.6) * 64, y - 50 - i * 18 + Math.cos(t * 3 + i) * 4, 9); c.fill(); }
        c.restore();
      }
      if (hitFlash) c.filter = 'brightness(1.6)';
      spr(c, calm ? 'guardian_calm' : 'guardian', x, y + (calm ? 0 : -Math.abs(step) * 4), 1, dir < 0 && !calm, calm ? 0 : step * 0.04);
      c.filter = 'none';
      return;
    }
    c.save(); c.translate(x, y); c.scale(dir, 1);
    const step = calm ? 0 : Math.sin(t * 4);
    const stone = calm ? '#A9987C' : '#8C8478', stoneD = calm ? '#8B7A60' : '#6E675C';
    // legs
    rr(c, -30, -28 + Math.max(0, step) * -6, 22, 28, 6); fs(c, stoneD, 3);
    rr(c, 8, -28 + Math.max(0, -step) * -6, 22, 28, 6); fs(c, stoneD, 3);
    // body
    rr(c, -44, -112, 88, 88, 18); fs(c, stone, 3);
    c.save(); rr(c, -44, -112, 88, 88, 18); c.clip();
    c.strokeStyle = 'rgba(43,26,18,.35)'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-44, -70); c.lineTo(-10, -72); c.lineTo(6, -62); c.lineTo(44, -66);
    c.moveTo(-10, -72); c.lineTo(-14, -112); c.moveTo(6, -62); c.lineTo(10, -24); c.stroke();
    // moss / flowers
    c.fillStyle = calm ? '#5DAA3C' : '#5d7a52'; ell(c, -10, -112, 50, 14); c.fill();
    if (calm) { [[-26, -106, '#F6D743'], [-4, -110, '#E86A8A'], [18, -105, '#fff'], [30, -100, '#F6D743']].forEach(f => { circ(c, f[0], f[1], 4); c.fillStyle = f[2]; c.fill(); }); }
    c.restore();
    // arms
    const sw = calm ? 0.2 : Math.sin(t * 4) * 0.4;
    c.save(); c.translate(-44, -86); c.rotate(0.3 + sw); rr(c, -10, 0, 20, 46, 9); fs(c, stoneD, 3); c.restore();
    c.save(); c.translate(44, -86); c.rotate(-0.3 - sw); rr(c, -10, 0, 20, 46, 9); fs(c, stoneD, 3); c.restore();
    // face
    if (calm) {
      c.strokeStyle = INK; c.lineWidth = 3.4;
      c.beginPath(); c.arc(-14, -78, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      c.beginPath(); c.arc(16, -78, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      c.beginPath(); c.arc(2, -60, 10, 0.2, Math.PI - 0.2); c.stroke();
    } else {
      const g = 0.6 + Math.sin(t * 6) * 0.3;
      c.fillStyle = `rgba(120,200,255,${g})`; circ(c, -14, -78, 10); c.fill(); circ(c, 16, -78, 10); c.fill();
      ell(c, -14, -78, 6, 5); fs(c, '#DFF4FF', 2.5); ell(c, 16, -78, 6, 5); fs(c, '#DFF4FF', 2.5);
      c.strokeStyle = INK; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-24, -92); c.lineTo(-6, -86); c.moveTo(26, -92); c.lineTo(8, -86); c.stroke();
      c.beginPath(); c.moveTo(-10, -56); c.lineTo(14, -56); c.stroke();
      // mist wisps around
      c.globalAlpha = 0.5; c.fillStyle = '#C9D0DC';
      for (let i = 0; i < 4; i++) { circ(c, Math.sin(t * 2 + i * 1.6) * 52, -60 - i * 16 + Math.cos(t * 3 + i) * 4, 8); c.fill(); }
      c.globalAlpha = 1;
    }
    if (hitFlash) { c.globalAlpha = 0.35; c.fillStyle = '#fff'; rr(c, -44, -112, 88, 88, 18); c.fill(); c.globalAlpha = 1; }
    c.restore();
  }

  /* ---------------------------------------------------------- collectibles */
  function drawBead(c, x, y, t, small) {
    if (IMG.bead) { const k = Math.cos(t * 4 + x * 0.05); spr(c, 'bead', x, y + (small ? 10 : 15), small ? 0.75 : 1.15, k < 0, 0, Math.max(0.65, Math.abs(k)), 1); return; }
    const k = Math.cos(t * 4 + x * 0.05), w = Math.max(0.25, Math.abs(k));
    const r = small ? 8 : 11;
    c.save(); c.translate(x, y); c.scale(w, 1);
    circ(c, 0, 0, r); fs(c, C.gold, 2.4);
    circ(c, 0, 0, r * 0.68);
    const g = c.createRadialGradient(-r * 0.25, -r * 0.3, 1, 0, 0, r * 0.7); g.addColorStop(0, '#C8F3FF'); g.addColorStop(0.5, C.nile); g.addColorStop(1, '#0D4A80');
    c.fillStyle = g; c.fill();
    if (k > 0) { c.fillStyle = 'rgba(255,255,255,.85)'; circ(c, -r * 0.25, -r * 0.3, r * 0.18); c.fill(); }
    c.restore();
  }
  function drawDrop(c, x, y, t) {
    if (IMG.drop) { const b = Math.sin(t * 3) * 4; glow(c, x, y + b, 28, 'rgba(150,230,255,'); spr(c, 'drop', x, y + b + 22); return; }
    c.save(); c.translate(x, y + Math.sin(t * 3) * 4);
    c.globalAlpha = 0.35 + Math.sin(t * 4) * 0.15; circ(c, 0, 0, 26); c.fillStyle = '#9FE9FF'; c.fill(); c.globalAlpha = 1;
    c.beginPath(); c.moveTo(0, -20); c.bezierCurveTo(6, -10, 15, -2, 15, 6); c.arc(0, 6, 15, 0, Math.PI); c.bezierCurveTo(-15, -2, -6, -10, 0, -20); c.closePath();
    const g = c.createLinearGradient(-10, -18, 12, 18); g.addColorStop(0, '#BDF2FF'); g.addColorStop(1, C.nile);
    fs(c, g, 2.6);
    c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, -5, 2, 3, 6, 0.3); c.fill();
    c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.arc(0, 6, 9, 0.3, Math.PI - 0.3); c.stroke();
    c.restore();
  }
  function glow(c, x, y, r, rgba) {
    const g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, rgba + '.55)'); g.addColorStop(1, rgba + '0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function star(c, r1, r2, n) {
    c.beginPath();
    for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    c.closePath();
  }
  function drawWaterStar(c, x, y, t) {
    if (IMG.star) { const b = Math.sin(t * 2.5) * 5; glow(c, x, y + b, 34, 'rgba(255,240,170,'); spr(c, 'star', x, y + b + 27, 1, false, Math.sin(t * 2) * 0.15); return; }
    c.save(); c.translate(x, y + Math.sin(t * 2.5) * 5);
    c.globalAlpha = 0.4; circ(c, 0, 0, 30); c.fillStyle = '#FFF3B0'; c.fill(); c.globalAlpha = 1;
    c.save(); c.rotate(Math.sin(t * 2) * 0.2); star(c, 19, 8, 5); fs(c, '#FFD54A', 2.6); c.restore();
    for (let i = 0; i < 4; i++) {
      const a = t * 2 + i * Math.PI / 2;
      c.save(); c.translate(Math.cos(a) * 27, Math.sin(a) * 27 * 0.6);
      c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(5, 0, 0, 4); c.quadraticCurveTo(-5, 0, 0, -6); fs(c, C.nileL, 1.6); c.restore();
    }
    c.restore();
  }
  function drawShard(c, x, y, t, scale) {
    if (moon && !c.__moon) { c.save(); c.filter = 'saturate(.2) brightness(1.35)'; c.__moon = true; drawShard(c, x, y, t, scale); c.__moon = false; c.restore(); return; }
    if (IMG.shard) { const k = scale || 1; glow(c, x, y, 46 * k, 'rgba(160,255,250,'); spr(c, 'shard', x, y + 35 * k, k, false, Math.sin(t * 1.5) * 0.1); return; }
    c.save(); c.translate(x, y); c.scale(scale || 1, scale || 1);
    const g0 = c.createRadialGradient(0, 0, 2, 0, 0, 50); g0.addColorStop(0, 'rgba(160,255,250,.75)'); g0.addColorStop(1, 'rgba(160,255,250,0)');
    c.fillStyle = g0; circ(c, 0, 0, 50); c.fill();
    c.rotate(Math.sin(t * 1.5) * 0.12);
    c.beginPath(); c.moveTo(0, -30); c.lineTo(13, -6); c.lineTo(8, 26); c.lineTo(-9, 24); c.lineTo(-13, -4); c.closePath();
    const g = c.createLinearGradient(-12, -30, 14, 26); g.addColorStop(0, '#E8FFFE'); g.addColorStop(0.5, '#4FE0D6'); g.addColorStop(1, '#1A8FA8');
    fs(c, g, 2.6);
    c.strokeStyle = C.gold; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -30); c.lineTo(-1, 25); c.moveTo(-13, -4); c.lineTo(13, -6); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(-3, -22); c.lineTo(-8, -6); c.lineTo(-4, -6); c.closePath(); c.fill();
    c.restore();
  }
  function drawHeart(c, x, y, t) {
    if (IMG.heart) { const k = 1 + Math.sin(t * 6) * 0.06; spr(c, 'heart', x, y + 16 + Math.sin(t * 4) * 2, 1, false, 0, k, k); return; }
    c.save(); c.translate(x, y + Math.sin(t * 4) * 2); const s = 1 + Math.sin(t * 6) * 0.06; c.scale(s, s);
    c.beginPath(); c.moveTo(0, 12); c.bezierCurveTo(-18, 0, -14, -16, 0, -8); c.bezierCurveTo(14, -16, 18, 0, 0, 12); fs(c, C.red, 2.6);
    c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, -6, -5, 3, 2, -0.5); c.fill();
    c.restore();
  }

  /* ----------------------------------------------------------------- tiles */
  const tileCache = {};
  function makeTile(name, scale, fn) {
    const key = name;
    const cv = document.createElement('canvas');
    const px = Math.ceil(T * scale) + 2;
    cv.width = cv.height = px;
    const c = cv.getContext('2d');
    c.scale(px / T, px / T);
    fn(c);
    tileCache[key] = cv;
  }
  function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  function buildTiles(scale) {
    makeTile('fill', scale, c => {
      c.fillStyle = '#C9894B'; c.fillRect(0, 0, T, T);
      c.fillStyle = '#B67741'; c.fillRect(0, 14, T, 8); c.fillRect(0, 36, T, 6);
      c.fillStyle = '#D79B5C'; c.fillRect(0, 26, T, 4);
      const r = seeded(7); c.fillStyle = '#9C6334';
      for (let i = 0; i < 5; i++) { ell(c, r() * T, r() * T, 2.5 + r() * 2, 1.6 + r()); c.fill(); }
    });
    makeTile('top', scale, c => {
      c.drawImage(tileCache.fill, 0, 0, T, T);
      c.fillStyle = '#EBC57E'; c.fillRect(0, 0, T, 13);
      c.fillStyle = '#F6DCA0'; c.fillRect(0, 0, T, 4);
      c.fillStyle = INK; c.fillRect(0, 12, T, 2.2);
      c.fillStyle = '#5FAE3A';
      [[6, 0], [22, 0], [38, 0]].forEach(([x]) => { c.beginPath(); c.moveTo(x - 4, 2); c.lineTo(x - 2, -6); c.lineTo(x, 1); c.lineTo(x + 2, -8); c.lineTo(x + 4, 2); c.closePath(); c.fill(); });
      c.fillStyle = INK; c.fillRect(0, 0, T, 2.2);
    });
    makeTile('stone', scale, c => {
      c.fillStyle = '#D9C9A8'; c.fillRect(0, 0, T, T);
      c.strokeStyle = '#9C8A6A'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(0, 24); c.lineTo(T, 24); c.moveTo(26, 0); c.lineTo(26, 24); c.moveTo(12, 24); c.lineTo(12, T); c.moveTo(38, 24); c.lineTo(38, T); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(2, 2, 22, 4); c.fillRect(28, 2, 18, 4); c.fillRect(14, 26, 22, 4);
      c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(1.2, 1.2, T - 2.4, T - 2.4);
    });
    makeTile('brick', scale, c => {
      c.fillStyle = '#B9663C'; c.fillRect(0, 0, T, T);
      c.fillStyle = '#CF7A4C';
      [[2, 2, 20, 10], [26, 2, 20, 10], [2, 26, 8, 10], [14, 26, 20, 10], [38, 26, 8, 10], [8, 14, 18, 9], [30, 14, 16, 9], [2, 38, 20, 8], [26, 38, 20, 8]].forEach(b => { rr(c, b[0], b[1], b[2], b[3], 2); c.fill(); });
      c.fillStyle = '#E8C07A'; c.fillRect(0, 23, T, 2);
      c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(1.2, 1.2, T - 2.4, T - 2.4);
    });
    makeTile('box', scale, c => {
      rr(c, 1.5, 1.5, T - 3, T - 3, 6); fs(c, C.gold, 2.6);
      rr(c, 7, 7, T - 14, T - 14, 3); fs(c, C.teal, 2);
      // Nubian zig-zag + diamond
      c.fillStyle = '#FFF1C4';
      c.beginPath(); c.moveTo(24, 11); c.lineTo(36, 24); c.lineTo(24, 37); c.lineTo(12, 24); c.closePath(); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
      c.fillStyle = C.red; c.beginPath(); c.moveTo(24, 17); c.lineTo(30, 24); c.lineTo(24, 31); c.lineTo(18, 24); c.closePath(); c.fill();
      c.fillStyle = INK; [[5, 5], [43, 5], [5, 43], [43, 43]].forEach(p => { circ(c, p[0], p[1], 1.8); c.fill(); });
      c.fillStyle = '#B8892A'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(9 + i * 8, 44); c.lineTo(13 + i * 8, 40); c.lineTo(17 + i * 8, 44); c.fill(); }
    });
    makeTile('used', scale, c => {
      rr(c, 1.5, 1.5, T - 3, T - 3, 6); fs(c, '#9B7650', 2.6);
      rr(c, 7, 7, T - 14, T - 14, 3); fs(c, '#86623E', 2);
      c.fillStyle = INK; [[5, 5], [43, 5], [5, 43], [43, 43]].forEach(p => { circ(c, p[0], p[1], 1.8); c.fill(); });
    });
    makeTile('palm', scale, c => {
      // hanging leaflets
      for (let i = 0; i < 7; i++) {
        const x = i * 7.5 - 2;
        c.beginPath(); c.moveTo(x, 10); c.lineTo(x + 9, 10); c.lineTo(x + 6, 24 + (i % 2) * 4); c.closePath();
        c.fillStyle = i % 2 ? '#3F8F2E' : '#4FA238'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke();
      }
      // woven frond mat
      c.fillStyle = '#62B83F'; c.fillRect(-1, 1, T + 2, 12);
      c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-1, 1.2); c.lineTo(T + 1, 1.2); c.moveTo(-1, 13); c.lineTo(T + 1, 13); c.stroke();
      c.fillStyle = '#9BE070'; c.fillRect(-1, 2.5, T + 2, 3);
      c.strokeStyle = '#3F8F2E'; c.lineWidth = 1.6;
      for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 6, 6); c.lineTo(i * 6 + 5, 12); c.stroke(); }
      c.strokeStyle = '#9B6A35'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-1, 8); c.lineTo(T + 1, 8); c.stroke();
    });
    makeTile('bridge', scale, c => {
      c.fillStyle = '#A8723E'; c.fillRect(0, 2, T, 12);
      c.strokeStyle = INK; c.lineWidth = 2.2; c.strokeRect(0, 2, T, 12);
      c.beginPath(); c.moveTo(16, 2); c.lineTo(16, 14); c.moveTo(32, 2); c.lineTo(32, 14); c.stroke();
      c.fillStyle = '#C58C52'; c.fillRect(2, 4, 12, 3); c.fillRect(18, 4, 12, 3); c.fillRect(34, 4, 12, 3);
      c.strokeStyle = '#7A5230'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 22); c.quadraticCurveTo(24, 30, T, 22); c.stroke();
    });
    useImageTiles();
  }

  // restyled image tiles replace the drawn ones; up/down = how far the image reaches above / below the tile (in tiles)
  let city = 'khartoum';
  function useImageTiles() {
    const TM = (window.TILE_META || {})[city] || {}, TI = TIMG[city] || {};
    for (const k in TM) if (TI[k]) { const im = TI[k]; im.up = TM[k].up; im.down = TM[k].down; tileCache[k] = im; }
    if (TI.box) {
      const cv = document.createElement('canvas'); cv.width = TI.box.width; cv.height = TI.box.height;
      const c = cv.getContext('2d'); c.filter = 'saturate(.25) brightness(.72) sepia(.35)'; c.drawImage(TI.box, 0, 0);
      cv.up = 0; cv.down = 1; tileCache.used = cv;
    }
  }
  // painted pieces that replace the shared ones in a city (enemies, switches)
  const SKINS = {
    // 1.4 (batch 6): every city from Dongola on also has its own flier (and Gedaref a ground gerbil)
    dongola: { bug: 'scorpion', rune: 'tablet', fly: 'hoopoe' }, madani: { fly: 'crow', valve: 'sluice' },
    elobeid: { bug: 'hedgehog', fly: 'bee' }, nyala: { bug: 'monkey', fly: 'lovebird' }, atbara: { bug: 'robot', valve: 'svalve', fly: 'pigeon' },
    // 1.0 cities (batch 4): each has its own creature; Suakin rings bells
    suakin: { bug: 'seacrab', rune: 'bell', fly: 'gull' }, meroe: { bug: 'scarab', rune: 'tablet', fly: 'falcon' }, fasher: { bug: 'lizard', fly: 'sparrow' },
    kosti: { fly: 'pelican', valve: 'sluice' }, sennar: { bug: 'frog', rune: 'tablet', fly: 'crow' },
    // 1.1 cities (batch 5)
    halfa: { bug: 'babycroc', rune: 'stela', fly: 'egret' }, karima: { bug: 'jerboa', rune: 'ram', fly: 'bat' }, gedaref: { bug: 'gerbil', fly: 'weaver', valve: 'silo' },
    damazin: { bug: 'warthog', valve: 'sluice', fly: 'hornbill' }, kadugli: { bug: 'hyrax', fly: 'eagle' },
    // 1.6 cities (batch 8)
    kerma: { bug: 'snake', fly: 'kite', rune: 'brazier' }, naqa: { bug: 'cub', fly: 'lark', rune: 'sunpost' },
    dinder: { bug: 'fowl', fly: 'crane', rune: 'lamppost' }, sanganeb: { bug: 'seacrab', fly: 'gull', rune: 'buoy', jelly: 'puffer' },
    erkowit: { bug: 'ibex', fly: 'owl', rune: 'cairn' }
  };
  let skin = {};
  function setCity(name, scale, over) { city = name; skin = Object.assign({}, SKINS[name] || {}, over || {}); buildTiles(scale); }
  // night levels: the shard becomes a pale moon crystal
  let moon = false;
  function setMoon(v) { moon = !!v; }

  /* -------------------------------------------------------------- objects */
  function drawBoat(c, x, y, w, t) {
    if (IMG.boat) { const m = window.SPRITE_META.boat; spr(c, 'boat', x + w / 2, y + 4 + Math.sin(t * 2.2 + x * 0.01) * 2, (w + 20) / (m.w * m.k)); return; }
    c.save(); c.translate(x, y + Math.sin(t * 2.2 + x * 0.01) * 2);
    // mast + sail (decor)
    c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.45, 0); c.lineTo(w * 0.45, -78); c.stroke();
    c.strokeStyle = '#7A5230'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * 0.45, 0); c.lineTo(w * 0.45, -78); c.stroke();
    c.beginPath(); c.moveTo(w * 0.45 + 2, -76); c.quadraticCurveTo(w * 0.95, -40, w * 0.9, -12); c.lineTo(w * 0.45 + 2, -12); c.closePath();
    fs(c, '#F6EBD3', 2.4);
    c.strokeStyle = 'rgba(160,120,80,.4)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(w * 0.47, -50); c.lineTo(w * 0.8, -40); c.stroke();
    // hull
    c.beginPath(); c.moveTo(-6, 0); c.lineTo(w + 6, 0); c.quadraticCurveTo(w - 4, 26, w * 0.5, 24); c.quadraticCurveTo(4, 26, -6, 0); c.closePath();
    fs(c, '#2F7FBF', 2.6);
    c.fillStyle = '#F2C230'; c.fillRect(0, 4, w, 4);
    c.fillStyle = C.red; for (let i = 0; i < w / 12; i++) { c.beginPath(); c.moveTo(4 + i * 12, 14); c.lineTo(10 + i * 12, 9); c.lineTo(16 + i * 12, 14); c.fill(); }
    c.fillStyle = '#8B5A2B'; c.fillRect(-4, -4, w + 8, 5); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-4, -4, w + 8, 5);
    c.restore();
  }
  function drawCheckpoint(c, x, y, t, on) {
    if (IMG.check_on) { if (on) { c.save(); c.globalAlpha = 0.35 + Math.sin(t * 6) * 0.1; circ(c, x - 10, y - 100, 26); c.fillStyle = '#FFD86B'; c.fill(); c.restore(); } spr(c, on ? 'check_on' : 'check_off', x, y + 2); return; }
    c.save(); c.translate(x, y);
    rr(c, -4, -86, 8, 86, 3); fs(c, '#8B5A2B', 2.4);
    const wv = Math.sin(t * 5) * 3;
    c.beginPath(); c.moveTo(4, -84); c.quadraticCurveTo(22, -86 + wv, 40, -80); c.lineTo(40, -60); c.quadraticCurveTo(22, -64 - wv, 4, -60); c.closePath();
    fs(c, on ? C.teal : '#9AA3B3', 2.4);
    if (on) { c.fillStyle = C.gold; c.beginPath(); c.moveTo(14, -72); c.lineTo(22, -78); c.lineTo(30, -72); c.lineTo(22, -66); c.closePath(); c.fill(); }
    // lantern
    c.save(); c.translate(0, -96);
    if (on) { c.globalAlpha = 0.45 + Math.sin(t * 6) * 0.1; circ(c, 0, 0, 20); c.fillStyle = '#FFD86B'; c.fill(); c.globalAlpha = 1; }
    rr(c, -8, -10, 16, 18, 4); fs(c, on ? '#FFE28A' : '#7d7466', 2.4);
    c.restore();
    c.restore();
  }
  function drawSign(c, x, y) {
    if (spr(c, 'sign', x, y + 2)) return;
    c.save(); c.translate(x, y);
    rr(c, -3, -40, 6, 40, 2); fs(c, '#8B5A2B', 2);
    rr(c, -18, -56, 36, 24, 4); fs(c, '#E9C98C', 2.4);
    c.fillStyle = INK; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 0, -43);
    c.restore();
  }
  function drawValve(c, x, y, t, on, prog) {
    const vn = skin.valve && IMG[skin.valve + '_off'] ? skin.valve : 'valve';
    if (IMG[vn + '_on']) { spr(c, vn + (on ? '_on' : '_off'), x, y + 2); return; }
    c.save(); c.translate(x, y);
    rr(c, -16, -18, 32, 18, 4); fs(c, '#7D8590', 2.4);
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, -34); c.stroke();
    c.strokeStyle = '#9AA3B3'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, -34); c.stroke();
    c.save(); c.translate(0, -38); c.rotate(on ? prog * Math.PI * 2 : 0);
    circ(c, 0, 0, 14); c.lineWidth = 4.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = on ? C.teal : C.red; c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.moveTo(0, -14); c.lineTo(0, 14); c.stroke();
    circ(c, 0, 0, 4); fs(c, C.gold, 2);
    c.restore();
    if (on) { c.globalAlpha = 0.8; c.fillStyle = C.nileL; for (let i = 0; i < 3; i++) { const yy = -((t * 60 + i * 12) % 36); circ(c, 18, yy, 3); c.fill(); } c.globalAlpha = 1; }
    c.restore();
  }
  function drawGate(c, x, y, w, h, open) {
    // x,y = top-left of gate tiles; open = 0..1 (slides up)
    if (IMG.gate) {
      const gw = 116, gh = h + 52;
      c.save(); c.beginPath(); c.rect(x + w / 2 - gw, y - 400, gw * 2, h + 400); c.clip();
      c.drawImage(IMG.gate, x + w / 2 - gw / 2, y + h - gh - open * (h - 12), gw, gh);
      c.restore(); return;
    }
    c.save(); c.beginPath(); c.rect(x - 6, y - 400, w + 12, h + 400); c.clip();
    const oy = -open * (h - 12);
    // posts
    rr(c, x - 6, y - 40, 12, h + 40, 3); fs(c, '#CDBEA3', 2.4);
    rr(c, x + w - 6, y - 40, 12, h + 40, 3); fs(c, '#CDBEA3', 2.4);
    rr(c, x + 4, y + oy, w - 8, h, 4); fs(c, '#6E675C', 2.6);
    c.fillStyle = '#8C8478'; for (let i = 0; i < h / 24; i++) c.fillRect(x + 8, y + oy + 6 + i * 24, w - 16, 12);
    c.fillStyle = C.teal; c.fillRect(x + 4, y + oy + h * 0.4, w - 8, 10);
    c.fillStyle = C.gold; for (let i = 0; i < (w - 8) / 10; i++) { c.beginPath(); c.moveTo(x + 6 + i * 10, y + oy + h * 0.4 + 10); c.lineTo(x + 11 + i * 10, y + oy + h * 0.4 + 2); c.lineTo(x + 16 + i * 10, y + oy + h * 0.4 + 10); c.fill(); }
    c.restore();
    rr(c, x - 14, y - 52, w + 28, 16, 4); fs(c, '#D9C9A8', 2.6);
  }
  function drawLighthouse(c, x, y, t, lit) {
    // x = center, y = ground
    if (IMG.light_on) {
      if (lit) {
        c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter';
        const g = c.createRadialGradient(0, -262, 4, 0, -262, 140); g.addColorStop(0, 'rgba(255,240,170,.9)'); g.addColorStop(1, 'rgba(255,240,170,0)');
        c.fillStyle = g; circ(c, 0, -262, 140); c.fill();
        c.translate(0, -262); c.rotate(Math.sin(t * 0.8) * 0.5);
        const g2 = c.createLinearGradient(0, 0, 420, 0); g2.addColorStop(0, 'rgba(255,240,170,.55)'); g2.addColorStop(1, 'rgba(255,240,170,0)');
        c.fillStyle = g2; c.beginPath(); c.moveTo(0, -6); c.lineTo(420, -60); c.lineTo(420, 60); c.lineTo(0, 6); c.closePath(); c.fill();
        c.restore();
      }
      spr(c, lit ? 'light_on' : 'light_off', x, y + 4); return;
    }
    c.save(); c.translate(x, y);
    // coral stone base
    c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-72, -40, -48, -46); c.lineTo(48, -46); c.quadraticCurveTo(72, -40, 70, 0); c.closePath(); fs(c, '#D9B99A', 3);
    c.fillStyle = '#C49A78'; [[-50, -20, 9], [-22, -30, 7], [10, -16, 10], [40, -28, 8], [-36, -8, 6]].forEach(s => { ell(c, s[0], s[1], s[2], s[2] * 0.7); c.fill(); });
    c.fillStyle = '#F08A7A'; [[-58, -10], [56, -12]].forEach(p => { circ(c, p[0], p[1], 5); c.fill(); });
    // tower
    c.beginPath(); c.moveTo(-34, -46); c.lineTo(-24, -230); c.lineTo(24, -230); c.lineTo(34, -46); c.closePath(); fs(c, '#FBF7EE', 3);
    c.save(); c.clip(); c.fillStyle = C.red; c.fillRect(-40, -120, 80, 18); c.fillRect(-40, -190, 80, 14); c.fillStyle = C.gold; c.fillRect(-40, -102, 80, 4); c.restore();
    rr(c, -8, -98, 16, 24, 7); fs(c, '#2A6FBF', 2.4);
    rr(c, -10, -72, 20, 26, 4); fs(c, '#8B5A2B', 2.4);
    // gallery
    rr(c, -34, -240, 68, 12, 3); fs(c, '#2B3F6B', 2.6);
    // lamp room
    rr(c, -20, -278, 40, 38, 5); fs(c, lit ? '#FFF2B0' : '#B8C4D0', 2.6);
    c.beginPath(); c.moveTo(-26, -278); c.lineTo(0, -300); c.lineTo(26, -278); c.closePath(); fs(c, C.red, 2.6);
    // flag
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -300); c.lineTo(0, -330); c.stroke();
    const wv = Math.sin(t * 5) * 3;
    c.beginPath(); c.moveTo(0, -330); c.quadraticCurveTo(14, -332 + wv, 28, -326); c.lineTo(28, -314); c.quadraticCurveTo(14, -318 - wv, 0, -316); c.closePath(); fs(c, lit ? C.red : '#9AA3B3', 2.2);
    c.fillStyle = C.gold; c.fillRect(2, -323, 24, 3);
    if (lit) {
      c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(0, -260, 4, 0, -260, 140); g.addColorStop(0, 'rgba(255,240,170,.9)'); g.addColorStop(1, 'rgba(255,240,170,0)');
      c.fillStyle = g; circ(c, 0, -260, 140); c.fill();
      c.save(); c.translate(0, -260); c.rotate(Math.sin(t * 0.8) * 0.5);
      const g2 = c.createLinearGradient(0, 0, 420, 0); g2.addColorStop(0, 'rgba(255,240,170,.55)'); g2.addColorStop(1, 'rgba(255,240,170,0)');
      c.fillStyle = g2; c.beginPath(); c.moveTo(0, -6); c.lineTo(420, -60); c.lineTo(420, 60); c.lineTo(0, 6); c.closePath(); c.fill();
      c.restore();
      c.globalCompositeOperation = 'source-over';
      drawShard(c, 0, -259, t, 0.5);
    }
    c.restore();
  }

  /* ------------------------------------------------------------- companion */
  // fennec fox; uses sprites 'buddy' / 'buddy_trapped' when provided, else a simple drawing
  function drawBuddy(c, x, y, t, dir, trapped, state) {
    if (IMG.buddy_idle) {
      let n = 'buddy_idle';
      if (trapped) n = 'buddy_trapped';
      else if (state === 'air') n = 'buddy_jump';
      else if (state === 'run') n = 'buddy_run' + (1 + Math.floor(t * 12) % 4);
      else if (state === 'happy') n = 'buddy_happy';
      let oy = trapped ? 8 : 2, sy = trapped ? 1 + Math.sin(t * 3) * 0.02 : 1, sx = 1, rot = 0, flip = dir < 0;
      if (n === 'buddy_idle') { // breathes, glances back now and then, and does a little hop
        const f = t % 5.2;
        sy = 1 + Math.sin(t * 3.2) * 0.025;
        if (f > 2.4 && f < 3.3) flip = !flip;
        if (f > 4.6) { const a = (f - 4.6) / 0.6; oy -= Math.sin(a * Math.PI) * 12; sy *= 1 + Math.sin(a * Math.PI) * 0.06; }
      } else if (n === 'buddy_happy') { // bounces with joy
        const a = (t * 1.8) % 1; oy -= Math.sin(a * Math.PI) * 16; sx = 1 - Math.sin(a * Math.PI) * 0.04; rot = Math.sin(t * 5.6) * 0.08;
      } else if (state === 'run') rot = (dir < 0 ? -1 : 1) * 0.05;
      spr(c, n, x, y + oy, 1, flip, rot, sx, sy);
      return;
    }
    if (trapped) {
      const g = c.createRadialGradient(x, y - 26, 4, x, y - 26, 40); g.addColorStop(0, 'rgba(225,230,240,.2)'); g.addColorStop(1, 'rgba(190,198,212,.85)');
    }
    if (!spr(c, 'buddy', x, y, 46 / 120, dir < 0)) {
      c.save(); c.translate(x, y); c.scale(dir, 1);
      c.beginPath(); c.moveTo(-12, -14); c.quadraticCurveTo(-34, -22 + Math.sin(t * 6) * 4, -30, -34); c.quadraticCurveTo(-22, -22, -8, -18); c.closePath(); fs(c, '#E8B46A', 2.2);
      c.beginPath(); c.moveTo(-30, -34); c.quadraticCurveTo(-27, -28, -24, -27); c.lineTo(-29, -31); c.closePath(); c.fillStyle = '#FFF4E0'; c.fill();
      ell(c, 0, -14, 15, 10); fs(c, '#F0C27D', 2.2);
      [[-7, 0], [6, 0]].forEach(l => { rr(c, l[0] - 2.5, -8, 5, 9, 2); fs(c, '#D9A45C', 1.8); });
      c.beginPath(); c.moveTo(6, -34); c.lineTo(9, -50); c.lineTo(15, -32); c.closePath(); fs(c, '#F0C27D', 2);
      c.beginPath(); c.moveTo(14, -32); c.lineTo(22, -48); c.lineTo(24, -28); c.closePath(); fs(c, '#F0C27D', 2);
      c.fillStyle = '#F7A8A0'; c.beginPath(); c.moveTo(16, -32); c.lineTo(21, -44); c.lineTo(22, -31); c.fill();
      ell(c, 14, -27, 11, 9); fs(c, '#F0C27D', 2.2);
      ell(c, 22, -24, 5, 3.5); fs(c, '#FFF4E0', 1.6);
      circ(c, 26.5, -25, 1.8); c.fillStyle = INK; c.fill();
      circ(c, 16, -29, 2.4); c.fillStyle = INK; c.fill(); circ(c, 16.7, -29.8, 0.8); c.fillStyle = '#fff'; c.fill();
      c.restore();
    }
    if (trapped) { // mist bubble holding it
      c.save(); c.globalAlpha = 0.75 + Math.sin(t * 3) * 0.1;
      const g = c.createRadialGradient(x, y - 26, 6, x, y - 26, 42); g.addColorStop(0, 'rgba(230,234,242,.15)'); g.addColorStop(0.7, 'rgba(200,206,220,.55)'); g.addColorStop(1, 'rgba(170,178,196,.9)');
      c.fillStyle = g; circ(c, x, y - 26, 40); c.fill();
      c.globalAlpha = 0.9; c.fillStyle = '#D5DAE4';
      for (let i = 0; i < 6; i++) { const a = t * 0.8 + i * 1.05; circ(c, x + Math.cos(a) * 38, y - 26 + Math.sin(a) * 38, 9); c.fill(); }
      c.restore();
    }
  }

  /* ----------------------------------------------------------- backgrounds */
  function palm(c, x, y, h, col, lean) {
    c.strokeStyle = col.trunk; c.lineWidth = h * 0.07; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 0.5, y - h * 0.5, x + lean, y - h); c.stroke();
    c.fillStyle = col.leaf;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.48, L = h * 0.42;
      const tx = x + lean, ty = y - h;
      c.beginPath(); c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + Math.cos(a - 0.3) * L * 0.6, ty + Math.sin(a - 0.3) * L * 0.6 - 6, tx + Math.cos(a) * L, ty + Math.sin(a) * L + L * 0.35);
      c.quadraticCurveTo(tx + Math.cos(a + 0.3) * L * 0.5, ty + Math.sin(a + 0.3) * L * 0.5, tx, ty);
      c.fill();
    }
  }
  function buildBackground(scale, W, H) {
    const s = Math.min(scale, 1.6) * 0.8;
    const make = (fn) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(W * s); cv.height = Math.ceil(H * s); const c = cv.getContext('2d'); c.scale(s, s); fn(c); return cv; };
    const wrap = (fn) => (c) => { fn(c, 0); c.save(); c.translate(-W, 0); fn(c, -W); c.restore(); c.save(); c.translate(W, 0); fn(c, W); c.restore(); };

    const far = make(wrap((c) => {
      const r = seeded(11);
      // hills
      c.fillStyle = '#B7D2DF';
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, H * 0.52 - Math.sin(x / W * Math.PI * 4) * 26 - Math.sin(x / W * Math.PI * 10) * 10);
      c.lineTo(W, H); c.closePath(); c.fill();
      // skyline: domes, minarets, towers
      c.fillStyle = '#A5C1D2';
      let x = 20;
      while (x < W - 60) {
        const k = r();
        if (k < 0.25) { const w = 70 + r() * 40; c.fillRect(x, H * 0.55, w, H); circ(c, x + w / 2, H * 0.55, w * 0.33); c.fill(); x += w + 20; }
        else if (k < 0.45) { c.fillRect(x, H * 0.36, 12, H); c.beginPath(); c.moveTo(x - 3, H * 0.36); c.lineTo(x + 6, H * 0.3); c.lineTo(x + 15, H * 0.36); c.fill(); c.fillRect(x - 4, H * 0.42, 20, 5); x += 40; }
        else if (k < 0.65) { const w = 40 + r() * 40, h = 60 + r() * 80; c.fillRect(x, H * 0.62 - h, w, H); x += w + 10; }
        else { palm(c, x + 20, H * 0.66, 70 + r() * 30, { trunk: '#9DB9CA', leaf: '#9DB9CA' }, 6); x += 50; }
      }
      c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, H * 0.6, W, H);
    }));

    const mid = make(wrap((c) => {
      const r = seeded(29);
      // river band
      const g = c.createLinearGradient(0, H * 0.66, 0, H); g.addColorStop(0, '#5DB4E0'); g.addColorStop(1, '#3A93C8');
      c.fillStyle = g; c.fillRect(0, H * 0.68, W, H);
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 3;
      for (let i = 0; i < 18; i++) { const x = r() * W, y = H * 0.72 + r() * H * 0.25; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 + r() * 30, y); c.stroke(); }
      // far bank
      c.fillStyle = '#D8B97F'; c.fillRect(0, H * 0.64, W, H * 0.045);
      // houses & palms
      let x = 0;
      while (x < W - 80) {
        const k = r();
        if (k < 0.45) {
          const w = 70 + r() * 60, h = 50 + r() * 50, y = H * 0.655;
          const cols = ['#E7C089', '#E8A878', '#F0D7A8', '#C9D8E0', '#E6B77E'];
          c.fillStyle = cols[Math.floor(r() * cols.length)]; c.strokeStyle = 'rgba(43,26,18,.55)'; c.lineWidth = 2.5;
          c.fillRect(x, y - h, w, h); c.strokeRect(x, y - h, w, h);
          const band = ['#2A9D8F', '#D8483B', '#2A6FBF', '#E2B33C'][Math.floor(r() * 4)];
          c.fillStyle = band; c.fillRect(x, y - h + 8, w, 6);
          c.fillStyle = 'rgba(43,26,18,.6)'; rr(c, x + w / 2 - 8, y - 26, 16, 26, 7); c.fill();
          if (r() < 0.6) { c.fillStyle = 'rgba(43,26,18,.45)'; c.fillRect(x + 10, y - h + 22, 10, 10); c.fillRect(x + w - 20, y - h + 22, 10, 10); }
          if (r() < 0.5) { // market awning
            const ac = ['#D8483B', '#2A6FBF', '#E2B33C'][Math.floor(r() * 3)];
            for (let i = 0; i < w / 14; i++) { c.fillStyle = i % 2 ? '#FFF1D6' : ac; c.fillRect(x + i * 14, y - 40, 14, 12); }
          }
          x += w + 10 + r() * 30;
        } else if (k < 0.8) {
          palm(c, x + 30, H * 0.66, 110 + r() * 60, { trunk: '#8E6A45', leaf: '#4E9A44' }, -10 + r() * 20); x += 60;
        } else {
          // felucca on the river
          const bx = x, by = H * 0.8;
          c.fillStyle = '#7A5230'; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 60, by); c.lineTo(bx + 50, by + 10); c.lineTo(bx + 8, by + 10); c.closePath(); c.fill();
          c.fillStyle = '#FBF3E2'; c.beginPath(); c.moveTo(bx + 30, by - 2); c.lineTo(bx + 30, by - 70); c.quadraticCurveTo(bx + 60, by - 30, bx + 58, by - 4); c.closePath(); c.fill();
          x += 90;
        }
      }
    }));
    return { far, mid, W, H };
  }

  /* ------------------------------------------------- power-ups and Omdurman */
  function glowDisc(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, col + '0.75)'); g.addColorStop(1, col + '0)'); c.fillStyle = g; circ(c, x, y, r); c.fill(); }
  function drawNote(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 2.2;
    ell(c, 0, 0, 5, 3.8, -0.4); c.fill(); c.beginPath(); c.moveTo(4.4, -1); c.lineTo(4.4, -18); c.quadraticCurveTo(10, -14, 11, -8); c.stroke(); c.restore();
  }
  // kind: scarf | vest | rhythm | compass ; (x,y) = centre
  function drawPower(c, x, y, t, kind, noGlow) {
    const b = Math.sin(t * 3) * 4;
    c.save(); c.translate(x, y + b);
    if ((kind === 'mask' || kind === 'gloves') && IMG[kind]) {
      if (!noGlow) glowDisc(c, 0, 0, 34, kind === 'mask' ? 'rgba(150,220,255,' : 'rgba(190,255,170,');
      spr(c, kind, 0, 0); c.restore(); return;
    }
    if (!noGlow) glowDisc(c, 0, 0, 34, kind === 'vest' ? 'rgba(255,214,90,' : kind === 'rhythm' ? 'rgba(255,150,220,' : kind === 'compass' || kind === 'mask' ? 'rgba(150,220,255,' : kind === 'gloves' ? 'rgba(190,255,170,' : 'rgba(255,240,170,');
    if (kind === 'gloves') {
      // a pair of leather climbing gloves with a gold cuff and a small green leaf charm
      for (const s of [-1, 1]) {
        c.save(); c.translate(s * 10, 2); c.rotate(s * 0.22); c.scale(s, 1);
        c.beginPath(); c.moveTo(-9, 16); c.lineTo(-10, -2);
        for (let k = 0; k < 4; k++) { const fx = -9 + k * 5.2; c.lineTo(fx, -14 - (k === 1 || k === 2 ? 4 : 0)); c.quadraticCurveTo(fx + 2.6, -19 - (k === 1 || k === 2 ? 4 : 0), fx + 5, -14 - (k === 1 || k === 2 ? 4 : 0)); }
        c.lineTo(11, -2); c.quadraticCurveTo(17, -8, 16, -1); c.lineTo(10, 8); c.lineTo(9, 16); c.closePath();
        fs(c, '#A8723E', 2.4);
        rr(c, -11, 10, 22, 8, 3); fs(c, '#E2B33C', 2);
        c.strokeStyle = 'rgba(43,26,18,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-4, -8); c.lineTo(-4, 4); c.moveTo(2, -10); c.lineTo(2, 4); c.stroke();
        c.restore();
      }
      c.fillStyle = '#4C9A2F'; ell(c, 0, 20, 4, 7, 0.6); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke();
    }
    if (kind === 'mask') {
      // diving mask with a coral-pink frame and a snorkel
      c.strokeStyle = INK; c.lineWidth = 2.4;
      rr(c, 16, -26, 7, 30, 3.5); fs(c, '#F2C230', 2.2); rr(c, 15, -30, 9, 6, 2); fs(c, '#D8483B', 2);
      c.beginPath(); c.moveTo(-24, -2); c.quadraticCurveTo(-30, 10, -20, 12); c.moveTo(24, -2); c.quadraticCurveTo(30, 10, 20, 12); c.stroke();
      rr(c, -22, -14, 44, 26, 12); fs(c, '#F08A7A', 2.6);
      rr(c, -17, -10, 34, 18, 9); const g = c.createLinearGradient(-17, -10, 17, 8); g.addColorStop(0, '#BFF3FF'); g.addColorStop(1, '#3FA9D6'); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-11, -5); c.lineTo(-4, -5); c.stroke();
      rr(c, -5, 6, 10, 7, 3); fs(c, '#F08A7A', 2);
      for (let k = 0; k < 3; k++) { const bt = (t * 0.9 + k / 3) % 1; c.globalAlpha = 1 - bt; circ(c, 20 + Math.sin(bt * 9) * 3, -32 - bt * 26, 2.5 + k); c.strokeStyle = '#BFF3FF'; c.lineWidth = 1.6; c.stroke(); c.globalAlpha = 1; }
    }
    if (kind === 'scarf') {
      c.rotate(Math.sin(t * 2) * 0.12);
      const W = 46, Hh = 14;
      for (let i = 0; i < 5; i++) {
        c.fillStyle = SCARF[i];
        c.beginPath();
        for (let k = 0; k <= 10; k++) { const xx = -W / 2 + k * W / 10, yy = -Hh / 2 + i * Hh / 5 + Math.sin(k * 0.7 + t * 6) * 3; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
        for (let k = 10; k >= 0; k--) { const xx = -W / 2 + k * W / 10, yy = -Hh / 2 + (i + 1) * Hh / 5 + Math.sin(k * 0.7 + t * 6) * 3; c.lineTo(xx, yy); }
        c.closePath(); c.fill();
      }
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath();
      for (let k = 0; k <= 10; k++) { const xx = -W / 2 + k * W / 10, yy = -Hh / 2 + Math.sin(k * 0.7 + t * 6) * 3; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
      for (let k = 10; k >= 0; k--) { const xx = -W / 2 + k * W / 10, yy = Hh / 2 + Math.sin(k * 0.7 + t * 6) * 3; c.lineTo(xx, yy); }
      c.closePath(); c.stroke();
      c.fillStyle = '#F2C230'; for (let k = 0; k < 4; k++) { c.fillRect(W / 2 - 1 + Math.sin(t * 6 + 7) * 3, -Hh / 2 + k * 4, 6, 2); }
      c.strokeStyle = 'rgba(160,230,255,.8)'; c.lineWidth = 2;
      for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-W / 2 - 6 - k * 4, -8 + k * 8); c.lineTo(-W / 2 - 18 - k * 4, -8 + k * 8); c.stroke(); }
    } else if (kind === 'vest') {
      c.beginPath(); c.moveTo(-15, -18); c.lineTo(-5, -18); c.lineTo(0, -6); c.lineTo(5, -18); c.lineTo(15, -18); c.lineTo(17, 16); c.quadraticCurveTo(0, 22, -17, 16); c.closePath();
      const g = c.createLinearGradient(-17, -18, 17, 20); g.addColorStop(0, '#5A4636'); g.addColorStop(1, '#2E241C'); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke();
      c.strokeStyle = '#E2B33C'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-5, -16); c.lineTo(0, -4); c.lineTo(5, -16); c.stroke();
      c.fillStyle = '#D8483B'; for (let k = 0; k < 4; k++) { tri(c, -14 + k * 8, 13, -10 + k * 8, 6, -6 + k * 8, 13); c.fill(); }
      c.fillStyle = '#F2C230'; for (let k = 0; k < 4; k++) { tri(c, -14 + k * 8, 6, -10 + k * 8, 13, -6 + k * 8, 6); c.globalAlpha = 0.9; c.fill(); c.globalAlpha = 1; }
      c.strokeStyle = 'rgba(255,240,170,.9)'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 25 + Math.sin(t * 4) * 1.5, -2.6, -0.5); c.stroke();
    } else if (kind === 'rhythm') {
      if (IMG.drum) spr(c, 'drum', 0, 18, 0.72);
      for (let k = 0; k < 3; k++) { const a = t * 2.2 + k * 2.09; drawNote(c, Math.cos(a) * 26, Math.sin(a) * 18 - 6, 1, ['#FF6FB5', '#7FD0F0', '#FFD54A'][k]); }
    } else if (kind === 'compass') {
      circ(c, 0, 0, 18); const g = c.createRadialGradient(-5, -6, 2, 0, 0, 18); g.addColorStop(0, '#FFE7A0'); g.addColorStop(1, '#B8892A'); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke();
      circ(c, 0, 0, 12.5); c.fillStyle = '#1E5FA8'; c.fill(); c.strokeStyle = '#FFF1C4'; c.lineWidth = 1.5; c.stroke();
      c.save(); c.rotate(Math.sin(t * 1.7) * 0.6);
      c.fillStyle = '#E8483B'; tri(c, 0, -11, -3.5, 0, 3.5, 0); c.fill(); c.fillStyle = '#FFFFFF'; tri(c, 0, 11, -3.5, 0, 3.5, 0); c.fill();
      c.restore(); circ(c, 0, 0, 2.2); c.fillStyle = INK; c.fill();
      circ(c, 0, -21, 4); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke();
    }
    c.restore();
  }
  function tri(c, x1, y1, x2, y2, x3, y3) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); }
  const iconCache = {};
  function powerIcon(kind) {
    if (iconCache[kind]) return iconCache[kind];
    const cv = document.createElement('canvas'); cv.width = cv.height = 96; const c = cv.getContext('2d');
    c.translate(48, 48); c.scale(1.6, 1.6); c.lineJoin = c.lineCap = 'round';
    drawPower(c, 0, kind === 'rhythm' ? -4 : 0, 0.6, kind, true);
    return (iconCache[kind] = cv.toDataURL());
  }
  // hidden/visible city symbol: Khartoum = water drop, Omdurman = drum
  const TOKSYM = { date: ['sym_4', 'rgba(255,220,150,'], leaf: ['sym_5', 'rgba(190,255,170,'], gum: ['sym_6', 'rgba(255,200,120,'],
    fruit: ['sym_7', 'rgba(255,210,170,'], gear: ['sym_8', 'rgba(170,210,255,'],
    // 1.0 cities (batch 4)
    door: ['sym_9', 'rgba(200,220,255,'], pyr: ['sym_pyr', 'rgba(255,200,150,'], dome: ['sym_dome', 'rgba(255,230,170,'],
    fish: ['sym_fish', 'rgba(170,220,255,'], grain: ['sym_grain', 'rgba(230,255,170,'],
    // 1.1 cities (batch 5)
    sail: ['sym_sail', 'rgba(200,230,255,'], barkal: ['sym_barkal', 'rgba(255,205,160,'], sesame: ['sym_sesame', 'rgba(255,240,180,'],
    gold: ['sym_gold', 'rgba(255,225,120,'], calabash: ['sym_calabash', 'rgba(255,200,150,'],
    // 1.6 cities (batch 8)
    beaker: ['sym_beaker', 'rgba(255,210,150,'], lion: ['sym_lion', 'rgba(255,225,150,'], feather: ['sym_feather', 'rgba(210,255,190,'],
    pearl: ['sym_pearl', 'rgba(220,235,255,'], jabana: ['sym_jabana', 'rgba(255,215,170,'] };
  function drawToken(c, x, y, t, kind, alpha) {
    c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
    if (kind === 'drum' && IMG.sym_1) { const b = Math.sin(t * 3) * 4; glow(c, x, y + b, 30, 'rgba(255,220,150,'); spr(c, 'sym_1', x, y + b + 24, 1); }
    else if (kind === 'taka' && IMG.sym_3) { const b = Math.sin(t * 3) * 4; glow(c, x, y + b, 30, 'rgba(190,255,210,'); spr(c, 'sym_3', x, y + b + 24, 1); }
    else if (TOKSYM[kind] && IMG[TOKSYM[kind][0]]) { const b = Math.sin(t * 3) * 4; glow(c, x, y + b, 30, TOKSYM[kind][1]); spr(c, TOKSYM[kind][0], x, y + b + 24, 1); }
    else if (kind === 'shell' && IMG.sym_2) { const b = Math.sin(t * 3) * 4; glow(c, x, y + b, 30, 'rgba(255,200,190,'); spr(c, 'sym_2', x, y + b + 24, 1); }
    else drawDrop(c, x, y, t);
    c.restore();
  }
  // a hanging fabric: anchor (ax, ay) on a beam, platform at (x, y) with width w
  const FABRIC = [['#D8483B', '#F2C230'], ['#2B3F8C', '#E2B33C'], ['#19A89F', '#FFF1D6'], ['#F08A24', '#2B3F8C']];
  function drawFabric(c, b, t) {
    if (b.vine) return drawVine(c, b, t);
    const [col, band] = FABRIC[b.col % FABRIC.length];
    // beam with a lantern
    rr(c, b.ax - 40, b.ay - 8, 80, 12, 4); fs(c, '#8B5A2B', 2.2);
    c.strokeStyle = '#7A5230'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(b.ax - 6, b.ay + 2); c.lineTo(b.x + 6, b.y + 2); c.moveTo(b.ax + 6, b.ay + 2); c.lineTo(b.x + b.w - 6, b.y + 2); c.stroke();
    // cloth hanging under the plank, swaying a bit behind the motion
    const sway = (b.dx || 0) * -2.5;
    c.beginPath(); c.moveTo(b.x + 2, b.y + 8); c.lineTo(b.x + b.w - 2, b.y + 8);
    c.quadraticCurveTo(b.x + b.w + sway, b.y + 50, b.x + b.w - 8 + sway, b.y + 78);
    for (let k = 0; k < 6; k++) { const xx = b.x + b.w - 8 + sway - (k + 1) * (b.w - 16) / 6; c.lineTo(xx + (b.w - 16) / 12, b.y + 70); c.lineTo(xx, b.y + 78); }
    c.quadraticCurveTo(b.x + sway, b.y + 50, b.x + 2, b.y + 8); c.closePath();
    const g = c.createLinearGradient(b.x, 0, b.x + b.w, 0); g.addColorStop(0, col); g.addColorStop(0.5, '#ffffff22'); g.addColorStop(1, col);
    c.fillStyle = col; c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    c.save(); c.clip(); c.fillStyle = band;
    for (let k = 0; k < b.w / 12; k++) { tri(c, b.x + k * 12 + sway * 0.5, b.y + 40, b.x + k * 12 + 6 + sway * 0.5, b.y + 30, b.x + k * 12 + 12 + sway * 0.5, b.y + 40); c.fill(); }
    c.restore();
    // plank you stand on
    rr(c, b.x, b.y, b.w, 10, 3); fs(c, '#A8723E', 2.2);
    c.fillStyle = '#C58C52'; c.fillRect(b.x + 4, b.y + 2, b.w - 8, 2.5);
  }
  // drum platform: lit = glowing in the beat, done = rhythm restored
  function drawDrum(c, x, y, t, lit, done) {
    if (lit || done) glowDisc(c, x, y - 30, lit ? 58 : 40, done ? 'rgba(255,214,90,' : 'rgba(150,230,255,');
    if (!spr(c, 'drum', x, y + 2, 1, false, 0, 1 + (lit ? Math.sin(t * 30) * 0.03 : 0), 1)) { rr(c, x - 22, y - 46, 44, 46, 8); fs(c, '#B9663C', 2.4); }
    if (done) for (let k = 0; k < 2; k++) drawNote(c, x - 12 + k * 22, y - 62 - ((t * 30 + k * 14) % 26), 1, '#FFD54A');
  }
  // the Mist Drummer: a big storm cloud beating a drum; calm = gentle and smiling
  function drawDrummer(c, x, y, t, dir, calm, flash) {
    c.save();
    if (flash) c.filter = 'brightness(1.7)';
    else if (!calm) c.filter = 'brightness(.72) saturate(.55) contrast(1.1)';
    const beat = calm ? 0 : Math.abs(Math.sin(t * 7));
    if (!calm) { c.globalAlpha *= 0.5; c.fillStyle = '#8E95A6'; for (let i = 0; i < 5; i++) { circ(c, x + Math.sin(t * 2 + i * 1.3) * 70, y + 16 + Math.cos(t * 3 + i) * 6, 12); c.fill(); } c.globalAlpha /= 0.5; }
    spr(c, 'mist', x, y + beat * 4, 2.5, dir < 0, 0, 1 + beat * 0.04, 1 - beat * 0.04);
    c.filter = flash ? 'brightness(1.7)' : 'none';
    spr(c, 'drum', x + 4, y + 30, 0.9);
    // drumsticks
    c.strokeStyle = '#6B421E'; c.lineWidth = 5; c.lineCap = 'round';
    for (const s of [-1, 1]) { const a = calm ? 0.2 : Math.sin(t * 14 + (s > 0 ? Math.PI : 0)) * 0.6; c.beginPath(); c.moveTo(x + s * 46, y - 40); c.lineTo(x + s * 14 + Math.sin(a) * 18, y - 18 + Math.cos(a) * 8); c.stroke(); }
    c.filter = 'none';
    if (calm) for (let k = 0; k < 3; k++) drawNote(c, x - 30 + k * 30, y - 130 - ((t * 24 + k * 20) % 40), 1.3, ['#FF6FB5', '#7FD0F0', '#FFD54A'][k]);
    c.restore();
  }

  /* ------------------------------------------------------------ Port Sudan */
  // a small red-and-white beacon (the lighthouse sprite at a third of its size); lit = shining
  function drawBeacon(c, x, y, t, on) {
    if (on) {
      c.save(); c.globalCompositeOperation = 'lighter';
      glowDisc(c, x, y - 104, 70 + Math.sin(t * 4) * 6, 'rgba(255,240,170,');
      c.translate(x, y - 104); c.rotate(Math.sin(t * 1.4) * 0.6);
      const g = c.createLinearGradient(0, 0, 170, 0); g.addColorStop(0, 'rgba(255,240,170,.5)'); g.addColorStop(1, 'rgba(255,240,170,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, -3); c.lineTo(170, -26); c.lineTo(170, 26); c.lineTo(0, 3); c.closePath(); c.fill();
      c.restore();
    }
    // a rock base so the beacon reads as part of the level, not the backdrop
    c.fillStyle = 'rgba(43,26,18,.22)'; ell(c, x, y, 34, 6); c.fill();
    if (!on) { // unlit: a pulsing ring around the lamp invites a touch
      const k = (t * 1.2) % 1;
      c.save(); c.globalAlpha = 0.9 * (1 - k); c.strokeStyle = '#9FF0FF'; c.lineWidth = 3; circ(c, x, y - 104, 12 + k * 26); c.stroke(); c.restore();
    }
    c.save(); c.filter = 'drop-shadow(0 0 1.5px #2B1A12) drop-shadow(0 0 1.5px #2B1A12)';
    const ok = spr(c, on ? 'light_on' : 'light_off', x, y + 2, 0.4);
    c.restore();
    if (!ok) { c.save(); c.translate(x, y); c.scale(0.34, 0.34); drawLighthouse(c, 0, 0, t, on); c.restore(); }
  }
  function drawBubble(c, x, y, r, t) {
    circ(c, x, y, r); const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(0.6, 'rgba(190,240,255,.25)'); g.addColorStop(1, 'rgba(160,230,255,.55)');
    c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.8; c.stroke();
    c.beginPath(); c.arc(x - r * 0.35, y - r * 0.35, r * 0.35, 3.4, 4.6); c.stroke();
  }
  // a vent in the seabed (rocks + a coral tuft) that breathes out air bubbles
  function drawVent(c, x, y, t) {
    c.fillStyle = '#8C6F86'; ell(c, x - 12, y - 6, 16, 9); c.fill(); ell(c, x + 12, y - 5, 14, 8); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; ell(c, x, y - 8, 9, 5); c.fillStyle = '#3B2E40'; c.fill(); c.stroke();
    for (let k = 0; k < 3; k++) { const bt = (t * 1.6 + k / 3) % 1; c.globalAlpha = 0.8 * (1 - bt); drawBubble(c, x + Math.sin(bt * 10 + k) * 4, y - 14 - bt * 30, 3 + k, t); c.globalAlpha = 1; }
  }
  function drawJelly(c, x, y, t, sq, puff) {
    if (skin.jelly && IMG[skin.jelly]) { // Sanganeb puffer: swims about, puffs up into a spiky ball now and then
      const n = puff || sq ? skin.jelly + '_flat' : skin.jelly, d = Math.cos(t * 0.9) >= 0 ? 1 : -1;
      spr(c, n, x, y - 14 + Math.sin(t * 2) * 2, 1, d < 0, Math.sin(t * 1.6) * 0.05, 1, 1 - sq * 0.4);
      return;
    }
    if (IMG.jelly) { // painted jelly: a slow pulse, squashed when stomped
      const p = Math.sin(t * 4) * 0.06;
      spr(c, 'jelly', x, y - 6 + Math.sin(t * 2) * 2, 1, false, Math.sin(t * 1.6) * 0.06, 1 + p, 1 - p - sq * 0.4);
      return;
    }
    c.save(); c.translate(x, y);
    const p = Math.sin(t * 4) * 0.12;
    c.strokeStyle = 'rgba(255,170,210,.9)'; c.lineWidth = 2.5; c.lineCap = 'round';
    for (let k = 0; k < 5; k++) { const sx = -12 + k * 6; c.beginPath(); c.moveTo(sx, -6); c.quadraticCurveTo(sx + Math.sin(t * 5 + k) * 6, 8, sx + Math.sin(t * 4 + k * 2) * 4, 18 - sq * 10); c.stroke(); }
    c.scale(1 + p, 1 - p * 0.8 - sq * 0.4);
    c.beginPath(); c.moveTo(-18, -4); c.quadraticCurveTo(-18, -30, 0, -30); c.quadraticCurveTo(18, -30, 18, -4); c.quadraticCurveTo(9, 0, 0, -4); c.quadraticCurveTo(-9, 0, -18, -4); c.closePath();
    const g = c.createLinearGradient(0, -30, 0, 0); g.addColorStop(0, 'rgba(255,150,205,.95)'); g.addColorStop(1, 'rgba(220,120,230,.75)');
    c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, -7, -20, 5, 3, -0.5); c.fill();
    c.fillStyle = INK; circ(c, -6, -12, 2.4); c.fill(); circ(c, 6, -12, 2.4); c.fill();
    c.restore();
  }
  function drawUrchin(c, x, y, t) {
    if (IMG.urchin) { const b = Math.sin(t * 3) * 0.03; spr(c, 'urchin', x, y + 2, 1, Math.sin(t * 0.7) < 0, 0, 1 + b, 1 - b); return; }
    c.save(); c.translate(x, y - 14);
    c.strokeStyle = '#2E1F3A'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (let k = 0; k < 14; k++) { const a = Math.PI + k / 13 * Math.PI, l = 22 + Math.sin(t * 3 + k) * 2; c.beginPath(); c.moveTo(Math.cos(a) * 8, Math.sin(a) * 8); c.lineTo(Math.cos(a) * l, Math.sin(a) * l * 0.95); c.stroke(); }
    ell(c, 0, 4, 15, 11); fs(c, '#5B3A78', 2.4);
    c.fillStyle = '#7D57A0'; circ(c, -4, 0, 4); c.fill();
    c.restore();
  }
  // a spout of water shooting up from the seabed to the surface (x0..x1, top = surface y)
  function drawSpout(c, x0, x1, top, bot, t) {
    const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgba(230,250,255,.55)'); g.addColorStop(1, 'rgba(230,250,255,.1)');
    c.fillStyle = g; c.fillRect(x0 + 8, top, x1 - x0 - 16, bot - top);
    for (let k = 0; k < 7; k++) { const bt = (t * 1.3 + k / 7) % 1; drawBubble(c, x0 + 14 + ((k * 37) % (x1 - x0 - 28)), bot - bt * (bot - top), 3 + (k % 3) * 2, t); }
    // the jet above the surface
    c.fillStyle = 'rgba(235,250,255,.8)';
    for (let k = 0; k < 4; k++) { const h = 30 + Math.abs(Math.sin(t * 6 + k)) * 26; ell(c, x0 + (x1 - x0) * (0.25 + k * 0.17), top - h / 2, 8, h / 2); c.fill(); }
  }
  // the Coral Crab: shell = closed coral shield; open = shield folded back; hit = flash; calm = smiling
  function drawCrab(c, x, y, t, dir, st) {
    if (IMG.crab) { // painted crab: angry with the shell shut, smiling with it open
      c.save();
      if (st.flash > 0) c.filter = 'brightness(1.8)';
      const walk = st.calm ? 0 : Math.sin(t * 12) * (st.moving ? 1 : 0.2);
      const open = st.open || st.calm, b = open ? Math.sin(t * 2.5) * 0.02 : Math.abs(walk) * 0.03;
      spr(c, open ? 'crab_calm' : 'crab', x, y + 2, 1, dir < 0, walk * 0.04, 1 + b, 1 - b);
      c.restore(); return;
    }
    c.save(); c.translate(x, y);
    if (st.flash > 0) c.filter = 'brightness(1.8)';
    const walk = st.calm ? 0 : Math.sin(t * 12) * (st.moving ? 1 : 0.2);
    // legs
    c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round';
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
      const bx = s * (22 + k * 12), w = walk * (k % 2 ? 1 : -1) * 5;
      c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(bx, -26); c.lineTo(bx + s * 18 + w, -30); c.lineTo(bx + s * 26 + w, -2); c.stroke();
      c.strokeStyle = '#E2583E'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(bx, -26); c.lineTo(bx + s * 18 + w, -30); c.lineTo(bx + s * 26 + w, -2); c.stroke();
    }
    // claws (snap while angry)
    const snap = st.calm ? 0.25 : Math.abs(Math.sin(t * 5)) * 0.5;
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 58, -58 - (st.calm ? 0 : Math.sin(t * 3 + s) * 4)); c.scale(s, 1);
      c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(-24, 26); c.lineTo(-6, 10); c.stroke();
      c.strokeStyle = '#E2583E'; c.lineWidth = 5; c.beginPath(); c.moveTo(-24, 26); c.lineTo(-6, 10); c.stroke();
      c.save(); c.rotate(-snap); c.beginPath(); c.moveTo(-8, 4); c.quadraticCurveTo(4, -24, 24, -12); c.quadraticCurveTo(10, -6, 4, 4); c.closePath(); fs(c, '#F06A4A', 2.4); c.restore();
      c.save(); c.rotate(snap * 0.6); c.beginPath(); c.moveTo(-8, 6); c.quadraticCurveTo(8, 14, 22, 4); c.quadraticCurveTo(8, 2, 2, -2); c.closePath(); fs(c, '#F06A4A', 2.4); c.restore();
      c.restore();
    }
    // body
    ell(c, 0, -34, 52, 28); const g = c.createLinearGradient(0, -62, 0, -6); g.addColorStop(0, '#FF8A5C'); g.addColorStop(1, '#D8483B'); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#FFC1A0'; ell(c, 0, -22, 32, 10); c.fill();
    // eyes on stalks
    for (const s of [-1, 1]) {
      c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(s * 14, -56); c.lineTo(s * 18, -78); c.stroke();
      circ(c, s * 18, -82, 9); fs(c, '#FFFFFF', 2.4);
      circ(c, s * 18 + dir * 3, st.calm ? -83 : -81, 4.2); c.fillStyle = INK; c.fill();
      if (!st.calm) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(s * 8, -94); c.lineTo(s * 26, -88); c.stroke(); }
    }
    // mouth
    c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath();
    if (st.calm) c.arc(0, -36, 9, 0.2, Math.PI - 0.2); else { c.moveTo(-9, -32); c.quadraticCurveTo(0, -38, 9, -32); }
    c.stroke();
    // coral shield on the back: closes over the shell, folds back when open
    const o = st.open;
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 6, -54); c.rotate(s * (0.15 + o * 1.05));
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 50, -6, s * 54, 18); c.quadraticCurveTo(s * 30, 4, 0, 6); c.closePath();
      fs(c, o > 0.5 ? '#C9A0B8' : '#F29BB8', 2.6);
      c.fillStyle = '#FFD1E0'; for (let k = 0; k < 4; k++) { circ(c, s * (12 + k * 10), 4 - k * 0.5 + (k % 2) * 4, 3); c.fill(); }
      c.restore();
    }
    if (!o) { // coral spikes on top while shielded
      c.fillStyle = '#F29BB8'; c.strokeStyle = INK; c.lineWidth = 2;
      for (let k = -2; k <= 2; k++) { tri(c, k * 14 - 6, -60, k * 14, -76 - (k % 2 ? 0 : 6), k * 14 + 6, -60); c.fill(); c.stroke(); }
    } else if (!st.calm) { // the soft shell top glows: jump here
      c.save(); c.globalAlpha = 0.5 + Math.sin(t * 8) * 0.3; c.strokeStyle = '#FFF2B0'; c.lineWidth = 3; ell(c, 0, -62, 26, 8); c.stroke(); c.restore();
    }
    c.restore();
  }
  // under-sea look for deep water: coloured depth, light shafts, sea grass and corals on the bed
  function drawSea(c, ax, bx, top, bot, t) {
    const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, '#5FD0E6'); g.addColorStop(0.35, '#2E9CCB'); g.addColorStop(1, '#14457E');
    c.fillStyle = g; c.beginPath(); c.moveTo(ax, bot);
    for (let wx = ax; wx <= bx; wx += 12) c.lineTo(wx, top + 8 + Math.sin(wx * 0.05 + t * 3) * 3);
    c.lineTo(bx, top + 8); c.lineTo(bx, bot); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.rect(ax, top, bx - ax, bot - top); c.clip();
    c.globalCompositeOperation = 'lighter';
    for (let x = Math.floor(ax / 160) * 160; x < bx; x += 160) {
      const a = 0.06 + Math.sin(t * 0.7 + x) * 0.03;
      c.fillStyle = `rgba(200,250,255,${a})`;
      c.beginPath(); c.moveTo(x, top); c.lineTo(x + 50, top); c.lineTo(x + 130, bot); c.lineTo(x + 70, bot); c.closePath(); c.fill();
    }
    c.restore();
  }
  function drawSeaGrass(c, x, y, t, k) {
    const cols = ['#2E9E6F', '#45B07A', '#F08A7A', '#F2C230', '#B57BD8'];
    if (k % 3 === 0) { // coral fan
      c.strokeStyle = cols[2 + (k % 3)]; c.lineWidth = 4; c.lineCap = 'round';
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + i * 6, y - 18, x + i * 9 + Math.sin(t + i) * 2, y - 30 - (2 - Math.abs(i)) * 6); c.stroke(); }
    } else {
      c.strokeStyle = cols[k % 2]; c.lineWidth = 5; c.lineCap = 'round';
      for (let i = 0; i < 3; i++) { const h = 30 + ((k * 7 + i * 13) % 24); c.beginPath(); c.moveTo(x + i * 7, y); c.quadraticCurveTo(x + i * 7 + Math.sin(t * 1.6 + i + k) * 9, y - h / 2, x + i * 7 + Math.sin(t * 1.6 + i + k + 1) * 6, y - h); c.stroke(); }
    }
  }

  /* --------------------------------------------------------------- Kassala */
  // stone creature: a walking granite boulder; hp 1 = cracked
  function drawRock(c, x, y, t, dir, hp, sq, flash) {
    if (IMG.rock) {
      c.save(); if (flash) c.filter = 'brightness(1.8)';
      const step = Math.sin(t * 9);
      spr(c, hp < 2 ? 'rock_crack' : 'rock', x, y + 1 - Math.abs(step) * 2, 1, dir < 0, step * 0.05, 1 + sq * 0.3, 1 - sq * 0.5);
      c.restore(); return;
    }
    c.save(); c.translate(x, y);
    if (flash) c.filter = 'brightness(1.8)';
    const step = Math.sin(t * 9);
    c.fillStyle = INK; for (const s of [-1, 1]) { rr(c, s * 10 - 6 + step * s * 2, -8, 12, 9, 3); c.fill(); }
    c.scale(1 + sq * 0.3, 1 - sq * 0.5);
    c.beginPath(); c.moveTo(-20, -6); c.lineTo(-22, -20); c.lineTo(-14, -32); c.lineTo(-2, -36); c.lineTo(12, -33); c.lineTo(21, -22); c.lineTo(20, -7); c.quadraticCurveTo(0, -1, -20, -6); c.closePath();
    const g = c.createLinearGradient(0, -36, 0, -2); g.addColorStop(0, '#A3968C'); g.addColorStop(1, '#6E6158'); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = '#5FAE3A'; ell(c, -4, -34, 9, 3.5); c.fill(); // a tuft of moss
    c.fillStyle = '#FFFFFF'; circ(c, dir * 5 - 5, -21, 4.5); c.fill(); circ(c, dir * 5 + 6, -21, 4.5); c.fill();
    c.fillStyle = INK; circ(c, dir * 6 - 5, -20, 2.2); c.fill(); circ(c, dir * 6 + 6, -20, 2.2); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(dir * 5 - 11, -28); c.lineTo(dir * 5 - 1, -26); c.moveTo(dir * 5 + 1, -26); c.lineTo(dir * 5 + 11, -28); c.stroke();
    if (hp < 2) { c.strokeStyle = '#2B1A12'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -35); c.lineTo(-3, -26); c.lineTo(-9, -18); c.lineTo(-4, -10); c.moveTo(-3, -26); c.lineTo(5, -24); c.stroke(); }
    c.restore();
  }
  // a stone rune standing on a ledge; lit = the carving glows gold
  function drawRune(c, x, y, t, on) {
    if (IMG.rune_off) {
      c.save(); c.translate(x, y);
      if (on) glowDisc(c, 0, -30, 50 + Math.sin(t * 4) * 4, 'rgba(255,214,90,');
      else { const k = (t * 1.1) % 1; c.save(); c.globalAlpha = 0.8 * (1 - k); c.strokeStyle = '#9FF0FF'; c.lineWidth = 3; circ(c, 0, -30, 16 + k * 26); c.stroke(); c.restore(); }
      c.restore();
      const rn = skin.rune && IMG[skin.rune + '_off'] ? skin.rune : 'rune';
      spr(c, rn + (on ? '_on' : '_off'), x, y + 1);
      return;
    }
    c.save(); c.translate(x, y);
    if (on) glowDisc(c, 0, -30, 46 + Math.sin(t * 4) * 4, 'rgba(255,214,90,');
    else { const k = (t * 1.1) % 1; c.save(); c.globalAlpha = 0.8 * (1 - k); c.strokeStyle = '#9FF0FF'; c.lineWidth = 3; circ(c, 0, -30, 14 + k * 24); c.stroke(); c.restore(); }
    c.beginPath(); c.moveTo(-16, 0); c.lineTo(-18, -44); c.quadraticCurveTo(0, -60, 18, -44); c.lineTo(16, 0); c.closePath();
    const g = c.createLinearGradient(-18, 0, 18, 0); g.addColorStop(0, '#8E8379'); g.addColorStop(1, '#B3A79C'); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = on ? '#FFE07A' : '#5D534C'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-8, -12); c.lineTo(-1, -40); c.lineTo(8, -12); c.moveTo(-5, -24); c.lineTo(5, -24); c.moveTo(0, -12); c.lineTo(0, -6); c.stroke();
    if (on) { c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,240,170,.6)'; c.lineWidth = 6; c.stroke(); }
    c.restore();
  }
  // the Mountain Shade: a looming cloud of dark rock dust with amber eyes; size shrinks as runes are lit
  function drawShade(c, x, y, t, size, flash, alpha) {
    if (IMG.shade) {
      c.save(); c.globalAlpha *= alpha; if (flash) c.filter = 'brightness(2)';
      // a dusty trail under the cloud, then the painted shade breathing and swaying
      c.fillStyle = 'rgba(58,44,70,.45)';
      c.beginPath(); c.moveTo(x - 40 * size, y + 20 * size); c.quadraticCurveTo(x - 20 * size, y + (78 + Math.sin(t * 3) * 10) * size, x, y + 58 * size);
      c.quadraticCurveTo(x + 20 * size, y + (82 + Math.cos(t * 3) * 10) * size, x + 40 * size, y + 20 * size); c.closePath(); c.fill();
      const br = Math.sin(t * 2) * 0.04;
      spr(c, 'shade', x, y - 8 * size + Math.sin(t * 1.5) * 4, size, false, Math.sin(t * 0.9) * 0.05, 1 + br, 1 - br);
      c.restore(); return;
    }
    c.save(); c.translate(x, y); c.scale(size, size); c.globalAlpha *= alpha;
    if (flash) c.filter = 'brightness(2)';
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * 6.28 + t * 0.6, r = 34 + Math.sin(t * 2 + i) * 6;
      c.fillStyle = i % 2 ? 'rgba(58,44,70,.85)' : 'rgba(84,66,92,.8)';
      circ(c, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.7 - 6, 30 + (i % 3) * 6); c.fill();
    }
    // wispy tail
    c.fillStyle = 'rgba(58,44,70,.6)';
    c.beginPath(); c.moveTo(-40, 10); c.quadraticCurveTo(-20, 70 + Math.sin(t * 3) * 10, 0, 50); c.quadraticCurveTo(20, 76 + Math.cos(t * 3) * 10, 40, 10); c.closePath(); c.fill();
    // orbiting rock shards
    for (let i = 0; i < 4; i++) {
      const a = t * 1.4 + i * 1.57; c.save(); c.translate(Math.cos(a) * 70, Math.sin(a) * 34 - 6); c.rotate(a * 2);
      c.beginPath(); c.moveTo(-8, -5); c.lineTo(0, -10); c.lineTo(9, -3); c.lineTo(5, 7); c.lineTo(-6, 6); c.closePath(); fs(c, '#7E6F66', 2); c.restore();
    }
    // eyes and frown
    c.fillStyle = '#FFB13B';
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 8, -14); c.lineTo(s * 26, -20); c.lineTo(s * 22, -6); c.closePath(); c.fill(); }
    c.strokeStyle = '#1C1222'; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, 12); c.quadraticCurveTo(0, 4, 14, 12); c.stroke();
    c.restore();
  }
  /* ---- second wave of cities (Dongola, Wad Madani, El Obeid, Nyala, Atbara): code-drawn until painted art arrives */
  // Nyala: a jungle vine with leaves and a wooden seat
  // a painted piece stretched to width w, its standing surface (meta.deck) on row y
  function deckSprite(c, name, x, y, w, sy) {
    const im = IMG[name], m = window.SPRITE_META[name], h = w * m.h / m.w;
    c.save(); c.translate(x, y); c.scale(1, sy || 1); c.drawImage(im, 0, -(m.deck || 0) * h, w, h); c.restore();
  }
  function drawVine(c, b, t) {
    if (IMG.vine) { // the painted swing hangs from its bar; the seat plank sits on the platform row
      const mx = b.x + b.w / 2, L = Math.hypot(mx - b.ax, b.y - b.ay), ang = Math.atan2(mx - b.ax, b.y - b.ay);
      const im = IMG.vine, W = b.w + 16, k = W / im.width, top = im.height * 0.12, seat = im.height * 0.14;
      const th = top * k, sh = seat * k, sy = L - sh * 0.3; // the plank's top edge lands on the platform row
      c.save(); c.translate(b.ax, b.ay); c.rotate(-ang);
      c.drawImage(im, 0, 0, im.width, top, -W / 2, -th * 0.5, W, th);                                   // bar: not stretched
      c.drawImage(im, 0, top, im.width, im.height - top - seat, -W / 2, th * 0.5, W, sy - th * 0.5);   // ropes: stretched
      c.drawImage(im, 0, im.height - seat, im.width, seat, -W / 2, sy, W, sh);                        // seat: not stretched
      c.restore();
      return;
    }
    const mx = b.x + b.w / 2;
    c.strokeStyle = '#3E6B22'; c.lineWidth = 5; c.lineCap = 'round';
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(b.ax + s * 5, b.ay); c.quadraticCurveTo((b.ax + mx) / 2 + s * 8 + (b.dx || 0) * -3, (b.ay + b.y) / 2, mx + s * (b.w / 2 - 8), b.y + 2); c.stroke(); }
    c.fillStyle = '#5FAE3A';
    for (let k = 1; k < 7; k++) { const f = k / 7, x = b.ax + (mx - b.ax) * f, y = b.ay + (b.y - b.ay) * f; ell(c, x + (k % 2 ? 7 : -7), y, 7, 3.5, k % 2 ? 0.6 : -0.6); c.fill(); }
    rr(c, b.ax - 22, b.ay - 8, 44, 10, 4); fs(c, '#6B4A2A', 2);
    rr(c, b.x, b.y, b.w, 11, 4); fs(c, '#9A6A3A', 2.2);
    c.fillStyle = '#C58C52'; c.fillRect(b.x + 5, b.y + 2, b.w - 10, 2.5);
  }
  // Dongola: a sandstone slab that is really a mirage (shimmers, then fades)
  function drawMirage(c, b, t, im) {
    if (IMG.mirage && b.a > 0.02) { // painted slab: fades out with a heat wobble, flickers before it goes
      c.save(); c.globalAlpha *= b.a * (b.warn ? 0.65 + Math.sin(t * 30) * 0.35 : 1);
      const wob = b.a < 1 ? Math.sin(t * 9) * (1 - b.a) * 6 : 0;
      deckSprite(c, 'mirage', b.x - 4 + wob, b.y, b.w + 8);
      c.restore(); return;
    }
    if (b.a <= 0.02) { // a faint heat haze where it will reappear
      c.save(); c.globalAlpha = 0.25; c.strokeStyle = '#FFE9C4'; c.lineWidth = 2;
      for (let k = 0; k < 3; k++) { c.beginPath(); for (let x = 0; x <= b.w; x += 6) c[x ? 'lineTo' : 'moveTo'](b.x + x, b.y + 4 + k * 5 + Math.sin(t * 6 + x * 0.15 + k) * 2); c.stroke(); }
      c.restore(); return;
    }
    c.save(); c.globalAlpha *= b.a * (b.warn ? 0.65 + Math.sin(t * 30) * 0.35 : 1);
    for (let k = 0; k < b.w / T; k++) {
      const wob = b.a < 1 ? Math.sin(t * 9 + k) * (1 - b.a) * 6 : 0;
      if (im.up != null) c.drawImage(im, b.x + k * T + wob, b.y - im.up * T, T + 0.6, (im.up + im.down) * T);
      else c.drawImage(im, b.x + k * T + wob, b.y, T + 0.6, T * 0.5);
    }
    c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,230,180,.18)'; c.fillRect(b.x, b.y - 4, b.w, 16);
    c.restore();
  }
  // Wad Madani: a cotton bale tied with rope (squashes when bounced on)
  function drawSpring(c, b, t) {
    if (IMG.bale) { spr(c, 'bale', b.x + b.w / 2, b.y + 42, b.w / (window.SPRITE_META.bale.w * window.SPRITE_META.bale.k) * 1.06, false, 0, 1 + b.sq * 0.18, 1 - b.sq * 0.3); return; }
    const x = b.x + b.w / 2, y = b.y + 40, sq = b.sq;
    c.save(); c.translate(x, y); c.scale(1 + sq * 0.18, 1 - sq * 0.3);
    rr(c, -34, -40, 68, 40, 10); fs(c, '#C9A46B', 2.6);
    c.fillStyle = '#FFFFFF';
    for (let k = 0; k < 7; k++) { circ(c, -26 + k * 8.7, -40 + Math.sin(k * 2.1) * 2, 8 + (k % 2) * 2); c.fill(); }
    c.strokeStyle = INK; c.lineWidth = 2; for (let k = 0; k < 7; k++) { circ(c, -26 + k * 8.7, -40 + Math.sin(k * 2.1) * 2, 8 + (k % 2) * 2); c.stroke(); }
    c.fillStyle = '#FFFFFF'; c.fillRect(-30, -42, 60, 8);
    c.strokeStyle = '#7A4F2A'; c.lineWidth = 3; for (const k of [-16, 16]) { c.beginPath(); c.moveTo(k, -36); c.lineTo(k, 0); c.stroke(); }
    c.restore();
  }
  // Atbara: a small rail cart (flat bed, iron wheels) on a rail
  function drawCart(c, b, t) {
    if (IMG.cart) { deckSprite(c, 'cart', b.x - 6, b.y, b.w + 12); return; }
    const y = b.y;
    rr(c, b.x, y, b.w, 16, 4); fs(c, '#B0442E', 2.4);
    c.fillStyle = '#E2B33C'; c.fillRect(b.x + 6, y + 6, b.w - 12, 3);
    for (const fx of [0.22, 0.78]) { const wx = b.x + b.w * fx; circ(c, wx, y + 22, 9); fs(c, '#3B3F4A', 2.4); c.save(); c.translate(wx, y + 22); c.rotate(b.x / 9); c.strokeStyle = '#C9CED8'; c.lineWidth = 2; c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(0, -6); c.lineTo(0, 6); c.stroke(); c.restore(); }
  }
  function drawRail(c, x0, x1, y) {
    if (IMG.rail && IMG.cart) { // the track sits under the cart's wheels
      const m = window.SPRITE_META.rail, cm = window.SPRITE_META.cart, w = m.w * m.k, h = m.h * m.k;
      const ch = (T * 3 + 12) * cm.h / cm.w, ry = y + ch * (1 - (cm.deck || 0)) - h * 0.55;
      for (let x = x0 - 6; x < x1 + 6; x += w - 2) c.drawImage(IMG.rail, x, ry, w, h);
      return;
    }
    c.fillStyle = '#6B4A2A'; for (let x = x0; x < x1; x += 22) c.fillRect(x, y + 30, 12, 6);
    c.fillStyle = '#4A505C'; c.fillRect(x0, y + 28, x1 - x0, 4);
  }
  // El Obeid: sand streaks show the wind (thicker while a gust blows)
  function drawWind(c, w, t) {
    if (w.k < 0.05) return;
    if (IMG.wind_0) { // painted sand gusts drifting with the wind
      const d = Math.sign(w.vx), W = w.x1 - w.x0, H = w.y1 - w.y0;
      c.save(); c.globalAlpha = 0.75 * w.k;
      for (let k = 0; k < 7; k++) {
        const fx = ((k * 0.149 + t * 0.35 * d * (0.7 + (k % 3) * 0.2)) % 1 + 1) % 1;
        const x = w.x0 + fx * W, y = w.y0 + 30 + ((k * 0.61) % 1) * (H - 60);
        spr(c, 'wind_' + (k % 6), x, y + Math.sin(t * 3 + k) * 6, 0.85, d < 0);
      }
      c.restore(); return;
    }
    c.save(); c.strokeStyle = 'rgba(255,236,200,' + (0.55 * w.k) + ')'; c.lineWidth = 2.5; c.lineCap = 'round';
    const d = Math.sign(w.vx), W = w.x1 - w.x0, H = w.y1 - w.y0;
    for (let k = 0; k < 14; k++) {
      const fx = ((k * 0.137 + t * 0.9 * d * (0.6 + (k % 3) * 0.2)) % 1 + 1) % 1, x = w.x0 + fx * W, y = w.y0 + ((k * 0.61) % 1) * H;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - d * 20, y - 4, x - d * 46, y + Math.sin(t * 4 + k) * 3); c.stroke();
    }
    c.restore();
  }
  // El Obeid: a signal fire on a wooden watchtower (unlit: a cold bowl)
  function drawFireTower(c, x, y, t, on) {
    if (IMG.tower_off) {
      if (on) glowDisc(c, x, y - 128, 54 + Math.sin(t * 9) * 5, 'rgba(255,170,60,');
      else { const k = (t * 1.1) % 1; c.save(); c.globalAlpha = 0.8 * (1 - k); c.strokeStyle = '#FFD08A'; c.lineWidth = 3; circ(c, x, y - 112, 14 + k * 24); c.stroke(); c.restore(); }
      spr(c, on ? 'tower_on' : 'tower_off', x, y + 2, 1, false, 0, 1, on ? 1 + Math.sin(t * 11) * 0.01 : 1);
      return;
    }
    c.strokeStyle = '#6B4A2A'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(x - 18, y); c.lineTo(x - 10, y - 70); c.moveTo(x + 18, y); c.lineTo(x + 10, y - 70);
    c.moveTo(x - 16, y - 20); c.lineTo(x + 14, y - 46); c.moveTo(x + 16, y - 20); c.lineTo(x - 14, y - 46); c.stroke();
    rr(c, -20 + x, y - 80, 40, 12, 4); fs(c, '#8B5A2B', 2.2);
    if (on) {
      glowDisc(c, x, y - 96, 44 + Math.sin(t * 9) * 4, 'rgba(255,170,60,');
      for (let k = 0; k < 3; k++) { const h = 22 + Math.sin(t * 11 + k * 2) * 6; c.beginPath(); c.moveTo(x - 12 + k * 12 - 7, y - 82); c.quadraticCurveTo(x - 12 + k * 12, y - 82 - h * 1.4, x - 12 + k * 12 + 7, y - 82); c.closePath(); c.fillStyle = k === 1 ? '#FFE07A' : '#FF8A2A'; c.fill(); }
    } else {
      c.fillStyle = '#4A3B30'; ell(c, x, y - 84, 14, 5); c.fill();
      const k = (t * 1.1) % 1; c.save(); c.globalAlpha = 0.8 * (1 - k); c.strokeStyle = '#FFD08A'; c.lineWidth = 3; circ(c, x, y - 90, 12 + k * 22); c.stroke(); c.restore();
    }
  }
  // Atbara: a steam vent (a puffing column while on, a wisp while off)
  function drawSteam(c, j, t) {
    const w = j.x1 - j.x0, cx = j.x0 + w / 2;
    if (IMG.vent_off) spr(c, 'vent_off', cx, j.bot + 6); else { rr(c, cx - 16, j.bot - 10, 32, 12, 3); fs(c, '#4A505C', 2.2); }
    if (!j.live) { c.fillStyle = 'rgba(255,255,255,.45)'; for (let k = 0; k < 2; k++) { ell(c, cx + Math.sin(t * 3 + k) * 4, j.bot - 18 - k * 14 - ((t * 20) % 14), 6 + k * 2, 5); c.fill(); } return; }
    c.fillStyle = 'rgba(255,255,255,.72)';
    for (let k = 0; k < 9; k++) { const f = ((k / 9 + t * 1.6) % 1), y = j.bot - 10 - f * (j.bot - j.top), r = 10 + f * 16; ell(c, cx + Math.sin(t * 5 + k) * 6, y, r, r * 0.8); c.fill(); }
  }
  // a column of water shooting upwards (x0..x1, from bot up to top)
  function drawJet(c, x0, x1, top, bot, t) {
    const w = x1 - x0;
    const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(120,210,245,.35)'); g.addColorStop(0.5, 'rgba(225,250,255,.75)'); g.addColorStop(1, 'rgba(120,210,245,.35)');
    c.fillStyle = g; c.fillRect(x0 + 6, top, w - 12, bot - top);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5;
    for (let k = 0; k < 5; k++) { const yy = bot - ((t * 260 + k * 97) % (bot - top)); c.beginPath(); c.moveTo(x0 + 10 + (k * 13) % (w - 20), yy); c.lineTo(x0 + 10 + (k * 13) % (w - 20), yy - 22); c.stroke(); }
    c.fillStyle = 'rgba(240,252,255,.85)';
    for (let k = 0; k < 4; k++) { const h = 16 + Math.abs(Math.sin(t * 7 + k)) * 18; ell(c, x0 + w * (0.2 + k * 0.2), top - h / 2 + 4, 7, h / 2); c.fill(); }
    for (let k = 0; k < 3; k++) { ell(c, x0 + w * (0.25 + k * 0.25), bot - 4, 12, 5); c.fill(); }
  }
  // decorative waterfall down a cliff face
  function drawFalls(c, x, top, bot, t) {
    const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgba(170,230,255,.85)'); g.addColorStop(1, 'rgba(120,200,240,.6)');
    c.fillStyle = g; c.fillRect(x - 14, top, 28, bot - top);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2;
    for (let k = 0; k < 6; k++) { const yy = top + ((t * 300 + k * 61) % (bot - top)); c.beginPath(); c.moveTo(x - 10 + k * 4, yy); c.lineTo(x - 10 + k * 4, yy + 26); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 3; k++) { circ(c, x - 12 + k * 12, bot - 4 - Math.abs(Math.sin(t * 6 + k)) * 6, 7); c.fill(); }
  }

  /* ---- third wave (1.0): Suakin, Meroe, El Fasher, Kosti, Sennar — code-drawn until painted art arrives */
  function tiles(c, im, x, y, w) {
    for (let k = 0; k < w / T; k++) {
      if (im.up != null) c.drawImage(im, x + k * T, y - im.up * T, T + 0.6, (im.up + im.down) * T);
      else c.drawImage(im, x + k * T, y, T + 0.6, T * 0.5);
    }
  }
  // Suakin: a coral stone standing in the sea (a pillar down to the seabed)
  function drawTideStone(c, b, im, gr) {
    const P = IMG.coral;
    if (P) { // the painted pillar: its capital on the stone's top, the lower courses repeated down to the seabed
      const w = b.w * 1.04, s = w / P.width, h = P.height * s, top = b.y - h * 0.05, x = b.x + (b.w - w) / 2;
      c.drawImage(P, x, top, w, h);
      const sy = P.height * 0.6, sh = P.height * 0.4 - 2, dh = sh * s;
      for (let y = top + h - 2; y < gr + 60; y += dh - 2) c.drawImage(P, 0, sy, P.width, sh, x, y, w, dh);
      return;
    }
    c.fillStyle = '#B98F6A'; c.fillRect(b.x + 6, b.y + 10, b.w - 12, gr + 60 - b.y);
    c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(b.x + b.w - 16, b.y + 10, 10, gr + 60 - b.y);
    tiles(c, im, b.x, b.y, b.w);
    c.fillStyle = '#E9806E'; for (const f of [0.2, 0.55, 0.8]) { circ(c, b.x + b.w * f, b.y + 22 + f * 30, 5); c.fill(); }
  }
  // the tide: a sheet of sea water above the normal surface, with a wavy top and foam
  function drawTide(c, td, x0, x1, t, gr) {
    if (td.y >= gr - 2) return;
    td = { y: td.y, x0, x1 };
    c.save();
    c.beginPath(); c.moveTo(td.x0, gr + 30);
    for (let x = td.x0; x <= td.x1; x += 12) c.lineTo(x, td.y + Math.sin(x * 0.04 + t * 3) * 4);
    c.lineTo(td.x1, gr + 30); c.closePath();
    const g = c.createLinearGradient(0, td.y, 0, gr + 30); g.addColorStop(0, 'rgba(90,170,230,.55)'); g.addColorStop(1, 'rgba(40,110,190,.7)');
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.beginPath();
    for (let x = td.x0; x <= td.x1; x += 12) c[x === td.x0 ? 'moveTo' : 'lineTo'](x, td.y + Math.sin(x * 0.04 + t * 3) * 4);
    c.stroke(); c.restore();
  }
  // Meroe: quicksand — a darker rippling sand surface lying on the ground (drawn over the hero's feet)
  function drawQuick(c, x0, x1, y, t) {
    if (IMG.quick) { // the painted patch, breathing slightly so it looks alive
      const Q = IMG.quick, h = 30 + Math.sin(t * 2) * 1.5, nat = h * Q.width / Q.height;
      const n = Math.max(1, Math.round((x1 - x0 + 20) / (nat * 0.85))), sw = (x1 - x0 + 20) / n; // overlapping copies blend at the blobby ends
      for (let k = 0; k < n; k++) c.drawImage(Q, x0 - 10 + k * sw - sw * 0.09, y - h * 0.62, sw * 1.18, h);
      return;
    }
    c.save();
    c.beginPath(); c.moveTo(x0, y + 10);
    for (let x = x0; x <= x1; x += 10) c.lineTo(x, y - 10 + Math.sin(x * 0.05 + t * 2) * 2.5);
    c.lineTo(x1, y + 10); c.closePath();
    c.fillStyle = '#C98F52'; c.fill(); c.strokeStyle = '#8E5A2A'; c.lineWidth = 2.5; c.stroke();
    c.strokeStyle = 'rgba(110,64,26,.55)'; c.lineWidth = 2;
    for (let k = 0; k < (x1 - x0) / 70; k++) { const cx = x0 + 35 + k * 70, r = 8 + ((t * 10 + k * 7) % 14); c.beginPath(); c.ellipse(cx, y - 2, r, r * 0.25, 0, 0, 6.283); c.stroke(); }
    c.restore();
  }
  // El Fasher: a rolling wooden barrel with iron bands, and the pile it comes from
  function drawBarrel(c, x, y, rot) {
    if (IMG.barrel) { spr(c, 'barrel', x, y - 20, 1, false, rot); return; }
    c.save(); c.translate(x, y - 20); c.rotate(rot);
    circ(c, 0, 0, 20); fs(c, '#A86B33', 2.6);
    c.strokeStyle = '#5A5F6B'; c.lineWidth = 4; circ(c, 0, 0, 13); c.stroke();
    c.strokeStyle = '#6B4320'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-20, 0); c.lineTo(20, 0); c.moveTo(0, -20); c.lineTo(0, 20); c.stroke();
    circ(c, 0, 0, 4); fs(c, '#3B3F4A', 1.5);
    c.restore();
  }
  function drawBarrelPile(c, x, y) {
    if (spr(c, 'barrels', x, y + 4, 1)) return;
    for (const [dx, dy] of [[-22, 0], [22, 0], [0, -36]]) { c.save(); c.translate(x + dx, y + dy - 20); circ(c, 0, 0, 20); fs(c, '#94602E', 2.6); c.strokeStyle = '#5A5F6B'; c.lineWidth = 3; circ(c, 0, 0, 12); c.stroke(); c.restore(); }
  }
  // Kosti: a ferry platform hanging from two ropes up to a pulley beam
  function drawLift(c, b, im) {
    const top = Math.min(b.y0, b.y1) - 3 * T, L = IMG.lift;
    if (L) { // painted pieces (fractions of the picture): beam 0-0.115, ropes 0.12-0.74, platform 0.74-1 with its deck at 0.855
      const s = b.w / (L.width * 0.855), w = L.width * s, x = b.x - L.width * 0.075 * s, H = L.height;
      const beamH = H * 0.115 * s, platY = b.y - H * (0.855 - 0.74) * s;
      c.drawImage(L, 0, H * 0.12, L.width, H * 0.62, x, top - 10 + beamH - 2, w, Math.max(4, platY - (top - 10 + beamH) + 4));
      c.drawImage(L, 0, 0, L.width, H * 0.115, x, top - 10, w, beamH);
      c.drawImage(L, 0, H * 0.74, L.width, H * 0.26, x, platY, w, H * 0.26 * s);
      return;
    }
    c.strokeStyle = '#6B4A2A'; c.lineWidth = 3;
    for (const fx of [0.12, 0.88]) { c.beginPath(); c.moveTo(b.x + b.w * fx, top); c.lineTo(b.x + b.w * fx, b.y + 2); c.stroke(); }
    rr(c, b.x - 8, top - 10, b.w + 16, 12, 4); fs(c, '#8B5A2B', 2.2);
    for (const fx of [0.12, 0.88]) { circ(c, b.x + b.w * fx, top - 4, 7); fs(c, '#C9CED8', 2); }
    tiles(c, im, b.x, b.y, b.w);
  }
  // Sennar: a big wooden water wheel; its seats hang level as it turns
  function drawWheel(c, W, clock) {
    const a0 = clock * W.sp;
    if (IMG.wheel) { // the painted wheel (rim at 98% of the picture), then the post in front of it
      const m = window.SPRITE_META.wheel; spr(c, 'wheel', W.x, W.y, 2 * W.r / 0.98 / (m.h * m.k), false, a0);
      rr(c, W.x - 9, W.y + 18, 18, W.r + 2.4 * T, 5); fs(c, '#9A5F2C', 2.4);
      rr(c, W.x - 11, W.y + 26, 22, 9, 3); fs(c, '#5A5F6B', 2); return;
    }
    c.save(); c.translate(W.x, W.y);
    c.strokeStyle = '#6B4A2A'; c.lineWidth = 10; circ(c, 0, 0, W.r); c.stroke();
    c.strokeStyle = '#9A6A3A'; c.lineWidth = 5; circ(c, 0, 0, W.r); c.stroke();
    c.lineWidth = 6; c.strokeStyle = '#7A522C';
    for (let k = 0; k < 8; k++) { const a = a0 + k * Math.PI / 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * W.r, Math.sin(a) * W.r); c.stroke(); }
    circ(c, 0, 0, 16); fs(c, '#5A5F6B', 2.6);
    c.restore();
    rr(c, W.x - 8, W.y + 10, 16, W.r + 2.4 * T, 4); fs(c, '#7A522C', 2.2); // the post holding the axle
  }
  function drawWheelSeat(c, b, im) {
    const S = IMG.seat;
    if (S) { // the plank and its leaves (the painted rope triangle is redrawn short, to the rim)
      const s = b.w / S.width, sy = S.height * 0.56, deck = S.height * 0.66;
      c.strokeStyle = '#B07A3A'; c.lineWidth = 3; c.beginPath();
      c.moveTo(b.x + 6, b.y + 2); c.lineTo(b.x + b.w / 2, b.y - 16); c.lineTo(b.x + b.w - 6, b.y + 2); c.stroke();
      c.drawImage(S, 0, sy, S.width, S.height - sy, b.x, b.y - (deck - sy) * s, b.w, (S.height - sy) * s); return;
    }
    c.strokeStyle = '#6B4A2A'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.x + b.w / 2, b.y - 14); c.lineTo(b.x + b.w / 2, b.y); c.stroke();
    tiles(c, im, b.x, b.y, b.w);
  }

  /* ---- 1.1 mechanics (code-drawn until batch 5 arrives; each checks for its painted piece first) */
  // Wadi Halfa: a reed raft; it rides lower in the water as it sinks
  function drawRaft(c, b, t, gr) {
    if (IMG.raft) { // dry raft fading into the soaked one as it sinks
      const k = Math.min(1, b.d / 14), w = b.w + 14;
      for (const [n, a] of [['raft', 1 - k], ['raft_wet', k]]) {
        const im = IMG[n]; if (!im || a <= 0.01) continue;
        c.save(); c.globalAlpha *= a; c.drawImage(im, b.x - 7, b.y - 5, w, w * im.height / im.width); c.restore();
      }
    } else {
      const n = 6, rh = 9;
      for (let k = 0; k < n; k++) { rr(c, b.x - 4 + k * 0.6, b.y + 2 + k * 0.2, b.w + 8, rh, rh / 2); fs(c, k % 2 ? '#C9B061' : '#D8C273', 1.6); }
      c.strokeStyle = '#7A5A2A'; c.lineWidth = 3;
      for (const f of [0.18, 0.5, 0.82]) { c.beginPath(); c.moveTo(b.x + b.w * f, b.y + 1); c.lineTo(b.x + b.w * f, b.y + 13); c.stroke(); }
    }
    if (b.d > 2) { // ripples round a sinking raft
      c.strokeStyle = 'rgba(255,255,255,' + Math.min(0.8, b.d / 20) + ')'; c.lineWidth = 2;
      const k = (t * 1.6) % 1; ell(c, b.x + b.w / 2, gr + 2, b.w * (0.6 + k * 0.4), 5 + k * 4); c.stroke();
    }
  }
  // Karima: a carved stone block that can be pushed
  function drawPushBlock(c, x, y, wet) {
    if (IMG.pushblock) { c.drawImage(IMG.pushblock, x - 1, y - 1, T + 2, T + 2); }
    else {
      rr(c, x + 1, y + 1, T - 2, T - 2, 5); fs(c, '#D9A66B', 2.4);
      rr(c, x + 7, y + 7, T - 14, T - 14, 3); c.strokeStyle = '#9A6A3A'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#9A6A3A'; // a small carved ram's horn spiral
      c.beginPath(); c.arc(x + T / 2, y + T / 2, 8, 0, Math.PI * 1.6); c.lineWidth = 3; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x + 4, y + 4, T - 8, 4);
    }
    if (wet) { c.fillStyle = 'rgba(60,140,210,.35)'; c.fillRect(x, y + T * 0.55, T, T * 0.45); }
  }
  // Gedaref: a conveyor belt; the chevrons slide with its speed
  function drawBelt(c, b) {
    const h = 18, y = b.y, x = b.x, w = b.w;
    if (IMG.belt) { // painted belt: two end caps, the middle tiled one chevron at a time and slid with the speed
      const im = IMG.belt, hd = 22, sc = hd / im.height, cap = 36 / 325 * im.width, per = 41.8 / 325 * im.width;
      const cw = cap * sc, tw = per * sc, legs = IMG.belt_leg;
      if (legs) { const lw = 30 * legs.width / legs.height; for (const f of [0.15, 0.85]) c.drawImage(legs, x + w * f - lw / 2, y + hd - 6, lw, 30); }
      c.save(); c.translate(x + w / 2, 0); if (b.v < 0) c.scale(-1, 1); c.translate(-w / 2 - 6, 0);
      const W = w + 12, off = (Math.abs(b.ph) % tw);
      c.save(); c.beginPath(); c.rect(cw - 0.5, y - 2, W - 2 * cw + 1, hd); c.clip();
      for (let px = cw - tw + off; px < W - cw; px += tw) c.drawImage(im, cap, 0, per, im.height, px, y - 2, tw + 0.6, hd);
      c.restore();
      c.drawImage(im, 0, 0, cap, im.height, 0, y - 2, cw, hd);
      c.drawImage(im, im.width - cap, 0, cap, im.height, W - cw, y - 2, cw, hd);
      c.restore();
      return;
    }
    // legs
    c.fillStyle = '#5A5F6B'; for (const f of [0.15, 0.85]) c.fillRect(x + w * f - 4, y + h, 8, 26);
    rr(c, x - 6, y, w + 12, h, h / 2); fs(c, '#3E3A36', 2.4);
    c.save(); rr(c, x - 4, y + 2, w + 8, h - 4, (h - 4) / 2); c.clip();
    const sp = 24, off = ((b.ph % sp) + sp) % sp, d = Math.sign(b.v) || 1;
    c.strokeStyle = '#F2C94C'; c.lineWidth = 3;
    for (let px = x - sp + off; px < x + w + sp; px += sp) { c.beginPath(); c.moveTo(px - d * 5, y + 4); c.lineTo(px + d * 3, y + h / 2); c.lineTo(px - d * 5, y + h - 4); c.stroke(); }
    c.restore();
    for (const ex of [x - 2, x + w + 2]) { circ(c, ex, y + h / 2, h / 2 - 1); fs(c, '#9AA3AE', 2); c.save(); c.translate(ex, y + h / 2); c.rotate(b.ph / 9); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.stroke(); c.restore(); }
  }
  // Ed Damazin: the zip-line with a post at each end; the pulley rides above the hero's hands
  function drawZip(c, z, hx) {
    for (const [px, py] of [[z.x0, z.y0], [z.x1, z.y1]]) {
      if (IMG.zip_post) { const P = IMG.zip_post, h = 70, w = h * P.width / P.height; c.drawImage(P, px - w * 0.62, py - 8 - h * 0.12, w, h); continue; }
      rr(c, px - 6, py - 14, 12, 36, 4); fs(c, '#8B5A2B', 2.2);
      circ(c, px, py - 8, 6); fs(c, '#C9CED8', 2);
    }
    c.strokeStyle = INK; c.lineWidth = 4.5; c.beginPath(); c.moveTo(z.x0, z.y0 - 8); c.lineTo(z.x1, z.y1 - 8); c.stroke();
    c.strokeStyle = '#B9A58A'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(z.x0, z.y0 - 8); c.lineTo(z.x1, z.y1 - 8); c.stroke();
    const x = hx != null ? hx : z.x0 + 34, y = z.y0 + (x - z.x0) / (z.x1 - z.x0) * (z.y1 - z.y0) - 8;
    if (IMG.zip_handle) { const H = IMG.zip_handle, h = 38, w = h * H.width / H.height; c.drawImage(H, x - w / 2, y - h * 0.22, w, h); return; }
    circ(c, x, y, 7); fs(c, '#E9B949', 2.2);
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, y + 18); c.stroke();
    rr(c, x - 16, y + 16, 32, 7, 3.5); fs(c, '#D2463C', 2);
  }
  // Kadugli: a falling rock and the shadow that warns where it lands
  function drawFallRock(c, r, t) {
    const k = r.warn > 0 ? 1 - r.warn / 0.9 : 1;
    c.fillStyle = 'rgba(30,20,10,' + (0.15 + 0.3 * k) + ')'; ell(c, r.x, r.gy + 2, 10 + 16 * k, 4 + 3 * k); c.fill();
    if (r.warn > 0) { if (Math.sin(t * 22) > 0) { c.strokeStyle = 'rgba(255,90,60,.8)'; c.lineWidth = 2.5; ell(c, r.x, r.gy + 2, 28, 8); c.stroke(); } return; }
    if (IMG.fallrock) { const m = window.SPRITE_META.fallrock; spr(c, 'fallrock', r.x, r.y - 18, 40 / (m.w * m.k), false, r.rot); return; }
    c.save(); c.translate(r.x, r.y - 18); c.rotate(r.rot);
    c.beginPath(); c.moveTo(-18, -4); c.lineTo(-9, -17); c.lineTo(8, -16); c.lineTo(18, -2); c.lineTo(12, 14); c.lineTo(-8, 16); c.closePath();
    fs(c, '#8C7B6B', 2.6);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(-9, -13); c.lineTo(5, -12); c.lineTo(-2, -4); c.closePath(); c.fill();
    c.restore();
  }


  /* ------------------------------------------------- 1.6 cities (batch 8) */
  // Kerma: a carved stone block on two chains; it shakes, slams down and slowly winds back up
  function drawCrusher(c, b, t) {
    const sx = b.st === 'shake' ? Math.sin(t * 70) * 2 : 0, cx = b.x + b.w / 2 + sx;
    c.save(); c.strokeStyle = '#5A4A3A'; c.lineWidth = 4; c.setLineDash([7, 5]);
    for (const dx of [-24, 24]) { c.beginPath(); c.moveTo(cx + dx, b.top); c.lineTo(cx + dx, b.y - 70); c.stroke(); }
    c.restore();
    if (!spr(c, 'crusher', cx, b.y + b.h, b.w / 64)) { rr(c, b.x, b.y, b.w, b.h, 6); fs(c, '#C8A060', 2.6); }
    if (b.st === 'down' && b.t > 0.6) { c.save(); c.globalAlpha = 0.5; c.fillStyle = '#E8D0A0'; ell(c, cx, b.y + b.h, 56, 7); c.fill(); c.restore(); }
  }
  function drawPlate(c, p, t) {
    if (p.on) { c.save(); c.globalAlpha = 0.35 + Math.sin(t * 6) * 0.12; c.fillStyle = '#FFD86B'; ell(c, p.x, p.y - 6, 40, 12); c.fill(); c.restore(); }
    if (!spr(c, p.on ? 'plate_on' : 'plate_off', p.x, p.y + 6, 1.1)) { rr(c, p.x - 22, p.y - 6, 44, 8, 3); fs(c, p.on ? '#FFD86B' : '#A08860', 2); }
  }
  // Naqa: the stone lion on its wall; the mouth glows while it breathes out sand
  function drawLionHead(c, w, t) {
    const h = w.head, on = w.k > 0.3;
    spr(c, on ? 'lionhead_on' : 'lionhead_off', h.x, h.y + (on ? Math.sin(t * 20) * 1 : 0), 0.82, h.dir < 0);
  }
  // Dinder: a hippo in the river; its back is a platform while it is up, it yawns before it sinks
  function drawHippo(c, b, t) {
    const n = b.st === 'up' ? 'hippo_up' : b.st === 'yawn' ? 'hippo_yawn' : 'hippo_sink';
    if (b.st === 'gone') {
      c.save(); c.globalAlpha = 0.6; c.fillStyle = '#E6F7FF';
      for (let k = 0; k < 3; k++) { circ(c, b.x + b.w * (0.3 + k * 0.2), b.gy - 4 - ((t * 30 + k * 9) % 18), 3); c.fill(); }
      c.restore(); return;
    }
    spr(c, n, b.x + b.w / 2, b.gy + 14 + (b.st === 'sink' ? b.k * 10 : 0), b.w / 92, b.dir < 0);
  }
  // Dinder: the giraffe bends down to graze (step on its head), then lifts you up high
  function drawGiraffe(c, b, t) {
    const up = b.k > 0.5;
    spr(c, up ? 'giraffe_up' : 'giraffe_down', b.gx, b.gy + 2, 1, false, 0, 1, up ? 0.94 + b.k * 0.06 : 1);
  }
  // Sanganeb: a giant clam on the seabed that opens and shuts; open = it springs you up
  function drawClam(c, b, t) {
    const n = b.open ? 'clam_open' : 'clam_shut';
    if (b.open) { c.save(); c.globalAlpha = 0.3 + Math.sin(t * 5) * 0.1; c.fillStyle = '#FFF1F8'; circ(c, b.x + b.w / 2, b.y - 8, 22); c.fill(); c.restore(); }
    spr(c, n, b.x + b.w / 2, b.y + 40, 0.95, false, 0, 1 + b.sq * 0.1, 1 - b.sq * 0.15);
  }
  function drawManta(c, b, t) { spr(c, 'manta', b.x + b.w / 2, b.y + 8 + Math.sin(t * 3) * 2, b.w / 104, b.vx < 0, Math.sin(t * 2) * 0.04, 1, 1 + Math.sin(t * 5) * 0.06); }
  // Erkowit: a rope bridge of hanging planks between two posts; worn ones drop after a moment
  function drawRopeBridge(c, r, planks, t) {
    c.save(); c.strokeStyle = '#B8864A'; c.lineWidth = 3;
    for (const off of [-30, -4]) {
      c.beginPath(); c.moveTo(r.x0, r.y + off);
      for (const b of planks) if (!b.falling) c.lineTo(b.x + b.w / 2, b.y + off + 2);
      c.lineTo(r.x1, r.y + off); c.stroke();
    }
    c.restore();
    spr(c, 'ropepost', r.x0 - 10, r.y + 6, 0.62); spr(c, 'ropepost', r.x1 + 10, r.y + 6, 0.62, true);
  }
  function drawPlank(c, b, t) {
    const sx = b.t > 0 && !b.falling ? Math.sin(t * 60) * 2 : 0;
    spr(c, 'plank', b.x + b.w / 2 + sx, b.y + 18, b.w / 50, false, b.falling ? b.vy * 0.0006 : 0);
    if (b.loose && !b.falling) { c.save(); c.strokeStyle = 'rgba(60,30,10,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(b.x + b.w * 0.4 + sx, b.y + 3); c.lineTo(b.x + b.w * 0.55 + sx, b.y + 9); c.stroke(); c.restore(); }
  }
  function drawCloud(c, b, t) {
    if (b.a <= 0.02) { c.save(); c.globalAlpha = 0.25; spr(c, 'cloud_fade', b.x + b.w / 2, b.y + 10, b.w / 105 * 0.7); c.restore(); return; }
    c.save(); c.globalAlpha *= b.a * (b.warn ? 0.7 + Math.sin(t * 30) * 0.3 : 1);
    spr(c, b.a < 1 ? 'cloud_fade' : 'cloud', b.x + b.w / 2, b.y + 14 + Math.sin(t * 2 + b.x) * 2, b.w / 100);
    c.restore();
  }
  window.ART = { setMoon, drawCrusher, drawPlate, drawLionHead, drawHippo, drawGiraffe, drawClam, drawManta, drawRopeBridge, drawPlank, drawCloud, skinOf: () => skin, drawRaft, drawPushBlock, drawBelt, drawZip, drawFallRock, drawTideStone, drawTide, drawQuick, drawBarrel, drawBarrelPile, drawLift, drawWheel, drawWheelSeat, drawVine, drawMirage, drawSpring, drawCart, drawRail, drawWind, drawFireTower, drawSteam, drawRock, drawRune, drawShade, drawJet, drawFalls, drawBeacon, drawBubble, drawVent, drawJelly, drawUrchin, drawSpout, drawCrab, drawSea, drawSeaGrass, setCity, drawPower, powerIcon, drawToken, drawFabric, drawDrum, drawDrummer, drawNote, IMG, loadSprites, spr, drawBuddy, T, INK, C, rr, circ, ell, fs, drawHero, drawMist, drawBug, drawGuardian, drawBead, drawDrop, drawWaterStar, drawShard, drawHeart,
    buildTiles, tileCache, TIMG, drawBoat, drawCheckpoint, drawSign, drawValve, drawGate, drawLighthouse, buildBackground, palm };
})();
