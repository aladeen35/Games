/* Nile Adventure — core loop, physics, entities, rendering and screens. */
(function () {
  const { T } = ART;
  const L = LEVELS.TILE;
  const VIEW_H = 528;
  const BG_W = 1600;

  // ---- tuning (world units / second)
  const P = {
    walk: 280, run: 440, accG: 1900, accA: 1300, fric: 2300, skidAcc: 3400,
    grav: 2600, gravHold: 1430, jumpV: 760, jumpVRun: 810, jumpCut: 300, maxFall: 1100,
    coyote: 0.1, buffer: 0.13, stompV: 520, stompVHold: 800, w: 28, h: 62
  };

  const cv = document.getElementById('game');
  const ctx = cv.getContext('2d');
  let dpr = 1, scale = 1, viewW = 1000, bg = null;

  const $ = id => document.getElementById(id);
  const save = JSON.parse(localStorage.getItem('nile.progress') || '{}');
  save.cleared = save.cleared || {}; save.best = save.best || {}; save.abilities = save.abilities || {};
  const persist = () => localStorage.setItem('nile.progress', JSON.stringify(save));

  let state = 'title';
  let lvl = null, G = null; // static level data / live game
  let time = 0;
  let REDUCED = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || localStorage.getItem('nile.calm') === '1');

  /* ================================================================ input */
  const keys = { left: false, right: false, jump: false, run: false, dash: false };
  const touch = { left: false, right: false, jump: false, run: false, dash: false };
  const kmap = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', KeyZ: 'jump', ShiftLeft: 'run', ShiftRight: 'run', KeyX: 'run', KeyC: 'dash', KeyV: 'dash' };
  addEventListener('keydown', e => {
    if (kmap[e.code]) { keys[kmap[e.code]] = true; e.preventDefault(); }
    if (e.code === 'Escape' || e.code === 'KeyP') { if (state === 'play') pause(); else if (state === 'pause') resume(); }
    SND.unlock();
  });
  addEventListener('keyup', e => { if (kmap[e.code]) keys[kmap[e.code]] = false; });

  const pointers = new Map();
  const pads = {};
  function measurePads() {
    document.querySelectorAll('#controls .pad').forEach(el => {
      const r = el.getBoundingClientRect();
      pads[el.dataset.k] = r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2, el } : null;
    });
  }
  function readTouch() {
    touch.left = touch.right = touch.jump = touch.run = touch.dash = false;
    const W = innerWidth;
    for (const p of pointers.values()) {
      if (p.x < W * 0.45) {
        if (!pads.left) continue;
        const mid = (pads.left.x + pads.right.x) / 2;
        if (p.x < mid) touch.left = true; else touch.right = true;
      } else if (p.x > W * 0.55) {
        if (!pads.jump) continue;
        // the nearest visible pad wins (distance in pad radii)
        let best = 'jump', bd = 1e9;
        for (const k of ['jump', 'run', 'dash']) { const q = pads[k]; if (!q) continue; const d = Math.hypot(p.x - q.x, p.y - q.y) / q.r; if (d < bd) { bd = d; best = k; } }
        touch[best] = true;
      }
    }
    for (const k of ['left', 'right', 'jump', 'run', 'dash']) pads[k] && pads[k].el.classList.toggle('on', touch[k]);
  }
  const ctrl = $('controls');
  ctrl.addEventListener('pointerdown', e => { SND.unlock(); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { ctrl.setPointerCapture(e.pointerId); } catch (_) {} readTouch(); e.preventDefault(); });
  ctrl.addEventListener('pointermove', e => { if (pointers.has(e.pointerId)) { pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); readTouch(); } });
  const up = e => { pointers.delete(e.pointerId); readTouch(); };
  ctrl.addEventListener('pointerup', up); ctrl.addEventListener('pointercancel', up); ctrl.addEventListener('lostpointercapture', up);
  ctrl.addEventListener('contextmenu', e => e.preventDefault());
  const inp = k => keys[k] || touch[k];

  /* =============================================================== resize */
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    scale = cv.height / VIEW_H; viewW = cv.width / scale;
    ART.buildTiles(scale);
    bg = ART.buildBackground(scale, BG_W, VIEW_H);
    cloud = null;
    measurePads();
  }
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 120); });

  /* ========================================================= level setup */
  function tileAt(x, y) {
    if (x < 0) return L.STONE;
    if (x >= lvl.W || y >= lvl.H) return L.E;
    if (y < 0) return L.E;
    return G.g[x + y * lvl.W];
  }
  const GATE = 10, PUSH = 11, CRACK = 12;
  const solid = v => v === L.GROUND || v === L.STONE || v === L.BRICK || v === L.BOX || v === L.USED || v === GATE || v === PUSH || v === CRACK;
  const oneWay = v => v === L.PALM || v === L.BRIDGE;
  // per-city look and feel
  const CITY = {
    khartoum: { sky: ['#4E9FE6', '#5FACEE'], key: 0, token: 'drop', tokenToast: 'token', icon: 'img/ui/i_drop.png' },
    omdurman: { sky: ['#DA9062', '#E3A275'], key: 2, token: 'drum', tokenToast: 'tokenOm', icon: 'img/sprites/sym_1.png' },
    portsudan: { sky: ['#4FA6EC', '#5CB2F2'], key: 5, token: 'shell', tokenToast: 'tokenPs', icon: 'img/sprites/sym_2.png', sea: true },
    kassala: { sky: ['#F2A35C', '#F4B271'], key: 7, token: 'taka', tokenToast: 'tokenKs', icon: 'img/sprites/sym_3.png' },
    // second wave: each city adds one mechanic; `all` = the toast when its switches open the gate
    dongola: { sky: ['#EE9469', '#F0A07A'], key: 9, token: 'date', tokenToast: 'tokenDg', icon: 'img/sprites/sym_4.png', all: 'tabletsAll' },
    madani: { sky: ['#5DA4E8', '#6CB0EE'], key: 4, token: 'leaf', tokenToast: 'tokenMd', icon: 'img/sprites/sym_5.png', all: 'sluicesAll' },
    elobeid: { sky: ['#0F225B', '#1A2C66'], key: 10, token: 'gum', tokenToast: 'tokenEo', icon: 'img/sprites/sym_6.png', all: 'firesAll' },
    nyala: { sky: ['#87B3CA', '#93BDD2'], key: 3, token: 'fruit', tokenToast: 'tokenNy', icon: 'img/sprites/sym_7.png' },
    atbara: { sky: ['#E3835A', '#E8946B'], key: 6, token: 'gear', tokenToast: 'tokenAt', icon: 'img/sprites/sym_8.png', all: 'steamAll' },
    // third wave (1.0)
    suakin: { sky: ['#12235B', '#1C2E68'], key: 8, token: 'door', tokenToast: 'tokenSk', icon: 'img/sprites/sym_9.png', all: 'bellsAll', prog: 'bell' },
    meroe: { sky: ['#EE8B68', '#F19A7A'], key: 1, token: 'pyr', tokenToast: 'tokenMr', icon: 'img/sprites/sym_pyr.png', all: 'pyramidsAll' },
    fasher: { sky: ['#EF916F', '#F2A083'], key: 11, token: 'dome', tokenToast: 'tokenFs', icon: 'img/sprites/sym_dome.png', all: 'firesAll' },
    kosti: { sky: ['#EF9167', '#F2A07A'], key: 2, token: 'fish', tokenToast: 'tokenKo', icon: 'img/sprites/sym_fish.png', all: 'sluicesKo' },
    sennar: { sky: ['#F08E5F', '#F39D73'], key: 5, token: 'grain', tokenToast: 'tokenSn', icon: 'img/sprites/sym_grain.png', all: 'damAll' },
    // fourth wave (1.1)
    halfa: { sky: ['#FBA256', '#FCAE68'], key: 7, token: 'sail', tokenToast: 'tokenHf', icon: 'img/sprites/sym_sail.png', all: 'stelaeAll', prog: 'stela' },
    karima: { sky: ['#FA9158', '#FB9E6A'], key: 1, token: 'barkal', tokenToast: 'tokenKr', icon: 'img/sprites/sym_barkal.png', all: 'ramsAll', prog: 'ram' },
    gedaref: { sky: ['#FA9F54', '#FBAB66'], key: 4, token: 'sesame', tokenToast: 'tokenGd', icon: 'img/sprites/sym_sesame.png', all: 'silosAll' },
    damazin: { sky: ['#F9A24C', '#FAAE5E'], key: 9, token: 'gold', tokenToast: 'tokenDm', icon: 'img/sprites/sym_gold.png', all: 'gatesDm' },
    kadugli: { sky: ['#FB964D', '#FCA25F'], key: 11, token: 'calabash', tokenToast: 'tokenKd', icon: 'img/sprites/sym_calabash.png', all: 'firesKd' },
    // fifth wave (1.6)
    kerma: { sky: ['#F38F50', '#F59657'], key: 3, token: 'beaker', tokenToast: 'tokenKe', icon: 'img/sprites/sym_beaker.png', all: 'braziersAll', prog: 'brazier' },
    naqa: { sky: ['#F3AE6E', '#F5B476'], key: 8, token: 'lion', tokenToast: 'tokenNq', icon: 'img/sprites/sym_lion.png', all: 'sunpostsAll', prog: 'sunpost' },
    dinder: { sky: ['#EEC596', '#F0CC9F'], key: 10, token: 'feather', tokenToast: 'tokenDn', icon: 'img/sprites/sym_feather.png', all: 'lampsAll', prog: 'lamp' },
    sanganeb: { sky: ['#F0B370', '#F2B976'], key: 6, token: 'pearl', tokenToast: 'tokenSg', icon: 'img/sprites/sym_pearl.png', all: 'buoysAll', prog: 'buoy', sea: true },
    erkowit: { sky: ['#9CC6E6', '#A6CEEB'], key: 0, token: 'jabana', tokenToast: 'tokenEr', icon: 'img/sprites/sym_jabana.png', all: 'cairnsAll', prog: 'cairn' }
  };
  const SURF = 384; // screen height of the ground line when the camera rests (same framing in every level)
  // regional music: the same theme played in each region's own style (audio/music-*.ogg)
  const REGION = {
    dongola: 'north', halfa: 'north', karima: 'north', meroe: 'north', atbara: 'north',
    portsudan: 'east', suakin: 'east', kassala: 'east', gedaref: 'east',
    khartoum: 'center', omdurman: 'center', madani: 'center', sennar: 'center', kosti: 'center',
    elobeid: 'west', nyala: 'west', fasher: 'west', damazin: 'bluenile', kadugli: 'nuba',
    kerma: 'north', naqa: 'north', dinder: 'bluenile', sanganeb: 'east', erkowit: 'east'
  };
  let levelId = 'khartoum';

  function startLevel(id) {
    levelId = id || levelId;
    lvl = LEVELS[levelId]();
    const look = lvl.look || levelId, night = !!lvl.night, sea = !!CITY[look].sea;
    // by night the gate opens with four lanterns (on the reef: the city's own buoys)
    ART.setCity(look, scale, night && !sea ? { rune: 'lamppost' } : null); ART.setMoon(night);
    SND.key(CITY[look].key); SND.tempo(night ? 0.92 : 1); SND.track('music-' + (REGION[look] || 'center'));
    G = {
      level: levelId, cityLook: look, night, race: lvl.race || null, finish: null, raceWon: false, city: night && !sea ? Object.assign({}, CITY[look], { prog: 'lamp', all: 'nightAll' }) : CITY[look], powers: [], drums: [], drummer: null, compass: false, dashHintShown: false,
      jets: [], falls: [], runes: [], runesOn: 0, shade: null, winds: [], quicks: [], rollers: [], logs: [], wheels: [], tide: null,
      beacons: [], beaconsOn: 0, pushes: [], zips: [], rockfalls: [], rocks: [], plates: [], plateT: 0, bridges: [], bossWind: 0, vents: [], bubbles: [], currents: [], spouts: [], crab: null, air: 1, shellToastT: 0,
      g: new Uint8Array(lvl.g), boxes: Object.assign({}, lvl.boxes), multi: {},
      beads: [], tokens: [], stars: [], hearts: [], chests: [], chestGot: false, enemies: [], fliers: [], boats: [], checks: [], signs: [], valves: [],
      guardian: null, boss: null, gate: null, shard: null, light: null, secret: null, nileSplit: 1e9,
      parts: [], bumps: {}, fog: 1, secretAlpha: 1, secretFound: false,
      beadCount: 0, tokenCount: 0, starGot: false, lifeAt: 100, lives: 3, heartsMax: 3,
      clock: 0, won: false, winT: 0, valvesOn: 0, gateOpen: 0, gateOpening: false,
      camX: 0, camY: 0, look: 0, shake: 0, hintKey: null, toastT: 0, fade: 0
    };
    for (const e of lvl.ents) {
      const x = e.x * T, y = e.y * T;
      switch (e.t) {
        case 'start': G.spawn = { x: x, y: y }; break;
        case 'bead': G.beads.push({ x: x + T / 2, y: y + T / 2, got: false }); break;
        case 'token': G.tokens.push({ x: x + T / 2, y: y + T / 2, got: false, hidden: !!e.hidden }); break;
        case 'power': G.powers.push({ x: x + T / 2, y: y + T / 2, kind: e.kind, got: false, rise: 0 }); break;
        case 'fabric': {
          const ax = x + T / 2, ay = y, len = e.len * T, w = e.w * T;
          G.boats.push({ kind: 'fabric', ax, ay, len, amp: e.amp, sp: 1.25, ph: e.ph, w, col: e.col, x: ax - w / 2, y: ay + len, dx: 0, dy: 0 });
          break;
        }
        case 'drum': { const d = { kind: 'drum', x: x + T / 2 - 22, y: y - 46, w: 44, dx: 0, dy: 0, idx: G.drums.length, done: false, lit: false }; G.drums.push(d); G.boats.push(d); break; }
        case 'drummer': G.drummer = { x: x, y: y, x0: e.x0 * T, x1: e.x1 * T, dir: 1, calm: false, flash: 0, beat: 0, lit: 0, spawnT: 3, w: 110, h: 100, leave: 0 }; break;
        case 'star': G.stars.push({ x: x, y: y, got: false }); break;
        case 'jet': G.jets.push({ x0: x, x1: (e.x1 + 1) * T, top: y, bot: e.y1 * T }); break;
        // Atbara: a steam vent puffs on and off (on for `on` s every `per` s)
        case 'steam': G.jets.push({ x0: x, x1: (e.x1 + 1) * T, top: y, bot: e.y1 * T, steam: true, per: e.per || 2.4, on: e.on || 1.2, ph: e.ph || 0 }); break;
        // Dongola: a mirage slab that fades in and out; solid only while it is there
        case 'mirage': G.boats.push({ kind: 'mirage', x: x, y: y, w: (e.w || 2) * T, dx: 0, dy: 0, per: e.per || 4, ph: e.ph || 0, a: 1, solid: true, vanish: !!e.vanish, t: 0 }); break;
        // Wad Madani: a cotton bale that bounces you high
        case 'spring': G.boats.push({ kind: 'spring', x: x + T / 2 - 34, y: y - 40, w: 68, dx: 0, dy: 0, sq: 0 }); break;
        // El Obeid: a gusty wind over an area; vx > 0 blows forward, < 0 against you
        case 'wind': G.winds.push({ x0: x, x1: e.x1 * T, y0: e.y0 * T, y1: y, vx: e.vx, per: e.per || 4, ph: e.ph || 0, k: 0 }); break;
        // Nyala: a vine swing (a fabric swing drawn as a vine with a wooden seat)
        case 'vine': {
          const ax = x + T / 2, ay = y, len = e.len * T, w = (e.w || 2) * T;
          G.boats.push({ kind: 'fabric', vine: true, ax, ay, len, amp: e.amp, sp: e.sp || 1.15, ph: e.ph, w, col: 0, x: ax - w / 2, y: ay + len, dx: 0, dy: 0 });
          break;
        }
        // Atbara: a rail cart running between x0 and x1 on row y
        case 'cart': G.boats.push({ kind: 'cart', x: x, y: y, w: (e.w || 3) * T, x0: e.x0 * T, x1: e.x1 * T - (e.w || 3) * T, vx: e.v || 110, dx: 0, dy: 0 }); break;
        // Suakin: the tide rises and falls over a stretch of sea; tide stones are solid only while above the water
        case 'tide':
          if (!G.tide) G.tide = { zones: [], lo: lvl.GR * T, hi: (lvl.GR - 2.4) * T, per: e.per || 8, y: lvl.GR * T };
          G.tide.zones.push([x, (e.x1 + 1) * T]); break;
        case 'stone': G.boats.push({ kind: 'tide', x: x, y: y, w: (e.w || 2) * T, dx: 0, dy: 0, solid: true }); break;
        // Meroe: quicksand on top of the ground from x to x1
        case 'quick': G.quicks.push({ x0: x, x1: (e.x1 + 1) * T, y: y }); break;
        // El Fasher: a pile that sends barrels rolling every `per` seconds
        case 'roller': G.rollers.push({ x: x + T / 2, y: y, per: e.per || 3, t: e.ph || 0, v: e.v || 200, dir: e.dir || -1 }); break;
        // Kosti: a ferry platform hauled up and down between y and y1
        case 'lift': G.boats.push({ kind: 'lift', x: x, y: y, y0: y, y1: e.y1 * T, w: (e.w || 2) * T, per: e.per || 5, ph: e.ph || 0, dx: 0, dy: 0 }); break;
        // Sennar: a water wheel with n platforms turning around (x, y)
        case 'wheel': {
          const W = { x: x + T / 2, y: y, r: (e.r || 3.5) * T, sp: e.sp || 0.55, n: e.n || 4 }; G.wheels.push(W);
          for (let k = 0; k < W.n; k++) { const a = k / W.n * Math.PI * 2; G.boats.push({ kind: 'wheel', W, a0: a, w: 2 * T, x: W.x + Math.cos(a) * W.r - T, y: W.y + Math.sin(a) * W.r, dx: 0, dy: 0 }); }
          break;
        }
        // Wadi Halfa: a reed raft floating on the lake; it sinks while you stand on it and floats back up after
        case 'raft': G.boats.push({ kind: 'raft', x: x, y0: lvl.GR * T - 10, y: lvl.GR * T - 10, w: (e.w || 2) * T, sink: e.sink || 24, d: 0, dx: 0, dy: 0 }); break;
        // Karima: a stone block that can be pushed one tile at a time (it lives in the tile grid as PUSH)
        case 'push': G.g[e.x + e.y * lvl.W] = PUSH; G.pushes.push({ tx: e.x, ty: e.y, ox: 0, oy: 0, under: L.E }); break;
        // Gedaref: a conveyor belt; it never moves, but carries whatever stands on it at v px/s
        case 'belt': G.boats.push({ kind: 'belt', x: x, y: y, w: (e.w || 4) * T, v: e.v || 120, ph: 0, dx: 0, dy: 0 }); break;
        // Ed Damazin: a zip-line from (x, y) down to (x1, y1)
        case 'zip': G.zips.push({ x0: x, y0: y, x1: e.x1 * T, y1: e.y1 * T }); break;
        // Kadugli: rocks fall from the cliffs while you are between x and x1
        case 'rockfall': G.rockfalls.push({ x0: x, x1: (e.x1 + 1) * T, per: e.per || 1.5, t: 0 }); break;
        case 'falls': G.falls.push({ x: x, top: y, bot: e.y1 * T }); break;
        case 'crumble': G.boats.push({ kind: 'crumble', x: x, y: y, x0: x, y0: y, w: (e.w || 2) * T, dx: 0, dy: 0, t: 0, falling: false, vy: 0, respawn: 0 }); break;
        case 'rock': G.enemies.push({ kind: 'rock', x: x + T / 2, y: y, vx: 45, dir: -1, alive: true, sq: 0, die: 0, w: 40, h: 34, hp: 2, flash: 0, ph: Math.random() * 6 }); break;
        case 'rune': G.runes.push({ x: x + T / 2, y: y, on: false }); break;
        case 'shade': G.shade = { x: x, y: y, x0: e.x0 * T, active: false, size: 1, flash: 0, stun: 0, dead: false, fade: 1 }; break;
        case 'beacon': G.beacons.push({ x: x + T / 2, y: y, on: false }); break;
        case 'vent': G.vents.push({ x: x + T / 2, y: y, t: Math.random() * 1.4 }); break;
        case 'current': G.currents.push({ x0: x, y0: y, x1: e.x1 * T, y1: e.y1 * T, vx: e.vx || 0, vy: e.vy || 0 }); break;
        case 'spout': { let r = lvl.GR; while (r < lvl.H && lvl.g[e.x + r * lvl.W] === L.WATER) r++; G.spouts.push({ x0: x, x1: (e.x1 + 1) * T, top: lvl.GR * T, bot: r * T }); break; }
        case 'jelly': G.enemies.push({ kind: 'jelly', x: x + T / 2, y: y, y0: y, range: (e.range || 1) * T, dir: 1, alive: true, sq: 0, die: 0, w: 32, h: 30, ph: Math.random() * 6 }); break;
        case 'urchin': G.enemies.push({ kind: 'urchin', x: x + T / 2, y: y, dir: 1, alive: true, sq: 0, die: 0, w: 34, h: 26, ph: Math.random() * 6 }); break;
        case 'crab': G.crab = { x: x, y: y, x0: e.x0 * T + 70, x1: e.x1 * T - 70, dir: -1, open: 0, hits: 0, stun: 0, charge: 0, cool: 1, calm: false, flash: 0, leave: 0, moving: false }; break;
        case 'mist': case 'bug': G.enemies.push({ kind: e.t, x: x + T / 2, y: y, vx: e.t === 'bug' ? 70 : 55, dir: -1, alive: true, sq: 0, die: 0, w: e.t === 'bug' ? 34 : 36, h: e.t === 'bug' ? 26 : 34, ph: Math.random() * 6 }); break;
        case 'fly': G.enemies.push({ kind: 'fly', x0: x + T / 2, y0: y, x: x + T / 2, y: y, range: e.range * T, dir: 1, alive: true, sq: 0, die: 0, w: 36, h: 30, ph: Math.random() * 6 }); break;
        case 'boat': {
          // the boat travels along the water span it starts in
          let a = e.x, b = e.x;
          while (tileAt(a - 1, lvl.GR) === L.WATER) a--;
          while (tileAt(b + 1, lvl.GR) === L.WATER) b++;
          const w = e.w * T;
          G.boats.push({ kind: 'boat', x: x, y: lvl.GR * T - 4, w, x0: a * T + 6, x1: (b + 1) * T - w - 6, vx: 70, dx: 0, dy: 0 });
          break;
        }
        case 'check': G.checks.push({ x: x + T / 2, y: y, on: false }); break;
        case 'sign': G.signs.push({ x: x + T / 2, y: y, hint: e.hint }); break;
        case 'valve': G.valves.push({ x: x + T / 2, y: y, on: false, spin: 0 }); break;
        case 'guardian': G.guardian = { x: x, y: y, vx: 75, dir: -1, x0: e.x0 * T + 50, x1: e.x1 * T - 50, calm: false, flash: 0, w: 84, h: 110 }; break;
        case 'gate':
          G.gate = { x: x, y: y, w: T, h: e.h * T, tx: e.x, ty: e.y, th: e.h };
          for (let i = 0; i < e.h; i++) G.g[e.x + (e.y + i) * lvl.W] = GATE;
          break;
        case 'shard': G.shard = { x: x + T / 2, y: y + T / 2, got: false, fly: 0 }; break;
        case 'lighthouse': G.light = { x: x, y: y, lit: false }; break;
        case 'boss': G.boss = makeBoss(e, x + T / 2, y); break;
        case 'finish': G.finish = { x: x + T / 2, y: y }; break;
        case 'chest': G.chests.push({ x: x + T / 2, y: y, open: false, t: 0 }); break;
        case 'secret': G.secret = { x: x, y: y, w: e.w * T / T, h: e.h }; break;
        case 'nileSplit': G.nileSplit = x; break;
        // 1.6 cities
        case 'crusher': { // Kerma: hangs at row y, slams down to the floor below it
          const w = (e.w || 2) * T, h = 2.2 * T, cx = Math.floor((x + w / 2) / T); let r = Math.ceil(e.y + 2.2);
          while (r < lvl.H && !solid(lvl.g[cx + r * lvl.W])) r++;
          G.boats.push({ kind: 'crusher', x, y, y0: y, yd: r * T - h, w, h, top: Math.max(0, y - 4 * T), st: 'up', t: e.ph || 0, per: e.per || 2.2, vy: 0, dx: 0, dy: 0 }); break;
        }
        case 'plate': G.plates.push({ x: x + T / 2, y: y, on: false }); break;
        case 'lionhead': { // Naqa: a stone lion that breathes out gusts of sand toward x1
          const d = e.x1 > e.x ? 1 : -1;
          G.winds.push({ x0: d > 0 ? x + T : e.x1 * T, x1: d > 0 ? e.x1 * T : x, y0: y - 60, y1: (e.y1 != null ? e.y1 : lvl.GR) * T, vx: d * (e.v || 260), per: e.per || 3.2, ph: e.ph || 0, k: 0, head: { x: x + T / 2, y, dir: d } }); break;
        }
        case 'hippo': G.boats.push({ kind: 'hippo', x, w: (e.w || 2) * T, gy: lvl.GR * T, y: lvl.GR * T - 30, y0: lvl.GR * T - 30, st: 'up', t: e.ph || 0, up: e.up || 2.6, dir: e.dir || 1, k: 0, dx: 0, dy: 0 }); break;
        case 'giraffe': G.boats.push({ kind: 'giraffe', gx: x + T / 2, gy: y, x: x + T / 2 + 72 - 36, y: y - 80, w: 72, k: 0, st: 'down', t: e.ph || 0, dx: 0, dy: 0 }); break;
        case 'clam': G.boats.push({ kind: 'clam', x: x + T / 2 - 30, y: y - 30, w: 60, open: false, t: e.ph || 0, per: e.per || 3.2, sq: 0, dx: 0, dy: 0 }); break;
        case 'manta': { const w = (e.w || 2.4) * T; G.boats.push({ kind: 'manta', x, y, w, x0: e.x0 * T, x1: e.x1 * T - w, vx: e.v || 90, dx: 0, dy: 0 }); break; }
        case 'ropebridge': { // Erkowit: planks hanging between two posts, sagging in the middle; `loose` ones drop
          const n = e.x1 - e.x + 1, sag = e.sag == null ? 4 : e.sag, loose = e.loose || [];
          G.bridges.push({ x0: x, x1: (e.x1 + 1) * T, y, planks: [] });
          const br = G.bridges[G.bridges.length - 1];
          for (let i = 0; i < n; i++) {
            const py = y + Math.sin((i + 0.5) / n * Math.PI) * sag;
            const b = { kind: 'plank', x: x + i * T + 2, w: T - 4, y: py, y0: py, loose: loose.includes(i), t: 0, d: 0, falling: false, vy: 0, respawn: 0, dx: 0, dy: 0 };
            G.boats.push(b); br.planks.push(b);
          }
          break;
        }
        case 'cloud': G.boats.push({ kind: 'mirage', cloud: true, vanish: true, x, y, w: (e.w || 3) * T, dx: 0, dy: 0, per: 4, ph: 0, a: 1, solid: true, t: 0 }); break;
        case 'shark': G.enemies.push({ kind: 'fly', own: 'shark', x0: x + T / 2, y0: y, x: x + T / 2, y: y, range: (e.range || 2) * T, dir: 1, alive: true, sq: 0, die: 0, w: 52, h: 30, ph: Math.random() * 6 }); break;
        case 'buddy': G.buddy = { x: x, y: y, free: false, dir: 1, hop: 0, vy: 0, oy: 0 }; break;
      }
    }
    if (G.boss && G.shard) G.shard.lock = true;
    G.respawn = Object.assign({}, G.spawn);
    G.p = newPlayer(G.spawn.x, G.spawn.y);
    G.camX = 0;
    updateHud(true);
  }

  function newPlayer(x, y) {
    return { x: x - P.w / 2, y: y - P.h, vx: 0, vy: 0, dir: 1, onGround: false, boat: null, coyote: 0, buf: 0, jumpHeld: false, prevJump: false,
      vest: false, rhythm: 0, wallT: 0, wallDir: 0, wallLock: 0, sliding: false, swim: false, leapT: 0, breathT: 0, dashT: 0, dashCD: 0, airDash: true, prevDash: false, ghosts: [], noteT: 0,
      phase: 0, hearts: 3, inv: 1, hurtT: 0, squash: 0, blinkT: 2, blink: false, dustT: 0, safe: { x, y }, hasShard: false, gone: 0, safeT: 0 };
  }

  /* ============================================================= helpers */
  function part(o) { G.parts.push(Object.assign({ vx: 0, vy: 0, g: 0, life: 0.5, t: 0, size: 4, color: '#fff', kind: 'dot' }, o)); }
  function dust(x, y, n, dir) { for (let i = 0; i < n; i++) part({ x, y, vx: (Math.random() - 0.5) * 120 + (dir || 0) * 60, vy: -Math.random() * 80, life: 0.35 + Math.random() * 0.2, size: 4 + Math.random() * 4, color: 'rgba(236,210,160,.9)', kind: 'puff' }); }
  function sparkle(x, y, n, color) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 160; part({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.4 + Math.random() * 0.3, size: 3 + Math.random() * 3, color: color || '#FFE58A', kind: 'star' }); } }
  function splash(x, y) { for (let i = 0; i < 16; i++) part({ x: x + (Math.random() - 0.5) * 30, y, vx: (Math.random() - 0.5) * 220, vy: -200 - Math.random() * 320, g: 1400, life: 0.8, size: 4 + Math.random() * 4, color: 'rgba(190,235,255,.95)', kind: 'dot' }); }

  let toastTimer = null;
  function toast(key, n) {
    const el = $('toast'); el.textContent = String(I18N.t('toast.' + key)).replace('{n}', I18N.num(n)); el.classList.remove('hidden');
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), 1800);
  }

  let hudCache = '';
  function updateHud(force) {
    if (!G) return;
    const key = [G.p.hearts, G.beadCount, G.tokenCount, G.lives, I18N.lang, G.p.vest, Math.ceil(Math.max(0, G.p.rhythm)), G.compass, !!save.abilities.dash, !!save.abilities.dive, !!save.abilities.wall, G.level].join('|');
    if (!force && key === hudCache) return;
    hudCache = key;
    let h = '';
    for (let i = 0; i < G.heartsMax; i++) h += `<span class="heart${i < G.p.hearts ? '' : ' empty'}"></span>`;
    $('hearts').innerHTML = h;
    $('beads').textContent = I18N.num(G.beadCount);
    $('tokens').textContent = I18N.num(G.tokenCount) + '/' + I18N.num(3); $('tokens').parentElement.classList.toggle('hidden', !!G.race);
    $('lives').textContent = I18N.num(Math.max(0, G.lives));
    $('tokIco').style.setProperty('background-image', `url(${G.city.icon})`, 'important');
    // the hero's current forms
    let f = '';
    if (save.abilities.dash) f += `<img src="${ART.powerIcon('scarf')}" alt="">`;
    if (save.abilities.dive) f += `<img src="${ART.powerIcon('mask')}" alt="">`;
    if (save.abilities.wall) f += `<img src="${ART.powerIcon('gloves')}" alt="">`;
    if (G.p.vest) f += `<img src="${ART.powerIcon('vest')}" alt="">`;
    if (G.p.rhythm > 0) f += `<img src="${ART.powerIcon('rhythm')}" alt=""><b class="t">${I18N.num(Math.ceil(G.p.rhythm))}</b>`;
    if (G.compass) f += `<img src="${ART.powerIcon('compass')}" alt="">`;
    $('forms').innerHTML = f; $('forms').classList.toggle('hidden', !f);
  }
  let clockCache = '';
  function updateClock() {
    const el = $('raceClock');
    if (!G || !G.race) { if (clockCache !== 'x') { el.classList.add('hidden'); clockCache = 'x'; } return; }
    const t = G.raceWon ? G.raceTime : G.clock, txt = fmtTime(t, true);
    if (txt === clockCache) return;
    clockCache = txt; el.classList.remove('hidden');
    const m = G.race.medals, k = t <= m[0] ? 'gold' : t <= m[1] ? 'silver' : t <= m[2] ? 'bronze' : 'none';
    el.innerHTML = `<span class="ico ico-clock"></span><b>${txt}</b>` + (k !== 'none' ? `<img src="img/sprites/medal_${k}.png" alt="">` : '');
  }
  function fmtTime(t, tenths) {
    const s = Math.floor(t), m = Math.floor(s / 60);
    return I18N.num(m) + ':' + I18N.num(String(s % 60).padStart(2, '0')) + (tenths ? '.' + I18N.num(Math.floor((t % 1) * 10)) : '');
  }
  function showPads() {
    document.querySelector('.pad-dash').classList.toggle('hidden', !save.abilities.dash);
    setTimeout(measurePads, 30);
  }

  function addBeads(n) {
    G.beadCount += n;
    while (G.beadCount >= G.lifeAt) { G.lifeAt += 100; G.lives++; SND.play('life'); toast('life'); }
  }

  /* ============================================================ physics */
  function hitHead(tx, ty) {
    const v = tileAt(tx, ty), idx = tx + ty * lvl.W;
    if (v === L.BOX) {
      G.bumps[idx] = 0.2; SND.play('bump');
      const what = G.boxes[idx];
      const cx = tx * T + T / 2, cy = ty * T;
      if (what === 'beads') {
        G.multi[idx] = (G.multi[idx] == null ? 6 : G.multi[idx]) - 1;
        popBead(cx, cy); if (G.multi[idx] <= 0) G.g[idx] = L.USED;
      } else if (what === 'vest' || what === 'rhythm' || what === 'compass') {
        G.g[idx] = L.USED; SND.play('power');
        G.powers.push({ x: cx, y: cy - 6, vy: -200, rise: 0.35, got: false, ty: cy - T * 0.7, kind: what });
      } else if (what === 'heart') {
        G.g[idx] = L.USED; SND.play('power');
        G.hearts.push({ x: cx, y: cy - 6, vy: -200, rise: 0.35, got: false, ty: cy - T / 2 });
      } else { G.g[idx] = L.USED; popBead(cx, cy); }
      knockAbove(tx, ty);
    } else if (v === L.BRICK) {
      G.g[idx] = L.E; SND.play('brick'); G.shake = 0.12;
      for (let i = 0; i < 4; i++) part({ x: tx * T + (i % 2 ? 34 : 14), y: ty * T + (i < 2 ? 14 : 34), vx: (i % 2 ? 1 : -1) * (120 + Math.random() * 80), vy: -380 - (i < 2 ? 160 : 0), g: 1800, life: 1.1, size: 12, color: '#C9744A', kind: 'frag', rot: Math.random() * 6 });
      knockAbove(tx, ty);
    } else if (solid(v)) { SND.play('bump'); }
  }
  function popBead(x, y) { addBeads(1); SND.play('bead'); part({ x, y: y - 10, vy: -520, g: 1500, life: 0.55, kind: 'bead' }); }
  function knockAbove(tx, ty) {
    for (const e of G.enemies) {
      if (!e.alive || e.kind === 'fly') continue;
      if (Math.abs(e.y - ty * T) < 6 && Math.abs(e.x - (tx * T + T / 2)) < T * 0.8) killEnemy(e, true);
    }
    for (const b of G.beads) if (!b.got && Math.abs(b.x - (tx * T + T / 2)) < T / 2 && b.y < ty * T && b.y > ty * T - T) { b.got = true; popBead(b.x, b.y); }
  }
  // hit-stop: freeze the simulation for a few frames on an impact (one shared deadline, real time)
  let stopUntil = 0;
  function hitStop(sec) { stopUntil = Math.max(stopUntil, performance.now() + sec * 1000); }
  function killEnemy(e, flip) {
    e.alive = false; e.die = 0.45; e.sq = 1; e.flip = !!flip; SND.play('stomp'); hitStop(0.045);
    for (let i = 0; i < 8; i++) part({ x: e.x + (Math.random() - 0.5) * 30, y: e.y - 16, vx: (Math.random() - 0.5) * 140, vy: -Math.random() * 120, life: 0.6, size: 8 + Math.random() * 6, color: 'rgba(210,216,226,.9)', kind: 'puff' });
  }

  /* Each city's ground creature has its own gait: sets the drawing pose (hop, lean, roll, stretch)
     and returns a speed multiplier that keeps the average pace close to the plain walk. */
  function gait(e, dt) {
    const k = ART.skinOf().bug || 'bug', t = e.ph;
    e.hop = 0; e.lean = 0; e.roll = 0; e.sx = 1; e.sy = 1; e.look = 0;
    const cyc = (per, off) => ((t + (off || 0)) % per) / per;
    const ahead = () => { const dx = (G.p.x + P.w / 2 - e.x) * e.dir; return dx > 0 && dx < 300 && Math.abs(G.p.y + P.h - e.y) < 70; };
    switch (k) {
      case 'gerbil': { // quick little hops in bursts, then sits up and sniffs
        const f = cyc(1.8);
        if (f < 0.5) { e.hop = Math.abs(Math.sin(t * 15)) * 7; e.lean = 0.06; return 1.8; }
        e.sy = 1.05 + Math.sin(t * 20) * 0.02; return 0;
      }
      case 'jerboa': case 'frog': case 'monkey': { // hop in arcs, travelling only while in the air
        const per = k === 'jerboa' ? 0.8 : k === 'frog' ? 1 : 0.62, air = k === 'frog' ? 0.5 : 0.6, h = k === 'jerboa' ? 30 : k === 'frog' ? 22 : 16;
        const f = cyc(per);
        if (f < air) { e.landed = false; const a = f / air; e.hop = Math.sin(a * Math.PI) * h; e.lean = (a - 0.5) * 0.5; e.sy = 1.08; e.sx = 0.94; return 1.1 / air; }
        const l = (f - air) / (1 - air); e.sy = 1 - Math.sin(l * Math.PI) * 0.16; e.sx = 1 + Math.sin(l * Math.PI) * 0.12;
        if (!e.landed) { e.landed = true; dust(e.x, e.y, 2); }
        return 0;
      }
      case 'hedgehog': { // walks, then curls into a ball and rolls fast
        const f = cyc(5);
        if (f > 0.66) { e.ang = (e.ang || 0) + e.dir * e.vx * 2.3 * dt / 13; e.roll = e.ang || 0.001; return 2.3; }
        e.ang = 0; e.lean = Math.sin(t * 9) * 0.04; return 0.75;
      }
      case 'lizard': { // darts, freezes and bobs its head
        const f = cyc(1.5);
        if (f < 0.28) { e.lean = 0.06; e.sx = 1.06; return 2.6; }
        e.sy = 1 + Math.max(0, Math.sin(t * 14)) * 0.05; return 0;
      }
      case 'hyrax': { // scurries, stops and looks back over its shoulder
        const f = cyc(2.2);
        if (f < 0.55) { e.hop = Math.abs(Math.sin(t * 16)) * 3; e.lean = 0.05; return 1.6; }
        if (f > 0.68 && f < 0.88) e.look = 1;
        e.sy = 1 + Math.sin(t * 5) * 0.02; return 0;
      }
      case 'warthog': { // trots; charges when the hero is in front of it
        if (ahead()) { e.hop = Math.abs(Math.sin(t * 20)) * 4; e.lean = 0.12; if (Math.random() < dt * 14) dust(e.x - e.dir * 18, e.y, 1, -e.dir); return 2.3; }
        e.hop = Math.abs(Math.sin(t * 10)) * 3; return 0.85;
      }
      case 'babycroc': { // waddles side to side; snaps its jaw at the hero
        e.lean = Math.sin(t * 7) * 0.07;
        if (ahead()) { e.sx = 1 + Math.abs(Math.sin(t * 14)) * 0.1; return 1.35; }
        return 0.8;
      }
      case 'robot': { // stiff mechanical steps
        const on = Math.sin(t * 7) > 0; e.lean = on ? 0.04 : -0.03; e.hop = on ? 2 : 0; return on ? 1.7 : 0.2;
      }
      case 'scorpion': { // crawls, then stops and rears up
        const f = cyc(3.2);
        if (f > 0.78) { e.sy = 1.1; e.lean = -0.08 + Math.sin(t * 18) * 0.03; return 0; }
        e.lean = Math.sin(t * 6) * 0.03; return 1.25;
      }
      case 'seacrab': e.lean = Math.sin(t * 22) * 0.07; e.hop = Math.abs(Math.sin(t * 22)) * 2; return 1.15;
      case 'scarab': e.lean = Math.sin(t * 5) * 0.09; return 0.75;
      default: e.hop = 0; return 1;
    }
  }

  /* ============================================================ bosses (1.4)
     A boss guards the shard after the gate. It attacks, then is dizzy for a moment: stomp it
     while it is dizzy. After `need` stomps it turns calm and friendly, and the shard appears.
     While the fight is on, mist walls keep the hero inside the arena. */
  const BOSS = {
    baboon: { need: 3, w: 74, h: 100 },
    bscarab: { need: 3, w: 100, h: 78 },
    croc: { need: 3, w: 176, h: 64 },
    hog: { need: 3, w: 110, h: 92 },
    mking: { need: 4, w: 132, h: 120 },
    hking: { need: 3, w: 130, h: 104 },
    haboob: { need: 4, w: 110, h: 150 }
  };
  function makeBoss(e, x, y) {
    return { kind: e.kind, d: BOSS[e.kind], x, y, gy: y, x0: e.x0 * T, x1: e.x1 * T, pool: e.pool ? [e.pool[0] * T, (e.pool[1] + 1) * T] : null,
      hits: 0, st: 'wait', t: 0, dir: -1, flash: 0, started: false, calm: false, proj: [], n: 0, vx: 0, vy: 0, rot: 0, sit: 0, wall: 0 };
  }
  function bossStomp(b, dt, bx0, by0, bw, bh, canStomp, harmless) {
    const p = G.p;
    if (!(p.x + P.w > bx0 + 6 && p.x < bx0 + bw - 6 && p.y + P.h > by0 + 6 && p.y < by0 + bh)) return;
    const prevBot = p.y + P.h - p.vy * dt;
    if (p.vy > 0 && prevBot <= by0 + 24) {
      p.vy = -P.stompVHold; p.y = by0 - P.h; p.jumpHeld = inp('jump'); p.onGround = false;
      if (canStomp) bossHit(b); else { SND.play('bump'); b.flash = 0.12; }
    } else if (!canStomp && !harmless) hurt(b.x);
  }
  function bossHit(b) {
    b.hits++; b.flash = 0.35; G.shake = 0.35; SND.play('stomp'); hitStop(0.07); sparkle(b.x, b.y - b.d.h, 16, '#FFE58A');
    if (b.hits >= b.d.need) {
      b.calm = true; b.st = 'calm'; b.t = 0; b.proj = []; b.y = b.gy;
      SND.play('win'); toast('calm_' + b.kind); G.shake = 0.6; hitStop(0.12);
      for (const e of G.enemies) if (e.alive && Math.abs(e.x - b.x) < 900) killEnemy(e);
      if (G.shard) { G.shard.lock = false; sparkle(G.shard.x, G.shard.y, 30, '#9FFFF5'); }
      if (b.kind === 'mking' || b.kind === 'haboob') G.fog = Math.max(0, G.fog - 0.5);
    } else { toast('bossHit', b.d.need - b.hits); b.st = 'recover'; b.t = 0.7; }
  }
  function updateBoss(b, dt, pcx) {
    const p = G.p, SY = lvl.GR * T;
    G.bossWind = 0;
    b.flash = Math.max(0, b.flash - dt);
    for (const q of b.proj) q.t += dt;
    if (b.calm) { b.t += dt; return; }
    if (!b.started) {
      if (pcx > b.x0 + 2.5 * T && pcx < b.x1) { b.started = true; b.st = 'intro'; b.t = 1.2; toast('boss_' + b.kind); SND.play('drum'); G.shake = 0.3; }
      else return;
    }
    // the hero respawned outside the arena: wait there until they come back
    if (pcx < b.x0 - T || pcx > b.x1 + T) { b.started = false; b.proj = []; b.st = 'wait'; b.y = b.gy; return; }
    // mist walls
    if (p.x < b.x0 + 2) { p.x = b.x0 + 2; p.vx = Math.max(0, p.vx); }
    if (p.x + P.w > b.x1 - 2) { p.x = b.x1 - 2 - P.w; p.vx = Math.min(0, p.vx); }
    b.wall = Math.min(1, b.wall + dt * 2);
    b.t -= dt;
    const L0 = b.x0 + 70, L1 = b.x1 - 70;
    const face = () => { b.dir = Math.sign(pcx - b.x) || b.dir; };
    const D = b.d;
    if (b.kind === 'baboon') {
      // swings along the top of the arena throwing mangoes, then drops down to rest
      const hang = SY - 175;
      if (b.st === 'intro' || b.st === 'swing') {
        if (b.st === 'intro' && b.t > 0) { b.y += (hang - b.y) * Math.min(1, dt * 4); return; }
        if (b.st === 'intro') { b.st = 'swing'; b.n = 0; b.t = 1.1; }
        b.y += (hang - b.y) * Math.min(1, dt * 4);
        b.x += b.dir * (110 + b.hits * 30) * dt; if (b.x < L0) b.dir = 1; if (b.x > L1) b.dir = -1;
        if (b.t <= 0) {
          const tx = pcx + p.vx * 0.5, fl = 1.0, vx = (tx - b.x) / fl, vy = (SY - 20 - (b.y - 60)) / fl - 0.5 * 1500 * fl;
          b.proj.push({ k: 'mango', x: b.x, y: b.y - 60, vx, vy, g: 1500, t: 0, r: 14 }); SND.play('shoot');
          b.n++; b.t = Math.max(0.7, 1.15 - b.hits * 0.15);
          if (b.n >= 3) { b.st = 'drop'; b.vy = 0; }
        }
      } else if (b.st === 'drop') {
        b.vy += 1800 * dt; b.y += b.vy * dt;
        if (b.y >= SY) { b.y = SY; b.st = 'dizzy'; b.t = 2.4; G.shake = 0.3; dust(b.x, SY, 8); SND.play('thud'); }
      } else if (b.st === 'dizzy') { if (b.t <= 0) { b.st = 'swing'; b.n = 0; b.t = 1; } }
      else if (b.st === 'recover') { b.y += (hang - b.y) * Math.min(1, dt * 3); if (b.t <= 0) { b.st = 'swing'; b.n = 0; b.t = 0.8; } }
      const top = b.y - D.h;
      bossStomp(b, dt, b.x - D.w / 2, top, D.w, D.h, b.st === 'dizzy', b.st === 'recover');
    } else if (b.kind === 'bscarab') {
      // pushes a big sand ball at the hero; the ball breaks on the wall and the scarab tumbles over
      if (b.st === 'intro') { face(); if (b.t <= 0) { b.st = 'push'; } return; }
      if (b.st === 'push') {
        const v = 150 + b.hits * 45; b.x += b.dir * v * dt; b.rot += b.dir * v * dt / 34;
        const bx = b.x + b.dir * 66;
        if (bx < b.x0 + 34 || bx > b.x1 - 34) {
          b.st = 'dizzy'; b.t = 2.3; G.shake = 0.4; SND.play('brick');
          for (let i = 0; i < 14; i++) part({ x: bx, y: SY - 34, vx: (Math.random() - 0.5) * 420, vy: -150 - Math.random() * 300, g: 1500, life: 0.8, size: 8, color: '#D9B37A', kind: 'frag', rot: Math.random() * 6 });
        }
        // the ball rolls into the hero
        const p2x = p.x + P.w / 2, p2y = p.y + P.h / 2;
        if (Math.hypot(p2x - bx, p2y - (SY - 31)) < 30 + 18) hurt(bx);
      } else if (b.st === 'dizzy') { if (b.t <= 0) { b.st = 'turn'; b.t = 0.9; } }
      else if (b.st === 'recover') { if (b.t <= 0) { b.st = 'turn'; b.t = 0.6; } }
      else if (b.st === 'turn') { face(); if (b.t <= 0) b.st = 'push'; }
      bossStomp(b, dt, b.x - D.w / 2, b.y - D.h, D.w, D.h, b.st === 'dizzy', b.st !== 'push');
    } else if (b.kind === 'croc') {
      // swims in the pool under the hero, leaps at them on the shore and lands dizzy on the sand
      const P0 = b.pool[0] + 70, P1 = b.pool[1] - 70;
      if (b.st === 'intro') { b.y = SY + 10; b.x = (P0 + P1) / 2; if (b.t <= 0) { b.st = 'swim'; b.t = 1.6; } return; }
      if (b.st === 'swim') {
        b.y = SY + 10; face();
        const tx = Math.max(P0, Math.min(P1, pcx)); b.x += Math.sign(tx - b.x) * Math.min(Math.abs(tx - b.x), (140 + b.hits * 40) * dt);
        if (b.t <= 0) {
          const land = Math.max(b.x0 + 90, Math.min(b.x1 - 90, pcx));
          const onShore = land < b.pool[0] - 40 || land > b.pool[1] + 40;
          const to = onShore ? land : (pcx < (b.pool[0] + b.pool[1]) / 2 ? b.pool[0] - 110 : b.pool[1] + 110);
          const fl = 1.05; b.vx = (to - b.x) / fl; b.vy = -0.5 * 1500 * fl; b.dir = Math.sign(b.vx) || b.dir;
          b.st = 'leap'; splash(b.x, SY + 4); SND.play('splash');
        }
      } else if (b.st === 'leap') {
        b.vy += 1500 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.vy > 0 && b.y >= SY && (b.x < b.pool[0] - 20 || b.x > b.pool[1] + 20)) { b.y = SY; b.st = 'dizzy'; b.t = 2.4; G.shake = 0.35; dust(b.x, SY, 8); SND.play('thud'); }
        else if (b.vy > 0 && b.y >= SY + 10) { b.y = SY + 10; b.st = 'swim'; b.t = 1.4; splash(b.x, SY + 4); }
      } else if (b.st === 'dizzy' || b.st === 'recover') {
        if (b.t <= 0) { // slide back into the pool
          const to = (b.pool[0] + b.pool[1]) / 2, fl = 0.8; b.vx = (to - b.x) / fl; b.vy = -0.5 * 1500 * fl * 0.6; b.st = 'leap'; b.dir = Math.sign(b.vx) || b.dir;
        }
      }
      const h = b.st === 'swim' ? 26 : D.h;
      bossStomp(b, dt, b.x - D.w / 2, b.y - h, D.w, h, b.st === 'dizzy', b.st === 'recover');
    } else if (b.kind === 'hog') {
      // paws the ground, charges across the arena and crashes into the mist wall
      if (b.st === 'intro') { face(); if (b.t <= 0) { b.st = 'paw'; b.t = 1; } return; }
      if (b.st === 'paw') { face(); if (Math.random() < dt * 10) dust(b.x - b.dir * 30, SY, 1, -b.dir); if (b.t <= 0) { b.st = 'charge'; SND.play('dash'); } }
      else if (b.st === 'charge') {
        b.x += b.dir * (360 + b.hits * 60) * dt; if (Math.random() < dt * 20) dust(b.x - b.dir * 40, SY, 1, -b.dir);
        if (b.x < b.x0 + 60 || b.x > b.x1 - 60) { b.x = Math.max(b.x0 + 60, Math.min(b.x1 - 60, b.x)); b.st = 'dizzy'; b.t = 2.3; G.shake = 0.5; SND.play('thud'); sparkle(b.x + b.dir * 40, SY - 60, 10); }
      } else if (b.st === 'dizzy' || b.st === 'recover') { if (b.t <= 0) { b.st = 'paw'; b.t = Math.max(0.5, 1 - b.hits * 0.2); } }
      bossStomp(b, dt, b.x - D.w / 2, b.y - D.h, D.w, D.h, b.st === 'dizzy', b.st === 'recover' || b.st === 'paw');
    } else if (b.kind === 'mking') {
      // floats high throwing boulders (a shadow shows where), calls mist imps, then sinks low, tired
      const high = SY - 230, low = SY - 4;
      if (b.st === 'intro') { b.y += (high - b.y) * Math.min(1, dt * 2); if (b.t <= 0) { b.st = 'float'; b.n = 0; b.t = 1.4; } return; }
      if (b.st === 'float') {
        b.y += (high + Math.sin(G.clock * 1.6) * 16 - b.y) * Math.min(1, dt * 3);
        b.x += b.dir * (90 + b.hits * 25) * dt; if (b.x < L0 + 40) b.dir = 1; if (b.x > L1 - 40) b.dir = -1;
        if (b.t <= 0) {
          b.n++; b.t = Math.max(0.8, 1.5 - b.hits * 0.18);
          if (b.n % 4 === 0 && G.enemies.filter(e => e.alive && e.kind === 'mist').length < 3) {
            G.enemies.push({ kind: 'mist', x: b.x, y: SY, vx: 60, dir: Math.sign(pcx - b.x) || 1, alive: true, sq: 0, die: 0, w: 36, h: 34, ph: 0 }); SND.play('bubble');
          } else { b.proj.push({ k: 'rock', x: Math.max(b.x0 + 40, Math.min(b.x1 - 40, pcx + p.vx * 0.4)), y: b.y - 140, vx: 0, vy: 0, g: 0, t: 0, r: 20, wait: 0.7 }); b.lift = 0.6; }
          if (b.n >= 7) { b.st = 'sink'; }
        }
        b.lift = Math.max(0, (b.lift || 0) - dt);
      } else if (b.st === 'sink') { b.y += (low - b.y) * Math.min(1, dt * 3); if (Math.abs(b.y - low) < 6) { b.st = 'dizzy'; b.t = 2.6; SND.play('thud'); } }
      else if (b.st === 'dizzy' || b.st === 'recover') { if (b.t <= 0) { b.st = 'float'; b.n = 0; b.t = 1; } }
      const top = b.y - (b.st === 'dizzy' || b.st === 'recover' ? D.h * 0.7 : D.h);
      bossStomp(b, dt, b.x - D.w / 2, top, D.w, b.y - top, b.st === 'dizzy', b.st === 'recover' || b.st === 'sink');
    } else if (b.kind === 'hking') {
      // lurks in his pool, rises to spit water, then belly-flops onto the bank (a wave runs both ways) and lies there dizzy
      const P0 = b.pool[0] + 50, P1 = b.pool[1] - 50;
      if (b.st === 'intro') { b.y = SY + 30; b.x = (P0 + P1) / 2; if (b.t <= 0) { b.st = 'lurk'; b.t = 1.5; } return; }
      if (b.st === 'lurk') {
        b.y = SY + 30; face();
        const tx = Math.max(P0, Math.min(P1, pcx)); b.x += Math.sign(tx - b.x) * Math.min(Math.abs(tx - b.x), (120 + b.hits * 35) * dt);
        if (Math.random() < dt * 6) part({ x: b.x + (Math.random() - 0.5) * 60, y: SY + 4, vy: -40, life: 0.5, size: 4, color: 'rgba(225,245,255,.9)', kind: 'dot' });
        if (b.t <= 0) { b.st = 'rise'; b.t = 0.7; b.n = 0; splash(b.x, SY + 4); SND.play('splash'); }
      } else if (b.st === 'rise') {
        b.y += (SY + 26 - b.y) * Math.min(1, dt * 6); face();
        if (b.t <= 0) {
          if (b.n < 3) {
            const tx = pcx + p.vx * 0.3, fl = 0.95, vx = (tx - b.x) / fl, vy = (SY - 20 - (b.y - 110)) / fl - 0.5 * 1500 * fl;
            b.proj.push({ k: 'water', x: b.x + b.dir * 30, y: b.y - 110, vx, vy, g: 1500, t: 0, r: 13 }); SND.play('shoot');
            b.n++; b.t = Math.max(0.5, 0.75 - b.hits * 0.1); b.lift = 0.3;
          } else { // the belly flop onto the bank nearer the hero
            const land = pcx < (b.pool[0] + b.pool[1]) / 2 ? Math.max(b.x0 + 90, Math.min(b.pool[0] - 80, pcx)) : Math.min(b.x1 - 90, Math.max(b.pool[1] + 80, pcx));
            const fl = 0.95; b.vx = (land - b.x) / fl; b.vy = -0.5 * 1500 * fl; b.dir = Math.sign(b.vx) || b.dir; b.st = 'leap'; splash(b.x, SY + 4); SND.play('jump');
          }
        }
        b.lift = Math.max(0, (b.lift || 0) - dt);
      } else if (b.st === 'leap') {
        b.vy += 1500 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        const onBank = b.x < b.pool[0] - 30 || b.x > b.pool[1] + 30;
        if (b.vy > 0 && b.y >= SY && onBank) {
          b.y = SY; b.st = 'dizzy'; b.t = 2.4; G.shake = 0.45; dust(b.x, SY, 10); SND.play('thud');
          for (const d of [-1, 1]) b.proj.push({ k: 'wave', x: b.x + d * 60, y: SY - 12, vx: d * (300 + b.hits * 40), vy: 0, t: 0, r: 14 });
        } else if (b.vy > 0 && b.y >= SY + 26) { b.y = SY + 26; b.st = 'lurk'; b.t = 1.4; splash(b.x, SY + 4); SND.play('splash'); }
      } else if (b.st === 'dizzy' || b.st === 'recover') {
        if (b.t <= 0) { const to = (b.pool[0] + b.pool[1]) / 2, fl = 0.8; b.vx = (to - b.x) / fl; b.vy = -0.5 * 1500 * fl * 0.6; b.st = 'leap'; b.dir = Math.sign(b.vx) || b.dir; }
      }
      if (b.st !== 'lurk') {
        const h = b.st === 'rise' ? D.h * 0.8 : D.h;
        bossStomp(b, dt, b.x - D.w / 2, Math.min(b.y, SY) - h, D.w, h, b.st === 'dizzy', b.st === 'recover');
      }
    } else if (b.kind === 'haboob') {
      // a dust devil: drifts across the arena throwing sand fists (low ones to jump, high ones to stay under),
      // then blows a gust that pushes the hero away, and sinks down tired
      if (b.st === 'intro') { face(); if (b.t <= 0) { b.st = 'drift'; b.n = 0; b.t = 1.2; } return; }
      if (b.st === 'drift') {
        b.x += b.dir * (80 + b.hits * 22) * dt; if (b.x < L0 + 30) b.dir = 1; if (b.x > L1 - 30) b.dir = -1;
        if (Math.random() < dt * 12) part({ x: b.x + (Math.random() - 0.5) * 70, y: SY - 6, vx: (Math.random() - 0.5) * 160, vy: -60 - Math.random() * 80, life: 0.6, size: 6, color: 'rgba(222,190,140,.85)', kind: 'puff' });
        if (b.t <= 0) {
          b.n++; b.t = Math.max(0.85, 1.35 - b.hits * 0.12);
          if (b.n >= 5) { b.st = 'gust'; b.t = 2.2; SND.play('dash'); face(); }
          else {
            const d = Math.sign(pcx - b.x) || 1, high = b.n % 3 === 2;
            b.dir = d; b.lift = 0.35;
            b.proj.push({ k: 'fist', x: b.x + d * 70, y: high ? SY - 112 : SY - 30, vx: d * (330 + b.hits * 30), vy: 0, t: 0, r: 20 }); SND.play('shoot');
          }
        }
        b.lift = Math.max(0, (b.lift || 0) - dt);
      } else if (b.st === 'gust') {
        G.bossWind = (Math.sign(pcx - b.x) || 1) * 300;
        if (Math.random() < dt * 30) part({ x: b.x + (Math.random() - 0.5) * 400, y: SY - 20 - Math.random() * 160, vx: G.bossWind * 1.4, vy: (Math.random() - 0.5) * 40, life: 0.6, size: 5, color: 'rgba(222,190,140,.8)', kind: 'puff' });
        if (b.t <= 0) { b.st = 'tired'; b.t = 2.6; SND.play('thud'); }
      } else if (b.st === 'tired' || b.st === 'recover') { if (b.t <= 0) { b.st = 'drift'; b.n = 0; b.t = 1; } }
      const low = b.st === 'tired' || b.st === 'recover', top = b.y - D.h * (low ? 0.62 : 1);
      bossStomp(b, dt, b.x - D.w / 2, top, D.w, b.y - top, b.st === 'tired', b.st === 'recover');
    }
    // projectiles: mangoes fly in an arc and splat; boulders wait (shadow), then fall
    for (const q of b.proj) {
      if (q.k === 'wave' || q.k === 'fist') { // run along the arena until they reach the mist wall
        q.x += q.vx * dt;
        if (Math.hypot(p.x + P.w / 2 - q.x, p.y + P.h / 2 - q.y) < q.r + 20) { hurt(q.x); q.dead = true; }
        if (q.x < b.x0 + 10 || q.x > b.x1 - 10) { q.dead = true; dust(q.x, SY, 4); }
        continue;
      }
      if (q.wait > 0) { q.wait -= dt; if (q.wait <= 0) q.vy = 200; continue; }
      q.vy += (q.g || 2200) * dt; q.x += q.vx * dt; q.y += q.vy * dt;
      if (Math.hypot(p.x + P.w / 2 - q.x, p.y + P.h / 2 - q.y) < q.r + 18) { hurt(q.x); q.dead = true; }
      if (q.y >= SY - q.r * 0.6) {
        q.dead = true;
        if (q.k === 'rock') { G.shake = 0.25; SND.play('thud'); for (let i = 0; i < 6; i++) part({ x: q.x, y: SY - 10, vx: (Math.random() - 0.5) * 300, vy: -200 - Math.random() * 200, g: 1600, life: 0.6, size: 7, color: '#8E8379', kind: 'frag', rot: Math.random() * 6 }); }
        else for (let i = 0; i < 6; i++) part({ x: q.x, y: SY - 6, vx: (Math.random() - 0.5) * 240, vy: -120 - Math.random() * 150, g: 1400, life: 0.5, size: 6, color: q.k === 'water' ? 'rgba(190,235,255,.95)' : '#FFB02E', kind: 'dot' });
      }
    }
    b.proj = b.proj.filter(q => !q.dead);
  }
  function drawBoss(b, time) {
    const SY = lvl.GR * T, I = ART.IMG;
    // mist walls while the fight is on
    if (b.started && !b.calm && b.wall > 0) {
      for (const wx of [b.x0, b.x1]) {
        const g = ctx.createLinearGradient(wx - 40, 0, wx + 40, 0);
        g.addColorStop(0, 'rgba(210,216,228,0)'); g.addColorStop(0.5, `rgba(210,216,228,${0.75 * b.wall})`); g.addColorStop(1, 'rgba(210,216,228,0)');
        ctx.fillStyle = g; ctx.fillRect(wx - 40, SY - 9 * T, 80, 9 * T);
      }
    }
    for (const q of b.proj) {
      if (q.k === 'rock') {
        if (q.wait > 0 || q.vy > 0) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#2A1B10'; ART.ell(ctx, q.x, SY - 2, 26 * (q.wait > 0 ? 1 - q.wait * 0.5 : 1), 6); ctx.fill(); ctx.restore(); }
        if (q.wait <= 0) ART.spr(ctx, 'fallrock', q.x, q.y + 20, 1.1, false, q.t * 4);
      } else if (q.k === 'water' || q.k === 'wave') {
        const big = q.k === 'wave';
        ctx.save(); ctx.fillStyle = 'rgba(150,215,245,.9)'; ctx.strokeStyle = '#2E7FB0'; ctx.lineWidth = 2.5;
        if (big) { ctx.beginPath(); ctx.moveTo(q.x - 24, q.y + 12); ctx.quadraticCurveTo(q.x - 6 * Math.sign(q.vx), q.y - 26, q.x + 20 * Math.sign(q.vx), q.y - 6); ctx.quadraticCurveTo(q.x + 10 * Math.sign(q.vx), q.y + 4, q.x + 24, q.y + 12); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        else { ART.circ(ctx, q.x, q.y, q.r); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ART.circ(ctx, q.x - 4, q.y - 4, 4); ctx.fill(); }
        ctx.restore();
      } else if (q.k === 'fist') {
        ctx.save(); ctx.globalAlpha = 0.9;
        for (let i = 0; i < 4; i++) { ctx.fillStyle = `rgba(222,190,140,${0.7 - i * 0.15})`; ART.circ(ctx, q.x - Math.sign(q.vx) * i * 14, q.y + Math.sin(q.t * 20 + i) * 3, q.r - i * 3); ctx.fill(); }
        ctx.strokeStyle = '#8A6A40'; ctx.lineWidth = 2; ART.circ(ctx, q.x, q.y, q.r); ctx.stroke(); ctx.restore();
      } else ART.spr(ctx, 'mango', q.x, q.y, 1, q.vx < 0, q.t * 9);
    }
    const k = b.kind, flip = b.dir < 0, st = b.st;
    if (b.flash > 0) ctx.filter = 'brightness(1.7)';
    let n, y = b.y, rot = 0, sx = 1, sy = 1;
    const dizzy = st === 'dizzy' || st === 'recover';
    if (k === 'baboon') n = b.calm ? 'baboon_calm' : dizzy ? 'baboon_dizzy' : st === 'drop' ? 'baboon_dizzy' : 'baboon_atk';
    else if (k === 'bscarab') n = b.calm ? 'bscarab_calm' : dizzy ? 'bscarab_dizzy' : 'bscarab_atk';
    else if (k === 'croc') n = b.calm ? 'croc_calm' : dizzy ? 'croc_dizzy' : st === 'leap' ? 'croc_leap' : 'croc_swim';
    else if (k === 'hog') n = b.calm ? 'hog_calm' : dizzy ? 'hog_dizzy' : 'hog_charge';
    else if (k === 'hking') n = b.calm ? 'hking_calm' : dizzy ? 'hking_dizzy' : st === 'lurk' || st === 'intro' ? null : 'hking_atk';
    else if (k === 'haboob') n = b.calm ? 'haboob_calm' : (st === 'tired' || st === 'recover' || b.flash > 0) ? 'haboob_hit' : 'haboob_atk';
    else n = b.calm ? 'mking_calm' : (dizzy || st === 'sink' || b.flash > 0) ? 'mking_hit' : 'mking_atk';
    if (k === 'hking' && !n) { // only his eyes and ears above the water
      ART.spr(ctx, 'hippo_sink', b.x, SY + 18 + Math.sin(time * 3) * 2, 1.35, b.dir < 0); ctx.filter = 'none'; return;
    }
    if (k === 'hking') {
      if (b.calm) y = SY + 6; else if (st === 'rise') y = SY + 40; else if (dizzy) y = b.y + 14;
      if (st === 'leap') rot = Math.atan2(b.vy, Math.abs(b.vx) + 1) * 0.4 * (flip ? -1 : 1);
      if (st === 'rise' && b.lift > 0) sy = 1 + b.lift * 0.2;
    }
    if (k === 'haboob') { // drawn around its centre; the attack picture reaches out with a fist on one side
      const low = st === 'tired' || st === 'recover';
      y = b.y - 78 + (low ? 26 : Math.sin(time * 4) * 6) - (b.calm ? 40 + Math.sin(time * 2) * 8 : 0);
      rot = b.calm ? 0 : Math.sin(time * 9) * 0.04;
      if (low) { sx = 1.05; sy = 0.8; }
      ART.spr(ctx, n, b.x + (n === 'haboob_atk' ? b.dir * 38 : 0), y, 1, n === 'haboob_atk' ? flip : false, rot, sx, sy * (b.lift > 0 ? 1.05 : 1));
      ctx.filter = 'none'; return;
    }
    if (b.calm) y += Math.sin(time * 2) * (k === 'mking' ? 8 : 0) - (k === 'mking' ? 140 : 0);
    if (k === 'baboon' && !b.calm && !dizzy && st !== 'drop') rot = Math.sin(time * 3) * 0.06;
    if (k === 'hog' && st === 'paw') { sy = 1 + Math.sin(time * 18) * 0.03; }
    if (k === 'hog' && st === 'charge') y -= Math.abs(Math.sin(time * 18)) * 5;
    if (k === 'croc' && st === 'swim') { y += Math.sin(time * 3) * 3; }
    if (k === 'croc' && st === 'leap') rot = Math.atan2(b.vy, Math.abs(b.vx) + 1) * 0.5 * (flip ? -1 : 1);
    if (dizzy) rot = Math.sin(time * 6) * 0.05;
    if (k === 'mking' && !b.calm && b.lift > 0) sy = 1 + b.lift * 0.08;
    ART.spr(ctx, n, b.x, y, 1, flip, rot, sx, sy);
    // the scarab's ball turns in front of it (drawn over the ball in the picture)
    if (k === 'bscarab' && !b.calm && !dizzy && I.sandball) ART.spr(ctx, 'sandball', b.x + b.dir * 47, b.y - 31, 0.97, false, b.rot);
    ctx.filter = 'none';
  }
  // boss name and a pip for each stomp still needed, at the top of the screen
  function drawBossBar(b) {
    if (!b.started || b.calm) return;
    const W = cv.width, s = Math.min(scale, 1.6), n = b.d.need, w = 330 * s, h = 38 * s, x = (W - w) / 2, y = cv.height - h - 14 * s;
    ctx.fillStyle = 'rgba(19,41,75,.85)'; ART.rr(ctx, x, y, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = '#C9A24B'; ctx.lineWidth = 2.5 * s; ctx.stroke();
    ctx.fillStyle = '#FFE7A8'; ctx.font = `bold ${18 * s}px Baloo, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const pipsW = n * 22 * s;
    ctx.fillText(I18N.t('boss.' + b.kind), W / 2 - pipsW / 2 - 4 * s, y + h / 2 + 1);
    const tw = ctx.measureText(I18N.t('boss.' + b.kind)).width;
    for (let i = 0; i < n; i++) {
      ART.circ(ctx, W / 2 - pipsW / 2 + tw / 2 + 14 * s + i * 22 * s, y + h / 2, 7.5 * s);
      ctx.fillStyle = i < n - b.hits ? '#FF6B5A' : 'rgba(255,255,255,.3)'; ctx.fill();
    }
  }


  function hurt(fromX) {
    const p = G.p;
    if (p.inv > 0 || G.won || p.rhythm > 0) return;
    if (p.vest) { // the vest takes the hit instead of a heart
      p.vest = false; p.inv = 1.4; SND.play('shield'); toast('vestLost'); updateHud(true);
      sparkle(p.x + P.w / 2, p.y + P.h / 2, 16, '#FFD54A');
      const d = Math.sign(p.x + P.w / 2 - fromX) || -p.dir; p.vx = d * 220; p.vy = -360; p.onGround = false; p.boat = null; p.zip = null;
      return;
    }
    p.zip = null;
    p.hearts--; SND.play('hurt'); G.shake = 0.25; hitStop(0.06);
    updateHud();
    if (p.hearts <= 0) { loseLife(); return; }
    p.inv = 1.6; p.hurtT = 0.35;
    const d = Math.sign(p.x + P.w / 2 - fromX) || -p.dir;
    p.vx = d * 260; p.vy = -420; p.onGround = false; p.boat = null;
  }
  function loseLife() {
    G.lives--;
    updateHud();
    if (G.lives < 0) { gameOver(); return; }
    G.fade = 1;
    const p = newPlayer(G.respawn.x, G.respawn.y);
    p.inv = 2;
    p.hasShard = G.p.hasShard;
    G.p = p; G.camX = Math.max(0, p.x - viewW * 0.35);
    updateHud(true);
  }
  function fallInWater(pit) {
    const p = G.p;
    if (pit) { SND.play('hurt'); } else { splash(p.x + P.w / 2, lvl.GR * T + 4); SND.play('splash'); }
    p.hearts--;
    if (p.hearts <= 0) { loseLife(); return; }
    toast(pit ? 'pit' : 'fall');
    p.x = p.safe.x - P.w / 2; p.y = p.safe.y - P.h; p.vx = p.vy = 0; p.inv = 1.6; p.boat = null;
    G.fade = 0.6; updateHud();
  }

  // a cracked stone shatters when the hero dashes into it
  function crack(tx, ty) {
    if (tileAt(tx, ty) !== CRACK) return;
    G.g[tx + ty * lvl.W] = L.E; SND.play('brick'); G.shake = 0.2;
    for (let i = 0; i < 6; i++) part({ x: tx * T + 8 + (i % 3) * 16, y: ty * T + (i < 3 ? 12 : 34), vx: (Math.random() - 0.3) * 320 * G.p.dir, vy: -300 - Math.random() * 260, g: 1800, life: 1.1, size: 11, color: '#A89A86', kind: 'frag', rot: Math.random() * 6 });
  }
  function moveX(p, dx) {
    p.x += dx;
    const top = Math.floor((p.y + 1) / T), bot = Math.floor((p.y + P.h - 1) / T);
    if (dx > 0) {
      const tx = Math.floor((p.x + P.w) / T);
      if (p === G.p && p.dashT > 0) for (let ty = top; ty <= bot; ty++) crack(tx, ty);
      for (let ty = top; ty <= bot; ty++) if (solid(tileAt(tx, ty))) { if (p === G.p && tileAt(tx, ty) === CRACK && !G.crackToast) { G.crackToast = true; toast('crackHint'); } p.x = tx * T - P.w - 0.01; p.vx = 0; break; }
    } else if (dx < 0) {
      const tx = Math.floor(p.x / T);
      if (p === G.p && p.dashT > 0) for (let ty = top; ty <= bot; ty++) crack(tx, ty);
      for (let ty = top; ty <= bot; ty++) if (solid(tileAt(tx, ty))) { p.x = (tx + 1) * T + 0.01; p.vx = 0; break; }
    }
    if (p.x > lvl.W * T - P.w) p.x = lvl.W * T - P.w;
  }
  function moveY(p, dy) {
    const prevBot = p.y + P.h;
    p.y += dy;
    const l = Math.floor((p.x + 2) / T), r = Math.floor((p.x + P.w - 2) / T);
    if (dy > 0) {
      const ty = Math.floor((p.y + P.h) / T);
      for (let tx = l; tx <= r; tx++) {
        const v = tileAt(tx, ty);
        if (solid(v) || (oneWay(v) && prevBot <= ty * T + 0.5)) { p.y = ty * T - P.h; p.vy = 0; return true; }
      }
      // boats
      for (const b of G.boats) {
        if (b.solid === false) continue; // a faded mirage or a drowned tide stone
        if (prevBot <= b.y + 1 + Math.max(0, -b.dy) && p.y + P.h >= b.y && p.x + P.w > b.x && p.x < b.x + b.w) {
          p.y = b.y - P.h; p.vy = 0;
          if (p.boat !== b && b.kind === 'drum') { p.boat = b; onDrum(b); return false; }
          if (b.kind === 'spring') { // cotton bale: hold Jump for the big bounce
            p.vy = inp('jump') ? -1240 : -900; p.onGround = false; p.boat = null; p.jumpHeld = false; p.airDash = true;
            b.sq = 1; SND.play('jump'); dust(p.x + P.w / 2, b.y, 4); return false;
          }
          if (b.kind === 'clam' && b.open) { // the open clam springs you up through the water
            p.vy = -1300; p.leapT = 0.7; p.onGround = false; p.boat = null; p.jumpHeld = false; p.airDash = true;
            b.sq = 1; SND.play('jump'); for (let i = 0; i < 6; i++) part({ x: b.x + b.w / 2 + (Math.random() - 0.5) * 30, y: b.y, vy: -120 - Math.random() * 80, vx: (Math.random() - 0.5) * 60, life: 0.8, size: 4, kind: 'bubble' }); return false;
          }
          p.boat = b; return true;
        }
      }
    } else if (dy < 0) {
      const ty = Math.floor(p.y / T);
      let hit = null, best = 1e9;
      for (let tx = l; tx <= r; tx++) {
        if (solid(tileAt(tx, ty))) { const d = Math.abs(tx * T + T / 2 - (p.x + P.w / 2)); if (d < best) { best = d; hit = tx; } }
      }
      // corner correction: clipping a ceiling edge by a few pixels slides the hero past it instead of bonking
      if (hit != null && p === G.p && l !== r) {
        const lb = solid(tileAt(l, ty)), rb = solid(tileAt(r, ty)), C = 11;
        if (lb && !rb && (l + 1) * T - (p.x + 2) <= C && !solid(tileAt(r, ty + 1)) && !solid(tileAt(r, ty))) { p.x = (l + 1) * T - 2 + 0.01; hit = null; }
        else if (rb && !lb && (p.x + P.w - 2) - r * T <= C && !solid(tileAt(l, ty))) { p.x = r * T - P.w + 2 - 0.01; hit = null; }
      }
      if (hit != null) { p.y = (ty + 1) * T; p.vy = 0; hitHead(hit, ty); }
    }
    return false;
  }
  function standingOn(p) {
    const ty = Math.floor((p.y + P.h + 1) / T);
    const l = Math.floor((p.x + 2) / T), r = Math.floor((p.x + P.w - 2) / T);
    for (let tx = l; tx <= r; tx++) { const v = tileAt(tx, ty); if (solid(v) || (oneWay(v) && Math.abs(p.y + P.h - ty * T) < 1)) return true; }
    return false;
  }
  function solidUnder(x, y) { const v = tileAt(Math.floor(x / T), Math.floor(y / T)); return solid(v) || oneWay(v); }

  // boats glide along their water span, fabrics swing like pendulums, drums stay put
  function movePlat(b, dt) {
    if (b.kind === 'crusher') {
      // waits up, shakes, slams down, rests, winds back up; a pressed plate keeps it up
      b.dx = 0; const oy = b.y;
      if (b.st === 'up') { if (G.plateT <= 0) b.t += dt; if (b.t >= b.per) { b.st = 'shake'; b.t = 0; } }
      else if (b.st === 'shake') { b.t += dt; if (b.t > 0.45) { b.st = 'fall'; b.vy = 0; } }
      else if (b.st === 'fall') {
        b.vy += 3000 * dt; b.y = Math.min(b.yd, b.y + b.vy * dt);
        if (b.y >= b.yd) { b.st = 'down'; b.t = 0; if (Math.abs(b.x + b.w / 2 - (G.camX + viewW / 2)) < viewW) { SND.play('thud'); G.shake = Math.max(G.shake, 0.2); dust(b.x + b.w / 2, b.yd + b.h, 6); } }
      } else if (b.st === 'down') { b.t += dt; if (b.t > 0.9) b.st = 'rise'; }
      else if (b.st === 'rise') { b.y = Math.max(b.y0, b.y - 110 * dt); if (b.y <= b.y0) { b.st = 'up'; b.t = 0; } }
      b.dy = b.y - oy;
    } else if (b.kind === 'hippo') {
      // up (a platform) → yawns → sinks → under for a while → surfaces again
      b.dx = 0; b.dy = 0; b.t += dt;
      const seq = [['up', b.up], ['yawn', 0.9], ['sink', 0.45], ['gone', 1.5], ['rise', 0.45]];
      const cur = seq.find(q => q[0] === b.st) || seq[0];
      if (b.t >= cur[1]) { b.t = 0; b.st = seq[(seq.indexOf(cur) + 1) % seq.length][0]; if (b.st === 'rise' || b.st === 'sink') { if (Math.abs(b.x - G.camX - viewW / 2) < viewW) SND.play('splash'); } }
      b.k = b.st === 'sink' ? b.t / 0.45 : b.st === 'rise' ? 1 - b.t / 0.45 : b.st === 'gone' ? 1 : 0;
      b.solid = b.st === 'up' || b.st === 'yawn';
    } else if (b.kind === 'giraffe') {
      // grazes (head down), lifts its head up high, waits, bends down again
      b.t += dt;
      const seq = { down: ['lift', 1.7], lift: ['top', 1.0], top: ['lower', 2.0], lower: ['down', 1.0] }, d = seq[b.st];
      if (b.t >= d[1]) { b.t = 0; b.st = d[0]; }
      const k = b.st === 'down' ? 0 : b.st === 'top' ? 1 : b.st === 'lift' ? b.t : 1 - b.t, e = k * k * (3 - 2 * k);
      b.k = e;
      const nx = b.gx + 36 + (-8 - 36) * e, ny = b.gy - 80 + (-205 + 80) * e;
      b.dx = nx - b.x; b.dy = ny - b.y; b.x = nx; b.y = ny;
    } else if (b.kind === 'clam') {
      b.dx = 0; b.dy = 0; b.t += dt; b.sq = Math.max(0, b.sq - dt * 4);
      const was = b.open; b.open = (b.t % b.per) < b.per * 0.55;
      if (b.open !== was && Math.abs(b.x - G.camX - viewW / 2) < viewW * 0.7) SND.play(b.open ? 'bubble' : 'bump');
    } else if (b.kind === 'plank') {
      b.dx = 0;
      if (b.falling) {
        b.vy += 1800 * dt; b.dy = b.vy * dt; b.y += b.dy;
        if (b.y > lvl.H * T + 60) { b.respawn -= dt; if (b.respawn <= 0) { b.y = b.y0; b.t = 0; b.falling = false; b.vy = 0; b.dy = 0; } }
        return;
      }
      if (b.t > 0) { b.t += dt; if (b.t > 0.5) { b.falling = true; b.vy = 0; b.respawn = 2.4; SND.play('thud'); } }
      b.d += ((G.p && G.p.boat === b ? 5 : 0) - b.d) * Math.min(1, dt * 8);
      const ny = b.y0 + b.d + Math.sin(G.clock * 2 + b.x * 0.05) * 1.5;
      b.dy = ny - b.y; b.y = ny;
    } else if (b.kind === 'boat' || b.kind === 'manta') {
      const nx = Math.min(b.x1, Math.max(b.x0, b.x + b.vx * dt));
      b.dx = nx - b.x; b.x = nx;
      if (b.x <= b.x0 || b.x >= b.x1) b.vx *= -1;
    } else if (b.kind === 'crumble') {
      // shakes once stepped on, then drops; comes back a little later
      b.dx = 0; b.dy = 0;
      if (b.falling) {
        b.vy += 1800 * dt; b.dy = b.vy * dt; b.y += b.dy;
        if (b.y > lvl.H * T + 60) { b.respawn -= dt; if (b.respawn <= 0) { b.y = b.y0; b.t = 0; b.falling = false; b.vy = 0; } }
      } else if (b.t > 0) { b.t += dt; if (b.t > 0.55) { b.falling = true; b.vy = 0; b.respawn = 2.2; } }
    } else if (b.kind === 'cart') {
      // runs end to end and waits a moment at each stop so you can step on or off
      b.dx = 0; b.dy = 0;
      if (b.wait > 0) { b.wait -= dt; return; }
      const nx = Math.min(b.x1, Math.max(b.x0, b.x + b.vx * dt));
      b.dx = nx - b.x; b.x = nx;
      if (b.x <= b.x0 || b.x >= b.x1) { b.vx *= -1; b.wait = 1.3; }
    } else if (b.kind === 'mirage' && b.vanish) {
      // stays until stepped on, then shimmers away and comes back a little later
      b.dx = 0; b.dy = 0;
      if (b.t > 0) b.t += dt;
      b.a = b.t <= 0 ? 1 : b.t < 0.5 ? 1 : b.t < 0.75 ? 1 - (b.t - 0.5) / 0.25 : b.t < 2.6 ? 0 : Math.min(1, (b.t - 2.6) / 0.3);
      b.warn = b.t > 0 && b.t < 0.5;
      if (b.t > 2.9) b.t = 0;
      b.solid = b.a > 0.6;
    } else if (b.kind === 'mirage') {
      // visible ~60% of the cycle, then shimmers away; a short warning flicker before it goes
      const k = ((G.clock + b.ph) % b.per) / b.per;
      b.a = k < 0.55 ? 1 : k < 0.65 ? 1 - (k - 0.55) / 0.1 : k < 0.9 ? 0 : (k - 0.9) / 0.1;
      b.warn = k > 0.43 && k < 0.55;
      b.solid = b.a > 0.6; b.dx = 0; b.dy = 0;
    } else if (b.kind === 'lift') {
      const k = (1 - Math.cos((G.clock + b.ph) / b.per * 6.283)) / 2, ny = b.y0 + (b.y1 - b.y0) * k;
      b.dx = 0; b.dy = ny - b.y; b.y = ny;
    } else if (b.kind === 'wheel') {
      const a = b.a0 + G.clock * b.W.sp, nx = b.W.x + Math.cos(a) * b.W.r - b.w / 2, ny = b.W.y + Math.sin(a) * b.W.r;
      b.dx = nx - b.x; b.dy = ny - b.y; b.x = nx; b.y = ny;
    } else if (b.kind === 'raft') {
      // sinks under the rider, slowly floats back when left alone; a gentle bob either way
      const ridden = G.p && G.p.boat === b;
      b.d = ridden ? b.d + b.sink * dt : Math.max(0, b.d - 16 * dt);
      const ny = b.y0 + b.d + Math.sin(G.clock * 2.2 + b.x) * 1.5;
      b.dx = 0; b.dy = ny - b.y; b.y = ny;
    } else if (b.kind === 'belt') {
      b.dx = b.v * dt; b.dy = 0; b.ph += b.v * dt;
    } else if (b.kind === 'tide') {
      b.dx = 0; b.dy = 0; b.solid = !G.tide || b.y < G.tide.y - 6;
    } else if (b.kind === 'spring') {
      b.dx = 0; b.dy = 0; b.sq = Math.max(0, b.sq - dt * 4);
    } else if (b.kind === 'fabric') {
      const a = b.amp * Math.sin(G.clock * b.sp + b.ph);
      const nx = b.ax + Math.sin(a) * b.len - b.w / 2, ny = b.ay + Math.cos(a) * b.len;
      b.dx = nx - b.x; b.dy = ny - b.y; b.x = nx; b.y = ny;
    }
  }
  // landing on a drum in the arena: in time with the beat restores it, otherwise just a bounce
  function onDrum(d) {
    const p = G.p;
    const dr = G.drummer;
    p.vy = -640; p.onGround = false; p.boat = null; p.jumpHeld = inp('jump');
    if (d.done) { SND.play('thud'); return; }
    if (dr && !dr.calm && d.lit) {
      d.done = true; SND.play('drum'); toast('drum'); G.shake = 0.15; dr.flash = 0.25;
      sparkle(d.x + d.w / 2, d.y - 10, 18, '#FFD54A');
      if (G.drums.every(q => q.done)) { dr.calm = true; G.gateOpening = true; SND.play('win'); toast('drumsAll'); G.shake = 0.5; for (const e of G.enemies) if (e.alive && Math.abs(e.x - dr.x) < 800) killEnemy(e); }
    } else { SND.play('thud'); toast('drumMiss'); }
  }

  /* =============================================================== update */
  function update(dt) {
    G.clock += dt;
    const p = G.p;

    // the tide first (tide stones read it), then moving platforms so riders follow
    if (G.tide) { const a = G.clock / G.tide.per * 6.283; G.tide.y = G.tide.lo + (G.tide.hi - G.tide.lo) * (1 - Math.cos(a)) / 2; G.tide.rising = Math.sin(a) > 0; }
    for (const b of G.boats) movePlat(b, dt);

    // ---- player control
    const ctl = !G.won && p.hurtT <= 0;
    let ax = 0;
    if (ctl) { if (inp('left')) ax -= 1; if (inp('right')) ax += 1; }
    const axIn = ax; p.wallLock -= dt;
    if (p.wallLock > 0) ax = 0; // just kicked off a wall: keep flying away from it for a moment
    if (G.won) {
      const target = G.light.x - 110;
      ax = Math.abs(p.x + P.w / 2 - target) > 8 ? Math.sign(target - (p.x + P.w / 2)) : 0;
    }
    const running = ctl && inp('run');
    const boost = p.rhythm > 0 ? 1.22 : 1;
    // the sea (Port Sudan, with the Coral Mask): float, swim, breathe
    const pcx0 = p.x + P.w / 2, SY = lvl.GR * T;
    const seaOn = G.city.sea && save.abilities.dive;
    const waterAt = (x, y) => tileAt(Math.floor(x / T), Math.floor(y / T)) === L.WATER;
    const inSea = seaOn && waterAt(pcx0, SY + 12) && p.y + P.h > SY + 10;
    const midY = p.y + P.h * 0.55;
    const swim = inSea && midY > SY + 6 && waterAt(pcx0, midY);
    p.swim = swim; p.leapT -= dt;
    const maxV = G.won ? 200 : swim ? (running ? 310 : 230) * boost : (running ? P.run : P.walk) * boost;
    if (swim && !ax && p.dashT <= 0) p.vx *= Math.max(0, 1 - dt * 3);
    if (ax) {
      const acc = swim ? P.accA * 0.75 : p.onGround ? (Math.sign(p.vx) === -ax && Math.abs(p.vx) > 40 ? P.skidAcc : P.accG) : P.accA;
      p.vx += ax * acc * dt;
      if (Math.abs(p.vx) > maxV) p.vx = Math.sign(p.vx) * Math.max(maxV, Math.abs(p.vx) - P.fric * dt);
      p.dir = ax;
    } else if (p.onGround) {
      const f = P.fric * dt; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f;
    }

    // jump: buffer + coyote + variable height
    const jumpNow = ctl && inp('jump');
    const jumpEdge = jumpNow && !p.prevJump;
    if (inSea && jumpEdge && midY < SY + 40 && p.leapT <= 0) { // leap out of the water at the surface
      p.vy = -P.jumpV; p.leapT = 0.3; p.jumpHeld = true; p.onGround = false; SND.play('jump'); splash(pcx0, SY + 4);
    }
    if (swim && p.leapT <= 0) {
      if (jumpEdge) { p.vy = Math.min(p.vy, -330); SND.play('swim'); }
      const target = jumpNow ? (midY < SY + 22 ? 0 : -220) : 135;
      p.vy += (target - p.vy) * Math.min(1, dt * 4);
      p.prevJump = jumpNow; p.buf = 0; p.coyote = 0; p.jumpHeld = false;
    } else {
    if (jumpEdge) p.buf = P.buffer;
    p.prevJump = jumpNow;
    p.buf -= dt; p.coyote -= dt;
    if (p.buf > 0 && (p.onGround || p.coyote > 0)) {
      p.vy = -(Math.abs(p.vx) > 360 ? P.jumpVRun : P.jumpV) * (p.sink > 0 ? 1 - Math.min(0.25, p.sink / 120) : 1);
      p.onGround = false; p.coyote = 0; p.buf = 0; p.boat = null; p.jumpHeld = true;
      SND.play('jump'); dust(p.x + P.w / 2, p.y + P.h, 4);
    }
    if (!jumpNow) { if (p.jumpHeld && p.vy < -P.jumpCut) p.vy = -P.jumpCut; p.jumpHeld = false; }
    // apex hang: a touch less gravity near the top of a held jump makes the peak easy to read and steer
    const gEff = p.vy < 0 && p.jumpHeld ? P.gravHold * (p.vy > -240 ? 0.7 : 1) : P.grav;
    p.vy = Math.min(P.maxFall, p.vy + gEff * dt);
    }
    // Rock Gloves: hold toward a wall in the air to slide down it, press Jump to kick off upwards
    p.sliding = false;
    if (save.abilities.wall && !p.onGround && !swim && p.dashT <= 0 && !G.won) {
      const d = axIn;
      const wallAt = dd => {
        const tx = Math.floor((dd > 0 ? p.x + P.w + 2 : p.x - 2) / T);
        for (const yy of [p.y + 10, p.y + P.h / 2, p.y + P.h - 8]) { const v = tileAt(tx, Math.floor(yy / T)); if (solid(v) && v !== GATE) return true; }
        return false;
      };
      if (d && wallAt(d)) {
        p.wallT = 0.12; p.wallDir = d;
        if (p.vy > 150) { p.vy = 150; p.sliding = true; p.dustT -= dt; if (p.dustT < 0) { p.dustT = 0.08; dust(d > 0 ? p.x + P.w : p.x, p.y + P.h - 10, 1, -d); } }
        else if (p.vy > 0) p.sliding = true;
      }
    }
    p.wallT -= dt;
    if (save.abilities.wall && p.wallT > 0 && jumpEdge && !p.onGround && !swim && p.leapT <= 0) {
      p.vy = -P.jumpV * 0.95; p.vx = -p.wallDir * 430; p.dir = -p.wallDir; p.wallLock = 0.17; p.wallT = 0;
      p.jumpHeld = true; p.buf = 0; p.airDash = true; SND.play('jump');
      dust(p.wallDir > 0 ? p.x + P.w : p.x, p.y + P.h / 2, 5, -p.wallDir);
    }
    // water jets lift anyone standing in them
    for (const j of G.jets) j.live = !j.steam || ((G.clock + j.ph) % j.per) < j.on;
    for (const j of G.jets) if (j.live && pcx0 > j.x0 + 4 && pcx0 < j.x1 - 4 && p.y + P.h > j.top && p.y < j.bot) { p.vy = Math.max(-620, p.vy - 5200 * dt); p.onGround = false; p.boat = null; p.airDash = true; }
    // currents push the swimmer; a spout throws you up out of the sea
    let cvx = 0, cvy = 0;
    // El Obeid wind: gusts build up and die down; it pushes on the ground and in the air
    for (const w of G.winds) {
      const k = Math.sin((G.clock + w.ph) / w.per * 6.283);
      w.k += ((k > -0.2 ? Math.min(1, (k + 0.2) * 2) : 0) - w.k) * Math.min(1, dt * 3);
      if (pcx0 > w.x0 && pcx0 < w.x1 && p.y + P.h > w.y0 && p.y < w.y1 && !G.won) cvx += w.vx * w.k * (p.dashT > 0 ? 0.3 : 1);
    }
    if (G.bossWind && !G.won) cvx += G.bossWind * (p.dashT > 0 ? 0.3 : 1);
    if (inSea) {
      for (const c of G.currents) if (pcx0 > c.x0 && pcx0 < c.x1 && midY > c.y0 && midY < c.y1) { cvx += c.vx; cvy += c.vy; }
      for (const sp of G.spouts) if (pcx0 > sp.x0 && pcx0 < sp.x1) {
        if (midY < SY + 44 && p.leapT <= 0) { p.vy = -1150; p.leapT = 0.4; p.jumpHeld = false; splash(pcx0, SY + 4); SND.play('jump'); }
        else if (swim) cvy -= 380;
      }
    }

    // Wind Scarf: a short dash, once per jump in the air (and also on the ground)
    const dashNow = ctl && inp('dash') && save.abilities.dash;
    if (dashNow && !p.prevDash && p.dashCD <= 0 && (p.onGround || p.airDash)) {
      p.dashT = 0.2; p.dashCD = 0.42; if (!p.onGround) p.airDash = false;
      p.vx = p.dir * 820; p.vy = 0; p.boat = null; p.jumpHeld = false; SND.play('dash'); G.shake = 0.06;
      for (let i = 0; i < 6; i++) part({ x: p.x + P.w / 2 - p.dir * 10, y: p.y + 14 + i * 7, vx: -p.dir * (120 + Math.random() * 120), vy: (Math.random() - 0.5) * 40, life: 0.35, size: 5, color: 'rgba(170,230,255,.9)', kind: 'puff' });
    }
    p.prevDash = dashNow; p.dashCD -= dt;
    if (p.dashT > 0) {
      p.dashT -= dt; p.vy = 0; p.vx = p.dir * 820;
      p.ghostT = (p.ghostT || 0) - dt;
      if (p.ghostT <= 0) { p.ghostT = 0.04; p.ghosts.push({ x: p.x + P.w / 2, y: p.y + P.h + 1, dir: p.dir, a: 0.55 }); }
      if (p.dashT <= 0) p.vx = p.dir * Math.min(Math.abs(p.vx), P.run);
    }
    for (const g of p.ghosts) g.a -= dt * 2.4;
    p.ghosts = p.ghosts.filter(g => g.a > 0);
    // Rhythm power: timer, notes, music back to normal at the end
    if (p.rhythm > 0) {
      p.rhythm -= dt; p.noteT -= dt;
      if (p.noteT <= 0) { p.noteT = 0.12; part({ x: p.x + P.w / 2 + (Math.random() - 0.5) * 30, y: p.y + 10, vx: (Math.random() - 0.5) * 60, vy: -90, life: 0.8, size: 1, color: ['#FF6FB5', '#7FD0F0', '#FFD54A'][Math.floor(Math.random() * 3)], kind: 'note' }); }
      if (p.rhythm <= 0) { SND.tempo(1); updateHud(true); }
    }

    if (p.boat) { p.x += p.boat.dx; p.y += p.boat.dy; }
    // Ed Damazin zip-lines: jump up to the rope to grab it, slide down, Jump lets go
    p.zipCD = (p.zipCD || 0) - dt;
    if (!p.zip && !p.onGround && p.zipCD <= 0 && !swim && !G.won) {
      for (const z of G.zips) {
        if (pcx0 < z.x0 || pcx0 > z.x1 - 30) continue;
        const ry = z.y0 + (pcx0 - z.x0) / (z.x1 - z.x0) * (z.y1 - z.y0);
        if (Math.abs(p.y - ry) < 26) { p.zip = z; p.zipT = 0; p.zs = Math.max(160, Math.abs(p.vx) * 0.8); p.dashT = 0; p.boat = null; SND.play('bump'); break; }
      }
    }
    const wasGround = p.onGround, vyBefore = p.vy;
    let landed = false;
    if (p.zip) {
      const z = p.zip, len = Math.hypot(z.x1 - z.x0, z.y1 - z.y0), c = (z.x1 - z.x0) / len, sn = (z.y1 - z.y0) / len;
      p.zs = Math.min(520, p.zs + 1100 * sn * dt);
      const hx = Math.min(z.x1, pcx0 + p.zs * c * dt);
      p.x = hx - P.w / 2; p.y = z.y0 + (hx - z.x0) / (z.x1 - z.x0) * (z.y1 - z.y0) + 4;
      p.vx = p.zs * c; p.vy = 0; p.dir = Math.sign(c) || 1; p.onGround = false; p.coyote = 0; p.buf = 0;
      p.zipT += dt;
      if ((jumpEdge && p.zipT > 0.15) || hx >= z.x1 - 6) {
        p.zip = null; p.zipCD = 0.4; p.airDash = true;
        const jumped = hx < z.x1 - 6;
        p.vy = jumped ? -620 : p.zs * sn * 0.4; p.jumpHeld = jumped;
        if (jumped) SND.play('jump');
      }
    } else {
      // sub-step for fast motion
      const steps = Math.ceil(Math.max(Math.abs(p.vx), Math.abs(p.vy)) * dt / 20) || 1;
      for (let i = 0; i < steps; i++) {
        moveX(p, (p.vx + cvx) * dt / steps);
        if (moveY(p, (p.vy + cvy) * dt / steps)) landed = true;
      }
    }
    if (p.boat && (p.x + P.w < p.boat.x || p.x > p.boat.x + p.boat.w || p.y + P.h < p.boat.y - 2 || p.boat.solid === false)) p.boat = null;
    p.onGround = landed || (p.vy >= 0 && (standingOn(p) || (p.boat && Math.abs(p.y + P.h - p.boat.y) < 2)));
    if (p.zip) p.onGround = false;
    if (p.onGround) { p.coyote = P.coyote; p.jumpHeld = false; p.airDash = true; }
    if (p.boat && p.boat.kind === 'crumble' && !p.boat.t) { p.boat.t = 0.001; SND.play('thud'); }
    if (p.boat && p.boat.vanish && !p.boat.t) p.boat.t = 0.001;
    if (p.boat && p.boat.kind === 'plank' && p.boat.loose && !p.boat.t) { p.boat.t = 0.001; SND.play('bump'); }
    // Kerma pressure plates hold the crushers up for a while
    G.plateT -= dt;
    for (const pl of G.plates) {
      const on = p.onGround && Math.abs(p.x + P.w / 2 - pl.x) < 30 && Math.abs(p.y + P.h - pl.y) < 6;
      if (on) { if (G.plateT <= 0) { SND.play('valve'); if (!G.plateToast) { G.plateToast = true; toast('plate'); } } G.plateT = 3.5; pl.t = 3.5; }
      pl.t = (pl.t || 0) - dt; pl.on = pl.t > 0;
    }
    // crushers: under a falling one hurts; a resting one pushes you out to the side
    for (const b of G.boats) if (b.kind === 'crusher' && (b.st === 'fall' || b.st === 'down')) {
      if (p.x + P.w > b.x + 6 && p.x < b.x + b.w - 6 && p.y < b.y + b.h - 4 && p.y + P.h > b.y + 8) {
        if (b.st === 'fall') hurt(b.x + b.w / 2);
        if (G.p !== p) return;
        p.x = p.x + P.w / 2 < b.x + b.w / 2 ? b.x - P.w : b.x + b.w;
      }
    }
    // Meroe quicksand: standing in it pulls you down (faster when still); jumping gets you out
    let inQuick = false;
    if (p.onGround && !p.boat) { const fx = p.x + P.w / 2; for (const q of G.quicks) if (fx > q.x0 && fx < q.x1 && Math.abs(p.y + P.h - q.y) < 4) inQuick = true; }
    if (inQuick) {
      p.sink = (p.sink || 0) + dt * (Math.abs(p.vx) > 60 ? 15 : 34);
      p.vx = Math.max(-150, Math.min(150, p.vx));
      if (p.sink > 46) { p.sink = 0; toast('sunk'); hurt(p.x + P.w / 2 - p.dir * 30); if (G.p !== p) return; p.vy = -640; p.onGround = false; }
    } else p.sink = Math.max(0, (p.sink || 0) - dt * 160);
    if (p.onGround && !wasGround && vyBefore > 450) { p.squash = Math.min(1, vyBefore / 1100); dust(p.x + P.w / 2, p.y + P.h, 6); }
    if (p.x < 0) { p.x = 0; p.vx = Math.max(0, p.vx); }

    // remember a safe spot (static ground under both feet)
    if (p.onGround && !p.boat && solidUnder(p.x + 2, p.y + P.h + 2) && solidUnder(p.x + P.w - 2, p.y + P.h + 2)) {
      p.safeT += dt;
      if (p.safeT > 0.15) p.safe = { x: p.x + P.w / 2, y: p.y + P.h };
    } else p.safeT = 0;

    // air: the head under water uses it up; the surface and bubbles refill it
    if (seaOn) {
      const under = waterAt(p.x + P.w / 2, p.y + 10) && p.y + 10 > SY + 8;
      if (under) {
        G.air -= dt / 13; p.breathT -= dt;
        if (p.breathT <= 0) { p.breathT = 0.45 + Math.random() * 0.4; part({ x: p.x + P.w / 2 + p.dir * 10, y: p.y + 12, vy: -70, vx: (Math.random() - 0.5) * 20, life: 1.2, size: 3 + Math.random() * 3, kind: 'bubble' }); }
        if (G.air <= 0) {
          G.air = 0.4; toast('air');
          if (p.rhythm <= 0) { p.hearts--; SND.play('hurt'); G.shake = 0.2; updateHud(); p.inv = 1; if (p.hearts <= 0) { loseLife(); return; } }
        }
      } else G.air = Math.min(1, G.air + dt * 0.8);
    }

    // water
    if (p.y + P.h > lvl.GR * T + 14) {
      const v = tileAt(Math.floor((p.x + P.w / 2) / T), lvl.GR);
      if (v === L.WATER && !seaOn) { fallInWater(); return; }
      if (p.y > lvl.H * T) { fallInWater(true); return; }
    }

    // timers / anim
    p.inv -= dt; p.hurtT -= dt; p.squash = Math.max(0, p.squash - dt * 5);
    p.blinkT -= dt; if (p.blinkT < 0) { p.blink = !p.blink; p.blinkT = p.blink ? 0.12 : 2 + Math.random() * 3; }
    p.phase += Math.abs(p.vx) * dt * 0.052;
    if (p.onGround && Math.abs(p.vx) > 330) { p.dustT -= dt; if (p.dustT < 0) { p.dustT = 0.09; dust(p.x + P.w / 2 - p.dir * 10, p.y + P.h, 1, -p.dir); } }

    const pcx = p.x + P.w / 2, pcy = p.y + P.h / 2;
    const near = (x, y, r) => Math.abs(pcx - x) < r + P.w / 2 && Math.abs(pcy - y) < r + P.h / 2;

    // ---- companion: the fennec follows the hero once freed and collects bonus beads
    const bd = G.buddy;
    if (bd) {
      if (!bd.free) {
        if (near(bd.x, bd.y - 20, 22)) { bd.free = true; SND.play('token'); toast('buddy'); sparkle(bd.x, bd.y - 20, 22, '#FFE58A'); for (let i = 0; i < 10; i++) part({ x: bd.x + (Math.random() - 0.5) * 50, y: bd.y - 30, vx: (Math.random() - 0.5) * 160, vy: -Math.random() * 140, life: 0.7, size: 10, color: 'rgba(210,216,226,.9)', kind: 'puff' }); }
      } else {
        const tx = pcx - p.dir * 46, ty = p.onGround ? p.y + P.h : bd.y;
        const dx = tx - bd.x;
        bd.x += Math.sign(dx) * Math.min(Math.abs(dx), Math.max(60, Math.abs(dx) * 4.5) * dt);
        if (Math.abs(dx) > 4) bd.dir = Math.sign(dx);
        bd.moving = Math.abs(dx) > 10;
        if (Math.abs(dx) > 700) { bd.x = tx; bd.y = p.y + P.h; }
        bd.y += (ty - bd.y) * Math.min(1, dt * 8);
        // little hops while moving
        bd.hop += dt * (Math.abs(dx) > 10 ? 14 : 0);
        bd.oy = Math.abs(dx) > 10 ? -Math.abs(Math.sin(bd.hop)) * 4 : bd.oy * 0.8;
        if (!p.onGround && p.vy < 0 && Math.abs(bd.y - ty) < 4 && bd.oy > -2) bd.jumpT = 0.35;
        if (bd.jumpT > 0) { bd.jumpT -= dt; bd.oy = -Math.sin((0.35 - bd.jumpT) / 0.35 * Math.PI) * 26; }
        for (const b of G.beads) if (!b.got && Math.abs(b.x - bd.x) < 70 && Math.abs(b.y - (bd.y - 20)) < 80) { b.got = true; addBeads(2); SND.play('bead'); sparkle(b.x, b.y, 6, '#FFD36B'); }
      }
    }

    // ---- collectibles (each bead is worth double once the fennec travels with you)
    const beadVal = G.buddy && G.buddy.free ? 2 : 1;
    for (const b of G.beads) if (!b.got && near(b.x, b.y, 10)) { b.got = true; addBeads(beadVal); SND.play('bead'); sparkle(b.x, b.y, 4); }
    for (const k of G.tokens) if (!k.got && near(k.x, k.y, 16)) { k.got = true; G.tokenCount++; SND.play('token'); sparkle(k.x, k.y, 18, '#9FE9FF'); toast(G.city.tokenToast); }
    for (const w of G.powers) {
      if (w.got) continue;
      if (w.rise > 0) { w.rise -= dt; w.y += w.vy * dt; if (w.y < w.ty) w.y = w.ty; continue; }
      if (!near(w.x, w.y, 16)) continue;
      w.got = true; SND.play('power'); sparkle(w.x, w.y, 20, '#FFE58A');
      if (w.kind === 'scarf') { save.abilities.dash = true; persist(); toast('scarf'); showPads(); G.hintKey = '#'; }
      if (w.kind === 'vest') { p.vest = true; toast('vest'); }
      if (w.kind === 'rhythm') { p.rhythm = 9; SND.tempo(1.35); toast('rhythm'); }
      if (w.kind === 'compass') { G.compass = true; toast('compass'); }
      if (w.kind === 'mask') { save.abilities.dive = true; persist(); toast('mask'); }
      if (w.kind === 'gloves') { save.abilities.wall = true; persist(); toast('gloves'); }
      updateHud(true);
    }
    for (const c of G.chests) if (!c.open && Math.abs(c.x - (p.x + P.w / 2)) < 34 && Math.abs(c.y - (p.y + P.h)) < 40) {
      c.open = true; G.chestGot = true; SND.play('power'); sparkle(c.x, c.y - 24, 26, '#FFD36B'); toast('chest');
      for (let i = 0; i < 15; i++) setTimeout(() => { if (G.chests.includes(c)) popBead(c.x + (Math.random() - 0.5) * 30, c.y - 20); }, i * 60);
    }
    for (const s of G.stars) if (!s.got && near(s.x, s.y, 18)) { s.got = true; G.starGot = true; addBeads(50); SND.play('token'); sparkle(s.x, s.y, 24); toast('star'); }
    for (const h of G.hearts) {
      if (h.got) continue;
      if (h.rise > 0) { h.rise -= dt; h.y += h.vy * dt; if (h.y < h.ty) h.y = h.ty; }
      else if (near(h.x, h.y, 14)) {
        h.got = true; SND.play('power');
        if (p.hearts < G.heartsMax) { p.hearts++; toast('heart'); } else addBeads(10);
        sparkle(h.x, h.y, 12, '#FF8A80');
      }
    }
    if (G.shard && !G.shard.got && !G.shard.lock && near(G.shard.x, G.shard.y, 22)) { G.shard.got = true; p.hasShard = true; SND.play('power'); sparkle(G.shard.x, G.shard.y, 20, '#9FFFF5'); }

    // checkpoints
    for (const c of G.checks) if (!c.on && pcx > c.x - 10) { c.on = true; G.respawn = { x: c.x, y: c.y }; SND.play('check'); toast('checkpoint'); sparkle(c.x, c.y - 96, 12); }

    // signs → hint
    let hk = null;
    for (const s of G.signs) if (Math.abs(pcx - s.x) < T * 2.2) hk = s.hint;
    if (hk !== G.hintKey) {
      G.hintKey = hk;
      const el = $('hint');
      if (hk) { el.textContent = I18N.t('hints.' + hk); el.classList.remove('hidden'); } else el.classList.add('hidden');
    }

    // secret wall
    if (G.secret) {
      const inside = pcx > G.secret.x - 4 && pcx < G.secret.x + 5 * T && pcy > G.secret.y - T && pcy < G.secret.y + 2 * T;
      if (inside && !G.secretFound) { G.secretFound = true; SND.play('token'); toast('secret'); }
      if (G.secretFound) G.secretAlpha = Math.max(0.28, G.secretAlpha - dt * 2);
    }

    // valves
    for (const v of G.valves) {
      if (v.on) { v.spin = Math.min(1, v.spin + dt * 1.5); continue; }
      if (near(v.x, v.y - 24, 18)) {
        v.on = true; G.valvesOn++; SND.play('valve'); sparkle(v.x, v.y - 38, 12, '#9FE9FF');
        if (G.valvesOn >= G.valves.length) { if (G.guardian) G.guardian.calm = true; G.gateOpening = true; SND.play('win'); toast(G.city.all || 'valvesAll'); G.shake = 0.5; }
        else toast('valve');
      }
    }
    // beacons: touch to light; all four open the Coral Crab's shield
    for (const b of G.beacons) {
      if (b.on || !near(b.x, b.y - 40, 22)) continue;
      b.on = true; G.beaconsOn++; SND.play('check'); sparkle(b.x, b.y - 86, 16, '#FFF2B0');
      if (G.beaconsOn >= G.beacons.length) {
        SND.play('power'); G.shake = 0.3;
        if (G.crab) toast('beaconsAll'); else { G.gateOpening = true; SND.play('win'); toast(G.city.all); }
      } else toast(G.crab ? 'beacon' : 'fire', G.beaconsOn);
    }
    // vents breathe out big air bubbles; touching one refills your air
    for (const v of G.vents) {
      v.t -= dt;
      if (v.t <= 0 && Math.abs(v.x - pcx) < viewW) { v.t = 1.4; G.bubbles.push({ x: v.x, y: v.y - 22, r: 13, ph: Math.random() * 6 }); }
    }
    for (const b of G.bubbles) {
      b.ph += dt; b.y -= 75 * dt; b.x += Math.sin(b.ph * 3) * 20 * dt;
      if (!b.pop && near(b.x, b.y, b.r - 4)) { b.pop = true; if (G.air < 0.6) toast('bubble'); G.air = 1; SND.play('bubble'); sparkle(b.x, b.y, 6, '#CFF6FF'); }
      if (b.y < lvl.GR * T + 16) b.pop = true;
    }
    G.bubbles = G.bubbles.filter(b => !b.pop);
    // the Coral Crab: patrols its beach and charges; only its open shell can be stomped
    const cb = G.crab;
    G.shellToastT -= dt;
    if (cb) {
      cb.flash = Math.max(0, cb.flash - dt);
      if (G.beaconsOn >= G.beacons.length && G.beacons.length) cb.open = Math.min(1, cb.open + dt * 2);
      if (!cb.calm) {
        const active = pcx > cb.x0 - 400 && pcx < cb.x1 + 400;
        cb.stun -= dt; cb.cool -= dt;
        let sp = 0;
        if (cb.stun > 0) sp = 0;
        else if (cb.charge > 0) { cb.charge -= dt; sp = 250 + cb.hits * 40; }
        else {
          sp = 80 + cb.hits * 25;
          if (active && cb.cool <= 0 && Math.abs(pcx - cb.x) < 330 && Math.abs(p.y + P.h - cb.y) < 70) { cb.dir = Math.sign(pcx - cb.x) || 1; cb.charge = 0.85; cb.cool = 2.3; SND.play('thud'); }
        }
        cb.x += cb.dir * sp * dt;
        if (cb.x < cb.x0) { cb.x = cb.x0; cb.dir = 1; cb.charge = 0; } if (cb.x > cb.x1) { cb.x = cb.x1; cb.dir = -1; cb.charge = 0; }
        cb.moving = sp > 0;
        const cx0 = cb.x - 62, cy0 = cb.y - 84;
        if (active && p.x + P.w > cx0 + 8 && p.x < cx0 + 124 - 8 && p.y + P.h > cy0 + 8 && p.y < cb.y) {
          const prevBot = p.y + P.h - p.vy * dt;
          if (p.vy > 0 && prevBot <= cy0 + 24) {
            p.vy = -P.stompVHold; p.y = cy0 - P.h; p.jumpHeld = inp('jump');
            if (cb.open >= 1 && cb.stun <= 0) {
              cb.hits++; cb.flash = 0.3; cb.stun = 1.3; SND.play('stomp'); G.shake = 0.3; hitStop(0.07); sparkle(cb.x, cy0, 14, '#FFB08A');
              if (cb.hits >= 3) {
                cb.calm = true; G.gateOpening = true; SND.play('win'); toast('crabCalm'); G.shake = 0.5;
                for (const e of G.enemies) if (e.alive && Math.abs(e.x - cb.x) < 800) killEnemy(e);
              } else toast('crabHit', cb.hits);
            } else { SND.play('bump'); cb.flash = 0.15; if (G.shellToastT <= 0 && cb.open < 1) { toast('shell'); G.shellToastT = 3; } }
          } else hurt(cb.x);
        }
      } else { cb.leave += dt; cb.dir = 1; cb.moving = true; cb.x += 90 * dt; }
    }
    if (G.gateOpening && G.gateOpen < 1) {
      G.gateOpen = Math.min(1, G.gateOpen + dt * 0.6);
      if (G.gateOpen >= 1) for (let i = 0; i < G.gate.th; i++) G.g[G.gate.tx + (G.gate.ty + i) * lvl.W] = L.E;
      if (Math.random() < 0.5) dust(G.gate.x + T / 2 + (Math.random() - 0.5) * T, G.gate.y + G.gate.h, 1);
    }

    // ---- enemies
    for (const e of G.enemies) {
      e.ph += dt;
      if (!e.alive) { e.die -= dt; continue; }
      if (e.x < G.camX - 400 || e.x > G.camX + viewW + 400) continue; // sleep off-screen
      if (e.kind === 'urchin') { /* sits still on the seabed */ }
      else if (e.kind === 'jelly') { e.y = e.y0 + Math.sin(e.ph * 1.3) * e.range; if (ART.skinOf().jelly) { e.puff = (e.ph % 4) > 2.8; e.w = e.puff ? 46 : 34; } }
      else if (e.kind === 'fly') {
        const fk = e.own || ART.skinOf().fly;
        if (fk === 'bee') { // buzzes in a zigzag
          e.x = e.x0 + Math.sin(e.ph * 1.1) * e.range + Math.sin(e.ph * 7) * 10; e.dir = Math.cos(e.ph * 1.1) >= 0 ? 1 : -1;
          e.y = e.y0 + Math.sin(e.ph * 9) * 8; e.tilt = Math.sin(e.ph * 9) * 0.12;
        } else if (fk === 'bat') { // flutters unevenly
          const u = e.ph * 1.0 + Math.sin(e.ph * 3.1) * 0.5;
          e.x = e.x0 + Math.sin(u) * e.range; e.dir = Math.cos(u) >= 0 ? 1 : -1;
          e.y = e.y0 + Math.sin(e.ph * 4.3) * 16 + Math.sin(e.ph * 11) * 4; e.tilt = Math.sin(e.ph * 14) * 0.15;
        } else if (fk === 'hoopoe' || fk === 'falcon') { // dips and climbs in waves
          e.x = e.x0 + Math.sin(e.ph * 0.9) * e.range; e.dir = Math.cos(e.ph * 0.9) >= 0 ? 1 : -1;
          e.y = e.y0 + Math.abs(Math.sin(e.ph * 2.2)) * 26 - 10; e.tilt = Math.cos(e.ph * 2.2) * Math.sign(Math.sin(e.ph * 2.2)) * 0.18;
        } else if (fk === 'pelican' || fk === 'egret' || fk === 'eagle' || fk === 'gull') { // slow glide with long swoops
          e.x = e.x0 + Math.sin(e.ph * 0.6) * e.range; e.dir = Math.cos(e.ph * 0.6) >= 0 ? 1 : -1;
          e.y = e.y0 + Math.sin(e.ph * 1.2) * 22; e.tilt = Math.cos(e.ph * 1.2) * 0.16;
        } else if (fk === 'weaver') { // quick flutter in short darts
          const u = e.ph * 0.9 + Math.sin(e.ph * 2.4) * 0.35;
          e.x = e.x0 + Math.sin(u) * e.range; e.dir = Math.cos(u) >= 0 ? 1 : -1;
          e.y = e.y0 + Math.sin(e.ph * 6) * 7 + Math.sin(e.ph * 1.7) * 8; e.tilt = Math.sin(e.ph * 12) * 0.1;
        } else {
          e.x = e.x0 + Math.sin(e.ph * 0.9) * e.range; e.dir = Math.cos(e.ph * 0.9) >= 0 ? 1 : -1;
          e.y = e.y0 + Math.sin(e.ph * 3) * 10; e.tilt = 0;
        }
      } else {
        const nx = e.x + e.dir * e.vx * (e.kind === 'bug' ? gait(e, dt) : 1) * dt;
        const front = nx + e.dir * e.w / 2;
        const wall = solid(tileAt(Math.floor(front / T), Math.floor((e.y - 4) / T)));
        const floor = solidUnder(front, e.y + 4);
        if (wall || !floor) e.dir *= -1; else e.x = nx;
      }
      // contact with player (hoppers carry their hitbox up with them)
      const ex0 = e.x - e.w / 2, eyb = e.y - (e.hop || 0), ey0 = eyb - e.h;
      if (p.x + P.w > ex0 + 3 && p.x < ex0 + e.w - 3 && p.y + P.h > ey0 && p.y < eyb) {
        const prevBot = p.y + P.h - p.vy * dt;
        if (p.rhythm > 0 || p.dashT > 0 && e.kind !== 'bug' && e.kind !== 'urchin' && e.kind !== 'rock' && !e.puff) { killEnemy(e, true); addBeads(1); }
        else if (e.kind === 'rock' && e.hp > 1 && p.vy > 0 && prevBot <= ey0 + 14) { // the first stomp only cracks the stone
          e.hp--; e.flash = 0.2; SND.play('bump'); G.shake = 0.1; p.vy = -(inp('jump') ? P.stompVHold : P.stompV); p.jumpHeld = inp('jump'); p.y = ey0 - P.h;
          for (let i = 0; i < 5; i++) part({ x: e.x + (Math.random() - 0.5) * 30, y: ey0 + 6, vx: (Math.random() - 0.5) * 200, vy: -200 - Math.random() * 150, g: 1600, life: 0.7, size: 7, color: '#8E8379', kind: 'frag', rot: Math.random() * 6 });
        }
        else if (e.kind !== 'urchin' && !e.puff && p.vy > 0 && prevBot <= ey0 + 14) {
          killEnemy(e); p.vy = -(inp('jump') ? P.stompVHold : P.stompV); p.jumpHeld = inp('jump'); p.y = ey0 - P.h;
        } else hurt(e.x);
      }
    }
    for (const e of G.enemies) if (e.flash > 0) e.flash -= dt;
    G.enemies = G.enemies.filter(e => e.alive || e.die > 0);

    // ---- El Fasher barrels: roll along the ground, drop off ledges, break on walls; jump over or bounce on top
    for (const r of G.rollers) {
      if (Math.abs(r.x - (G.camX + viewW / 2)) > viewW * 1.2) continue;
      r.t += dt; if (r.t >= r.per) { r.t -= r.per; G.logs.push({ x: r.x, y: r.y, vx: r.v * r.dir, vy: 0, rot: 0 }); }
    }
    for (const l of G.logs) {
      l.x += l.vx * dt; l.rot += l.vx * dt / 20;
      if (solidUnder(l.x, l.y + 2) && l.vy >= 0) { l.vy = 0; l.y = Math.floor((l.y + 2) / T) * T; }
      else { l.vy = Math.min(1400, l.vy + 2600 * dt); const ny = l.y + l.vy * dt; if (solidUnder(l.x, ny)) { l.y = Math.floor(ny / T) * T; l.vy = 0; } else l.y = ny; }
      if (solid(tileAt(Math.floor((l.x + Math.sign(l.vx) * 20) / T), Math.floor((l.y - 20) / T)))) { l.dead = true; for (let i = 0; i < 6; i++) part({ x: l.x, y: l.y - 20, vx: (Math.random() - 0.5) * 240, vy: -150 - Math.random() * 200, g: 1600, life: 0.6, size: 7, color: '#8B5A2B', kind: 'frag', rot: Math.random() * 6 }); SND.play('thud'); continue; }
      if (l.y > lvl.H * T + 60 || Math.abs(l.x - p.x) > 1600) { l.dead = true; continue; }
      if (p.x + P.w > l.x - 18 && p.x < l.x + 18 && p.y + P.h > l.y - 40 && p.y < l.y - 2) {
        const prevBot = p.y + P.h - p.vy * dt;
        if (p.rhythm > 0) { l.dead = true; addBeads(1); }
        else if (p.vy > 0 && prevBot <= l.y - 26) { p.vy = -(inp('jump') ? P.stompVHold : P.stompV); p.jumpHeld = inp('jump'); p.y = l.y - 40 - P.h; SND.play('bump'); }
        else hurt(l.x);
      }
    }
    G.logs = G.logs.filter(l => !l.dead);

    // ---- Karima push blocks: lean on one for a moment to shove it a tile; it drops into gaps (and stops in water)
    if (G.pushes.length) {
      let pushing = null;
      if (p.onGround && axIn && !p.zip && ctl) {
        const tx = Math.floor((axIn > 0 ? p.x + P.w + 2 : p.x - 2) / T), ty = Math.floor((p.y + P.h - 6) / T);
        if (tileAt(tx, ty) === PUSH) pushing = G.pushes.find(k => k.tx === tx && k.ty === ty);
      }
      if (pushing && !pushing.ox && !pushing.oy) {
        p.pushT = (p.pushT || 0) + dt; p.pushing = true;
        if (p.pushT > 0.22) {
          p.pushT = 0;
          const k = pushing, nx = k.tx + axIn, dv = tileAt(nx, k.ty);
          if ((dv === L.E || dv === L.WATER) && tileAt(k.tx, k.ty - 1) !== PUSH && nx > 0 && nx < lvl.W - 1) {
            G.g[k.tx + k.ty * lvl.W] = k.under; k.under = dv; k.tx = nx; G.g[k.tx + k.ty * lvl.W] = PUSH; k.ox = -axIn * T;
            SND.play('thud'); dust(k.tx * T + T / 2 - axIn * T, (k.ty + 1) * T, 3, axIn);
          } else SND.play('bump');
        }
      } else { p.pushT = 0; p.pushing = false; }
      for (const k of G.pushes) {
        k.ox = Math.sign(k.ox) * Math.max(0, Math.abs(k.ox) - 260 * dt);
        k.oy = Math.sign(k.oy) * Math.max(0, Math.abs(k.oy) - 700 * dt);
        if (k.ox || k.oy || k.ty + 1 >= lvl.H || k.under === L.WATER) continue;
        const bv = tileAt(k.tx, k.ty + 1);
        if (bv === L.E || (bv === L.WATER && k.ty + 1 === lvl.GR)) {
          G.g[k.tx + k.ty * lvl.W] = k.under; k.ty++; k.under = bv; G.g[k.tx + k.ty * lvl.W] = PUSH; k.oy = -T;
          if (bv === L.WATER) { splash(k.tx * T + T / 2, lvl.GR * T + 4); SND.play('splash'); }
        }
      }
    }

    // ---- Kadugli rockfall: a shadow marks where a rock will land, aimed a little ahead of you
    for (const z of G.rockfalls) {
      if (pcx < z.x0 || pcx > z.x1 || G.won) { z.t = Math.min(z.t, z.per * 0.4); continue; }
      z.t += dt;
      if (z.t < z.per) continue;
      z.t = 0;
      const tx = Math.max(z.x0 + 20, Math.min(z.x1 - 20, pcx + p.vx * 1.1 + (Math.random() - 0.5) * 70));
      let gy = lvl.H * T;
      for (let r = 0; r < lvl.H; r++) { const v = tileAt(Math.floor(tx / T), r); if (solid(v) || oneWay(v) || v === L.WATER) { gy = r * T; break; } }
      G.rocks.push({ x: tx, gy, y: gy - 620, vy: 0, warn: 0.9, rot: Math.random() * 6 });
    }
    for (const r of G.rocks) {
      if (r.warn > 0) { r.warn -= dt; continue; }
      r.vy = Math.min(1500, r.vy + 2300 * dt); r.y += r.vy * dt; r.rot += dt * 4;
      if (p.x + P.w > r.x - 18 && p.x < r.x + 18 && p.y + P.h > r.y - 36 && p.y < r.y) { r.dead = true; hurt(r.x); }
      else if (r.y >= r.gy) r.dead = true;
      if (r.dead) { SND.play('thud'); G.shake = Math.max(G.shake, 0.08); for (let i = 0; i < 7; i++) part({ x: r.x, y: Math.min(r.y, r.gy) - 14, vx: (Math.random() - 0.5) * 260, vy: -120 - Math.random() * 220, g: 1600, life: 0.6, size: 6 + Math.random() * 4, color: '#7A6A5C', kind: 'frag', rot: Math.random() * 6 }); }
    }
    if (G.rocks.length) G.rocks = G.rocks.filter(r => !r.dead);

    // ---- runes and the Mountain Shade
    for (const r of G.runes) {
      if (r.on || !near(r.x, r.y - 28, 20)) continue;
      r.on = true; G.runesOn++; SND.play('valve'); sparkle(r.x, r.y - 30, 16, '#FFE07A');
      const sh = G.shade;
      if (sh) { sh.flash = 0.4; sh.stun = 1.6; const d = Math.sign(sh.x - pcx) || 1; sh.x += d * 220; sh.y += 120; }
      if (G.runesOn >= G.runes.length) { if (sh) sh.dead = true; G.gateOpening = true; SND.play('win'); toast(G.city.all || 'runesAll'); G.shake = 0.5; for (const e of G.enemies) if (e.alive && Math.abs(e.x - pcx) < 900) killEnemy(e); }
      else toast(sh ? 'rune' : G.city.prog || 'tablet', G.runesOn);
    }
    const sh = G.shade;
    if (sh) {
      sh.flash = Math.max(0, sh.flash - dt);
      sh.size += ((1.35 - G.runesOn * 0.18) - sh.size) * Math.min(1, dt * 3);
      if (!sh.active && pcx > sh.x0 + 40) { sh.active = true; SND.play('thud'); }
      if (sh.dead) { sh.fade = Math.max(0, sh.fade - dt * 0.7); sh.y -= 40 * dt; }
      else if (sh.active) {
        sh.stun -= dt;
        if (sh.stun <= 0) { // drifts toward the hero through rock, a bit slower than a climber
          const dx = pcx - sh.x, dy = pcy - sh.y, d = Math.hypot(dx, dy) || 1, sp = 70 + G.runesOn * 8;
          sh.x += dx / d * sp * dt; sh.y += dy / d * sp * dt;
        }
        if (Math.hypot(pcx - sh.x, pcy - sh.y) < 52 * sh.size) hurt(sh.x);
      }
    }

    // ---- guardian
    const gd = G.guardian;
    if (gd) {
      gd.flash = Math.max(0, gd.flash - dt);
      if (!gd.calm) {
        gd.x += gd.dir * gd.vx * dt;
        if (gd.x < gd.x0) { gd.x = gd.x0; gd.dir = 1; } if (gd.x > gd.x1) { gd.x = gd.x1; gd.dir = -1; }
        const gx0 = gd.x - gd.w / 2, gy0 = gd.y - gd.h;
        if (p.x + P.w > gx0 + 6 && p.x < gx0 + gd.w - 6 && p.y + P.h > gy0 + 6 && p.y < gd.y) {
          const prevBot = p.y + P.h - p.vy * dt;
          if (p.vy > 0 && prevBot <= gy0 + 18) { p.vy = -P.stompVHold; p.y = gy0 - P.h; gd.flash = 0.2; SND.play('bump'); G.shake = 0.15; }
          else hurt(gd.x);
        }
      }
    }

    // ---- the Mist Drummer: floats over the square, lights one drum per beat and drops little mists
    const dm = G.drummer;
    if (dm) {
      dm.flash = Math.max(0, dm.flash - dt);
      const active = !dm.calm && pcx > dm.x0 - 200;
      if (!dm.calm) {
        dm.x += dm.dir * 60 * dt; if (dm.x < dm.x0) { dm.x = dm.x0; dm.dir = 1; } if (dm.x > dm.x1) { dm.x = dm.x1; dm.dir = -1; }
        // beat: each drum glows in turn (skipping restored ones)
        dm.beat += dt;
        const left = G.drums.filter(d => !d.done);
        if (dm.beat > 1.15) { dm.beat = 0; dm.lit = (dm.lit + 1) % Math.max(1, left.length); if (active) SND.play('thud'); }
        G.drums.forEach(d => { d.lit = false; });
        if (left.length && dm.beat < 0.78) left[dm.lit % left.length].lit = true;
        if (active) {
          dm.spawnT -= dt;
          if (dm.spawnT <= 0 && G.enemies.filter(e => e.alive && e.kind === 'mist' && Math.abs(e.x - dm.x) < 700).length < 2) {
            dm.spawnT = 4.5;
            const ex = Math.max(dm.x0 + 40, Math.min(dm.x1 - 40, dm.x));
            G.enemies.push({ kind: 'mist', x: ex, y: lvl.GR * T, vx: 55, dir: pcx < ex ? -1 : 1, alive: true, sq: 0, die: 0, w: 36, h: 34, ph: 0 });
            for (let i = 0; i < 8; i++) part({ x: ex + (Math.random() - 0.5) * 40, y: lvl.GR * T - 20 - Math.random() * 30, vx: (Math.random() - 0.5) * 80, vy: -40, life: 0.6, size: 10, color: 'rgba(190,196,210,.9)', kind: 'puff' });
          }
          // touching the drummer hurts; landing on top just bounces
          const gx0 = dm.x - dm.w / 2, gy0 = dm.y - dm.h;
          if (p.x + P.w > gx0 + 10 && p.x < gx0 + dm.w - 10 && p.y + P.h > gy0 + 10 && p.y < dm.y) {
            const prevBot = p.y + P.h - p.vy * dt;
            if (p.vy > 0 && prevBot <= gy0 + 20) { p.vy = -P.stompVHold; p.y = gy0 - P.h; dm.flash = 0.2; SND.play('bump'); }
            else hurt(dm.x);
          }
        }
      } else { dm.leave += dt; dm.y -= dt * 30 * Math.min(1, dm.leave); G.drums.forEach(d => { d.lit = false; }); }
    }

    // ---- the boss of the level (1.4)
    if (G.boss) updateBoss(G.boss, dt, pcx);

    // ---- race finish line
    if (G.finish && !G.raceWon && pcx > G.finish.x) {
      G.raceWon = true; G.raceTime = G.clock; G.winT = 0; p.inv = 99; SND.play('win'); SND.music(false);
      sparkle(G.finish.x, G.finish.y - 160, 40, '#FFF2B0');
    }
    if (G.raceWon) {
      G.winT += dt;
      if (Math.random() < dt * 3) firework(G.finish.x + (Math.random() - 0.5) * 500, G.finish.y - 260 - Math.random() * 120);
      if (G.winT > 2.6 && state === 'play') raceDone();
    }
    // ---- lighthouse / win
    if (G.light && !G.won && p.hasShard && pcx > G.light.x - 300) { G.won = true; G.winT = 0; SND.music(false); }
    if (G.won) {
      G.winT += dt;
      if (G.winT > 1.0 && G.shard.fly < 1) G.shard.fly = Math.min(1, G.shard.fly + dt * 0.8);
      if (G.shard.fly >= 1 && !G.light.lit) { G.light.lit = true; SND.play('win'); G.shake = 0.3; sparkle(G.light.x, G.light.y - 260, 40, '#FFF2B0'); }
      if (G.light.lit) {
        G.fog = Math.max(0, G.fog - dt * 0.6);
        if (Math.random() < dt * 3) firework(G.light.x + (Math.random() - 0.5) * 600, G.light.y - 300 - Math.random() * 150);
      }
      if (G.winT > 6.5 && state === 'play') levelDone();
    }

    // ---- particles
    for (const q of G.parts) { q.t += dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.rot != null) q.rot += dt * 8; }
    G.parts = G.parts.filter(q => q.t < q.life);
    if (G.parts.length > 400) G.parts.splice(0, G.parts.length - 400);
    for (const k in G.bumps) { G.bumps[k] -= dt; if (G.bumps[k] <= 0) delete G.bumps[k]; }

    // ---- camera
    const lookTarget = p.dir * T * 2.4 * (Math.abs(p.vx) > 60 ? 1 : 0.4);
    G.look += (lookTarget - G.look) * (1 - Math.exp(-dt * 2.2));
    const tx = pcx + G.look - viewW * 0.45;
    G.camX += (tx - G.camX) * (1 - Math.exp(-dt * 7));
    G.camX = Math.max(0, Math.min(lvl.W * T - viewW, G.camX));
    // rest on the usual ground framing; follow the hero up when climbing and down when diving
    const rest = lvl.GR * T - SURF;
    const deep = p.y + P.h / 2 > lvl.GR * T + T * 1.2;
    let tyRaw = deep ? p.y + P.h / 2 - VIEW_H * 0.5 : Math.min(rest, p.y - VIEW_H * 0.3);
    if (G.won && G.light) tyRaw = Math.min(tyRaw, G.light.y - 390); // keep the lighthouse lamp in view for the finale
    const ty = Math.max(0, Math.min(lvl.H * T - VIEW_H, tyRaw));
    G.camY += (ty - G.camY) * (1 - Math.exp(-dt * 4));
    G.shake = Math.max(0, G.shake - dt);
    G.fade = Math.max(0, G.fade - dt * 1.8);
    updateHud();
  }

  function firework(x, y) {
    const cols = ['#FFD54A', '#7FD0F0', '#FF8A80', '#9FFFB0', '#FFFFFF'];
    const col = cols[Math.floor(Math.random() * cols.length)];
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28, s = 180 + Math.random() * 60; part({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 200, life: 1.1, size: 4, color: col, kind: 'star' }); }
  }

  /* ============================================================== render */
  let cloud = null;
  function cloudSprite() {
    const c2 = document.createElement('canvas'); const s = Math.min(scale, 1.5);
    c2.width = 220 * s; c2.height = 90 * s; const c = c2.getContext('2d'); c.scale(s, s);
    c.fillStyle = 'rgba(255,255,255,.92)';
    [[50, 60, 30], [90, 45, 38], [135, 55, 32], [170, 64, 24], [110, 68, 30]].forEach(a => { ART.circ(c, a[0], a[1], a[2]); c.fill(); });
    c.fillStyle = 'rgba(200,220,240,.5)'; c.fillRect(30, 70, 160, 18);
    return c2;
  }

  function drawScene(dt) {
    const W = cv.width, H = cv.height;
    // trauma shake: summed sines (no buzzing static), squared so small bumps stay gentle
    const tr = Math.min(1, G.shake * 1.6), sk = tr * tr * (REDUCED ? 4 : 11);
    const camX = G.camX + (sk ? sk * (Math.sin(time * 47) * 0.6 + Math.sin(time * 83) * 0.4) : 0);
    const camY = G.camY + (sk ? sk * (Math.sin(time * 59 + 1) * 0.6 + Math.sin(time * 97) * 0.4) : 0);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const bgi = ART.IMG['bg_' + G.cityLook];
    if (bgi) { // painted city backdrop, mirrored every other repeat so the seams match
      const sk = G.night ? ['#0B1638', '#2A3C74'] : G.city.sky;
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.3); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const bh = 430 * scale, bw = bgi.width * bh / bgi.height;
      const cy0 = lvl.GR * T - SURF, top = (lvl.GR * T - cy0 + (cy0 - camY) * 0.3 + 30) * scale - bh;
      const sx0 = camX * 0.22 * scale;
      let i = Math.floor(sx0 / bw), x = i * bw - sx0;
      for (; x < W; x += bw, i++) {
        if (i % 2) { ctx.save(); ctx.translate(Math.floor(x) + Math.ceil(bw), 0); ctx.scale(-1, 1); ctx.drawImage(bgi, 0, top, Math.ceil(bw) + 1, bh); ctx.restore(); }
        else ctx.drawImage(bgi, Math.floor(x), top, Math.ceil(bw) + 1, bh);
      }
    } else {
    // sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#5FB4EA'); sky.addColorStop(0.55, '#BDE3F5'); sky.addColorStop(1, '#FBE6C2');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const sx = W * 0.78 - camX * 0.02 * scale, sy = H * 0.2;
    const sun = ctx.createRadialGradient(sx, sy, 5, sx, sy, H * 0.35);
    sun.addColorStop(0, 'rgba(255,248,215,.95)'); sun.addColorStop(0.15, 'rgba(255,236,170,.6)'); sun.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);

    // clouds
    if (!cloud) cloud = cloudSprite();
    for (let i = 0; i < 5; i++) {
      const span = viewW + 400;
      let x = ((i * 523 + time * (8 + i * 3) - camX * 0.06) % span + span) % span - 220;
      ctx.drawImage(cloud, x * scale, (30 + (i % 3) * 45 - camY * 0.05) * scale, 220 * scale * (0.7 + (i % 2) * 0.4), 90 * scale * (0.7 + (i % 2) * 0.4));
    }
    // parallax layers
    const layer = (img, f, yOff) => {
      const lw = BG_W * scale;
      let x = -((camX * f * scale) % lw); if (x > 0) x -= lw;
      for (; x < W; x += lw) ctx.drawImage(img, Math.floor(x), Math.floor((yOff - camY * f * 0.6) * scale), Math.ceil(lw) + 1, VIEW_H * scale);
    };
    layer(bg.far, 0.12, 10);
    layer(bg.mid, 0.38, 40);
    }

    if (G.night && !G.city.sea) drawNightSky(W, H, camX);
    // world transform
    const ox = Math.round(-camX * scale), oy = Math.round(-camY * scale);
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    const x0 = Math.max(0, Math.floor(camX / T) - 1), x1 = Math.min(lvl.W - 1, Math.ceil((camX + viewW) / T) + 1);

    // water (behind tiles so pillar bases sit in it)
    drawWater(x0, x1);

    // tiles
    const tc = ART.tileCache;
    for (let y = 0; y < lvl.H; y++) for (let x = x0; x <= x1; x++) {
      const v = G.g[x + y * lvl.W];
      if (!v || v === L.WATER || v === GATE || v === PUSH) continue;
      const px = x * T, py = y * T;
      let img;
      if (v === L.GROUND) img = (y > 0 && G.g[x + (y - 1) * lvl.W] === L.GROUND) ? tc.fill : tc.top;
      else if (v === L.STONE) img = tc.stone;
      else if (v === L.BRICK) img = tc.brick;
      else if (v === L.BOX) img = tc.box;
      else if (v === L.USED) img = tc.used;
      else if (v === L.PALM) img = tc.palm;
      else if (v === L.BRIDGE) img = tc.bridge;
      else if (v === CRACK) { ART.spr(ctx, 'crackblock', px + T / 2, py + T, 1) || ctx.drawImage(tc.stone, px, py, T + 0.6, T + 0.6); continue; }
      else if (v === L.FAKE) { ctx.globalAlpha = G.secretAlpha; ctx.drawImage(tc.stone, px - 0.3, py, T + 0.6, T + 0.6); ctx.globalAlpha = 1; continue; }
      const b = G.bumps[x + y * lvl.W];
      const off = b ? -Math.sin((0.2 - b) / 0.2 * Math.PI) * 12 : 0;
      if (img.up != null) ctx.drawImage(img, px - 0.3, py + off - img.up * T, T + 0.6, (img.up + img.down) * T + 0.6);
      else ctx.drawImage(img, px, py + off, T + 0.6, T + 0.6);
      if (v === L.BOX) { // glint
        const k = (time * 0.7 + x * 0.13) % 2;
        if (k < 0.35) { ctx.save(); ctx.beginPath(); ctx.rect(px + 2, py + off + 2, T - 4, T - 4); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.55)'; const gx = px - 20 + k / 0.35 * (T + 40); ctx.beginPath(); ctx.moveTo(gx, py + off); ctx.lineTo(gx + 10, py + off); ctx.lineTo(gx - 10, py + off + T); ctx.lineTo(gx - 20, py + off + T); ctx.fill(); ctx.restore(); }
      }
    }

    const vis = (x, m) => x > camX - (m || 200) && x < camX + viewW + (m || 200);
    // static decor objects
    for (const s of G.signs) if (vis(s.x)) ART.drawSign(ctx, s.x, s.y);
    for (const c of G.checks) if (vis(c.x)) ART.drawCheckpoint(ctx, c.x, c.y, time, c.on);
    for (const v of G.valves) if (vis(v.x)) ART.drawValve(ctx, v.x, v.y, time, v.on, v.spin);
    for (const b of G.beacons) if (vis(b.x)) { if (G.crab) ART.drawBeacon(ctx, b.x, b.y, time, b.on); else ART.drawFireTower(ctx, b.x, b.y, time, b.on); }
    for (const f of G.falls) if (vis(f.x)) ART.drawFalls(ctx, f.x, f.top, f.bot, time);
    for (const j of G.jets) if (vis(j.x0)) { if (j.steam) ART.drawSteam(ctx, j, time); else ART.drawJet(ctx, j.x0, j.x1, j.top, j.bot, time); }
    for (const w of G.winds) if (w.x1 > camX - 100 && w.x0 < camX + viewW + 100) { ART.drawWind(ctx, w, time); if (w.head) ART.drawLionHead(ctx, w, time); }
    for (const pl of G.plates) if (vis(pl.x)) ART.drawPlate(ctx, pl, time);
    for (const r of G.bridges) if (r.x1 > camX - 200 && r.x0 < camX + viewW + 200) ART.drawRopeBridge(ctx, r, r.planks, time);
    for (const r of G.runes) if (vis(r.x)) ART.drawRune(ctx, r.x, r.y, time, r.on);
    for (const v of G.vents) if (vis(v.x)) ART.drawVent(ctx, v.x, v.y, time);
    for (const sp of G.spouts) if (vis(sp.x0)) ART.drawSpout(ctx, sp.x0, sp.x1, sp.top, sp.bot, time);
    if (G.light && vis(G.light.x, 500)) ART.drawLighthouse(ctx, G.light.x, G.light.y, time, G.light.lit);
    if (G.gate && vis(G.gate.x, 300)) ART.drawGate(ctx, G.gate.x, G.gate.y, G.gate.w, G.gate.h, G.gateOpen);
    for (const W of G.wheels) if (vis(W.x, W.r + 200)) ART.drawWheel(ctx, W, G.clock);
    for (const z of G.zips) if (z.x1 > camX - 100 && z.x0 < camX + viewW + 100) ART.drawZip(ctx, z, G.p.zip === z ? G.p.x + P.w / 2 : null);
    for (const k of G.pushes) if (vis(k.tx * T)) ART.drawPushBlock(ctx, k.tx * T + k.ox, k.ty * T + k.oy, k.under === L.WATER);
    for (const b of G.boats) {
      if (!vis(b.x)) continue;
      if (b.kind === 'fabric') ART.drawFabric(ctx, b, time);
      else if (b.kind === 'crumble') {
        const sx = b.t > 0 && !b.falling ? Math.sin(time * 70) * 2 : 0, im = tc.palm;
        for (let k = 0; k < b.w / T; k++) {
          if (im.up != null) ctx.drawImage(im, b.x + k * T + sx, b.y - im.up * T, T + 0.6, (im.up + im.down) * T);
          else ctx.drawImage(im, b.x + k * T + sx, b.y, T + 0.6, T * 0.5);
        }
        ctx.strokeStyle = 'rgba(43,26,18,.55)'; ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(b.x + b.w * 0.45 + sx, b.y + 2); ctx.lineTo(b.x + b.w * 0.52 + sx, b.y + 9); ctx.lineTo(b.x + b.w * 0.47 + sx, b.y + 15); ctx.stroke();
      }
      else if (b.kind === 'drum') ART.drawDrum(ctx, b.x + b.w / 2, b.y + 46, time, b.lit, b.done);
      else if (b.kind === 'mirage') { if (b.cloud) ART.drawCloud(ctx, b, time); else ART.drawMirage(ctx, b, time, tc.palm); }
      else if (b.kind === 'crusher') ART.drawCrusher(ctx, b, time);
      else if (b.kind === 'hippo') ART.drawHippo(ctx, b, time);
      else if (b.kind === 'giraffe') ART.drawGiraffe(ctx, b, time);
      else if (b.kind === 'clam') ART.drawClam(ctx, b, time);
      else if (b.kind === 'manta') ART.drawManta(ctx, b, time);
      else if (b.kind === 'plank') ART.drawPlank(ctx, b, time);
      else if (b.kind === 'spring') ART.drawSpring(ctx, b, time);
      else if (b.kind === 'cart') { ART.drawRail(ctx, b.x0, b.x1 + b.w, b.y); ART.drawCart(ctx, b, time); }
      else if (b.kind === 'lift') ART.drawLift(ctx, b, tc.bridge);
      else if (b.kind === 'wheel') ART.drawWheelSeat(ctx, b, tc.palm);
      else if (b.kind === 'raft') ART.drawRaft(ctx, b, time, lvl.GR * T);
      else if (b.kind === 'belt') ART.drawBelt(ctx, b);
      else if (b.kind === 'tide') ART.drawTideStone(ctx, b, tc.stone, lvl.GR * T);
      else ART.drawBoat(ctx, b.x, b.y, b.w, time);
    }
    if (G.tide) for (const [x0, x1] of G.tide.zones) if (x1 > camX && x0 < camX + viewW) ART.drawTide(ctx, G.tide, x0, x1, time, lvl.GR * T);
    for (const l of G.logs) if (vis(l.x)) ART.drawBarrel(ctx, l.x, l.y, l.rot);
    for (const r of G.rocks) if (vis(r.x)) ART.drawFallRock(ctx, r, time);
    for (const r of G.rollers) if (vis(r.x)) ART.drawBarrelPile(ctx, r.x, r.y);
    for (const w of G.powers) if (!w.got && vis(w.x)) ART.drawPower(ctx, w.x, w.y, time, w.kind);

    // collectibles
    for (const b of G.beads) if (!b.got && vis(b.x)) ART.drawBead(ctx, b.x, b.y, time);
    for (const k of G.tokens) {
      if (k.got || !vis(k.x)) continue;
      // hidden symbols are a faint shimmer until the compass is found or the hero is right next to them
      const a = !k.hidden || G.compass ? 1 : Math.max(0.1, 1 - Math.hypot(k.x - (G.p.x + P.w / 2), k.y - (G.p.y + P.h / 2)) / 150);
      ART.drawToken(ctx, k.x, k.y, time, G.city.token, a);
    }
    for (const s of G.stars) if (!s.got && vis(s.x)) ART.drawWaterStar(ctx, s.x, s.y, time);
    for (const c of G.chests) if (vis(c.x)) {
      if (!c.open) { ctx.save(); ctx.globalAlpha = 0.35 + Math.sin(time * 3) * 0.15; ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.ellipse(c.x, c.y - 18, 34, 24, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
      ART.spr(ctx, c.open ? 'chest_open' : 'chest', c.x, c.y + 1, 1);
    }
    if (G.finish && vis(G.finish.x)) ART.spr(ctx, 'arch', G.finish.x, G.finish.y + 4, 1);
    for (const h of G.hearts) if (!h.got && vis(h.x)) ART.drawHeart(ctx, h.x, h.y, time);
    if (G.shard && !G.shard.got && !G.shard.lock) ART.drawShard(ctx, G.shard.x, G.shard.y + Math.sin(time * 2) * 6, time, 0.8);

    // enemies + guardian
    for (const e of G.enemies) {
      if (!vis(e.x)) continue;
      if (!e.alive) { ctx.globalAlpha = Math.max(0, e.die / 0.45); }
      const sq = e.alive ? 0 : 1;
      if (e.kind === 'bug') ART.drawBug(ctx, e.x, e.y - (e.alive ? e.hop || 0 : 0), e.ph, e.dir, sq, e.alive ? e : null);
      else if (e.kind === 'jelly') ART.drawJelly(ctx, e.x, e.y, e.ph, sq, e.puff);
      else if (e.kind === 'urchin') ART.drawUrchin(ctx, e.x, e.y, e.ph);
      else if (e.kind === 'rock') ART.drawRock(ctx, e.x, e.y, e.ph, e.dir, e.hp, sq, e.flash > 0);
      else ART.drawMist(ctx, e.x, e.y, e.ph, e.dir, sq, e.kind === 'fly', e.tilt, e.own);
      ctx.globalAlpha = 1;
    }
    if (G.drummer && vis(G.drummer.x, 300) && G.drummer.leave < 6) ART.drawDrummer(ctx, G.drummer.x, G.drummer.y, time, G.drummer.dir, G.drummer.calm, G.drummer.flash > 0);
    if (G.crab && vis(G.crab.x, 300) && G.crab.leave < 3) { ctx.globalAlpha = Math.max(0, 1 - G.crab.leave / 3); ART.drawCrab(ctx, G.crab.x, G.crab.y, time, G.crab.dir, G.crab); ctx.globalAlpha = 1; }
    for (const b of G.bubbles) if (vis(b.x)) ART.drawBubble(ctx, b.x, b.y, b.r, time);
    if (G.shade && (G.shade.active || G.shade.dead) && G.shade.fade > 0) ART.drawShade(ctx, G.shade.x, G.shade.y, time, G.shade.size, G.shade.flash > 0, G.shade.fade);
    if (G.boss && vis(G.boss.x, 600)) drawBoss(G.boss, time);
    if (G.guardian && vis(G.guardian.x, 300)) ART.drawGuardian(ctx, G.guardian.x, G.guardian.y, time, G.guardian.dir, G.guardian.calm, G.guardian.flash > 0);

    // companion
    if (G.buddy && vis(G.buddy.x)) ART.drawBuddy(ctx, G.buddy.x, G.buddy.y + G.buddy.oy, time, G.buddy.dir, !G.buddy.free, G.won ? 'happy' : G.buddy.oy < -6 ? 'air' : G.buddy.moving ? 'run' : 'idle');

    // player
    const p = G.p;
    for (const g of p.ghosts) ART.drawHero(ctx, { x: g.x, y: g.y, dir: g.dir, pose: 'dash', phase: 0, t: time, form: { ghost: g.a } });
    if (p.x > -500 && !(p.inv > 0 && !G.won && p.rhythm <= 0 && Math.floor(time * 16) % 2)) {
      ctx.fillStyle = 'rgba(43,26,18,.18)'; ART.ell(ctx, p.x + P.w / 2, p.y + P.h, 16, 4); ctx.fill();
      let pose = 'idle';
      if (G.won && G.light.lit) pose = 'cheer';
      else if (p.hurtT > 0) pose = 'hurt';
      else if (p.dashT > 0) pose = 'dash';
      else if (p.zip) pose = 'hang';
      else if (p.boat && p.boat.vine) pose = 'sit';
      else if (p.sliding) pose = 'wall';
      // treading (with a splash ring) only at the surface; below it the hero always swims
      else if (p.swim && !p.onGround) pose = Math.abs(p.vx) > 60 || p.y + P.h / 2 > lvl.GR * T + 40 ? 'swim' : 'tread';
      else if (!p.onGround) pose = p.vy < 0 ? 'jump' : 'fall';
      else if (p.squash > 0.45) pose = 'land';
      else if ((inp('left') && p.vx > 120) || (inp('right') && p.vx < -120)) pose = 'skid';
      else if (Math.abs(p.vx) > 20) pose = 'run';
      if (G.won && !G.light.lit && Math.abs(p.vx) < 20) { p.dir = 1; }
      if (pose === 'wall') p.dir = ART.IMG.hero_wall ? p.wallDir : -p.wallDir; // the painted pose grips the wall
      const sink = p.sink || 0;
      if (sink > 0) { ctx.save(); ctx.beginPath(); ctx.rect(p.x - 200, p.y - 400, P.w + 400, 400 + P.h + 6); ctx.clip(); }
      ART.drawHero(ctx, { x: p.x + P.w / 2, y: p.y + P.h + 1 + sink, dir: p.dir, pose, phase: p.phase, t: time, speed: Math.min(1, Math.abs(p.vx) / P.run), blink: p.blink, squash: p.squash, form: { vest: p.vest, rhythm: p.rhythm > 0 } });
      if (sink > 0) ctx.restore();
      // compass: a small arrow above the hero pointing to the nearest hidden symbol
      if (G.compass) {
        let best = null, bd = 1e9;
        for (const k of G.tokens) if (!k.got) { const d = Math.abs(k.x - (p.x + P.w / 2)) + Math.abs(k.y - p.y); if (d < bd) { bd = d; best = k; } }
        if (best && bd > 90) {
          const a = Math.atan2(best.y - (p.y - 30), best.x - (p.x + P.w / 2));
          ctx.save(); ctx.translate(p.x + P.w / 2, p.y - 34); ctx.rotate(a);
          ctx.globalAlpha = 0.85; ctx.fillStyle = '#FFE08A'; ctx.strokeStyle = ART.INK; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(12, -8); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
    }
    // quicksand is drawn over the hero so the feet sink into it
    for (const q of G.quicks) if (q.x1 > camX && q.x0 < camX + viewW) ART.drawQuick(ctx, q.x0, q.x1, q.y, time);
    // air meter: five bubbles above the hero while diving
    if (G.city.sea && G.air < 0.999 && p.x > -500) {
      for (let i = 0; i < 5; i++) {
        const full = G.air > i / 5 + 0.02;
        ctx.globalAlpha = full ? 1 : 0.25;
        ART.drawBubble(ctx, p.x + P.w / 2 - 28 + i * 14, p.y - 18 - (G.compass ? 26 : 0), 5.5, time);
      }
      ctx.globalAlpha = 1;
    }
    // carried shard
    if (p.hasShard) {
      let sx = p.x + P.w / 2 - p.dir * 26, sy = p.y - 22 + Math.sin(time * 3) * 5;
      if (G.won && G.shard.fly > 0) {
        const k = G.shard.fly, e = k * k * (3 - 2 * k);
        const tx = G.light.x, ty = G.light.y - 259;
        sx = sx + (tx - sx) * e; sy = sy + (ty - sy) * e - Math.sin(k * Math.PI) * 120;
      }
      if (!G.light.lit) ART.drawShard(ctx, sx, sy, time, 0.55);
    }

    // cover of the secret room (fades once found)
    if (G.secret && vis(G.secret.x, 400)) {
      ctx.globalAlpha = G.secretAlpha;
      for (let i = 0; i < G.secret.w; i++) for (let j = 0; j < G.secret.h; j++) ctx.drawImage(tc.stone, G.secret.x + i * T, G.secret.y + j * T, T + 0.6, T + 0.6);
      ctx.globalAlpha = 1;
    }

    // particles
    for (const q of G.parts) {
      const a = 1 - q.t / q.life;
      ctx.globalAlpha = Math.max(0, a);
      if (q.kind === 'puff') { ART.circ(ctx, q.x, q.y, q.size * (1.4 - a * 0.6)); ctx.fillStyle = q.color; ctx.fill(); }
      else if (q.kind === 'star') { ctx.fillStyle = q.color; ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.t * 6); ctx.fillRect(-q.size / 2, -q.size / 2, q.size, q.size); ctx.restore(); }
      else if (q.kind === 'frag') { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot); ctx.fillStyle = q.color; ctx.fillRect(-q.size / 2, -q.size / 2, q.size, q.size * 0.7); ctx.strokeStyle = ART.INK; ctx.lineWidth = 2; ctx.strokeRect(-q.size / 2, -q.size / 2, q.size, q.size * 0.7); ctx.restore(); }
      else if (q.kind === 'note') ART.drawNote(ctx, q.x, q.y, 1, q.color);
      else if (q.kind === 'bubble') { if (!G.city.sea || q.y > lvl.GR * T + 10) ART.drawBubble(ctx, q.x + Math.sin(q.t * 8) * 3, q.y, q.size, time); }
      else if (q.kind === 'bead') { ctx.globalAlpha = 1; ART.drawBead(ctx, q.x, q.y, time * 4, true); }
      else { ART.circ(ctx, q.x, q.y, q.size); ctx.fillStyle = q.color; ctx.fill(); }
    }
    ctx.globalAlpha = 1;

    if (G.city.sea) drawWaterFront(x0, x1);
    // fog of the Idle Mist
    if (G.fog > 0.01) {
      for (let i = 0; i < 9; i++) {
        const span = viewW + 600;
        const fx = camX + (((i * 397 + time * (14 + i * 4)) % span) + span) % span - 300;
        const fy = camY + 120 + (i % 4) * 110 + Math.sin(time * 0.5 + i) * 20;
        const r = 160 + (i % 3) * 60;
        const g = ctx.createRadialGradient(fx, fy, 10, fx, fy, r);
        g.addColorStop(0, `rgba(205,210,222,${0.32 * G.fog})`); g.addColorStop(1, 'rgba(205,210,222,0)');
        ctx.fillStyle = g; ctx.fillRect(fx - r, fy - r, r * 2, r * 2);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'saturation';
      ctx.fillStyle = `rgba(128,128,128,${0.22 * G.fog})`; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (G.night) drawNight(W, H, camX, camY);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (G.boss) drawBossBar(G.boss);
    if (G.fade > 0) { ctx.fillStyle = `rgba(13,26,48,${Math.min(1, G.fade)})`; ctx.fillRect(0, 0, W, H); }
  }

  /* ---- night (1.7): moon and stars in the sky, then a light map multiplied over the scene.
     Ambient moonlight is a deep blue; lights add back up to full colour around the hero's lantern,
     the lanterns, beads, tokens, the shard, creatures and platforms, so the play stays readable. */
  const fr = v => v - Math.floor(v);
  const STARS = Array.from({ length: 46 }, (_, i) => ({ x: fr(Math.sin(i * 12.9898 + 1) * 43758.5453), y: 0.02 + fr(Math.sin(i * 78.233 + 3) * 24634.6345) * 0.3, r: 0.8 + (i * 7 % 5) * 0.35, ph: i * 1.7 }));
  const moonAt = (W, H, camX) => ({ x: W * 0.8 - camX * 0.01 * scale, y: H * 0.15, r: 34 * scale });
  function drawNightSky(W, H, camX) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (const s of STARS) {
      const x = ((s.x * W - camX * 0.015 * scale) % W + W) % W, y = s.y * H, a = 0.55 + 0.45 * Math.sin(time * 2 + s.ph);
      ctx.globalAlpha = a; ctx.fillStyle = '#FFF8E0'; ART.circ(ctx, x, y, s.r * scale * 1.6); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const m = moonAt(W, H, camX);
    if (G.cityLook === 'suakin') return; // its painting already has a moon
    const g = ctx.createRadialGradient(m.x, m.y, m.r * 0.8, m.x, m.y, m.r * 3.2); g.addColorStop(0, 'rgba(255,246,210,.35)'); g.addColorStop(1, 'rgba(255,246,210,0)');
    ctx.fillStyle = g; ctx.fillRect(m.x - m.r * 3.2, m.y - m.r * 3.2, m.r * 6.4, m.r * 6.4);
    const mg = ctx.createRadialGradient(m.x - m.r * 0.3, m.y - m.r * 0.3, m.r * 0.1, m.x, m.y, m.r); mg.addColorStop(0, '#FFFDF0'); mg.addColorStop(1, '#F2E2B0');
    ctx.fillStyle = mg; ART.circ(ctx, m.x, m.y, m.r); ctx.fill();
    ctx.fillStyle = 'rgba(200,180,130,.35)'; for (const [dx, dy, r] of [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12]]) { ART.circ(ctx, m.x + dx * m.r, m.y + dy * m.r, r * m.r); ctx.fill(); }
  }
  let nightCv = null, nightCx = null;
  function drawNight(W, H, camX, camY) {
    const k = 0.5, w = Math.ceil(W * k), h = Math.ceil(H * k);
    if (!nightCv || nightCv.width !== w || nightCv.height !== h) { nightCv = document.createElement('canvas'); nightCv.width = w; nightCv.height = h; nightCx = nightCv.getContext('2d'); }
    const c = nightCx, sc = scale * k;
    c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgb(88,100,168)'; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    const glowAt = (x, y, R, a, col) => { if (x < -R || x > w + R || y < -R || y > h + R) return; const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2); };
    const light = (wx, wy, r, a, col) => glowAt((wx - camX) * sc, (wy - camY) * sc, r * sc, a, col || '255,236,205');
    // sky: the moon and the stars keep their own light
    const m = moonAt(W, H, camX); if (G.cityLook !== 'suakin' && !G.city.sea) glowAt(m.x * k, m.y * k, m.r * k * 2.4, 1, '255,255,240');
    if (!G.city.sea) for (const s of STARS) glowAt((((s.x * W - camX * 0.015 * scale) % W + W) % W) * k, s.y * H * k, 5 * sc, 0.8, '255,255,255');
    const p = G.p, flick = 1 + Math.sin(time * 9) * 0.02 + Math.sin(time * 23) * 0.015;
    light(p.x + P.w / 2, p.y + P.h * 0.4, 270 * flick, 0.95, '255,226,170');
    for (const r of G.runes) light(r.x, r.y - 34, r.on ? 300 : 70, r.on ? 0.95 : 0.35, r.on ? '255,214,140' : '150,230,255');
    for (const q of G.beads) if (!q.got) light(q.x, q.y, 34, 0.4);
    for (const q of G.tokens) if (!q.got && (!q.hidden || G.compass)) light(q.x, q.y, 90, 0.6, '255,220,150');
    for (const q of G.checks) light(q.x, q.y - 40, q.on ? 160 : 70, q.on ? 0.6 : 0.3);
    for (const q of G.chests) light(q.x, q.y - 20, 70, 0.35);
    for (const q of G.powers) if (!q.got) light(q.x, q.y, 70, 0.5);
    for (const q of G.hearts) if (!q.got) light(q.x, q.y, 60, 0.5, '255,170,170');
    for (const e of G.enemies) if (e.alive) light(e.x, e.y - (e.h || 30) / 2, 80, 0.45, '220,225,255');
    for (const b of G.boats) light(b.x + (b.w || 60) / 2, b.y, 70, 0.3, '200,215,255');
    if (G.boss) light(G.boss.x, G.boss.y - 70, 200, 0.5, '230,230,255');
    if (G.shard && !G.shard.got && !G.shard.lock) light(G.shard.x, G.shard.y, 150, 0.8, '240,245,255');
    if (G.gate) light(G.gate.x + T / 2, G.gate.y + G.gate.h / 2, 120, 0.3);
    if (G.light) light(G.light.x + T / 2, G.light.y - 200, G.light.lit ? 700 : 220, G.light.lit ? 1 : 0.55, '255,240,200');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(nightCv, 0, 0, W, H);
    // fireflies drifting over the ground, and a warm halo round the lantern
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const span = viewW + 200, fx = camX + ((((i * 233 + time * (10 + i % 5 * 4)) % span) + span) % span) - 100;
      const fy = lvl.GR * T - 60 - (i * 47 % 150) + Math.sin(time * 1.3 + i) * 22, a = 0.5 + 0.5 * Math.sin(time * 3 + i * 2.1);
      const x = (fx - camX) * scale, y = (fy - camY) * scale, R = 9 * scale;
      const g = ctx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(230,255,150,${0.9 * a})`); g.addColorStop(1, 'rgba(230,255,150,0)');
      ctx.fillStyle = g; ctx.fillRect(x - R, y - R, R * 2, R * 2);
    }
    const hx = (p.x + P.w / 2 - camX) * scale, hy = (p.y + P.h * 0.4 - camY) * scale, HR = 130 * scale;
    const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, HR); hg.addColorStop(0, 'rgba(255,190,110,.10)'); hg.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = hg; ctx.fillRect(hx - HR, hy - HR, HR * 2, HR * 2);
    ctx.globalCompositeOperation = 'source-over';
  }

  // spans of water along the surface row
  function waterSpans(x0, x1, fn) {
    let x = x0;
    while (x <= x1) {
      if (G.g[x + lvl.GR * lvl.W] !== L.WATER) { x++; continue; }
      let e = x; while (e + 1 <= x1 && G.g[e + 1 + lvl.GR * lvl.W] === L.WATER) e++;
      fn(x, e); x = e + 1;
    }
  }
  function drawWaterFront(x0, x1) {
    const top = lvl.GR * T, bot = lvl.H * T;
    waterSpans(x0, x1, (a, e) => {
      const ax = a * T, bx = (e + 1) * T;
      ctx.fillStyle = 'rgba(40,150,210,.16)';
      ctx.beginPath(); ctx.moveTo(ax, bot);
      for (let wx = ax; wx <= bx; wx += 12) ctx.lineTo(wx, top + 8 + Math.sin(wx * 0.05 + time * 3) * 3);
      ctx.lineTo(bx, top + 8); ctx.lineTo(bx, bot); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; ctx.beginPath();
      for (let wx = ax; wx <= bx; wx += 12) ctx.lineTo(wx, top + 8 + Math.sin(wx * 0.05 + time * 3) * 3);
      ctx.stroke();
    });
    // currents: streaks drifting with the flow
    ctx.strokeStyle = 'rgba(230,250,255,.45)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (const c of G.currents) {
      if (c.x1 < G.camX - 100 || c.x0 > G.camX + viewW + 100) continue;
      const w = c.x1 - c.x0, h = c.y1 - c.y0 - 24;
      for (let i = 0; i < 26; i++) {
        const xx = c.x0 + ((((i * 137) + time * c.vx * 1.2) % w) + w) % w, yy = c.y0 + 22 + (i * 53) % h;
        ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - Math.sign(c.vx) * 26, yy + Math.sin(time * 3 + i) * 2); ctx.stroke();
      }
    }
  }
  function drawWater(x0, x1) {
    const top = lvl.GR * T, bot = lvl.H * T;
    if (G.city.sea) {
      waterSpans(x0, x1, (a, e) => {
        ART.drawSea(ctx, a * T, (e + 1) * T, top, bot, time);
        for (let x = a; x <= e; x++) { // sea grass and corals on the bed
          if (x % 2) continue;
          let r = lvl.GR; while (r < lvl.H && G.g[x + r * lvl.W] === L.WATER) r++;
          if (r < lvl.H && r > lvl.GR + 1) ART.drawSeaGrass(ctx, x * T + 12 + (x * 7) % 18, r * T + 2, time, x);
        }
      });
      return;
    }
    let x = x0;
    while (x <= x1) {
      if (G.g[x + lvl.GR * lvl.W] !== L.WATER) { x++; continue; }
      let e = x; while (e + 1 <= x1 && G.g[e + 1 + lvl.GR * lvl.W] === L.WATER) e++;
      const ax = x * T, bx = (e + 1) * T;
      for (const part of [[ax, Math.min(bx, G.nileSplit), false], [Math.max(ax, G.nileSplit), bx, true]]) {
        if (part[1] <= part[0]) continue;
        const g = ctx.createLinearGradient(0, top, 0, bot);
        if (part[2]) { g.addColorStop(0, '#2F86D6'); g.addColorStop(1, '#123F7A'); } else { g.addColorStop(0, '#8FD2EA'); g.addColorStop(1, '#3C8DBB'); }
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(part[0], bot);
        for (let wx = part[0]; wx <= part[1]; wx += 12) ctx.lineTo(wx, top + 8 + Math.sin(wx * 0.05 + time * 3) * 3);
        ctx.lineTo(part[1], top + 8); ctx.lineTo(part[1], bot); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let wx = ax; wx <= bx; wx += 12) ctx.lineTo(wx, top + 8 + Math.sin(wx * 0.05 + time * 3) * 3);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      for (let wx = ax + 20; wx < bx - 10; wx += 70) ctx.fillRect(wx + Math.sin(time + wx) * 8, top + 30 + (wx % 50), 22, 3);
      x = e + 1;
    }
  }

  /* ============================================================ screens */
  const screens = ['scrTitle', 'scrStory', 'scrMap', 'scrPause', 'scrDone', 'scrOver'];
  function show(id) {
    screens.forEach(s => $(s).classList.toggle('hidden', s !== id));
    const playing = id == null;
    $('hud').classList.toggle('hidden', !(playing || id === 'scrPause'));
    $('controls').classList.toggle('hidden', !playing);
    if (playing) setTimeout(measurePads, 30);
    if (!playing) { $('hint').classList.add('hidden'); if (G) G.hintKey = null; }
  }
  function refreshToggles() {
    ['btnLang', 'btnLang2'].forEach(id => $(id).textContent = I18N.t('langBtn'));
    ['btnSound', 'btnSound2'].forEach(id => $(id).textContent = I18N.t(SND.enabled ? 'soundOn' : 'soundOff'));
    if ($('btnCalm')) $('btnCalm').textContent = I18N.t(localStorage.getItem('nile.calm') === '1' ? 'calmOn' : 'calmOff');
  }
  // calm motion: smaller screen shake in every game (also follows the phone's reduce-motion setting)
  if ($('btnCalm')) $('btnCalm').onclick = () => { localStorage.setItem('nile.calm', localStorage.getItem('nile.calm') === '1' ? '0' : '1'); REDUCED = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || localStorage.getItem('nile.calm') === '1'); refreshToggles(); };
  function toggleLang() { I18N.toggle(); refreshToggles(); if (typeof setCard === 'function') setCard(card); updateHud(true); buildMap(); if (G) G.hintKey = '#'; }
  function toggleSound() { SND.toggle(); refreshToggles(); if (SND.enabled && ['play', 'map', 'story'].includes(state)) SND.music(true); }

  let storyI = 0;
  function showStory() { SND.track('music-map'); SND.music(true); state = 'story'; storyI = 0; $('storyText').textContent = I18N.t('story')[0]; show('scrStory'); }
  function nextStory() { storyI++; const s = I18N.t('story'); if (storyI >= s.length) { save.seenStory = true; persist(); openMap(); } else $('storyText').textContent = s[storyI]; }

  // the map: a wide parchment world that scrolls sideways; a golden road links the cities, with the races on it
  function buildMap() {
    const scroll = $('mapScroll'), world = $('mapWorld'), R = LEVELS.RACES;
    // the night chapter continues the same road after the last city
    const ALL = ORDER.concat(NIGHT), names = I18N.t('cities').concat(I18N.t('nights'));
    const vw = scroll.clientWidth || innerWidth, vh = scroll.clientHeight || innerHeight;
    const H = vh, W = Math.max(vw * 4, ALL.length * Math.max(200, vh * 0.62));
    // nodes zigzag between an upper and a lower lane; each city's picture sits on the open side
    const pts = ALL.map((_, i) => ({ x: vw * 0.12 + i * (W - vw * 0.4) / (ALL.length - 1), y: H * (i % 2 ? 0.36 : 0.66) + Math.sin(i * 1.3) * H * 0.05 }));
    const seg = (a, b) => { const mx = (a.x + b.x) / 2; return ` C ${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`; };
    let reach = 0; while (reach < ALL.length - 1 && save.cleared[ALL[reach]]) reach++;
    let dDone = `M ${pts[0].x} ${pts[0].y}`, dAll = dDone;
    for (let i = 1; i < pts.length; i++) { const c = seg(pts[i - 1], pts[i]); dAll += c; if (i <= reach) dDone += c; }
    const tail = ` L ${pts[pts.length - 1].x + vw * 0.12} ${pts[pts.length - 1].y}`; dAll += tail; if (save.cleared[ALL[ALL.length - 1]]) dDone += tail;
    const chev = ' ›'.repeat(Math.ceil(W / 9));
    const nx = (pts[ORDER.length - 1].x + pts[ORDER.length].x) / 2 + 40;
    let html = `<div class="mnight" style="left:${nx}px;width:${W - nx}px"><div class="moon" style="left:${(W - nx) * 0.5}px"></div><div class="ttl" style="left:60px">${I18N.t('nightTitle')}</div></div>
    <svg class="map-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset=".5" stop-color="#E6B748"/><stop offset="1" stop-color="#B98A2A"/></linearGradient></defs>
      <path d="${dAll}" fill="none" stroke="#B89766" stroke-width="22" stroke-linecap="round" opacity=".45"/>
      <path d="${dAll}" fill="none" stroke="#F4E3BF" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 14" opacity=".9"/>
      <path d="${dDone}" fill="none" stroke="#7A5A1C" stroke-width="26" stroke-linecap="round" opacity=".35" transform="translate(0 3)"/>
      <path d="${dDone}" fill="none" stroke="url(#rg)" stroke-width="22" stroke-linecap="round"/>
      <path id="roadDone" d="${dDone}" fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".7" transform="translate(0 -6)"/>
      <text class="chev" dy="7"><textPath href="#roadDone">${chev}<animate attributeName="startOffset" from="0" to="18" dur="1.2s" repeatCount="indefinite"/></textPath></text>
    </svg>`;
    ALL.forEach((id, i) => {
      const open = i === 0 || save.cleared[ALL[i - 1]], done = !!save.cleared[id], night = i >= ORDER.length;
      const cls = done ? 'open cleared' : open ? 'open current' : 'locked', up = i % 2 === 1;
      const st = done ? (save.best[id] && save.best[id].stars) || 1 : 0;
      const rate = st ? `<i class="rate">${[0, 1, 2].map(k => `<img src="img/sprites/rate_${k < st ? 'on' : 'off'}.png" alt="">`).join('')}</i>` : '';
      const pic = `<img class="vig" src="img/map/${night ? NIGHT_LOOK[id] : id}.webp" alt="" draggable="false">`;
      html += `<div class="mcity ${cls}${up ? ' up' : ''}${night ? ' night' : ''}" data-i="${i}" style="left:${pts[i].x}px;top:${pts[i].y}px">${pic}<div class="dot"></div>${night ? '<i class="mb"></i>' : ''}<span>${names[i]}</span>${rate}</div>`;
    });
    Object.keys(R).forEach((rid, j) => {
      const i = ORDER.indexOf(R[rid].after), a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)];
      // the race gate stands on the road half way to the next city (after the last city: at the end of the road)
      const x = i === pts.length - 1 ? a.x + vw * 0.12 : (a.x + b.x) / 2, y = i === pts.length - 1 ? a.y : (a.y + b.y) / 2;
      const open = !!save.cleared[R[rid].after], r = (save.race || {})[rid];
      const medal = r && r.medal && r.medal !== 'none' ? `<img class="md" src="img/sprites/medal_${r.medal}.png" alt="">` : '';
      html += `<button class="mrace${open ? '' : ' locked'}" data-r="${rid}" style="left:${x}px;top:${y}px"><img class="arch" src="img/sprites/arch.png" alt=""><b>${open ? I18N.num(j + 1) : ''}</b>${medal}<small>${open ? (r ? fmtTime(r.t) : I18N.t('races')) : I18N.t('raceAfter').replace('{c}', names[i])}</small></button>`;
    });
    world.style.width = W + 'px'; world.style.height = H + 'px';
    world.innerHTML = html;
    world.querySelectorAll('.mcity.open').forEach(el => el.addEventListener('click', () => { if (!mapDrag.moved) play(ALL[+el.dataset.i]); }));
    world.querySelectorAll('.mrace:not(.locked)').forEach(el => el.addEventListener('click', () => { if (!mapDrag.moved) play(el.dataset.r); }));
    // centre the city to play next
    mapFocus = Math.max(0, pts[reach].x - vw / 2);
    $('mapShards').innerHTML = `<span class="ico ico-shard"></span><b>${I18N.num(ORDER.filter(id => save.cleared[id]).length)}/${I18N.num(ORDER.length)}</b>`
      + (save.cleared[ORDER[ORDER.length - 1]] ? ` <span class="moonc"></span><b>${I18N.num(NIGHT.filter(id => save.cleared[id]).length)}/${I18N.num(NIGHT.length)}</b>` : '');
  }
  // drag the map sideways with a finger or the mouse (the page itself blocks native touch scrolling)
  let mapFocus = 0;
  const mapDrag = { on: false, x: 0, s: 0, moved: false, v: 0, lt: 0 };
  {
    const sc = $('mapScroll');
    sc.addEventListener('pointerdown', e => { mapDrag.on = true; mapDrag.moved = false; mapDrag.x = e.clientX; mapDrag.s = sc.scrollLeft; mapDrag.v = 0; mapDrag.lt = performance.now(); });
    addEventListener('pointermove', e => {
      if (!mapDrag.on) return;
      const dx = e.clientX - mapDrag.x; if (Math.abs(dx) > 8) mapDrag.moved = true;
      const now = performance.now(), prev = sc.scrollLeft; sc.scrollLeft = mapDrag.s - dx;
      mapDrag.v = (sc.scrollLeft - prev) / Math.max(1, now - mapDrag.lt) * 16; mapDrag.lt = now;
    });
    addEventListener('pointerup', () => {
      if (!mapDrag.on) return; mapDrag.on = false;
      const glide = () => { if (mapDrag.on || Math.abs(mapDrag.v) < 0.5) return; sc.scrollLeft += mapDrag.v; mapDrag.v *= 0.93; requestAnimationFrame(glide); };
      glide();
    });
    const page = d => sc.scrollTo({ left: sc.scrollLeft + d * sc.clientWidth * 0.7, behavior: 'smooth' });
    $('mapPrev').onclick = () => page(-1); $('mapNext').onclick = () => page(1);
  }
  const ORDER = ['khartoum', 'omdurman', 'portsudan', 'kassala', 'dongola', 'madani', 'elobeid', 'nyala', 'atbara', 'suakin', 'meroe', 'fasher', 'kosti', 'sennar',
    'halfa', 'karima', 'gedaref', 'damazin', 'kadugli', 'kerma', 'naqa', 'dinder', 'sanganeb', 'erkowit'];
  const NIGHT = LEVELS.NIGHT;
  const NIGHT_LOOK = { night1: 'khartoum', night2: 'kassala', night3: 'meroe', night4: 'suakin', night5: 'sennar', night6: 'atbara', night7: 'dinder', night8: 'erkowit', night9: 'sanganeb', night10: 'kerma' };
  function openMap() { state = 'map'; show('scrMap'); buildMap(); $('mapScroll').scrollLeft = mapFocus; SND.track('music-map'); SND.music(true); }

  function play(id) {
    SND.unlock();
    startLevel(typeof id === 'string' ? id : levelId); state = 'play'; $('hint').classList.add('hidden'); show(null); showPads(); G.fade = 1;
    SND.music(true);
  }
  function pause() { if (state !== 'play') return; state = 'pause'; show('scrPause'); SND.music(false); }
  function resume() { state = 'play'; show(null); SND.music(true); }
  function levelDone() {
    state = 'done';
    const id = G.level, b = save.best[id] || {};
    const third = G.chests.length ? G.chestGot : G.starGot;
    const stars = 1 + (G.tokenCount >= 3 ? 1 : 0) + (third ? 1 : 0);
    save.best[id] = { beads: Math.max(b.beads || 0, G.beadCount), tokens: Math.max(b.tokens || 0, G.tokenCount), star: b.star || G.starGot, time: Math.min(b.time || 1e9, G.clock), stars: Math.max(b.stars || 0, stars) };
    doneMode(false);
    $('doneTitle').textContent = I18N.t('done');
    $('doneStars').innerHTML = [0, 1, 2].map(i => `<img src="img/sprites/rate_${i < stars ? 'on' : 'off'}.png" style="animation-delay:${0.25 + i * 0.3}s" alt="">`).join('');
    $('doneRule').textContent = I18N.t('starsRule');
    save.cleared[id] = true; persist(); if (window.PGS) PGS.roundEnd(); 
    $('shardLine').textContent = I18N.t('shard.' + id);
    $('stBeads').textContent = I18N.num(G.beadCount);
    $('stTokens').textContent = I18N.num(G.tokenCount) + '/' + I18N.num(3);
    $('stTokIco').style.setProperty('background-image', `url(${G.city.icon})`, 'important');
    $('stStar').textContent = third ? '✔' : '—';
    $('stStarIco').className = 'ico ' + (G.chests.length ? 'ico-chest' : 'ico-star');
    const s = Math.round(G.clock); $('stTime').textContent = I18N.num(Math.floor(s / 60)) + ':' + I18N.num(String(s % 60).padStart(2, '0'));
    show('scrDone');
  }
  function doneMode(race) {
    $('scrDone').classList.toggle('race', race);
  }
  function raceDone() {
    state = 'done';
    const id = G.level, t = G.raceTime, m = G.race.medals;
    const k = t <= m[0] ? 'gold' : t <= m[1] ? 'silver' : t <= m[2] ? 'bronze' : 'none';
    save.race = save.race || {};
    const prev = save.race[id] || {}, rank = { gold: 3, silver: 2, bronze: 1, none: 0 };
    save.race[id] = { t: Math.min(prev.t || 1e9, t), medal: rank[k] >= rank[prev.medal || 'none'] ? k : prev.medal };
    persist();
    doneMode(true);
    $('doneTitle').textContent = I18N.t('raceDone');
    $('doneStars').innerHTML = k !== 'none' ? `<img class="medal" src="img/sprites/medal_${k}.png" alt="">` : '';
    $('shardLine').textContent = I18N.t('medal.' + k);
    $('doneRule').textContent = I18N.t('medalRule').replace('{g}', fmtTime(m[0])).replace('{s}', fmtTime(m[1])).replace('{b}', fmtTime(m[2]));
    $('stBeads').textContent = I18N.num(G.beadCount);
    $('stTime').textContent = fmtTime(t, true);
    $('stBest').textContent = fmtTime(save.race[id].t, true);
    show('scrDone');
  }
  function gameOver() { if (window.PGS) PGS.roundEnd(); state = 'over'; SND.music(false); SND.play('over'); show('scrOver'); }

  // title cards: swipe (or tap the arrows/dots) between the three games, then press play
  const GAMES = ['nile', 'beads', 'train', 'bricks', 'caravan', 'souq', 'tea', 'garden', 'felucca', 'henna', 'palms', 'letters'];
  let card = Math.max(0, GAMES.indexOf(localStorage.getItem('nile.card')));
  const track = document.querySelector('.ctrack'), cardsEl = $('cards'), dots = [...document.querySelectorAll('.cdots i')];
  function setCard(i, drag) {
    card = Math.max(0, Math.min(GAMES.length - 1, i));
    const s = document.documentElement.dir === 'rtl' ? 1 : -1;
    track.style.transform = `translateX(calc(${s * card * 100}% + ${drag || 0}px))`;
    dots.forEach((d, k) => d.classList.toggle('on', k === card));
    document.querySelector('.cprev').disabled = card === 0;
    document.querySelector('.cnext').disabled = card === GAMES.length - 1;
    try { localStorage.setItem('nile.card', GAMES[card]); } catch (e) {}
  }
  function launch() {
    SND.unlock(); SND.play('check');
    const g = GAMES[card];
    if (g === 'beads') location.href = 'beads.html';
    else if (g === 'train') location.href = 'train.html';
    else if (g === 'bricks') location.href = 'bricks.html';
    else if (g === 'caravan') location.href = 'caravan.html';
    else if (g === 'souq') location.href = 'souq.html';
    else if (g !== 'nile') location.href = g + '.html';
    else save.seenStory ? openMap() : showStory();
  }
  {
    let sx = null, sy = 0, dx = 0, moved = false;
    cardsEl.addEventListener('pointerdown', e => { if (e.target.closest('.carr')) return; sx = e.clientX; sy = e.clientY; dx = 0; moved = false; track.classList.add('drag'); cardsEl.setPointerCapture(e.pointerId); });
    cardsEl.addEventListener('pointermove', e => {
      if (sx == null) return; dx = e.clientX - sx;
      if (Math.abs(dx) > 8) moved = true;
      const s = document.documentElement.dir === 'rtl' ? 1 : -1, edge = (card === 0 && dx * s < 0) || (card === GAMES.length - 1 && dx * s > 0);
      setCard(card, edge ? dx * 0.3 : dx);
    });
    const end = () => {
      if (sx == null) return; sx = null; track.classList.remove('drag');
      const s = document.documentElement.dir === 'rtl' ? 1 : -1, w = cardsEl.clientWidth;
      if (moved && Math.abs(dx) > w * 0.18) { setCard(card + Math.sign(dx) * s); SND.play('check'); }
      else setCard(card);
      if (!moved) launch();
    };
    cardsEl.addEventListener('pointerup', end);
    cardsEl.addEventListener('pointercancel', () => { moved = true; end(); });
    document.querySelector('.cprev').onclick = () => { setCard(card - 1); SND.play('check'); };
    document.querySelector('.cnext').onclick = () => { setCard(card + 1); SND.play('check'); };
    dots.forEach((d, k) => d.onclick = () => setCard(k));
    setCard(card);
  }
  $('btnStart').onclick = launch;
  $('btnNext').onclick = nextStory;
  $('btnSkip').onclick = () => { save.seenStory = true; persist(); openMap(); };
  $('btnMapBack').onclick = () => { state = 'title'; show('scrTitle'); };
  $('btnPause').onclick = pause;
  $('btnResume').onclick = resume;
  $('btnRestart').onclick = () => play();
  $('btnQuit').onclick = openMap;
  $('btnDoneMap').onclick = openMap; $('btnDoneAgain').onclick = () => play();
  $('btnOverAgain').onclick = () => play(); $('btnOverMap').onclick = openMap;
  ['btnLang', 'btnLang2'].forEach(id => $(id).onclick = toggleLang);
  ['btnSound', 'btnSound2'].forEach(id => $(id).onclick = toggleSound);

  window.__androidBack = function () {
    if (state === 'play') { pause(); return 'ok'; }
    if (state === 'pause') { resume(); return 'ok'; }
    if (state === 'story' || state === 'map' || state === 'done' || state === 'over') { state = 'title'; show('scrTitle'); return 'ok'; }
    return 'exit';
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); SND.suspend(); } else SND.resume(); });

  /* ================================================================ loop */
  let last = performance.now();
  function frame(now) {
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    time += dt;
    if (state === 'play') {
      // fixed sub-steps keep physics stable on slow frames
      const n = Math.ceil(dt / (1 / 120));
      if (now >= stopUntil) for (let i = 0; i < n && state === 'play'; i++) update(dt / n);
      else G.shake = Math.max(0, G.shake - dt); // the picture holds still, the shake keeps decaying
    } else if (G && (state === 'title' || state === 'story' || state === 'map')) {
      G.camX = (Math.sin(time * 0.05) * 0.5 + 0.5) * (lvl.W * T - viewW);
      for (const b of G.boats) { b.x = Math.min(b.x1, Math.max(b.x0, b.x + b.vx / 60)); if (b.x <= b.x0 || b.x >= b.x1) b.vx *= -1; }
    }
    if (G) drawScene(dt);
    if (state === 'play') updateClock();
    requestAnimationFrame(frame);
  }

  // boot: the splash stays at least ~2.6 s (and until the art is loaded); a tap skips it once ready
  const splashEl = $('splash'), splashT0 = performance.now();
  let splashReady = false;
  function hideSplash() { if (!splashEl || splashEl.classList.contains('out')) return; splashEl.classList.add('out'); setTimeout(() => splashEl.remove(), 700); }
  if (splashEl) splashEl.addEventListener('pointerdown', () => { if (splashReady && !splashEl.classList.contains('pre')) hideSplash(); });
  setTimeout(() => splashEl && splashEl.classList.remove('pre'), 2000); // the intro hands over to the game splash
  ART.loadSprites('img/sprites/').then(() => {
    resize(); splashReady = true; if (splashEl) splashEl.classList.add('ready');
    setTimeout(hideSplash, Math.max(300, 4400 - (performance.now() - splashT0)));
  });
  I18N.set(I18N.lang);
  refreshToggles();
  resize();
  startLevel('khartoum');
  G.p.x = -999; // hide hero in attract mode
  G.camY = lvl.H * T - VIEW_H;
  show('scrTitle');
  requestAnimationFrame(frame);
  window.__nile = { get G() { return G; }, get lvl() { return lvl; }, get state() { return state; }, play, P, keys, save };
})();
