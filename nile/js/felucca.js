/* Felucca Race (سباق الفلوكة) — a top-down river sailing race in the world of Nile Adventure.
   Nour and the fennec sail a felucca up the Nile against three rival boats, town to town from the Mogran in
   Khartoum to Kosti. Speed comes from the heading relative to the wind through a simple polar curve; the sail
   trims itself, so the one decision is the heading. Straight into the wind the sail luffs, so a headwind means
   tacking. The current pushes downstream, strongest mid-river.
   Board 1280x720. The world scrolls vertically: d = distance upstream, drawn at canvas y = -d. */
(function () {
  'use strict';
  const TXT = {
    ar: {
      title: 'سباق الفلوكة', subtitle: 'شراع على النيل', win: 'وصلت المرسى!', over: 'المركز الرابع',
      story: 'سباق الفلوكات ينطلق على النيل من المقرن إلى كوستي! وجّه الفلوكة بزاوية مناسبة للريح، وتفادَ الصخور وفرس النهر، واسبق «النسيم» و«ود البلد» و«الفجر» إلى المرسى.',
      how1: 'اسحب إصبعك يمينًا أو يسارًا في أي مكان على الشاشة لتدير الدفّة؛ تستدير الفلوكة بقدر حركة إصبعك. ويمكنك استعمال السهمين.',
      how2: 'سهم الريح في الزاوية يبيّن اتجاهها. الشراع يضبط نفسه، فإذا توهّج فأنت على اتجاه سريع. لا تتجه نحو الريح مباشرة، فالشراع يرفرف وتقف الفلوكة.',
      how3: 'إذا كانت الريح أمامك فتعرّج يمينًا ويسارًا بزاوية. التيار يدفعك إلى الخلف، وهو أقوى في وسط النهر وأضعف قرب الضفاف.',
      how4: 'الصخور وفرس النهر والجذوع والشباك تبطئك، وكذلك الرمل وورد النيل. التقط النفحات لتنطلق والخرز للنقاط. المركز الأول بثلاث نجوم!',
      names: ['المقرن', 'توتي', 'أم درمان', 'شندي', 'المتمة', 'مروي', 'كريمة', 'الدبة', 'دنقلا', 'كرمة', 'وادي حلفا', 'الدامر', 'ود مدني', 'سنار', 'كوستي'],
      pos: 'المركز {n}', go: 'انطلق!', r0: 'النسيم', r1: 'ود البلد', r2: 'الفجر', you: 'أنت', wind: 'الريح',
      hDrag: 'اسحب يمينًا ويسارًا لتوجيه الفلوكة', hGust: 'التقط النفحة لتنطلق بسرعة!', hGlow: 'الشراع المتوهّج يعني أنك على اتجاه سريع',
      hCross: 'ريح جانبية! الشراع ممتلئ والفلوكة سريعة', hTack: 'الريح أمامك! تعرّج يمينًا ويسارًا بزاوية',
      hHippo: 'فقاعات! فرس النهر سيطفو هنا', hNet: 'شباك الصيادين تبطئك، دُر حول طرفها', hHyac: 'ورد النيل يبطئك، تفادَه',
      hLog: 'جذع طافٍ ينزل مع التيار!', hRocks: 'صخور الشلال! اتبع الممر بينها', hLake: 'بحيرة واسعة ورياح متقلّبة! راقب سهم الريح',
      hNight: 'سباق ليلي! الفوانيس تضيء الطريق', hSand: 'الرمل يبطئك', hIsland: 'جزيرة توتي! اختر أحد الممرّين',
      hCur: 'التيار قوي في النيل الأزرق، وهو أضعف قرب الضفاف', windShift: 'الريح ستتغيّر!', gust: 'نفحة!', up: 'المركز {n}!',
      p1: 'المركز الأول!', p2: 'المركز الثاني!', p3: 'المركز الثالث!',
      loseHit: 'كدت تلحق بهم! دُر حول الصخور وفرس النهر، فكل اصطدام يبطئك.',
      loseLuff: 'كدت تلحق بهم! إذا كانت الريح أمامك فتعرّج بزاوية ولا تتجه نحوها مباشرة.',
      loseGen: 'كدت تلحق بهم! أبقِ الشراع متوهّجًا وابتعد عن تيار وسط النهر القوي.'
    },
    en: {
      title: 'Felucca Race', subtitle: 'Sails on the Nile', win: 'Reached the pier!', over: 'Fourth place',
      story: 'The felucca race is on, from the Mogran to Kosti! Point your felucca at a good angle to the wind, dodge the rocks and the hippos, and beat «The Breeze», «Son of the Village» and «The Dawn» to the pier.',
      how1: 'Drag left or right anywhere on the screen to turn the rudder; the felucca turns as far as your finger moves. The arrow keys work too.',
      how2: 'The wind arrow in the corner shows the wind. The sail trims itself: when it glows you are on a fast heading. Never point straight into the wind: the sail flaps and the boat stops.',
      how3: 'When the wind is ahead, zigzag left and right at an angle. The current pushes you back; it is strongest mid-river and weakest near the banks.',
      how4: 'Rocks, hippos, logs and nets slow you down, and so do sandbars and water hyacinth. Catch the gusts to speed up and the beads for points. First place earns three stars!',
      names: ['Mogran', 'Tuti', 'Omdurman', 'Shendi', 'Metemma', 'Merowe', 'Karima', 'Debba', 'Dongola', 'Kerma', 'Wadi Halfa', 'Ed Damer', 'Wad Madani', 'Sennar', 'Kosti'],
      pos: 'Place {n}', go: 'Go!', r0: 'The Breeze', r1: 'Son of the Village', r2: 'The Dawn', you: 'You', wind: 'Wind',
      hDrag: 'Drag left and right to steer the felucca', hGust: 'Catch the gust for a burst of speed!', hGlow: 'A glowing sail means a fast heading',
      hCross: 'Crosswind! The sail fills and the felucca flies', hTack: 'Wind ahead! Zigzag left and right at an angle',
      hHippo: 'Bubbles! A hippo is about to surface', hNet: 'Fishing nets slow you down, sail round the end', hHyac: 'Water hyacinth slows you down, avoid it',
      hLog: 'A log is floating down the river!', hRocks: 'Cataract rocks! Follow the channel between them', hLake: 'A wide lake and shifting winds! Watch the wind arrow',
      hNight: 'Night race! Lanterns light the way', hSand: 'Sandbars slow you down', hIsland: 'Tuti Island! Pick one of the two channels',
      hCur: 'The Blue Nile runs fast; the current is weaker near the banks', windShift: 'The wind is changing!', gust: 'Gust!', up: 'Place {n}!',
      p1: 'First place!', p2: 'Second place!', p3: 'Third place!',
      loseHit: 'So close! Steer round the rocks and the hippos: every bump slows you down.',
      loseLuff: 'So close! When the wind is ahead, zigzag at an angle instead of pointing straight into it.',
      loseGen: 'So close! Keep the sail glowing and stay out of the strong mid-river current.'
    }
  };

  /* ------------------------------------------------------------- tuning */
  const PI = Math.PI, TAU = PI * 2, INK = '#2B1A12', FONT = 'Baloo, system-ui, sans-serif';
  const V0 = 250;          // boat speed (px/s) at full wind on the best heading
  const TURN = 2.3;        // rudder: fastest turn (rad/s)
  const MAXH = 1.75;       // the bow stays within 100 degrees of upstream
  const GAIN = 0.0075;     // drag: radians of heading per board px of finger travel
  const KEYTURN = 1.9;     // arrow keys (rad/s)
  const BOW = 22, HR = 13; // the hull collides as two circles of radius HR at +-BOW along the heading
  const D0 = -1400, SEG = 400, BLEND = 180, RS = 1.5, WK = 26, PMAX = 360, FN = 46, WLN = 26;
  // polar curve: true wind angle in degrees (0 = straight into the wind, 180 = wind from behind) -> share of top speed
  const POL = [0, 0, 20, .05, 30, .22, 38, .55, 45, .74, 55, .85, 70, .93, 90, .98, 110, 1, 130, 1, 150, .95, 165, .9, 180, .86];
  const PLUT = new Float32Array(181);
  for (let a = 0, i = 2; a <= 180; a++) { while (POL[i] < a) i += 2; const k = (a - POL[i - 2]) / (POL[i] - POL[i - 2]); PLUT[a] = POL[i - 1] + (POL[i + 1] - POL[i - 1]) * k; }
  const polar = twa => PLUT[Math.min(180, Math.max(0, Math.round(twa * 57.29578)))];
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const wrap = a => { a = (a + PI) % TAU; if (a < 0) a += TAU; return a - PI; };
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function shuffle(a, R) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ------------------------------------------------------------- levels */
  // wind: [start as a share of the course, direction the wind blows TOWARD in degrees (0 = upstream, up the screen;
  // 90 = to the right; 180 = down the river, a headwind), strength 0..1]. haz: how many of each hazard.
  // garden: cataract rock gardens; q: the rivals' sailing skill; tut: one-time hints for this race.
  const LEVELS = [
    { name: 0, len: 5600, W: 340, mean: 40, cur: 14, th: 'mogran', q: .35, tut: ['drag', 'gust', 'glow', 'sand'], wind: [[0, 0, .6]], haz: { rock: 3, sand: 2 }, gust: 3, bead: 3 },
    { name: 1, len: 6400, W: 330, mean: 50, cur: 16, th: 'city', q: .40, tut: ['island'], island: [.32, .6], wind: [[0, 0, .62], [.56, 20, .66]], haz: { rock: 3, sand: 3 }, gust: 3, bead: 4 },
    { name: 2, len: 7000, W: 320, mean: 60, cur: 18, th: 'city', q: .44, tut: ['hyac'], marks: [['mahdi', .9, -1]], wind: [[0, -15, .64], [.5, 25, .7]], haz: { rock: 3, sand: 2, hyac: 3 }, gust: 3, bead: 4 },
    { name: 3, len: 7400, W: 320, mean: 60, cur: 20, th: 'sahel', q: .48, tut: ['cross', 'log'], wind: [[0, 0, .64], [.3, 90, .7], [.68, 50, .72]], haz: { rock: 4, sand: 2, hyac: 2, log: 3 }, gust: 3, bead: 4 },
    { name: 4, len: 8000, W: 310, mean: 70, cur: 20, th: 'sahel', q: .52, tut: ['net'], wind: [[0, 75, .7], [.36, -90, .72], [.72, -35, .74]], haz: { rock: 4, sand: 2, hyac: 2, log: 2, net: 3 }, gust: 4, bead: 5 },
    { name: 5, len: 8400, W: 330, mean: 60, cur: 18, th: 'north', q: .55, tut: ['tack'], marks: [['pyramids', .17, 1], ['pyramids', .6, 1], ['pyramids', .67, -1]], wind: [[0, 15, .7], [.3, 180, .72], [.54, 130, .72], [.78, 30, .7]], haz: { rock: 4, sand: 3, log: 2, net: 2 }, gust: 4, bead: 5 },
    { name: 6, len: 9000, W: 320, mean: 70, cur: 20, th: 'north', q: .58, tut: ['hippo'], marks: [['barkal', .88, -1]], wind: [[0, 45, .72], [.24, 165, .74], [.48, -100, .72], [.72, -165, .75]], haz: { rock: 4, sand: 3, log: 2, net: 2, hippo: 2 }, gust: 4, bead: 5 },
    { name: 7, len: 9400, W: 310, mean: 80, cur: 22, th: 'dunes', q: .61, wind: [[0, -60, .72], [.25, 100, .75], [.5, 175, .72], [.75, 20, .74]], haz: { rock: 4, sand: 3, hyac: 3, log: 2, net: 3, hippo: 2 }, gust: 5, bead: 5 },
    { name: 8, len: 9800, W: 300, mean: 70, cur: 24, th: 'north', q: .64, tut: ['rocks'], garden: 2, wind: [[0, 30, .72], [.4, -150, .74], [.6, 90, .76]], haz: { rock: 3, sand: 2, log: 2, net: 2, hippo: 1 }, gust: 5, bead: 6 },
    { name: 9, len: 10200, W: 300, mean: 70, cur: 24, th: 'north', q: .67, garden: 3, marks: [['deffufa', .92, 1]], wind: [[0, -20, .74], [.31, 150, .76], [.42, -90, .74], [.58, 160, .76], [.69, 60, .76]], haz: { rock: 3, sand: 2, hyac: 2, log: 2, hippo: 2 }, gust: 5, bead: 6 },
    { name: 10, len: 10800, W: 560, mean: 40, cur: 7, th: 'lake', q: .70, tut: ['lake'], islets: 3, wind: [[0, 10, .85], [.12, 120, .9], [.24, -60, .95], [.36, 170, .9], [.48, 60, .95], [.6, -140, .9], [.72, 100, 1], [.84, -20, .9]], haz: { palm: 7, rock: 5, log: 4 }, gust: 7, bead: 6 },
    { name: 11, len: 10400, W: 320, mean: 70, cur: 22, th: 'night', q: .73, tut: ['night'], wind: [[0, 0, .72], [.25, 120, .74], [.5, -170, .74], [.75, -60, .76]], haz: { rock: 5, sand: 3, net: 3, log: 2, hippo: 2 }, gust: 5, bead: 6 },
    { name: 12, len: 11000, W: 300, mean: 80, cur: 32, th: 'blue', q: .76, tut: ['cur'], wind: [[0, -30, .76], [.2, 90, .78], [.42, 180, .76], [.64, -100, .78], [.84, 20, .78]], haz: { rock: 6, sand: 2, hyac: 3, net: 3, log: 4, hippo: 2 }, gust: 6, bead: 6 },
    { name: 13, len: 11400, W: 320, mean: 70, cur: 28, th: 'sennar', q: .79, tut: ['hippo'], wind: [[0, 20, .76], [.25, -170, .78], [.5, 80, .78], [.75, 150, .78]], haz: { hippo: 10, rock: 3, sand: 2, hyac: 2, log: 2 }, gust: 6, bead: 7 },
    { name: 14, len: 14000, W: 340, mean: 80, cur: 20, th: 'white', q: .82, garden: 1, wind: [[0, 0, .76], [.14, 90, .8], [.28, 175, .78], [.42, -60, .82], [.56, -170, .8], [.7, 110, .82], [.85, 10, .82]], haz: { rock: 5, sand: 3, hyac: 4, net: 3, log: 3, hippo: 5 }, gust: 8, bead: 8 }
  ];
  // land, valley strip, water (base / deep channel / shallows), green strip width, house style
  const THEMES = {
    mogran: { sand: '#E5CB93', green: '#8FB35A', water: '#4C8EBC', deep: '#2E6C9A', shal: '#7FB6D4', strip: 210, house: 'city', alt: '#A9824E' },
    city: { sand: '#E5CB93', green: '#8FB35A', water: '#4A8CB6', deep: '#2F6E9C', shal: '#7DB3D2', strip: 210, house: 'city' },
    sahel: { sand: '#E8CC8E', green: '#93B25B', water: '#4A8DB5', deep: '#2E6F9A', shal: '#80B6D0', strip: 170, house: 'mud' },
    north: { sand: '#EDCB86', green: '#86AE52', water: '#3F8CB4', deep: '#2A6C98', shal: '#78B3D0', strip: 120, house: 'nubian' },
    dunes: { sand: '#F0CF88', green: '#8BAF55', water: '#3F8CB4', deep: '#2A6C98', shal: '#78B3D0', strip: 95, house: 'nubian', dunes: 1 },
    lake: { sand: '#D6BC8E', green: '#A9A86A', water: '#2E84B8', deep: '#1F6597', shal: '#6FB0D6', strip: 0, house: 'nubian', rocky: 1 },
    night: { sand: '#D9C08C', green: '#7FA458', water: '#3B78A8', deep: '#24598A', shal: '#6AA0C8', strip: 170, house: 'mud', night: 1 },
    blue: { sand: '#D8C08A', green: '#7FAE4C', water: '#2D6EAA', deep: '#1D5288', shal: '#5E9BCB', strip: 380, house: 'mud', fields: 1 },
    sennar: { sand: '#D4BC84', green: '#82A84E', water: '#3A7DA8', deep: '#265F8C', shal: '#6CA6C8', strip: 300, house: 'mud', savanna: 1 },
    white: { sand: '#DCC892', green: '#8DB062', water: '#7EA9BF', deep: '#5F8EA8', shal: '#A5C7D6', strip: 260, house: 'mud', papyrus: 1 }
  };
  // sail colours, crew; the rivals' skill offsets
  const CREW = [
    { sail: '#FFF4DC', seam: '#7FB2DE', trim: '#2A7FE0', hull: '#8A5A32', deck: '#C99A62', name: 'you', q: 0 },
    { sail: '#9AD4F2', seam: '#5FA9D0', trim: '#1E6FA8', hull: '#7A4E2C', deck: '#BF9060', name: 'r0', q: 0.06 },
    { sail: '#F6B04A', seam: '#D28A2A', trim: '#B5551D', hull: '#8C5530', deck: '#C8955E', name: 'r1', q: 0 },
    { sail: '#F59AAA', seam: '#D9707F', trim: '#C8485A', hull: '#7E4A2A', deck: '#BE8C5C', name: 'r2', q: -0.08 }
  ];
  const DEMO = [0, 5, 6, 11, 13];
  const MARKOFF = { mahdi: 140, pyramids: 175, barkal: 245, deffufa: 160 };
  let S, BL = 0, BR = 0;

  /* ------------------------------------------------------------- the river */
  function cr(a, i, t) { const p0 = a[i - 1], p1 = a[i], p2 = a[i + 1], p3 = a[i + 2]; return p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0))); }
  // the banks at distance d (sets BL, BR): a Catmull-Rom spline of centre and half-width plus a small wobble
  function bank(G, d) {
    const n = G.rcx.length; let f = (d - D0) / SEG, i = Math.floor(f), t = f - i;
    if (i < 1) { i = 1; t = 0; } else if (i > n - 3) { i = n - 3; t = 1; }
    const c = cr(G.rcx, i, t), w = cr(G.rhw, i, t);
    BL = c - w + 7 * Math.sin(d * 0.021) + 4 * Math.sin(d * 0.057 + 1.3);
    BR = c + w + 7 * Math.sin(d * 0.018 + 2.1) + 4 * Math.sin(d * 0.049 + 0.6);
  }
  // the Nile pushes downstream: strongest mid-river, weakest near the banks, faster in the narrows
  function current(G, x, d) {
    bank(G, d); const h = (BR - BL) * 0.5, u = (x - (BL + BR) * 0.5) / h, k = u * u < 1 ? 1 - u * u : 0;
    return G.L.cur * (0.22 + 0.78 * k) * clamp(G.L.W / h, 0.75, 1.7);
  }
  const WO = { dir: 0, str: 0, i: 0 };
  // the wind of the course section at d, turning smoothly into the next section over BLEND px
  function windAt(G, d) {
    const W = G.wind; let i = 0; while (i < W.length - 1 && d >= W[i + 1].d0) i++;
    let dir = W[i].dir, str = W[i].str;
    if (i < W.length - 1) { const t = (d - W[i + 1].d0 + BLEND) / BLEND; if (t > 0) { const k = t * t * (3 - 2 * t); dir += wrap(W[i + 1].dir - dir) * k; str += (W[i + 1].str - str) * k; } }
    WO.dir = dir; WO.str = str; WO.i = i; return WO;
  }
  function buildRiver(G, R) {
    const L = G.L, n = Math.ceil((L.len - D0 + 1600) / SEG) + 3;
    const cx = G.rcx = new Float32Array(n), hw = G.rhw = new Float32Array(n);
    const ia = L.island ? L.len * L.island[0] : 1e9, ib = L.island ? L.len * L.island[1] : -1e9;
    let m = 0;
    for (let i = 0; i < n; i++) {
      const d = D0 + i * SEG;
      const calm = Math.min(clamp((d - 300) / 700, 0, 1), clamp((L.len - 300 - d) / 600, 0, 1)); // straight water at the start and the finish
      m = m * 0.5 + (R() * 2 - 1) * L.mean * (d > ia - SEG && d < ib + SEG ? 0.3 : 1);
      cx[i] = 640 + m * calm;
      let w = L.W * (0.9 + R() * 0.2);
      w = w * calm + Math.max(L.W, 330) * (1 - calm);
      for (const g of G.gardens) if (d > g[0] - SEG * 0.6 && d < g[1] + SEG * 0.6) w = L.W * 0.7;
      if (d > ia - SEG && d < ib + SEG) w = L.W * 1.7;
      hw[i] = w;
    }
  }

  /* ------------------------------------------------------------- the course */
  function start(li) {
    const L = LEVELS[li], R = rng(7919 * (li + 3));
    const G = {
      L, li, R, T: THEMES[L.th], t: 0, phase: 'count', count: 3.5, lastN: 9, numT: 0, goT: 0, score: 0, nBeads: 0, hits: 0, luffT: 0,
      haz: [], islands: [], logs: [], gusts: [], beads: [], props: [], order: [], parts: [], pn: 0, texts: [], chan: [],
      cam: { x: 640, d: 120, z: 1, look: 0 }, slowmo: 0, zoomT: 1, hint: null, seen: {}, warned: 0, warnT: 0, keys: { l: 0, r: 0 },
      dragged: 0, place: 2, cheer: 0, guideT: 0, glowT: 0, par: L.len / 125
    };
    G.night = !!G.T.night;
    G.wind = L.wind.map(w => ({ d0: w[0] * L.len, dir: w[1] * PI / 180, str: w[2] }));
    G.gardens = [];
    for (let i = 0, n = L.garden || 0; i < n; i++) { const m = L.len * (i + 1) / (n + 1); G.gardens.push([m - 280, m + 280]); }
    buildRiver(G, R);
    if (L.island) { const a = L.len * L.island[0], b = L.len * L.island[1], m = (a + b) / 2; bank(G, m); G.islands.push({ x: (BL + BR) / 2, d: m, rx: (BR - BL) * 0.19, rd: (b - a) * 0.43, k: 'tuti' }); }
    for (let i = 0; i < (L.islets || 0); i++) { const d = L.len * (0.18 + 0.66 * (i + 0.3 + R() * 0.4) / L.islets); bank(G, d); G.islands.push({ x: (BL + BR) / 2 + (R() - 0.5) * (BR - BL) * 0.45, d, rx: 60 + R() * 40, rd: 46 + R() * 34, k: 'islet' }); }
    genHazards(G, R); genPickups(G, R); genProps(G, R);
    // the boats line up at the pier: rival 0, the player, rival 1, rival 2
    bank(G, 0); const mid = (BL + BR) / 2, hw = (BR - BL) / 2, lanes = [-0.5, -0.17, 0.17, 0.5], order = [1, 0, 2, 3];
    G.boats = [0, 1, 2, 3].map(i => mkBoat(G, i, mid + lanes[order.indexOf(i)] * hw));
    G.P = G.boats[0];
    for (let i = 0; i < PMAX; i++) G.parts.push({ k: 0, x: 0, d: 0, z: 0, vx: 0, vd: 0, vz: 0, t: 0, life: 1, r: 1, col: '#fff', rot: 0 });
    G.foam = new Float32Array(FN * 4); G.wl = new Float32Array(WLN * 5);
    for (let i = 0; i < FN; i++) G.foam[i * 4 + 2] = 99;
    for (let i = 0; i < WLN; i++) G.wl[i * 5 + 2] = 99;
    G.cam.x = mid; G.cam.d = 120;
    drag = null;
    return G;
  }
  function mkBoat(G, i, x) {
    const C = CREW[i];
    return {
      i, C, x, d: 0, th: 0, tt: 0, v: 0, kx: 0, kd: 0, side: 1, boom: 1.2, eff: 0, twa: PI, fill: 0, glow: 0, boost: 0, snag: 0, zone: 1, zoneH: null, net: null,
      fin: 0, place: 0, hitCd: 0, turn: 0, pop: 0, tack: 0, tackAge: 9, cur: 0, q: i ? clamp(G.L.q + C.q, 0.15, 0.95) : 1, mul: 1,
      ai: { t: G.R() * 0.2, ph: G.R() * TAU, chk: 0, d0: 0, esc: 0, escTh: 0 }, wk: new Float32Array(WK * 5), wn: 0, wi: 0, wt: 0, bob: G.R() * TAU, spray: 0
    };
  }
  function genHazards(G, R) {
    const L = G.L, H = G.haz, kinds = [];
    for (const k in L.haz) for (let i = 0; i < L.haz[k]; i++) kinds.push(k);
    shuffle(kinds, R);
    // free stretches: after the start, before the finish, away from rock gardens and islands
    const block = G.gardens.map(g => [g[0] - 140, g[1] + 140]).concat(G.islands.map(s => [s.d - s.rd - 90, s.d + s.rd + 90]));
    let iv = [[700, L.len - 600]];
    for (const b of block) { const nx = []; for (const v of iv) { if (b[1] <= v[0] || b[0] >= v[1]) { nx.push(v); continue; } if (b[0] > v[0]) nx.push([v[0], b[0]]); if (b[1] < v[1]) nx.push([b[1], v[1]]); } iv = nx; }
    const total = iv.reduce((s, v) => s + v[1] - v[0], 0);
    kinds.forEach((k, i) => {
      let p = total * (i + 0.5 + (R() - 0.5) * 0.7) / kinds.length;
      for (const v of iv) { if (p <= v[1] - v[0]) { place(G, R, k, v[0] + p); return; } p -= v[1] - v[0]; }
    });
    for (const g of G.gardens) garden(G, R, g);
    H.sort((a, b) => a.d - b.d);
    closeSlots(G); closeSlots(G);
    ensurePassable(G);
  }
  // no dead-end slots a hull could squeeze into: a boulder near a bank moves onto the shore, and two boulders
  // with a narrow slot between them close up into one cluster
  function closeSlots(G) {
    const H = G.haz, rocky = h => h.k === 'rock' || h.k === 'palm';
    for (const h of H) {
      if (!rocky(h)) continue;
      bank(G, h.d); const gl = h.x - h.r - BL, gr = BR - h.x - h.r;
      if (gl > 0 && gl < 75) h.x -= gl + 4; else if (gr > 0 && gr < 75) h.x += gr + 4;
    }
    for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length && H[j].d - H[i].d < 90; j++) {
      const a = H[i], b = H[j]; if (!rocky(a) || !rocky(b)) continue;
      const dist = Math.hypot(a.x - b.x, a.d - b.d), gap = dist - a.r - b.r;
      if (gap > 0 && gap < 64) { const k = (gap + 4) / dist; b.x += (a.x - b.x) * k; b.d += (a.d - b.d) * k; }
    }
    H.sort((a, b) => a.d - b.d);
  }
  function rockOf(k, x, d, R) { return { k, x, d, r: k === 'palm' ? 26 : 22 + R() * 14, v: Math.floor(R() * 6), rot: R() * TAU }; }
  function place(G, R, k, d) {
    bank(G, d); const l = BL, r = BR, w = r - l, H = G.haz;
    if (k === 'rock' || k === 'palm') {
      const x1 = l + 60 + R() * (w - 120);
      H.push(rockOf(k, x1, d, R));
      if (w > 480 && R() < 0.5) { // a second one, leaving a clear gap
        let x2 = x1 + (R() < 0.5 ? -1 : 1) * (210 + R() * 80);
        if (x2 < l + 50 || x2 > r - 50) x2 = x1 + (x2 < x1 ? 1 : -1) * (210 + R() * 80);
        if (x2 > l + 50 && x2 < r - 50) H.push(rockOf(k, x2, d + (R() - 0.5) * 80, R));
      }
    } else if (k === 'sand') {
      const rx = 70 + R() * 50, rd = 34 + R() * 26, mid = R() < 0.3, side = R() < 0.5 ? -1 : 1;
      const x = mid ? (l + r) / 2 + (R() - 0.5) * w * 0.3 : side < 0 ? l + rx * 0.55 : r - rx * 0.55;
      H.push({ k: 'sand', x, d, rx, rd, r: rx, v: Math.floor(R() * 2) });
    } else if (k === 'hyac') {
      const x = l + 100 + R() * (w - 200), blobs = [], n = 4 + Math.floor(R() * 3);
      for (let i = 0; i < n; i++) blobs.push([x + (R() - 0.5) * 120, d + (R() - 0.5) * 70, 22 + R() * 12, Math.floor(R() * 3)]);
      H.push({ k: 'hyac', x, d, r: 100, blobs });
    } else if (k === 'net') {
      const side = R() < 0.5 ? -1 : 1, ax = side < 0 ? l - 6 : r + 6, ex = side < 0 ? l + w * (0.42 + R() * 0.14) : r - w * (0.42 + R() * 0.14), ed = d + (R() - 0.5) * 60;
      H.push({ k: 'net', x: (ax + ex) / 2, d: (d + ed) / 2, ax, ad: d, ex, ed, r: Math.abs(ex - ax) / 2 + 20, wob: 0, side });
    } else if (k === 'hippo') {
      H.push({ k: 'hippo', x: l + 80 + R() * (w - 160), d, r: 30, s: 0, tm: -R() * 4, sk: 0, Hd: 2.4 + R() * 1.8, U: 2.6 + R() * 1.2, f: R() < 0.5 ? -1 : 1, bub: 0 });
    } else if (k === 'log') {
      G.logs.push({ x: l + 70 + R() * (w - 140), d, a: (R() - 0.5) * 2, va: (R() - 0.5) * 0.3, vx: 0, len: 70 + R() * 30, hitCd: 0 });
    }
  }
  // a cataract: a winding channel with granite boulders on both sides
  function garden(G, R, g) {
    const ph = R() * TAU, H = G.haz, cw = 74;
    for (let d = g[0] + 20; d < g[1]; d += 44 + R() * 20) {
      bank(G, d); const l = BL, r = BR, w = r - l, t = (d - g[0]) / (g[1] - g[0]);
      const ch = clamp((l + r) / 2 + Math.sin(t * PI * 1.6 + ph) * w * 0.24, l + cw + 24, r - cw - 24);
      G.chan.push([d, ch]);
      for (const sd of [-1, 1]) {
        if (R() < 0.15) continue;
        const rr = 17 + R() * 12, lo = sd < 0 ? l + 4 : ch + cw + rr, hi = sd < 0 ? ch - cw - rr : r - 4;
        if (hi - lo < 4) continue;
        H.push({ k: 'rock', x: lo + R() * (hi - lo), d: d + (R() - 0.5) * 16, r: rr, v: Math.floor(R() * 6), rot: R() * TAU });
        if (hi - lo > 110 && R() < 0.6) { const r2 = 14 + R() * 9, lo2 = sd < 0 ? l + 4 : ch + cw + r2, hi2 = sd < 0 ? ch - cw - r2 : r - 4; H.push({ k: 'rock', x: lo2 + R() * (hi2 - lo2), d: d + (R() - 0.5) * 30, r: r2, v: Math.floor(R() * 6), rot: R() * TAU }); }
      }
    }
  }
  // no stretch of river may be shut: drop the boulder that blocks the most until a 64 px gap is open
  function ensurePassable(G) {
    const H = G.haz, iv = [];
    for (let d = 300; d < G.L.len; d += 20) {
      for (let guard = 0; guard < 8; guard++) {
        bank(G, d); const l = BL + 16, r = BR - 16; iv.length = 0;
        for (const h of H) {
          if (h.k !== 'rock' && h.k !== 'palm' && h.k !== 'hippo') continue;
          const dd = h.d - d, rr = h.r + 15; if (dd * dd >= rr * rr) continue;
          const hc = Math.sqrt(rr * rr - dd * dd); iv.push([h.x - hc, h.x + hc, h]);
        }
        for (const s of G.islands) { const q = (d - s.d) / (s.rd + 15); if (q * q < 1) { const hc = (s.rx + 15) * Math.sqrt(1 - q * q); iv.push([s.x - hc, s.x + hc, null]); } }
        iv.sort((a, b) => a[0] - b[0]);
        let x = l, gap = 0;
        for (const v of iv) { gap = Math.max(gap, v[0] - x); x = Math.max(x, v[1]); }
        gap = Math.max(gap, r - x);
        if (gap >= 64) break;
        let worst = null, wc = 0; for (const v of iv) if (v[2] && v[1] - v[0] > wc) { wc = v[1] - v[0]; worst = v[2]; }
        if (!worst) break; H.splice(H.indexOf(worst), 1);
      }
    }
  }
  function solidNear(G, x, d, m) {
    for (const h of G.haz) { if ((h.k === 'rock' || h.k === 'palm' || h.k === 'hippo') && (h.x - x) ** 2 + (h.d - d) ** 2 < (h.r + m) ** 2) return true; }
    for (const s of G.islands) { const a = (x - s.x) / (s.rx + m), b = (d - s.d) / (s.rd + m); if (a * a + b * b < 1) return true; }
    return false;
  }
  function genPickups(G, R) {
    const L = G.L;
    for (let i = 0; i < L.gust; i++) { // gust swirls in open water along the course
      const d = 900 + (L.len - 1500) * (i + 0.3 + R() * 0.4) / L.gust;
      for (let k = 0; k < 14; k++) { bank(G, d); const x = (BL + BR) / 2 + (R() - 0.5) * (BR - BL) * 0.6; if (!solidNear(G, x, d, 70)) { G.gusts.push({ x, d, on: 1, re: 0, ph: R() * TAU }); break; } }
    }
    // Nile beads float in the tricky spots: beside a boulder, at a net's open end, on a sandbar, where a hippo surfaces
    const cand = shuffle(G.haz.slice(), R), ok = (x, d) => { bank(G, d); return x > BL + 34 && x < BR - 34 && !solidNear(G, x, d, 24) && !G.beads.some(b => Math.abs(b.d - d) < 120); };
    for (const h of cand) {
      if (G.beads.length >= L.bead) break;
      let x = h.x, d = h.d;
      if (h.k === 'rock' || h.k === 'palm') { bank(G, h.d); x = h.x + (h.x - BL > BR - h.x ? -1 : 1) * (h.r + 30); }
      else if (h.k === 'net') { x = h.ex - h.side * 34; d = h.ed; }
      else if (h.k === 'hippo') x = h.x + 64 * h.f;
      if (ok(x, d)) G.beads.push({ x, d, on: 1, ph: R() * TAU });
    }
    for (let i = 0; i < G.chan.length && G.beads.length < L.bead + 1; i += 7) { const c = G.chan[i]; if (ok(c[1], c[0])) G.beads.push({ x: c[1], d: c[0], on: 1, ph: R() * TAU }); }
    for (let k = 0; G.beads.length < L.bead && k < 60; k++) { const d = 800 + R() * (L.len - 1400); bank(G, d); const x = R() < 0.5 ? BL + 50 : BR - 50; if (ok(x, d)) G.beads.push({ x, d, on: 1, ph: R() * TAU }); }
    G.gusts.sort((a, b) => a.d - b.d); G.beads.sort((a, b) => a.d - b.d);
  }
  const ROBES = ['#FBFAF6', '#FBFAF6', '#FBFAF6', '#F2C230', '#2E9E4F', '#2A6FBF', '#D8483B', '#F08A24', '#8E5BB5', '#E26B9A'];
  const SKINS = ['#7A4A2C', '#8E5A36', '#9A6440', '#6B3F24'];
  function person(R, x, d, kid) {
    const r = R(), man = r < 0.45;
    return { k: 'person', x, d, h: kid ? 21 + R() * 4 : 30 + R() * 6, robe: man ? '#FBFAF6' : ROBES[3 + Math.floor(R() * 7)], skin: SKINS[Math.floor(R() * 4)], cover: kid ? (R() < 0.5 ? 'cap' : 'none') : man ? 'imma' : 'toob', ph: R() * TAU, cap: ROBES[3 + Math.floor(R() * 7)] };
  }
  function genProps(G, R) {
    const L = G.L, T = G.T, P = G.props, zones = [];
    const edge = (s, d) => { bank(G, d); return s < 0 ? BL : BR; };
    const styles = T.house === 'city' ? [0, 1] : T.house === 'mud' ? [2, 3] : [4, 5];
    // villages: houses, a mosque or a qubba, people waving from the shore, cows, a water wheel
    let vd = 350 + R() * 500, side = R() < 0.5 ? -1 : 1;
    while (vd < L.len - 800) {
      zones.push([side, vd - 300, vd + 300]);
      const n = 3 + Math.floor(R() * 3);
      for (let i = 0; i < n; i++) { const d = vd - 230 + (i + R() * 0.6) * 460 / n; P.push({ k: 'house' + styles[Math.floor(R() * 2)], x: edge(side, d) + side * (120 + R() * 170), d, lit: 1 }); }
      P.push({ k: R() < 0.5 ? 'mosque' : 'qubba', x: edge(side, vd) + side * (320 + R() * 60), d: vd + (R() - 0.5) * 220 });
      for (let i = 0, np = 2 + Math.floor(R() * 3); i < np; i++) { const d = vd - 120 + R() * 240; P.push(person(R, edge(side, d) + side * (18 + R() * 24), d, R() < 0.3)); }
      if (R() < 0.8) { const d = vd + (R() - 0.5) * 320; P.push({ k: 'cow' + (R() < 0.5 ? 0 : 1), x: edge(side, d) + side * (64 + R() * 70), d, f: R() < 0.5 }); }
      if (R() < 0.6) { const d = vd + 150 + R() * 80; P.push({ k: 'saqiya', x: edge(side, d) + side * 6, d, s: side, ph: R() * TAU }); }
      for (let i = 0; i < 3; i++) { const d = vd - 250 + R() * 500; P.push({ k: 'palm' + Math.floor(R() * 3), x: edge(side, d) + side * (60 + R() * 60), d }); }
      if (G.night) for (let i = 0; i < 2; i++) { const d = vd - 150 + i * 300; P.push({ k: 'lamp', x: edge(side, d) + side * 46, d }); }
      vd += 1500 + R() * 1000; side = -side;
    }
    // the destination town on both banks and its crowd, and a few people at the start pier
    for (const s of [-1, 1]) {
      zones.push([s, L.len - 220, L.len + 700]);
      for (let i = 0; i < 6; i++) { const d = L.len + 60 + i * 95 + R() * 30; P.push({ k: 'house' + styles[Math.floor(R() * 2)], x: edge(s, d) + s * (140 + R() * 200), d, lit: 1 }); }
      for (let i = 0; i < 11; i++) { const d = L.len - 150 + i * 36 + R() * 14; P.push(Object.assign(person(R, edge(s, d) + s * (16 + R() * 36), d, R() < 0.3), { fan: 1 })); }
      if (G.night) for (let i = 0; i < 3; i++) { const d = L.len - 100 + i * 160; P.push({ k: 'lamp', x: edge(s, d) + s * 70, d }); }
    }
    P.push({ k: 'mosque', x: edge(-1, L.len + 380) - 360, d: L.len + 380 });
    for (let i = 0; i < 3; i++) P.push(Object.assign(person(R, edge(1, L.len + 168) - 40 - i * 46, L.len + 172 + (i % 2) * 8, i === 1), { fan: 1 }));
    for (let i = 0; i < 4; i++) { const d = -40 + i * 40; P.push(person(R, edge(-1, d) - 18 - R() * 20, d, i === 2)); }
    zones.push([-1, -200, 200], [1, -200, 200]);
    for (const m of L.marks || []) { const d = L.len * m[1]; P.push({ k: m[0], x: edge(m[2], d) + m[2] * MARKOFF[m[0]], d }); zones.push([m[2], d - 230, d + 260]); }
    // trees along the green valley strips, desert stones and dunes beyond
    for (const s of [-1, 1]) for (let d = -900 + R() * 50; d < L.len + 1100; d += 55 + R() * 75) {
      const inZ = zones.some(z => z[0] === s && d > z[1] && d < z[2]);
      const e = edge(s, d), sw = T.strip * (0.75 + 0.4 * R());
      if (T.strip) {
        if (inZ) { if (R() < 0.3) P.push({ k: 'palm' + Math.floor(R() * 3), x: e + s * (30 + R() * 30), d }); continue; }
        const r = R(), off = 28 + R() * Math.max(20, sw - 50);
        let k = r < 0.5 ? 'palm' + Math.floor(R() * 3) : r < 0.62 ? 'doum0' : r < 0.74 ? 'acacia' + Math.floor(R() * 2) : r < 0.9 ? 'bush' + Math.floor(R() * 2) : '';
        if (T.savanna && r < 0.45) k = R() < 0.55 ? 'acacia' + Math.floor(R() * 2) : 'doum0';
        if (k) P.push({ k, x: e + s * off, d });
        if (T.fields && R() < 0.35) P.push({ k: 'field0', x: e + s * (sw * 0.5 + 70 + R() * 120), d, flat: 1 });
        if (R() < 0.16) P.push({ k: T.dunes && R() < 0.6 ? 'dune0' : 'stone' + Math.floor(R() * 2), x: e + s * (sw + 60 + R() * 260), d });
      } else if (!inZ) {
        if (R() < 0.3) P.push({ k: 'stone' + Math.floor(R() * 2), x: e + s * (24 + R() * 300), d });
        else if (R() < 0.15) P.push({ k: 'bush0', x: e + s * (20 + R() * 200), d });
      }
    }
    for (const s of G.islands) {
      if (s.k === 'tuti') for (let k = 0; k < 26; k++) { const a = R() * TAU, q = Math.sqrt(R()) * 0.8; P.push({ k: k % 3 ? 'palm' + Math.floor(R() * 3) : 'field0', x: s.x + Math.cos(a) * s.rx * q * 0.75, d: s.d + Math.sin(a) * s.rd * q, flat: k % 3 ? 0 : 1 }); }
      else P.push({ k: 'bush1', x: s.x, d: s.d - 6 });
    }
    P.sort((a, b) => (b.flat ? 1e6 : 0) + b.d - ((a.flat ? 1e6 : 0) + a.d));
  }

  /* ------------------------------------------------------------- sailing */
  function aim(G, b, dt) { // the rudder and the sail; also used at the pier before the start
    const w = windAt(G, b.d), wdir = w.dir;
    const dth = clamp(wrap(b.tt - b.th), -TURN * dt, TURN * dt);
    b.th += dth; b.turn += (dth / dt - b.turn) * (1 - Math.exp(-dt * 8));
    const r = wrap(wdir - b.th), twa = PI - Math.abs(r), e = polar(twa);
    b.eff = e; b.twa = twa;
    const band = twa > 2.4 ? 0.3 : 0.05; // no flip-flopping of the sail when running dead downwind
    const side = r > band ? 1 : r < -band ? -1 : b.side;
    if (side !== b.side) { b.side = side; if (G.phase === 'race' && !b.fin) tacked(G, b, twa < 1.6); }
    const del = twa < 0.5 ? twa : Math.min(1.5, 0.25 + twa * 0.5); // sheeted in close to the wind, eased out downwind
    b.boom += (side * del - b.boom) * (1 - Math.exp(-dt * 8));
    b.fill += ((e > 0.25 ? 0.35 + 0.65 * e : 0) - b.fill) * (1 - Math.exp(-dt * 6));
    b.glow += ((e >= 0.85 && G.phase === 'race' && b === G.P ? 1 : 0) - b.glow) * (1 - Math.exp(-dt * 5));
    b.pop = Math.max(0, b.pop - dt * 3); b.tack = Math.max(0, b.tack - dt); b.tackAge += dt;
    return w.str;
  }
  function stepBoat(G, b, dt) {
    const str = aim(G, b, dt);
    let vmax = V0 * (0.55 + 0.45 * str) * b.mul;
    if (b.boost > 0) { vmax *= 1.45; b.boost -= dt; }
    let z = b.zone; if (b.snag > 0) { z = Math.min(z, 0.45); b.snag -= dt; }
    const vt = b.fin ? 0 : vmax * b.eff * z;
    b.v += (vt - b.v) * (1 - Math.exp(-dt * (vt > b.v ? 0.95 : 1.7)));
    const cur = b.fin ? 0 : current(G, b.x, b.d);
    b.cur = cur;
    b.x += (Math.sin(b.th) * b.v + b.kx) * dt;
    b.d += (Math.cos(b.th) * b.v - cur + b.kd) * dt;
    const kf = Math.exp(-dt * 3.2); b.kx *= kf; b.kd *= kf;
    b.hitCd -= dt;
    if (b.d < -40) { b.d = -40; b.kd = Math.max(0, b.kd); }
    if (b === G.P && b.eff < 0.25 && !b.fin) G.luffT += dt;
  }
  function tacked(G, b, isTack) {
    b.pop = 1;
    if (isTack) { b.v *= 0.86; b.tack = 0.5; b.tackAge = 0; }
    const sn = Math.sin(b.th), cs = Math.cos(b.th);
    for (let i = 0; i < 7; i++) { const p = spawn(G, 0, b.x + sn * 12 + cs * b.side * 14, b.d + cs * 12 - sn * b.side * 14, cs * b.side * (40 + Math.random() * 60) + (Math.random() - 0.5) * 40, -sn * b.side * 50 + (Math.random() - 0.5) * 40, 0.6, 2 + Math.random() * 2, '#EAF6FF'); if (p) p.vz = 90 + Math.random() * 60; }
    if (b === G.P && !G.demo) SND.play('swim');
  }
  function lowerBound(a, d) { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m].d < d) lo = m + 1; else hi = m; } return lo; }
  function segDist(px, pd, ax, ad, bx, bd) {
    const vx = bx - ax, vd = bd - ad, l2 = vx * vx + vd * vd, t = l2 ? clamp(((px - ax) * vx + (pd - ad) * vd) / l2, 0, 1) : 0;
    const dx = px - ax - vx * t, dd = pd - ad - vd * t; return Math.sqrt(dx * dx + dd * dd);
  }
  function collide(G, b) {
    const sn = Math.sin(b.th), cs = Math.cos(b.th), pl = b === G.P && !G.demo;
    // banks
    for (let k = -1; k <= 1; k += 2) {
      const px = b.x + sn * BOW * k, pd = b.d + cs * BOW * k;
      bank(G, pd);
      if (px < BL + HR) { b.x += BL + HR - px; bankHit(G, b, 1, px, pd, pl); } else if (px > BR - HR) { b.x -= px - (BR - HR); bankHit(G, b, -1, px, pd, pl); }
    }
    // boulders, hippos, sandbars, hyacinth, nets
    b.zone = 1; let zh = null;
    for (let i = lowerBound(G.haz, b.d - 170); i < G.haz.length; i++) {
      const h = G.haz[i]; if (h.d > b.d + 170) break;
      if (h.k === 'rock' || h.k === 'palm') circleHit(G, b, h.x, h.d, h.r, h, 0.5, pl);
      else if (h.k === 'hippo') { if (h.s === 2 || h.s === 3) circleHit(G, b, h.x, h.d, h.s === 2 ? 22 : 28, h, 0.55, pl); }
      else if (h.k === 'sand') { const a = (b.x - h.x) / h.rx, c = (b.d - h.d) / h.rd; if (a * a + c * c < 1) { b.zone = Math.min(b.zone, 0.5); zh = h; } }
      else if (h.k === 'hyac') { for (const q of h.blobs) if ((b.x - q[0]) ** 2 + (b.d - q[1]) ** 2 < (q[2] + 6) ** 2) { b.zone = Math.min(b.zone, 0.55); zh = h; break; } }
      else if (h.k === 'net' && b.net !== h && segDist(b.x, b.d, h.ax, h.ad, h.ex, h.ed) < 15) {
        b.net = h; b.snag = 0.8; b.v *= 0.72; h.wob = 1;
        if (pl) { SND.play('clack'); S.addShake(0.12); hint(G, 'hNet'); }
        splash(G, b.x, b.d, 6, 0.6);
      }
    }
    if (zh && zh !== b.zoneH) { // entering a sandbar or a hyacinth patch
      if (pl) { SND.play(zh.k === 'sand' ? 'thud' : 'swim'); if (zh.k === 'sand' && G.li < 2) hint(G, 'hSand'); }
      for (let i = 0; i < 8; i++) spawn(G, zh.k === 'sand' ? 3 : 2, b.x + (Math.random() - 0.5) * 30, b.d + (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 60, 0.8, 3 + Math.random() * 3, zh.k === 'sand' ? '#D9BE86' : '#5E9E3C');
    }
    if (zh && zh.k === 'hyac' && b.v > 40 && Math.random() < 0.1) spawn(G, 2, b.x + (Math.random() - 0.5) * 24, b.d, (Math.random() - 0.5) * 40, -20, 0.8, 3, '#5E9E3C');
    b.zoneH = zh;
    for (const s of G.islands) for (let k = -1; k <= 1; k += 2) {
      const px = b.x + sn * BOW * k, pd = b.d + cs * BOW * k, dx = px - s.x, dd = pd - s.d, ax = s.rx + HR, ad = s.rd + HR, q = (dx / ax) ** 2 + (dd / ad) ** 2;
      if (q >= 1) continue;
      const sc = 1 / Math.sqrt(q || 1e-4); b.x += dx * (sc - 1); b.d += dd * (sc - 1);
      let nx = dx / (ax * ax), nd = dd / (ad * ad); const nl = Math.hypot(nx, nd) || 1; nx /= nl; nd /= nl;
      if (b.hitCd <= 0) { b.kx = nx * 80; b.kd = nd * 80; b.v *= 0.7; b.hitCd = 0.4; splash(G, px, pd, 8, 0.8); if (pl) { SND.play('bump'); S.addShake(0.18); G.hits++; } }
    }
    for (const lg of G.logs) {
      if (Math.abs(lg.d - b.d) > 90) continue;
      const hx = Math.cos(lg.a) * lg.len / 2, hd = Math.sin(lg.a) * lg.len / 2;
      for (let k = -1; k <= 1; k += 2) {
        const px = b.x + sn * BOW * k, pd = b.d + cs * BOW * k, ds = segDist(px, pd, lg.x - hx, lg.d - hd, lg.x + hx, lg.d + hd);
        if (ds >= 9 + HR) continue;
        const t = clamp(((px - lg.x + hx) * 2 * hx + (pd - lg.d + hd) * 2 * hd) / (4 * (hx * hx + hd * hd) || 1), 0, 1);
        const cx = lg.x - hx + 2 * hx * t, cd = lg.d - hd + 2 * hd * t; let nx = px - cx, nd = pd - cd; const nl = Math.hypot(nx, nd) || 1; nx /= nl; nd /= nl;
        b.x += nx * (9 + HR - ds); b.d += nd * (9 + HR - ds);
        if (b.hitCd <= 0) { b.kx = nx * 95; b.kd = nd * 95; b.v *= 0.6; b.hitCd = 0.45; lg.vx -= nx * 30; lg.va += (t - 0.5) * 1.2; hitFx(G, b, cx, cd, 'log', pl); }
        break;
      }
    }
  }
  function bankHit(G, b, n, px, pd, pl) {
    const vx = Math.sin(b.th) * b.v + b.kx;
    if (vx * n < -12 && b.hitCd <= 0) { // ran into the bank: bounce off and turn away a little
      b.kx = n * (50 + Math.abs(vx) * 0.5); b.v *= 0.72; b.hitCd = 0.35;
      if (Math.sin(b.th) * n < 0) { b.th += n * 0.12; b.tt = clamp(b.tt + n * 0.12, -MAXH, MAXH); }
      splash(G, px - n * HR, pd, 8, 0.8);
      if (pl) { SND.play('bump'); S.addShake(0.18); G.hits++; }
    } else if (vx * n < 0) b.kx = n * Math.max(Math.abs(b.kx), 15);
  }
  function circleHit(G, b, hx, hd, hr, h, slow, pl) {
    const sn = Math.sin(b.th), cs = Math.cos(b.th);
    for (let k = -1; k <= 1; k += 2) {
      const px = b.x + sn * BOW * k, pd = b.d + cs * BOW * k, dx = px - hx, dd = pd - hd, rr = hr + HR, d2 = dx * dx + dd * dd;
      if (d2 >= rr * rr) continue;
      const dist = Math.sqrt(d2) || 1, nx = dx / dist, nd = dd / dist;
      b.x += nx * (rr - dist); b.d += nd * (rr - dist);
      if (b.hitCd <= 0) {
        b.kx = nx * 110; b.kd = nd * 110; b.v *= slow; b.hitCd = 0.45;
        hitFx(G, b, hx + nx * hr, hd + nd * hr, h.k, pl);
        if (h.k === 'hippo') { h.s = 4; h.tm = 0; } // the startled hippo dives away
      } else { b.kx += nx * 12; b.kd += nd * 12; }
      return;
    }
  }
  function hitFx(G, b, x, d, k, pl) {
    splash(G, x, d, 14, 1);
    if (!pl) return;
    G.hits++; S.addShake(k === 'hippo' ? 0.32 : 0.28); S.hitStop(0.06);
    SND.play(k === 'log' ? 'thud' : 'bump'); SND.play('splash');
  }
  function boatsTouch(G) {
    const B = G.boats;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
      const a = B[i], b = B[j]; if (Math.abs(a.d - b.d) > 90 || Math.abs(a.x - b.x) > 90) continue;
      const sa = Math.sin(a.th), ca = Math.cos(a.th), sb = Math.sin(b.th), cb = Math.cos(b.th);
      for (let p = -1; p <= 1; p += 2) for (let q = -1; q <= 1; q += 2) {
        const dx = a.x + sa * BOW * p - b.x - sb * BOW * q, dd = a.d + ca * BOW * p - b.d - cb * BOW * q, d2 = dx * dx + dd * dd;
        if (d2 >= 4 * HR * HR) continue;
        const dist = Math.sqrt(d2) || 1, nx = dx / dist, nd = dd / dist, push = (2 * HR - dist) / 2;
        a.x += nx * push; a.d += nd * push; b.x -= nx * push; b.d -= nd * push;
        if (a.hitCd <= 0 || b.hitCd <= 0) {
          a.kx += nx * 45; a.kd += nd * 45; b.kx -= nx * 45; b.kd -= nd * 45; a.v *= 0.93; b.v *= 0.93; a.hitCd = b.hitCd = 0.3;
          splash(G, a.x - dx / 2, a.d - dd / 2, 6, 0.6);
          if ((a === G.P || b === G.P) && !G.demo) { SND.play('bump'); S.addShake(0.12); }
        }
      }
    }
  }
  function pickups(G, b) {
    for (const g of G.gusts) {
      if (!g.on || Math.abs(g.d - b.d) > 40) continue;
      if ((g.x - b.x) ** 2 + (g.d - b.d) ** 2 < 38 * 38) {
        g.on = 0; g.re = 5; b.boost = 2; b.v += 45;
        const sn = Math.sin(b.th), cs = Math.cos(b.th);
        for (let i = 0; i < 18; i++) { const a = Math.random() * TAU, s = 60 + Math.random() * 120; spawn(G, 1, g.x, g.d, Math.cos(a) * s, Math.sin(a) * s, 0.5, 5, '#fff'); }
        for (let i = 0; i < 14; i++) { const p = spawn(G, 0, b.x - sn * 34 + (Math.random() - 0.5) * 20, b.d - cs * 34, -sn * 80 + (Math.random() - 0.5) * 90, -cs * 80 + (Math.random() - 0.5) * 90, 0.7, 2.5, '#EAF6FF'); if (p) p.vz = 80 + Math.random() * 90; }
        if (b === G.P && !G.demo) { SND.play('dash'); text(G, b.x, b.d + 50, S.t('gust'), '#BDEBFF', 1); }
      }
    }
    if (b !== G.P) return;
    for (const bd of G.beads) {
      if (!bd.on || Math.abs(bd.d - b.d) > 40) continue;
      if ((bd.x - b.x) ** 2 + (bd.d - b.d) ** 2 < 36 * 36) {
        bd.on = 0; G.nBeads++; G.score += 100;
        for (let i = 0; i < 12; i++) { const a = Math.random() * TAU, s = 40 + Math.random() * 120; spawn(G, 4, bd.x, bd.d, Math.cos(a) * s, Math.sin(a) * s, 0.6, 3, i % 2 ? '#FFE07A' : '#9EE6FF'); }
        if (!G.demo) { SND.play('bead'); text(G, bd.x, bd.d + 30, '+' + S.num(100), '#FFE07A', 0); }
      }
    }
  }

  /* ------------------------------------------------------------- rivals and the bot */
  const NEAR = [], NG = [], NB = [], NO = [];
  // the heading with the best progress up the river: speed from the polar curve towards upstream, minus banks
  // and boulders met along the ray, minus slow water and the mid-river current, plus gusts on the way
  function aiHeading(G, b, q) {
    const w = windAt(G, b.d), wdir = w.dir, vref = V0 * (0.55 + 0.45 * w.str) * b.mul;
    const vm = Math.max(70, b.v), look = (150 + vm * 1.1) * (0.6 + 0.4 * q), blook = 50 + vref * 0.25, pl = b === G.P;
    NEAR.length = 0; NG.length = 0; NB.length = 0;
    for (let i = lowerBound(G.haz, b.d - 140); i < G.haz.length && G.haz[i].d < b.d + look + 140; i++) NEAR.push(G.haz[i]);
    for (const g of G.gusts) if (g.on && g.d > b.d - 30 && g.d < b.d + look + 30) NG.push(g);
    if (pl) for (const g of G.beads) if (g.on && g.d > b.d - 30 && g.d < b.d + look + 30) NB.push(g);
    NO.length = 0; for (const o of G.boats) if (o !== b && !o.fin && o.d > b.d - 70 && o.d < b.d + 260 && Math.abs(o.x - b.x) < 300) NO.push(o);
    let bs = -1e9, bts = b.tt, bo = -1e9, bto = b.tt; // the best heading on the current tack and on the other tack
    for (let k = 0; k <= 40; k++) {
      const th = -MAXH + k * (MAXH / 20), sn = Math.sin(th), cs = Math.cos(th);
      let pen = 0, bonus = 0, slowHit = 0, netHit = 0, boatHit = 0;
      for (let j = 1; j <= 8; j++) {
        const dist = j * look / 8, px = b.x + sn * dist, pd = b.d + cs * dist;
        bank(G, pd);
        if (px < BL + 24 || px > BR - 24) { if (dist < blook) pen += (1 - dist / blook) * 1.6 + 0.2; break; }
        let solid = false;
        for (const h of NEAR) {
          const dx = px - h.x, dd = pd - h.d;
          if (h.k === 'rock' || h.k === 'palm') { const rr = h.r + 22; if (dx * dx + dd * dd < rr * rr) { solid = true; break; } }
          else if (h.k === 'hippo') { if ((h.s === 1 && h.sk > 0.3) || h.s === 2 || h.s === 3) { if (dx * dx + dd * dd < 3400) { solid = true; break; } } }
          else if (h.k === 'sand') { if (!slowHit) { const a = dx / (h.rx + 14), c = dd / (h.rd + 14); if (a * a + c * c < 1) slowHit = 1; } }
          else if (h.k === 'hyac') { if (!slowHit && dx * dx + dd * dd < 6400) slowHit = 1; }
          else if (h.k === 'net') { if (!netHit && b.net !== h && segDist(px, pd, h.ax, h.ad, h.ex, h.ed) < 28) netHit = 1; }
        }
        if (!solid) for (const s of G.islands) { const a = (px - s.x) / (s.rx + 24), c = (pd - s.d) / (s.rd + 24); if (a * a + c * c < 1) { solid = true; break; } }
        if (!solid) for (const lg of G.logs) { if (Math.abs(lg.d - pd) > 70) continue; const hx = Math.cos(lg.a) * lg.len / 2, hd = Math.sin(lg.a) * lg.len / 2; if (segDist(px, pd, lg.x - hx, lg.d - hd, lg.x + hx, lg.d + hd) < 32) { solid = true; break; } }
        if (solid) { pen += (1 - dist / look) * 1.4 + 0.3; break; }
        if (j <= 4 && !boatHit) for (const o of NO) { // keep clear of the other boats' wakes and hulls
          const tt = dist / vm, ox = o.x + Math.sin(o.th) * o.v * tt, od = o.d + (Math.cos(o.th) * o.v - o.cur) * tt;
          if ((ox - px) ** 2 + (od - pd) ** 2 < 1600) { boatHit = 1; pen += 0.22 * (1 - dist / look); break; }
        }
        if (!bonus) { for (const g of NG) if (Math.abs(g.d - pd) < 34 && Math.abs(g.x - px) < 34) { bonus = 0.14 * (1 - dist / look) + 0.04; break; } }
        if (!bonus) { for (const g of NB) if (Math.abs(g.d - pd) < 30 && Math.abs(g.x - px) < 30) { bonus = 0.07 * (1 - dist / look) + 0.02; break; } }
      }
      pen += slowHit * 0.3 + netHit * 0.32;
      const r = wrap(wdir - th), twa = PI - Math.abs(r), sd = r > 0.05 ? 1 : r < -0.05 ? -1 : b.side;
      if (twa < 0.7) pen += (0.7 - twa) * 1.3; // pinching too close to the wind is slow
      const e = polar(twa), cur = current(G, b.x + sn * vm, b.d + cs * vm) / V0;
      const score = e * cs - pen + bonus - cur * 0.45 - Math.abs(wrap(th - b.tt)) * 0.07;
      if (sd === b.side || twa > 1.75) { if (score > bs) { bs = score; bts = th; } } else if (score > bo) { bo = score; bto = th; }
    }
    // tacking costs speed: go about only when the other tack is clearly better, and never right after a tack
    return bo > bs + (b.tackAge < 2.2 ? 0.45 : 0.06) ? bto : bts;
  }
  // free water along a heading (px), for getting unstuck
  function freeRun(G, b, th) {
    const sn = Math.sin(th), cs = Math.cos(th);
    for (let j = 1; j <= 10; j++) {
      const px = b.x + sn * j * 22, pd = b.d + cs * j * 22; bank(G, pd);
      if (px < BL + 18 || px > BR - 18 || solidNear(G, px, pd, 20)) return j * 22;
    }
    return 240;
  }
  function aiSteer(G, b, dt, q) {
    const A = b.ai;
    // wedged against a boulder or a bank: back off sideways towards the open water for a moment
    A.chk = (A.chk || 0) + dt;
    if (A.chk > 1.2) {
      if (b.d - A.d0 < 30 && G.t > 3 && !b.fin && !(A.esc > 0)) {
        const wd = windAt(G, b.d).dir; let best = -1;
        for (const th of [-1.6, -1.25, -0.9, 0.9, 1.25, 1.6]) { const e = polar(PI - Math.abs(wrap(wd - th))); if (e < 0.3) continue; const f = freeRun(G, b, th) * (0.5 + e); if (f > best) { best = f; A.escTh = th; } }
        if (best < 60) A.escTh = clamp(wrap(wd + PI), -MAXH, MAXH); // boxed in: point into the wind and let the current carry the boat back
        A.esc = best < 60 ? 0.9 : 1.3;
      }
      A.chk = 0; A.d0 = b.d;
    }
    if (A.esc > 0) { A.esc -= dt; b.tt = A.escTh; return; }
    A.t -= dt; if (A.t > 0) return;
    A.t = 0.1 + (1 - q) * 0.3;
    const n = (1 - q) * 0.34 * (0.6 * Math.sin(G.t * 0.7 + A.ph) + 0.4 * Math.sin(G.t * 1.9 + A.ph * 2));
    b.tt = clamp(aiHeading(G, b, q) + n, -MAXH, MAXH);
  }
  // mild rubber band: a rival far ahead eases off a little, one far behind tries a little harder; none near the end
  function rubber(G, b) {
    let k = G.demo ? 0 : clamp((G.P.d - b.d) / 2400, -0.05, 0.045);
    if (G.P.d > G.L.len * 0.8) k *= 0.3;
    b.mul = (0.84 + 0.16 * b.q) * (1 + k);
  }

  /* ------------------------------------------------------------- input */
  const cv = document.getElementById('board');
  let drag = null;
  // relative drag: the finger's sideways travel turns the rudder; the boat never jumps towards the finger
  cv.addEventListener('pointerdown', e => {
    const G = S.G; if (S.state !== 'play' || !G || G.demo || G.done) return;
    drag = { id: e.pointerId, x: S.toBoard(e).x };
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* old WebView */ }
  });
  cv.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const G = S.G, x = S.toBoard(e).x, dx = x - drag.x; drag.x = x;
    if (S.state !== 'play' || !G || G.demo || G.done || G.P.fin) return;
    G.P.tt = clamp(G.P.tt + dx * GAIN, -MAXH, MAXH); G.dragged += Math.abs(dx);
  });
  const endDrag = e => { if (drag && drag.id === e.pointerId) drag = null; };
  cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);
  addEventListener('keydown', e => {
    const G = S.G; if (!G || S.state !== 'play') return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { G.keys.l = 1; e.preventDefault(); }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') { G.keys.r = 1; e.preventDefault(); }
  });
  addEventListener('keyup', e => { const G = S.G; if (!G) return; if (e.code === 'ArrowLeft' || e.code === 'KeyA') G.keys.l = 0; if (e.code === 'ArrowRight' || e.code === 'KeyD') G.keys.r = 0; });

  /* ------------------------------------------------------------- update */
  function update(dt) {
    const G = S.G; if (!G) return;
    if (G.demo && G.phase === 'count') { G.phase = 'race'; G.count = 0; }
    const real = dt;
    if (G.slowmo > 0) { G.slowmo -= real; dt *= 0.3; }
    const P = G.P;
    if (G.phase === 'count') {
      G.count -= dt; G.numT += dt;
      const n = Math.ceil(G.count);
      if (n !== G.lastN && n >= 1 && n <= 3) { G.lastN = n; G.numT = 0; SND.play('drum'); }
      if (!G.done && (G.keys.l || G.keys.r)) P.tt = clamp(P.tt + (G.keys.r - G.keys.l) * KEYTURN * dt, -MAXH, MAXH);
      for (const b of G.boats) aim(G, b, dt);
      if (G.count <= 0) { G.phase = 'race'; G.goT = 1.2; SND.play('whistle'); for (let i = 0; i < 4; i++) splash(G, G.boats[i].x, G.boats[i].d - 30, 4, 0.5); }
    } else {
      G.t += dt;
      if (G.demo || G.auto) aiSteer(G, P, dt, G.demo ? 0.92 : G.auto);
      else if (!P.fin && !G.done && (G.keys.l || G.keys.r)) P.tt = clamp(P.tt + (G.keys.r - G.keys.l) * KEYTURN * dt, -MAXH, MAXH);
      for (const b of G.boats) if (b !== P) { rubber(G, b); aiSteer(G, b, dt, b.q); }
      for (const b of G.boats) { stepBoat(G, b, dt); collide(G, b); }
      boatsTouch(G);
      for (const b of G.boats) pickups(G, b);
      race(G);
    }
    G.goT = Math.max(0, G.goT - dt);
    world(G, dt);
    effects(G, dt);
    tutor(G, dt);
    camera(G, real);
  }
  function placeOf(G, b) { if (b.fin) return b.place; let p = 1; for (const o of G.boats) if (o !== b && (o.fin || o.d > b.d)) p++; return p; }
  function race(G) {
    const P = G.P, L = G.L;
    for (const b of G.boats) if (!b.fin && b.d >= L.len) {
      b.fin = G.t; G.order.push(b); b.place = G.order.length;
      if (b === P) finished(G);
      else if (G.order.length >= 3 && !P.fin && !G.done && !G.demo) { // all three rivals are in: fourth place
        G.result = 4; S.lose(S.t(G.hits >= 4 ? 'loseHit' : G.luffT > 6 ? 'loseLuff' : 'loseGen'));
      }
    }
    const pl = placeOf(G, P);
    if (pl < G.place && G.t > 2 && !P.fin && !G.demo) { text(G, P.x, P.d + 60, S.t('up', pl), '#C8F57A', 1); SND.play('check'); }
    G.place = pl;
    if (G.demo && (G.order.length >= 4 || G.t > 220)) { // the menu backdrop sails the next course
      const n = ((G.demoN || 0) + 1) % DEMO.length, N = start(DEMO[n]); N.demo = true; N.li = 0; N.demoN = n; S.G = N;
    }
  }
  function finished(G) {
    const P = G.P, pl = P.place; G.result = pl;
    if (G.demo) return;
    G.cheer = 1;
    if (pl === 1) { G.slowmo = 1.25; G.zoomT = S.REDUCED ? 1.1 : 1.3; SND.play('combo'); confetti(G, 70); }
    else confetti(G, 30);
    S.toast(S.t('p' + pl), 1600);
    G.score += [0, 1500, 1000, 600][pl] + Math.max(0, Math.round((G.par - G.t) * 20));
    S.win(G.score, 4 - pl);
  }
  function world(G, dt) {
    const P = G.P;
    for (const h of G.haz) {
      if (h.k === 'hippo') {
        h.tm += dt;
        if (h.s === 0 && h.tm > h.Hd) { h.s = 1; h.tm = 0; if (!G.demo && h.d > P.d - 40 && h.d < P.d + 600) { SND.play('bubble'); hint(G, 'hHippo'); } }
        else if (h.s === 1 && h.tm > 1.7) { h.s = 2; h.tm = 0; ring(G, h.x, h.d, 34); }
        else if (h.s === 2 && h.tm > 0.45) { h.s = 3; h.tm = 0; }
        else if (h.s === 3 && h.tm > h.U) { h.s = 4; h.tm = 0; ring(G, h.x, h.d, 30); }
        else if (h.s === 4 && h.tm > 0.6) { h.s = 0; h.tm = 0; }
        h.sk = h.s === 1 ? h.tm / 1.7 : h.s === 2 ? h.tm / 0.45 : h.s === 4 ? h.tm / 0.6 : 0;
        if (h.s === 1 && (h.bub -= dt) < 0 && Math.abs(h.d - G.cam.d) < 600) { h.bub = 0.09; spawn(G, 6, h.x + (Math.random() - 0.5) * 40, h.d + (Math.random() - 0.5) * 30, 0, 0, 0.5, 2 + Math.random() * 3, '#fff'); }
      } else if (h.k === 'net') h.wob = Math.max(0, h.wob - dt * 1.2);
    }
    let minD = 1e9; for (const b of G.boats) if (!b.fin) minD = Math.min(minD, b.d);
    for (const lg of G.logs) { // logs drift down with the current
      lg.d -= current(G, lg.x, lg.d) * 0.85 * dt; lg.x += lg.vx * dt; lg.vx *= Math.exp(-dt * 1.2); lg.a += lg.va * dt; lg.va *= Math.exp(-dt * 0.4);
      bank(G, lg.d); const m = lg.len * 0.5 * Math.abs(Math.cos(lg.a)) + 12;
      if (lg.x < BL + m) { lg.x = BL + m; lg.vx = Math.abs(lg.vx) * 0.5; lg.va += 0.15; } else if (lg.x > BR - m) { lg.x = BR - m; lg.vx = -Math.abs(lg.vx) * 0.5; lg.va -= 0.15; }
      if (lg.d < minD - 700 && minD < 1e9) { const nd = minD + 1900 + G.R() * 700; if (nd < G.L.len - 400) { bank(G, nd); lg.d = nd; lg.x = BL + 80 + G.R() * (BR - BL - 160); lg.a = (G.R() - 0.5) * 2; lg.vx = 0; } }
    }
    for (const g of G.gusts) if (!g.on && (g.re -= dt) <= 0) g.on = 1; // a caught gust swirls back after a while
  }
  function effects(G, dt) {
    const t = G.t + G.count;
    for (let i = G.pn - 1; i >= 0; i--) {
      const p = G.parts[i]; p.t += dt;
      if (p.t >= p.life) { G.pn--; G.parts[i] = G.parts[G.pn]; G.parts[G.pn] = p; continue; }
      p.x += p.vx * dt; p.d += p.vd * dt;
      if (p.k === 0) { p.vz -= 520 * dt; p.z += p.vz * dt; if (p.z < 0) { p.t = p.life; if (Math.random() < 0.3) ring(G, p.x, p.d, 8); } }
      else if (p.k === 5) { p.vz -= 70 * dt; p.z = Math.max(0, p.z + p.vz * dt); p.rot += dt * 7; p.vx *= 0.99; p.vd *= 0.99; }
      else { const f = Math.exp(-dt * 2.5); p.vx *= f; p.vd *= f; }
    }
    for (let i = G.texts.length - 1; i >= 0; i--) { const x = G.texts[i]; x.t += dt; if (x.t > 1.3) G.texts.splice(i, 1); }
    // wakes: a short memory of where each stern has been, drifting with the current
    const drift = G.L.cur * 0.6 * dt;
    for (const b of G.boats) {
      const w = b.wk;
      for (let j = 0; j < WK; j++) { w[j * 5 + 3] += dt; w[j * 5 + 1] -= drift; }
      b.wt += dt;
      if (b.wt > 0.055 && b.v > 15) { b.wt = 0; const o = b.wi * 5; w[o] = b.x - Math.sin(b.th) * 36; w[o + 1] = b.d - Math.cos(b.th) * 36; w[o + 2] = b.th; w[o + 3] = 0; w[o + 4] = b.v; b.wi = (b.wi + 1) % WK; b.wn = Math.min(WK, b.wn + 1); }
      // spray from the bow on a hard turn at speed, and while a gust carries the boat
      if ((Math.abs(b.turn) > 1.1 && b.v > 90) || b.boost > 0) {
        b.spray -= dt;
        if (b.spray < 0 && Math.abs(b.d - G.cam.d) < 500) {
          b.spray = 0.035; const sn = Math.sin(b.th), cs = Math.cos(b.th), o = b.boost > 0 ? (Math.random() < 0.5 ? -1 : 1) : -Math.sign(b.turn);
          const p = spawn(G, 0, b.x + sn * 36 + cs * o * 10, b.d + cs * 36 - sn * o * 10, cs * o * (50 + Math.random() * 60), -sn * o * (50 + Math.random() * 60), 0.5, 2 + Math.random() * 1.5, '#EAF6FF');
          if (p) p.vz = 70 + Math.random() * 60;
        }
      }
    }
    // drifting foam shows the current; wind lines show the wind
    const cam = G.cam, half = 420 / cam.z;
    for (let i = 0; i < FN; i++) {
      const o = i * 4; G.foam[o + 2] += dt;
      if (G.foam[o + 2] > G.foam[o + 3] || Math.abs(G.foam[o + 1] - cam.d) > half + 60) {
        const d = cam.d + (Math.random() * 2 - 1) * half; bank(G, d);
        G.foam[o] = BL + 10 + Math.random() * (BR - BL - 20); G.foam[o + 1] = d; G.foam[o + 2] = 0; G.foam[o + 3] = 2 + Math.random() * 3;
      } else G.foam[o + 1] -= current(G, G.foam[o], G.foam[o + 1]) * dt;
    }
    for (let i = 0; i < WLN; i++) {
      const o = i * 5; G.wl[o + 2] += dt;
      const w = windAt(G, G.wl[o + 1]);
      if (G.wl[o + 2] > G.wl[o + 3]) {
        if (i > 8 + w.str * 18) continue;
        const ww = 700 / cam.z; G.wl[o] = cam.x + (Math.random() * 2 - 1) * ww; G.wl[o + 1] = cam.d + (Math.random() * 2 - 1) * half; G.wl[o + 2] = 0; G.wl[o + 3] = 1 + Math.random() * 0.9; G.wl[o + 4] = 40 + Math.random() * 50;
      } else { const sp = 160 + 260 * w.str; G.wl[o] += Math.sin(w.dir) * sp * dt; G.wl[o + 1] += Math.cos(w.dir) * sp * dt; }
    }
    G.cheer = Math.max(0, G.cheer - dt * 0.15);
    if (G.hint) { G.hint.t -= dt; if (G.hint.t <= 0) G.hint = null; }
    G.guideT = Math.max(0, G.guideT - dt);
    void t;
  }
  // one-time hints; the wind-change warning comes about two seconds before every shift
  function hint(G, key, sec) { if (G.demo || G.seen[key]) return; G.seen[key] = 1; G.hint = { s: S.t(key), key, t: sec || 3.6 }; }
  function tutor(G) {
    if (G.demo || G.phase !== 'race' || G.done) return;
    const P = G.P, L = G.L, tut = L.tut || [], has = k => tut.indexOf(k) >= 0;
    const ahead = (arr, k, dist) => { for (const h of arr) if ((!k || h.k === k) && h.d > P.d && h.d < P.d + dist) return true; return false; };
    if (has('drag') && !G.seen.hDrag) { if (!G.hint || G.hint.key !== 'hDrag') G.hint = { s: S.t('hDrag'), key: 'hDrag', t: 1, hand: 1 }; G.hint.t = 1; if ((G.dragged > 160 && G.t > 2.5) || G.t > 10) { G.seen.hDrag = 1; G.hint = null; } return; }
    if (has('gust') && ahead(G.gusts, null, 480)) hint(G, 'hGust');
    if (has('glow') && P.glow > 0.8 && G.t > 6) { G.glowT += 1 / 120; if (G.glowT > 1.5) hint(G, 'hGlow'); }
    if (has('island') && G.islands[0] && P.d > G.islands[0].d - G.islands[0].rd - 700) hint(G, 'hIsland');
    if (has('hyac') && ahead(G.haz, 'hyac', 520)) hint(G, 'hHyac');
    if (has('log') && G.logs.some(l => l.d > P.d && l.d < P.d + 520)) hint(G, 'hLog');
    if (has('net') && ahead(G.haz, 'net', 520)) hint(G, 'hNet');
    if (has('rocks') && G.gardens.some(g => P.d > g[0] - 650 && P.d < g[0])) hint(G, 'hRocks');
    if (has('lake') && G.t > 1) hint(G, 'hLake', 4.5);
    if (has('night') && G.t > 1) hint(G, 'hNight');
    if (has('cur') && G.t > 1) hint(G, 'hCur', 4.5);
    const wi = windAt(G, P.d).i, nx = G.wind[wi + 1];
    if (has('cross') && wi >= 1 && Math.abs(Math.sin(G.wind[wi].dir)) > 0.9) hint(G, 'hCross');
    if (has('tack') && nx && Math.cos(nx.dir) < -0.9 && P.d > nx.d0 - BLEND - 420 && !G.seen.hTack) { hint(G, 'hTack', 5); G.guideT = 8; }
    // the wind is about to change: toast, chime and a ghost arrow on the dial
    if (nx && G.warned <= wi && P.d > nx.d0 - BLEND - Math.max(80, P.v * 2.1)) {
      G.warned = wi + 1; G.warnT = 3.2;
      if (G.hint == null) S.toast(S.t('windShift'), 1600);
      SND.play('shield');
    }
    G.warnT = Math.max(0, G.warnT - 1 / 120);
  }
  function camera(G, dt) {
    const P = G.P, cam = G.cam;
    const vd = Math.cos(P.th) * P.v - P.cur, vx = Math.sin(P.th) * P.v;
    cam.look += (clamp(vd * 0.4, -30, 80) - cam.look) * (1 - Math.exp(-dt * 1.5)); // a slight look-ahead, eased
    const zoom = G.zoomT > 1.01;
    const td = P.d + (zoom ? 40 : 125 + cam.look);
    bank(G, P.d + 200); const rc = (BL + BR) / 2, follow = G.L.W > 450 ? 0.85 : 0.55;
    const tx = zoom ? P.x : rc + (P.x - rc) * follow + clamp(vx * 0.25, -60, 60);
    cam.d += (td - cam.d) * (1 - Math.exp(-dt * 5));
    cam.x += (tx - cam.x) * (1 - Math.exp(-dt * 3));
    cam.z += (G.zoomT - cam.z) * (1 - Math.exp(-dt * 3));
  }

  /* ------------------------------------------------------------- particles and text */
  function spawn(G, k, x, d, vx, vd, life, r, col) {
    if (G.pn >= PMAX) return null;
    const p = G.parts[G.pn++]; p.k = k; p.x = x; p.d = d; p.vx = vx; p.vd = vd; p.z = 0; p.vz = 0; p.t = 0; p.life = life; p.r = r; p.col = col; p.rot = Math.random() * TAU; return p;
  }
  function ring(G, x, d, r) { spawn(G, 7, x, d, 0, 0, 0.8, r, '#fff'); }
  function splash(G, x, d, n, pw) {
    if (Math.abs(d - G.cam.d) > 600) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = (50 + Math.random() * 130) * pw, p = spawn(G, 0, x, d, Math.cos(a) * s, Math.sin(a) * s, 0.9, 2 + Math.random() * 2.5, i % 3 ? '#EAF6FF' : '#BFE3F7'); if (p) p.vz = (100 + Math.random() * 120) * pw; }
    spawn(G, 1, x, d, 0, 0, 0.6, 10 * pw + 4, '#fff'); ring(G, x, d, 18 * pw + 6);
  }
  function confetti(G, n) {
    const P = G.P, C = ['#D8483B', '#F2C230', '#2E9E4F', '#2A6FBF', '#FBFAF6', '#F08A24', '#E26B9A'];
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = 60 + Math.random() * 220, p = spawn(G, 5, P.x + (Math.random() - 0.5) * 200, P.d + 60 + (Math.random() - 0.5) * 120, Math.cos(a) * s, Math.sin(a) * s, 1.6 + Math.random(), 3 + Math.random() * 3, C[i % C.length]); if (p) { p.z = 40 + Math.random() * 80; p.vz = 60 + Math.random() * 80; } }
  }
  function text(G, x, d, s, col, big) { G.texts.push({ x, d, s, col, big, t: 0 }); }

  /* ------------------------------------------------------------- sprites */
  // every prop is drawn once into an offscreen canvas; painted art (img/mini/<name>.webp) replaces a sprite when it loads
  const SPR = {};
  function mk(name, w, h, ax, ay, fn) {
    const c2 = document.createElement('canvas'); c2.width = Math.ceil(w * RS); c2.height = Math.ceil(h * RS);
    const x = c2.getContext('2d'); x.scale(RS, RS); x.lineJoin = 'round'; x.lineCap = 'round'; fn(x, w, h);
    c2.bw = w; c2.bh = h; c2.ax = ax; c2.ay = ay; SPR[name] = c2; return c2;
  }
  function fs(c, fill, lw) { c.fillStyle = fill; c.fill(); c.lineWidth = lw || 2; c.strokeStyle = INK; c.stroke(); }
  function ell(c, x, y, rx, ry, r) { c.beginPath(); c.ellipse(x, y, rx, ry, r || 0, 0, TAU); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function shade(c, x, y, rx, ry) { c.fillStyle = 'rgba(70,45,15,.22)'; ell(c, x, y, rx, ry); c.fill(); }
  function poly(c, pts) { c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); }
  // an oblique box: front face, roof going up-right, right side face
  function box(c, x0, y0, w, h, dx, dy, front, side, top) {
    poly(c, [x0 + w, y0, x0 + w + dx, y0 + dy, x0 + w + dx, y0 + dy + h, x0 + w, y0 + h]); fs(c, side);
    poly(c, [x0, y0, x0 + dx, y0 + dy, x0 + w + dx, y0 + dy, x0 + w, y0]); fs(c, top);
    c.beginPath(); c.rect(x0, y0, w, h); fs(c, front);
  }
  function leaf(c, x, y, a, len, col, droop) {
    const ca = Math.cos(a), sa = Math.sin(a), ex = x + ca * len, ey = y + sa * len * 0.6 + droop;
    const mx = x + ca * len * 0.55, my = y + sa * len * 0.33 - 6, nx = -sa, ny = ca * 0.6;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx + nx * 8, my + ny * 8 - 2, ex, ey); c.quadraticCurveTo(mx - nx * 4, my - ny * 4 + 3, x, y);
    c.fillStyle = col; c.fill(); c.lineWidth = 1.3; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = 'rgba(30,60,20,.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
  }
  function palmArt(c, v) {
    const bx = 65, by = 172, lean = [-16, 12, 24][v], h = [126, 108, 138][v], tx = bx + lean, ty = by - h, qx = bx + lean * 0.15, qy = by - h * 0.55;
    shade(c, bx + 18, by - 2, 32, 8);
    c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(qx, qy, tx, ty); c.stroke();
    c.strokeStyle = '#8B6239'; c.lineWidth = 8; c.stroke();
    c.strokeStyle = '#B08452'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(bx - 2, by - 3); c.quadraticCurveTo(qx - 2, qy, tx - 2, ty + 3); c.stroke();
    c.strokeStyle = 'rgba(60,35,15,.6)'; c.lineWidth = 1.5;
    for (let k = 0.08; k < 0.95; k += 0.085) { const u = 1 - k, px = u * u * bx + 2 * u * k * qx + k * k * tx, py = u * u * by + 2 * u * k * qy + k * k * ty; c.beginPath(); c.moveTo(px - 4, py + 1.5); c.lineTo(px + 4, py - 1); c.stroke(); }
    c.lineWidth = 1;
    for (let k = 0; k < 7; k++) { circ(c, tx - 9 + (k % 4) * 5, ty + 8 + Math.floor(k / 4) * 5, 3); fs(c, '#C8642A', 1); }
    const A = [-3.0, -2.5, -2.0, -1.5, -1.05, -0.55, -0.1];
    for (const a of A) leaf(c, tx, ty, a, 56, '#3F7A2A', 20);
    for (const a of A) leaf(c, tx, ty, a + 0.25, 47, '#5E9E3C', 14);
    circ(c, tx, ty, 5); fs(c, '#6B4A26', 1.3);
  }
  function fan(c, x, y, r) { // a doum palm crown
    c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k <= 12; k++) { const a = -PI - 0.25 + k * (PI + 0.5) / 12, q = k % 2 ? r : r * 0.8; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8); }
    c.closePath(); fs(c, '#4F8A34', 1.5);
    c.strokeStyle = 'rgba(25,55,20,.55)'; c.lineWidth = 1;
    for (let k = 1; k < 12; k += 2) { const a = -PI - 0.25 + k * (PI + 0.5) / 12; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.76); c.stroke(); }
    c.beginPath(); c.moveTo(x, y); for (let k = 0; k <= 8; k++) { const a = -PI + k * PI / 8; c.lineTo(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.42); } c.closePath(); c.fillStyle = '#6FAA45'; c.fill();
  }
  function doumArt(c) {
    const bx = 70, by = 162;
    shade(c, bx + 18, by - 2, 34, 8);
    const br = (x0, y0, x1, y1, w) => { c.strokeStyle = INK; c.lineWidth = w + 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = '#7A5634'; c.lineWidth = w; c.stroke(); };
    br(bx, by, bx + 2, by - 62, 9); br(bx + 2, by - 60, bx - 26, by - 108, 6); br(bx + 2, by - 60, bx + 30, by - 116, 6);
    fan(c, bx - 26, by - 106, 32); fan(c, bx + 30, by - 114, 34);
  }
  function acaciaArt(c, v) {
    const bx = 75, by = 104;
    shade(c, bx + 14, by - 2, 46, 9);
    c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - 2, by - 34); c.moveTo(bx - 2, by - 32); c.lineTo(bx - 32, by - 56); c.moveTo(bx - 2, by - 32); c.lineTo(bx + 28, by - 58); c.stroke();
    c.strokeStyle = '#6E4C2E'; c.lineWidth = 4.5; c.stroke();
    const B = v ? [[-40, -64, 30, 12], [-8, -72, 34, 13], [26, -67, 32, 12], [50, -60, 18, 9]] : [[-46, -60, 26, 11], [-16, -68, 34, 13], [20, -66, 34, 12], [46, -58, 22, 10]];
    for (const q of B) { ell(c, bx + q[0], by + q[1], q[2], q[3]); fs(c, '#58782C', 1.6); }
    for (const q of B) { ell(c, bx + q[0] - 3, by + q[1] - 4, q[2] * 0.7, q[3] * 0.55); c.fillStyle = '#7A9E40'; c.fill(); }
  }
  function bushArt(c, v) {
    shade(c, 27, 33, 22, 5);
    const B = v ? [[16, 22, 11], [30, 18, 13], [40, 25, 9]] : [[14, 24, 10], [26, 19, 12], [38, 24, 10]];
    for (const q of B) { circ(c, q[0], q[1], q[2]); fs(c, v ? '#6E9A3A' : '#5E8F38', 1.5); }
    for (const q of B) { circ(c, q[0] - 2, q[1] - 3, q[2] * 0.5); c.fillStyle = 'rgba(170,210,110,.55)'; c.fill(); }
  }
  function stoneArt(c, v) {
    shade(c, 32, 34, 24, 5);
    poly(c, v ? [8, 34, 12, 18, 26, 9, 44, 12, 54, 26, 52, 35] : [10, 34, 16, 20, 30, 14, 40, 16, 48, 30, 46, 35]); fs(c, v ? '#A08C74' : '#9A8670', 1.8);
    poly(c, v ? [14, 22, 26, 13, 40, 15, 30, 22] : [18, 22, 30, 17, 38, 19, 28, 25]); c.fillStyle = 'rgba(255,240,210,.35)'; c.fill();
  }
  function duneArt(c) {
    c.beginPath(); c.moveTo(4, 64); c.quadraticCurveTo(60, 8, 120, 14); c.quadraticCurveTo(180, 18, 236, 64); c.closePath(); c.fillStyle = '#F2D594'; c.fill();
    c.beginPath(); c.moveTo(120, 14); c.quadraticCurveTo(170, 20, 236, 64); c.lineTo(110, 64); c.quadraticCurveTo(130, 40, 120, 14); c.closePath(); c.fillStyle = '#DDB06C'; c.fill();
    c.strokeStyle = 'rgba(150,100,40,.35)'; c.lineWidth = 1.5; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(40 + k * 20, 56 - k * 6); c.quadraticCurveTo(80 + k * 10, 40 - k * 8, 110, 46 - k * 9); c.stroke(); }
  }
  const HOUSES = [ // city, city, mud, mud, nubian, nubian
    { wall: '#F4EEDF', side: '#D8CFBA', roof: '#E9E1CF', door: '#2A7FB0', deco: 'city' },
    { wall: '#F2DFA8', side: '#D6BF84', roof: '#EAD39A', door: '#3E9A6A', deco: 'city' },
    { wall: '#D9A066', side: '#B9824C', roof: '#E3B27A', door: '#2A7FB0', deco: 'mud' },
    { wall: '#C98A58', side: '#A86E42', roof: '#D89C68', door: '#3E9A6A', deco: 'mud', hosh: 1 },
    { wall: '#F0D9A0', side: '#D2B87C', roof: '#E8CF92', door: '#2E86C1', deco: 'nubian' },
    { wall: '#9CC6E0', side: '#7CA6C4', roof: '#B7D6EA', door: '#F2C230', deco: 'nubian' }
  ];
  function houseArt(c, o) {
    const x0 = 14, y0 = 40, w = 72, h = 40;
    c.fillStyle = 'rgba(70,45,15,.22)'; poly(c, [x0 + 4, y0 + h, x0 + w + 30, y0 + h, x0 + w + 38, y0 + h - 8, x0 + 16, y0 + h - 8]); c.fill();
    if (o.hosh) { c.beginPath(); c.rect(x0 - 10, y0 + 18, 12, 22); fs(c, o.side, 1.6); }
    box(c, x0, y0, w, h, 16, -14, o.wall, o.side, o.roof);
    c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 + 2, y0 + 3); c.lineTo(x0 + w - 2, y0 + 3); c.stroke();
    const dx = x0 + w * 0.3, dw = 16, dh = 25;
    c.beginPath(); c.moveTo(dx, y0 + h); c.lineTo(dx, y0 + h - dh + dw / 2); c.arc(dx + dw / 2, y0 + h - dh + dw / 2, dw / 2, PI, 0); c.lineTo(dx + dw, y0 + h); c.closePath(); fs(c, o.door, 1.6);
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(dx + dw / 2, y0 + h - dh + 2); c.lineTo(dx + dw / 2, y0 + h); c.stroke();
    c.beginPath(); c.rect(x0 + w * 0.64, y0 + 11, 13, 11); fs(c, '#3A2A20', 1.6);
    c.strokeStyle = '#8A5A32'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0 + w * 0.64 + 6.5, y0 + 11); c.lineTo(x0 + w * 0.64 + 6.5, y0 + 22); c.stroke();
    if (o.deco === 'nubian') { // white triangles along the top and a painted arch round the door
      c.fillStyle = '#FBFAF6'; for (let x = x0 + 3; x < x0 + w - 8; x += 11) { c.beginPath(); c.moveTo(x, y0 + 4); c.lineTo(x + 5, y0 + 12); c.lineTo(x + 10, y0 + 4); c.fill(); }
      c.strokeStyle = '#D8483B'; c.lineWidth = 2; c.beginPath(); c.arc(dx + dw / 2, y0 + h - dh + dw / 2, dw / 2 + 4, PI, 0); c.stroke();
    } else if (o.deco === 'mud') {
      c.strokeStyle = 'rgba(90,50,20,.22)'; c.lineWidth = 1; for (let y = y0 + 8; y < y0 + h; y += 8) { c.beginPath(); c.moveTo(x0 + 2, y); c.lineTo(x0 + w - 2, y); c.stroke(); }
    } else { c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y0 + h - 4); c.lineTo(x0 + w, y0 + h - 4); c.stroke(); }
  }
  function domeArt(c, x, y, r, col, tall) {
    c.beginPath(); c.moveTo(x - r, y);
    if (tall) { c.quadraticCurveTo(x - r * 1.05, y - r * 1.2, x, y - r * 2.1); c.quadraticCurveTo(x + r * 1.05, y - r * 1.2, x + r, y); } else c.arc(x, y, r, PI, 0);
    c.closePath(); fs(c, col, 1.8);
    c.beginPath(); c.moveTo(x + r * 0.15, y - (tall ? r * 1.9 : r * 0.98)); if (tall) c.quadraticCurveTo(x + r * 1.0, y - r * 1.1, x + r, y); else c.arc(x, y, r, -PI / 2 + 0.15, 0); c.lineTo(x + r * 0.2, y); c.closePath(); c.fillStyle = 'rgba(0,0,0,.12)'; c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - (tall ? r * 2.1 : r)); c.lineTo(x, y - (tall ? r * 2.1 : r) - 9); c.stroke(); circ(c, x, y - (tall ? r * 2.1 : r) - 10, 2.5); fs(c, '#E2B33C', 1.2);
  }
  function qubbaArt(c) { shade(c, 40, 78, 30, 6); box(c, 14, 46, 40, 32, 10, -8, '#F7F3EA', '#DCD4C2', '#EEE8DA'); domeArt(c, 39, 40, 19, '#F7F3EA'); c.beginPath(); c.moveTo(28, 78); c.lineTo(28, 64); c.arc(34, 64, 6, PI, 0); c.lineTo(40, 78); fs(c, '#2E9E4F', 1.4); }
  function mosqueArt(c) {
    shade(c, 66, 150, 52, 8);
    c.beginPath(); c.rect(16, 40, 15, 110); fs(c, '#F4EEDF'); c.beginPath(); c.rect(12, 66, 23, 7); fs(c, '#E9E1CF', 1.6);
    poly(c, [13, 40, 23.5, 16, 34, 40]); fs(c, '#5FA37A'); c.strokeStyle = '#E2B33C'; c.lineWidth = 2.4; c.beginPath(); c.arc(23.5, 9, 4.5, 0.6, PI * 1.6); c.stroke();
    box(c, 34, 108, 72, 42, 14, -12, '#F4EEDF', '#D8CFBA', '#E9E1CF');
    domeArt(c, 77, 100, 22, '#5FA37A');
    for (const x of [44, 62, 80]) { c.beginPath(); c.moveTo(x, 132); c.lineTo(x, 122); c.arc(x + 5, 122, 5, PI, 0); c.lineTo(x + 10, 132); fs(c, '#3A2A20', 1.3); }
    c.beginPath(); c.moveTo(92, 150); c.lineTo(92, 136); c.arc(98, 136, 6, PI, 0); c.lineTo(104, 150); fs(c, '#2E9E4F', 1.4);
  }
  function mahdiArt(c) { // the silver pointed dome of Omdurman
    shade(c, 80, 152, 64, 8);
    box(c, 22, 104, 96, 48, 18, -14, '#F2E6C8', '#D6C7A2', '#E8DBB8');
    for (const x of [30, 52, 74, 96]) { c.beginPath(); c.moveTo(x, 152); c.lineTo(x, 130); c.arc(x + 7, 130, 7, PI, 0); c.lineTo(x + 14, 152); fs(c, '#6A5A48', 1.3); }
    for (const x of [30, 112]) domeArt(c, x, 96, 9, '#C9D2DA');
    domeArt(c, 76, 94, 30, '#C9D2DA', 1);
  }
  function pyramidsArt(c) {
    shade(c, 160, 168, 128, 10);
    const pyr = (cx, base, h, bw) => {
      poly(c, [cx - bw / 2, base, cx, base - h, cx + bw * 0.12, base]); fs(c, '#E2B272', 1.8);
      poly(c, [cx + bw * 0.12, base, cx, base - h, cx + bw / 2, base]); fs(c, '#B9844A', 1.8);
      c.strokeStyle = 'rgba(80,50,20,.28)'; c.lineWidth = 1;
      for (let y = base - 9; y > base - h + 12; y -= 9) { const k = (base - y) / h; c.beginPath(); c.moveTo(cx - bw / 2 * (1 - k) + 2, y); c.lineTo(cx + bw / 2 * (1 - k) - 2, y); c.stroke(); }
    };
    pyr(70, 166, 104, 70); pyr(212, 168, 92, 64); pyr(140, 172, 142, 88);
    poly(c, [122, 172, 126, 150, 154, 150, 158, 172]); fs(c, '#D9A866', 1.6); c.beginPath(); c.rect(135, 158, 10, 14); fs(c, '#4A3020', 1.2);
  }
  function barkalArt(c) { // Jebel Barkal: the flat-topped holy mountain and its pinnacle
    shade(c, 220, 190, 196, 12);
    poly(c, [14, 192, 34, 150, 46, 96, 64, 70, 110, 62, 200, 58, 290, 60, 318, 66, 330, 92, 338, 150, 352, 192]); fs(c, '#C98D5A', 2.4);
    c.fillStyle = 'rgba(110,55,25,.25)'; poly(c, [318, 66, 330, 92, 338, 150, 352, 192, 300, 192, 296, 120]); c.fill();
    c.strokeStyle = 'rgba(110,55,25,.35)'; c.lineWidth = 2; for (let x = 60; x < 320; x += 22) { c.beginPath(); c.moveTo(x, 70 + (x % 3) * 4); c.lineTo(x - 6, 150 + (x % 5) * 6); c.stroke(); }
    poly(c, [352, 192, 356, 120, 362, 70, 370, 50, 378, 74, 384, 130, 396, 192]); fs(c, '#B97E4D', 2.2);
    c.strokeStyle = '#E8B47C'; c.lineWidth = 4; c.beginPath(); c.moveTo(68, 71); c.lineTo(110, 65); c.lineTo(200, 61); c.lineTo(288, 63); c.stroke();
    for (let k = 0; k < 7; k++) { c.beginPath(); c.rect(118 + k * 17, 166 - (k % 2) * 5, 8, 26 + (k % 2) * 5); fs(c, '#EAD9B8', 1.4); }
  }
  function deffufaArt(c) {
    shade(c, 130, 130, 112, 10);
    box(c, 24, 70, 170, 62, 18, -12, '#B8743F', '#93582C', '#CC8A52');
    box(c, 62, 34, 92, 36, 14, -10, '#B06C3A', '#8C522A', '#C98550');
    c.strokeStyle = 'rgba(70,35,15,.25)'; c.lineWidth = 1;
    for (let y = 78; y < 132; y += 7) { c.beginPath(); c.moveTo(26, y); c.lineTo(192, y); c.stroke(); }
    for (let k = 0; k < 7; k++) { c.beginPath(); c.rect(30 + k * 8, 124 - k * 8, 10, 8); fs(c, '#D29358', 1); }
  }
  function cowArt(c, v) {
    const body = v ? '#9A6A48' : '#EEE7DA', patch = v ? '#6E4329' : '#C8BDAA';
    shade(c, 34, 42, 22, 4);
    c.lineCap = 'round'; for (const x of [20, 26, 40, 46]) { c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x, 30); c.lineTo(x, 41); c.stroke(); c.strokeStyle = body; c.lineWidth = 2.6; c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(50, 22); c.quadraticCurveTo(57, 26, 55, 36); c.stroke();
    ell(c, 34, 25, 18, 9.5); fs(c, body, 1.8);
    c.beginPath(); c.ellipse(24, 18, 6, 6, 0, PI, 0); fs(c, body, 1.6);
    ell(c, 38, 24, 6, 4.5, 0.3); c.fillStyle = patch; c.fill();
    c.strokeStyle = INK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(9, 16); c.quadraticCurveTo(4, 10, 8, 5); c.moveTo(15, 15); c.quadraticCurveTo(19, 9, 16, 4); c.stroke();
    c.strokeStyle = '#EDE2C6'; c.lineWidth = 1.8; c.stroke();
    ell(c, 12, 22, 7, 6.5, -0.2); fs(c, body, 1.6); ell(c, 9, 26, 4.5, 3); fs(c, v ? '#7A4E34' : '#D9B8A6', 1.2);
    circ(c, 12.5, 20, 1.3); c.fillStyle = INK; c.fill();
  }
  function fieldArt(c) {
    poly(c, [12, 70, 38, 10, 160, 10, 134, 70]); c.fillStyle = '#6E9A3C'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#8A6A3A'; c.stroke();
    c.strokeStyle = '#94C25A'; c.lineWidth = 3; for (let k = 1; k < 8; k++) { const t = k / 8; c.beginPath(); c.moveTo(12 + 122 * t, 70); c.lineTo(38 + 122 * t, 10); c.stroke(); }
  }
  function lampArt(c) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(10, 62); c.lineTo(10, 14); c.stroke(); c.strokeStyle = '#7A5634'; c.lineWidth = 2; c.stroke(); rr(c, 4, 4, 12, 12, 3); fs(c, '#FFE29A', 1.5); }
  function rockArt(c, v) { // a top-down granite boulder
    const R2 = rng(91 + v * 13), pts = [], hi = [];
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + R2() * 0.4, r = 28 + R2() * 8; pts.push(42 + Math.cos(a) * r, 42 + Math.sin(a) * r * 0.9); hi.push(38 + Math.cos(a) * r * 0.6, 37 + Math.sin(a) * r * 0.54); }
    c.fillStyle = 'rgba(30,60,80,.3)'; poly(c, pts.map((p, i) => (p - 42) * 1.12 + 42 + (i % 2 ? 4 : 3))); c.fill();
    poly(c, pts); fs(c, ['#8E877C', '#958A7A', '#857E74'][v % 3], 2.2);
    poly(c, hi); c.fillStyle = '#ADA699'; c.fill();
    c.strokeStyle = 'rgba(50,40,30,.45)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(30 + v * 2, 30); c.lineTo(40, 44); c.lineTo(52, 48); c.stroke();
    c.fillStyle = 'rgba(140,150,70,.5)'; for (let k = 0; k < 3; k++) { circ(c, 34 + R2() * 18, 34 + R2() * 18, 2 + R2() * 2); c.fill(); }
  }
  function sandArt(c, v) {
    for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(236,214,160,' + (0.14 + k * 0.13) + ')'; ell(c, 130, 75, 124 - k * 15, 70 - k * 9.5); c.fill(); }
    c.strokeStyle = 'rgba(180,150,95,.55)'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(130 + (v ? 8 : -8), 78, 80 - k * 16, 36 - k * 7, 0, PI * 1.1, PI * 1.9); c.stroke(); }
    c.fillStyle = '#B8A07A'; for (let k = 0; k < 6; k++) { circ(c, 90 + k * 17, 70 + (k % 3) * 9, 2.2); c.fill(); }
  }
  function hyacArt(c, v) { // a floating clump of water hyacinth with lilac flowers
    const R2 = rng(33 + v * 7);
    for (let k = 0; k < 16; k++) {
      const a = R2() * TAU, q = Math.sqrt(R2()) * 26, x = 40 + Math.cos(a) * q, y = 40 + Math.sin(a) * q, r = 8 + R2() * 5;
      c.beginPath(); c.arc(x, y, r, a + 0.4, a + TAU - 0.4); c.lineTo(x, y); c.closePath(); fs(c, k % 3 ? '#4C8A3A' : '#6AA94C', 1.2);
    }
    for (let k = 0; k < 4; k++) { const x = 26 + R2() * 28, y = 26 + R2() * 28; for (let j = 0; j < 5; j++) { circ(c, x + (j % 2) * 4 - 2, y - j * 3, 3); fs(c, j % 2 ? '#B48AE0' : '#C9A6EE', 0.8); } circ(c, x, y - 7, 1.4); c.fillStyle = '#F2C230'; c.fill(); }
  }
  function palmtopArt(c) { // a drowned palm's crown in the lake
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + (k % 2) * 0.2, L = k % 2 ? 44 : 52, ex = 60 + Math.cos(a) * L, ey = 60 + Math.sin(a) * L, nx = -Math.sin(a), ny = Math.cos(a); c.beginPath(); c.moveTo(60, 60); c.quadraticCurveTo(60 + Math.cos(a) * L * 0.5 + nx * 9, 60 + Math.sin(a) * L * 0.5 + ny * 9, ex, ey); c.quadraticCurveTo(60 + Math.cos(a) * L * 0.5 - nx * 6, 60 + Math.sin(a) * L * 0.5 - ny * 6, 60, 60); fs(c, k % 3 === 0 ? '#9C9A45' : k % 2 ? '#4E8A34' : '#62A040', 1.3); }
    circ(c, 60, 60, 7); fs(c, '#6B4A26', 1.4);
  }
  function logArt(c) {
    rr(c, 8, 8, 104, 18, 9); fs(c, '#7A5232', 2);
    c.strokeStyle = 'rgba(50,30,15,.6)'; c.lineWidth = 1.2; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(16 + k * 4, 12 + k * 3 % 10); c.lineTo(96 - k * 6, 12 + (k * 5) % 11); c.stroke(); }
    ell(c, 108, 17, 5, 8.5); fs(c, '#C9A070', 1.6); ell(c, 108, 17, 2.5, 4.5); c.strokeStyle = '#8A6A40'; c.lineWidth = 1; c.stroke();
    c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(44, 9); c.lineTo(38, 1); c.stroke(); c.strokeStyle = '#7A5232'; c.lineWidth = 2; c.stroke();
  }
  function beadArt(c) {
    const g = c.createRadialGradient(13, 12, 2, 17, 17, 13); g.addColorStop(0, '#BDF2FF'); g.addColorStop(0.45, '#1E88C8'); g.addColorStop(1, '#0E4E86');
    circ(c, 17, 17, 12); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#E2B33C'; c.lineWidth = 3; c.beginPath(); c.ellipse(17, 17, 12, 4, 0, 0, TAU); c.stroke();
    circ(c, 13, 12, 3); c.fillStyle = 'rgba(255,255,255,.85)'; c.fill();
  }
  function glowArt(c, col) { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  const SCARF = ['#D8483B', '#F2C230', '#2E9E4F', '#2A6FBF', '#F08A24'];
  function hullPath(c, s) {
    const x = 35, y = 60; c.beginPath(); c.moveTo(x, y - 46 * s);
    c.bezierCurveTo(x + 13 * s, y - 32 * s, x + 17 * s, y - 6 * s, x + 16 * s, y + 14 * s); c.bezierCurveTo(x + 15 * s, y + 32 * s, x + 10 * s, y + 41 * s, x, y + 42 * s);
    c.bezierCurveTo(x - 10 * s, y + 41 * s, x - 15 * s, y + 32 * s, x - 16 * s, y + 14 * s); c.bezierCurveTo(x - 17 * s, y - 6 * s, x - 13 * s, y - 32 * s, x, y - 46 * s); c.closePath();
  }
  function hullArt(c, i) { // a felucca from above, bow up, with its crew
    const C = CREW[i], x = 35, y = 60;
    hullPath(c, 1); fs(c, C.hull, 2.4);
    hullPath(c, 0.9); c.lineWidth = 3.5; c.strokeStyle = C.trim; c.stroke();
    hullPath(c, 0.78); c.fillStyle = C.deck; c.fill(); c.lineWidth = 1.3; c.strokeStyle = 'rgba(60,35,15,.6)'; c.stroke();
    c.strokeStyle = 'rgba(90,55,25,.35)'; c.lineWidth = 1; for (const o of [-6, 0, 6]) { c.beginPath(); c.moveTo(x + o, y - 30); c.lineTo(x + o * 1.4, y + 30); c.stroke(); }
    c.strokeStyle = '#8A5A32'; c.lineWidth = 3; for (const o of [-2, 16]) { c.beginPath(); c.moveTo(x - 11, y + o); c.lineTo(x + 11, y + o); c.stroke(); }
    if (i === 0) { c.fillStyle = '#F2C230'; for (let k = 0; k < 5; k++) for (const sd of [-1, 1]) { const yy = y - 20 + k * 11, xx = x + sd * (13.5 - Math.abs(k - 1.5) * 0.6); c.beginPath(); c.moveTo(xx - 2, yy); c.lineTo(xx + 2, yy); c.lineTo(xx, yy - 4); c.fill(); } }
    circ(c, x, y - 14, 4); fs(c, '#5A3A1E', 1.5); // mast step
    // stern crew: Nour (dark hair, colourful scarf) on the player's boat, a sailor in a white imma on the rivals'
    ell(c, x, y + 28, 10, 7); fs(c, '#FBFAF6', 1.6);
    if (i === 0) {
      for (let k = 0; k < 5; k++) { c.strokeStyle = SCARF[k]; c.lineWidth = 2.6; c.beginPath(); c.arc(x, y + 26, 7, PI * (0.15 + k * 0.14), PI * (0.29 + k * 0.14)); c.stroke(); }
      circ(c, x, y + 25, 6); fs(c, '#9A6440', 1.5); c.beginPath(); c.arc(x, y + 25.5, 6, PI * 0.95, PI * 2.05); c.fillStyle = '#1B130F'; c.fill();
      // the fennec at the bow, ears up
      ell(c, x, y - 26, 5, 6); fs(c, '#F08A24', 1.3);
      for (const sd of [-1, 1]) { poly(c, [x + sd * 2, y - 33, x + sd * 9, y - 43, x + sd * 6, y - 30]); fs(c, '#F08A24', 1.2); poly(c, [x + sd * 3.5, y - 33.5, x + sd * 7.5, y - 39.5, x + sd * 5.5, y - 31.5]); c.fillStyle = '#FFE2C4'; c.fill(); }
      circ(c, x, y - 33, 5); fs(c, '#F08A24', 1.3); circ(c, x, y - 36.5, 2.2); c.fillStyle = '#FFF2DE'; c.fill(); circ(c, x, y - 38, 1); c.fillStyle = INK; c.fill();
      c.strokeStyle = '#2A6FBF'; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y - 30, 4, 0.2, PI - 0.2); c.stroke();
    } else {
      circ(c, x, y + 25, 6.5); fs(c, '#FBFAF6', 1.5); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y + 25, 3.5, 0.3, 4.5); c.stroke();
      if (i !== 2) { ell(c, x, y - 2, 7, 5); fs(c, C.trim, 1.3); circ(c, x, y - 3, 4.5); fs(c, '#8E5A36', 1.2); c.beginPath(); c.arc(x, y - 3.5, 4.5, PI, TAU); c.fillStyle = '#1B130F'; c.fill(); }
    }
  }
  function buildSprites() {
    for (let v = 0; v < 3; v++) mk('palm' + v, 130, 180, 65, 172, c => palmArt(c, v));
    mk('doum0', 140, 170, 70, 162, doumArt);
    for (let v = 0; v < 2; v++) { mk('acacia' + v, 150, 112, 75, 104, c => acaciaArt(c, v)); mk('bush' + v, 54, 38, 27, 33, c => bushArt(c, v)); mk('stone' + v, 64, 40, 32, 34, c => stoneArt(c, v)); mk('cow' + v, 64, 46, 32, 42, c => cowArt(c, v)); }
    mk('dune0', 240, 70, 120, 64, duneArt);
    HOUSES.forEach((o, i) => mk('house' + i, 120, 90, 58, 80, c => houseArt(c, o)));
    mk('qubba', 72, 84, 38, 78, qubbaArt); mk('mosque', 126, 158, 64, 150, mosqueArt); mk('mahdi', 160, 160, 80, 152, mahdiArt);
    mk('pyramids', 300, 180, 150, 172, pyramidsArt); mk('barkal', 420, 200, 210, 192, barkalArt); mk('deffufa', 240, 140, 120, 132, deffufaArt);
    mk('field0', 172, 80, 86, 40, fieldArt); mk('lamp', 20, 64, 10, 62, lampArt);
    for (let v = 0; v < 6; v++) mk('rock' + v, 84, 84, 42, 42, c => rockArt(c, v));
    for (let v = 0; v < 2; v++) mk('sandbar' + v, 260, 150, 130, 75, c => sandArt(c, v));
    for (let v = 0; v < 3; v++) mk('hyac' + v, 80, 80, 40, 40, c => hyacArt(c, v));
    mk('palmtop', 120, 120, 60, 60, palmtopArt); mk('log', 120, 34, 60, 17, logArt); mk('bead', 34, 34, 17, 17, beadArt);
    mk('glowW', 128, 128, 64, 64, c => glowArt(c, 'rgba(255,205,110,.95)')); mk('glowC', 128, 128, 64, 64, c => glowArt(c, 'rgba(190,240,255,.9)'));
    for (let i = 0; i < 4; i++) mk('hull' + i, 70, 120, 35, 60, c => hullArt(c, i));
  }
  // draws sprite `name` with its anchor at (x, y); painted art of the same name takes its place when present
  function spr(c, name, x, y, s, flip) {
    const sp = SPR[name], im = S.IMG[name]; s = s || 1;
    const w = sp.bw * s, h = im ? w * im.height / im.width : sp.bh * s, ax = sp.ax / sp.bw * w, ay = sp.ay / sp.bh * h;
    if (flip) { c.save(); c.translate(x, y); c.scale(-1, 1); c.drawImage(im || sp, -ax, -ay, w, h); c.restore(); }
    else c.drawImage(im || sp, x - ax, y - ay, w, h);
  }
  const ART = Object.keys(SPR); // filled after buildSprites()
  let PAT = null;
  function makePatterns(c, T) {
    const tile = (w, base, fn) => { const t = document.createElement('canvas'); t.width = w; t.height = w; const x = t.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, w, w); fn(x, w); return t; };
    const R2 = rng(5);
    const sand = S.IMG.land_sand || tile(256, T.sand, (x, w) => {
      for (let i = 0; i < 70; i++) { x.fillStyle = R2() < 0.5 ? 'rgba(255,245,220,.16)' : 'rgba(150,100,50,.1)'; ell(x, R2() * w, R2() * w, 10 + R2() * 34, 6 + R2() * 16, R2() * 3); x.fill(); }
      x.fillStyle = 'rgba(120,85,50,.35)'; for (let i = 0; i < 40; i++) { circ(x, R2() * w, R2() * w, 1 + R2() * 1.5); x.fill(); }
      x.strokeStyle = 'rgba(150,105,55,.14)'; x.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = R2() * w; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y - 8, w * 0.6, y + 8, w, y); x.stroke(); }
    });
    const green = S.IMG.land_green || tile(128, T.green, (x, w) => {
      for (let i = 0; i < 50; i++) { x.fillStyle = R2() < 0.5 ? 'rgba(40,80,20,.16)' : 'rgba(200,230,140,.16)'; circ(x, R2() * w, R2() * w, 3 + R2() * 9); x.fill(); }
      x.strokeStyle = 'rgba(50,90,25,.2)'; x.lineWidth = 1.5; for (let i = 0; i < 30; i++) { const px = R2() * w, py = R2() * w; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 2, py - 6); x.moveTo(px + 3, py); x.lineTo(px + 6, py - 5); x.stroke(); }
    });
    PAT = { T, sand: c.createPattern(sand, 'repeat'), green: c.createPattern(green, 'repeat') };
  }

  /* ------------------------------------------------------------- drawing the world */
  const SN = 96, sD = new Float32Array(SN), sL = new Float32Array(SN), sR = new Float32Array(SN);
  let VX0 = 0, VX1 = 1280, VY0 = 0, VY1 = 720;
  function stripW(G, d) { return G.T.strip * (0.85 + 0.25 * Math.sin(d * 0.0023 + 1) + 0.12 * Math.sin(d * 0.009)); }
  function line(c, n, arr, off) { c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(arr[i] + off, -sD[i]); }
  function drawGround(c, G, x0, x1, d0, d1, t) {
    const T = G.T;
    if (!PAT || PAT.T !== T) makePatterns(c, T);
    c.fillStyle = PAT.sand; c.fillRect(x0, -d1, x1 - x0, d1 - d0);
    const step = Math.max(14, (d1 - d0) / (SN - 2)); let n = 0;
    for (let d = d0; n < SN; d += step) { bank(G, d); sD[n] = d; sL[n] = BL; sR[n] = BR; n++; if (d > d1) break; }
    if (T.strip) { // the green ribbon of the Nile valley along both banks
      c.fillStyle = PAT.green; c.beginPath();
      for (let i = 0; i < n; i++) c.lineTo(sL[i] - stripW(G, sD[i]), -sD[i]);
      for (let i = n - 1; i >= 0; i--) c.lineTo(sL[i] + 8, -sD[i]);
      c.closePath(); c.moveTo(sR[0] - 8, -sD[0]);
      for (let i = 0; i < n; i++) c.lineTo(sR[i] - 8, -sD[i]);
      for (let i = n - 1; i >= 0; i--) c.lineTo(sR[i] + stripW(G, sD[i]), -sD[i]);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(110,130,55,.35)'; c.lineWidth = 7;
      c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(sL[i] - stripW(G, sD[i]), -sD[i]); c.stroke();
      c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(sR[i] + stripW(G, sD[i]), -sD[i]); c.stroke();
    }
    // the water
    c.fillStyle = T.water; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(sL[i], -sD[i]); for (let i = n - 1; i >= 0; i--) c.lineTo(sR[i], -sD[i]); c.closePath(); c.fill();
    if (T.alt) { // the Mogran: the Blue Nile and the brown White Nile run side by side
      c.globalAlpha = clamp(1 - (d0 + d1) / 2 / G.L.len * 0.5, 0.45, 1);
      c.fillStyle = T.alt; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo((sL[i] + sR[i]) / 2 + 26 * Math.sin(sD[i] * 0.004 + 0.5), -sD[i]); for (let i = n - 1; i >= 0; i--) c.lineTo(sR[i], -sD[i]); c.closePath(); c.fill();
      c.globalAlpha = 0.35; c.strokeStyle = '#E9F2F0'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo((sL[i] + sR[i]) / 2 + 26 * Math.sin(sD[i] * 0.004 + 0.5) + 3 * Math.sin(sD[i] * 0.05 + t * 2), -sD[i]); c.stroke();
      c.globalAlpha = 1;
    }
    c.globalAlpha = 0.33; c.fillStyle = T.deep; c.beginPath(); // the deep, fast channel mid-river
    for (let i = 0; i < n; i++) c.lineTo(sL[i] + (sR[i] - sL[i]) * 0.3, -sD[i]); for (let i = n - 1; i >= 0; i--) c.lineTo(sR[i] - (sR[i] - sL[i]) * 0.3, -sD[i]); c.closePath(); c.fill();
    c.globalAlpha = 0.5; c.strokeStyle = T.shal; c.lineWidth = 22; line(c, n, sL, 13); c.stroke(); line(c, n, sR, -13); c.stroke();
    c.globalAlpha = 1; c.strokeStyle = '#A9875A'; c.lineWidth = 10; line(c, n, sL, -2); c.stroke(); line(c, n, sR, 2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; line(c, n, sL, 6 + Math.sin(t * 1.5) * 1.5); c.stroke(); line(c, n, sR, -6 - Math.sin(t * 1.5) * 1.5); c.stroke();
    // reeds and papyrus at the water's edge
    c.strokeStyle = '#4E7D2E'; c.lineWidth = 2; c.beginPath();
    const dens = T.papyrus ? 0.75 : T.rocky ? 0.15 : 0.45;
    for (let k = Math.floor(d0 / 30); k * 30 < d1; k++) for (let s = 0; s < 2; s++) {
      if (hash(k, s) > dens) continue;
      const d = k * 30 + hash(s, k) * 20; bank(G, d); const x = s ? BR + 4 : BL - 4, y = -d, sd = s ? 1 : -1;
      for (let j = 0; j < 4; j++) { const ox = x + sd * j * 3, hgt = 12 + hash(k + j, s) * 10; c.moveTo(ox, y); c.quadraticCurveTo(ox + sd * 2, y - hgt * 0.6, ox + sd * 4 + Math.sin(t * 1.6 + k + j) * 1.5, y - hgt); }
    }
    c.stroke();
    // islands
    for (const s of G.islands) {
      if (s.d - s.rd > d1 + 40 || s.d + s.rd < d0 - 40) continue;
      c.globalAlpha = 0.5; c.fillStyle = T.shal; ell(c, s.x, -s.d, s.rx + 16, s.rd + 16); c.fill(); c.globalAlpha = 1;
      ell(c, s.x, -s.d, s.rx, s.rd); c.fillStyle = s.k === 'tuti' ? PAT.green : PAT.sand; c.fill(); c.strokeStyle = '#A9875A'; c.lineWidth = 8; c.stroke();
      if (s.k === 'islet') { for (let k = 0; k < 5; k++) spr(c, 'rock' + k, s.x + Math.cos(k * 1.3) * s.rx * 0.5, -s.d + Math.sin(k * 1.3) * s.rd * 0.5, 0.55 + (k % 2) * 0.2); }
    }
    return n;
  }
  function shimmer(c, G, x0, x1, d0, d1, t) {
    const CS = 96; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath();
    for (let gy = Math.floor(d0 / CS); gy * CS <= d1; gy++) {
      bank(G, gy * CS); const l = Math.max(x0, BL), r = Math.min(x1, BR);
      for (let gx = Math.floor(l / CS); gx * CS < r; gx++) {
        const h = hash(gx, gy), x = gx * CS + h * CS, d = gy * CS + hash(gy, gx + 7) * CS, a = Math.sin(t * 1.7 + h * 20);
        if (a < 0.25 || x < BL + 16 || x > BR - 16) continue;
        const L = 5 + 8 * a; c.moveTo(x - L, -d); c.quadraticCurveTo(x, -d - 3, x + L, -d);
      }
    }
    c.globalAlpha = G.night ? 0.6 : 0.4; c.stroke();
    if (G.night) { c.fillStyle = '#fff'; c.beginPath(); for (let k = 0; k < 40; k++) { const d = d0 + hash(k, 3) * (d1 - d0); bank(G, d); const x = BL + hash(3, k) * (BR - BL); if (Math.sin(t * 3 + k) > 0.3) { c.moveTo(x + 1.6, -d); c.arc(x, -d, 1.6, 0, TAU); } } c.fill(); } // star glints
    c.globalAlpha = 0.5; c.fillStyle = '#fff'; c.beginPath();
    for (let i = 0; i < FN; i++) { const o = i * 4, k = G.foam[o + 2] / G.foam[o + 3], a = Math.sin(clamp(k, 0, 1) * PI); if (a <= 0.05) continue; const r = 1.2 + a * 2.2; c.moveTo(G.foam[o] + r, -G.foam[o + 1]); c.ellipse(G.foam[o], -G.foam[o + 1], r, r * 2.2, 0, 0, TAU); }
    c.fill(); c.globalAlpha = 1;
  }
  function drawProps(c, G, d0, d1, t) {
    const night = G.night;
    for (const p of G.props) {
      if (p.d > d1 + 40 || p.d < d0 - 230) continue;
      const y = -p.d;
      if (p.k === 'person') { person2(c, p, y, t, G); continue; }
      if (p.k === 'saqiya') { saqiya(c, p, y, t); continue; }
      if (p.k.startsWith('cow')) { spr(c, p.k, p.x, y + Math.sin(t * 1.3 + p.x) * 0.6, 0.95, p.f); continue; }
      spr(c, p.k, p.x, y, 1, p.f);
      if (night && p.lit && Math.sin(p.x * 0.37 + p.d) > -0.3) { c.fillStyle = '#FFD27A'; c.fillRect(p.x + 11, y - 27, 11, 9); }
    }
  }
  function person2(c, p, y, t, G) {
    const im = S.IMG['person_' + (p.robe === '#FBFAF6' ? 0 : 1)];
    const cheer = p.fan && G.cheer > 0, h = p.h, jump = cheer ? Math.abs(Math.sin(t * 9 + p.ph)) * 6 * G.cheer : 0, x = p.x;
    c.fillStyle = 'rgba(60,40,15,.25)'; ell(c, x + 3, y, 7, 2.5); c.fill();
    if (im) { const w = h * 0.9; c.drawImage(im, x - w / 2, y - jump - h * 1.25, w, h * 1.25); return; }
    const yb = y - jump, sh = yb - h * 0.72, wave = cheer ? 2.6 + Math.sin(t * 14 + p.ph) * 0.45 : 1.9 + Math.sin(t * 4 + p.ph) * 0.75;
    const arm = (sd, a) => { const sx = x + sd * h * 0.17, sy = sh + 2, ex = sx + sd * Math.sin(a) * h * 0.42, ey = sy + Math.cos(a) * h * 0.42; c.strokeStyle = INK; c.lineWidth = 4.2; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke(); c.strokeStyle = p.robe; c.lineWidth = 2.4; c.stroke(); circ(c, ex, ey, 1.9); c.fillStyle = p.skin; c.fill(); };
    arm(-1, cheer ? wave : 0.25);
    poly(c, [x - h * 0.19, sh, x + h * 0.19, sh, x + h * 0.27, yb, x - h * 0.27, yb]); fs(c, p.robe, 1.5);
    arm(1, wave);
    const hy = sh - h * 0.17, hr = h * 0.17;
    if (p.cover === 'toob') { circ(c, x, hy - 1, hr * 1.25); fs(c, p.robe, 1.3); circ(c, x, hy + 1, hr * 0.78); c.fillStyle = p.skin; c.fill(); }
    else { circ(c, x, hy, hr); fs(c, p.skin, 1.3); if (p.cover === 'imma') { ell(c, x, hy - hr * 0.55, hr * 1.1, hr * 0.62); fs(c, '#FBFAF6', 1.2); } else if (p.cover === 'cap') { c.beginPath(); c.arc(x, hy - hr * 0.2, hr, PI, TAU); fs(c, p.cap, 1.2); } else { c.beginPath(); c.arc(x, hy - hr * 0.15, hr, PI * 1.05, TAU - 0.1); c.fillStyle = '#1B130F'; c.fill(); } }
  }
  function saqiya(c, p, y, t) { // a water wheel at the bank, turned by an ox going round and round
    const x = p.x, s = p.s, wx = x - s * 4, wy = y - 26, a = t * 0.9 + p.ph;
    const ox = x + s * 46 + Math.cos(t * 0.9 + p.ph) * 22, oy = y + 4 + Math.sin(t * 0.9 + p.ph) * 8, back = Math.sin(t * 0.9 + p.ph) < 0;
    if (back) spr(c, 'cow0', ox, oy, 0.75, Math.cos(t * 0.9 + p.ph + 1.57) < 0);
    c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(wx - 18, y); c.lineTo(wx - 14, wy - 4); c.moveTo(wx + 18, y); c.lineTo(wx + 14, wy - 4); c.stroke();
    c.strokeStyle = '#7A5634'; c.lineWidth = 3; c.stroke();
    circ(c, wx, wy, 24); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#8B6239'; c.stroke();
    c.strokeStyle = '#8B6239'; c.lineWidth = 2.5; c.beginPath(); for (let k = 0; k < 4; k++) { const b = a + k * PI / 4; c.moveTo(wx + Math.cos(b) * 24, wy + Math.sin(b) * 24); c.lineTo(wx - Math.cos(b) * 24, wy - Math.sin(b) * 24); } c.stroke();
    for (let k = 0; k < 8; k++) { const b = a + k * PI / 4; ell(c, wx + Math.cos(b) * 26, wy + Math.sin(b) * 26, 4, 5); fs(c, '#C8642A', 1.2); }
    c.strokeStyle = 'rgba(160,215,245,.85)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(wx + s * 6, wy - 24); c.quadraticCurveTo(wx + s * 18, wy - 20, wx + s * 22, wy - 8 + Math.sin(t * 9) * 1.5); c.stroke();
    circ(c, wx, wy, 4); fs(c, '#5A3A1E', 1.3);
    if (!back) spr(c, 'cow0', ox, oy, 0.75, Math.cos(t * 0.9 + p.ph + 1.57) < 0);
  }
  function drawHazards(c, G, d0, d1, t, pass) {
    for (const h of G.haz) {
      if (h.d - h.r > d1 + 40 || h.d + h.r < d0 - 40) continue;
      const y = -h.d;
      if (pass === 0) {
        if (h.k === 'sand') { c.save(); c.translate(h.x, y); c.scale(h.rx / 120, h.rd / 68); spr(c, 'sandbar' + h.v, 0, 0); c.restore(); }
        else if (h.k === 'hyac') for (const q of h.blobs) { c.globalAlpha = 0.25; c.fillStyle = '#1F4A20'; ell(c, q[0] + 3, -q[1] + 4, q[2], q[2] * 0.8); c.fill(); c.globalAlpha = 1; spr(c, 'hyac' + q[3], q[0] + Math.sin(t * 0.8 + q[0]) * 1.2, -q[1], q[2] / 30); }
        else if (h.k === 'net') { // the float line, sagging with the current; the net hangs under the downstream side
          const w = h.wob, n = Math.max(4, Math.round(Math.abs(h.ex - h.ax) / 24));
          c.globalAlpha = 0.18; c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath();
          for (let k = 0; k <= n; k++) { const u = k / n, x = h.ax + (h.ex - h.ax) * u, yy = -(h.ad + (h.ed - h.ad) * u) + Math.sin(u * PI) * 8; c.moveTo(x, yy); c.lineTo(x - 8, yy + 20); c.moveTo(x, yy); c.lineTo(x + 8, yy + 20); }
          c.stroke(); c.globalAlpha = 1;
          c.strokeStyle = INK; c.lineWidth = 2; c.beginPath();
          for (let k = 0; k <= n; k++) { const u = k / n; c.lineTo(h.ax + (h.ex - h.ax) * u, -(h.ad + (h.ed - h.ad) * u) + Math.sin(u * PI) * 8 + Math.sin(t * 9 + k) * 3 * w); }
          c.stroke();
          for (let k = 1; k <= n; k++) { const u = k / n, x = h.ax + (h.ex - h.ax) * u, yy = -(h.ad + (h.ed - h.ad) * u) + Math.sin(u * PI) * 8 + Math.sin(t * 2 + k) * 1.2 + Math.sin(t * 9 + k) * 3 * w; ell(c, x, yy, 5.5, 4); fs(c, k % 2 ? '#E0483B' : '#FBFAF6', 1.4); }
          c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(h.ax, -h.ad + 6); c.lineTo(h.ax, -h.ad - 22); c.stroke(); c.strokeStyle = '#8B6239'; c.lineWidth = 3.5; c.stroke();
        }
      } else {
        if (h.k === 'rock' || h.k === 'palm') {
          c.globalAlpha = 0.55; c.strokeStyle = '#fff'; c.lineWidth = 2.5; ell(c, h.x, y, h.r * 1.2 + Math.sin(t * 2.2 + h.x) * 1.5, h.r * 1.05 + Math.sin(t * 2.2 + h.x) * 1.5); c.stroke();
          c.beginPath(); c.moveTo(h.x - h.r * 0.7, y + h.r * 0.8); c.quadraticCurveTo(h.x, y + h.r * 2.3, h.x + h.r * 0.7, y + h.r * 0.8); c.stroke(); c.globalAlpha = 1;
          if (h.k === 'palm') spr(c, 'palmtop', h.x, y, h.r / 40); else { c.save(); c.translate(h.x, y); c.rotate(h.rot); spr(c, 'rock' + h.v, 0, 0, h.r / 32); c.restore(); }
        } else if (h.k === 'hippo') hippo(c, h, y, t);
      }
    }
    if (pass === 1) for (const lg of G.logs) {
      if (lg.d > d1 + 60 || lg.d < d0 - 60) continue;
      c.save(); c.translate(lg.x, -lg.d); c.rotate(-lg.a);
      c.globalAlpha = 0.25; c.fillStyle = '#123'; rr(c, -lg.len / 2 + 3, -7, lg.len, 16, 8); c.fill(); c.globalAlpha = 1;
      spr(c, 'log', 0, 0, lg.len / 104); c.restore();
    }
  }
  function hippo(c, h, y, t) {
    const x = h.x;
    if (h.s === 0) return;
    if (h.s === 1) { // bubbles and a dark shape under the water: it is coming up
      c.globalAlpha = 0.18 * h.sk; c.fillStyle = '#1B2A3A'; ell(c, x, y, 26, 32); c.fill(); c.globalAlpha = 1;
      c.strokeStyle = '#fff'; c.lineWidth = 1.6;
      for (let k = 0; k < 7; k++) { const ph = (t * 1.4 + k * 0.37) % 1, a = k * 2.1, r = 6 + (k % 3) * 9; c.globalAlpha = (1 - ph) * 0.9; circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 2 + ph * 4); c.stroke(); }
      c.globalAlpha = 1; return;
    }
    const k = h.s === 2 ? h.sk : h.s === 4 ? 1 - h.sk : 1;
    c.globalAlpha = 0.5 * k; c.strokeStyle = '#fff'; c.lineWidth = 2.5; ell(c, x, y + 4, 30 + Math.sin(t * 3) * 2, 26); c.stroke(); c.globalAlpha = 1;
    const im = S.IMG.hippo;
    c.save(); c.translate(x, y); c.scale(0.5 + 0.5 * k, 0.5 + 0.5 * k);
    if (im) { c.drawImage(im, -34, -38, 68, 76); c.restore(); return; }
    c.globalAlpha = 0.3; c.fillStyle = '#1B2A3A'; ell(c, 4, -10, 26, 22); c.fill(); c.globalAlpha = 1;
    ell(c, 0, -16, 21, 18); fs(c, '#8E7A8E', 2); // the back of the head
    const blink = Math.sin(t * 1.3 + h.x) > 0.96;
    for (const sd of [-1, 1]) { const ew = Math.sin(t * 7 + sd) * 0.25; ell(c, sd * 16, -30, 5, 6.5, sd * 0.5 + ew); fs(c, '#8E7A8E', 1.6); ell(c, sd * 16, -30, 2.2, 3.4, sd * 0.5 + ew); c.fillStyle = '#C98A9A'; c.fill(); }
    for (const sd of [-1, 1]) { circ(c, sd * 9, -22, 6); fs(c, '#9C8898', 1.6); if (!blink) { circ(c, sd * 9, -23, 3.6); c.fillStyle = '#fff'; c.fill(); circ(c, sd * 9 + 0.6, -22.4, 1.8); c.fillStyle = INK; c.fill(); } else { c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(sd * 9 - 3, -22); c.lineTo(sd * 9 + 3, -22); c.stroke(); } }
    rr(c, -17, -10, 34, 24, 12); fs(c, '#A08A9C', 2); // the wide snout, towards the boats
    ell(c, 0, 9, 13, 4); c.fillStyle = 'rgba(217,154,160,.55)'; c.fill();
    for (const sd of [-1, 1]) { ell(c, sd * 7, -3, 3, 2.2, sd * 0.4); c.fillStyle = '#4A3646'; c.fill(); }
    c.restore();
  }
  function drawPickups(c, G, d0, d1, t) {
    for (const g of G.gusts) {
      if (g.d > d1 + 40 || g.d < d0 - 40) continue;
      const a = g.on ? 1 : Math.max(0, 1 - g.re * 3), x = g.x, y = -g.d + Math.sin(t * 2 + g.ph) * 3, pulse = 1 + Math.sin(t * 5 + g.ph) * 0.08;
      if (a <= 0) continue;
      c.globalAlpha = 0.55 * a; c.globalCompositeOperation = 'lighter'; c.drawImage(SPR.glowC, x - 40, y - 40, 80, 80); c.globalCompositeOperation = 'source-over';
      if (S.IMG.gust) { c.globalAlpha = a; c.save(); c.translate(x, y); c.rotate(t * 3); c.drawImage(S.IMG.gust, -26, -26, 52, 52); c.restore(); c.globalAlpha = 1; continue; }
      for (let k = 0; k < 3; k++) {
        const b0 = t * 3.2 + k * TAU / 3 + g.ph; c.beginPath();
        for (let i = 0; i <= 9; i++) { const r = (5 + i * 2.1) * pulse, b = b0 + i * 0.36; c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r * 0.9); }
        c.globalAlpha = a; c.strokeStyle = '#2A7FB8'; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#F2FBFF'; c.lineWidth = 2.6; c.stroke();
      }
      c.globalAlpha = 1;
    }
    for (const b of G.beads) {
      if (!b.on || b.d > d1 + 30 || b.d < d0 - 30) continue;
      const y = -b.d + Math.sin(t * 2.4 + b.ph) * 2.5;
      c.globalAlpha = 0.3; c.fillStyle = '#123'; ell(c, b.x + 3, -b.d + 6, 10, 4); c.fill(); c.globalAlpha = 1;
      spr(c, 'bead', b.x, y);
      const sp = (t * 0.8 + b.ph) % 1.6; if (sp < 0.4) { const k = sp / 0.4, s = Math.sin(k * PI) * 6; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(b.x + 6, y - 6 - s); c.lineTo(b.x + 7.5, y - 7.5); c.lineTo(b.x + 6 + s, y - 6); c.lineTo(b.x + 7.5, y - 4.5); c.lineTo(b.x + 6, y - 6 + s); c.lineTo(b.x + 4.5, y - 4.5); c.lineTo(b.x + 6 - s, y - 6); c.lineTo(b.x + 4.5, y - 7.5); c.fill(); }
    }
  }
  function drawWake(c, b) {
    const n = b.wn; if (n < 3) return;
    const w = b.wk;
    for (let sg = -1; sg <= 1; sg += 2) for (let part = 0; part < 2; part++) {
      const j0 = part ? Math.floor(n / 2) - 1 : 0, j1 = part ? n : Math.floor(n / 2) + 1;
      c.beginPath();
      for (let j = j0; j < j1; j++) {
        const o = (((b.wi - 1 - j) % WK) + WK) % WK * 5, th = w[o + 2], sp = 8 + w[o + 3] * 44 * Math.min(1.3, w[o + 4] / 160);
        c.lineTo(w[o] + Math.cos(th) * sp * sg, -(w[o + 1] - Math.sin(th) * sp * sg));
      }
      const f = Math.min(1, b.v / 120);
      c.globalAlpha = (part ? 0.1 : 0.24) * f; c.strokeStyle = '#fff'; c.lineWidth = 7; c.stroke();
      c.globalAlpha = (part ? 0.22 : 0.6) * f; c.lineWidth = 2.2; c.stroke();
    }
    c.globalAlpha = 0.3 * Math.min(1, b.v / 120); c.fillStyle = '#fff'; c.beginPath();
    for (let j = 0; j < Math.min(n, 10); j++) { const o = (((b.wi - 1 - j) % WK) + WK) % WK * 5, r = 3 + j * 0.8; c.moveTo(w[o] + r, -w[o + 1]); c.arc(w[o], -w[o + 1], r, 0, TAU); }
    c.fill(); c.globalAlpha = 1;
  }
  function sailPath(c, b, t, ox, oy) {
    const boom = b.boom, side = b.side, F = 16, A = 62, my = -14 + oy;
    const ux = Math.sin(boom), uy = Math.cos(boom), fx = ox - ux * F, fy = my - uy * F, ax = ox + ux * A, ay = my + uy * A;
    const px = side * Math.cos(boom), py = -side * Math.sin(boom);
    c.beginPath(); c.moveTo(fx, fy);
    if (b.fill < 0.2) { // luffing: the cloth flaps along its length
      const f1 = Math.sin(t * 26 + b.bob) * 8, f2 = Math.sin(t * 26 + b.bob + 2.2) * 8;
      c.bezierCurveTo(fx + (ax - fx) * 0.33 + px * f1, fy + (ay - fy) * 0.33 + py * f1, fx + (ax - fx) * 0.66 + px * f2, fy + (ay - fy) * 0.66 + py * f2, ax, ay);
    } else { const dep = (4 + 15 * b.fill) * (1 + b.pop * 0.3); c.quadraticCurveTo((fx + ax) / 2 + px * dep * 2, (fy + ay) / 2 + py * dep * 2, ax, ay); }
    c.closePath();
    return [fx, fy, ax, ay, px, py];
  }
  function drawBoat(c, G, b, t) {
    const x = b.x, y = -b.d, C = b.C, rock = Math.sin(t * 2.1 + b.bob) * 0.025;
    c.save(); c.translate(x, y); c.rotate(b.th + rock);
    const hs = SPR['hull' + b.i], im = S.IMG['felucca_' + b.i];
    c.drawImage(im || hs, -hs.ax, -hs.ay, hs.bw, hs.bh);
    const ta = clamp(-b.turn * 0.35, -0.6, 0.6); // the tiller swings against the turn
    c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 41); c.lineTo(Math.sin(ta) * 15, 41 - Math.cos(ta) * 15); c.stroke(); c.strokeStyle = '#C99A62'; c.lineWidth = 2; c.stroke();
    // the sail: glows gold on a fast heading, flaps when luffing
    if (b.glow > 0.05 || b.boost > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.max(b.glow * 0.45, b.boost > 0 ? 0.5 : 0); const cx = Math.sin(b.boom) * 26 + b.side * Math.cos(b.boom) * 10, cy = -14 + Math.cos(b.boom) * 26; c.drawImage(b.boost > 0 ? SPR.glowC : SPR.glowW, cx - 55, cy - 55, 110, 110); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
    const simg = S.IMG['sail_' + b.i];
    const q = sailPath(c, b, t, 0, 0);
    if (simg && b.fill >= 0.2) { c.save(); c.translate(0, -14); c.rotate(-b.boom); c.scale(b.side, 1); c.drawImage(simg, -3, -16, 40 * (0.6 + 0.4 * b.fill), 80); c.restore(); } // painted sail: the yard runs down its left edge from the mast
    else { c.fillStyle = b.fill < 0.2 ? '#EDE6D8' : C.sail; c.fill(); }
    if (b.glow > 0.05) { c.globalAlpha = b.glow; c.strokeStyle = '#FFD45E'; c.lineWidth = 5; c.stroke(); c.globalAlpha = 1; }
    c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    c.strokeStyle = C.seam; c.lineWidth = 1.5; c.beginPath();
    for (const u of [0.35, 0.65]) { const sx = q[0] + (q[2] - q[0]) * u, sy = q[1] + (q[3] - q[1]) * u, dep = (b.fill < 0.2 ? 2 : (4 + 15 * b.fill) * 1.6) * Math.sin(u * PI); c.moveTo(sx, sy); c.lineTo(sx + q[4] * dep, sy + q[5] * dep); }
    c.stroke();
    c.strokeStyle = INK; c.lineWidth = 4.5; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); c.stroke(); c.strokeStyle = '#A0703F'; c.lineWidth = 2.5; c.stroke();
    circ(c, 0, -14, 3.5); fs(c, '#5A3A1E', 1.4);
    if (G.night) { circ(c, 0, 36, 3.2); fs(c, '#FFE29A', 1.2); }
    c.restore();
  }
  function boatShadow(c, b, t) {
    c.save(); c.translate(b.x + 7, -b.d + 9); c.rotate(b.th); c.fillStyle = 'rgba(10,35,60,.28)';
    ell(c, 0, -2, 16, 44); c.fill(); sailPath(c, b, t, 6, 10); c.fill(); c.restore();
  }
  function drawParticles(c, G) {
    for (let i = 0; i < G.pn; i++) {
      const p = G.parts[i], k = p.t / p.life, a = 1 - k, y = -p.d - p.z;
      c.globalAlpha = a; c.fillStyle = p.col;
      if (p.k === 0) { circ(c, p.x, y, p.r); c.fill(); }
      else if (p.k === 1) { c.globalAlpha = a * 0.6; circ(c, p.x, y, p.r * (1 + k)); c.fill(); }
      else if (p.k === 2 || p.k === 3) { ell(c, p.x, y, p.r * (p.k === 3 ? 1 + k : 1), p.r * 0.6, p.rot); c.fill(); }
      else if (p.k === 4) { const r = p.r * (1.2 - k); c.beginPath(); c.moveTo(p.x, y - r * 2); c.lineTo(p.x + r * 0.6, y); c.lineTo(p.x, y + r * 2); c.lineTo(p.x - r * 0.6, y); c.closePath(); c.fill(); c.beginPath(); c.moveTo(p.x - r * 2, y); c.lineTo(p.x, y + r * 0.6); c.lineTo(p.x + r * 2, y); c.lineTo(p.x, y - r * 0.6); c.closePath(); c.fill(); }
      else if (p.k === 5) { c.save(); c.translate(p.x, y); c.rotate(p.rot); c.scale(1, Math.cos(p.rot * 1.7)); c.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2); c.restore(); }
      else if (p.k === 6) { c.strokeStyle = '#fff'; c.lineWidth = 1.4; circ(c, p.x, y, p.r * (0.6 + k)); c.stroke(); }
      else if (p.k === 7) { c.globalAlpha = a * 0.6; c.strokeStyle = '#fff'; c.lineWidth = 2; ell(c, p.x, y, p.r * (0.4 + k * 1.2), p.r * (0.3 + k)); c.stroke(); }
    }
    c.globalAlpha = 1;
  }
  function drawWind(c, G) {
    c.strokeStyle = '#fff'; c.lineCap = 'round';
    for (let i = 0; i < WLN; i++) {
      const o = i * 5, k = G.wl[o + 2] / G.wl[o + 3]; if (k >= 1) continue;
      const w = windAt(G, G.wl[o + 1]), a = Math.sin(k * PI), L = G.wl[o + 4] * (0.5 + a * 0.5), x = G.wl[o], y = -G.wl[o + 1], sx = Math.sin(w.dir), sy = -Math.cos(w.dir);
      c.globalAlpha = a * 0.5; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x - sx * L, y - sy * L); c.lineTo(x, y);
      if (i % 3 === 0) { const px = -sy, py = sx; c.quadraticCurveTo(x + sx * 10 + px * 8, y + sy * 10 + py * 8, x + px * 9, y + py * 9); }
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  function drawStart(c, G, t) { // the wooden starting pier, with mooring ropes until the whistle
    bank(G, -64); const l = BL - 40, r = BR + 40, y = 64;
    c.fillStyle = 'rgba(20,40,60,.28)'; c.fillRect(l, y + 8, r - l, 26);
    c.fillStyle = '#B07A45'; c.fillRect(l, y, r - l, 26); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(l, y, r - l, 26);
    c.strokeStyle = 'rgba(70,40,15,.45)'; c.lineWidth = 1.3; c.beginPath(); for (let x = l + 16; x < r; x += 16) { c.moveTo(x, y + 1); c.lineTo(x, y + 25); } c.stroke();
    for (let x = l + 30; x < r; x += 90) { circ(c, x, y + 13, 5.5); fs(c, '#6B4424', 1.6); }
    if (G.phase === 'count') for (const b of G.boats) { c.strokeStyle = '#7A5A30'; c.lineWidth = 2; c.beginPath(); c.moveTo(b.x, -b.d + 42); c.quadraticCurveTo(b.x + 6, y - 4 + Math.sin(t * 2 + b.i) * 2, b.x + 4, y + 4); c.stroke(); }
  }
  function drawFinish(c, G, t) { // floats across the water, two poles and bunting with a cloth banner
    const d = G.L.len; bank(G, d); const l = BL - 16, r = BR + 16, y = -d;
    for (let x = BL + 12, k = 0; x < BR - 8; x += 26, k++) { ell(c, x, y + Math.sin(t * 2 + k) * 1.2, 6, 4.5); fs(c, k % 2 ? '#E0483B' : '#FBFAF6', 1.4); }
    bank(G, d + 170); const px = BR, pw = 190; // the destination pier
    c.fillStyle = 'rgba(20,40,60,.28)'; c.fillRect(px - pw + 8, -(d + 170) + 8, pw, 34);
    c.fillStyle = '#B07A45'; c.fillRect(px - pw, -(d + 170) - 4, pw + 20, 34); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(px - pw, -(d + 170) - 4, pw + 20, 34);
    c.strokeStyle = 'rgba(70,40,15,.45)'; c.lineWidth = 1.3; c.beginPath(); for (let x = px - pw + 14; x < px + 20; x += 14) { c.moveTo(x, -(d + 170) - 3); c.lineTo(x, -(d + 170) + 29); } c.stroke();
    return { l, r, y };
  }
  function drawBanner(c, G, t, f) {
    const { l, r, y } = f, top = y - 150, sag = 44;
    for (const x of [l, r]) { c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(x, y + 4); c.lineTo(x, top); c.stroke(); c.strokeStyle = '#8B6239'; c.lineWidth = 5; c.stroke(); circ(c, x, top - 3, 5); fs(c, '#E2B33C', 1.5); c.fillStyle = 'rgba(70,45,15,.25)'; ell(c, x + 6, y + 5, 10, 3); c.fill(); }
    const pt = u => { const x = l + (r - l) * u; return [x, top + 4 * sag * u * (1 - u)]; };
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); for (let u = 0; u <= 1.001; u += 0.05) { const p = pt(u); c.lineTo(p[0], p[1]); } c.stroke();
    const COL = ['#D8483B', '#F2C230', '#2E9E4F', '#2A6FBF', '#FBFAF6', '#F08A24'], n = Math.floor((r - l) / 30);
    for (let k = 1; k < n; k++) {
      const u = k / n; if (Math.abs(u - 0.5) < 0.12) continue;
      const p = pt(u), fl = Math.sin(t * 5 + k) * 3;
      poly(c, [p[0] - 9, p[1], p[0] + 9, p[1], p[0] + fl, p[1] + 20]); fs(c, COL[k % COL.length], 1.3);
      if (G.night) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.6; c.drawImage(SPR.glowW, p[0] - 12, p[1] - 12, 24, 24); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
    }
    const mid = pt(0.5), bw = 150, sw = Math.sin(t * 2.2) * 2; // the cloth banner: woven bands and triangles, no writing
    if (S.IMG.finish_banner) { c.drawImage(S.IMG.finish_banner, mid[0] - bw / 2, mid[1] - 4, bw, 50); return; }
    c.beginPath(); c.moveTo(mid[0] - bw / 2, mid[1] - 2); c.lineTo(mid[0] + bw / 2, mid[1] - 2); c.lineTo(mid[0] + bw / 2 + sw, mid[1] + 40); c.lineTo(mid[0] - bw / 2 + sw, mid[1] + 40); c.closePath(); fs(c, '#D8483B', 2);
    c.fillStyle = '#F2C230'; c.fillRect(mid[0] - bw / 2 + 2, mid[1] + 6, bw - 4, 6); c.fillStyle = '#2E9E4F'; c.fillRect(mid[0] - bw / 2 + 2 + sw * 0.6, mid[1] + 28, bw - 4, 6);
    c.fillStyle = '#FBFAF6'; for (let x = mid[0] - bw / 2 + 8; x < mid[0] + bw / 2 - 10; x += 16) { c.beginPath(); c.moveTo(x + sw * 0.4, mid[1] + 25); c.lineTo(x + 7 + sw * 0.4, mid[1] + 14); c.lineTo(x + 14 + sw * 0.4, mid[1] + 25); c.fill(); }
  }
  function speedArc(c, G, P) { // headings coloured by speed: green fast, yellow fair, red no-go; markers for now and target
    const wdir = windAt(G, P.d).dir, R0 = 66, x = P.x, y = -P.d, cols = ['#E0483B', '#F08A24', '#F2C230', '#5FD068'];
    c.lineCap = 'butt';
    for (let ci = 0; ci < 4; ci++) {
      c.beginPath(); let on = false;
      for (let a = -MAXH; a <= MAXH + 0.001; a += 0.0875) {
        const e = polar(PI - Math.abs(wrap(wdir - a))), cc = e >= 0.85 ? 3 : e >= 0.6 ? 2 : e >= 0.3 ? 1 : 0;
        const px = x + Math.sin(a) * R0, py = y - Math.cos(a) * R0;
        if (cc === ci) { if (!on) { c.moveTo(px, py); on = true; } else c.lineTo(px, py); } else if (on) { c.lineTo(px, py); on = false; }
      }
      c.globalAlpha = G.guideT > 0 && ci === 0 ? 0.75 : 0.32; c.strokeStyle = cols[ci]; c.lineWidth = 6; c.stroke();
    }
    c.globalAlpha = 1; c.lineCap = 'round';
    const tri = (a, r, fill, hollow) => { const sx = Math.sin(a), sy = -Math.cos(a), px = -sy, py = sx, bx = x + sx * (R0 + 4), by = y + sy * (R0 + 4); poly(c, [bx + sx * r * 1.6, by + sy * r * 1.6, bx + px * r, by + py * r, bx - px * r, by - py * r]); if (hollow) { c.strokeStyle = fill; c.lineWidth = 2.5; c.stroke(); } else fs(c, fill, 1.8); };
    if (Math.abs(wrap(P.tt - P.th)) > 0.06) tri(P.tt, 6, 'rgba(255,255,255,.85)', 1);
    tri(P.th, 8, cols[P.eff >= 0.85 ? 3 : P.eff >= 0.6 ? 2 : P.eff >= 0.3 ? 1 : 0]);
  }
  function zigzag(c, G, P, t) { // the tacking guide: a dashed zigzag up the river
    bank(G, P.d + 200); const l = BL + 70, r = BR - 70; let x = P.x, d = P.d, dir = P.x - l > r - P.x ? -1 : 1;
    c.globalAlpha = Math.min(1, G.guideT) * (0.55 + 0.25 * Math.sin(t * 5)); c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([12, 10]); c.lineDashOffset = -t * 30;
    c.beginPath(); c.moveTo(x, -d);
    for (let k = 0; k < 4; k++) { const nx = dir > 0 ? r : l, dd = Math.abs(nx - x); d += dd; x = nx; c.lineTo(x, -d); dir = -dir; }
    c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
  }
  function nameTag(c, b, s) {
    c.font = 'bold 17px ' + FONT; const w = c.measureText(s).width + 16, x = b.x, y = -b.d - 64;
    rr(c, x - w / 2, y - 12, w, 24, 12); c.fillStyle = 'rgba(255,246,228,.92)'; c.fill(); c.strokeStyle = b.C.trim; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 1);
  }
  function txt(c, s, x, y, size, fill, lw) { c.font = 'bold ' + size + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = lw || size * 0.2; c.strokeStyle = INK; c.strokeText(s, x, y); c.fillStyle = fill; c.fillText(s, x, y); }

  /* ------------------------------------------------------------- draw */
  function draw(c) {
    const G = S.G, t = S.time, cam = G.cam, z = cam.z;
    const cw = cv.width, ch = cv.height, sc = Math.min(cw / 1280, ch / 720);
    VX0 = -((cw - 1280 * sc) / 2) / sc; VX1 = 1280 - VX0; VY0 = -((ch - 720 * sc) / 2) / sc; VY1 = 720 - VY0;
    const x0 = cam.x + (VX0 - 40 - 640) / z, x1 = cam.x + (VX1 + 40 - 640) / z, d0 = cam.d - (VY1 + 40 - 360) / z, d1 = cam.d + (360 - VY0 + 40) / z;
    c.save(); c.translate(640, 360); c.scale(z, z); c.translate(-cam.x, cam.d);
    drawGround(c, G, x0, x1, d0, d1, t);
    shimmer(c, G, x0, x1, d0, d1, t);
    drawProps(c, G, d0, d1, t);
    if (d0 < 120) drawStart(c, G, t);
    let fin = null; if (d1 > G.L.len - 200) fin = drawFinish(c, G, t);
    drawHazards(c, G, d0, d1, t, 0);
    drawPickups(c, G, d0, d1, t);
    for (const b of G.boats) if (b.d > d0 - 120 && b.d < d1 + 120) drawWake(c, b);
    drawHazards(c, G, d0, d1, t, 1);
    for (const b of G.boats) if (b.d > d0 - 120 && b.d < d1 + 120) boatShadow(c, b, t);
    for (const b of G.boats) if (b !== G.P && b.d > d0 - 120 && b.d < d1 + 120) drawBoat(c, G, b, t);
    if (!G.demo && G.guideT > 0) zigzag(c, G, G.P, t);
    drawBoat(c, G, G.P, t);
    drawParticles(c, G);
    drawWind(c, G);
    if (fin) drawBanner(c, G, t, fin);
    if (G.night) { // night: darken the world, then the lanterns, lamps and windows glow
      c.fillStyle = 'rgba(10,18,52,.5)'; c.fillRect(x0, -d1, x1 - x0, d1 - d0);
      c.globalCompositeOperation = 'lighter';
      bank(G, cam.d + 170); const mx = (BL + BR) / 2 + (BR - BL) * 0.17, my = -(cam.d + 170); // the moon's reflection on the water
      c.globalAlpha = 0.35; c.drawImage(SPR.glowC, mx - 70, my - 110, 140, 220);
      c.globalAlpha = 0.75; for (let k = 0; k < 8; k++) { const w = 54 - k * 4 + Math.sin(t * 2 + k) * 7; c.drawImage(SPR.glowC, mx - w / 2 + Math.sin(t * 1.3 + k * 1.7) * 7, my - 84 + k * 22, w, 7); }
      for (const b of G.boats) { // each lantern and its wobbling reflection
        const sx = b.x - Math.sin(b.th) * 36, sy = -b.d + Math.cos(b.th) * 36; c.globalAlpha = 0.8 + Math.sin(t * 7 + b.i) * 0.08; c.drawImage(SPR.glowW, sx - 52, sy - 52, 104, 104);
        c.globalAlpha = 0.55; for (let k = 1; k < 6; k++) { const w = 46 - k * 5; c.drawImage(SPR.glowW, sx - w / 2 + Math.sin(t * 3 + k + b.i) * 5, sy + k * 11 - 2, w, 8); }
      }
      c.globalAlpha = 0.8;
      for (const p of G.props) { if (p.d > d1 + 40 || p.d < d0 - 230) continue; if (p.k === 'lamp') c.drawImage(SPR.glowW, p.x - 40, -p.d - 92, 80, 80); else if (p.lit && Math.sin(p.x * 0.37 + p.d) > -0.3) c.drawImage(SPR.glowW, p.x - 4, -p.d - 41, 40, 40); }
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    }
    if (!G.demo && !G.P.fin && !G.done) speedArc(c, G, G.P);
    if (!G.demo && (G.phase === 'count' || G.t < 4)) for (const b of G.boats) nameTag(c, b, S.t(b === G.P ? 'you' : b.C.name));
    for (const x of G.texts) { c.globalAlpha = clamp(1.3 - x.t, 0, 1); txt(c, x.s, x.x, -x.d - x.t * 40, x.big ? 30 : 24, x.col); }
    c.globalAlpha = 1;
    c.restore();
    if (G.demo) return;
    hud(c, G, t);
  }
  function hud(c, G, t) {
    const P = G.P;
    // the wind dial, top left
    const wx = VX0 + 92, wy = 176, w = windAt(G, P.d), dir = w.dir, str = w.str, nx = G.wind[w.i + 1];
    c.fillStyle = 'rgba(255,246,228,.93)'; circ(c, wx, wy, 56); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    if (G.warnT > 0) { c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 12); c.strokeStyle = '#F08A24'; c.lineWidth = 5; circ(c, wx, wy, 61); c.stroke(); c.globalAlpha = 1; }
    c.strokeStyle = 'rgba(43,26,18,.4)'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, r1 = k % 2 ? 48 : 44; c.moveTo(wx + Math.sin(a) * r1, wy - Math.cos(a) * r1); c.lineTo(wx + Math.sin(a) * 52, wy - Math.cos(a) * 52); } c.stroke();
    const arrow = (a, len, wd, fill, ghost) => {
      c.save(); c.translate(wx, wy); c.rotate(a);
      poly(c, [-wd / 2, len * 0.62, wd / 2, len * 0.62, wd / 2, -len * 0.2, wd * 1.5, -len * 0.2, 0, -len * 0.72, -wd * 1.5, -len * 0.2, -wd / 2, -len * 0.2]);
      if (ghost) { c.setLineDash([6, 5]); c.strokeStyle = fill; c.lineWidth = 3; c.stroke(); c.setLineDash([]); } else fs(c, fill, 2.5);
      if (!ghost) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; for (let k = 0; k < 1 + Math.round(str * 2); k++) { c.beginPath(); c.moveTo(-wd * 1.3, len * 0.62 - k * 8); c.lineTo(-wd * 0.5, len * 0.62 - k * 8 - 5); c.moveTo(wd * 1.3, len * 0.62 - k * 8); c.lineTo(wd * 0.5, len * 0.62 - k * 8 - 5); c.stroke(); } }
      c.restore();
    };
    if (G.warnT > 0 && nx) arrow(nx.dir, 88, 10, '#F08A24', 1);
    arrow(dir, 70 + 18 * str, 8 + 6 * str, str > 0.85 ? '#1D5FB0' : str > 0.7 ? '#2A7FE0' : '#4FA3D9');
    c.save(); c.translate(wx, wy); c.rotate(P.th); // the boat's heading in the dial
    c.beginPath(); c.moveTo(0, -15); c.quadraticCurveTo(7, -4, 6, 12); c.lineTo(-6, 12); c.quadraticCurveTo(-7, -4, 0, -15); c.closePath(); fs(c, '#FFF4DC', 2);
    c.fillStyle = '#2A7FE0'; c.fillRect(-1.5, -6, 3, 14); c.restore();
    txt(c, S.t('wind'), wx, wy + 74, 20, '#FFF4DC', 5);
    // the race strip, right side: every boat's progress
    const sx = VX1 - 50, y0 = 132, y1 = 612, len = G.L.len;
    rr(c, sx - 10, y0 - 12, 20, y1 - y0 + 24, 10); c.fillStyle = 'rgba(255,246,228,.9)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#4FA3D9'; c.lineWidth = 5; c.beginPath(); for (let y = y0; y <= y1; y += 8) c.lineTo(sx + Math.sin(y * 0.08) * 2.5, y); c.stroke();
    const COL = ['#D8483B', '#F2C230', '#2E9E4F', '#2A6FBF'];
    for (let k = 0; k < 4; k++) { poly(c, [sx - 12 + k * 6, y0 - 16, sx - 6 + k * 6, y0 - 16, sx - 9 + k * 6, y0 - 6]); fs(c, COL[k], 1.2); }
    c.fillStyle = '#B07A45'; c.fillRect(sx - 14, y1 + 6, 28, 7);
    const marks = G.boats.slice().sort((a, b) => (a === P) - (b === P));
    for (const b of marks) {
      const y = y1 - (y1 - y0) * clamp(b.d / len, 0, 1), me = b === P, s = me ? 1.35 : 1, ox = me ? -22 : (b.i - 2) * 6;
      if (me) { circ(c, sx + ox, y, 13); c.fillStyle = 'rgba(255,246,228,.95)'; c.fill(); c.strokeStyle = '#E2B33C'; c.lineWidth = 3; c.stroke(); }
      poly(c, [sx + ox - 2 * s, y - 9 * s, sx + ox - 2 * s, y + 6 * s, sx + ox + 7 * s, y + 6 * s]); fs(c, b.C.sail, 1.5);
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(sx + ox - 7 * s, y + 8 * s); c.lineTo(sx + ox + 8 * s, y + 8 * s); c.stroke();
    }
    // countdown and the start
    if (G.phase === 'count' && G.count <= 3) { const n = Math.max(1, Math.ceil(G.count)), k = Math.min(1, G.numT / 0.25), s = 1 + (1 - k) * 0.7; c.globalAlpha = Math.min(1, (G.count - n + 1) * 3); txt(c, S.num(n), 640, 300, 130 * s, '#FFF4DC', 14); c.globalAlpha = 1; }
    if (G.goT > 0) { c.globalAlpha = Math.min(1, G.goT * 2); txt(c, S.t('go'), 640, 300, 110 * (1 + (1.2 - G.goT) * 0.15), '#FFD45E', 12); c.globalAlpha = 1; }
    // hints at the bottom, with the hand pointer in the first race
    if (G.hint && S.state === 'play') {
      const h = G.hint; c.font = 'bold 26px ' + FONT; const w2 = c.measureText(h.s).width + 40, by = 650;
      c.globalAlpha = Math.min(1, h.t * 3); rr(c, 640 - w2 / 2, by - 24, w2, 48, 24); c.fillStyle = 'rgba(255,246,228,.95)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
      c.fillStyle = '#13294B'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(h.s, 640, by + 1); c.globalAlpha = 1;
      if (h.hand) hand(c, 640 + Math.sin(t * 2.4) * 110, 560, t);
    }
  }
  function hand(c, x, y, t) { // a finger dragging left and right, with arrows
    for (const sd of [-1, 1]) { c.globalAlpha = 0.5 + 0.5 * Math.max(0, Math.cos(t * 2.4) * sd); poly(c, [640 + sd * 170, 560, 640 + sd * 150, 544, 640 + sd * 150, 576]); fs(c, '#FFD45E', 2.5); }
    c.globalAlpha = 1;
    c.save(); c.translate(x, y); c.rotate(Math.cos(t * 2.4) * 0.15);
    rr(c, -5, -46, 12, 34, 6); fs(c, '#FFF4DC', 2.5);
    rr(c, -16, -18, 36, 34, 12); fs(c, '#FFF4DC', 2.5);
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(7, -14); c.lineTo(7, -4); c.moveTo(-4, -14); c.lineTo(-4, -4); c.stroke();
    c.restore();
  }

  /* ------------------------------------------------------------- boot */
  buildSprites();
  ART.push(...Object.keys(SPR).filter(n => !/^glow/.test(n) && !/^hull/.test(n)));
  S = MINI({
    id: 'felucca', TXT, levels: LEVELS, keys: [0, 2, 5, 7, 3], edge: '#1B3A5C',
    start, update, draw,
    hud: G => ({ score: G.score, lives: 0, prog: clamp(G.P.d / G.L.len, 0, 1), extra: S.t('pos', G.place) })
  });
  // painted art lives in img/mini/ under an fl_ prefix (shared folder); it is looked up here by its short name
  const ART_NAMES = ART.concat(['felucca_0', 'felucca_1', 'felucca_2', 'felucca_3', 'sail_0', 'sail_1', 'sail_2', 'sail_3', 'hippo', 'gust', 'finish_banner', 'person_0', 'person_1', 'land_sand', 'land_green']);
  S.loadImgs(ART_NAMES.map(n => 'fl_' + n), () => { ART_NAMES.forEach(n => { if (S.IMG['fl_' + n]) S.IMG[n] = S.IMG['fl_' + n]; }); PAT = null; });
  S.boot();
  window.__felucca = {
    S, get G() { return S.G; }, LEVELS, step: dt => S.step(dt), polar, windAt: d => Object.assign({}, windAt(S.G, d)),
    aiHeading: (b, q) => aiHeading(S.G, b, q == null ? 1 : q), auto: q => { S.G.auto = q; }, GAIN, placeOf: b => placeOf(S.G, b)
  };
})();
