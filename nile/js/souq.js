/* Nour in Omdurman Souq — a side-scrolling run through the souq, over the mud-brick roofs,
   across the Nile by felucca and on to the pyramids of Meroe.
   Ported into Nile Adventure from the owner's prototype: Nour (3D model, js/nour3d.js) and the fennec,
   Idle Mist creatures that a tap of the staff calms, Nile beads and dates, and the painted backdrops
   of Omdurman, the Nile and Meroe. Engine, world layout and drawing of the souq are the prototype's. */
(() => {
  'use strict';

  /* =====================================================================
   * 1. CANVAS & VIEWPORT SETUP
   * ===================================================================== */

  /* ---------------------------------------------------------------- text */
  const TXT = {
    ar: {
      title: 'النور في سوق أم درمان', subtitle: 'مطاردة الضباب', souq: 'سوق أم درمان',
      story: 'هرب مخلوقات الضباب العاطل إلى سوق أم درمان! اجرِ مع النور والفنك بين الدكاكين وفوق أسطح البيوت الطينية، واعبر النيل بالفلوكة نحو أهرامات مروي. المس مخلوقات الضباب بالعصا أو اقفز فوقها لتهدأ، واجمع خرز النيل والبلح.',
      c1: 'تحرّك بالسهمين يمينًا ويسارًا', c2: 'القفز: اضغط أطول لقفزة أعلى', c3: 'العصا: تهدّئ مخلوقات الضباب', c4: 'انزل من المظلّة بالسهم للأسفل (الحاسوب)',
      start: 'ابدأ المغامرة', home: 'الألعاب', langBtn: 'English', soundOn: 'الصوت: يعمل', soundOff: 'الصوت: مغلق', muteOn: 'الصوت', muteOff: 'صامت',
      paused: 'استراحة', resume: 'متابعة', restart: 'من البداية',
      overTitle: 'انتهت المحاولة', overText: 'لا بأس يا بطل! جرّب مرة أخرى، فنقاط الحفظ تنتظرك على الطريق.',
      winTitle: 'وصلت إلى أهرامات مروي!', winText: 'عبرت سوق أم درمان وأسطحه، والنيل بالفلوكة، وطريق الكثبان حتى علم النهاية.',
      score: 'النقاط', progress: 'التقدّم', beads: 'الخرز', dates: 'البلح', total: 'مجموع النقاط', time: 'الزمن', collect: 'الخرز / البلح', calmed: 'مخلوقات هدأت',
      again: 'العب مجددًا', staffBtn: 'عصا', jumpBtn: 'قفز', rotate: 'أدِر الهاتف للوضع الأفقي',
      best: 'أفضل نتيجة: {s} نقطة · أفضل زمن: {t}',
      zones: ['مدخل سوق أم درمان', 'أسطح البيوت الطينية', 'ساحة التوابل والنخيل', 'ضفة النيل والفلوكة', 'طريق الكثبان وأهرامات مروي', 'بوابة الفوز'],
      cps: ['تم الحفظ: مدخل السوق', 'تم الحفظ: أسطح البيوت', 'تم الحفظ: ضفة النيل', 'تم الحفظ: الضفة الشرقية', 'تم الحفظ: بوابة مروي'],
      arches: ['سوق أم درمان', 'ساحة التوابل', 'بوابة الفوز'],
      date: 'بلح', backToCp: 'عودة لنقطة الحفظ', calm: 'هدأ!'
    },
    en: {
      title: 'Nour in Omdurman Souq', subtitle: 'The Mist Chase', souq: 'Omdurman Souq',
      story: 'The Idle Mist creatures fled into Omdurman Souq! Run with Nour and the fennec between the stalls and over the mud-brick roofs, then cross the Nile by felucca to the pyramids of Meroe. Touch the mist creatures with the staff or jump on them to calm them, and collect Nile beads and dates.',
      c1: 'Move with the left and right arrows', c2: 'Jump: hold longer to jump higher', c3: 'Staff: calms the mist creatures', c4: 'Drop through an awning with Down (keyboard)',
      start: 'Start the adventure', home: 'Games', langBtn: 'العربية', soundOn: 'Sound: on', soundOff: 'Sound: off', muteOn: 'Sound', muteOff: 'Muted',
      paused: 'Paused', resume: 'Resume', restart: 'Restart',
      overTitle: 'Out of tries', overText: 'No worries! Try again; the save points wait for you along the road.',
      winTitle: 'You reached the pyramids of Meroe!', winText: 'You crossed Omdurman Souq and its roofs, the Nile by felucca and the dune road to the finish flag.',
      score: 'Score', progress: 'Progress', beads: 'Beads', dates: 'Dates', total: 'Total score', time: 'Time', collect: 'Beads / dates', calmed: 'Creatures calmed',
      again: 'Play again', staffBtn: 'Staff', jumpBtn: 'Jump', rotate: 'Rotate your phone to landscape',
      best: 'Best: {s} points · best time: {t}',
      zones: ['Omdurman Souq entrance', 'The mud-brick roofs', 'Spice and palm square', 'The Nile bank and felucca', 'Dune road to Meroe', 'The finish gate'],
      cps: ['Saved: souq entrance', 'Saved: the roofs', 'Saved: the Nile bank', 'Saved: the east bank', 'Saved: Meroe gate'],
      arches: ['Omdurman Souq', 'Spice square', 'Finish gate'],
      date: 'dates', backToCp: 'Back to the save point', calm: 'Calm!'
    }
  };
  let lang = localStorage.getItem('nile.lang') || 'ar';
  const t = k => TXT[lang][k];
  const num = n => lang === 'ar' ? String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
  const save = Object.assign({ best: 0, bestTime: 0, done: 0 }, JSON.parse(localStorage.getItem('nile.souq') || '{}'));
  const persist = () => localStorage.setItem('nile.souq', JSON.stringify(save));
  const REDUCED = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || localStorage.getItem('nile.calm') === '1');

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d', { alpha: false });

  const VIRT_H = 540;
  let viewW = 960;
  let dpr = 1;

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(320, rect.width);
    const h = Math.max(240, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const aspect = w / h;
    viewW = Math.max(520, Math.min(1260, Math.round(VIRT_H * aspect)));
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  /* =====================================================================
   * 2. WORLD CONSTANTS
   * ===================================================================== */
  const WORLD_W = 7200;
  const GROUND_Y = 456;
  const NILE_START = 3960;
  const NILE_END = 5240;
  const GOAL_X = 6940;
  const GRAVITY = 1580;
  const MAX_FALL = 860;

  const ZONES = [
    { start: 0,    end: 1300, name: 'مدخل سوق أم درمان' },
    { start: 1300, end: 2750, name: 'أسطح البيوت الطينية' },
    { start: 2750, end: 3860, name: 'ساحة التوابل والنخيل' },
    { start: 3860, end: 5340, name: 'ضفة النيل والفلوكة' },
    { start: 5340, end: 6560, name: 'طريق الكثبان وأهرامات مروي' },
    { start: 6560, end: 7200, name: 'بوابة الفوز وعلم أم درمان' }
  ];
  ZONES.forEach((z, i) => Object.defineProperty(z, 'name', { get: () => t('zones')[i] }));

  /* =====================================================================
   * 3. WEB AUDIO SYNTHESIZER (No External Files)
   * ===================================================================== */
  const Sound = {
    unlock() { SND.unlock(); }, isMuted: () => !SND.enabled, toggleMute() { SND.toggle(); return !SND.enabled; },
    jump() { SND.play('jump'); }, sword() { SND.play('dash'); }, coin() { SND.play('bead'); }, date() { SND.play('token'); },
    enemyDefeat() { SND.play('stomp'); }, hurt() { SND.play('hurt'); }, splash() { SND.play('splash'); }, checkpoint() { SND.play('check'); },
    pause() { SND.play('bump'); }, victory() { SND.play('win'); SND.music(false); }, gameover() { SND.play('over'); SND.music(false); }
  };

  /* =====================================================================
   * 4. UI REFERENCES & HELPERS
   * ===================================================================== */
  const ui = {
    hearts: document.getElementById('hud-hearts'),
    score: document.getElementById('hud-score'),
    coins: document.getElementById('hud-coins'),
    dates: document.getElementById('hud-dates'),
    muteText: document.getElementById('mute-text'),
    progressTrack: document.getElementById('progress-track'),
    progressFill: document.getElementById('progress-fill'),
    progressHero: document.getElementById('progress-hero'),
    progressNile: document.getElementById('progress-nile'),
    zoneBanner: document.getElementById('zone-banner'),
    screenStart: document.getElementById('screen-start'),
    screenPause: document.getElementById('screen-pause'),
    screenGameover: document.getElementById('screen-gameover'),
    screenWin: document.getElementById('screen-win'),
    goScore: document.getElementById('go-score'),
    goProgress: document.getElementById('go-progress'),
    goCoins: document.getElementById('go-coins'),
    goDates: document.getElementById('go-dates'),
    winScore: document.getElementById('win-score'),
    winTime: document.getElementById('win-time'),
    winCollect: document.getElementById('win-collect'),
    winEnemies: document.getElementById('win-enemies')
  };

  function makeHeartSVG() {
    return `<svg class="heart-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#e63946" stroke="#ffd89c" stroke-width="1.6"/>
      <ellipse cx="8" cy="8.2" rx="2.1" ry="1.3" transform="rotate(-30 8 8.2)" fill="rgba(255,255,255,0.45)"/>
    </svg>`;
  }

  function initHearts() {
    ui.hearts.innerHTML = makeHeartSVG() + makeHeartSVG() + makeHeartSVG();
  }
  initHearts();

  function updateHeartsUI(hp) {
    const icons = ui.hearts.querySelectorAll('.heart-icon');
    icons.forEach((el, i) => {
      el.classList.toggle('empty', i >= hp);
    });
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    return num(`${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`);
  }

  /* =====================================================================
   * 5. INPUT HANDLING (Keyboard + Mobile Touch / Pointer)
   * ===================================================================== */
  const keys = {
    left: false,
    right: false,
    up: false,
    down: false,
    jumpPressed: false,
    jumpHeld: false,
    attackPressed: false
  };

  function handleKeyDown(e) {
    const code = e.code;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(code)) {
      e.preventDefault();
    }
    Sound.unlock();

    if (code === 'KeyP' || code === 'Escape') {
      if (state.mode === 'playing') togglePause();
      else if (state.mode === 'paused') togglePause();
      return;
    }

    if (state.mode === 'start' && (code === 'Space' || code === 'Enter')) {
      startGame();
      return;
    }

    if (code === 'ArrowLeft' || code === 'KeyA') keys.left = true;
    if (code === 'ArrowRight' || code === 'KeyD') keys.right = true;
    if (code === 'ArrowDown' || code === 'KeyS') keys.down = true;
    if (code === 'Space' || code === 'KeyW' || code === 'ArrowUp') {
      if (!keys.jumpHeld) keys.jumpPressed = true;
      keys.jumpHeld = true;
      keys.up = true;
    }
    if (code === 'KeyJ' || code === 'KeyX') {
      keys.attackPressed = true;
    }
  }

  function handleKeyUp(e) {
    const code = e.code;
    if (code === 'ArrowLeft' || code === 'KeyA') keys.left = false;
    if (code === 'ArrowRight' || code === 'KeyD') keys.right = false;
    if (code === 'ArrowDown' || code === 'KeyS') keys.down = false;
    if (code === 'Space' || code === 'KeyW' || code === 'ArrowUp') {
      keys.jumpHeld = false;
      keys.up = false;
    }
  }

  window.addEventListener('keydown', handleKeyDown, { passive: false });
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('blur', () => {
    keys.left = keys.right = keys.up = keys.down = keys.jumpHeld = false;
  });

  function bindTouchButton(id, onDown, onUp) {
    const el = document.getElementById(id);
    if (!el) return;
    const start = (ev) => {
      ev.preventDefault();
      Sound.unlock();
      el.classList.add('pressed');
      onDown();
    };
    const end = (ev) => {
      ev.preventDefault();
      el.classList.remove('pressed');
      if (onUp) onUp();
    };
    el.addEventListener('pointerdown', start);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', end);
  }

  bindTouchButton('t-left', () => { keys.left = true; }, () => { keys.left = false; });
  bindTouchButton('t-right', () => { keys.right = true; }, () => { keys.right = false; });
  bindTouchButton('t-jump',
    () => { if (!keys.jumpHeld) keys.jumpPressed = true; keys.jumpHeld = true; },
    () => { keys.jumpHeld = false; }
  );
  bindTouchButton('t-attack', () => { keys.attackPressed = true; }, null);

  /* =====================================================================
   * 6. LEVEL BUILDER — OMDURMAN SOUK, HOUSES, NILE, DUNES & PYRAMIDS
   * ===================================================================== */
  let platforms = [];
  let movingBoats = [];
  let houses = [];
  let stalls = [];
  let palms = [];
  let props = [];
  let arches = [];
  let checkpoints = [];
  let collectibles = [];
  let enemies = [];
  let banners = [];
  let dustMotes = [];
  let petals = [];
  let birds = [];
  let clouds = [];
  let stars = [];
  let particles = [];
  let popups = [];
  let confetti = [];
  let bgPyramids = [];
  let bgSkyline = [];
  let skyCanvas = null;

  function windGust(t = state.worldTime) {
    return 0.55 + 0.45 * Math.sin(t * 0.62) + 0.25 * Math.sin(t * 1.93 + 1.1);
  }

  function buildSkyCache() {
    if (skyCanvas) return;
    skyCanvas = document.createElement('canvas');
    skyCanvas.width = 4;
    skyCanvas.height = VIRT_H;
    const sctx = skyCanvas.getContext('2d');
    const sky = sctx.createLinearGradient(0, 0, 0, VIRT_H);
    sky.addColorStop(0.0, '#1e0f33');
    sky.addColorStop(0.24, '#561f46');
    sky.addColorStop(0.50, '#a83c34');
    sky.addColorStop(0.72, '#e27b34');
    sky.addColorStop(0.89, '#f7bf5e');
    sky.addColorStop(1.0, '#f3d893');
    sctx.fillStyle = sky;
    sctx.fillRect(0, 0, 4, VIRT_H);
  }

  function initAmbient() {
    buildSkyCache();
    clouds = [];
    for (let i = 0; i < 10; i++) {
      clouds.push({
        x: i * 210 + Math.random() * 80,
        y: 44 + Math.random() * 112,
        w: 120 + Math.random() * 140,
        h: 24 + Math.random() * 20,
        speed: 4.5 + Math.random() * 6.5,
        alpha: 0.28 + Math.random() * 0.22
      });
    }
    stars = [];
    for (let i = 0; i < 42; i++) {
      stars.push({
        x: Math.random() * 1400,
        y: Math.random() * 145,
        r: 0.8 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      });
    }
    birds = [];
    for (let i = 0; i < 8; i++) {
      birds.push({
        x: Math.random() * 1300,
        y: 80 + Math.random() * 125,
        speed: 22 + Math.random() * 20,
        flap: Math.random() * Math.PI * 2,
        scale: 0.6 + Math.random() * 0.6
      });
    }
    dustMotes = [];
    for (let i = 0; i < 42; i++) {
      dustMotes.push({
        x: Math.random() * 1300,
        y: Math.random() * VIRT_H,
        r: 1.0 + Math.random() * 2.1,
        vx: -10 - Math.random() * 14,
        vy: -5 + Math.random() * 10,
        alpha: 0.16 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2
      });
    }
    // Wind-blown leaves & warm blossom petals occasionally drifting across
    petals = [];
    const petalCols = ['#d98f3a', '#6ea34e', '#f2b880', '#e66c5a'];
    for (let i = 0; i < 12; i++) {
      petals.push({
        x: Math.random() * 1400,
        y: 60 + Math.random() * 380,
        vx: -38 - Math.random() * 32,
        vy: 14 + Math.random() * 18,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 4.5,
        w: 4.5 + Math.random() * 3.5,
        h: 2.2 + Math.random() * 1.8,
        color: petalCols[i % petalCols.length],
        phase: Math.random() * Math.PI * 2
      });
    }
    // Meroë-style Nubian pyramids (steep, flat-topped!)
    bgPyramids = [
      { x: 140, w: 92,  h: 128, top: 14 },
      { x: 225, w: 68,  h: 98,  top: 10 },
      { x: 310, w: 112, h: 152, top: 18 },
      { x: 520, w: 80,  h: 112, top: 12 },
      { x: 640, w: 124, h: 168, top: 20 },
      { x: 750, w: 72,  h: 100, top: 11 },
      { x: 960, w: 104, h: 142, top: 15 },
      { x: 1080, w: 82, h: 116, top: 12 },
      { x: 1240, w: 136, h: 184, top: 22 },
      { x: 1380, w: 88, h: 122, top: 14 }
    ];
    // Far Omdurman skyline silhouette
    bgSkyline = [];
    let sx = 0;
    while (sx < 2200) {
      const bw = 42 + ((sx * 37) % 66);
      const bh = 38 + ((sx * 53) % 72);
      const kind = (sx % 211 < 28) ? 'minaret' : (sx % 137 < 26) ? 'dome' : 'house';
      bgSkyline.push({ x: sx, w: bw, h: bh, kind });
      sx += bw + ((sx * 19) % 24);
    }
  }

  function addCoinArc(cx, cy, count, rx, ry) {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const angle = Math.PI * (0.12 + 0.76 * t);
      const x = cx - Math.cos(angle) * rx;
      const y = cy - Math.sin(angle) * ry;
      collectibles.push({
        type: 'coin',
        x, y,
        baseY: y,
        r: 11,
        collected: false,
        phase: i * 0.45
      });
    }
  }

  function addCoinLine(x1, x2, y, count) {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : i / (count - 1);
      const x = x1 + (x2 - x1) * t;
      collectibles.push({
        type: 'coin',
        x, y,
        baseY: y,
        r: 11,
        collected: false,
        phase: x * 0.02
      });
    }
  }

  function addDate(x, y) {
    collectibles.push({
      type: 'date',
      x, y,
      baseY: y,
      r: 13,
      collected: false,
      phase: x * 0.03
    });
  }

  function addHouse(x, w, h, color, trimColor, hasDoor = true, hasPergola = false) {
    const topY = GROUND_Y - h;
    houses.push({ x, y: topY, w, h, color, trimColor, hasDoor, hasPergola });
    // Flat rooftop platform (one-way jump-through so gameplay feels super fluid!)
    platforms.push({ x: x - 4, y: topY, w: w + 8, h: 16, kind: 'roof', oneWay: true });
    if (hasPergola) {
      platforms.push({ x: x + 22, y: topY - 56, w: w - 44, h: 12, kind: 'wood', oneWay: true });
    }
  }

  function addStall(x, w, canopyH, stripeA, stripeB, goodsKind = 'spices') {
    const topY = GROUND_Y - canopyH;
    stalls.push({ x, y: topY, w, h: canopyH, stripeA, stripeB, goodsKind });
    platforms.push({ x: x - 6, y: topY, w: w + 12, h: 12, kind: 'awning', oneWay: true, stripeA, stripeB });
  }

  function addBridge(x, y, w, kind = 'wood') {
    platforms.push({ x, y, w, h: 14, kind, oneWay: true });
  }

  function addCrate(x, w, h) {
    const y = GROUND_Y - h;
    props.push({ kind: 'crate', x, y, w, h });
    platforms.push({ x, y, w, h: 12, kind: 'crate', oneWay: true });
  }

  function addPalm(x, h, lean = 10, hasDates = true, bg = false) {
    palms.push({ x, h, lean, hasDates, bg, phase: x * 0.017 });
  }

  function addGuard(x, minX, maxX, y = GROUND_Y) {
    enemies.push({
      type: 'guard',
      x, y, baseY: y,
      w: 34, h: 56,
      vx: 72, vy: 0,
      minX, maxX,
      facing: 1,
      anim: Math.random() * 6,
      alive: true,
      deathTimer: 0,
      hitFlash: 0,
      kbVx: 0, kbVy: 0
    });
  }

  function addScorpion(x, minX, maxX, y = GROUND_Y) {
    enemies.push({
      type: 'scorpion',
      x, y, baseY: y,
      w: 42, h: 24,
      vx: 92, vy: 0,
      minX, maxX,
      facing: -1,
      anim: Math.random() * 6,
      alive: true,
      deathTimer: 0,
      hitFlash: 0,
      kbVx: 0, kbVy: 0
    });
  }

  function addFalcon(x, minX, maxX, cruiseY) {
    enemies.push({
      type: 'falcon',
      x, y: cruiseY, baseY: cruiseY,
      w: 44, h: 28,
      vx: 118, vy: 0,
      minX, maxX,
      facing: -1,
      anim: Math.random() * 6,
      alive: true,
      deathTimer: 0,
      hitFlash: 0,
      kbVx: 0, kbVy: 0,
      divePhase: 0
    });
  }

  function addCheckpoint(x, label) {
    checkpoints.push({ x, y: GROUND_Y, active: false, label, glow: 0 });
  }

  function buildWorld() {
    platforms = [];
    movingBoats = [];
    houses = [];
    stalls = [];
    palms = [];
    props = [];
    arches = [];
    checkpoints = [];
    collectibles = [];
    enemies = [];
    banners = [];
    particles = [];
    popups = [];
    confetti = [];

    // Main ground segments (broken cleanly across the Nile river)
    platforms.push({ x: -120, y: GROUND_Y, w: NILE_START + 120, h: 140, kind: 'ground', oneWay: false });
    platforms.push({ x: NILE_END, y: GROUND_Y, w: WORLD_W - NILE_END + 200, h: 140, kind: 'ground', oneWay: false });

    /* ---------- ZONE 1: مدخل سوق أم درمان (0 – 1300) ---------- */
    arches.push({ x: 80, w: 140, h: 190, label: 0 });
    addPalm(40, 210, -14, true, true);
    addPalm(290, 240, 18, true, true);
    addPalm(660, 225, -10, true, true);
    addPalm(1080, 255, 16, true, true);

    addStall(260, 138, 86, '#a42a2e', '#f5dca8', 'spices');
    addCrate(426, 52, 42);
    addStall(510, 152, 92, '#1c6d6b', '#f6c453', 'cloth');
    addStall(720, 136, 84, '#b85c1b', '#f9e3b4', 'pots');
    addCrate(882, 54, 46);
    addHouse(960, 210, 148, '#c9935f', '#f4e0b8', true, false);
    addStall(990, 144, 72, '#6f2341', '#f5d27a', 'tea');

    props.push({ kind: 'pots', x: 225, y: GROUND_Y });
    props.push({ kind: 'spices', x: 486, y: GROUND_Y });
    props.push({ kind: 'jabana', x: 688, y: GROUND_Y });
    props.push({ kind: 'lantern', x: 329, y: GROUND_Y - 122 });
    props.push({ kind: 'lantern', x: 586, y: GROUND_Y - 128 });
    props.push({ kind: 'lantern', x: 788, y: GROUND_Y - 120 });
    banners.push({ x1: 270, y1: GROUND_Y - 140, x2: 520, y2: GROUND_Y - 150 });
    banners.push({ x1: 520, y1: GROUND_Y - 150, x2: 750, y2: GROUND_Y - 138 });

    addCoinArc(329, GROUND_Y - 110, 5, 62, 46);
    addDate(586, GROUND_Y - 136);
    addCoinLine(735, 840, GROUND_Y - 116, 4);
    addDate(1064, GROUND_Y - 186);
    addCoinArc(1064, GROUND_Y - 180, 5, 70, 32);

    addScorpion(590, 490, 700, GROUND_Y);
    addGuard(1060, 968, 1152, GROUND_Y - 148);
    addCheckpoint(1225, 0);

    /* ---------- ZONE 2: أسطح البيوت الطينية (1300 – 2750) ---------- */
    addHouse(1340, 210, 128, '#c38450', '#f3dfb4', true, false);
    addHouse(1590, 230, 178, '#b97848', '#f7e5c0', true, true);
    addHouse(1870, 210, 148, '#cc945d', '#efe0be', true, false);
    addHouse(2130, 240, 192, '#be7f4d', '#f5dca8', true, true);
    addHouse(2420, 200, 140, '#c88c55', '#f3e1bc', true, false);

    // Helpful awnings / bridges connecting lower street to rooftops & across gaps
    addStall(1365, 130, 70, '#225d73', '#f4d998', 'cloth');
    addBridge(1548, GROUND_Y - 148, 52, 'wood');
    addBridge(1816, GROUND_Y - 160, 62, 'wood');
    addBridge(2074, GROUND_Y - 168, 66, 'wood');
    addBridge(2364, GROUND_Y - 160, 66, 'wood');
    addStall(1790, 115, 78, '#a42a2e', '#f5d27a', 'spices');
    addStall(2220, 125, 80, '#286b4e', '#f4dfb6', 'tea');
    addCrate(1556, 48, 42);
    addCrate(2082, 48, 46);

    addPalm(1568, 260, 16, true, true);
    addPalm(1845, 290, -18, true, true);
    addPalm(2102, 275, 12, true, true);
    addPalm(2395, 255, -12, true, true);
    addPalm(2610, 225, 18, true, true);

    props.push({ kind: 'pots', x: 1560, y: GROUND_Y });
    props.push({ kind: 'jabana', x: 1930, y: GROUND_Y });
    props.push({ kind: 'spices', x: 2450, y: GROUND_Y });
    banners.push({ x1: 1540, y1: GROUND_Y - 178, x2: 1875, y2: GROUND_Y - 152 });
    banners.push({ x1: 2075, y1: GROUND_Y - 152, x2: 2425, y2: GROUND_Y - 146 });

    // Rooftop collectibles
    addCoinLine(1375, 1515, GROUND_Y - 162, 5);
    addDate(1705, GROUND_Y - 270);
    addCoinArc(1705, GROUND_Y - 230, 5, 76, 40);
    addCoinLine(1900, 2045, GROUND_Y - 184, 5);
    addDate(2250, GROUND_Y - 285);
    addCoinArc(2250, GROUND_Y - 245, 6, 82, 36);
    addDate(2520, GROUND_Y - 182);
    // Street route collectibles
    addCoinLine(1620, 1760, GROUND_Y - 38, 4);
    addDate(1848, GROUND_Y - 118);
    addCoinLine(2160, 2320, GROUND_Y - 38, 4);

    addGuard(1700, 1605, 1805, GROUND_Y - 178);
    addScorpion(1680, 1520, 1790, GROUND_Y);
    addScorpion(2040, 1910, 2190, GROUND_Y);
    addGuard(2245, 2145, 2350, GROUND_Y - 192);
    addGuard(2520, 2400, 2630, GROUND_Y);
    addFalcon(1890, 1660, 2140, GROUND_Y - 236);
    addCheckpoint(2680, 1);

    /* ---------- ZONE 3: ساحة التوابل والنخيل (2750 – 3860) ---------- */
    arches.push({ x: 2770, w: 120, h: 165, label: 1 });
    addStall(2920, 156, 92, '#b6352f', '#f8dfa4', 'spices');
    addStall(3120, 168, 128, '#1d6f72', '#f7cf62', 'cloth');
    addStall(3335, 156, 92, '#7b294c', '#f5dca8', 'pots');
    addStall(3540, 148, 86, '#c46c1c', '#f8e6be', 'tea');
    addBridge(3048, GROUND_Y - 156, 96, 'wood');
    addBridge(3264, GROUND_Y - 156, 96, 'wood');
    addBridge(3472, GROUND_Y - 134, 88, 'wood');
    addHouse(3140, 128, 224, '#bf824e', '#f4e0b8', false, false);
    addCrate(2875, 48, 42);
    addCrate(3696, 52, 46);

    addPalm(2905, 270, -14, true, true);
    addPalm(3105, 295, 12, true, true);
    addPalm(3310, 280, -12, true, true);
    addPalm(3515, 270, 18, true, true);
    addPalm(3725, 250, -10, true, false);
    addPalm(3845, 265, 20, true, false);

    props.push({ kind: 'spices', x: 2998, y: GROUND_Y });
    props.push({ kind: 'pots', x: 3205, y: GROUND_Y });
    props.push({ kind: 'jabana', x: 3425, y: GROUND_Y });
    props.push({ kind: 'lantern', x: 2998, y: GROUND_Y - 128 });
    props.push({ kind: 'lantern', x: 3413, y: GROUND_Y - 128 });
    banners.push({ x1: 2920, y1: GROUND_Y - 140, x2: 3204, y2: GROUND_Y - 224 });
    banners.push({ x1: 3204, y1: GROUND_Y - 224, x2: 3490, y2: GROUND_Y - 140 });
    banners.push({ x1: 3490, y1: GROUND_Y - 140, x2: 3730, y2: GROUND_Y - 126 });

    addDate(3204, GROUND_Y - 266);
    addCoinArc(3204, GROUND_Y - 228, 7, 118, 42);
    addCoinLine(2945, 3055, GROUND_Y - 124, 4);
    addCoinLine(3355, 3465, GROUND_Y - 124, 4);
    addDate(3614, GROUND_Y - 134);
    addCoinLine(3565, 3665, GROUND_Y - 38, 4);

    addScorpion(3010, 2900, 3140, GROUND_Y);
    addGuard(3320, 3180, 3470, GROUND_Y);
    addScorpion(3610, 3500, 3695, GROUND_Y);
    addFalcon(3390, 3140, 3620, GROUND_Y - 210);
    addCheckpoint(3795, 2);

    /* ---------- ZONE 4: ضفة النيل والفلوكة (3860 – 5340) ---------- */
    // Wooden piers flanking the Nile
    platforms.push({ x: 3860, y: GROUND_Y - 10, w: 145, h: 18, kind: 'pier', oneWay: true });
    platforms.push({ x: 5205, y: GROUND_Y - 10, w: 155, h: 18, kind: 'pier', oneWay: true });
    props.push({ kind: 'pierPost', x: 3982, y: GROUND_Y - 46 });
    props.push({ kind: 'pierPost', x: 5224, y: GROUND_Y - 46 });
    props.push({ kind: 'lantern', x: 3930, y: GROUND_Y - 82 });
    props.push({ kind: 'lantern', x: 5280, y: GROUND_Y - 82 });

    // Small reed / sandstone islands in the Nile for forgiving platforming
    platforms.push({ x: 4325, y: GROUND_Y - 18, w: 112, h: 24, kind: 'island', oneWay: true });
    platforms.push({ x: 4585, y: GROUND_Y - 32, w: 118, h: 24, kind: 'island', oneWay: true });
    platforms.push({ x: 4845, y: GROUND_Y - 18, w: 112, h: 24, kind: 'island', oneWay: true });

    // Two moving Felucca boats (فلوكة) carrying the hero across the Nile!
    movingBoats.push({
      x: 4060, y: GROUND_Y - 14, baseY: GROUND_Y - 14,
      w: 156, h: 18,
      minX: 4018, maxX: 4240,
      vx: 72, bobPhase: 0, dx: 0, dy: 0,
      sailColor: '#f7ebd2', stripe: '#a42a2e'
    });
    movingBoats.push({
      x: 4990, y: GROUND_Y - 14, baseY: GROUND_Y - 14,
      w: 156, h: 18,
      minX: 4968, maxX: 5110,
      vx: -68, bobPhase: 1.8, dx: 0, dy: 0,
      sailColor: '#fff2d8', stripe: '#1c6d6b'
    });

    addCoinArc(4180, GROUND_Y - 90, 5, 78, 38);
    addDate(4381, GROUND_Y - 72);
    addCoinArc(4510, GROUND_Y - 95, 4, 65, 42);
    addDate(4644, GROUND_Y - 92);
    addCoinArc(4775, GROUND_Y - 95, 4, 65, 42);
    addDate(4901, GROUND_Y - 72);
    addCoinArc(5090, GROUND_Y - 90, 5, 78, 38);
    addFalcon(4560, 4280, 4880, GROUND_Y - 172);

    addPalm(5340, 265, -14, true, false);
    addCheckpoint(5325, 3);

    /* ---------- ZONE 5: طريق الكثبان وأهرامات مروي (5340 – 6560) ---------- */
    addHouse(5460, 175, 118, '#c5925e', '#f4e0b8', false, false);
    addBridge(5685, GROUND_Y - 138, 128, 'stone');
    addHouse(5870, 195, 152, '#be8550', '#f6e1ba', true, true);
    addBridge(6120, GROUND_Y - 148, 118, 'stone');
    addHouse(6280, 170, 122, '#c8915b', '#f2dcb4', false, false);

    addCrate(5400, 48, 42);
    addCrate(6080, 48, 46);
    props.push({ kind: 'obelisk', x: 5645, y: GROUND_Y });
    props.push({ kind: 'obelisk', x: 6250, y: GROUND_Y });
    props.push({ kind: 'pots', x: 5535, y: GROUND_Y });
    props.push({ kind: 'lantern', x: 5968, y: GROUND_Y - 188 });

    addPalm(5430, 240, 14, true, true);
    addPalm(5835, 275, -16, true, true);
    addPalm(6240, 250, 12, true, true);
    addPalm(6520, 240, -14, true, true);

    addCoinArc(5548, GROUND_Y - 150, 5, 76, 36);
    addDate(5749, GROUND_Y - 184);
    addCoinLine(5905, 6035, GROUND_Y - 242, 5);
    addDate(5968, GROUND_Y - 270);
    addCoinArc(6178, GROUND_Y - 180, 5, 70, 34);
    addDate(6365, GROUND_Y - 165);

    addScorpion(5580, 5450, 5720, GROUND_Y);
    addGuard(5960, 5882, 6050, GROUND_Y - 152);
    addScorpion(6150, 6040, 6290, GROUND_Y);
    addGuard(6390, 6260, 6460, GROUND_Y);
    addFalcon(5800, 5540, 6080, GROUND_Y - 220);
    addCheckpoint(6485, 4);

    /* ---------- ZONE 6: بوابة الفوز وعلم أم درمان (6560 – 7200) ---------- */
    arches.push({ x: 6690, w: 164, h: 215, label: 2 });
    addPalm(6610, 265, -16, true, true);
    addPalm(6860, 278, 12, true, true);
    addPalm(7065, 250, -14, true, true);
    props.push({ kind: 'brazier', x: 6665, y: GROUND_Y });
    props.push({ kind: 'brazier', x: 6880, y: GROUND_Y });
    props.push({ kind: 'brazier', x: 7025, y: GROUND_Y });
    addCoinLine(6560, 6860, GROUND_Y - 46, 6);
    addDate(6772, GROUND_Y - 110);

    // Build checkpoint dots on progress bar
    buildProgressMarkers();
  }

  function buildProgressMarkers() {
    // Remove old cp dots
    ui.progressTrack.querySelectorAll('.progress-cp').forEach(el => el.remove());
    // Nile band
    const nLeft = (NILE_START / GOAL_X) * 100;
    const nWidth = ((NILE_END - NILE_START) / GOAL_X) * 100;
    ui.progressNile.style.left = `${nLeft}%`;
    ui.progressNile.style.width = `${nWidth}%`;

    checkpoints.forEach((cp, idx) => {
      const dot = document.createElement('div');
      dot.className = 'progress-cp';
      dot.dataset.idx = String(idx);
      dot.style.left = `${Math.min(100, (cp.x / GOAL_X) * 100)}%`;
      ui.progressTrack.appendChild(dot);
    });
  }

  /* =====================================================================
   * 7. GAME STATE & PLAYER
   * ===================================================================== */
  const state = {
    mode: 'start', // 'start' | 'playing' | 'paused' | 'gameover' | 'win'
    score: 0,
    coins: 0,
    dates: 0,
    enemiesDefeated: 0,
    elapsed: 0,
    worldTime: 0,
    hitstop: 0,
    shake: 0,
    cameraX: 0,
    currentZone: -1,
    bannerTimer: 0,
    spawnX: 120,
    spawnY: GROUND_Y
  };

  const hero = {
    x: 120,
    y: GROUND_Y,
    w: 30,
    h: 56,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: false,
    coyoteTimer: 0,
    jumpBuffer: 0,
    dropTimer: 0,
    hp: 3,
    maxHp: 3,
    invulnTimer: 0,
    attackTimer: 0,
    attackCooldown: 0,
    attackHitIds: new Set(),
    runAnim: 0,
    squashX: 1,
    squashY: 1,
    scarfPoints: [],
    immaPoints: [],
    ridingBoat: null,
    celebrating: false
  };

  function resetScarf() {
    hero.scarfPoints = [];
    hero.immaPoints = [];
    for (let i = 0; i < 6; i++) {
      hero.scarfPoints.push({ x: hero.x - i * 6, y: hero.y - 36 });
      hero.immaPoints.push({ x: hero.x - i * 5.5, y: hero.y - 54 });
    }
  }

  function resetGame() {
    buildWorld();
    state.score = 0;
    state.coins = 0;
    state.dates = 0;
    state.enemiesDefeated = 0;
    state.elapsed = 0;
    state.hitstop = 0;
    state.shake = 0;
    state.cameraX = 0;
    state.currentZone = -1;
    state.bannerTimer = 0;
    state.spawnX = 120;
    state.spawnY = GROUND_Y;

    hero.x = 120;
    hero.y = GROUND_Y;
    hero.vx = 0;
    hero.vy = 0;
    hero.facing = 1;
    hero.onGround = true;
    hero.coyoteTimer = 0;
    hero.jumpBuffer = 0;
    hero.dropTimer = 0;
    hero.hp = 3;
    hero.invulnTimer = 0;
    hero.attackTimer = 0;
    hero.attackCooldown = 0;
    hero.attackHitIds.clear();
    hero.runAnim = 0;
    hero.squashX = 1;
    hero.squashY = 1;
    hero.ridingBoat = null;
    hero.celebrating = false;
    resetScarf();
    resetBuddy();

    keys.jumpPressed = false;
    keys.attackPressed = false;

    updateHUD();
    showZoneBanner(ZONES[0].name);
  }

  function showZoneBanner(text) {
    ui.zoneBanner.textContent = text;
    ui.zoneBanner.classList.add('show');
    state.bannerTimer = 2.6;
  }

  function updateHUD() {
    ui.score.textContent = num(state.score);
    ui.coins.textContent = num(state.coins);
    ui.dates.textContent = num(state.dates);
    updateHeartsUI(hero.hp);
    const pct = Math.max(0, Math.min(100, (hero.x / GOAL_X) * 100));
    ui.progressFill.style.width = `${pct}%`;
    ui.progressHero.style.left = `${pct}%`;

    const dots = ui.progressTrack.querySelectorAll('.progress-cp');
    dots.forEach((dot) => {
      const idx = Number(dot.dataset.idx);
      dot.classList.toggle('active', checkpoints[idx] && checkpoints[idx].active);
    });
  }

  function hideAllScreens() {
    ui.screenStart.classList.add('hidden');
    ui.screenPause.classList.add('hidden');
    ui.screenGameover.classList.add('hidden');
    ui.screenWin.classList.add('hidden');
  }

  function startGame() {
    Sound.unlock();
    resetGame();
    hideAllScreens();
    state.mode = 'playing';
    SND.key(2); SND.tempo(1); SND.track('music-center'); SND.music(true);
  }

  function togglePause() {
    if (state.mode === 'playing') {
      state.mode = 'paused';
      Sound.pause(); SND.music(false);
      ui.screenPause.classList.remove('hidden');
    } else if (state.mode === 'paused') {
      state.mode = 'playing';
      Sound.pause(); SND.music(true);
      ui.screenPause.classList.add('hidden');
    }
  }

  function triggerGameOver() {
    if (window.PGS) PGS.roundEnd(); 
    state.mode = 'gameover';
    Sound.gameover();
    ui.goScore.textContent = num(state.score);
    ui.goProgress.textContent = num(Math.round(Math.min(100, (hero.x / GOAL_X) * 100))) + '%';
    ui.goCoins.textContent = num(state.coins);
    ui.goDates.textContent = num(state.dates);
    ui.screenGameover.classList.remove('hidden');
  }

  function triggerVictory() {
    state.mode = 'win';
    hero.celebrating = true;
    Sound.victory();
    // Big celebratory confetti burst
    const colors = ['#f6c453', '#e63946', '#1d8a7e', '#fff4dc', '#ec8d38', '#42a5f5'];
    for (let i = 0; i < 120; i++) {
      confetti.push({
        x: hero.x + (Math.random() - 0.5) * 420,
        y: hero.y - 60 - Math.random() * 260,
        vx: (Math.random() - 0.5) * 180,
        vy: -80 - Math.random() * 220,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        color: colors[i % colors.length]
      });
    }
    ui.winScore.textContent = num(state.score);
    ui.winTime.textContent = formatTime(state.elapsed);
    save.done = 1; save.best = Math.max(save.best, state.score); save.bestTime = save.bestTime ? Math.min(save.bestTime, state.elapsed) : state.elapsed; persist(); if (window.PGS) PGS.roundEnd(); 
    ui.winCollect.textContent = num(state.coins) + ' / ' + num(state.dates);
    ui.winEnemies.textContent = num(state.enemiesDefeated);
    ui.screenWin.classList.remove('hidden');
  }

  // Button listeners
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-resume').addEventListener('click', togglePause);
  document.getElementById('btn-pause').addEventListener('click', () => {
    if (state.mode === 'playing' || state.mode === 'paused') togglePause();
  });
  document.getElementById('btn-restart-pause').addEventListener('click', startGame);
  document.getElementById('btn-restart-go').addEventListener('click', startGame);
  document.getElementById('btn-restart-win').addEventListener('click', startGame);
  document.getElementById('btn-mute').addEventListener('click', () => { Sound.toggleMute(); applyLang(); if (SND.enabled && state.mode === 'playing') SND.music(true); });
  document.getElementById('btn-sound').addEventListener('click', () => { Sound.toggleMute(); applyLang(); });
  document.getElementById('btn-lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('nile.lang', lang); applyLang(); updateHUD(); });
  const goHome = () => { SND.music(false); location.href = 'index.html'; };
  ['btn-home', 'btn-home-pause', 'btn-home-go', 'btn-home-win'].forEach(id => document.getElementById(id).addEventListener('click', goHome));
  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    document.getElementById('btn-lang').textContent = t('langBtn');
    document.getElementById('btn-sound').textContent = t(SND.enabled ? 'soundOn' : 'soundOff');
    ui.muteText.textContent = t(SND.enabled ? 'muteOn' : 'muteOff');
    document.getElementById('best-line').textContent = save.done ? t('best').replace('{s}', num(save.best)).replace('{t}', formatTime(save.bestTime)) : '';
    document.title = t('title');
    if (state.mode === 'playing' && state.currentZone >= 0) ui.zoneBanner.textContent = ZONES[state.currentZone].name;
  }
  // Android back: pause, resume, or leave for the games screen
  window.__androidBack = () => {
    if (state.mode === 'playing') { togglePause(); return 'ok'; }
    if (state.mode === 'paused') { togglePause(); return 'ok'; }
    goHome(); return 'ok';
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (state.mode === 'playing') togglePause(); SND.suspend(); } else SND.resume(); });

  /* =====================================================================
   * 8. PARTICLES & POPUPS
   * ===================================================================== */
  const MAX_PARTICLES = 160;
  function spawnParticles(x, y, count, color, speed = 150, grav = 420, size = 4, life = 0.5, kind = 'dot') {
    for (let i = 0; i < count; i++) {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.75);
      particles.push({
        x, y,
        vx: kind === 'ring' ? 0 : Math.cos(a) * sp,
        vy: kind === 'ring' ? 0 : Math.sin(a) * sp - (kind === 'smoke' ? 28 : 45),
        r: size * (kind === 'ring' ? 1 : (0.55 + Math.random() * 0.65)),
        color,
        life: life * (kind === 'ring' ? 1 : (0.65 + Math.random() * 0.5)),
        maxLife: life,
        grav: kind === 'ring' ? 0 : grav,
        kind,
        rot: Math.random() * Math.PI * 2
      });
    }
  }

  function spawnPopup(x, y, text, color = '#ffe27a') {
    if (popups.length >= 24) popups.shift();
    popups.push({ x, y, text, color, vy: -52, life: 0.85, maxLife: 0.85 });
  }

  function findGroundYUnder(x, y) {
    let bestY = GROUND_Y;
    // Nile water gap
    if (x > NILE_START && x < NILE_END) bestY = GROUND_Y + 26;
    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      if (p.kind === 'ground') continue;
      if (x >= p.x && x <= p.x + p.w && p.y >= y - 4 && p.y < bestY) {
        bestY = p.y;
      }
    }
    for (let i = 0; i < movingBoats.length; i++) {
      const b = movingBoats[i];
      if (x >= b.x && x <= b.x + b.w && b.y >= y - 4 && b.y < bestY) {
        bestY = b.y;
      }
    }
    return bestY;
  }

  /* =====================================================================
   * 9. UPDATE SIMULATION
   * ===================================================================== */
  function updateAmbient(dt) {
    const gust = windGust(state.worldTime);
    clouds.forEach((c) => {
      c.x -= (c.speed + gust * 2.5) * dt;
      if (c.x + c.w < -160) c.x = 1520 + Math.random() * 140;
    });
    birds.forEach((b) => {
      b.x += b.speed * dt;
      b.flap += dt * 7.5;
      if (b.x > 1520) {
        b.x = -80;
        b.y = 78 + Math.random() * 128;
      }
    });
    dustMotes.forEach((m) => {
      m.x += (m.vx - gust * 9) * dt;
      m.y += (m.vy + Math.sin(state.worldTime * 1.4 + m.phase) * 7) * dt;
      if (m.x < -20) m.x = 1320;
      if (m.y < -10) m.y = VIRT_H + 10;
      if (m.y > VIRT_H + 10) m.y = -10;
    });
    petals.forEach((p) => {
      p.x += (p.vx - gust * 28) * dt;
      p.y += (p.vy + Math.sin(state.worldTime * 2.2 + p.phase) * 18) * dt;
      p.rot += p.vrot * dt;
      if (p.x < -40 || p.y > VIRT_H + 20) {
        p.x = 1320 + Math.random() * 180;
        p.y = 20 + Math.random() * 340;
      }
    });
  }

  function updateBoats(dt) {
    movingBoats.forEach((b) => {
      const oldX = b.x;
      const oldY = b.y;
      b.x += b.vx * dt;
      if (b.x < b.minX) {
        b.x = b.minX;
        b.vx = Math.abs(b.vx);
      } else if (b.x + b.w > b.maxX + b.w) {
        b.x = b.maxX;
        b.vx = -Math.abs(b.vx);
      }
      b.bobPhase += dt * 2.5;
      b.y = b.baseY + Math.sin(b.bobPhase) * 4.5;
      b.dx = b.x - oldX;
      b.dy = b.y - oldY;
    });
  }

  function updateHero(dt) {
    // Carry hero along with moving felucca boat
    if (hero.ridingBoat && hero.onGround) {
      hero.x += hero.ridingBoat.dx;
      hero.y = hero.ridingBoat.y;
    }

    // Horizontal input
    const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const maxSpeed = 305;
    const accel = hero.onGround ? 2350 : 1550;
    const friction = hero.onGround ? 2150 : 380;

    if (moveDir !== 0) {
      hero.vx += moveDir * accel * dt;
      if (Math.abs(hero.vx) > maxSpeed) hero.vx = Math.sign(hero.vx) * maxSpeed;
      hero.facing = moveDir;
    } else {
      if (Math.abs(hero.vx) <= friction * dt) hero.vx = 0;
      else hero.vx -= Math.sign(hero.vx) * friction * dt;
    }

    // Drop through one-way platforms with Down / S
    if (keys.down && hero.onGround) {
      hero.dropTimer = 0.22;
      hero.onGround = false;
      hero.ridingBoat = null;
      hero.y += 4;
    }
    if (hero.dropTimer > 0) hero.dropTimer = Math.max(0, hero.dropTimer - dt);

    // Coyote time & jump buffering
    if (hero.onGround) hero.coyoteTimer = 0.11;
    else hero.coyoteTimer = Math.max(0, hero.coyoteTimer - dt);

    if (keys.jumpPressed) {
      hero.jumpBuffer = 0.12;
      keys.jumpPressed = false;
    } else {
      hero.jumpBuffer = Math.max(0, hero.jumpBuffer - dt);
    }

    if (hero.jumpBuffer > 0 && hero.coyoteTimer > 0) {
      hero.vy = -610;
      hero.onGround = false;
      hero.ridingBoat = null;
      hero.coyoteTimer = 0;
      hero.jumpBuffer = 0;
      hero.squashX = 0.8;
      hero.squashY = 1.24;
      Sound.jump();
      spawnParticles(hero.x, hero.y - 2, 7, '#f1d5a2', 85, 220, 3.6, 0.32);
    }

    // Variable jump height when releasing jump early
    if (!keys.jumpHeld && hero.vy < -230) {
      hero.vy *= 0.84;
    }

    // Sword attack
    if (hero.attackCooldown > 0) hero.attackCooldown = Math.max(0, hero.attackCooldown - dt);
    if (hero.attackTimer > 0) hero.attackTimer = Math.max(0, hero.attackTimer - dt);
    if (keys.attackPressed) {
      keys.attackPressed = false;
      if (hero.attackCooldown <= 0) {
        hero.attackTimer = 0.24;
        hero.attackCooldown = 0.29;
        hero.attackHitIds.clear();
        Sound.sword();
        hero.squashX = 1.12;
        hero.squashY = 0.92;
      }
    }

    // Gravity
    const prevY = hero.y;
    hero.vy = Math.min(MAX_FALL, hero.vy + GRAVITY * dt);

    // Move horizontally & clamp to world bounds
    hero.x += hero.vx * dt;
    hero.x = Math.max(24, Math.min(WORLD_W - 24, hero.x));

    // Move vertically & resolve platform collisions
    hero.y += hero.vy * dt;
    const wasOnGround = hero.onGround;
    hero.onGround = false;
    hero.ridingBoat = null;

    const halfW = hero.w * 0.45;
    if (hero.vy >= 0) {
      // Static platforms & rooftops & awnings
      for (let i = 0; i < platforms.length; i++) {
        const p = platforms[i];
        if (hero.dropTimer > 0 && p.oneWay) continue;
        if (hero.x + halfW > p.x && hero.x - halfW < p.x + p.w) {
          if (prevY <= p.y + 10 && hero.y >= p.y) {
            hero.y = p.y;
            if (!wasOnGround && hero.vy > 210) {
              hero.squashX = 1.24;
              hero.squashY = 0.76;
              // Symmetrical landing dust clouds
              spawnParticles(hero.x - 10, hero.y - 2, 5, '#e8c488', 65, 90, 5.2, 0.36, 'smoke');
              spawnParticles(hero.x + 10, hero.y - 2, 5, '#f4dfb6', 65, 90, 5.2, 0.36, 'smoke');
            }
            hero.vy = 0;
            hero.onGround = true;
            break;
          }
        }
      }
      // Moving felucca boats
      if (!hero.onGround) {
        for (let i = 0; i < movingBoats.length; i++) {
          const b = movingBoats[i];
          if (hero.dropTimer > 0) continue;
          if (hero.x + halfW > b.x + 6 && hero.x - halfW < b.x + b.w - 6) {
            if (prevY <= b.y + 14 && hero.y >= b.y) {
              hero.y = b.y;
              hero.vy = 0;
              hero.onGround = true;
              hero.ridingBoat = b;
              break;
            }
          }
        }
      }
    }

    // Run cycle animation & footsteps dust
    if (hero.onGround && Math.abs(hero.vx) > 25) {
      hero.runAnim += dt * (7.5 + Math.abs(hero.vx) * 0.025);
      if (Math.random() < 0.16) {
        spawnParticles(hero.x - hero.facing * 8, hero.y - 2, 1, '#e6c592', 35, 90, 2.8, 0.26);
      }
    } else if (hero.onGround) {
      hero.runAnim = 0;
    }

    // Squash & stretch recovery
    hero.squashX += (1 - hero.squashX) * Math.min(1, dt * 14);
    hero.squashY += (1 - hero.squashY) * Math.min(1, dt * 14);

    if (hero.invulnTimer > 0) hero.invulnTimer = Math.max(0, hero.invulnTimer - dt);

    // Update trailing shawl & white imma turban tail physics with wind gusts
    const gust = windGust(state.worldTime);
    if (hero.scarfPoints.length > 0) {
      hero.scarfPoints[0].x = hero.x - hero.facing * 6;
      hero.scarfPoints[0].y = hero.y - 36;
      for (let i = 1; i < hero.scarfPoints.length; i++) {
        const prev = hero.scarfPoints[i - 1];
        const cur = hero.scarfPoints[i];
        const windX = -hero.facing * (4.6 + gust * 1.8) - hero.vx * 0.014;
        const waveY = Math.sin(state.worldTime * 11.5 + i * 0.95) * (1.2 + gust * 0.7);
        const tx = prev.x + windX;
        const ty = prev.y + 1.1 + waveY;
        cur.x += (tx - cur.x) * Math.min(1, dt * 18);
        cur.y += (ty - cur.y) * Math.min(1, dt * 18);
      }
    }
    if (hero.immaPoints.length > 0) {
      hero.immaPoints[0].x = hero.x - hero.facing * 9;
      hero.immaPoints[0].y = hero.y - 53;
      for (let i = 1; i < hero.immaPoints.length; i++) {
        const prev = hero.immaPoints[i - 1];
        const cur = hero.immaPoints[i];
        const windX = -hero.facing * (4.0 + gust * 2.2) - hero.vx * 0.016;
        const waveY = Math.sin(state.worldTime * 13 + i * 1.1) * (1.0 + gust * 0.9);
        const tx = prev.x + windX;
        const ty = prev.y + 1.4 + waveY;
        cur.x += (tx - cur.x) * Math.min(1, dt * 19);
        cur.y += (ty - cur.y) * Math.min(1, dt * 19);
      }
    }

    // Falling into the Nile river!
    if (hero.y > GROUND_Y + 72) {
      Sound.splash();
      spawnParticles(hero.x, GROUND_Y + 26, 20, '#b5e8f2', 190, 480, 4.5, 0.65);
      spawnParticles(hero.x, GROUND_Y + 28, 12, '#3ba1b5', 140, 420, 5.2, 0.55);
      hurtHero(true);
    }
  }

  function hurtHero(fromWater = false) {
    if (!fromWater && hero.invulnTimer > 0) return;
    hero.hp -= 1;
    state.shake = 10;
    Sound.hurt();
    spawnParticles(hero.x, hero.y - 28, 14, '#ff6b6b', 160, 320, 4, 0.45);
    updateHUD();

    if (hero.hp <= 0) {
      triggerGameOver();
      return;
    }
    hero.invulnTimer = 1.45;
    if (fromWater) {
      hero.x = state.spawnX;
      hero.y = state.spawnY - 12;
      hero.vx = 0;
      hero.vy = -120;
      hero.ridingBoat = null;
      resetScarf();
      spawnPopup(hero.x, hero.y - 68, t('backToCp'), '#ffcf70');
    } else {
      hero.vy = -340;
      hero.vx = -hero.facing * 210;
      hero.onGround = false;
    }
  }

  function getSwordHitbox() {
    if (hero.attackTimer <= 0.04 || hero.attackTimer >= 0.22) return null;
    const reach = 58;
    return {
      x: hero.facing === 1 ? hero.x + 2 : hero.x - reach - 2,
      y: hero.y - 54,
      w: reach,
      h: 48
    };
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function defeatEnemy(e, idx, viaSword) {
    e.alive = false;
    e.deathTimer = 0.52;
    e.hitFlash = 0.16;
    const kbDir = viaSword ? hero.facing : (e.x >= hero.x ? 1 : -1);
    e.kbVx = kbDir * (viaSword ? 220 : 90);
    e.kbVy = viaSword ? -210 : -110;
    state.enemiesDefeated += 1;
    const pts = e.type === 'falcon' ? 80 : viaSword ? 50 : 60;
    state.score += pts;
    state.hitstop = 0.045;
    state.shake = 7;
    Sound.enemyDefeat();
    // Poof smoke clouds + golden 4-point star burst + shock ring
    spawnParticles(e.x, e.y - e.h * 0.5, 1, '#fff2b0', 0, 0, 12, 0.34, 'ring');
    spawnParticles(e.x, e.y - e.h * 0.5, 8, '#f5e2c0', 110, 60, 9.5, 0.48, 'smoke');
    spawnParticles(e.x, e.y - e.h * 0.5, 10, '#ffe066', 210, 260, 6.2, 0.58, 'star');
    spawnPopup(e.x, e.y - e.h - 12, '+' + num(pts) + '  ' + t('calm'), '#ffe57f');
    updateHUD();
  }

  function updateEnemies(dt) {
    const swordBox = getSwordHitbox();
    const heroBox = {
      x: hero.x - hero.w * 0.4,
      y: hero.y - hero.h + 4,
      w: hero.w * 0.8,
      h: hero.h - 4
    };

    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (!e.alive) {
        if (e.deathTimer > 0) {
          e.deathTimer = Math.max(0, e.deathTimer - dt);
          e.x += (e.kbVx || 0) * dt;
          e.y += (e.kbVy || 0) * dt;
          e.kbVy = (e.kbVy || 0) + 640 * dt;
          if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
        }
        continue;
      }

      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

      e.x += e.vx * dt;
      if (e.x <= e.minX) {
        e.x = e.minX;
        e.vx = Math.abs(e.vx);
        e.facing = 1;
      } else if (e.x >= e.maxX) {
        e.x = e.maxX;
        e.vx = -Math.abs(e.vx);
        e.facing = -1;
      }

      // Swooping Nubian Falcon AI (gentle readable dive toward nearby hero altitude)
      if (e.type === 'falcon') {
        e.anim += dt * 10;
        const dist = Math.abs(hero.x - e.x);
        const swoopDepth = dist < 210 ? Math.min(82, (210 - dist) * 0.55) : 0;
        const targetY = e.baseY + Math.sin(state.worldTime * 2.4 + e.minX * 0.01) * 14 + swoopDepth;
        e.y += (targetY - e.y) * Math.min(1, dt * 3.4);
      } else {
        e.anim += dt * (e.type === 'guard' ? 7.2 : 11.5);
      }

      const eBox = {
        x: e.x - e.w * 0.46,
        y: e.y - e.h,
        w: e.w * 0.92,
        h: e.h
      };

      // Sword attack check
      if (swordBox && !hero.attackHitIds.has(i) && rectsOverlap(swordBox, eBox)) {
        hero.attackHitIds.add(i);
        defeatEnemy(e, i, true);
        continue;
      }

      // Hero collision: stomp vs hurt
      if (rectsOverlap(heroBox, eBox)) {
        const heroBottomPrev = hero.y - hero.vy * dt;
        const isStomp = hero.vy > 0 && heroBottomPrev <= e.y - e.h * 0.35;
        if (isStomp) {
          hero.vy = keys.jumpHeld ? -530 : -410;
          hero.onGround = false;
          defeatEnemy(e, i, false);
        } else if (hero.invulnTimer <= 0) {
          hurtHero(false);
        }
      }
    }
  }

  function updateCollectibles(dt) {
    const hx = hero.x;
    const hy = hero.y - hero.h * 0.5;
    for (let i = 0; i < collectibles.length; i++) {
      const c = collectibles[i];
      if (c.collected) continue;
      c.phase += dt * 3.8;
      c.y = c.baseY + Math.sin(c.phase) * 5;
      const dx = hx - c.x;
      const dy = hy - c.y;
      if (dx * dx + dy * dy < (c.r + 24) * (c.r + 24)) {
        c.collected = true;
        if (c.type === 'coin') {
          state.coins += 1;
          state.score += 10;
          Sound.coin();
          spawnParticles(c.x, c.y, 1, '#fff0a0', 0, 0, 8, 0.28, 'ring');
          spawnParticles(c.x, c.y, 7, '#ffd84d', 135, 160, 5.2, 0.45, 'star');
          spawnPopup(c.x, c.y - 10, '+10', '#ffe678');
        } else {
          state.dates += 1;
          state.score += 25;
          Sound.date();
          spawnParticles(c.x, c.y, 1, '#ffc46a', 0, 0, 10, 0.32, 'ring');
          spawnParticles(c.x, c.y, 9, '#ffb84a', 155, 175, 5.8, 0.5, 'star');
          spawnPopup(c.x, c.y - 12, '+' + num(25) + ' ' + t('date'), '#ffd384');
        }
        updateHUD();
      }
    }
  }

  function updateCheckpoints(dt) {
    checkpoints.forEach((cp) => {
      if (cp.active) {
        cp.glow = Math.min(1, cp.glow + dt * 2.5);
      } else if (Math.abs(hero.x - cp.x) < 42 && Math.abs(hero.y - cp.y) < 120) {
        cp.active = true;
        state.spawnX = cp.x;
        state.spawnY = cp.y;
        Sound.checkpoint();
        spawnParticles(cp.x, cp.y - 52, 22, '#ffe066', 175, 180, 4.2, 0.7);
        spawnPopup(cp.x, cp.y - 86, t('cps')[cp.label], '#ffe896');
        updateHUD();
      }
    });
  }

  function updateZoneBanner(dt) {
    const zIdx = ZONES.findIndex((z) => hero.x >= z.start && hero.x < z.end);
    if (zIdx !== -1 && zIdx !== state.currentZone) {
      state.currentZone = zIdx;
      showZoneBanner(ZONES[zIdx].name);
    }
    if (state.bannerTimer > 0) {
      state.bannerTimer -= dt;
      if (state.bannerTimer <= 0) {
        ui.zoneBanner.classList.remove('show');
      }
    }
  }

  function updateCamera(dt) {
    const lookAhead = hero.facing * 85;
    const target = hero.x + lookAhead - viewW * 0.48;
    const clamped = Math.max(0, Math.min(Math.max(0, WORLD_W - viewW), target));
    state.cameraX += (clamped - state.cameraX) * Math.min(1, dt * 6.8);
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.grav * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.y += p.vy * dt;
      p.vy *= 0.94;
      p.life -= dt;
      if (p.life <= 0) popups.splice(i, 1);
    }
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vy += 260 * dt;
      c.rot += c.vrot * dt;
      if (c.y > VIRT_H + 40) confetti.splice(i, 1);
    }
  }

  function update(dt) {
    state.worldTime += dt;
    updateAmbient(dt);
    updateBoats(dt);

    if (state.mode === 'start') {
      // Gentle scenic camera drift on the start screen
      state.cameraX = 110 + Math.sin(state.worldTime * 0.14) * 110;
      updateParticles(dt);
      return;
    }

    if (state.mode === 'win') {
      updateParticles(dt);
      updateCamera(dt);
      return;
    }

    if (state.mode !== 'playing') return;

    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);
    if (state.hitstop > 0) {
      state.hitstop -= dt;
      return;
    }

    state.elapsed += dt;
    updateHero(dt);
    updateBuddy();
    updateEnemies(dt);
    updateCollectibles(dt);
    updateCheckpoints(dt);
    updateZoneBanner(dt);
    updateCamera(dt);
    updateParticles(dt);
    updateHUD();

    // Check Goal Flag
    if (hero.x >= GOAL_X - 18 && Math.abs(hero.y - GROUND_Y) < 120) {
      triggerVictory();
    }
  }

  /* =====================================================================
   * 10. RENDERING — RICH SUNSET SUDANESE ART DIRECTION
   * ===================================================================== */
  // painted backdrops (the same art as the Nile Adventure cities), crossfading as the road moves on:
  // Omdurman for the souq, the Nile for the river crossing, Meroe for the dunes and pyramids
  const BACKS = [['omdurman', -1e9, 3600], ['khartoum', 3900, 5150], ['meroe', 5450, 1e9]];
  function backAlpha(i, x) {
    const [, a, b] = BACKS[i], f = 300;
    const inA = a < -1e8 ? 1 : Math.max(0, Math.min(1, (x - (a - f)) / f));
    const inB = b > 1e8 ? 1 : Math.max(0, Math.min(1, ((b + f) - x) / f));
    return Math.min(inA, inB);
  }
  function drawBack(im, alpha) {
    // horizon (the painted shore) sits just above the street; the street and buildings cover the water
    const H = 590, W = H * im.width / im.height, y0 = 440 - 0.76 * H, par = 0.16;
    const off = ((state.cameraX * par) % (W * 2) + W * 2) % (W * 2);
    ctx.globalAlpha = alpha;
    for (let k = -1; k < Math.ceil(viewW / W) + 2; k++) {
      const x = k * W - off, flip = ((k % 2) + 2) % 2 === 1; // mirrored every other repeat so the seams match
      if (x > viewW || x + W < 0) continue;
      if (flip) { ctx.save(); ctx.translate(x + W, y0); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0, W, H); ctx.restore(); }
      else ctx.drawImage(im, x, y0, W, H);
    }
    ctx.globalAlpha = 1;
  }
  function drawSkyAndParallax() {
    if (skyCanvas) ctx.drawImage(skyCanvas, 0, 0, viewW, VIRT_H);
    const cx = state.cameraX + viewW / 2;
    let drew = false;
    BACKS.forEach((b, i) => {
      const im = window.ART && ART.IMG['bg_' + b[0]];
      const a = backAlpha(i, cx);
      if (im && a > 0.001) { drawBack(im, drew ? a : 1); drew = true; }
    });
    if (!drew) return drawSkyAndParallaxProc();
  }
  function drawSkyAndParallaxProc() {
    // 1. Pre-rendered sunset gradient sky (offscreen cache for 60fps mobile perf)
    if (skyCanvas) ctx.drawImage(skyCanvas, 0, 0, viewW, VIRT_H);

    // 2. Early twilight stars
    stars.forEach((s) => {
      const tw = 0.45 + 0.55 * Math.sin(state.worldTime * 2.2 + s.phase);
      const sx = ((s.x - state.cameraX * 0.02) % viewW + viewW) % viewW;
      ctx.fillStyle = `rgba(255, 244, 210, ${tw * 0.72})`;
      ctx.beginPath();
      ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Giant low golden sun + warm atmospheric halos + soft diagonal god-rays
    const sunX = viewW * 0.62 - state.cameraX * 0.015;
    const sunY = 264;
    ctx.save();
    const rayPulse = 0.85 + 0.15 * Math.sin(state.worldTime * 0.9);
    const rays = [
      { ang: -0.78, w: 68, a: 0.08 },
      { ang: -0.44, w: 92, a: 0.10 },
      { ang: -0.10, w: 76, a: 0.09 },
      { ang:  0.26, w: 88, a: 0.08 },
      { ang:  0.58, w: 62, a: 0.07 }
    ];
    rays.forEach((r) => {
      const rGrad = ctx.createRadialGradient(sunX, sunY, 35, sunX, sunY, 460);
      rGrad.addColorStop(0, `rgba(255, 228, 140, ${r.a * rayPulse})`);
      rGrad.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + Math.cos(r.ang - 0.09) * 520, sunY + Math.sin(r.ang - 0.09) * 520);
      ctx.lineTo(sunX + Math.cos(r.ang + 0.09) * 520, sunY + Math.sin(r.ang + 0.09) * 520);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    const halo = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 230);
    halo.addColorStop(0, 'rgba(255, 244, 185, 0.9)');
    halo.addColorStop(0.24, 'rgba(255, 198, 92, 0.44)');
    halo.addColorStop(0.62, 'rgba(235, 118, 48, 0.14)');
    halo.addColorStop(1, 'rgba(235, 118, 48, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 230, 0, Math.PI * 2);
    ctx.fill();

    const sunDisc = ctx.createLinearGradient(sunX, sunY - 58, sunX, sunY + 58);
    sunDisc.addColorStop(0, '#fff9d6');
    sunDisc.addColorStop(0.5, '#ffd45d');
    sunDisc.addColorStop(1, '#f49533');
    ctx.fillStyle = sunDisc;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 58, 0, Math.PI * 2);
    ctx.fill();

    // 4. Layered soft fluffy clouds lit warm peach-gold from underneath
    clouds.forEach((c) => {
      const cx = ((c.x - state.cameraX * 0.04) % (viewW + 360) + (viewW + 360)) % (viewW + 360) - 180;
      const hw = c.w * 0.5;
      const hh = c.h * 0.5;
      ctx.fillStyle = `rgba(118, 44, 70, ${c.alpha * 0.85})`;
      ctx.beginPath();
      ctx.moveTo(cx - hw, c.y + hh * 0.4);
      ctx.quadraticCurveTo(cx - hw * 0.82, c.y - hh * 0.65, cx - hw * 0.35, c.y - hh * 0.35);
      ctx.quadraticCurveTo(cx - hw * 0.05, c.y - hh * 1.15, cx + hw * 0.25, c.y - hh * 0.45);
      ctx.quadraticCurveTo(cx + hw * 0.72, c.y - hh * 0.7, cx + hw, c.y + hh * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(255, 198, 112, ${c.alpha * 0.6})`;
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.9, c.y + hh * 0.42);
      ctx.quadraticCurveTo(cx, c.y + hh * 0.08, cx + hw * 0.9, c.y + hh * 0.42);
      ctx.quadraticCurveTo(cx, c.y + hh * 0.66, cx - hw * 0.9, c.y + hh * 0.42);
      ctx.fill();
    });

    // 5. Distant flocks of birds soaring & flapping across
    ctx.strokeStyle = 'rgba(42, 18, 30, 0.72)';
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    birds.forEach((b) => {
      const bx = ((b.x - state.cameraX * 0.06) % (viewW + 220) + (viewW + 220)) % (viewW + 220) - 110;
      const wing = Math.sin(b.flap) * 5.2 * b.scale;
      ctx.beginPath();
      ctx.moveTo(bx - 11 * b.scale, b.y + wing);
      ctx.quadraticCurveTo(bx - 4 * b.scale, b.y - 4.5 * b.scale, bx, b.y);
      ctx.quadraticCurveTo(bx + 4 * b.scale, b.y - 4.5 * b.scale, bx + 11 * b.scale, b.y + wing);
      ctx.stroke();
    });

    // 6. Far Meroë Nubian Pyramids with multi-plane shading, masonry courses & chapel porches
    const pyOff = state.cameraX * 0.08;
    const pyWrap = 1600;
    for (let rep = -1; rep <= 2; rep++) {
      bgPyramids.forEach((p) => {
        const px = p.x + rep * pyWrap - (pyOff % pyWrap);
        if (px + p.w < -40 || px - p.w > viewW + 40) return;
        const baseY = 398;
        // Shadowed west face
        const wGrad = ctx.createLinearGradient(px - p.w * 0.5, baseY - p.h, px + p.w * 0.1, baseY);
        wGrad.addColorStop(0, '#5f253c');
        wGrad.addColorStop(1, '#7c3748');
        ctx.fillStyle = wGrad;
        ctx.beginPath();
        ctx.moveTo(px - p.w * 0.5, baseY);
        ctx.lineTo(px - p.top * 0.5, baseY - p.h);
        ctx.lineTo(px + p.top * 0.1, baseY - p.h);
        ctx.lineTo(px + p.w * 0.06, baseY);
        ctx.closePath();
        ctx.fill();
        // Sunlit east face
        const eGrad = ctx.createLinearGradient(px + p.top * 0.1, baseY - p.h, px + p.w * 0.5, baseY);
        eGrad.addColorStop(0, '#d8824c');
        eGrad.addColorStop(1, '#9c483d');
        ctx.fillStyle = eGrad;
        ctx.beginPath();
        ctx.moveTo(px + p.top * 0.1, baseY - p.h);
        ctx.lineTo(px + p.top * 0.5, baseY - p.h);
        ctx.lineTo(px + p.w * 0.5, baseY);
        ctx.lineTo(px + p.w * 0.06, baseY);
        ctx.closePath();
        ctx.fill();
        // Subtle stepped masonry course lines
        ctx.strokeStyle = 'rgba(255, 212, 146, 0.14)';
        ctx.lineWidth = 1;
        for (let r = 1; r <= 5; r++) {
          const t = r / 6;
          const ry = baseY - p.h * t;
          const hw = (p.w * (1 - t) + p.top * t) * 0.5;
          ctx.beginPath();
          ctx.moveTo(px - hw, ry);
          ctx.lineTo(px + hw, ry);
          ctx.stroke();
        }
        // Small chapel/porch typical of Meroë pyramids
        ctx.fillStyle = '#5a2436';
        ctx.fillRect(px + p.w * 0.21, baseY - 22, 18, 22);
        ctx.fillStyle = '#c87246';
        ctx.fillRect(px + p.w * 0.21, baseY - 24, 18, 3);
      });
    }

    // 7. Rolling desert dunes (2 parallax layers with slip-face shading)
    drawDuneLayer(372, 26, 0.12, '#8b3e3d', '#df824b', 0.0042);
    drawDuneLayer(402, 20, 0.20, '#6e3030', '#bd6138', 0.0065);

    // 8. Distant Omdurman skyline (mud houses, domes, ornate minarets + tiny lit windows)
    const skyOff = state.cameraX * 0.28;
    const skyWrap = 2200;
    for (let rep = -1; rep <= 2; rep++) {
      bgSkyline.forEach((b) => {
        const bx = b.x + rep * skyWrap - (skyOff % skyWrap);
        if (bx + b.w < -60 || bx > viewW + 60) return;
        const baseY = 428;
        ctx.fillStyle = '#472028';
        if (b.kind === 'minaret') {
          // Tapered minaret shaft + balcony ring + spire + crescent finial
          ctx.fillRect(bx + b.w * 0.28, baseY - b.h - 46, 15, b.h + 46);
          ctx.fillRect(bx + b.w * 0.28 - 4, baseY - b.h - 32, 23, 5);
          ctx.fillStyle = 'rgba(248, 192, 108, 0.28)';
          ctx.fillRect(bx + b.w * 0.28 - 4, baseY - b.h - 32, 23, 1.5);
          ctx.fillStyle = '#472028';
          ctx.beginPath();
          ctx.moveTo(bx + b.w * 0.28 - 2, baseY - b.h - 46);
          ctx.lineTo(bx + b.w * 0.28 + 7.5, baseY - b.h - 76);
          ctx.lineTo(bx + b.w * 0.28 + 17, baseY - b.h - 46);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#f2be5d';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(bx + b.w * 0.28 + 7.5, baseY - b.h - 80, 3, 0.4, Math.PI * 1.65);
          ctx.stroke();
        } else if (b.kind === 'dome') {
          ctx.fillRect(bx, baseY - b.h * 0.65, b.w, b.h * 0.65);
          ctx.beginPath();
          ctx.arc(bx + b.w * 0.5, baseY - b.h * 0.65, b.w * 0.32, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = 'rgba(248, 186, 98, 0.2)';
          ctx.beginPath();
          ctx.arc(bx + b.w * 0.52, baseY - b.h * 0.65, b.w * 0.28, -Math.PI * 0.45, -Math.PI * 0.05);
          ctx.fill();
        } else {
          ctx.fillRect(bx, baseY - b.h, b.w, b.h);
          ctx.fillStyle = 'rgba(248, 182, 92, 0.22)';
          ctx.fillRect(bx, baseY - b.h, b.w, 3);
          // Occasional tiny warm evening window specks
          if ((b.x + b.w) % 3 === 0) {
            ctx.fillStyle = 'rgba(255, 206, 110, 0.42)';
            ctx.fillRect(bx + 8, baseY - b.h + 12, 4, 5);
            if (b.w > 56) ctx.fillRect(bx + 22, baseY - b.h + 18, 4, 5);
          }
        }
      });
    }

    // Distant Nile sheen ribbon in the midground
    const riverHaze = ctx.createLinearGradient(0, 412, 0, 460);
    riverHaze.addColorStop(0, '#c8763e');
    riverHaze.addColorStop(0.5, '#6d4a58');
    riverHaze.addColorStop(1, '#3b242a');
    ctx.fillStyle = riverHaze;
    ctx.fillRect(0, 424, viewW, 40);
  }

  function drawDuneLayer(baseY, amp, factor, fill, rim, freq) {
    const off = state.cameraX * factor;
    ctx.beginPath();
    ctx.moveTo(0, VIRT_H);
    for (let x = 0; x <= viewW + 24; x += 24) {
      const wx = x + off;
      const y = baseY + Math.sin(wx * freq) * amp + Math.cos(wx * freq * 2.1 + 1.2) * (amp * 0.42);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(viewW, VIRT_H);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    ctx.strokeStyle = rim;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= viewW + 24; x += 24) {
      const wx = x + off;
      const y = baseY + Math.sin(wx * freq) * amp + Math.cos(wx * freq * 2.1 + 1.2) * (amp * 0.42);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function drawPalm(p) {
    const sx = p.x;
    if (sx < state.cameraX - 180 || sx > state.cameraX + viewW + 180) return;
    const baseY = GROUND_Y;
    const gust = windGust(state.worldTime);
    const sway = Math.sin(state.worldTime * 1.45 + p.phase) * (5.5 + gust * 4.5);
    const topX = sx + p.lean + sway;
    const topY = baseY - p.h;

    ctx.save();
    if (p.bg) ctx.globalAlpha = 0.94;

    // Grounded elliptical contact shadow + long sunset directional shadow
    ctx.fillStyle = 'rgba(28, 12, 6, 0.28)';
    ctx.beginPath();
    ctx.ellipse(sx - 18, baseY + 2, 42, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Curved textured trunk with sunlit eastern edge
    const midX = sx + p.lean * 0.45 + sway * 0.28;
    const midY = baseY - p.h * 0.52;
    ctx.strokeStyle = '#3f2416';
    ctx.lineWidth = 23;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, baseY + 5);
    ctx.quadraticCurveTo(midX, midY, topX, topY);
    ctx.stroke();

    ctx.strokeStyle = '#7c4c30';
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(sx, baseY + 5);
    ctx.quadraticCurveTo(midX, midY, topX, topY);
    ctx.stroke();

    ctx.strokeStyle = '#aa6d42';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx + 5, baseY + 4);
    ctx.quadraticCurveTo(midX + 4, midY, topX + 3, topY);
    ctx.stroke();

    // Diamond-bark ring notches
    ctx.strokeStyle = '#351c10';
    ctx.lineWidth = 2;
    for (let t = 0.1; t < 0.94; t += 0.08) {
      const ix = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * midX + t * t * topX;
      const iy = (1 - t) * (1 - t) * baseY + 2 * (1 - t) * t * midY + t * t * topY;
      ctx.beginPath();
      ctx.moveTo(ix - 8, iy + 2);
      ctx.lineTo(ix, iy - 1);
      ctx.lineTo(ix + 8, iy + 2);
      ctx.stroke();
    }

    // Hanging glossy date clusters swaying gently
    if (p.hasDates) {
      const dSway = Math.sin(state.worldTime * 2.2 + p.phase) * 3;
      [-1, 1].forEach((d) => {
        const dx = topX + d * 12 + dSway;
        const dy = topY + 19;
        ctx.strokeStyle = '#b97b28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(topX, topY + 4);
        ctx.lineTo(dx, dy - 7);
        ctx.stroke();
        ctx.fillStyle = '#a84e18';
        ctx.beginPath();
        ctx.ellipse(dx, dy, 8, 11.5, d * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f2a23c';
        ctx.beginPath();
        ctx.arc(dx - 2.5, dy - 3, 3.2, 0, Math.PI * 2);
        ctx.arc(dx + 2.5, dy + 2, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Layered feathered palm fronds swaying with independent sine phases
    const frondAngles = [-2.72, -2.28, -1.78, -1.25, -0.78, -0.32, 0.14, 0.52];
    frondAngles.forEach((a, idx) => {
      const fa = a + Math.sin(state.worldTime * (1.7 + idx * 0.12) + p.phase + idx * 0.9) * (0.04 + gust * 0.045);
      const len = idx % 2 === 0 ? 84 : 70;
      const ex = topX + Math.cos(fa) * len;
      const ey = topY + Math.sin(fa) * len + 20;
      const cx = topX + Math.cos(fa) * len * 0.52;
      const cy = topY + Math.sin(fa) * len * 0.52 - 19;

      // Feathered leaflets along frond spine
      ctx.strokeStyle = idx % 2 === 0 ? '#275933' : '#37733a';
      ctx.lineWidth = 2.6;
      for (let t = 0.22; t <= 0.94; t += 0.12) {
        const lx = (1 - t) * (1 - t) * topX + 2 * (1 - t) * t * cx + t * t * ex;
        const ly = (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * cy + t * t * ey;
        const drop = 11 + (1 - t) * 7;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx - 4 + Math.cos(fa) * 5, ly + drop);
        ctx.stroke();
      }
      // Main curved frond rachis
      ctx.strokeStyle = idx % 2 === 0 ? '#2b5e36' : '#3f8041';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(cx, cy, ex, ey);
      ctx.stroke();
      // Warm golden-green sunset rim
      ctx.strokeStyle = '#92be56';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(topX, topY - 1.5);
      ctx.quadraticCurveTo(cx, cy - 2.5, ex, ey - 1.5);
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawArch(a) {
    if (a.x + a.w < state.cameraX - 80 || a.x > state.cameraX + viewW + 80) return;
    const baseY = GROUND_Y;
    const topY = baseY - a.h;

    ctx.save();
    // Main mud-brick pillars
    ctx.fillStyle = '#b97b49';
    ctx.fillRect(a.x, topY, 30, a.h);
    ctx.fillRect(a.x + a.w - 30, topY, 30, a.h);
    // Top lintel
    ctx.fillRect(a.x - 10, topY, a.w + 20, 48);

    // Nubian triangular parapet teeth
    ctx.fillStyle = '#d39860';
    for (let tx = a.x - 8; tx < a.x + a.w + 6; tx += 22) {
      ctx.beginPath();
      ctx.moveTo(tx, topY);
      ctx.lineTo(tx + 11, topY - 18);
      ctx.lineTo(tx + 22, topY);
      ctx.closePath();
      ctx.fill();
    }

    // White Nubian geometric trim
    ctx.fillStyle = '#f5e1b8';
    ctx.fillRect(a.x - 8, topY + 6, a.w + 16, 4);
    ctx.fillRect(a.x - 8, topY + 42, a.w + 16, 4);

    // Decorative wooden arch curves
    ctx.strokeStyle = '#4e2918';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(a.x + a.w / 2, topY + 92, (a.w - 60) / 2, Math.PI, 0);
    ctx.stroke();

    // Sign plaque with Arabic district name
    ctx.fillStyle = '#4e1d26';
    ctx.fillRect(a.x + 14, topY + 13, a.w - 28, 26);
    ctx.strokeStyle = '#f6c453';
    ctx.lineWidth = 2;
    ctx.strokeRect(a.x + 14, topY + 13, a.w - 28, 26);
    ctx.fillStyle = '#ffe59c';
    ctx.font = 'bold 14px "Segoe UI", Tahoma, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('arches')[a.label], a.x + a.w / 2, topY + 26);

    // Warm dark outlines
    ctx.strokeStyle = '#5f3720';
    ctx.lineWidth = 2;
    ctx.strokeRect(a.x, topY, 30, a.h);
    ctx.strokeRect(a.x + a.w - 30, topY, 30, a.h);
    ctx.restore();
  }

  function hash1(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function drawWovenCarpet(x, y, w, palette) {
    const [base, border, accent, motif] = palette;
    const dropH = 14;
    ctx.save();
    // Main rug strip resting on platform top
    ctx.fillStyle = base;
    ctx.fillRect(x, y - 3, w, 6);
    // Draped front valance
    ctx.fillStyle = base;
    ctx.fillRect(x + 2, y + 3, w - 4, dropH);
    // Woven side & bottom border trim
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, y + 3, w - 6, dropH - 1);
    ctx.fillStyle = accent;
    ctx.fillRect(x + 3, y + 5, w - 6, 2);
    ctx.fillRect(x + 3, y + dropH - 3, w - 6, 2);
    // Repeating Nubian diamond motifs along draped edge
    ctx.fillStyle = motif;
    for (let dx = x + 12; dx < x + w - 12; dx += 16) {
      ctx.beginPath();
      ctx.moveTo(dx, y + 7);
      ctx.lineTo(dx + 4, y + 10);
      ctx.lineTo(dx, y + 13);
      ctx.lineTo(dx - 4, y + 10);
      ctx.closePath();
      ctx.fill();
    }
    // Hanging cream tassel fringes with gentle sway
    const sway = Math.sin(state.worldTime * 3.1 + x * 0.03) * 1.4;
    ctx.strokeStyle = '#f5e4be';
    ctx.lineWidth = 1.3;
    for (let fx = x + 5; fx <= x + w - 5; fx += 6) {
      ctx.beginPath();
      ctx.moveTo(fx, y + dropH + 2);
      ctx.lineTo(fx + sway, y + dropH + 7);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBankGrassTuft(x, y, scale, seed) {
    const blades = 5;
    const gust = windGust(state.worldTime);
    for (let i = 0; i < blades; i++) {
      const ang = -1.9 + (i / (blades - 1)) * 0.72 + (hash1(seed + i * 7) - 0.5) * 0.25;
      const len = (14 + hash1(seed + i * 13) * 16) * scale;
      const sway = Math.sin(state.worldTime * 2.5 + seed * 0.3 + i) * (2.8 + gust * 4.5) - gust * 3.5;
      const bx = x + (i - 2) * 3.2 * scale;
      const cx = bx + Math.cos(ang) * len * 0.55 + sway * 0.5;
      const cy = y + Math.sin(ang) * len * 0.6;
      const ex = bx + Math.cos(ang) * len + sway;
      const ey = y + Math.sin(ang) * len;

      ctx.strokeStyle = i % 2 === 0 ? '#2b6136' : '#4a8540';
      ctx.lineWidth = (2.4 - Math.abs(i - 2) * 0.25) * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, y + 2);
      ctx.quadraticCurveTo(cx, cy, ex, ey);
      ctx.stroke();

      // Sunlit tip highlight
      if (i % 2 === 1) {
        ctx.strokeStyle = '#9ec05b';
        ctx.lineWidth = 1.1 * scale;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo((cx + ex) * 0.5, (cy + ey) * 0.5, ex, ey);
        ctx.stroke();
      }
    }
  }

  function drawHouse(h) {
    if (h.x + h.w < state.cameraX - 80 || h.x > state.cameraX + viewW + 80) return;
    ctx.save();
    // Main mud-brick wall with warm layered plaster gradient
    const wallGrad = ctx.createLinearGradient(h.x, h.y, h.x + h.w, h.y + h.h);
    wallGrad.addColorStop(0, h.color);
    wallGrad.addColorStop(0.58, '#a66d40');
    wallGrad.addColorStop(1, '#7a4a29');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(h.x, h.y, h.w, h.h);

    // Subtle weathered mud-plaster speckles & exposed brick patches
    for (let s = 0; s < 14; s++) {
      const rx = h.x + 10 + hash1(h.x + s * 11) * (h.w - 20);
      const ry = h.y + 34 + hash1(h.x + s * 19) * (h.h - 46);
      const rw = 4 + hash1(h.x + s * 23) * 14;
      const rh = 3 + hash1(h.x + s * 29) * 6;
      ctx.fillStyle = s % 2 === 0 ? 'rgba(68, 36, 18, 0.12)' : 'rgba(248, 222, 178, 0.1)';
      ctx.fillRect(rx, ry, rw, rh);
    }

    // Vertical cast shadow band under roof edge
    ctx.fillStyle = 'rgba(42, 18, 10, 0.24)';
    ctx.fillRect(h.x, h.y + 20, h.w, 12);

    // Mud-brick rooftop edge with staggered brick pattern & mortar grooves
    const parapetH = 22;
    ctx.fillStyle = '#5a321b';
    ctx.fillRect(h.x - 5, h.y, h.w + 10, parapetH);
    const brickTones = ['#d8aa72', '#c89258', '#e5c18a', '#be844b'];
    for (let row = 0; row < 2; row++) {
      const by = h.y + 2 + row * 9;
      const offset = row === 1 ? 10 : 0;
      for (let bx = h.x - 4 + offset; bx < h.x + h.w + 3; bx += 20) {
        const bw = Math.min(18, h.x + h.w + 4 - bx);
        if (bw <= 3) continue;
        const tone = brickTones[Math.floor(hash1(bx * 0.7 + row * 17 + h.x) * brickTones.length)];
        ctx.fillStyle = tone;
        ctx.fillRect(bx, by, bw, 7.5);
        // Sunlit top bevel on top brick course
        if (row === 0) {
          ctx.fillStyle = 'rgba(255, 240, 200, 0.48)';
          ctx.fillRect(bx, by, bw, 2);
        }
      }
    }
    // Crisp sunlit plaster coping cap
    ctx.fillStyle = h.trimColor;
    ctx.fillRect(h.x - 6, h.y - 2, h.w + 12, 4);

    // Nubian triangle frieze band beneath bricks
    ctx.fillStyle = '#6e2629';
    for (let tx = h.x + 8; tx < h.x + h.w - 14; tx += 18) {
      ctx.beginPath();
      ctx.moveTo(tx, h.y + 34);
      ctx.lineTo(tx + 7, h.y + 23);
      ctx.lineTo(tx + 14, h.y + 34);
      ctx.closePath();
      ctx.fill();
    }

    // Exposed round wooden ceiling beam ends (marzeeb/qutub) with drop shadows
    for (let bx = h.x + 18; bx < h.x + h.w - 14; bx += 28) {
      // Drop shadow under beam
      ctx.fillStyle = 'rgba(30, 12, 6, 0.38)';
      ctx.beginPath();
      ctx.ellipse(bx + 2, h.y + 22, 5.5, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Beam body
      ctx.fillStyle = '#5c331b';
      ctx.fillRect(bx - 4, h.y + 13, 8, 9);
      // Cut end face with wood ring highlight
      ctx.fillStyle = '#9c6336';
      ctx.beginPath();
      ctx.ellipse(bx, h.y + 18, 4.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3b1e0e';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Drape an ornate market carpet on select rooftops for rich visual variety
    if (h.w >= 190 && Math.floor(h.x / 100) % 2 === 1) {
      const palettes = [
        ['#8e2430', '#f3c558', '#1f6a6e', '#ffe9a8'],
        ['#1c5c66', '#e8a238', '#962834', '#f6e1b2']
      ];
      const pal = palettes[Math.floor(h.x / 200) % palettes.length];
      drawWovenCarpet(h.x + h.w * 0.5 - 48, h.y + 1, 96, pal);
    }

    // Recessed warm arched windows
    const winCount = Math.max(1, Math.floor((h.w - 40) / 72));
    for (let i = 0; i < winCount; i++) {
      const wx = h.x + 26 + i * ((h.w - 52) / Math.max(1, winCount));
      const wy = h.y + 48;
      ctx.fillStyle = '#3c1e16';
      ctx.beginPath();
      ctx.moveTo(wx, wy + 28);
      ctx.lineTo(wx, wy + 12);
      ctx.arc(wx + 12, wy + 12, 12, Math.PI, 0);
      ctx.lineTo(wx + 24, wy + 28);
      ctx.closePath();
      ctx.fill();
      // Warm interior glow
      ctx.fillStyle = 'rgba(255, 198, 92, 0.45)';
      ctx.fillRect(wx + 4, wy + 10, 16, 15);
      // Wooden lattice cross
      ctx.fillStyle = '#4e2918';
      ctx.fillRect(wx + 11, wy + 6, 2, 22);
      ctx.fillRect(wx + 3, wy + 17, 18, 2);
    }

    // Carved wooden doorway
    if (h.hasDoor) {
      const dx = h.x + h.w * 0.5 - 20;
      const dy = GROUND_Y - 62;
      ctx.fillStyle = '#4f2a19';
      ctx.beginPath();
      ctx.moveTo(dx, GROUND_Y);
      ctx.lineTo(dx, dy + 20);
      ctx.arc(dx + 20, dy + 20, 20, Math.PI, 0);
      ctx.lineTo(dx + 40, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#f3dcb0';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Door brass knockers
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.arc(dx + 14, dy + 38, 2.5, 0, Math.PI * 2);
      ctx.arc(dx + 26, dy + 38, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rooftop pergola (rakuba)
    if (h.hasPergola) {
      const px = h.x + 22;
      const py = h.y - 56;
      const pw = h.w - 44;
      ctx.fillStyle = '#532d1b';
      ctx.fillRect(px + 6, py + 8, 7, 48);
      ctx.fillRect(px + pw - 13, py + 8, 7, 48);
      ctx.fillStyle = '#8b5128';
      ctx.fillRect(px, py, pw, 12);
      ctx.fillStyle = '#d39a55';
      for (let rx = px + 6; rx < px + pw - 6; rx += 14) {
        ctx.fillRect(rx, py - 2, 8, 14);
      }
    }

    // Subtle wall outline
    ctx.strokeStyle = '#5a321c';
    ctx.lineWidth = 2;
    ctx.strokeRect(h.x, h.y, h.w, h.h);
    ctx.restore();
  }

  function drawStall(s) {
    if (s.x + s.w < state.cameraX - 60 || s.x > state.cameraX + viewW + 60) return;
    ctx.save();
    // Wooden poles
    ctx.fillStyle = '#5a341e';
    ctx.fillRect(s.x + 6, s.y + 8, 7, s.h - 8);
    ctx.fillRect(s.x + s.w - 13, s.y + 8, 7, s.h - 8);

    // Market counter table
    const counterY = GROUND_Y - 34;
    ctx.fillStyle = '#754224';
    ctx.fillRect(s.x + 2, counterY, s.w - 4, 34);
    ctx.fillStyle = '#995c34';
    ctx.fillRect(s.x, counterY - 5, s.w, 8);

    // Sudanese souk goods on counter
    if (s.goodsKind === 'spices') {
      const spiceCols = ['#d43b2f', '#e89d24', '#c95c1e', '#6f2e24', '#f2cf5b'];
      for (let i = 0; i < 5; i++) {
        const bx = s.x + 18 + i * ((s.w - 36) / 4);
        ctx.fillStyle = spiceCols[i % spiceCols.length];
        ctx.beginPath();
        ctx.moveTo(bx - 11, counterY - 4);
        ctx.lineTo(bx, counterY - 22);
        ctx.lineTo(bx + 11, counterY - 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#8b5732';
        ctx.fillRect(bx - 10, counterY - 7, 20, 6);
      }
    } else if (s.goodsKind === 'cloth') {
      const clothCols = ['#277c7e', '#b62d38', '#f0c04a', '#e9dec7'];
      for (let i = 0; i < 4; i++) {
        const bx = s.x + 14 + i * ((s.w - 28) / 3.2);
        ctx.fillStyle = clothCols[i % clothCols.length];
        ctx.fillRect(bx, counterY - 19, 22, 16);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(bx + 3, counterY - 19, 4, 16);
      }
    } else if (s.goodsKind === 'pots') {
      for (let i = 0; i < 4; i++) {
        const bx = s.x + 22 + i * ((s.w - 44) / 3);
        ctx.fillStyle = i % 2 === 0 ? '#a8522d' : '#c67341';
        ctx.beginPath();
        ctx.ellipse(bx, counterY - 12, 9, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(bx - 4, counterY - 25, 8, 6);
      }
    } else {
      // Jabana coffee pot & tea glasses
      ctx.fillStyle = '#3b1f16';
      ctx.beginPath();
      ctx.arc(s.x + s.w * 0.35, counterY - 13, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(s.x + s.w * 0.35 - 3, counterY - 28, 6, 12);
      ctx.fillStyle = '#d44c38';
      ctx.fillRect(s.x + s.w * 0.56, counterY - 18, 9, 13);
      ctx.fillStyle = '#ffd978';
      ctx.fillRect(s.x + s.w * 0.68, counterY - 16, 8, 11);
    }

    // Contact shadow + soft directional sunset shadow beneath stall
    ctx.fillStyle = 'rgba(28, 12, 6, 0.28)';
    ctx.beginPath();
    ctx.ellipse(s.x + s.w * 0.5 - 10, GROUND_Y + 2, s.w * 0.56, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Striped scalloped awning canopy with gentle wind flutter
    const stripeW = 18;
    const count = Math.ceil((s.w + 12) / stripeW);
    const gust = windGust(state.worldTime);
    for (let i = 0; i < count; i++) {
      const sx = s.x - 6 + i * stripeW;
      const w = Math.min(stripeW, s.x + s.w + 6 - sx);
      const flutter = Math.sin(state.worldTime * 4.5 + i * 0.9 + s.x * 0.01) * (1.2 + gust * 1.4);
      ctx.fillStyle = i % 2 === 0 ? s.stripeA : s.stripeB;
      ctx.fillRect(sx, s.y, w, 13 + flutter * 0.35);
      ctx.beginPath();
      ctx.arc(sx + w / 2, s.y + 13 + flutter * 0.35, w / 2, 0, Math.PI);
      ctx.fill();
    }
    // Warm sunset rim along awning top edge
    ctx.fillStyle = 'rgba(255, 232, 168, 0.38)';
    ctx.fillRect(s.x - 6, s.y, s.w + 12, 3);
    ctx.strokeStyle = 'rgba(42, 20, 13, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(s.x - 6, s.y, s.w + 12, 12);
    ctx.restore();
  }

  function drawBanners() {
    banners.forEach((b) => {
      if (Math.max(b.x1, b.x2) < state.cameraX - 40 || Math.min(b.x1, b.x2) > state.cameraX + viewW + 40) return;
      ctx.strokeStyle = '#4e2918';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      const midX = (b.x1 + b.x2) / 2;
      const midY = (b.y1 + b.y2) / 2 + 24;
      ctx.quadraticCurveTo(midX, midY, b.x2, b.y2);
      ctx.stroke();

      const cols = ['#e63946', '#f6c453', '#1d8a7e', '#fff2d0'];
      const steps = 8;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const px = (1 - t) * (1 - t) * b.x1 + 2 * (1 - t) * t * midX + t * t * b.x2;
        const py = (1 - t) * (1 - t) * b.y1 + 2 * (1 - t) * t * midY + t * t * b.y2;
        const sway = Math.sin(state.worldTime * 4 + i) * 3;
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath();
        ctx.moveTo(px - 6, py);
        ctx.lineTo(px + 6, py);
        ctx.lineTo(px + sway, py + 15);
        ctx.closePath();
        ctx.fill();
      }
    });
  }

  function drawPlatforms() {
    platforms.forEach((p, idx) => {
      if (p.kind === 'roof' || p.kind === 'awning') return; // Drawn with house/stall
      if (p.x + p.w < state.cameraX - 80 || p.x > state.cameraX + viewW + 80) return;

      if (p.kind === 'ground') {
        const start = Math.max(p.x, Math.floor(state.cameraX / 36) * 36 - 36);
        const end = Math.min(p.x + p.w, state.cameraX + viewW + 72);

        // 1. Multi-layered sandy earth & clay geological strata
        const gGrad = ctx.createLinearGradient(0, p.y, 0, p.y + 100);
        gGrad.addColorStop(0.0, '#d89b56');
        gGrad.addColorStop(0.14, '#b8763b');
        gGrad.addColorStop(0.36, '#8e512b');
        gGrad.addColorStop(0.68, '#5f321c');
        gGrad.addColorStop(1.0, '#321811');
        ctx.fillStyle = gGrad;
        ctx.fillRect(start, p.y, end - start, p.h);

        // Organic wavy sub-surface strata bands
        ctx.fillStyle = 'rgba(196, 132, 68, 0.25)';
        ctx.beginPath();
        ctx.moveTo(start, p.y + 20);
        for (let sx = start; sx <= end; sx += 28) {
          ctx.lineTo(sx, p.y + 18 + Math.sin(sx * 0.021) * 4 + Math.cos(sx * 0.05) * 2);
        }
        ctx.lineTo(end, p.y + 38);
        ctx.lineTo(start, p.y + 38);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(62, 28, 14, 0.34)';
        ctx.beginPath();
        ctx.moveTo(start, p.y + 42);
        for (let sx = start; sx <= end; sx += 28) {
          ctx.lineTo(sx, p.y + 44 + Math.sin(sx * 0.017 + 1.4) * 5);
        }
        ctx.lineTo(end, p.y + p.h);
        ctx.lineTo(start, p.y + p.h);
        ctx.closePath();
        ctx.fill();

        // Warm sunlit sand crust
        ctx.fillStyle = '#ebbd76';
        ctx.fillRect(start, p.y, end - start, 7);
        ctx.fillStyle = '#f8dfa4';
        ctx.fillRect(start, p.y, end - start, 2.5);

        // 2. Deterministic sand grain speckles, cracks, pebbles & loose stones
        const tileW = 36;
        const tStart = Math.max(p.x, Math.floor(start / tileW) * tileW);
        for (let tx = tStart; tx < end; tx += tileW) {
          const seed = tx * 0.137;
          // Fine earth grain dots
          for (let g = 0; g < 5; g++) {
            const gx = tx + hash1(seed + g * 3.1) * tileW;
            const gy = p.y + 10 + hash1(seed + g * 7.3) * 62;
            ctx.fillStyle = g % 2 === 0 ? 'rgba(248, 212, 148, 0.24)' : 'rgba(42, 18, 8, 0.28)';
            ctx.fillRect(gx, gy, 2.2, 1.8);
          }

          // Branching soil cracks
          if (hash1(seed + 19.7) > 0.42) {
            const cx = tx + 6 + hash1(seed + 21.3) * 24;
            const cy = p.y + 8;
            ctx.strokeStyle = 'rgba(46, 20, 10, 0.52)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + (hash1(seed + 23) - 0.5) * 10, cy + 12);
            ctx.lineTo(cx + (hash1(seed + 27) - 0.5) * 18, cy + 26 + hash1(seed + 31) * 10);
            ctx.stroke();
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(cx + (hash1(seed + 23) - 0.5) * 10, cy + 12);
            ctx.lineTo(cx + 9, cy + 19);
            ctx.stroke();
          }

          // Embedded subsurface pebbles
          const pCount = 1 + (hash1(seed + 41.2) > 0.55 ? 1 : 0);
          for (let k = 0; k < pCount; k++) {
            const px = tx + 4 + hash1(seed + 43 + k * 9) * 28;
            const py = p.y + 18 + hash1(seed + 47 + k * 13) * 44;
            const rx = 3.5 + hash1(seed + 51 + k * 7) * 4.5;
            const ry = 2.2 + hash1(seed + 53 + k * 5) * 2.5;
            ctx.fillStyle = k === 0 ? '#784e30' : '#9c6c42';
            ctx.beginPath();
            ctx.ellipse(px, py, rx, ry, (hash1(seed + k) - 0.5) * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(244, 212, 160, 0.36)';
            ctx.beginPath();
            ctx.ellipse(px - rx * 0.25, py - ry * 0.3, rx * 0.45, ry * 0.35, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          // Scattered small stones resting along the walking edge
          if (hash1(seed + 67.4) > 0.62 && tx > 1250 && (tx < NILE_START - 200 || tx > NILE_END + 200)) {
            const sx = tx + 8 + hash1(seed + 71) * 20;
            ctx.fillStyle = '#8b6446';
            ctx.beginPath();
            ctx.ellipse(sx, p.y + 1, 5.5, 2.8, 0, Math.PI, 0, false);
            ctx.fill();
            ctx.fillStyle = '#dcb585';
            ctx.beginPath();
            ctx.ellipse(sx - 1, p.y + 0.5, 2.8, 1.3, 0, Math.PI, 0, false);
            ctx.fill();
          }
        }

        // 3. Stone paving near the souk entrance, spice plaza & victory arch
        const pavedZones = [
          [0, 1285],
          [2740, 3040],
          [6640, 7120]
        ];
        pavedZones.forEach(([za, zb]) => {
          const s = Math.max(za, start);
          const e = Math.min(zb, end);
          if (e <= s) return;
          // Recessed mortar bed
          ctx.fillStyle = '#5a3a26';
          ctx.fillRect(s, p.y - 1, e - s, 21);
          const stoneTones = ['#d2a778', '#be8e61', '#c79b6c', '#b38255'];
          for (let row = 0; row < 2; row++) {
            const ry = p.y + row * 10;
            const stagger = row === 1 ? 15 : 0;
            const bStart = Math.max(za, Math.floor((s - stagger) / 30) * 30 + stagger);
            for (let bx = bStart; bx < e; bx += 30) {
              const bw = Math.min(27, e - bx);
              if (bw <= 3) continue;
              const col = stoneTones[Math.floor(hash1(bx * 0.41 + row * 13) * stoneTones.length)];
              ctx.fillStyle = col;
              ctx.fillRect(bx + 1, ry + 1, bw - 2, 8);
              // Sunlit top bevel highlight
              ctx.fillStyle = 'rgba(255, 240, 206, 0.45)';
              ctx.fillRect(bx + 1, ry + 1, bw - 2, 2);
              // Subtle hairline chip
              if (hash1(bx + row * 71) > 0.72) {
                ctx.strokeStyle = 'rgba(66, 36, 18, 0.35)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(bx + bw * 0.45, ry + 1);
                ctx.lineTo(bx + bw * 0.55, ry + 7);
                ctx.stroke();
              }
            }
          }
          // Soft sand drift across top seams
          ctx.fillStyle = 'rgba(236, 198, 128, 0.28)';
          ctx.fillRect(s, p.y, e - s, 2);
        });

        // 4. Nile riverbank darkening, mossy shoreline boulders & grass tufts
        const nearWestBank = p.x < NILE_START && end > NILE_START - 240;
        const nearEastBank = p.x >= NILE_END && start < NILE_END + 240;
        if (nearWestBank) {
          const bankGrad = ctx.createLinearGradient(NILE_START - 210, 0, NILE_START, 0);
          bankGrad.addColorStop(0, 'rgba(32, 62, 34, 0)');
          bankGrad.addColorStop(0.65, 'rgba(42, 68, 34, 0.42)');
          bankGrad.addColorStop(1, 'rgba(26, 48, 34, 0.72)');
          ctx.fillStyle = bankGrad;
          ctx.fillRect(NILE_START - 210, p.y, 210, 56);
          for (let gx = NILE_START - 220; gx <= NILE_START - 12; gx += 26) {
            drawBankGrassTuft(gx, p.y + 1, 0.85 + hash1(gx) * 0.55, gx);
          }
          // Riverside mossy stone
          ctx.fillStyle = '#5c4d3c';
          ctx.beginPath();
          ctx.ellipse(NILE_START - 14, p.y + 6, 14, 9, 0.1, Math.PI, 0);
          ctx.fill();
        }
        if (nearEastBank) {
          const bankGrad = ctx.createLinearGradient(NILE_END, 0, NILE_END + 210, 0);
          bankGrad.addColorStop(0, 'rgba(26, 48, 34, 0.72)');
          bankGrad.addColorStop(0.35, 'rgba(42, 68, 34, 0.42)');
          bankGrad.addColorStop(1, 'rgba(32, 62, 34, 0)');
          ctx.fillStyle = bankGrad;
          ctx.fillRect(NILE_END, p.y, 210, 56);
          for (let gx = NILE_END + 14; gx <= NILE_END + 230; gx += 26) {
            drawBankGrassTuft(gx, p.y + 1, 0.85 + hash1(gx) * 0.55, gx);
          }
          ctx.fillStyle = '#5c4d3c';
          ctx.beginPath();
          ctx.ellipse(NILE_END + 14, p.y + 6, 14, 9, -0.1, Math.PI, 0);
          ctx.fill();
        }
      } else if (p.kind === 'wood') {
        // Wooden bridge planks with grain, nail heads & rope lashings
        ctx.fillStyle = '#4e2913';
        ctx.fillRect(p.x, p.y + 2, p.w, p.h);
        const plankW = 18;
        for (let bx = p.x; bx < p.x + p.w; bx += plankW) {
          const bw = Math.min(plankW - 1, p.x + p.w - bx);
          const shade = hash1(bx + idx * 17) > 0.5 ? '#8f5228' : '#7c4520';
          ctx.fillStyle = shade;
          ctx.fillRect(bx, p.y, bw, p.h - 2);
          ctx.fillStyle = '#c88246';
          ctx.fillRect(bx, p.y, bw, 4);
          // Nail studs
          ctx.fillStyle = '#2d160b';
          ctx.fillRect(bx + 3, p.y + 6, 2, 2);
          ctx.fillRect(bx + bw - 5, p.y + 6, 2, 2);
        }
        // Rope bindings on ends
        ctx.fillStyle = '#d8b478';
        ctx.fillRect(p.x + 2, p.y - 1, 5, p.h + 2);
        ctx.fillRect(p.x + p.w - 7, p.y - 1, 5, p.h + 2);
        ctx.strokeStyle = '#3b1f0f';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
        // Drape ornate market carpet on wider souk wooden bridges
        if (p.w >= 86) {
          const palettes = [
            ['#a12632', '#f7ca57', '#1c6d6b', '#fff0be'],
            ['#1d5e66', '#f2b844', '#8e2430', '#f6e1b2'],
            ['#732544', '#f6c453', '#277c7e', '#ffe9b8']
          ];
          drawWovenCarpet(p.x + 12, p.y + 1, p.w - 24, palettes[idx % palettes.length]);
        }
      } else if (p.kind === 'stone') {
        // Carved sandstone bridge with interlocking blocks, cracks & beveled rim
        ctx.fillStyle = '#5c381f';
        ctx.fillRect(p.x, p.y, p.w, p.h + 4);
        const bw = 28;
        for (let bx = p.x; bx < p.x + p.w; bx += bw) {
          const w = Math.min(bw - 2, p.x + p.w - bx);
          ctx.fillStyle = hash1(bx + idx * 11) > 0.5 ? '#c89254' : '#b77f45';
          ctx.fillRect(bx + 1, p.y + 1, w, p.h - 2);
          ctx.fillStyle = '#f0cc8b';
          ctx.fillRect(bx + 1, p.y + 1, w, 4);
          // Nubian geometric diamond notch
          ctx.fillStyle = '#6f4222';
          ctx.beginPath();
          ctx.moveTo(bx + w * 0.5, p.y + 7);
          ctx.lineTo(bx + w * 0.5 + 3, p.y + 10);
          ctx.lineTo(bx + w * 0.5, p.y + 13);
          ctx.lineTo(bx + w * 0.5 - 3, p.y + 10);
          ctx.closePath();
          ctx.fill();
        }
        // Underside shadow corbels
        ctx.fillStyle = '#8b572d';
        ctx.fillRect(p.x + 6, p.y + p.h, 12, 8);
        ctx.fillRect(p.x + p.w - 18, p.y + p.h, 12, 8);
        ctx.strokeStyle = '#522f18';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
        if (p.w >= 110) {
          drawWovenCarpet(p.x + 22, p.y + 1, p.w - 44, ['#6d233f', '#f6c453', '#1c6d6b', '#fff0be']);
        }
      } else if (p.kind === 'pier') {
        // Wooden Nile pier with weathered pilings, rope wraps & plank seams
        [p.x + 16, p.x + p.w - 28].forEach((px) => {
          ctx.fillStyle = '#4c2a17';
          ctx.fillRect(px, p.y + 10, 14, 98);
          ctx.fillStyle = '#734224';
          ctx.fillRect(px + 2, p.y + 10, 5, 98);
          // Damp waterline darkening
          ctx.fillStyle = 'rgba(18, 46, 52, 0.52)';
          ctx.fillRect(px, p.y + 34, 14, 72);
          // Coiled rope ring
          ctx.fillStyle = '#d7b476';
          ctx.fillRect(px - 1, p.y + 17, 16, 4);
          ctx.fillRect(px - 1, p.y + 22, 16, 3);
        });
        ctx.fillStyle = '#6f3e20';
        ctx.fillRect(p.x, p.y, p.w, 14);
        for (let bx = p.x; bx < p.x + p.w; bx += 16) {
          const w = Math.min(14, p.x + p.w - bx);
          ctx.fillStyle = hash1(bx * 0.7) > 0.5 ? '#9c5f32' : '#8b512a';
          ctx.fillRect(bx + 1, p.y + 1, w, 11);
          ctx.fillStyle = '#cf9154';
          ctx.fillRect(bx + 1, p.y + 1, w, 3.5);
          ctx.fillStyle = '#33190c';
          ctx.fillRect(bx + 4, p.y + 6, 2, 2);
        }
      } else if (p.kind === 'island') {
        // Layered Nile silt islet with wet rim, shoreline pebbles & swaying reeds
        ctx.fillStyle = '#4e331f';
        ctx.beginPath();
        ctx.ellipse(p.x + p.w / 2, p.y + 21, p.w / 2 + 4, 24, 0, Math.PI, 0, true);
        ctx.fill();
        ctx.fillStyle = '#8b5732';
        ctx.beginPath();
        ctx.ellipse(p.x + p.w / 2, p.y + 16, p.w / 2, 20, 0, Math.PI, 0, true);
        ctx.fill();
        ctx.fillStyle = '#d9a45f';
        ctx.beginPath();
        ctx.ellipse(p.x + p.w / 2, p.y + 6, p.w / 2, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        // Wet mossy shore rim & pebbles
        ctx.fillStyle = '#4e773e';
        ctx.fillRect(p.x + 12, p.y + 4, p.w - 24, 4);
        [22, 46, p.w - 30].forEach((ox) => {
          ctx.fillStyle = '#8b7358';
          ctx.beginPath();
          ctx.ellipse(p.x + ox, p.y + 10, 5, 2.5, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        // Bank grass tufts flanking the islet
        drawBankGrassTuft(p.x + 14, p.y + 4, 0.9, p.x + 1);
        drawBankGrassTuft(p.x + p.w - 14, p.y + 4, 0.9, p.x + 9);
        // Papyrus reeds with feathery tops
        [8, 18, p.w - 16, p.w - 8].forEach((rx, i) => {
          const sway = Math.sin(state.worldTime * 2.5 + i + p.x * 0.02) * 3.5;
          const topX = p.x + rx + sway;
          const topY = p.y - 28 - (i % 2) * 10;
          ctx.strokeStyle = '#2d6a44';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(p.x + rx, p.y + 4);
          ctx.lineTo(topX, topY);
          ctx.stroke();
          // Feathery umbel tuft
          ctx.strokeStyle = '#6da14a';
          ctx.lineWidth = 1.4;
          for (let f = -2; f <= 2; f++) {
            ctx.beginPath();
            ctx.moveTo(topX, topY);
            ctx.lineTo(topX + f * 3.2, topY - 4 - Math.abs(f) * 0.5);
            ctx.stroke();
          }
        });
      }
    });
  }

  function drawProps() {
    props.forEach((pr) => {
      if (pr.x < state.cameraX - 80 || pr.x > state.cameraX + viewW + 80) return;
      ctx.save();
      if (pr.kind === 'crate') {
        ctx.fillStyle = '#8c5328';
        ctx.fillRect(pr.x, pr.y, pr.w, pr.h);
        ctx.strokeStyle = '#472512';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(pr.x, pr.y, pr.w, pr.h);
        ctx.beginPath();
        ctx.moveTo(pr.x + 2, pr.y + 2);
        ctx.lineTo(pr.x + pr.w - 2, pr.y + pr.h - 2);
        ctx.moveTo(pr.x + pr.w - 2, pr.y + 2);
        ctx.lineTo(pr.x + 2, pr.y + pr.h - 2);
        ctx.stroke();
      } else if (pr.kind === 'pots') {
        ctx.fillStyle = '#b45a31';
        ctx.beginPath();
        ctx.ellipse(pr.x, pr.y - 16, 12, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(pr.x - 5, pr.y - 36, 10, 8);
        ctx.fillStyle = '#cf7a46';
        ctx.beginPath();
        ctx.ellipse(pr.x + 18, pr.y - 11, 9, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === 'spices') {
        const cols = ['#d43b2f', '#e5a323', '#6b2737'];
        cols.forEach((c, i) => {
          ctx.fillStyle = '#a37144';
          ctx.beginPath();
          ctx.arc(pr.x + i * 20, pr.y - 12, 10, 0, Math.PI);
          ctx.fill();
          ctx.fillStyle = c;
          ctx.beginPath();
          ctx.moveTo(pr.x + i * 20 - 10, pr.y - 12);
          ctx.lineTo(pr.x + i * 20, pr.y - 26);
          ctx.lineTo(pr.x + i * 20 + 10, pr.y - 12);
          ctx.closePath();
          ctx.fill();
        });
      } else if (pr.kind === 'jabana') {
        // Traditional Sudanese terracotta coffee pot
        ctx.fillStyle = '#4e2318';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 14, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(pr.x - 4, pr.y - 34, 8, 16);
        ctx.strokeStyle = '#f2c14e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pr.x + 11, pr.y - 16, 6, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
      } else if (pr.kind === 'lantern') {
        const flick = 0.85 + 0.12 * Math.sin(state.worldTime * 11 + pr.x) + 0.08 * Math.sin(state.worldTime * 23 + pr.x * 0.7);
        const rad = 38 * flick;
        const glow = ctx.createRadialGradient(pr.x, pr.y + 8, 2, pr.x, pr.y + 8, rad);
        glow.addColorStop(0, `rgba(255, 232, 130, ${0.78 * flick})`);
        glow.addColorStop(0.45, `rgba(255, 175, 62, ${0.32 * flick})`);
        glow.addColorStop(1, 'rgba(255, 150, 40, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y + 8, rad, 0, Math.PI * 2);
        ctx.fill();

        const lSway = Math.sin(state.worldTime * 2.4 + pr.x * 0.03) * 2.2;
        ctx.strokeStyle = '#3b2114';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pr.x, pr.y - 14);
        ctx.lineTo(pr.x + lSway * 0.5, pr.y);
        ctx.stroke();
        // Ornate wrought-iron cap, lantern cage & finial
        ctx.fillStyle = '#3b2114';
        ctx.beginPath();
        ctx.moveTo(pr.x - 9 + lSway, pr.y + 2);
        ctx.lineTo(pr.x + lSway, pr.y - 6);
        ctx.lineTo(pr.x + 9 + lSway, pr.y + 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(pr.x - 7 + lSway, pr.y + 2, 14, 15);
        ctx.fillStyle = '#ffe990';
        ctx.fillRect(pr.x - 4.5 + lSway, pr.y + 4, 9, 10);
        ctx.fillStyle = '#3b2114';
        ctx.fillRect(pr.x - 0.8 + lSway, pr.y + 4, 1.6, 10);
      } else if (pr.kind === 'pierPost') {
        ctx.fillStyle = '#57301b';
        ctx.fillRect(pr.x - 7, pr.y, 14, 52);
        ctx.fillStyle = '#f0d6a8';
        ctx.fillRect(pr.x - 8, pr.y + 12, 16, 5);
      } else if (pr.kind === 'obelisk') {
        ctx.fillStyle = '#bf864c';
        ctx.beginPath();
        ctx.moveTo(pr.x - 16, pr.y);
        ctx.lineTo(pr.x - 9, pr.y - 96);
        ctx.lineTo(pr.x, pr.y - 114);
        ctx.lineTo(pr.x + 9, pr.y - 96);
        ctx.lineTo(pr.x + 16, pr.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#6f4222';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (pr.kind === 'brazier') {
        ctx.fillStyle = '#4f2818';
        ctx.fillRect(pr.x - 10, pr.y - 36, 20, 36);
        ctx.fillRect(pr.x - 16, pr.y - 44, 32, 10);
        const flicker = Math.sin(state.worldTime * 14 + pr.x) * 4;
        const glow = ctx.createRadialGradient(pr.x, pr.y - 54, 4, pr.x, pr.y - 54, 46);
        glow.addColorStop(0, 'rgba(255, 224, 110, 0.78)');
        glow.addColorStop(1, 'rgba(235, 92, 24, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 54, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff8c24';
        ctx.beginPath();
        ctx.moveTo(pr.x - 11, pr.y - 42);
        ctx.quadraticCurveTo(pr.x + flicker, pr.y - 74, pr.x + 11, pr.y - 42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffe980';
        ctx.beginPath();
        ctx.moveTo(pr.x - 6, pr.y - 42);
        ctx.quadraticCurveTo(pr.x + flicker * 0.6, pr.y - 62, pr.x + 6, pr.y - 42);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawNileWater() {
    if (NILE_END < state.cameraX - 80 || NILE_START > state.cameraX + viewW + 80) return;
    const x1 = Math.max(NILE_START - 24, state.cameraX - 20);
    const x2 = Math.min(NILE_END + 24, state.cameraX + viewW + 20);
    const waterY = GROUND_Y + 26;

    // Deep shimmering Nile gradient
    const wg = ctx.createLinearGradient(0, waterY, 0, VIRT_H);
    wg.addColorStop(0, '#2a7f96');
    wg.addColorStop(0.32, '#1d5d73');
    wg.addColorStop(1, '#0e2d3b');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(x1, VIRT_H);
    for (let x = x1; x <= x2 + 16; x += 16) {
      const wy = waterY + Math.sin(x * 0.03 + state.worldTime * 3.1) * 4.5;
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(x2, VIRT_H);
    ctx.closePath();
    ctx.fill();

    // Sunset golden shimmer reflections + animated water sparkles
    ctx.strokeStyle = 'rgba(255, 212, 118, 0.62)';
    ctx.lineWidth = 2.5;
    for (let row = 0; row < 4; row++) {
      const ry = waterY + 10 + row * 13;
      for (let x = Math.floor(x1 / 68) * 68; x < x2; x += 68) {
        const shift = Math.sin(state.worldTime * 2.2 + x * 0.05 + row) * 10;
        ctx.beginPath();
        ctx.moveTo(x + shift, ry);
        ctx.lineTo(x + 28 + shift, ry);
        ctx.stroke();
      }
    }
    // Twinkling water sparkles
    for (let sx = Math.floor(x1 / 54) * 54; sx < x2; sx += 54) {
      const tw = Math.sin(state.worldTime * 4.8 + sx * 0.17);
      if (tw > 0.45) {
        ctx.fillStyle = `rgba(255, 248, 200, ${(tw - 0.45) * 1.6})`;
        const sy = waterY + 8 + hash1(sx) * 42;
        ctx.beginPath();
        ctx.arc(sx + tw * 5, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawFeluccaBoat(b) {
    if (b.x + b.w < state.cameraX - 100 || b.x > state.cameraX + viewW + 100) return;
    ctx.save();
    const cx = b.x + b.w * 0.5;
    const deckY = b.y;
    const gust = windGust(state.worldTime);

    // Subtle soft sail reflection shimmering in the Nile below hull
    ctx.fillStyle = 'rgba(255, 232, 180, 0.14)';
    ctx.beginPath();
    ctx.ellipse(cx + 8, GROUND_Y + 46, 46, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mast & rigging lines
    ctx.strokeStyle = '#532c19';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 4, deckY + 6);
    ctx.lineTo(cx - 4, deckY - 122);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(62, 32, 18, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 4, deckY - 118);
    ctx.lineTo(b.x + 8, deckY - 1);
    ctx.moveTo(cx - 4, deckY - 118);
    ctx.lineTo(b.x + b.w - 10, deckY - 1);
    ctx.stroke();

    // Fluttering pennant flag atop mast
    const pWave = Math.sin(state.worldTime * 7 + b.bobPhase) * 4;
    ctx.fillStyle = b.stripe;
    ctx.beginPath();
    ctx.moveTo(cx - 4, deckY - 122);
    ctx.lineTo(cx - 28, deckY - 116 + pWave);
    ctx.lineTo(cx - 4, deckY - 110);
    ctx.closePath();
    ctx.fill();

    // Billowing triangular Sudanese lateen sail with cloth seams
    const puff = Math.sin(state.worldTime * 2.6 + b.bobPhase) * (5 + gust * 4);
    ctx.fillStyle = b.sailColor;
    ctx.beginPath();
    ctx.moveTo(cx - 2, deckY - 116);
    ctx.quadraticCurveTo(cx + 58 + puff, deckY - 70, cx + 64, deckY - 18);
    ctx.quadraticCurveTo(cx + 12, deckY - 26, cx - 26, deckY - 24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(130, 82, 42, 0.35)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    // Subtle sunlit seam curve
    ctx.strokeStyle = 'rgba(205, 165, 108, 0.45)';
    ctx.beginPath();
    ctx.moveTo(cx + 18, deckY - 70);
    ctx.quadraticCurveTo(cx + 26 + puff * 0.4, deckY - 46, cx + 22, deckY - 22);
    ctx.stroke();

    // Diagonal spar boom
    ctx.strokeStyle = '#63371e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - 30, deckY - 24);
    ctx.lineTo(cx + 42, deckY - 134);
    ctx.stroke();

    // Hull with plank shading
    const hullGrad = ctx.createLinearGradient(0, deckY, 0, deckY + 42);
    hullGrad.addColorStop(0, '#854b26');
    hullGrad.addColorStop(1, '#4a2612');
    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.moveTo(b.x - 10, deckY);
    ctx.lineTo(b.x + b.w + 10, deckY);
    ctx.quadraticCurveTo(b.x + b.w - 6, deckY + 42, cx, deckY + 42);
    ctx.quadraticCurveTo(b.x + 6, deckY + 42, b.x - 10, deckY);
    ctx.closePath();
    ctx.fill();

    // Painted accent stripe along the hull
    ctx.fillStyle = b.stripe;
    ctx.fillRect(b.x + 4, deckY + 8, b.w - 8, 8);
    // Bright wooden deck rim
    ctx.fillStyle = '#d39757';
    ctx.fillRect(b.x - 2, deckY - 2, b.w + 4, 8);
    ctx.restore();
  }

  function drawCheckpoint(cp) {
    if (cp.x < state.cameraX - 60 || cp.x > state.cameraX + viewW + 60) return;
    ctx.save();
    ctx.fillStyle = '#4e2817';
    ctx.fillRect(cp.x - 4, cp.y - 68, 8, 68);
    ctx.fillStyle = '#f6c453';
    ctx.fillRect(cp.x - 9, cp.y - 72, 18, 6);

    // Pennant / lantern top
    const lit = cp.active;
    if (lit) {
      const g = ctx.createRadialGradient(cp.x, cp.y - 54, 4, cp.x, cp.y - 54, 46);
      g.addColorStop(0, 'rgba(255, 232, 118, 0.85)');
      g.addColorStop(1, 'rgba(246, 172, 48, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y - 54, 46, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = lit ? '#ffd84d' : '#6c4f41';
    ctx.beginPath();
    ctx.arc(cp.x, cp.y - 54, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3b2114';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Small woven flag
    const wave = Math.sin(state.worldTime * 6 + cp.x) * 4;
    ctx.fillStyle = lit ? '#1d8a7e' : '#7b433b';
    ctx.beginPath();
    ctx.moveTo(cp.x + 4, cp.y - 66);
    ctx.lineTo(cp.x + 32, cp.y - 58 + wave);
    ctx.lineTo(cp.x + 4, cp.y - 46);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGoalFlag() {
    if (GOAL_X < state.cameraX - 100 || GOAL_X > state.cameraX + viewW + 100) return;
    ctx.save();
    const x = GOAL_X;
    const baseY = GROUND_Y;

    // Pedestal
    ctx.fillStyle = '#c88d4f';
    ctx.fillRect(x - 24, baseY - 16, 48, 16);
    ctx.fillStyle = '#f5e0b4';
    ctx.fillRect(x - 26, baseY - 20, 52, 6);

    // Tall golden flagpole
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(x - 4, baseY - 210, 8, 192);
    ctx.beginPath();
    ctx.arc(x, baseY - 214, 10, 0, Math.PI * 2);
    ctx.fill();

    // Waving celebratory victory banner (original Sudanese-inspired festive palette)
    const w = Math.sin(state.worldTime * 5.2) * 8;
    ctx.fillStyle = '#1d7a6e';
    ctx.beginPath();
    ctx.moveTo(x + 4, baseY - 206);
    ctx.quadraticCurveTo(x + 48, baseY - 212 + w * 0.6, x + 98, baseY - 198 + w);
    ctx.lineTo(x + 82, baseY - 170 + w * 0.8);
    ctx.lineTo(x + 98, baseY - 142 + w);
    ctx.quadraticCurveTo(x + 48, baseY - 150 + w * 0.5, x + 4, baseY - 142);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffd86d';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Golden crescent/diamond emblem
    ctx.fillStyle = '#ffe58f';
    ctx.beginPath();
    ctx.moveTo(x + 44, baseY - 190 + w * 0.4);
    ctx.lineTo(x + 56, baseY - 174 + w * 0.4);
    ctx.lineTo(x + 44, baseY - 158 + w * 0.4);
    ctx.lineTo(x + 32, baseY - 174 + w * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCollectibles() {
    collectibles.forEach((c) => {
      if (c.collected) return;
      if (c.x < state.cameraX - 30 || c.x > state.cameraX + viewW + 30) return;
      ctx.save();
      if (c.type === 'coin' && ART.IMG.bead) {
        ART.drawBead(ctx, c.x, c.y - 4, state.worldTime + c.phase * 0.3, false);
      } else if (c.type === 'coin') {
        const spin = Math.cos(c.phase * 1.15);
        const rx = Math.max(3, 10.5 * Math.abs(spin));
        // Soft gold halo
        ctx.fillStyle = 'rgba(255, 224, 92, 0.28)';
        ctx.beginPath();
        ctx.arc(c.x, c.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8c537';
        ctx.strokeStyle = '#8b5714';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, rx, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Embossed inner ring + diamond + diagonal shine sweep
        if (rx > 5.2) {
          ctx.strokeStyle = 'rgba(255, 245, 185, 0.72)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, rx * 0.65, 7.2, 0, 0, Math.PI * 2);
          ctx.stroke();
          // Shine sweep band
          const sweep = ((state.worldTime * 1.4 + c.x * 0.01) % 2.4) - 0.8;
          if (sweep >= -0.6 && sweep <= 0.6) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
            ctx.beginPath();
            ctx.ellipse(c.x + sweep * rx * 0.7, c.y - sweep * 4, Math.max(1.5, rx * 0.22), 5.2, 0.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        // Plump glossy fresh Sudanese dates cluster with gentle pendulum tilt
        const tilt = Math.sin(c.phase * 0.75) * 0.14;
        ctx.translate(c.x, c.y);
        ctx.rotate(tilt);
        ctx.fillStyle = 'rgba(240, 152, 60, 0.3)';
        ctx.beginPath();
        ctx.arc(0, 0, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3f7d3a';
        ctx.beginPath();
        ctx.ellipse(0, -10.5, 6.5, 3, -0.3, 0, Math.PI * 2);
        ctx.fill();
        const offsets = [[-5.5, 2.2], [5.5, 2.2], [0, -2.8]];
        offsets.forEach(([ox, oy]) => {
          ctx.fillStyle = '#8b2f16';
          ctx.beginPath();
          ctx.ellipse(ox, oy, 6.2, 8.8, ox * 0.04, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e07b28';
          ctx.beginPath();
          ctx.ellipse(ox - 1.2, oy - 1, 3.6, 5.4, ox * 0.04, 0, Math.PI * 2);
          ctx.fill();
          // Glossy curved specular highlight
          ctx.fillStyle = '#ffe5b0';
          ctx.beginPath();
          ctx.ellipse(ox - 2.3, oy - 3.2, 1.8, 3.1, -0.25, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();
    });
  }

  function drawEnemy(e) {
    if (!e.alive && e.deathTimer <= 0) return;
    if (e.x < state.cameraX - 80 || e.x > state.cameraX + viewW + 80) return;
    const groundY = findGroundYUnder(e.x, e.y);
    const height = Math.max(0, groundY - e.y);
    const shScale = Math.max(0.32, 1 - height / 260);
    ctx.save();
    ctx.fillStyle = `rgba(22, 10, 6, ${0.3 * shScale})`;
    ctx.beginPath();
    ctx.ellipse(e.x, groundY, (e.type === 'falcon' ? 22 : 18) * shScale, 4.8 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();
    const dead = !e.alive, tt = e.anim / 7;
    if (dead) ctx.globalAlpha = Math.max(0, e.deathTimer / 0.52);
    if (e.hitFlash > 0) ctx.filter = 'brightness(1.8)';
    if (e.type === 'guard') ART.drawMist(ctx, e.x, e.y, tt, e.facing, dead ? 1 : 0, false);
    else if (e.type === 'scorpion') { if (!ART.spr(ctx, dead ? 'scorpion_flat' : 'scorpion', e.x, e.y, 0.95, e.facing < 0)) ART.drawBug(ctx, e.x, e.y, tt, e.facing, dead ? 1 : 0); }
    else { const tilt = Math.max(-0.35, Math.min(0.35, (e.y - e.baseY) * 0.006)); if (!ART.spr(ctx, dead ? 'falcon_flat' : 'falcon', e.x, e.y + 4 + Math.sin(e.anim * 0.5) * 3, 0.95, e.facing < 0, dead ? 0 : tilt * (e.facing < 0 ? -1 : 1))) ART.drawMist(ctx, e.x, e.y, tt, e.facing, dead ? 1 : 0, true); }
    ctx.filter = 'none';
    if (dead) { // calmed: a soft golden glow lifts away
      const k = 1 - e.deathTimer / 0.52;
      ctx.globalAlpha = (1 - k) * 0.7; ctx.fillStyle = '#FFE58A';
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(e.x + Math.sin(i * 1.7 + k * 4) * 14, e.y - e.h * 0.6 - k * 40 - i * 6, 3, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }

  // the fennec runs a few steps behind Nour, replaying his path (so it rides the felucca and the roofs too)
  const trail = [];
  const buddy = { x: 80, y: GROUND_Y, dir: 1, moving: false, air: false };
  function updateBuddy() {
    trail.push({ x: hero.x, y: hero.y, g: hero.onGround, f: hero.facing });
    if (trail.length > 90) trail.shift();
    const p = trail[Math.max(0, trail.length - 16)];
    const tx = p.x - p.f * 30;
    buddy.moving = Math.abs(tx - buddy.x) > 0.6;
    if (buddy.moving) buddy.dir = Math.sign(tx - buddy.x);
    else buddy.dir = hero.facing;
    buddy.x = tx; buddy.y = p.y; buddy.air = !p.g;
  }
  function resetBuddy() { trail.length = 0; buddy.x = hero.x - 30; buddy.y = hero.y; }
  function heroPose() {
    if (hero.celebrating || state.mode === 'win') return 'cheer';
    if (hero.invulnTimer > 1.15) return 'hurt';
    if (!hero.onGround) return hero.vy < 0 ? 'jump' : 'fall';
    if (Math.abs(hero.vx) > 40) return 'run';
    return 'idle';
  }
  function drawHero() {
    const shadowY = findGroundYUnder(hero.x, hero.y);
    const alt = Math.max(0, shadowY - hero.y);
    const shScale = Math.max(0.28, 1 - alt / 220);
    ctx.save();
    // the fennec
    if (window.ART && ART.IMG.buddy_idle) {
      ctx.fillStyle = 'rgba(22, 10, 6, 0.25)';
      ctx.beginPath(); ctx.ellipse(buddy.x, findGroundYUnder(buddy.x, buddy.y), 14, 4, 0, 0, Math.PI * 2); ctx.fill();
      ART.drawBuddy(ctx, buddy.x, buddy.y, state.worldTime, buddy.dir, false, state.mode === 'win' ? 'happy' : buddy.air ? 'air' : buddy.moving ? 'run' : 'idle');
    }
    ctx.fillStyle = `rgba(22, 10, 6, ${0.34 * shScale})`;
    ctx.beginPath(); ctx.ellipse(hero.x, shadowY, 19 * shScale, 5 * shScale, 0, 0, Math.PI * 2); ctx.fill();
    if (hero.invulnTimer > 0 && Math.floor(hero.invulnTimer * 16) % 2 === 0) ctx.globalAlpha = 0.5;
    // the staff swing: a golden arc in front of Nour
    if (hero.attackTimer > 0) {
      const k = 1 - hero.attackTimer / 0.24, a0 = -1.9 + k * 2.6, f = hero.facing;
      ctx.save(); ctx.translate(hero.x + f * 6, hero.y - 32); ctx.scale(f, 1);
      ctx.strokeStyle = `rgba(255, 228, 120, ${0.9 * (1 - k)})`; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, 44, a0 - 1.1, a0); ctx.stroke();
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.8 * (1 - k)})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 44, a0 - 0.7, a0); ctx.stroke();
      ctx.strokeStyle = '#7A4A1C'; ctx.lineWidth = 4.5; // the staff itself
      ctx.beginPath(); ctx.moveTo(Math.cos(a0) * 8, Math.sin(a0) * 8); ctx.lineTo(Math.cos(a0) * 50, Math.sin(a0) * 50); ctx.stroke();
      ctx.restore();
    }
    const sq = Math.max(0, Math.min(1, (1 - hero.squashY) * 2.5));
    ctx.translate(hero.x, hero.y); ctx.scale(1.04, 1.04);
    ART.drawHero(ctx, { x: 0, y: 0, dir: hero.facing, pose: heroPose(), phase: hero.runAnim, t: state.worldTime, speed: Math.min(1, Math.abs(hero.vx) / 305), blink: false, squash: sq, form: {} });
    ctx.restore();
  }

  function drawParticlesAndPopups() {
    particles.forEach((p) => {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      if (p.kind === 'ring') {
        const radius = p.r + (1 - a) * 28;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3 * a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === 'star') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + (1 - a) * 2.5);
        const s = p.r * (0.55 + 0.55 * a);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const rad = k % 2 === 0 ? s * 1.4 : s * 0.45;
          const ang = (k * Math.PI) / 4;
          if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.kind === 'smoke') {
        const rad = p.r * (1.2 - 0.3 * a);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = a * 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.5 + 0.5 * a), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    confetti.forEach((c) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    });

    ctx.font = 'bold 16px "Segoe UI", Tahoma, Arial, sans-serif';
    ctx.textAlign = 'center';
    popups.forEach((p) => {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = a;
      ctx.strokeStyle = 'rgba(28, 12, 8, 0.85)';
      ctx.lineWidth = 4;
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
    });
    ctx.globalAlpha = 1;
  }

  function drawForegroundAtmosphere() {
    // Floating golden sunset dust motes
    dustMotes.forEach((m) => {
      const sx = ((m.x - state.cameraX * 1.1) % viewW + viewW) % viewW;
      ctx.fillStyle = `rgba(255, 224, 148, ${m.alpha})`;
      ctx.beginPath();
      ctx.arc(sx, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Wind-blown leaves & warm blossom petals drifting across foreground
    petals.forEach((p) => {
      const sx = ((p.x - state.cameraX * 0.65) % (viewW + 100) + (viewW + 100)) % (viewW + 100) - 50;
      ctx.save();
      ctx.translate(sx, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.w, p.h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Subtle warm sunset vignette
    const vig = ctx.createRadialGradient(viewW * 0.5, VIRT_H * 0.5, VIRT_H * 0.35, viewW * 0.5, VIRT_H * 0.5, viewW * 0.75);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(28, 10, 18, 0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewW, VIRT_H);
  }

  function render() {
    const scaleX = canvas.width / viewW;
    const scaleY = canvas.height / VIRT_H;
    ctx.save();
    ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

    // 1. Sunset sky & parallax backgrounds
    drawSkyAndParallax();

    // 2. World space camera transform + micro screen shake
    const tr = Math.min(1, state.shake / 10), sk = tr * tr * (REDUCED ? 3 : 9), wt = state.worldTime;
    const shakeX = sk ? sk * (Math.sin(wt * 47) * 0.6 + Math.sin(wt * 83) * 0.4) : 0;
    const shakeY = sk ? sk * (Math.sin(wt * 59 + 1) * 0.6 + Math.sin(wt * 97) * 0.4) : 0;
    ctx.save();
    ctx.translate(-Math.round(state.cameraX) + shakeX, shakeY);

    // Background palms behind structures
    palms.forEach((p) => { if (p.bg) drawPalm(p); });
    houses.forEach(drawHouse);
    arches.forEach(drawArch);
    drawBanners();
    stalls.forEach(drawStall);
    palms.forEach((p) => { if (!p.bg) drawPalm(p); });
    drawPlatforms();
    drawNileWater();
    movingBoats.forEach(drawFeluccaBoat);
    drawProps();
    checkpoints.forEach(drawCheckpoint);
    drawGoalFlag();
    drawCollectibles();
    enemies.forEach(drawEnemy);
    drawHero();
    drawParticlesAndPopups();

    ctx.restore();

    // 3. Foreground dust motes & warm vignette
    drawForegroundAtmosphere();

    ctx.restore();
  }

  /* =====================================================================
   * 11. MAIN LOOP
   * ===================================================================== */
  initAmbient();
  resetGame();
  applyLang();
  ART.loadSprites('img/sprites/');
  window.__souq = { get state() { return state; }, hero, enemies, collectibles, startGame, step: dt => update(dt), save };

  let lastTime = performance.now();
  function frame(now) {
    const rawDt = (now - lastTime) / 1000;
    lastTime = now;
    const dt = Math.min(rawDt, 0.05);
    update(dt);
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
