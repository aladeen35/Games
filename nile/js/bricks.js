/* Deffufa Bricks — a ball-and-paddle brick breaker in the world of Nile Adventure.
   The Idle Mist sealed the stars of Kerma inside walls of mud brick; the fennec bounces a clay ball
   off a woven palm tray to break them. Board space 1280x720. */
(function () {
  const TXT = {
    ar: {
      title: 'طوب الدفوفة', subtitle: 'جدران كرمة', win: 'هدمت الجدار!',
      story: 'خبّأ الضباب العاطل نجوم كرمة داخل جدران الطوب اللبِن! ارتدّ بكرة الطين من طبق الفنك واهدم الطوب، والتقط الهدايا التي تسقط.',
      how1: 'اسحب إصبعك يمينًا ويسارًا في أي مكان على الشاشة ليتحرك الطبق، وارفعه لإطلاق الكرة.',
      how2: 'مكان ارتطام الكرة بالطبق يحدّد اتجاهها: الطرف يرسلها مائلة، والوسط يرسلها مستقيمة.',
      how3: 'الطوب المحروق يحتاج ضربتين والمزجّج ثلاثًا، وحجر الجرانيت لا ينكسر. جرّة الماء تنفجر وتهدم ما حولها.',
      how4: 'طوبة النخلة تُسقط هدية دائمًا: طبق عريض، كرات إضافية، كرة بطيئة، كرة نارية، أو قلب.',
      names: ['الجدار الأول', 'المثلثات', 'الباب النوبي', 'الهرم', 'الهلال', 'الجرار', 'المعين', 'النخلة', 'الشراع', 'الدرج', 'القلعة', 'الأمواج', 'العين', 'المتاهة', 'النجمة', 'الدفوفة', 'السلسلة', 'الجسر', 'التاج', 'كرمة'],
      p_wide: 'طبق عريض!', p_multi: 'ثلاث كرات!', p_slow: 'كرة هادئة', p_fire: 'كرة نارية!', p_life: 'قلب إضافي!',
      launch: 'اسحب في أي مكان لتحريك الطبق، وارفع إصبعك للإطلاق', lifeLost: 'سقطت الكرة!', combo: 'سلسلة ×{n}', overMsg: 'جرّب الضرب بطرف الطبق لتوجيه الكرة'
    },
    en: {
      title: 'Deffufa Bricks', subtitle: 'The Walls of Kerma', win: 'Wall broken!',
      story: 'The Idle Mist sealed the stars of Kerma inside mud-brick walls! Bounce the clay ball off the fennec\'s tray, break the bricks and catch the gifts that fall.',
      how1: 'Drag left and right anywhere on the screen to move the tray, lift your finger to launch the ball.',
      how2: 'Where the ball lands on the tray sets its direction: the edge sends it at an angle, the middle sends it straight.',
      how3: 'Fired bricks take two hits and glazed ones three; granite never breaks. A water jar bursts and breaks everything around it.',
      how4: 'A palm brick always drops a gift: wide tray, extra balls, slow ball, fire ball or a heart.',
      names: ['First Wall', 'Triangles', 'Nubian Door', 'Pyramid', 'Crescent', 'Jars', 'Diamond', 'Palm', 'Sail', 'Stairs', 'Fort', 'Waves', 'Eye', 'Maze', 'Star', 'Deffufa', 'Chain', 'Bridge', 'Crown', 'Kerma'],
      p_wide: 'Wide tray!', p_multi: 'Three balls!', p_slow: 'Calm ball', p_fire: 'Fire ball!', p_life: 'Extra heart!',
      launch: 'Drag anywhere to move, lift to launch', lifeLost: 'Ball lost!', combo: 'Chain ×{n}', overMsg: 'Hit with the tray\'s edge to steer the ball'
    }
  };

  /* ------------------------------------------------------------- levels */
  // half rows (7 cells, mirrored to 14): . empty, 1 mud, 2 fired (2 hits), 3 glazed (3 hits), # granite, j water jar, p palm (gift)
  const MAPS = [
    ['.......', '1111111', '1111111', '11p1111', '1111111'],
    ['...1...', '..111..', '.11111.', '1111111', '...2...', '..222..', '.p2222.'],
    ['..2222.', '.2111..', '.21.1..', '.21p1..', '.21.1..', '.21.1..', '#2...j.'],
    ['......1', '.....11', '....121', '...1p21', '..12221', '.111111', '1111111'],
    ['..111..', '.11....', '11..j..', '1......', '11..p..', '.11....', '..111..'],
    ['.j...j.', '1111111', '..j.j..', '2222222', '.p...p.', '1111111'],
    ['......2', '.....21', '....2p1', '...2111', '....211', '.....21', '......2'],
    ['..p.p..', '.11111.', '1..1..1', '...1...', '...2...', '...2...', '..#2#..'],
    ['......1', '.....11', '....1p1', '...1111', '..11111', '#######', '.22222.'],
    ['1......', '21.....', '321....', 'j321...', '.j321..', '..p321.', '...j321'],
    ['2.2.2.2', '2222222', '2111112', '21p.j12', '2111112', '2222222', '#.....#'],
    ['1...1..', '.1.1.1.', '..1...1', '2...2..', '.2.2.2.', '..p...2', '3...3..'],
    ['..3333.', '.31111.', '3.1221.', '3.12p2.', '3.1221.', '.31111.', '..3333.'],
    ['#######', '1..1..1', '1#.#.#.', '1..p..1', '.#.#.#1', '1..1..1', '2222222'],
    ['......3', '.....32', '#..p321', '.##3221', '..3j211', '.32211.', '3221...'],
    ['3333333', '3222222', '3211111', '321p.j1', '3211111', '3222222', '#######'],
    ['j.j.j.j', '1212121', '2121212', 'p.j.p.j', '1212121', '2121212'],
    ['.......', '#######', '1111111', '2j2p2j2', '3333333', '.......', '#.#.#.#'],
    ['3.3.3.3', '3333333', '2222222', '2p2j2p2', '1111111', '1111111', '#.....#'],
    ['33j3j33', '3222223', '32p1p23', '3211123', '32#1#23', '3222223', '#3333#.']
  ];
  const LEVELS = MAPS.map((m, i) => ({ name: i, map: m }));
  const FX0 = 60, FX1 = 1220, FY0 = 72, BX0 = 80, BY0 = 116, CW = 80, CH = 32, COLS = 14;
  const PY = 652, PH = 18, BR = 11;
  const ROWC = ['#E2A44E', '#D9783F', '#7FB7D9', '#EFE3C8', '#89B45A', '#C9604A', '#E8C26A'];
  const HP = { '1': 1, '2': 2, '3': 3, j: 1, p: 1, '#': 1e9 };
  const POWS = ['wide', 'multi', 'slow', 'fire', 'wide', 'multi', 'life'];

  let S;
  function start(li) {
    const m = LEVELS[li].map, bricks = [];
    m.forEach((row, r) => {
      const full = row + row.split('').reverse().join('');
      for (let c = 0; c < COLS; c++) {
        const k = full[c]; if (k === '.') continue;
        bricks.push({ c, r, k, hp: HP[k], max: HP[k], x: BX0 + c * CW, y: BY0 + r * CH, flash: 0, col: ROWC[r % ROWC.length] });
      }
    });
    const G = {
      bricks, balls: [], pows: [], parts: [], texts: [], lives: 3, lost: 0, score: 0, combo: 0, clock: 0,
      px: 640, tx: 640, pw: 150, squash: 0, wide: 0, slow: 0, fire: 0, speed: Math.min(640, 480 + li * 8), hold: 0, keys: { l: 0, r: 0 }, total: 0, won: false
    };
    G.total = bricks.filter(b => b.k !== '#').length;
    newBall(G);
    return G;
  }
  function newBall(G) { G.balls = [{ x: G.px, y: PY - BR - 1, vx: 0, vy: 0, stuck: true, off: 0, trail: [] }]; G.hold = 0; }
  const left = G => G.bricks.filter(b => b.k !== '#').length;

  /* ------------------------------------------------------------ input */
  const cv = document.getElementById('board');
  // relative drag: a finger anywhere on the screen moves the tray from where it is (it never jumps under
  // the finger, so the finger does not hide the ball); a mouse without a button still follows the cursor
  let ptr = null, ox = 0, otx = 0;
  const GAIN = 1.35;
  cv.addEventListener('pointerdown', e => { if (S.state !== 'play') return; ptr = e.pointerId; ox = S.toBoard(e).x; otx = S.G.px; try { cv.setPointerCapture(e.pointerId); } catch (err) {} });
  cv.addEventListener('pointermove', e => {
    if (S.state !== 'play') return; const G = S.G, x = S.toBoard(e).x;
    if (ptr === e.pointerId) {
      const lo = FX0 + G.pw / 2, hi = FX1 - G.pw / 2, raw = otx + (x - ox) * GAIN, cl = Math.max(lo, Math.min(hi, raw));
      if (cl !== raw) { ox = x; otx = cl; } // at a wall: re-anchor so turning back responds at once
      G.tx = cl;
    } else if (e.pointerType === 'mouse' && ptr == null) G.tx = x;
  });
  cv.addEventListener('pointerup', e => { if (S.state !== 'play' || ptr !== e.pointerId) return; ptr = null; launch(S.G); });
  cv.addEventListener('pointercancel', e => { if (ptr === e.pointerId) ptr = null; });
  addEventListener('keydown', e => {
    if (S.state !== 'play') return; const G = S.G;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') G.keys.l = 1;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') G.keys.r = 1;
    if (e.code === 'Space' || e.code === 'ArrowUp') launch(G);
  });
  addEventListener('keyup', e => { if (!S.G) return; if (e.code === 'ArrowLeft' || e.code === 'KeyA') S.G.keys.l = 0; if (e.code === 'ArrowRight' || e.code === 'KeyD') S.G.keys.r = 0; });
  function launch(G) {
    for (const b of G.balls) if (b.stuck) {
      const a = (b.off / (G.pw / 2)) * 0.6 + (b.off === 0 ? (Math.random() - 0.5) * 0.3 : 0);
      const s = G.speed * (G.slow > 0 ? 0.7 : 1);
      b.vx = Math.sin(a) * s; b.vy = -Math.cos(a) * s; b.stuck = false; SND.play('jump');
    }
  }

  /* ------------------------------------------------------------ update */
  function update(dt) {
    const G = S.G; if (G.done && !G.won) return;
    G.clock += dt; G.since = (G.since || 0) + dt;
    if (G.demo) { // the menu backdrop plays itself
      const b = G.balls[0]; G.tx = b ? b.x + Math.sin(G.clock) * 40 : 640;
      if (b && b.stuck && G.clock > 1) launch(G);
    }
    if (G.keys.l || G.keys.r) G.tx = G.px + (G.keys.r - G.keys.l) * 60;
    const pw = G.wide > 0 ? 230 : 150; G.pw += (pw - G.pw) * (1 - Math.exp(-dt * 10));
    G.tx = Math.max(FX0 + G.pw / 2, Math.min(FX1 - G.pw / 2, G.tx));
    G.px += (G.tx - G.px) * (1 - Math.exp(-dt * 28));
    G.squash = Math.max(0, G.squash - dt * 5);
    G.wide -= dt; G.fire -= dt;
    if (G.slow > 0) { G.slow -= dt; if (G.slow <= 0) for (const b of G.balls) { const s = Math.hypot(b.vx, b.vy); if (s) { b.vx *= G.speed / s; b.vy *= G.speed / s; } } }
    let hasStuck = false;
    for (const b of G.balls) if (b.stuck) { hasStuck = true; b.x = G.px + b.off; b.y = PY - BR - 1; }
    if (hasStuck && !G.demo) { G.hold += dt; if (G.hold > 4) launch(G); }

    for (let i = G.balls.length - 1; i >= 0; i--) {
      const b = G.balls[i]; if (b.stuck) continue;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < FX0 + BR) { b.x = FX0 + BR; b.vx = Math.abs(b.vx); SND.play('clack'); }
      if (b.x > FX1 - BR) { b.x = FX1 - BR; b.vx = -Math.abs(b.vx); SND.play('clack'); }
      if (b.y < FY0 + BR) { b.y = FY0 + BR; b.vy = Math.abs(b.vy); SND.play('clack'); }
      // tray: the hit position sets the angle (classic control), up to 62 degrees
      if (b.vy > 0 && b.y + BR >= PY && b.y - BR <= PY + PH && Math.abs(b.x - G.px) <= G.pw / 2 + BR) {
        const k = Math.max(-1, Math.min(1, (b.x - G.px) / (G.pw / 2))), a = k * 1.08, s = Math.hypot(b.vx, b.vy);
        b.vx = Math.sin(a) * s; b.vy = -Math.cos(a) * s; b.y = PY - BR;
        if (G.since > 8) { const j = (Math.random() - 0.5) * 0.5, c2 = Math.cos(j), s2 = Math.sin(j); const vx = b.vx * c2 - b.vy * s2; b.vy = Math.min(-s * 0.3, b.vx * s2 + b.vy * c2); b.vx = vx; } // a long dry spell: nudge the angle so the last bricks get reached
        G.squash = 1; G.combo = 0; SND.play('bump'); dust(b.x, PY, 5, '#F3D9A4');
      }
      if (b.y > 760) { G.balls.splice(i, 1); continue; }
      hitBricks(G, b);
      b.trail.push(b.x, b.y); if (b.trail.length > 16) b.trail.splice(0, 2);
    }
    if (!G.balls.length && !G.won) {
      if (G.demo) { newBall(G); G.clock = 0; }
      else {
        G.lives--; G.lost++; S.addShake(0.4); S.hitStop(0.1); SND.play('hurt');
        G.wide = G.fire = G.slow = 0; G.pows.length = 0;
        if (G.lives <= 0) S.lose(S.t('overMsg')); else { newBall(G); S.toast(S.t('lifeLost')); }
      }
    }
    // falling gifts
    for (let i = G.pows.length - 1; i >= 0; i--) {
      const p = G.pows[i]; p.y += 170 * dt; p.rot += dt * 3;
      if (p.y > PY - 14 && p.y < PY + PH + 14 && Math.abs(p.x - G.px) < G.pw / 2 + 18) { G.pows.splice(i, 1); power(G, p.k); continue; }
      if (p.y > 760) G.pows.splice(i, 1);
    }
    // delayed jar bursts (chains spread over a few frames, readable)
    for (const br of G.bricks) if (br.boom > 0) { br.boom -= dt; if (br.boom <= 0) burstJar(G, br); }
    for (const p of G.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 900) * dt; p.t += dt; p.rot += p.vr * dt; }
    G.parts = G.parts.filter(p => p.t < p.life);
    for (const x of G.texts) x.t += dt; G.texts = G.texts.filter(x => x.t < 1);
    for (const br of G.bricks) br.flash = Math.max(0, br.flash - dt * 4);
    if (!G.won && !G.demo && left(G) === 0) {
      G.won = true; S.hitStop(0.15); S.addShake(0.5);
      const stars = G.lost === 0 ? 3 : G.lost === 1 ? 2 : 1;
      G.score += G.lives * 500; S.win(G.score, stars);
      for (let i = 0; i < 40; i++) spark(200 + Math.random() * 880, 200 + Math.random() * 300, '#FFD54A');
    }
    if (G.demo && left(G) === 0) Object.assign(G, start(0), { demo: true, li: 0 });
  }
  function hitBricks(G, b) {
    const c0 = Math.floor((b.x - BR - BX0) / CW), c1 = Math.floor((b.x + BR - BX0) / CW);
    const r0 = Math.floor((b.y - BR - BY0) / CH), r1 = Math.floor((b.y + BR - BY0) / CH);
    if (r1 < 0 || r0 > 12) return;
    for (const br of G.bricks) {
      if (br.c < c0 || br.c > c1 || br.r < r0 || br.r > r1 || br.hp <= 0) continue;
      const x0 = br.x + 1, y0 = br.y + 1, x1 = br.x + CW - 1, y1 = br.y + CH - 1;
      const nx = Math.max(x0, Math.min(b.x, x1)), ny = Math.max(y0, Math.min(b.y, y1));
      const dx = b.x - nx, dy = b.y - ny, d2 = dx * dx + dy * dy;
      if (d2 > BR * BR) continue;
      const pierce = G.fire > 0 && br.k !== '#';
      if (!pierce) {
        if (Math.abs(dx) > Math.abs(dy)) { b.vx = (dx > 0 ? 1 : -1) * Math.abs(b.vx); b.x = nx + (dx > 0 ? BR : -BR); }
        else { b.vy = (dy > 0 ? 1 : -1) * Math.abs(b.vy); b.y = ny + (dy > 0 ? BR : -BR); }
        // never let the ball settle into a flat, endless bounce
        const s = Math.hypot(b.vx, b.vy);
        if (Math.abs(b.vy) < s * 0.3) { b.vy = Math.sign(b.vy || 1) * s * 0.3; b.vx = Math.sign(b.vx || 1) * Math.sqrt(s * s - b.vy * b.vy); }
      }
      damage(G, br, pierce ? 9 : 1);
      // speed creeps up a little with every hit
      const s = Math.hypot(b.vx, b.vy), cap = (G.slow > 0 ? 0.7 : 1) * Math.min(760, G.speed * 1.25);
      if (s < cap) { b.vx *= 1.004; b.vy *= 1.004; }
      if (!pierce) return;
    }
  }
  function damage(G, br, n) {
    if (br.k === '#') { br.flash = 1; SND.play('clack'); spark(br.x + CW / 2, br.y + CH / 2, '#DDE3EA', 3); return; }
    br.hp -= n; br.flash = 1; G.since = 0;
    if (br.hp > 0) { SND.play('bead'); chips(br, 3); return; }
    G.combo++;
    const mult = 1 + Math.floor(G.combo / 4);
    const pts = 10 * br.max * mult; G.score += pts;
    G.texts.push({ x: br.x + CW / 2, y: br.y, s: '+' + S.num(pts), t: 0 });
    if (G.combo > 0 && G.combo % 8 === 0) { G.texts.push({ x: br.x + CW / 2, y: br.y - 30, s: S.t('combo', mult), t: 0, big: true }); SND.play('combo'); }
    else SND.play(br.max > 1 ? 'brick' : 'pop');
    chips(br, br.k === 'j' ? 4 : 9);
    S.addShake(0.08 + br.max * 0.04);
    if (br.k === 'j') { br.hp = 0; br.boom = 0.06; return; }
    G.bricks.splice(G.bricks.indexOf(br), 1);
    if (br.k === 'p' || Math.random() < 0.07) G.pows.push({ x: br.x + CW / 2, y: br.y + CH / 2, k: br.k === 'p' ? POWS[Math.floor(Math.random() * POWS.length)] : POWS[Math.floor(Math.random() * 5)], rot: 0 });
  }
  function burstJar(G, br) {
    const i = G.bricks.indexOf(br); if (i >= 0) G.bricks.splice(i, 1);
    SND.play('splash'); S.addShake(0.35); S.hitStop(0.05);
    for (let k = 0; k < 18; k++) { const a = Math.random() * 6.28, s = 120 + Math.random() * 260; G.parts.push({ x: br.x + CW / 2, y: br.y + CH / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, g: 700, t: 0, life: 0.7, r: 4 + Math.random() * 3, col: '#7CC8F0', rot: 0, vr: 0, drop: true }); }
    for (const o of G.bricks.slice()) if (o.hp > 0 && Math.abs(o.c - br.c) <= 1 && Math.abs(o.r - br.r) <= 1) damage(G, o, 9);
  }
  function power(G, k) {
    SND.play(k === 'life' ? 'life' : 'power');
    S.toast(S.t('p_' + k));
    if (k === 'wide') G.wide = 14;
    if (k === 'fire') G.fire = 8;
    if (k === 'life') G.lives = Math.min(5, G.lives + 1);
    if (k === 'slow') { G.slow = 10; for (const b of G.balls) { b.vx *= 0.7; b.vy *= 0.7; } }
    if (k === 'multi') {
      const src = G.balls.find(b => !b.stuck) || G.balls[0]; if (!src) return;
      const s = Math.max(G.speed * 0.8, Math.hypot(src.vx, src.vy));
      for (const a of [-0.5, 0.5]) { const base = Math.atan2(src.vx, -Math.abs(src.vy || s)) + a; G.balls.push({ x: src.x, y: Math.min(src.y, PY - 30), vx: Math.sin(base) * s, vy: -Math.cos(base) * s, stuck: false, off: 0, trail: [] }); }
    }
  }
  function chips(br, n) {
    const G = S.G;
    for (let k = 0; k < n; k++) G.parts.push({ x: br.x + Math.random() * CW, y: br.y + Math.random() * CH, vx: (Math.random() - 0.5) * 260, vy: -60 - Math.random() * 200, t: 0, life: 0.7 + Math.random() * 0.3, r: 3 + Math.random() * 5, col: br.k === '3' ? '#2A7FE0' : br.k === '2' ? '#9C3E22' : br.col, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10 });
  }
  function spark(x, y, col, n) { const G = S.G; for (let k = 0; k < (n || 1); k++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 160; G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 200, t: 0, life: 0.6, r: 3, col, rot: 0, vr: 0, star: true }); } }
  function dust(x, y, n, col) { const G = S.G; for (let k = 0; k < n; k++) G.parts.push({ x: x + (Math.random() - 0.5) * 20, y, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 60, g: 300, t: 0, life: 0.4, r: 3, col, rot: 0, vr: 0 }); }

  /* -------------------------------------------------------------- draw */
  let bg = null;
  function makeBg() {
    const c2 = document.createElement('canvas'); c2.width = 1280; c2.height = 720; const c = c2.getContext('2d');
    const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#F6DDA8'); g.addColorStop(1, '#D9A866'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    // plastered wall texture: soft blotches
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '255,240,210' : '170,110,60'},${0.04 + Math.random() * 0.05})`; c.beginPath(); c.ellipse(Math.random() * 1280, Math.random() * 720, 20 + Math.random() * 60, 10 + Math.random() * 30, Math.random() * 3, 0, 6.28); c.fill(); }
    // side pillars and top beam with a Nubian triangle frieze
    c.fillStyle = '#8A4B26'; c.fillRect(0, 0, FX0, 720); c.fillRect(FX1, 0, 1280 - FX1, 720); c.fillRect(0, 0, 1280, FY0);
    c.fillStyle = '#6B3519'; c.fillRect(FX0 - 8, FY0, 8, 720); c.fillRect(FX1, FY0, 8, 720);
    for (let x = 0; x < 1280; x += 32) { c.fillStyle = (x / 32) % 2 ? '#2A7FE0' : '#F3E6C8'; c.beginPath(); c.moveTo(x, FY0 - 4); c.lineTo(x + 16, FY0 - 26); c.lineTo(x + 32, FY0 - 4); c.fill(); }
    for (let y = FY0 + 20; y < 720; y += 60) for (const x of [FX0 / 2, (FX1 + 1280) / 2]) { c.fillStyle = '#F3E6C8'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12, y + 14); c.lineTo(x, y + 28); c.lineTo(x - 12, y + 14); c.fill(); }
    return c2;
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function drawBrick(c, br, t) {
    const x = br.x + 2, y = br.y + 2, w = CW - 4, h = CH - 4;
    const im = S.IMG[brickArt(br)];
    if (im) { // painted brick (its cracks are part of the art)
      const wob = br.k === 'j' ? Math.sin(t * 6 + br.c) * 0.6 : 0;
      c.fillStyle = 'rgba(60,30,10,.28)'; rr(c, x + 2, y + 4, w, h, 6); c.fill();
      c.drawImage(im, x + wob, y, w, h);
      if (br.flash > 0) { c.globalAlpha = br.flash * 0.7; c.fillStyle = '#fff'; rr(c, x, y, w, h, 6); c.fill(); c.globalAlpha = 1; }
      return;
    }
    let base = br.col;
    if (br.k === '2') base = '#B5502C'; if (br.k === '3') base = '#E8C04A'; if (br.k === '#') base = '#7D8590'; if (br.k === 'p') base = '#6FA34A'; if (br.k === 'j') base = '#C8743E';
    c.fillStyle = 'rgba(60,30,10,.35)'; rr(c, x + 2, y + 4, w, h, 6); c.fill();
    c.fillStyle = base; rr(c, x, y, w, h, 6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.28)'; rr(c, x + 3, y + 3, w - 6, h * 0.35, 4); c.fill();
    c.strokeStyle = 'rgba(50,25,10,.7)'; c.lineWidth = 2; rr(c, x, y, w, h, 6); c.stroke();
    c.save(); c.translate(x + w / 2, y + h / 2);
    if (br.k === '3') { c.fillStyle = '#2A7FE0'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 26, -8); c.lineTo(s * 16, 0); c.lineTo(s * 26, 8); c.fill(); } c.beginPath(); c.moveTo(0, -9); c.lineTo(9, 0); c.lineTo(0, 9); c.lineTo(-9, 0); c.fill(); }
    if (br.k === '2') { c.strokeStyle = 'rgba(255,220,180,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-w / 2 + 4, 0); c.lineTo(w / 2 - 4, 0); c.moveTo(-8, -h / 2 + 3); c.lineTo(-8, 0); c.moveTo(14, 0); c.lineTo(14, h / 2 - 3); c.stroke(); }
    if (br.k === '#') { c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(((i * 37) % 60) - 30, ((i * 23) % 16) - 8, 1.6, 0, 6.28); c.fill(); } }
    if (br.k === 'p') { c.strokeStyle = '#2E5A1E'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 9); c.quadraticCurveTo(2, 0, 0, -5); c.stroke(); c.fillStyle = '#2E5A1E'; for (const a of [-2.4, -1.9, -1.2, -0.7]) { c.beginPath(); c.ellipse(Math.cos(a) * 8, -5 + Math.sin(a) * 4, 8, 2.6, a, 0, 6.28); c.fill(); } c.fillStyle = '#FFD45E'; c.beginPath(); c.arc(0, -3, 2.5, 0, 6.28); c.fill(); }
    if (br.k === 'j') { const wob = Math.sin(t * 6 + br.c) * 1.2; c.fillStyle = '#8C4A22'; c.beginPath(); c.ellipse(wob, 2, 11, 10, 0, 0, 6.28); c.fill(); c.fillRect(-5 + wob, -12, 10, 6); c.fillStyle = '#7CC8F0'; c.beginPath(); c.ellipse(wob, -12, 5, 2, 0, 0, 6.28); c.fill(); }
    if (br.k === '1' && br.r % 2 === 0) { c.fillStyle = 'rgba(255,255,255,.25)'; for (const s of [-22, 0, 22]) { c.beginPath(); c.moveTo(s - 5, 5); c.lineTo(s, -3); c.lineTo(s + 5, 5); c.fill(); } }
    c.restore();
    if (br.max > 1 && br.max < 9 && br.hp < br.max) { // cracks show the damage
      c.strokeStyle = 'rgba(40,15,5,.75)'; c.lineWidth = 2; c.beginPath();
      c.moveTo(x + w * 0.3, y + 2); c.lineTo(x + w * 0.38, y + h * 0.5); c.lineTo(x + w * 0.3, y + h - 2);
      if (br.max - br.hp > 1) { c.moveTo(x + w * 0.7, y + 2); c.lineTo(x + w * 0.62, y + h * 0.45); c.lineTo(x + w * 0.75, y + h - 2); }
      c.stroke();
    }
    if (br.flash > 0) { c.fillStyle = `rgba(255,255,255,${br.flash * 0.7})`; rr(c, x, y, w, h, 6); c.fill(); }
  }
  function brickArt(br) {
    if (br.k === '1') return 'brick_mud_' + (br.r % 5);
    if (br.k === '2') return 'brick_fired_' + (br.hp < br.max ? 1 : 0);
    if (br.k === '3') return 'brick_glazed_' + Math.min(2, br.max - br.hp);
    return { '#': 'brick_granite', j: 'brick_jar', p: 'brick_palm' }[br.k];
  }
  const GIFT = { wide: 0, multi: 1, slow: 2, fire: 3, life: 4 };
  const POWCOL = { wide: '#2A7FE0', multi: '#F2C230', slow: '#3FAE4A', fire: '#E0483B', life: '#FF7AA8' };
  function draw(c) {
    const G = S.G, t = S.time;
    if (S.IMG.bricks_bg) c.drawImage(S.IMG.bricks_bg, 0, 0, 1280, 720); else { if (!bg) bg = makeBg(); c.drawImage(bg, 0, 0); }
    for (const br of G.bricks) if (br.hp > 0 || br.boom > 0) drawBrick(c, br, t);
    // gifts
    for (const p of G.pows) {
      c.save(); c.translate(p.x, p.y); c.rotate(Math.sin(p.rot) * 0.3);
      const gi = S.IMG['gifts_' + GIFT[p.k]]; if (gi) { c.drawImage(gi, -24, -25, 48, 50); c.restore(); continue; }
      c.fillStyle = POWCOL[p.k]; rr(c, -24, -13, 48, 26, 13); c.fill(); c.strokeStyle = '#2B1A12'; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText({ wide: '↔', multi: '•••', slow: '⌛', fire: '✦', life: '♥' }[p.k], 0, 1); c.restore();
    }
    // tray (woven palm, gold rim), squashing on each hit
    const sq = G.squash, w = G.pw * (1 + sq * 0.08), h = PH * (1 - sq * 0.3);
    c.save(); c.translate(G.px, PY + PH / 2 + sq * 3);
    c.fillStyle = 'rgba(60,30,10,.3)'; c.beginPath(); c.ellipse(0, 14, w / 2, 7, 0, 0, 6.28); c.fill();
    if (S.IMG.tray) { const ti = S.IMG.tray, th = h + 18; if (G.fire > 0) { c.shadowColor = '#FF6A3D'; c.shadowBlur = 16; } c.drawImage(ti, -w / 2 - 6, -th / 2, w + 12, th); c.shadowBlur = 0; c.restore(); }
    else {
    const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#F3D27A'); g.addColorStop(1, '#B07A2E');
    c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, w / 2, h / 2 + 4, 0, 0, 6.28); c.fill();
    c.strokeStyle = 'rgba(120,70,20,.6)'; c.lineWidth = 2; for (let i = -w / 2 + 14; i < w / 2 - 8; i += 12) { c.beginPath(); c.moveTo(i, -h / 2); c.lineTo(i + 6, h / 2); c.stroke(); }
    c.strokeStyle = G.fire > 0 ? '#FF6A3D' : '#7A4A14'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, w / 2, h / 2 + 4, 0, 0, 6.28); c.stroke();
    c.restore();
    }
    // balls with a short trail
    for (const b of G.balls) {
      for (let i = 0; i < b.trail.length; i += 2) { const k = i / b.trail.length; c.fillStyle = G.fire > 0 ? `rgba(255,120,40,${k * 0.5})` : `rgba(140,80,40,${k * 0.3})`; c.beginPath(); c.arc(b.trail[i], b.trail[i + 1], BR * k, 0, 6.28); c.fill(); }
      if (S.IMG.clay_ball) { if (G.fire > 0) { c.shadowColor = '#FF5A20'; c.shadowBlur = 18; } c.drawImage(S.IMG.clay_ball, b.x - BR - 1, b.y - BR - 1, BR * 2 + 2, BR * 2 + 2); c.shadowBlur = 0; continue; }
      const bg2 = c.createRadialGradient(b.x - 4, b.y - 4, 2, b.x, b.y, BR);
      bg2.addColorStop(0, G.fire > 0 ? '#FFE08A' : '#E8B482'); bg2.addColorStop(1, G.fire > 0 ? '#E0483B' : '#8C4A22');
      c.fillStyle = bg2; c.beginPath(); c.arc(b.x, b.y, BR, 0, 6.28); c.fill(); c.strokeStyle = '#2B1A12'; c.lineWidth = 2; c.stroke();
    }
    for (const p of G.parts) {
      const a = 1 - p.t / p.life; c.globalAlpha = a; c.fillStyle = p.col;
      if (p.star || p.drop) { c.beginPath(); c.arc(p.x, p.y, p.r * (p.star ? a : 1), 0, 6.28); c.fill(); }
      else { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2); c.restore(); }
    }
    c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const x of G.texts) { c.globalAlpha = 1 - x.t; c.font = `bold ${x.big ? 34 : 22}px sans-serif`; c.lineWidth = 4; c.strokeStyle = '#2B1A12'; c.strokeText(x.s, x.x, x.y - x.t * 40); c.fillStyle = x.big ? '#FFE07A' : '#fff'; c.fillText(x.s, x.x, x.y - x.t * 40); }
    c.globalAlpha = 1;
    if (!G.demo && S.state === 'play' && G.balls.some(b => b.stuck)) {
      c.font = 'bold 26px sans-serif'; c.lineWidth = 5; c.strokeStyle = '#2B1A12'; c.strokeText(S.t('launch'), 640, 560); c.fillStyle = '#FFE07A'; c.fillText(S.t('launch'), 640, 560);
    }
  }

  S = MINI({
    id: 'bricks', TXT, levels: LEVELS, keys: [0, 3, 5, 7], edge: '#5A2E14',
    start, update, draw,
    hud: G => ({ score: G.score, lives: G.lives, prog: 1 - left(G) / Math.max(1, G.total) })
  });
  S.loadImgs(['bricks_bg', 'tray', 'clay_ball', 'brick_granite', 'brick_jar', 'brick_palm', 'brick_fired_0', 'brick_fired_1', 'brick_glazed_0', 'brick_glazed_1', 'brick_glazed_2',
    ...[0, 1, 2, 3, 4].map(i => 'brick_mud_' + i), ...[0, 1, 2, 3, 4].map(i => 'gifts_' + i)]);
  S.boot();
  window.__bricks = { S, get G() { return S.G; }, LEVELS, launch: () => launch(S.G), step: dt => S.step(dt) };
})();
