/* Camel Caravan — a grid caravan game in the world of Nile Adventure.
   The fennec leads a camel; every bundle of goods it picks up joins the caravan on a new camel.
   Bring the caravan into the market tent to sell everything at once: the longer the caravan, the bigger the sale.
   Water runs low on the road, so stop at the wells. Board space 1280x720, grid 28x14. */
(function () {
  const TXT = {
    ar: {
      title: 'قافلة الجمال', subtitle: 'درب الأربعين', win: 'وصلت البضائع!',
      story: 'سوق المدينة ينتظر البضائع! قُد القافلة عبر الصحراء: كل حِمل تلتقطه ينضمّ على جمل جديد. أدخل القافلة خيمة السوق لتبيع حمولتها، ولا تنسَ الماء.',
      how1: 'اسحب إصبعك في أي اتجاه لتوجيه الجمل الأول. يمكنك سحب منعطفين متتاليين.',
      how2: 'كل حِمل (تمر، ملح، قماش، صمغ) يضيف جملًا إلى القافلة. لا تصطدم بالصخور أو بقافلتك.',
      how3: 'ادخل خيمة السوق لتبيع كل الحمولة دفعة واحدة: القافلة الأطول تكسب أكثر بكثير.',
      how4: 'الماء ينقص مع المسير وأسرع مع القافلة الطويلة؛ مُرّ على البئر لتملأه. الكثبان تبطئك، والعقارب تتجوّل!',
      names: ['الواحة', 'الأعمدة', 'الجدار', 'الكثبان', 'الغرف', 'العقرب', 'الحلقة', 'التقاطع', 'الدرج', 'الوديان', 'القلعة', 'العاصفة', 'المتاهة', 'الدرب الطويل', 'سوق أم درمان'],
      goal: 'باقي للبيع {n}', sold: 'بعت {n}!', crash: 'اصطدمت القافلة!', thirst: 'نفد الماء!', water: 'امتلأت القِرَب', lowWater: 'الماء قليل! ابحث عن البئر',
      gold: 'تمرة ذهبية!', swipeHint: 'اسحب إصبعك لتوجيه الجمل نحو الأحمال', ready: 'استعد…', overMsg: 'بِع القافلة قبل أن تطول كثيرًا'
    },
    en: {
      title: 'Camel Caravan', subtitle: 'The Forty Days Road', win: 'Goods delivered!',
      story: 'The town market is waiting! Lead the caravan across the desert: every bundle you pick up joins on a new camel. Bring the caravan into the market tent to sell its load, and mind the water.',
      how1: 'Swipe in any direction to steer the lead camel. You can swipe two turns in a row.',
      how2: 'Every bundle (dates, salt, cloth, gum) adds a camel to the caravan. Don\'t hit rocks or your own caravan.',
      how3: 'Enter the market tent to sell the whole load at once: a longer caravan earns much more.',
      how4: 'Water drops as you travel, faster with a long caravan; pass a well to refill. Dunes slow you down and scorpions wander!',
      names: ['Oasis', 'Pillars', 'Wall', 'Dunes', 'Rooms', 'Scorpion', 'Ring', 'Crossroads', 'Stairs', 'Wadis', 'Fort', 'Sandstorm', 'Maze', 'Long Road', 'Omdurman Souq'],
      goal: 'Left to sell {n}', sold: 'Sold {n}!', crash: 'The caravan crashed!', thirst: 'Out of water!', water: 'Waterskins full', lowWater: 'Low water! Find a well',
      gold: 'Golden date!', swipeHint: 'Swipe to steer the camel to the bundles', ready: 'Ready…', overMsg: 'Sell the caravan before it gets too long'
    }
  };
  const NC = 28, NR = 14, CS = 40, GX = 80, GY = 94;

  /* ------------------------------------------------------------- levels */
  // rocks as rectangles [c, r, w, h]; tent [c, r] (2x2); wells; start [c, r, dir]; dune and scorpion counts
  const RECTS = {
    open: [],
    pillars: [[7, 3, 2, 2], [7, 9, 2, 2], [19, 3, 2, 2], [19, 9, 2, 2]],
    wall: [[6, 6, 7, 1], [15, 6, 7, 1]],
    dunes: [[13, 0, 1, 3], [13, 11, 1, 3]],
    rooms: [[9, 0, 1, 5], [9, 9, 1, 5], [18, 0, 1, 5], [18, 9, 1, 5]],
    scorp: [[10, 4, 8, 1], [10, 9, 8, 1]],
    ring: [[8, 3, 12, 1], [8, 10, 12, 1], [8, 4, 1, 2], [8, 8, 1, 2], [19, 4, 1, 2], [19, 8, 1, 2]],
    cross: [[13, 1, 2, 4], [13, 9, 2, 4], [4, 6, 6, 2], [18, 6, 6, 2]],
    stairs: [[5, 2, 3, 1], [8, 4, 3, 1], [11, 6, 3, 1], [14, 8, 3, 1], [17, 10, 3, 1], [20, 3, 3, 1]],
    wadis: [[6, 0, 1, 9], [12, 5, 1, 9], [18, 0, 1, 9]],
    fort: [[9, 2, 10, 1], [9, 11, 10, 1], [9, 3, 1, 3], [9, 8, 1, 3], [18, 3, 1, 3], [18, 8, 1, 3], [13, 6, 2, 2]],
    storm: [[5, 3, 1, 1], [9, 10, 1, 1], [14, 2, 1, 1], [16, 11, 1, 1], [22, 4, 1, 1], [11, 6, 1, 1], [19, 7, 1, 1], [24, 10, 1, 1]],
    maze: [[5, 0, 1, 10], [10, 4, 1, 10], [15, 0, 1, 10], [20, 4, 1, 10]],
    long: [[0, 4, 22, 1], [6, 9, 22, 1]],
    souq: [[6, 2, 1, 4], [6, 8, 1, 4], [11, 0, 1, 4], [11, 10, 1, 4], [16, 3, 1, 8], [21, 0, 1, 5], [21, 9, 1, 5]]
  };
  const LEVELS = [
    { name: 0, map: 'open', tent: [23, 6], wells: [[13, 3]], start: [3, 7, 0], goal: 6, step: 0.22, dunes: 0, sc: 0 },
    { name: 1, map: 'pillars', tent: [23, 6], wells: [[13, 10]], start: [3, 7, 0], goal: 8, step: 0.21, dunes: 0, sc: 0 },
    { name: 2, map: 'wall', tent: [13, 1], wells: [[13, 11]], start: [3, 10, 0], goal: 10, step: 0.205, dunes: 0, sc: 0 },
    { name: 3, map: 'dunes', tent: [23, 6], wells: [[13, 6]], start: [3, 7, 0], goal: 10, step: 0.2, dunes: 10, sc: 0 },
    { name: 4, map: 'rooms', tent: [13, 6], wells: [[4, 2], [23, 11]], start: [3, 7, 0], goal: 12, step: 0.2, dunes: 4, sc: 0 },
    { name: 5, map: 'scorp', tent: [23, 6], wells: [[13, 6]], start: [3, 7, 0], goal: 12, step: 0.195, dunes: 0, sc: 1 },
    { name: 6, map: 'ring', tent: [13, 6], wells: [[3, 2], [24, 11]], start: [3, 11, 0], goal: 14, step: 0.19, dunes: 6, sc: 1 },
    { name: 7, map: 'cross', tent: [23, 1], wells: [[4, 11]], start: [3, 3, 0], goal: 14, step: 0.19, dunes: 4, sc: 1 },
    { name: 8, map: 'stairs', tent: [23, 11], wells: [[3, 11], [24, 1]], start: [2, 1, 0], goal: 15, step: 0.185, dunes: 8, sc: 1 },
    { name: 9, map: 'wadis', tent: [23, 6], wells: [[9, 12], [15, 1]], start: [2, 7, 0], goal: 15, step: 0.18, dunes: 6, sc: 2 },
    { name: 10, map: 'fort', tent: [11, 6], wells: [[3, 6], [23, 6]], start: [3, 12, 0], goal: 16, step: 0.18, dunes: 6, sc: 2 },
    { name: 11, map: 'storm', tent: [24, 6], wells: [[13, 12]], start: [2, 7, 0], goal: 16, step: 0.175, dunes: 14, sc: 2 },
    { name: 12, map: 'maze', tent: [23, 0], wells: [[7, 12], [17, 1]], start: [2, 12, 3], goal: 16, step: 0.175, dunes: 4, sc: 2 },
    { name: 13, map: 'long', tent: [24, 11], wells: [[24, 1], [2, 6]], start: [2, 1, 0], goal: 18, step: 0.17, dunes: 8, sc: 2 },
    { name: 14, map: 'souq', tent: [24, 6], wells: [[8, 6], [18, 12]], start: [2, 7, 0], goal: 20, step: 0.165, dunes: 8, sc: 3 }
  ];
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // right, down, left, up
  const GOODS = ['dates', 'salt', 'cloth', 'gum'];
  const GOODC = { dates: '#8C3E1E', salt: '#F4F1E8', cloth: '#2A7FE0', gum: '#E0A030', gold: '#FFD54A' };

  let S;
  function rng(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
  function start(li) {
    const L = LEVELS[li], grid = new Uint8Array(NC * NR); // 0 sand, 1 rock, 2 dune, 3 well, 4 tent
    for (const [c, r, w, h] of RECTS[L.map]) for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (x < NC && y < NR) grid[x + y * NC] = 1;
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) grid[L.tent[0] + x + (L.tent[1] + y) * NC] = 4;
    for (const [c, r] of L.wells) grid[c + r * NC] = 3;
    const R = rng(li + 7);
    for (let n = 0, tries = 0; n < L.dunes && tries < 500; tries++) {
      const c = 1 + Math.floor(R() * (NC - 2)), r = Math.floor(R() * NR);
      if (grid[c + r * NC] || (Math.abs(c - L.start[0]) < 4 && Math.abs(r - L.start[1]) < 2)) continue;
      grid[c + r * NC] = 2; if (c + 1 < NC && !grid[c + 1 + r * NC]) grid[c + 1 + r * NC] = 2; n++;
    }
    const G = {
      L, grid, lives: 3, lost: 0, score: 0, sold: 0, water: 1, items: [], scorp: [], parts: [], texts: [], clock: 0, waterWarn: 0, flash: 0, won: false
    };
    for (let i = 0; i < L.sc; i++) G.scorp.push({ c: 0, r: 0, pc: 0, pr: 0, t: 0, dir: 0 });
    spawnCaravan(G);
    for (const s of G.scorp) placeScorp(G, s);
    while (G.items.length < 3) addItem(G);
    return G;
  }
  function spawnCaravan(G) {
    const [c, r, d] = G.L.start;
    G.head = { c, r, pc: c - DIRS[d][0], pr: r - DIRS[d][1] }; G.dir = d; G.queue = []; G.body = [];
    G.acc = 0; G.ready = 0.9; G.water = 1; G.bob = 0;
  }
  const at = (G, c, r) => (c < 0 || r < 0 || c >= NC || r >= NR) ? 1 : G.grid[c + r * NC];
  function occupied(G, c, r) {
    if (G.head.c === c && G.head.r === r) return true;
    if (G.body.some(b => b.c === c && b.r === r)) return true;
    return G.items.some(i => i.c === c && i.r === r) || G.scorp.some(s => s.c === c && s.r === r);
  }
  function freeCell(G, far) {
    for (let k = 0; k < 400; k++) {
      const c = Math.floor(Math.random() * NC), r = Math.floor(Math.random() * NR), v = at(G, c, r);
      if ((v !== 0 && v !== 2) || occupied(G, c, r)) continue;
      if (far && Math.abs(c - G.head.c) + Math.abs(r - G.head.r) < far) continue;
      return [c, r];
    }
    return null;
  }
  function addItem(G) {
    const p = freeCell(G, 3); if (!p) return;
    const gold = G.items.length && Math.random() < 0.08 && !G.items.some(i => i.k === 'gold');
    G.items.push({ c: p[0], r: p[1], k: gold ? 'gold' : GOODS[Math.floor(Math.random() * GOODS.length)], t: 0 });
  }
  function placeScorp(G, s) { const p = freeCell(G, 7); if (p) { s.c = s.pc = p[0]; s.r = s.pr = p[1]; } }

  /* ------------------------------------------------------------ input */
  const cv = document.getElementById('board');
  let sw = null;
  function turn(d) {
    const G = S.G; if (!G || G.demo) return;
    const last = G.queue.length ? G.queue[G.queue.length - 1] : G.dir;
    if (d === last || (d + 2) % 4 === last || G.queue.length >= 2) return;
    G.queue.push(d); G.turned = (G.turned || 0) + 1;
  }
  cv.addEventListener('pointerdown', e => { if (S.state !== 'play') return; sw = { id: e.pointerId, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!sw || sw.id !== e.pointerId || S.state !== 'play') return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y, m = Math.min(innerWidth, innerHeight) * 0.06;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < m) return;
    turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 0 : 2) : (dy > 0 ? 1 : 3));
    sw.x = e.clientX; sw.y = e.clientY; // a second stroke in the same drag queues the next turn
  });
  cv.addEventListener('pointerup', () => { sw = null; });
  addEventListener('keydown', e => {
    if (S.state !== 'play') return;
    const k = { ArrowRight: 0, KeyD: 0, ArrowDown: 1, KeyS: 1, ArrowLeft: 2, KeyA: 2, ArrowUp: 3, KeyW: 3 }[e.code];
    if (k != null) { e.preventDefault(); turn(k); }
  });

  /* --------------------------------------------- path finding (demo + tests) */
  function bfsDir(G, goal) {
    const W = NC * NR, prev = new Int16Array(W).fill(-1), q = [G.head.c + G.head.r * NC];
    const blocked = new Uint8Array(W);
    G.body.forEach((b, i) => { if (i < G.body.length - 1) blocked[b.c + b.r * NC] = 1; });
    for (const s of G.scorp) blocked[s.c + s.r * NC] = 1;
    prev[q[0]] = q[0];
    for (let qi = 0; qi < q.length; qi++) {
      const cur = q[qi], c = cur % NC, r = (cur / NC) | 0;
      if (goal(c, r) && qi) { let n = cur; while (prev[n] !== q[0]) n = prev[n]; const nc = n % NC, nr = (n / NC) | 0; return DIRS.findIndex(d => d[0] === nc - G.head.c && d[1] === nr - G.head.r); }
      for (let d = 0; d < 4; d++) {
        if (qi === 0 && d === (G.dir + 2) % 4 && G.body.length) continue;
        const x = c + DIRS[d][0], y = r + DIRS[d][1], v = at(G, x, y), id = x + y * NC;
        if (v === 1 || blocked[id] || prev[id] >= 0) continue;
        prev[id] = cur; q.push(id);
      }
    }
    return -1;
  }
  function autoSteer(G) {
    const L = G.L, inTent = (c, r) => c >= L.tent[0] && c < L.tent[0] + 2 && r >= L.tent[1] && r < L.tent[1] + 2;
    let d = -1;
    if (G.water < 0.35) d = bfsDir(G, (c, r) => at(G, c, r) === 3);
    if (d < 0 && (G.body.length >= 5 || (G.sold + G.body.length >= L.goal && G.body.length))) d = bfsDir(G, inTent);
    if (d < 0) d = bfsDir(G, (c, r) => G.items.some(i => i.c === c && i.r === r));
    if (d < 0) d = bfsDir(G, (c, r) => at(G, c, r) !== 1 && !inTent(c, r) && Math.abs(c - G.head.c) + Math.abs(r - G.head.r) > 3);
    if (d >= 0 && d !== (G.dir + 2) % 4) G.queue = [d];
  }

  /* ------------------------------------------------------------ update */
  function update(dt) {
    const G = S.G; if (G.done && !G.won) return;
    G.clock += dt; G.flash = Math.max(0, G.flash - dt * 3);
    for (const p of G.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 600) * dt; p.t += dt; }
    G.parts = G.parts.filter(p => p.t < p.life);
    for (const x of G.texts) x.t += dt; G.texts = G.texts.filter(x => x.t < 1.2);
    for (const i of G.items) i.t += dt;
    if (G.won) return;
    if (G.ready > 0) { G.ready -= dt; return; }
    const onDune = at(G, G.head.c, G.head.r) === 2;
    const stepT = G.L.step * (onDune ? 1.6 : 1);
    G.acc += dt;
    // water: drains with distance, faster for a long caravan
    G.water -= dt * (0.018 + G.body.length * 0.0022) * (G.demo ? 0.5 : 1);
    if (G.water < 0.25 && !G.demo) { G.waterWarn -= dt; if (G.waterWarn <= 0) { G.waterWarn = 1.2; SND.play('thud'); if (G.water > 0.2) S.toast(S.t('lowWater')); } }
    if (G.water <= 0) { crash(G, 'thirst'); return; }
    // scorpions wander one cell every few steps, never into the caravan
    for (const s of G.scorp) {
      s.t += dt; if (s.t < G.L.step * 2.4) continue; s.t = 0; s.pc = s.c; s.pr = s.r;
      const opts = [0, 1, 2, 3].filter(d => { const x = s.c + DIRS[d][0], y = s.r + DIRS[d][1], v = at(G, x, y); return (v === 0 || v === 2) && !occupied(G, x, y); });
      if (opts.length) { const d = opts.indexOf(s.dir) >= 0 && Math.random() < 0.6 ? s.dir : opts[Math.floor(Math.random() * opts.length)]; s.dir = d; s.c += DIRS[d][0]; s.r += DIRS[d][1]; }
    }
    if (G.acc < stepT) return;
    G.acc -= stepT;
    if (G.demo) autoSteer(G);
    if (G.queue.length) G.dir = G.queue.shift();
    const nc = G.head.c + DIRS[G.dir][0], nr = G.head.r + DIRS[G.dir][1], v = at(G, nc, nr);
    const tail = G.body[G.body.length - 1];
    const hitsBody = G.body.some((b, i) => b.c === nc && b.r === nr && !(b === tail));
    if (v === 1 || hitsBody || G.scorp.some(s => s.c === nc && s.r === nr)) { crash(G, 'crash'); return; }
    // move: each camel takes the cell of the one in front
    let pc = G.head.c, pr = G.head.r;
    G.head.pc = pc; G.head.pr = pr; G.head.c = nc; G.head.r = nr;
    for (const b of G.body) { const oc = b.c, or = b.r; b.pc = oc; b.pr = or; b.c = pc; b.r = pr; pc = oc; pr = or; }
    G.bob++;
    SND.play(G.bob % 2 ? 'bead' : 'clack');
    // pick up
    const ii = G.items.findIndex(i => i.c === nc && i.r === nr);
    if (ii >= 0) {
      const it = G.items.splice(ii, 1)[0];
      if (it.k === 'gold') { G.score += 100; G.texts.push({ x: cx(nc), y: cy(nr) - 20, s: S.t('gold'), t: 0, big: true }); SND.play('token'); burst(cx(nc), cy(nr), '#FFD54A', 16); }
      else { G.body.push({ c: pc, r: pr, pc, pr, k: it.k }); SND.play('pop'); burst(cx(nc), cy(nr), GOODC[it.k], 8); G.texts.push({ x: cx(nc), y: cy(nr) - 20, s: '+1', t: 0 }); }
      S.addShake(0.1); addItem(G);
      if (G.items.length < 3) addItem(G);
    }
    // the tent: sell the whole caravan at once (triangle numbers reward long caravans)
    if (v === 4 && G.body.length) {
      const n = G.body.length, pts = 10 * n * (n + 1) / 2;
      G.score += pts; G.sold += n;
      G.texts.push({ x: cx(nc), y: cy(nr) - 40, s: S.t('sold', n) + '  +' + S.num(pts), t: 0, big: true });
      for (const b of G.body) burst(cx(b.c), cy(b.r), GOODC[b.k], 6);
      G.body = []; S.addShake(0.3); S.hitStop(0.06); SND.play(n >= 5 ? 'combo' : 'token'); G.flash = 1;
      if (!G.demo && G.sold >= G.L.goal) {
        G.won = true; S.hitStop(0.12);
        const stars = G.lost === 0 ? 3 : G.lost === 1 ? 2 : 1;
        G.score += G.lives * 300; S.win(G.score, stars);
        for (let k = 0; k < 30; k++) burst(GX + Math.random() * NC * CS, GY + Math.random() * NR * CS, '#FFD54A', 1);
      }
      if (G.demo && G.sold >= 30) Object.assign(G, start(0), { demo: true, li: 0 });
    }
    if (v === 3 && G.water < 0.98) { G.water = 1; SND.play('splash'); burst(cx(nc), cy(nr), '#7CC8F0', 12); if (!G.demo) S.toast(S.t('water'), 900); }
  }
  function crash(G, why) {
    SND.play('hurt'); S.addShake(0.5); S.hitStop(0.12);
    burst(cx(G.head.c), cy(G.head.r), '#C99A62', 18);
    if (G.demo) { spawnCaravan(G); return; }
    G.lives--; G.lost++;
    S.toast(S.t(why));
    if (G.lives <= 0) { S.lose(S.t('overMsg')); return; }
    spawnCaravan(G);
    for (const s of G.scorp) if (Math.abs(s.c - G.head.c) + Math.abs(s.r - G.head.r) < 5) placeScorp(G, s);
  }
  const cx = c => GX + c * CS + CS / 2, cy = r => GY + r * CS + CS / 2;
  function burst(x, y, col, n) { const G = S.G; for (let k = 0; k < n; k++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 200; G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 100, t: 0, life: 0.6 + Math.random() * 0.3, r: 3 + Math.random() * 3, col }); } }

  /* -------------------------------------------------------------- draw */
  let bgFor = null, bg = null;
  function makeBg(G) {
    const c2 = document.createElement('canvas'); c2.width = 1280; c2.height = 720; const c = c2.getContext('2d');
    const I = S.IMG;
    if (I.caravan_bg) c.drawImage(I.caravan_bg, 0, 0, 1280, 720);
    else {
      const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#F7DCA0'); g.addColorStop(1, '#E3AE62'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
      // wind ripples in the sand
      c.strokeStyle = 'rgba(160,100,40,.18)'; c.lineWidth = 2;
      for (let y = 20; y < 720; y += 26) { c.beginPath(); for (let x = 0; x <= 1280; x += 20) c.lineTo(x, y + Math.sin(x * 0.02 + y) * 5); c.stroke(); }
      c.strokeStyle = 'rgba(120,70,20,.5)'; c.lineWidth = 4; c.strokeRect(GX - 4, GY - 4, NC * CS + 8, NR * CS + 8);
    }
    const R = rng(3);
    // painted dunes first (under everything), then rocks and wells
    if (I.dune) for (let r = 0; r < NR; r++) for (let q = 0; q < NC; q++) if (G.grid[q + r * NC] === 2) c.drawImage(I.dune, GX + q * CS - CS * 0.2, GY + r * CS + CS * 0.25, CS * 1.4, CS * 0.62);
    for (let r = 0; r < NR; r++) for (let q = 0; q < NC; q++) {
      const v = G.grid[q + r * NC], x = GX + q * CS, y = GY + r * CS;
      if (v === 2 && I.dune) continue;
      if (v === 1 && I.rocks_0) { const im = I['rocks_' + ((q * 7 + r * 13) % 3)], s2 = CS * 1.12; c.fillStyle = 'rgba(80,45,20,.25)'; c.beginPath(); c.ellipse(x + CS / 2 + 3, y + CS * 0.85, CS * 0.5, CS * 0.16, 0, 0, 6.28); c.fill(); c.drawImage(im, x + (CS - s2) / 2, y + CS - s2 * im.height / im.width - 1, s2, s2 * im.height / im.width); continue; }
      if (v === 3 && I.well) { c.drawImage(I.well, x - CS * 0.08, y - CS * 0.1, CS * 1.16, CS * 1.1); continue; }
      if (v === 2) { c.fillStyle = 'rgba(255,236,190,.75)'; c.beginPath(); c.ellipse(x + CS / 2, y + CS * 0.62, CS * 0.62, CS * 0.34, 0, Math.PI, 0); c.fill(); c.fillStyle = 'rgba(190,120,50,.25)'; c.beginPath(); c.ellipse(x + CS * 0.62, y + CS * 0.62, CS * 0.42, CS * 0.18, 0, Math.PI, 0); c.fill(); }
      if (v === 1) {
        c.fillStyle = 'rgba(80,45,20,.3)'; c.beginPath(); c.ellipse(x + CS / 2 + 3, y + CS * 0.8, CS * 0.5, CS * 0.18, 0, 0, 6.28); c.fill();
        const k = R(); c.fillStyle = k < 0.5 ? '#9B7C66' : '#8A6B57'; c.beginPath(); c.moveTo(x + 3, y + CS - 6); c.lineTo(x + 6 + k * 6, y + 8); c.lineTo(x + CS * 0.55, y + 2 + k * 5); c.lineTo(x + CS - 4, y + 12); c.lineTo(x + CS - 2, y + CS - 6); c.closePath(); c.fill();
        c.strokeStyle = '#4F3829'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.moveTo(x + 8, y + 12); c.lineTo(x + CS * 0.5, y + 6); c.lineTo(x + CS * 0.4, y + 16); c.fill();
      }
      if (v === 3) {
        c.fillStyle = '#8A7A6A'; c.beginPath(); c.arc(x + CS / 2, y + CS / 2, CS * 0.44, 0, 6.28); c.fill(); c.strokeStyle = '#4F3829'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#3E9AD8'; c.beginPath(); c.arc(x + CS / 2, y + CS / 2, CS * 0.28, 0, 6.28); c.fill();
        c.fillStyle = '#5DA34A'; for (const a of [0.6, 2.4, 4.2]) { c.beginPath(); c.ellipse(x + CS / 2 + Math.cos(a) * CS * 0.5, y + CS / 2 + Math.sin(a) * CS * 0.5, 7, 3, a, 0, 6.28); c.fill(); }
      }
    }
    // market tent: striped canopy over 2x2 cells
    const [tc, tr] = G.L.tent, x = GX + tc * CS, y = GY + tr * CS, w = CS * 2;
    if (I.tent) { const tw = w * 1.25, th = tw * I.tent.height / I.tent.width; c.drawImage(I.tent, x + (w - tw) / 2, y + w - th + 4, tw, th); return c2; }
    c.fillStyle = 'rgba(80,45,20,.3)'; c.fillRect(x + 4, y + w - 8, w, 8);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#F4EEDC' : '#C8342A'; c.beginPath(); c.moveTo(x + w / 2, y - 14); c.lineTo(x + i * w / 6, y + w * 0.45); c.lineTo(x + (i + 1) * w / 6, y + w * 0.45); c.fill(); }
    c.fillStyle = '#7A3E16'; c.fillRect(x + 4, y + w * 0.45, 5, w * 0.55); c.fillRect(x + w - 9, y + w * 0.45, 5, w * 0.55);
    c.fillStyle = 'rgba(60,30,10,.35)'; c.fillRect(x + 9, y + w * 0.45, w - 18, w * 0.55);
    c.fillStyle = '#E0A030'; c.beginPath(); c.arc(x + w * 0.35, y + w * 0.8, 7, 0, 6.28); c.fill(); c.fillStyle = '#F4F1E8'; c.beginPath(); c.arc(x + w * 0.62, y + w * 0.82, 6, 0, 6.28); c.fill();
    c.strokeStyle = '#4F2A12'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2, y - 14); c.lineTo(x, y + w * 0.45); c.lineTo(x + w, y + w * 0.45); c.closePath(); c.stroke();
    c.fillStyle = '#FFD45E'; c.beginPath(); c.arc(x + w / 2, y - 16, 4, 0, 6.28); c.fill();
    return c2;
  }
  function camel(c, x, y, dir, t, k, lead) {
    // a little camel seen from the side, facing its travel direction (up/down keep the last side)
    const f = dir === 2 ? -1 : 1, bob = Math.sin(t) * 2;
    const fr = S.IMG[(lead ? 'camel_lead_' : 'camel_') + (((Math.floor(t / (Math.PI / 2)) % 4) + 4) % 4)];
    if (fr) { // painted camel: 4 walking frames facing right, mirrored for left
      const h = CS * (lead ? 1.55 : 1.4), w = h * fr.width / fr.height;
      c.save(); c.translate(x, y + CS * 0.5);
      c.fillStyle = 'rgba(80,45,20,.28)'; c.beginPath(); c.ellipse(0, -2, w * 0.36, 5, 0, 0, 6.28); c.fill();
      c.scale(f, 1); c.drawImage(fr, -w / 2, -h, w, h);
      const li = k && S.IMG['loads_' + GOODS.indexOf(k)];
      if (li) c.drawImage(li, -w * 0.2, -h * 0.98, h * 0.42, h * 0.42);
      c.restore(); return;
    }
    c.save(); c.translate(x, y + bob); c.scale(f * 1.12, 1.12);
    c.fillStyle = 'rgba(80,45,20,.28)'; c.beginPath(); c.ellipse(0, 16 - bob, 18, 5, 0, 0, 6.28); c.fill();
    c.strokeStyle = '#7A4A22'; c.lineWidth = 3.4; c.lineCap = 'round';
    const sw = Math.sin(t) * 4;
    c.beginPath(); c.moveTo(-9, 4); c.lineTo(-9 - sw, 16); c.moveTo(-4, 4); c.lineTo(-4 + sw, 16); c.moveTo(7, 4); c.lineTo(7 + sw, 16); c.moveTo(11, 4); c.lineTo(11 - sw, 16); c.stroke();
    c.fillStyle = '#D9A15A'; c.beginPath(); c.ellipse(0, 0, 15, 8, 0, 0, 6.28); c.fill();
    c.beginPath(); c.ellipse(-1, -7, 8, 7, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.moveTo(11, -2); c.quadraticCurveTo(18, -6, 17, -15); c.lineTo(21, -15); c.quadraticCurveTo(23, -4, 14, 3); c.fill();
    c.beginPath(); c.ellipse(21, -16, 6, 4, 0.2, 0, 6.28); c.fill();
    c.strokeStyle = '#6B3E1A'; c.lineWidth = 1.6; c.beginPath(); c.ellipse(0, 0, 15, 8, 0, 0, 6.28); c.stroke();
    c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(22, -17, 1.4, 0, 6.28); c.fill();
    if (k) { // the load on its hump
      c.fillStyle = GOODC[k]; c.strokeStyle = '#2B1A12'; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(-1, -13, 9, 6, 0, 0, 6.28); c.fill(); c.stroke();
      c.strokeStyle = '#7A3E16'; c.beginPath(); c.moveTo(-10, -12); c.lineTo(8, -12); c.stroke();
    }
    if (lead) { // the fennec rider
      c.fillStyle = '#F08A24'; c.beginPath(); c.arc(-1, -17, 6, 0, 6.28); c.fill();
      c.beginPath(); c.moveTo(-6, -20); c.lineTo(-8, -30); c.lineTo(-2, -22); c.fill(); c.beginPath(); c.moveTo(2, -22); c.lineTo(5, -31); c.lineTo(5, -20); c.fill();
      c.fillStyle = '#FFF2DE'; c.beginPath(); c.arc(2, -15, 3, 0, 6.28); c.fill();
      c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(1, -18, 1.2, 0, 6.28); c.fill();
      c.fillStyle = '#2A7FE0'; c.fillRect(-6, -13, 10, 3);
    }
    c.restore();
  }
  function itemArt(c, it, t) {
    const x = cx(it.c), y = cy(it.r) + Math.sin(t * 3 + it.c) * 2.5, pop = Math.min(1, it.t * 4);
    const li = S.IMG['loads_' + (it.k === 'gold' ? 4 : GOODS.indexOf(it.k))];
    if (li) {
      c.save(); c.translate(x, y); c.scale(pop, pop);
      c.fillStyle = 'rgba(80,45,20,.25)'; c.beginPath(); c.ellipse(0, CS * 0.42, CS * 0.32, 4, 0, 0, 6.28); c.fill();
      if (it.k === 'gold') { c.shadowColor = '#FFE08A'; c.shadowBlur = 16; }
      const s2 = CS * 0.95; c.drawImage(li, -s2 / 2, -s2 / 2, s2, s2 * li.height / li.width); c.restore(); return;
    }
    c.save(); c.translate(x, y); c.scale(pop, pop);
    c.fillStyle = 'rgba(80,45,20,.25)'; c.beginPath(); c.ellipse(0, 14, 12, 4, 0, 0, 6.28); c.fill();
    if (it.k === 'gold') { c.fillStyle = '#FFD54A'; c.shadowColor = '#FFE08A'; c.shadowBlur = 14; c.beginPath(); c.ellipse(0, 0, 9, 13, 0.3, 0, 6.28); c.fill(); c.shadowBlur = 0; c.strokeStyle = '#A07510'; c.lineWidth = 2; c.stroke(); }
    else {
      c.fillStyle = GOODC[it.k]; c.strokeStyle = '#2B1A12'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-12, 10); c.quadraticCurveTo(-14, -8, 0, -12); c.quadraticCurveTo(14, -8, 12, 10); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#7A3E16'; c.beginPath(); c.moveTo(-6, -9); c.lineTo(6, -9); c.stroke();
      if (it.k === 'dates') { c.fillStyle = '#5A2410'; for (const [a, b] of [[-4, 0], [3, 2], [0, 6]]) { c.beginPath(); c.ellipse(a, b, 3, 4.5, 0.4, 0, 6.28); c.fill(); } }
      if (it.k === 'cloth') { c.strokeStyle = '#F2C230'; c.lineWidth = 2; c.beginPath(); c.moveTo(-9, 2); c.lineTo(9, 2); c.moveTo(-8, 7); c.lineTo(8, 7); c.stroke(); }
    }
    c.restore();
  }
  function scorpion(c, s, t, k) {
    const x = GX + (s.pc + (s.c - s.pc) * k) * CS + CS / 2, y = GY + (s.pr + (s.r - s.pr) * k) * CS + CS / 2;
    const si = S.IMG['scorpion_' + (Math.floor(t * 6) % 2)];
    if (si) { c.save(); c.translate(x, y); if (s.dir === 2) c.scale(-1, 1); else if (s.dir === 1) c.rotate(Math.PI / 2); else if (s.dir === 3) c.rotate(-Math.PI / 2); const w = CS * 1.25, h = w * si.height / si.width; c.drawImage(si, -w / 2, -h / 2, w, h); c.restore(); return; }
    c.save(); c.translate(x, y); c.rotate([0, Math.PI / 2, Math.PI, -Math.PI / 2][s.dir]);
    c.strokeStyle = '#3A2414'; c.lineWidth = 2.2;
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-4 + i * 5, 0); c.lineTo(-6 + i * 5 + Math.sin(t * 14 + i) * 2, sd * 11); c.stroke(); }
    c.fillStyle = '#5A3420'; c.beginPath(); c.ellipse(0, 0, 9, 6, 0, 0, 6.28); c.fill();
    c.beginPath(); c.arc(-12, 0, 4, 0, 6.28); c.arc(-17, -3, 3.4, 0, 6.28); c.fill();
    c.strokeStyle = '#5A3420'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, -3); c.quadraticCurveTo(-16, -12, -8, -10); c.stroke();
    c.fillStyle = '#E0483B'; c.beginPath(); c.arc(-8, -10, 2.4, 0, 6.28); c.fill();
    c.fillStyle = '#5A3420'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(12, sd * 7, 4, 3, 0, 0, 6.28); c.fill(); }
    c.restore();
  }
  function draw(c) {
    const G = S.G, t = S.time;
    if (bgFor !== G.grid) { bg = makeBg(G); bgFor = G.grid; }
    c.drawImage(bg, 0, 0);
    if (G.flash > 0) { const [tc, tr] = G.L.tent; c.fillStyle = `rgba(255,230,120,${G.flash * 0.5})`; c.beginPath(); c.arc(GX + (tc + 1) * CS, GY + (tr + 1) * CS, CS * 1.6, 0, 6.28); c.fill(); }
    for (const it of G.items) itemArt(c, it, t);
    const stepT = G.L.step * (at(G, G.head.c, G.head.r) === 2 ? 1.6 : 1);
    const k = G.ready > 0 ? 1 : Math.min(1, G.acc / stepT);
    const sk = Math.min(1, (G.scorp[0] ? G.scorp[0].t : 0) / (G.L.step * 0.8));
    for (const s of G.scorp) scorpion(c, s, t, sk);
    // the rope between camels, then the camels from tail to lead
    const pos = [G.head, ...G.body].map(b => ({ x: GX + (b.pc + (b.c - b.pc) * k) * CS + CS / 2, y: GY + (b.pr + (b.r - b.pr) * k) * CS + CS / 2, b }));
    c.strokeStyle = '#7A3E16'; c.lineWidth = 2; c.beginPath(); pos.forEach((p, i) => i ? c.lineTo(p.x, p.y - 4) : c.moveTo(p.x, p.y - 4)); c.stroke();
    for (let i = pos.length - 1; i >= 0; i--) {
      const p = pos[i], b = p.b, dx = b.c - b.pc;
      b.face = dx > 0 ? 0 : dx < 0 ? 2 : (b.face != null ? b.face : 0);
      camel(c, p.x, p.y - 2, b.face, (G.bob + k) * Math.PI - i * 0.9, b.k, i === 0);
    }
    for (const p of G.parts) { c.globalAlpha = 1 - p.t / p.life; c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.28); c.fill(); }
    c.globalAlpha = 1;
    // water skin gauge (bottom-left), pulsing when low
    const wl = Math.max(0, G.water), low = wl < 0.25 ? 0.5 + 0.5 * Math.sin(t * 10) : 0;
    c.fillStyle = 'rgba(255,246,228,.9)'; c.strokeStyle = '#2B1A12'; c.lineWidth = 3;
    c.beginPath(); c.roundRect ? c.roundRect(GX, GY + NR * CS + 12, 260, 26, 13) : c.rect(GX, GY + NR * CS + 12, 260, 26); c.fill(); c.stroke();
    c.fillStyle = low ? `rgb(${200 + low * 55},70,60)` : '#3E9AD8'; c.fillRect(GX + 30, GY + NR * CS + 18, 222 * wl, 14);
    c.fillStyle = '#8C5A2E'; c.beginPath(); c.ellipse(GX + 15, GY + NR * CS + 25, 8, 10, 0, 0, 6.28); c.fill();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 22px sans-serif'; c.fillStyle = '#2B1A12';
    c.fillText(S.t('goal', Math.max(0, G.L.goal - G.sold)), 1280 - GX - 250, GY + NR * CS + 26);
    camel(c, 1280 - GX - 110, GY + NR * CS + 26, 0, 0, 'cloth', false); c.fillStyle = '#2B1A12'; c.font = 'bold 22px sans-serif'; c.fillText('× ' + S.num(G.body.length), 1280 - GX - 60, GY + NR * CS + 26);
    for (const x of G.texts) { c.globalAlpha = Math.max(0, 1 - x.t / 1.2); c.font = `bold ${x.big ? 30 : 22}px sans-serif`; c.lineWidth = 4; c.strokeStyle = '#2B1A12'; c.strokeText(x.s, x.x, x.y - x.t * 40); c.fillStyle = x.big ? '#FFE07A' : '#fff'; c.fillText(x.s, x.x, x.y - x.t * 40); }
    c.globalAlpha = 1;
    // first level: a swipe hint until the player has turned twice, and a ring on the nearest bundle for the first pickups
    if (G.li === 0 && !G.demo && S.state === 'play' && G.ready <= 0) {
      if ((G.turned || 0) < 2) {
        const a = 0.6 + 0.4 * Math.sin(t * 4), hx = 640 + Math.sin(t * 2.2) * 60;
        c.globalAlpha = a; c.font = 'bold 28px sans-serif'; c.lineWidth = 6; c.strokeStyle = '#2B1A12'; c.strokeText(S.t('swipeHint'), 640, 150); c.fillStyle = '#FFE07A'; c.fillText(S.t('swipeHint'), 640, 150);
        c.fillStyle = '#fff'; c.strokeStyle = '#2B1A12'; c.lineWidth = 3; c.beginPath(); c.arc(hx, 196, 14, 0, 6.28); c.fill(); c.stroke(); c.globalAlpha = 1;
      }
      if (G.sold + G.body.length < 3 && G.items.length) {
        const it = G.items.reduce((m, i) => Math.abs(i.c - G.head.c) + Math.abs(i.r - G.head.r) < Math.abs(m.c - G.head.c) + Math.abs(m.r - G.head.r) ? i : m);
        c.strokeStyle = `rgba(255,224,122,${0.5 + 0.5 * Math.sin(t * 6)})`; c.lineWidth = 4; c.beginPath(); c.arc(cx(it.c), cy(it.r), CS * 0.7 + Math.sin(t * 6) * 4, 0, 6.28); c.stroke();
      }
      if (G.body.length >= 3 && G.sold === 0) { const [tc, tr] = G.L.tent; c.strokeStyle = `rgba(255,224,122,${0.5 + 0.5 * Math.sin(t * 6)})`; c.lineWidth = 5; c.beginPath(); c.arc(GX + (tc + 1) * CS, GY + (tr + 1) * CS, CS * 1.5 + Math.sin(t * 6) * 5, 0, 6.28); c.stroke(); }
    }
    if (G.ready > 0 && !G.demo && S.state === 'play') { c.font = 'bold 40px sans-serif'; c.lineWidth = 6; c.strokeStyle = '#2B1A12'; c.strokeText(S.t('ready'), 640, 380); c.fillStyle = '#FFE07A'; c.fillText(S.t('ready'), 640, 380); }
  }

  S = MINI({
    id: 'caravan', TXT, levels: LEVELS, keys: [2, 5, 0, 7], edge: '#7A3E16',
    start, update, draw,
    hud: G => ({ score: G.score, lives: G.lives, prog: G.sold / G.L.goal })
  });
  S.loadImgs(['caravan_bg', 'tent', 'well', 'dune', 'rocks_0', 'rocks_1', 'rocks_2', 'scorpion_0', 'scorpion_1',
    ...[0, 1, 2, 3].map(i => 'camel_' + i), ...[0, 1, 2, 3].map(i => 'camel_lead_' + i), ...[0, 1, 2, 3, 4].map(i => 'loads_' + i)], () => { bgFor = null; });
  S.boot();
  window.__caravan = { S, get G() { return S.G; }, LEVELS, auto: () => autoSteer(S.G), step: dt => S.step(dt), turn };
})();
