/* Nile Beads — a bead-chain shooter in the world of Nile Adventure.
   The Idle Mist drags a necklace of Nile beads along a carved clay channel to its whirlpool.
   The fennec on a woven palm tray (tabaq) shoots beads into the chain: three or more of one colour vanish.
   Board space is 1280x720, letterboxed to the screen. */
(function () {
  const BW = 1280, BH = 720, D = 40, R = D / 2;
  const $ = id => document.getElementById(id);
  const cv = $('board'), ctx = cv.getContext('2d');
  let dpr = 1, scale = 1, offX = 0, offY = 0, W = 0, H = 0;

  /* ------------------------------------------------------------------ text */
  const TXT = {
    ar: {
      title: 'خرزات النيل', subtitle: 'عقد الضباب', play: 'العب', levels: 'المراحل', back: 'رجوع', toNile: 'مغامرة النيل',
      story: 'سرق الضباب العاطل عقد خرز النيل، ويسحبه نحو دوّامته! أطلق الخرز من طبق الفنك: كل ثلاث خرزات متشابهة أو أكثر تتحرّر. المس الطبق لتبديل الخرزة.',
      paused: 'استراحة', resume: 'متابعة', restart: 'إعادة المرحلة', menu: 'القائمة',
      win: 'أنقذت العقد!', next: 'المرحلة التالية', again: 'العب مجددًا',
      lose: 'ابتلعت الدوّامة العقد!', retry: 'حاول مجددًا', over: 'انتهت المحاولات', overMsg: 'الفنك لا يستسلم… جرّب من جديد',
      score: 'النقاط', best: 'الأفضل', level: 'المرحلة', locked: 'مقفلة', langBtn: 'English',
      soundOn: 'الصوت: يعمل', soundOff: 'الصوت: مغلق', rotate: 'أدِر الهاتف للوضع الأفقي',
      combo: 'سلسلة ×{n}!', gap: 'سدّ الفجوة +{n}', clear: 'مسحت العقد! +{n}',
      p_slow: 'تمهّل الضباب', p_back: 'العقد يتراجع', p_blast: 'انفجار!', p_aim: 'عين الصقر',
      powers: 'خرزات القوة', powersNote: 'أصِب خرزة القوة ضمن ثلاث خرزات متشابهة لتنال قوّتها', close: 'إغلاق',
      pn_slow: 'الساعة الرملية', pd_slow: 'يبطئ العقد ست ثوانٍ', pn_back: 'السهم الراجع', pd_back: 'يعيد العقد كله إلى الخلف نحو الجرّة',
      pn_blast: 'النجمة المتفجرة', pd_blast: 'تفجّر كل الخرز القريب منها', pn_aim: 'عين الصقر', pd_aim: 'خط تصويب طويل يتوقف عند الخرزة التي ستصيبها، اثنتي عشرة ثانية',
      shapes: ['الدوّامة', 'الثعبان', 'الفناء', 'الصفوف', 'الأمواج', 'الهلال', 'الكثبان', 'الدرج', 'الزهرة', 'المنعطفات', 'القمم', 'القلعة', 'الوادي'],
      p_rain: 'قوس قزح!', pn_rain: 'خرزة قوس قزح', pd_rain: 'طلقتان تأخذ كلٌّ منهما لون الخرزة التي تصيبها',
      pn_stone: 'حجر النهر', pd_stone: 'لا يُطابَق، لكنه يتكسّر حين تتحرّر الخرزات الملاصقة له',
      pn_tunnel: 'النفق', pd_tunnel: 'الخرز داخل النفق محميّ من الطلقات حتى يخرج منه',
      places: ['الخرطوم', 'أم درمان', 'بورتسودان', 'كسلا', 'دنقلا', 'ود مدني', 'الأبيض', 'نيالا', 'عطبرة', 'سواكن', 'مروي', 'الفاشر', 'كوستي', 'سنار', 'وادي حلفا', 'كريمة', 'القضارف', 'الدمازين', 'كادقلي', 'كرمة', 'النقعة', 'الدندر', 'سنقنيب', 'أركويت']
    },
    en: {
      title: 'Nile Beads', subtitle: 'The Mist Necklace', play: 'Play', levels: 'Levels', back: 'Back', toNile: 'Nile Adventure',
      story: 'The Idle Mist stole the Nile bead necklace and drags it to its whirlpool! Shoot beads from the fennec\'s tray: three or more of a colour break free. Tap the tray to swap beads.',
      paused: 'Paused', resume: 'Resume', restart: 'Restart level', menu: 'Menu',
      win: 'Necklace saved!', next: 'Next level', again: 'Play again',
      lose: 'The whirlpool swallowed the necklace!', retry: 'Try again', over: 'Out of tries', overMsg: 'The fennec never gives up… try again',
      score: 'Score', best: 'Best', level: 'Level', locked: 'Locked', langBtn: 'العربية',
      soundOn: 'Sound: on', soundOff: 'Sound: off', rotate: 'Rotate your phone to landscape',
      combo: 'Chain ×{n}!', gap: 'Gap bonus +{n}', clear: 'Necklace cleared! +{n}',
      p_slow: 'Mist slows down', p_back: 'Necklace pulls back', p_blast: 'Blast!', p_aim: 'Falcon eye',
      powers: 'Power beads', powersNote: 'Pop a power bead in a match of three to get its power', close: 'Close',
      pn_slow: 'Hourglass', pd_slow: 'Slows the necklace for six seconds', pn_back: 'Back arrow', pd_back: 'Rolls the whole necklace back toward the jar',
      pn_blast: 'Blast star', pd_blast: 'Breaks every bead close to it', pn_aim: 'Falcon eye', pd_aim: 'A long aiming line that stops at the bead you will hit, for twelve seconds',
      shapes: ['Whirl', 'Snake', 'Courtyard', 'Rows', 'Waves', 'Crescent', 'Dunes', 'Stairs', 'Flower', 'Bends', 'Peaks', 'Fort', 'Wadi'],
      p_rain: 'Rainbow!', pn_rain: 'Rainbow bead', pd_rain: 'Your next two shots take the colour of the bead they hit',
      pn_stone: 'River stone', pd_stone: 'Never matches, but cracks when the beads touching it break free',
      pn_tunnel: 'Tunnel', pd_tunnel: 'Beads inside a tunnel are safe from shots until they come out',
      places: ['Khartoum', 'Omdurman', 'Port Sudan', 'Kassala', 'Dongola', 'Wad Madani', 'El Obeid', 'Nyala', 'Atbara', 'Suakin', 'Meroe', 'El Fasher', 'Kosti', 'Sennar', 'Wadi Halfa', 'Karima', 'Gedaref', 'Ed Damazin', 'Kadugli', 'Kerma', 'Naqa', 'Dinder', 'Sanganeb', 'Erkowit']
    }
  };
  let lang = localStorage.getItem('nile.lang') || 'ar';
  const t = (k, n) => { const v = TXT[lang][k]; return typeof v === 'string' ? v.replace('{n}', num(n)) : v; };
  const num = n => lang === 'ar' ? String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    $('btnLang').textContent = t('langBtn'); $('btnSound').textContent = t(SND.enabled ? 'soundOn' : 'soundOff');
  }

  /* ---------------------------------------------------------------- colours */
  // each bead colour carries a Sudanese motif
  const COLS = [
    { c: '#E0483B', d: '#8C1F18', l: '#FFB0A6', sym: 'drop', img: 'red' },     // red: water drop
    { c: '#2A7FE0', d: '#0E4E8A', l: '#9ED8FF', sym: 'tri', img: 'blue' },     // Nile blue: Nubian triangle
    { c: '#F2C230', d: '#A07510', l: '#FFF0A8', sym: 'sun', img: 'yellow' },   // gold: sun star
    { c: '#3FAE4A', d: '#1B6526', l: '#B8F0A6', sym: 'palm', img: 'green' },   // green: palm tree
    { c: '#9A5BD6', d: '#542A85', l: '#E0C2FF', sym: 'henna', img: 'purple' }, // purple: henna flower
    { c: '#F08A24', d: '#A0500E', l: '#FFD3A0', sym: 'shell', img: 'orange' }  // orange: Red Sea shell
  ];

  /* ----------------------------------------------------------------- levels */
  // shape: 0 whirl (spiral), 1 snake (three rows), 2 courtyard (squarish spiral), 3 rows (shooter at the bottom),
  // 4 waves (columns up and down, shooter at the bottom), 5 crescent (two nested arcs around the shooter),
  // 6 dunes (three rows of tall sand dunes, shooter at the bottom), 7 stairs (down to the right, then down to the left; shooter between)
  const LEVELS = [
    { shape: 0, cols: 4, n: 55, v: 36 }, { shape: 1, cols: 4, n: 65, v: 38 }, { shape: 2, cols: 4, n: 75, v: 40 },
    { shape: 3, cols: 5, n: 75, v: 40 }, { shape: 0, cols: 5, n: 85, v: 43, turns: 1.9 }, { shape: 1, cols: 5, n: 95, v: 45 },
    { shape: 2, cols: 5, n: 100, v: 47 }, { shape: 3, cols: 5, n: 105, v: 48 }, { shape: 0, cols: 6, n: 105, v: 48, turns: 2 },
    { shape: 1, cols: 6, n: 115, v: 50 }, { shape: 2, cols: 6, n: 120, v: 52 }, { shape: 3, cols: 6, n: 130, v: 54 },
    // second wave (0.9): one level per new city
    { shape: 4, cols: 5, n: 80, v: 44 }, { shape: 5, cols: 5, n: 105, v: 50 }, { shape: 0, cols: 6, n: 125, v: 53, turns: 2.2 },
    { shape: 4, cols: 6, n: 100, v: 47 }, { shape: 5, cols: 6, n: 130, v: 56 },
    // third wave (1.0): one level per new city
    { shape: 6, cols: 5, n: 95, v: 47 }, { shape: 2, cols: 6, n: 120, v: 52 }, { shape: 5, cols: 6, n: 125, v: 54 },
    { shape: 6, cols: 6, n: 120, v: 52 }, { shape: 4, cols: 6, n: 120, v: 52 },
    // fourth wave (1.1): one level per new city
    { shape: 7, cols: 5, n: 100, v: 48 }, { shape: 1, cols: 6, n: 125, v: 54 }, { shape: 7, cols: 6, n: 120, v: 53 },
    { shape: 0, cols: 6, n: 135, v: 56, turns: 2.3 }, { shape: 3, cols: 6, n: 140, v: 57 },
    // fifth wave (1.6): one level per new city
    { shape: 6, cols: 6, n: 130, v: 55 }, { shape: 1, cols: 6, n: 140, v: 57 }, { shape: 5, cols: 6, n: 140, v: 57 },
    { shape: 2, cols: 6, n: 145, v: 58 }, { shape: 7, cols: 6, n: 150, v: 59 },
    // sixth wave (1.7): five new paths, then river stones, tunnels and the rainbow bead, one at a time and then together
    // stone: chance of a river stone per bead; tun: tunnel spans as fractions of the path; rain: the rainbow bead can appear
    { shape: 8, cols: 5, n: 100, v: 47 }, { shape: 9, cols: 5, n: 110, v: 48 }, { shape: 10, cols: 5, n: 110, v: 49 },
    { shape: 11, cols: 6, n: 115, v: 50 }, { shape: 12, cols: 6, n: 115, v: 50 },
    { shape: 9, cols: 5, n: 115, v: 49, stone: 0.05 }, { shape: 8, cols: 6, n: 120, v: 51, stone: 0.05 },
    { shape: 10, cols: 6, n: 120, v: 51, tun: [[0.36, 0.47]] }, { shape: 2, cols: 6, n: 125, v: 52, tun: [[0.25, 0.33], [0.55, 0.62]] },
    { shape: 11, cols: 6, n: 125, v: 52, rain: 1 }, { shape: 4, cols: 6, n: 110, v: 48, stone: 0.05, rain: 1 },
    { shape: 12, cols: 6, n: 130, v: 53, tun: [[0.3, 0.4]], rain: 1 }, { shape: 6, cols: 6, n: 135, v: 54, stone: 0.06, tun: [[0.42, 0.5]] },
    { shape: 8, cols: 6, n: 140, v: 55, turns: 1.6, stone: 0.05, rain: 1 }, { shape: 9, cols: 6, n: 135, v: 54, tun: [[0.2, 0.28], [0.5, 0.58]], rain: 1 },
    { shape: 7, cols: 6, n: 135, v: 54, stone: 0.07, tun: [[0.45, 0.53]] }, { shape: 10, cols: 6, n: 145, v: 56, stone: 0.06, rain: 1 },
    { shape: 11, cols: 6, n: 160, v: 60, stone: 0.06, tun: [[0.38, 0.46]], rain: 1 }, { shape: 5, cols: 6, n: 160, v: 61, stone: 0.07, tun: [[0.3, 0.38]], rain: 1 },
    { shape: 12, cols: 6, n: 180, v: 66, stone: 0.07, tun: [[0.22, 0.3], [0.5, 0.57]], rain: 1 }
  ];
  const CITIES = ['khartoum', 'omdurman', 'portsudan', 'kassala', 'dongola', 'madani', 'elobeid', 'nyala', 'atbara',
    'suakin', 'meroe', 'fasher', 'kosti', 'sennar', 'halfa', 'karima', 'gedaref', 'damazin', 'kadugli', 'kerma', 'naqa', 'dinder', 'sanganeb', 'erkowit'];
  // each level is played over the adventure backdrop of one city, in map order (then around again)
  const cityOf = i => i % CITIES.length;

  // path generators return points in board space; the shooter position comes with them
  function buildPath(L) {
    const pts = []; let shooter;
    if (L.shape === 0 || L.shape === 2) {
      const cx = 640, cy = 392, turns = L.turns || 1.6, r0 = 300, r1 = 122, sq = L.shape === 2;
      const a0 = Math.PI * 0.98;
      // lead-in from the jar at the left edge
      for (let x = 70; x < cx - r0 * 1.38; x += 8) pts.push([x, cy + Math.sin(a0) * r0]);
      const N = 900;
      for (let i = 0; i <= N; i++) {
        const k = i / N, r = r0 + (r1 - r0) * k, a = a0 + turns * Math.PI * 2 * k;
        let c = Math.cos(a), s = Math.sin(a);
        if (sq) { const e = 0.55; c = Math.sign(c) * Math.pow(Math.abs(c), e); s = Math.sign(s) * Math.pow(Math.abs(s), e); }
        pts.push([cx + c * r * 1.38, cy + s * r]);
      }
      shooter = { x: cx, y: cy };
    } else if (L.shape === 1) {
      // three wavy rows joined by U-turns; the shooter sits between the second and third
      const rows = [140, 270, 618], xl = 150, xr = 1150;
      const row = (y, a, b) => { const st = a < b ? 8 : -8; for (let x = a; st > 0 ? x <= b : x >= b; x += st) pts.push([x, y + Math.sin(x * 0.012) * 14]); };
      const turn = (x, y0, y1, side) => { const r = (y1 - y0) / 2, cy = (y0 + y1) / 2; for (let i = 1; i < 40; i++) { const a = -Math.PI / 2 + i / 40 * Math.PI; pts.push([x + side * Math.cos(a) * Math.min(r, 90), cy + Math.sin(a) * r]); } };
      row(rows[0], 40, xr); turn(xr, rows[0], rows[1], 1); row(rows[1], xr, xl); turn(xl, rows[1], rows[2], -1); row(rows[2], xl, 1080);
      shooter = { x: 640, y: 432 };
    } else if (L.shape === 4) {
      // seven columns, down and up, joined by U-turns; the shooter stands at the bottom centre
      const cols = [130, 300, 470, 640, 810, 980, 1150], y0 = 160, y1 = 505;
      const col = (x, a, b) => { const st = a < b ? 8 : -8; for (let y = a; st > 0 ? y <= b : y >= b; y += st) pts.push([x + Math.sin(y * 0.012 + x) * 5, y]); };
      const turn = (x0, x1, y, side) => { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2; for (let i = 1; i < 30; i++) { const a = Math.PI + i / 30 * Math.PI; pts.push([cx + Math.cos(a) * r, y - side * Math.sin(a) * r]); } };
      for (let x = 40; x < 80; x += 8) pts.push([x, y0 - 50]);
      for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI / 2; pts.push([80 + Math.cos(a) * 50, y0 + Math.sin(a) * 50]); }
      cols.forEach((x, i) => { const down = i % 2 === 0; col(x, down ? y0 : y1, down ? y1 : y0); if (i < cols.length - 1) turn(x, cols[i + 1], down ? y1 : y0, down ? -1 : 1); });
      shooter = { x: 640, y: 636 };
    } else if (L.shape === 5) {
      // a crescent: up from the bottom left, over the top, a U-turn on the right, then back over a smaller arc
      const cx = 640, cy = 470;
      for (let x = 40; x < 70; x += 8) pts.push([x, 600]);
      for (let i = 0; i < 12; i++) { const a = Math.PI / 2 - i / 12 * Math.PI / 2; pts.push([70 + Math.cos(a) * 50, 550 + Math.sin(a) * 50]); }
      for (let y = 550; y > cy; y -= 8) pts.push([120, y]);
      const arc = (rx, ry, from, to) => { const n = Math.ceil(Math.abs(to - from) * (rx + ry) / 2 / 6); for (let i = 0; i <= n; i++) { const a = from + (to - from) * i / n; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } };
      arc(520, 360, Math.PI, Math.PI * 2);
      for (let y = cy; y < 560; y += 8) pts.push([1160, y]);
      for (let i = 1; i < 30; i++) { const a = i / 30 * Math.PI; pts.push([1090 + Math.cos(a) * 70, 560 + Math.sin(a) * 70]); }
      for (let y = 560; y > cy; y -= 8) pts.push([1020, y]);
      arc(380, 228, Math.PI * 2, Math.PI);
      for (let y = cy; y < 580; y += 8) pts.push([260, y]);
      shooter = { x: cx, y: cy };
    } else if (L.shape === 6) {
      // three rows of tall dunes joined by U-turns; the shooter stands at the bottom centre
      const rows = [150, 330, 500], xl = 150, xr = 1130;
      const row = (y, a, b, ph) => { const st = a < b ? 8 : -8; for (let x = a; st > 0 ? x <= b : x >= b; x += st) { const k = Math.min(1, (x - xl + 40) / 140, (xr + 40 - x) / 140); pts.push([x, y - Math.max(0, k) * Math.pow(Math.abs(Math.sin(x * 0.0095 + ph)), 1.6) * 62]); } };
      const turn = (x, y0, y1, side) => { const r = (y1 - y0) / 2, cy = (y0 + y1) / 2; for (let i = 1; i < 34; i++) { const a = -Math.PI / 2 + i / 34 * Math.PI; pts.push([x + side * Math.cos(a) * Math.min(r, 80), cy + Math.sin(a) * r]); } };
      row(rows[0], 40, xr, 0); turn(xr, rows[0], rows[1], 1); row(rows[1], xr, xl, 1.2); turn(xl, rows[1], rows[2], -1); row(rows[2], xl, 470, 0.4);
      shooter = { x: 760, y: 636 };
    } else if (L.shape === 7) {
      // two staircases with rounded steps: down to the right across the top, a U-turn, then down to the left
      const stairs = (xa, ya, xb, yb, n) => {
        const run = (xb - xa) / n, rise = (yb - ya) / n, r = Math.min(18, Math.abs(run) / 3, Math.abs(rise) / 2), sx = Math.sign(run), sy = Math.sign(rise);
        let x = xa, y = ya;
        for (let k = 0; k < n; k++) {
          const xe = x + run;
          for (let px = x; sx > 0 ? px < xe - sx * r : px > xe - sx * r; px += sx * 8) pts.push([px, y]);
          for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; pts.push([xe - sx * r + sx * Math.sin(a) * r, y + sy * (1 - Math.cos(a)) * r]); }
          const ye = y + rise;
          for (let py = y + sy * r; py < ye - r; py += 8) pts.push([xe, py]);
          for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; pts.push([xe + sx * (1 - Math.cos(a)) * r, ye - r + Math.sin(a) * r]); }
          x = xe; y = ye;
        }
      };
      stairs(40, 110, 1140, 340, 6);
      const ty = 340, by = 480;
      for (let i = 1; i < 34; i++) { const a = -Math.PI / 2 + i / 34 * Math.PI; pts.push([1150 + Math.cos(a) * 70, (ty + by) / 2 + Math.sin(a) * (by - ty) / 2]); }
      stairs(1150, by, 210, 640, 5);
      shooter = { x: 640, y: 400 };
    } else if (L.shape === 8) {
      // flower: a spiral whose rings swell into six petals
      const cx = 640, cy = 378, turns = L.turns || 1.5, r0 = 255, r1 = 140, a0 = Math.PI * 0.98, N = 1000;
      const P = k => { const r = r0 + (r1 - r0) * k, a = a0 + turns * Math.PI * 2 * k, m = 1 + 0.14 * Math.cos(6 * a); return [cx + Math.cos(a) * r * m * 1.38, cy + Math.sin(a) * r * m]; };
      const [fx, fy] = P(0);
      for (let x = 70; x < fx; x += 8) pts.push([x, fy]);
      for (let i = 0; i <= N; i++) pts.push(P(i / N));
      shooter = { x: cx, y: cy };
    } else if (L.shape === 9) {
      // Nile bends: two long meanders joined by a U-turn on the right; the shooter sits between them
      const Pd = 440, A = 85, xr = 1150;
      for (let x = 40; x <= xr; x += 6) pts.push([x, 180 + A * Math.cos(2 * Math.PI * (x - xr) / Pd)]);
      const turn = (x, y0, y1) => { const r = (y1 - y0) / 2, cy = (y0 + y1) / 2; for (let i = 1; i < 34; i++) { const a = -Math.PI / 2 + i / 34 * Math.PI; pts.push([x + Math.cos(a) * Math.min(r, 90), cy + Math.sin(a) * r]); } };
      turn(xr, 180 + A, 555 - A);
      for (let x = xr; x >= 200; x -= 6) pts.push([x, 555 - A * Math.cos(2 * Math.PI * (x - xr) / Pd)]);
      shooter = { x: 640, y: 367 };
    } else if (L.shape === 10) {
      // Taka peaks: two rows of rounded mountain tops; the shooter stands in the valley between them
      const Pd = 230, A = 70, xr = 1140, k = 2 / Math.PI;
      const tri = x => k * Math.asin(0.96 * Math.sin(2 * Math.PI * (x - xr) / Pd + Math.PI / 2));
      for (let x = 40; x <= xr; x += 5) pts.push([x, 165 - A * tri(x)]);
      const y0 = 165 - A * tri(xr), y1 = 515 - A * tri(xr), r = (y1 - y0) / 2, cy = (y0 + y1) / 2;
      for (let i = 1; i < 40; i++) { const a = -Math.PI / 2 + i / 40 * Math.PI; pts.push([xr + Math.cos(a) * 88, cy + Math.sin(a) * r]); }
      for (let x = xr; x >= 220; x -= 5) pts.push([x, 515 - A * tri(x)]);
      shooter = { x: 640, y: 340 };
    } else if (L.shape === 11) {
      // fort: battlements along the top of a walled courtyard, then an inner wall round the shooter
      const vs = [[40, 128]];
      for (let x = 150; x + 70 < 1130; x += 140) vs.push([x, 128], [x, 98], [x + 70, 98], [x + 70, 128]);
      vs.push([1190, 128], [1190, 648], [90, 648], [90, 258], [1020, 258], [1020, 518], [330, 518]);
      poly(pts, vs, 26);
      shooter = { x: 640, y: 388 };
    } else if (L.shape === 12) {
      // wadi: three nested valleys, each turning back inside the last; the shooter waits in the deepest one
      poly(pts, [[40, 150], [100, 150], [100, 640], [1180, 640], [1180, 100], [1040, 100], [1040, 505], [240, 505], [240, 100], [380, 100], [380, 375], [900, 375], [900, 190]], 60);
      shooter = { x: 640, y: 240 };
    } else {
      // four rows from the top down; the shooter stands at the bottom centre
      const rows = [140, 244, 348, 452], xl = 140, xr = 1140;
      const row = (y, a, b) => { const st = a < b ? 8 : -8; for (let x = a; st > 0 ? x <= b : x >= b; x += st) pts.push([x, y + Math.sin(x * 0.015 + y) * 10]); };
      const turn = (x, y0, y1, side) => { const r = (y1 - y0) / 2, cy = (y0 + y1) / 2; for (let i = 1; i < 30; i++) { const a = -Math.PI / 2 + i / 30 * Math.PI; pts.push([x + side * Math.cos(a) * r, cy + Math.sin(a) * r]); } };
      row(rows[0], 40, xr); turn(xr, rows[0], rows[1], 1); row(rows[1], xr, xl); turn(xl, rows[1], rows[2], -1);
      row(rows[2], xl, xr); turn(xr, rows[2], rows[3], 1); row(rows[3], xr, 300);
      shooter = { x: 640, y: 636 };
    }
    // resample at a fixed step so position-at-distance is a lookup
    const STEP = 4, xs = [], ys = [];
    xs.push(pts[0][0]); ys.push(pts[0][1]);
    let need = STEP;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      const seg = Math.hypot(bx - ax, by - ay); let pos = 0;
      while (seg - pos >= need) { pos += need; xs.push(ax + (bx - ax) * pos / seg); ys.push(ay + (by - ay) * pos / seg); need = STEP; }
      need -= seg - pos;
    }
    return { xs, ys, STEP, len: (xs.length - 1) * STEP, shooter };
  }
  // straight runs between vertices with rounded corners (quadratic fillets)
  function poly(pts, vs, r) {
    const n = vs.length, len = i => Math.hypot(vs[i + 1][0] - vs[i][0], vs[i + 1][1] - vs[i][1]);
    const cr = vs.map((v, j) => j > 0 && j < n - 1 ? Math.min(r, len(j - 1) / 2, len(j) / 2) : 0);
    for (let i = 0; i < n - 1; i++) {
      const [ax, ay] = vs[i], [bx, by] = vs[i + 1], l = len(i), ux = (bx - ax) / l, uy = (by - ay) / l;
      for (let d = cr[i]; d <= l - cr[i + 1]; d += 8) pts.push([ax + ux * d, ay + uy * d]);
      if (i < n - 2) {
        const [cx, cy] = vs[i + 2], l2 = len(i + 1), vx = (cx - bx) / l2, vy = (cy - by) / l2, q = cr[i + 1];
        const p0x = bx - ux * q, p0y = by - uy * q, p2x = bx + vx * q, p2y = by + vy * q;
        for (let k = 1; k < 10; k++) { const t = k / 10; pts.push([(1 - t) ** 2 * p0x + 2 * (1 - t) * t * bx + t * t * p2x, (1 - t) ** 2 * p0y + 2 * (1 - t) * t * by + t * t * p2y]); }
      }
    }
  }
  function at(path, s) {
    const f = Math.max(0, Math.min(path.xs.length - 1.001, s / path.STEP)), i = Math.floor(f), k = f - i;
    return { x: path.xs[i] + (path.xs[i + 1] - path.xs[i]) * k, y: path.ys[i] + (path.ys[i + 1] - path.ys[i]) * k, a: Math.atan2(path.ys[i + 1] - path.ys[i], path.xs[i + 1] - path.xs[i]) };
  }

  /* ------------------------------------------------------------------ state */
  const save = JSON.parse(localStorage.getItem('nile.beads') || '{}');
  save.open = save.open || 1; save.best = save.best || {};
  const persist = () => localStorage.setItem('nile.beads', JSON.stringify(save));
  let state = 'menu', G = null, time = 0;

  function startLevel(i) {
    const L = LEVELS[i], path = buildPath(L);
    G = {
      li: i, L, path, beads: [], toSpawn: L.n, total: L.n, cols: L.cols, score: 0, lives: G && G.li === i ? G.lives : 3,
      shots: [], parts: [], texts: [], cool: 0, cur: 0, next: 0, aim: -Math.PI / 2, aiming: false,
      rush: true, slow: 0, back: 0, aimT: 0, vel: 520, jarQ: [], seen: {}, lost: false, lostT: 0, won: false, wonT: 0, danger: 0, lastCol: -1, runLen: 0,
      city: CITIES[cityOf(i)], clock: 0, warnT: 0, rain: 0,
      tun: (L.tun || []).map(([a, b]) => [a * path.len, b * path.len]), pw: L.rain ? ['slow', 'back', 'blast', 'aim', 'rain'] : ['slow', 'back', 'blast', 'aim']
    };
    G.cur = pickCol(true); G.next = pickCol(true);
    buildBoard(); buildCover(); updateHud();
    // the first level with tunnels says what they are
    if (L.tun && !(save.seenPow && save.seenPow.tunnel)) { save.seenPow = Object.assign(save.seenPow || {}, { tunnel: 1 }); persist(); setTimeout(() => toastText(t('pn_tunnel') + ': ' + t('pd_tunnel'), 3200), 600); }
  }
  const hidden = s => { for (const [a, b] of G.tun) if (s > a && s < b) return true; return false; };

  // new chain colour: often repeats the previous one (makes pairs), never three in a row
  function chainCol() {
    let c;
    if (G.lastCol >= 0 && G.runLen < 2 && Math.random() < 0.38) c = G.lastCol;
    else { do c = Math.floor(Math.random() * G.cols); while (c === G.lastCol && G.runLen >= 2); }
    G.runLen = c === G.lastCol ? G.runLen + 1 : 1; G.lastCol = c; return c;
  }
  // shooter colour: only colours still in the chain
  function pickCol(any) {
    const live = [...new Set(G.beads.filter(b => b.c >= 0).map(b => b.c))];
    if (!live.length || any) return Math.floor(Math.random() * G.cols);
    return live[Math.floor(Math.random() * live.length)];
  }
  function newBead(c, s) {
    const made = G.total - G.toSpawn;
    // river stones (c = -1): never two together, never among the first beads
    if (G.L.stone && made > 8 && G.lastStone !== true && Math.random() < G.L.stone) { G.lastStone = true; return { c: -1, s, g: 1, power: null, pulled: false, from: null, ins: false }; }
    G.lastStone = false;
    const power = made > 12 && Math.random() < 0.045 ? G.pw[Math.floor(Math.random() * G.pw.length)] : null;
    return { c, s, g: 1, power, pulled: false, from: null, ins: false };
  }

  /* ---------------------------------------------------------------- update */
  const gapOf = (a, b) => D * (a.g + b.g) / 2;
  function update(dt) {
    G.clock += dt;
    const B = G.beads, path = G.path;
    // spawn from the jar
    while (G.toSpawn > 0 && !G.lost && (!B.length || B[0].s >= 0)) {
      const s0 = B.length ? B[0].s - D : -D * 0.2, q = G.jarQ.shift(); // beads pulled back into the jar come out again first
      B.unshift(q ? Object.assign(q, { s: s0, g: 1, pulled: false, ins: false, from: null }) : newBead(chainCol(), s0)); G.toSpawn--;
    }
    // groups: indexes where a gap starts
    const head = B.length ? B[B.length - 1].s : 0;
    if (G.rush && head > path.len * 0.26) G.rush = false;
    let target = G.rush ? 520 : G.L.v * (G.slow > 0 ? 0.35 : 1);
    // slower near the start, a touch faster near the end keeps tension
    if (!G.rush) target *= 0.85 + 0.3 * Math.min(1, head / path.len);
    // Pull-back: the whole necklace rolls backwards, clearly faster than it ever moves forward
    if (G.back > 0) target = -Math.max(300, G.L.v * 5);
    // the chain eases into speed changes (no jumps), except the rush at the start and the final swallow
    G.vel = G.rush ? target : G.vel + (target - G.vel) * (1 - Math.exp(-dt * (G.back > 0 ? 8 : 3)));
    let speed = G.lost ? 900 : G.vel;
    G.slow -= dt; G.back -= dt; G.aimT -= dt;

    // rear group moves; front groups are pulled back when their ends match
    let end = Math.min(1, B.length); while (end < B.length && B[end].s - B[end - 1].s <= gapOf(B[end - 1], B[end]) + 1) end++;
    const rolling = G.lost || speed < 0; // backwards: every group rolls back together
    if (rolling) for (const b of B) b.s += speed * dt; else for (let i = 0; i < end; i++) B[i].s += speed * dt;
    // beads that roll back into the jar wait there and come out again later
    while (speed < 0 && B.length > 1 && B[0].s < -D * 0.7) { G.jarQ.unshift(B.shift()); G.toSpawn++; }
    for (let i = end; i < B.length; i++) {
      // i starts a detached group; find its end
      let j = i + 1; while (j < B.length && B[j].s - B[j - 1].s <= gapOf(B[j - 1], B[j]) + 1) j++;
      if (B[i].c >= 0 && B[i - 1].c === B[i].c && !B[i].ins && !B[i - 1].ins && !G.lost) {
        for (let k = i; k < j; k++) B[k].s -= 520 * dt;
        B[i].pulled = true;
      }
      i = j - 1;
    }
    // the first time a power bead rolls out in this level, say what it does
    for (const b of B) if (b.c < 0 && b.s > 40 && !G.seen.stone) { G.seen.stone = true; if (!save.seenPow || !save.seenPow.stone) { save.seenPow = Object.assign(save.seenPow || {}, { stone: 1 }); persist(); toastText(t('pn_stone') + ': ' + t('pd_stone'), 3200); } break; }
    for (const b of B) if (b.power && b.s > 40 && !G.seen[b.power]) { G.seen[b.power] = true; if (!save.seenPow || !save.seenPow[b.power]) { save.seenPow = Object.assign(save.seenPow || {}, { [b.power]: 1 }); persist(); toastText(t('pn_' + b.power) + ': ' + t('pd_' + b.power), 2600); } break; }
    // keep beads apart (pushes the ones ahead) and grow inserted beads
    for (let i = 0; i < B.length; i++) {
      const b = B[i];
      if (b.ins) { b.g = Math.min(1, b.g + dt * 7); }
      if (i > 0) {
        const need = B[i - 1].s + gapOf(B[i - 1], b);
        if (b.s < need) {
          b.s = need;
          if (b.pulled) { b.pulled = false; SND.play('clack'); checkMatch(i, true); return; }
        }
      }
    }
    for (let i = 0; i < B.length; i++) if (B[i].ins && B[i].g >= 1) { B[i].ins = false; B[i].from = null; if (checkMatch(i, false)) return; }

    // shots
    for (const sh of G.shots) {
      const steps = 4;
      for (let k = 0; k < steps && !sh.done; k++) {
        sh.x += sh.vx * dt / steps; sh.y += sh.vy * dt / steps;
        if (sh.x < -40 || sh.x > BW + 40 || sh.y < -40 || sh.y > BH + 40) { sh.done = true; break; }
        for (let i = 0; i < B.length; i++) {
          const b = B[i]; if (b.s < 0 || hidden(b.s)) continue;
          const p = at(path, b.s);
          if ((p.x - sh.x) ** 2 + (p.y - sh.y) ** 2 < (D * 0.92) ** 2) { insert(sh, i, p); sh.done = true; break; }
        }
      }
    }
    G.shots = G.shots.filter(s => !s.done);
    G.cool -= dt;

    // lose / win
    const headS = B.length ? B[B.length - 1].s : 0;
    G.danger = Math.max(0, Math.min(1, (headS / path.len - 0.72) / 0.22));
    // tense music once the chain head is past ~79% of the track (about 20% from losing), calm again below 72%
    if (G.danger > 0.3) G.tenseOn = true; else if (G.danger <= 0) G.tenseOn = false;
    SND.tension(G.tenseOn && !G.lost ? 1 : 0);
    if (G.danger > 0.3 && !G.lost) { G.warnT -= dt; if (G.warnT <= 0) { G.warnT = 1.1 - G.danger * 0.6; SND.play('thud'); } }
    if (!G.lost && headS >= path.len) { G.lost = true; SND.play('over'); SND.music(false); }
    if (G.lost) {
      while (B.length && B[B.length - 1].s >= path.len) { const b = B.pop(); const p = at(path, path.len); burst(p.x, p.y, b.c, 3); }
      G.lostT += dt;
      if (!B.length || G.lostT > 6) { if (state === 'play') onLose(); }
    } else if (G.toSpawn === 0 && !B.length && !G.won) { G.won = true; G.wonT = 0; onWin(); }

    // particles and floating text
    for (const q of G.parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += (q.g || 0) * dt; }
    G.parts = G.parts.filter(q => q.t < q.life);
    for (const x of G.texts) { x.t += dt; x.y -= 30 * dt; }
    G.texts = G.texts.filter(x => x.t < 1.4);
    updateHud();
  }

  function insert(sh, i, p) {
    const B = G.beads, b = B[i];
    // in front of or behind the bead that was hit, by the side along the channel
    const ahead = (sh.x - p.x) * Math.cos(p.a) + (sh.y - p.y) * Math.sin(p.a) > 0;
    let c = sh.c;
    if (sh.rain) { // a rainbow shot takes the colour of the bead it hits (beside a stone: of the nearest coloured bead)
      let k = -1;
      for (let d = 0; d < B.length && k < 0; d++) { for (const j of [i + d, i - d]) if (B[j] && B[j].c >= 0) { k = j; break; } }
      if (k >= 0) c = B[k].c;
    }
    const nb = { c, s: ahead ? b.s : b.s - D / 2, g: 0, ins: true, from: { x: sh.x, y: sh.y }, power: null, pulled: false };
    B.splice(ahead ? i + 1 : i, 0, nb);
    SND.play('clack');
  }

  // a run of 3+ around index i vanishes; `chain` counts combos from closing gaps
  function checkMatch(i, chain) {
    const B = G.beads; if (!B[i]) return false;
    const c = B[i].c; if (c < 0) { if (chain) G.combo = 0; return false; }
    let a = i, b = i;
    const joined = (x, y) => B[y].s - B[x].s <= gapOf(B[x], B[y]) + 1.5;
    while (a > 0 && B[a - 1].c === c && joined(a - 1, a)) a--;
    while (b < B.length - 1 && B[b + 1].c === c && joined(b, b + 1)) b++;
    const n = b - a + 1;
    if (n < 3 || B.slice(a, b + 1).some(q => q.ins)) { if (chain) G.combo = 0; return false; }
    G.combo = chain ? (G.combo || 0) + 1 : 0;
    const mult = 1 + G.combo;
    const pts = n * 10 * mult;
    G.score += pts;
    // juice scales with the event: a plain match ticks, chains and big runs shake and hold a beat
    G.shake = Math.max(G.shake || 0, Math.min(0.5, 0.06 * n + 0.12 * G.combo));
    if (G.combo > 0 || n >= 5) stopUntil = Math.max(stopUntil, performance.now() + (G.combo > 1 ? 90 : 50));
    const mid = at(G.path, (B[a].s + B[b].s) / 2);
    G.texts.push({ x: mid.x, y: mid.y - 30, s: '+' + num(pts), t: 0, col: COLS[c].l });
    if (G.combo > 0) { G.texts.push({ x: mid.x, y: mid.y - 62, s: t('combo', mult), t: 0, col: '#FFE07A', big: true }); SND.play('combo'); } else SND.play('pop');
    // river stones touching the run crack with it
    if (b < B.length - 1 && B[b + 1].c < 0 && joined(b, b + 1)) b++;
    if (a > 0 && B[a - 1].c < 0 && joined(a - 1, a)) a--;
    const n2 = b - a + 1;
    if (n2 > n) { SND.play('brick'); G.score += (n2 - n) * 20; }
    const powers = [];
    for (let k = a; k <= b; k++) { const p = at(G.path, B[k].s); burst(p.x, p.y, B[k].c, 10); if (B[k].power) powers.push([B[k].power, p]); }
    B.splice(a, n2);
    // a gap that cannot close by itself (ends differ) is just left; matching ends get pulled together
    for (const [pw, p] of powers) power(pw, p);
    if (G.gapBonusFor !== B.length && a > 0 && a < B.length && B[a - 1].c !== B[a].c && n >= 3 && !chain) { /* nothing */ }
    // swap the shooter colours if they are gone from the chain
    const live = new Set(B.filter(q => q.c >= 0).map(q => q.c));
    if (live.size && G.toSpawn === 0) { if (!live.has(G.cur)) G.cur = pickCol(); if (!live.has(G.next)) G.next = pickCol(); }
    return true;
  }

  function power(kind, p) {
    if (kind === 'slow') { G.slow = 6; toastText(t('p_slow')); }
    if (kind === 'back') { G.back = 1.6; toastText(t('p_back')); }
    if (kind === 'aim') { G.aimT = 12; toastText(t('p_aim')); }
    if (kind === 'rain') { G.rain = 2; toastText(t('p_rain')); SND.play('combo'); }
    if (kind === 'blast') {
      toastText(t('p_blast')); SND.play('brick'); G.shake = 0.6;
      const B = G.beads;
      for (let k = B.length - 1; k >= 0; k--) { const q = at(G.path, B[k].s); if (Math.hypot(q.x - p.x, q.y - p.y) < 120) { burst(q.x, q.y, B[k].c, 6); B.splice(k, 1); G.score += 10; } }
      for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, s = 200 + Math.random() * 200; G.parts.push({ x: p.x, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0, life: 0.6, r: 5, col: '#FFD54A', kind: 'spark' }); }
    }
  }

  const STONE = { c: '#8D8A80', d: '#4E4B44', l: '#D8D3C4' };
  function burst(x, y, c, n) {
    const C = c < 0 ? STONE : COLS[c];
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 180; G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 300, t: 0, life: 0.5 + Math.random() * 0.3, r: 3 + Math.random() * 4, col: C.c, kind: 'dot' }); }
    G.parts.push({ x, y, vx: 0, vy: 0, t: 0, life: 0.35, r: R, col: C.l, kind: 'ring' });
  }

  function shoot() {
    if (G.cool > 0 || G.lost || G.won || G.shots.length >= 2) return;
    const sp = 1500, s = G.path.shooter;
    G.shots.push({ x: s.x + Math.cos(G.aim) * 54, y: s.y + Math.sin(G.aim) * 54, vx: Math.cos(G.aim) * sp, vy: Math.sin(G.aim) * sp, c: G.cur, rain: G.rain > 0 });
    if (G.rain > 0) G.rain--;
    G.cur = G.next; G.next = pickCol(); G.cool = 0.2; G.recoil = 1;
    SND.play('shoot');
  }
  function swap() { if (G.lost || G.won) return; const c = G.cur; G.cur = G.next; G.next = c; G.swapT = 1; SND.play('bead'); }

  /* ------------------------------------------------------------------ input */
  const toBoard = (x, y) => ({ x: (x * dpr - offX) / scale, y: (y * dpr - offY) / scale });
  let downOnShooter = false;
  function aimAt(e) { const p = toBoard(e.clientX, e.clientY), s = G.path.shooter; G.aim = Math.atan2(p.y - s.y, p.x - s.x); }
  cv.addEventListener('pointerdown', e => {
    SND.unlock(); if (state !== 'play') return;
    const p = toBoard(e.clientX, e.clientY), s = G.path.shooter;
    downOnShooter = Math.hypot(p.x - s.x, p.y - s.y) < 64;
    if (downOnShooter) return;
    G.aiming = true; aimAt(e); e.preventDefault();
  });
  cv.addEventListener('pointermove', e => { if (state === 'play' && (G.aiming || e.pointerType === 'mouse')) aimAt(e); });
  cv.addEventListener('pointerup', e => {
    if (state !== 'play') return;
    if (downOnShooter) { downOnShooter = false; const p = toBoard(e.clientX, e.clientY), s = G.path.shooter; if (Math.hypot(p.x - s.x, p.y - s.y) < 70) swap(); return; }
    if (G.aiming) { aimAt(e); G.aiming = false; shoot(); }
  });
  addEventListener('keydown', e => {
    if (state !== 'play') { if (e.code === 'Escape' && state === 'pause') resume(); return; }
    if (e.code === 'Space') shoot(); if (e.code === 'KeyS' || e.code === 'ArrowDown') swap();
    if (e.code === 'ArrowLeft') G.aim -= 0.08; if (e.code === 'ArrowRight') G.aim += 0.08;
    if (e.code === 'Escape' || e.code === 'KeyP') pause();
  });

  /* ---------------------------------------------------------------- render */
  const IMG = {};
  ['mist', 'buddy_idle', 'buddy_happy'].forEach(n => { const im = new Image(); im.src = 'img/sprites/' + n + '.png'; IMG[n] = im; });
  // painted beads, tray and jar (fall back to the code-drawn ones until they load)
  const ART = {};
  [...COLS.map(C => 'bead_' + C.img), 'tabaq', 'jar'].forEach(n => { const im = new Image(); im.onload = () => { ART[n] = im; if (G) { buildBeads(); if (n === 'jar') buildBoard(); } }; im.src = 'img/beads/' + n + '.png'; });
  CITIES.forEach(n => { const im = new Image(); im.onload = () => { if (G && G.city === n) buildBoard(); }; im.src = 'img/bg/' + n + '.jpg'; IMG['bg_' + n] = im; });
  const INK = '#2B1A12';

  // pre-rendered bead layers (sphere, motif, gloss) at the current pixel scale
  let beadImg = [], symImg = [], gloss = null, tabaq = null, board = null, cover = null, stoneImg = null;
  function mk(w, h, fn) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); fn(c.getContext('2d')); return c; }
  function buildBeads() {
    const px = Math.max(8, Math.round(D * scale)) + 4, k = (px - 4) / D;
    beadImg = COLS.map(C => mk(px, px, c => {
      const pic = ART['bead_' + C.img];
      if (pic) { c.imageSmoothingQuality = 'high'; c.drawImage(pic, 2, 2, px - 4, px - 4); return; }
      c.translate(px / 2, px / 2); c.scale(k, k);
      const g = c.createRadialGradient(-6, -7, 2, 0, 0, R);
      g.addColorStop(0, C.l); g.addColorStop(0.45, C.c); g.addColorStop(1, C.d);
      c.beginPath(); c.arc(0, 0, R - 1, 0, 6.283); c.fillStyle = g; c.fill();
      c.lineWidth = 2; c.strokeStyle = 'rgba(43,26,18,.75)'; c.stroke();
    }));
    symImg = COLS.map(C => ART['bead_' + C.img] ? null : mk(px, px, c => { c.translate(px / 2, px / 2); c.scale(k, k); motif(c, C.sym); }));
    gloss = mk(px, px, c => {
      c.translate(px / 2, px / 2); c.scale(k, k);
      const g = c.createRadialGradient(-7, -9, 1, -7, -9, 11); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.ellipse(-6, -8, 9, 6, -0.6, 0, 6.283); c.fill();
      c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(5, 10, 6, 2.5, -0.5, 0, 6.283); c.fill();
    });
    // river stone: a grey pebble with cracks and speckles
    stoneImg = mk(px, px, c => {
      c.translate(px / 2, px / 2); c.scale(k, k);
      const g = c.createRadialGradient(-6, -7, 2, 0, 0, R); g.addColorStop(0, '#E4DFD0'); g.addColorStop(0.5, '#9C978A'); g.addColorStop(1, '#55514A');
      c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, r = (R - 1) * (0.9 + 0.1 * Math.sin(i * 2.7)); c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath();
      c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(43,26,18,.8)'; c.stroke();
      c.fillStyle = 'rgba(60,55,48,.5)'; for (const [x, y, r] of [[5, 6, 2], [-7, 4, 1.5], [3, -9, 1.3], [-2, 11, 1.2]]) { c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
      c.strokeStyle = 'rgba(43,26,18,.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-3, -12); c.lineTo(0, -4); c.lineTo(-4, 2); c.moveTo(0, -4); c.lineTo(6, -2); c.stroke();
    });
    const tp = Math.round(140 * scale);
    tabaq = mk(tp, tp, c => {
      if (ART.tabaq) { c.imageSmoothingQuality = 'high'; c.drawImage(ART.tabaq, 0, 0, tp, tp); return; }
      c.translate(tp / 2, tp / 2); c.scale(tp / 140, tp / 140); drawTabaq(c);
    });
  }
  // the motif painted on each bead (drawn in cream with a dark edge)
  function motif(c, sym) {
    c.fillStyle = 'rgba(255,246,228,.95)'; c.strokeStyle = 'rgba(43,26,18,.55)'; c.lineWidth = 1.4; c.lineJoin = 'round';
    c.beginPath();
    if (sym === 'drop') { c.moveTo(0, -11); c.bezierCurveTo(7, -2, 8, 3, 8, 5); c.arc(0, 5, 8, 0, Math.PI); c.bezierCurveTo(-8, 3, -7, -2, 0, -11); }
    if (sym === 'tri') { for (let i = -1; i <= 1; i++) { c.moveTo(i * 9 - 5, 6); c.lineTo(i * 9, -7); c.lineTo(i * 9 + 5, 6); c.closePath(); } }
    if (sym === 'sun') { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = i % 2 ? 5 : 11; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); }
    if (sym === 'palm') { c.moveTo(-1, 11); c.quadraticCurveTo(1, 0, -1, -10); c.lineTo(1, -10); c.quadraticCurveTo(3, 0, 1, 11); c.closePath(); for (let i = 0; i < 4; i++) { const y = -7 + i * 4.5; c.moveTo(0, y); c.quadraticCurveTo(-6, y - 3, -10 + i, y + 2); c.quadraticCurveTo(-5, y, 0, y + 1.6); c.moveTo(0, y); c.quadraticCurveTo(6, y - 3, 10 - i, y + 2); c.quadraticCurveTo(5, y, 0, y + 1.6); } }
    if (sym === 'henna') { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; c.moveTo(0, 0); c.ellipse(Math.cos(a) * 6, Math.sin(a) * 6, 5, 3, a, 0, 6.283); } }
    if (sym === 'shell') { c.moveTo(0, 9); for (let i = 0; i <= 6; i++) { const a = Math.PI + i / 6 * Math.PI; c.lineTo(Math.cos(a) * 11, Math.sin(a) * 9 + 2); } c.closePath(); }
    c.fill(); c.stroke();
    if (sym === 'henna') { c.beginPath(); c.arc(0, 0, 2.6, 0, 6.283); c.fillStyle = '#F2C230'; c.fill(); }
    if (sym === 'shell') { c.beginPath(); for (let i = 1; i < 6; i++) { const a = Math.PI + i / 6 * Math.PI; c.moveTo(0, 8); c.lineTo(Math.cos(a) * 9, Math.sin(a) * 7 + 2); } c.stroke(); }
  }
  // woven palm-frond tray: concentric coloured rings with triangle weave
  function drawTabaq(c) {
    const rings = [['#E0483B', '#F2C230'], ['#2B7A3B', '#F6E7C6'], ['#F2C230', '#9A5BD6'], ['#13294B', '#E0483B'], ['#F6E7C6', '#2B7A3B']];
    c.beginPath(); c.arc(0, 0, 66, 0, 6.283); c.fillStyle = '#C8964E'; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    rings.forEach(([a, b], i) => {
      const r1 = 62 - i * 11, r2 = r1 - 11;
      c.beginPath(); c.arc(0, 0, r1, 0, 6.283); c.fillStyle = a; c.fill();
      const n = 18 - i * 2;
      c.fillStyle = b;
      for (let k = 0; k < n; k++) { const a0 = k / n * 6.283, a1 = (k + 0.5) / n * 6.283, am = (k + 0.25) / n * 6.283; c.beginPath(); c.moveTo(Math.cos(a0) * r2, Math.sin(a0) * r2); c.lineTo(Math.cos(am) * r1, Math.sin(am) * r1); c.lineTo(Math.cos(a1) * r2, Math.sin(a1) * r2); c.closePath(); c.fill(); }
      c.beginPath(); c.arc(0, 0, r1, 0, 6.283); c.lineWidth = 1.5; c.strokeStyle = 'rgba(43,26,18,.45)'; c.stroke();
    });
    c.beginPath(); c.arc(0, 0, 8, 0, 6.283); c.fillStyle = '#F2C230'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  }

  // static board: city backdrop, sand wash, carved channel with Nubian dots, the jar
  function buildBoard() {
    if (!G) return;
    board = mk(W, H, c => {
      const bg = IMG['bg_' + G.city];
      if (bg && bg.complete && bg.naturalWidth) { const s = Math.max(W / bg.width, H / bg.height); c.drawImage(bg, (W - bg.width * s) / 2, (H - bg.height * s) / 2, bg.width * s, bg.height * s); }
      else { c.fillStyle = '#E8C383'; c.fillRect(0, 0, W, H); }
      c.fillStyle = 'rgba(244,222,176,.22)'; c.fillRect(0, 0, W, H);
      const vg = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,30,10,.35)');
      c.fillStyle = vg; c.fillRect(0, 0, W, H);
      c.setTransform(scale, 0, 0, scale, offX, offY);
      // Nubian triangle bands along the top and bottom of the board
      for (const [y, flip] of [[2, 1], [BH - 2, -1]]) {
        c.fillStyle = '#13294B'; c.fillRect(-200, flip > 0 ? y - 2 : y - 16, BW + 400, 18);
        const cols = ['#E0483B', '#F2C230', '#22BFB2'];
        for (let x = -200, i = 0; x < BW + 200; x += 22, i++) { c.fillStyle = cols[i % 3]; c.beginPath(); c.moveTo(x, y + flip * 14); c.lineTo(x + 11, y + flip * 2); c.lineTo(x + 22, y + flip * 14); c.closePath(); c.fill(); }
      }
      const P = G.path;
      const line = (w, col) => { c.beginPath(); c.moveTo(P.xs[0], P.ys[0]); for (let i = 1; i < P.xs.length; i += 2) c.lineTo(P.xs[i], P.ys[i]); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
      c.save(); c.translate(0, 4); line(D + 20, 'rgba(70,40,15,.35)'); c.restore();
      line(D + 16, '#E9C48A'); line(D + 8, '#9A6A3A'); line(D + 2, '#7A4F2A');
      c.save(); c.translate(0, -2); line(D - 10, 'rgba(255,240,210,.10)'); c.restore();
      // painted dots on the rims
      const cols = ['#E0483B', '#2A8FE0', '#F2C230'];
      for (let s = 30, i = 0; s < P.len - 40; s += 46, i++) {
        const p = at(P, s), nx = -Math.sin(p.a), ny = Math.cos(p.a);
        for (const side of [-1, 1]) { c.beginPath(); c.arc(p.x + nx * side * (D / 2 + 6), p.y + ny * side * (D / 2 + 6), 2.6, 0, 6.283); c.fillStyle = cols[(i + (side > 0 ? 1 : 0)) % 3]; c.fill(); }
      }
      // the clay jar the necklace comes out of
      const p0 = at(P, 0);
      c.save(); c.translate(p0.x, p0.y); c.rotate(p0.a + Math.PI);
      if (ART.jar) { // painted jar lying on its side, its mouth on the channel
        const w = 112, h = w * ART.jar.height / ART.jar.width; c.drawImage(ART.jar, -22, -h / 2, w, h); c.restore();
      } else {
      c.beginPath(); c.ellipse(26, 0, 40, 32, 0, 0, 6.283); const g = c.createLinearGradient(0, -32, 0, 32); g.addColorStop(0, '#D98C52'); g.addColorStop(1, '#8E5428'); c.fillStyle = g; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
      c.fillStyle = '#F6E7C6'; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(6 + k * 10, -14); c.lineTo(11 + k * 10, -24); c.lineTo(16 + k * 10, -14); c.closePath(); c.fill(); }
      c.beginPath(); c.ellipse(-12, 0, 8, 22, 0, 0, 6.283); c.fillStyle = '#6B3A1A'; c.fill(); c.stroke();
      c.restore();
      }
    });
  }

  // power beads: one colour and one simple icon each, drawn in code so they stay crisp at any size
  const POWCOL = { slow: '#6FD3FF', back: '#8EE36B', blast: '#FF8A3D', aim: '#FFE07A', rain: '#FFFFFF' };
  function powerIcon(c, kind, x, y, r) {
    c.save(); c.translate(x, y); c.strokeStyle = c.fillStyle = INK; c.lineWidth = r * 0.2; c.lineCap = c.lineJoin = 'round';
    if (kind === 'slow') { // hourglass
      c.beginPath(); c.moveTo(-r * .55, -r * .7); c.lineTo(r * .55, -r * .7); c.lineTo(-r * .55, r * .7); c.lineTo(r * .55, r * .7); c.closePath(); c.stroke();
      c.beginPath(); c.moveTo(-r * .3, r * .55); c.lineTo(r * .3, r * .55); c.lineTo(0, r * .15); c.closePath(); c.fill();
    } else if (kind === 'back') { // arrow curling back
      c.beginPath(); c.arc(0, r * .1, r * .55, -Math.PI * .95, Math.PI * .55); c.stroke();
      c.beginPath(); c.moveTo(-r * .85, -r * .35); c.lineTo(-r * .55, r * .2); c.lineTo(-r * .1, -r * .2); c.closePath(); c.fill();
    } else if (kind === 'blast') { // burst star
      c.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283 - Math.PI / 2, rr = k % 2 ? r * .35 : r * .8; c[k ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill();
    } else if (kind === 'rain') { // rainbow arcs
      for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(0, r * .45, r * (.85 - k * .22), Math.PI, 0); c.lineWidth = r * .2; c.strokeStyle = ['#E0483B', '#F2C230', '#2A7FE0'][k]; c.stroke(); }
    } else { // falcon eye: crosshair
      c.beginPath(); c.arc(0, 0, r * .5, 0, 6.283); c.stroke();
      c.beginPath(); c.moveTo(0, -r * .85); c.lineTo(0, -r * .25); c.moveTo(0, r * .85); c.lineTo(0, r * .25); c.moveTo(-r * .85, 0); c.lineTo(-r * .25, 0); c.moveTo(r * .85, 0); c.lineTo(r * .25, 0); c.stroke();
    }
    c.restore();
  }
  const RAIN = ['#E0483B', '#F08A24', '#F2C230', '#3FAE4A', '#2A7FE0', '#9A5BD6'];
  function rainRing(c, x, y, r, w) {
    for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(x, y, r, time * 3 + k / 6 * 6.283, time * 3 + (k + 1) / 6 * 6.283); c.lineWidth = w; c.strokeStyle = RAIN[k]; c.stroke(); }
  }
  // tunnels: stone vaults laid over parts of the channel, open at both ends
  function buildCover() {
    if (!G || !G.tun.length) { cover = null; return; }
    cover = mk(W, H, c => {
      c.setTransform(scale, 0, 0, scale, offX, offY);
      const P = G.path;
      for (const [a, b] of G.tun) {
        const seg = (w, col, off) => { c.beginPath(); for (let s = a; s <= b; s += 8) { const p = at(P, s); c[s === a ? 'moveTo' : 'lineTo'](p.x, p.y + (off || 0)); } c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'butt'; c.lineJoin = 'round'; c.stroke(); };
        seg(D + 26, 'rgba(40,20,5,.35)', 5); seg(D + 24, '#6E5A44'); seg(D + 16, '#A89276'); seg(D + 4, '#BFAA8C'); seg(8, 'rgba(255,246,228,.25)', -6);
        // blocks: joints across the vault, staggered
        c.strokeStyle = 'rgba(70,52,36,.7)'; c.lineWidth = 2;
        for (let s = a + 14, i = 0; s < b - 6; s += 22, i++) { const p = at(P, s), nx = -Math.sin(p.a), ny = Math.cos(p.a), h = i % 2 ? [-1, 0.1] : [-0.1, 1]; c.beginPath(); c.moveTo(p.x + nx * h[0] * (D / 2 + 10), p.y + ny * h[0] * (D / 2 + 10)); c.lineTo(p.x + nx * h[1] * (D / 2 + 10), p.y + ny * h[1] * (D / 2 + 10)); c.stroke(); }
        // dark mouths at both ends with a gold keystone
        for (const [s, dir] of [[a, -1], [b, 1]]) {
          const p = at(P, s);
          c.save(); c.translate(p.x, p.y); c.rotate(p.a + (dir < 0 ? Math.PI : 0));
          c.beginPath(); c.ellipse(0, 0, 9, D / 2 + 12, 0, 0, 6.283); c.fillStyle = '#6E5A44'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#2B1A12'; c.stroke();
          c.beginPath(); c.ellipse(1, 0, 6, D / 2 + 2, 0, 0, 6.283); c.fillStyle = '#1E140C'; c.fill();
          c.fillStyle = '#F2C230'; c.fillRect(-4, -D / 2 - 16, 8, 9); c.strokeRect(-4, -D / 2 - 16, 8, 9);
          c.restore();
        }
      }
    });
  }
  function powerBadge(c, kind, x, y, r) {
    c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fillStyle = POWCOL[kind]; c.fill(); c.lineWidth = r * 0.22; c.strokeStyle = INK; c.stroke();
    powerIcon(c, kind, x, y, r * 0.78);
  }
  function drawBead(c, x, y, ci, roll, power, alpha) {
    const s = D + 4 / scale;
    if (alpha != null) c.globalAlpha = alpha;
    if (ci < 0) { c.save(); c.translate(x, y); c.rotate(roll * 0.5); c.drawImage(stoneImg, -s / 2, -s / 2, s, s); c.restore(); }
    else if (symImg[ci]) {
      c.drawImage(beadImg[ci], x - s / 2, y - s / 2, s, s);
      c.save(); c.translate(x, y); c.rotate(roll); c.drawImage(symImg[ci], -s / 2, -s / 2, s, s); c.restore();
    } else { // the painted bead rolls along the channel; the shine stays put so it reads as a ball
      c.save(); c.translate(x, y); c.rotate(roll); c.drawImage(beadImg[ci], -s / 2, -s / 2, s, s); c.restore();
      c.drawImage(gloss, x - s / 2, y - s / 2, s, s);
    }
    if (power) { // a pulsing ring in the power's colour and a clear badge with its icon
      const pc = POWCOL[power];
      c.beginPath(); c.arc(x, y, R + 2 + Math.sin(time * 6) * 1.5, 0, 6.283); c.lineWidth = 3.5; c.strokeStyle = pc; c.stroke();
      powerBadge(c, power, x + 13, y - 13, 11);
    }
    c.globalAlpha = 1;
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (board) ctx.drawImage(board, 0, 0); else { ctx.fillStyle = '#E8C383'; ctx.fillRect(0, 0, W, H); }
    if (!G) return;
    const tr = Math.min(1, (G.shake || 0) * 1.6), sk = tr * tr * (REDUCED ? 3 : 9) * scale;
    const sx = sk ? sk * (Math.sin(time * 47) * 0.6 + Math.sin(time * 83) * 0.4) : 0, sy = sk ? sk * (Math.sin(time * 59 + 1) * 0.6 + Math.sin(time * 97) * 0.4) : 0;
    ctx.setTransform(scale, 0, 0, scale, offX + sx, offY + sy);
    const P = G.path;

    // the mist whirlpool at the end of the channel
    const pe = at(P, P.len);
    ctx.save(); ctx.translate(pe.x, pe.y);
    const dg = G.danger;
    const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 80);
    glow.addColorStop(0, `rgba(${90 + dg * 160},${70 - dg * 40},${110 - dg * 60},.75)`); glow.addColorStop(1, 'rgba(60,50,80,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.283); ctx.fill();
    for (let k = 0; k < 4; k++) {
      ctx.rotate(time * (1.2 + dg * 2) + k * 1.57);
      ctx.beginPath(); ctx.arc(0, 0, 18 + k * 9, 0, 3.6); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(200,205,220,${0.75 - k * 0.12})`; ctx.stroke();
    }
    ctx.restore();
    if (IMG.mist.complete && IMG.mist.naturalWidth) {
      const h = 56 + Math.sin(time * 3) * 3, w = IMG.mist.width * h / IMG.mist.height;
      ctx.save(); if (dg > 0.2) ctx.filter = `brightness(${1 - dg * 0.3}) saturate(${1 + dg})`;
      ctx.drawImage(IMG.mist, pe.x - w / 2, pe.y - h * 0.8 - 6, w, h); ctx.restore();
    }

    // the necklace
    const B = G.beads;
    for (let i = 0; i < B.length; i++) {
      const b = B[i]; if (b.s < -R) continue;
      const p = at(P, b.s);
      let x = p.x, y = p.y;
      if (b.from) { const k = b.g * b.g * (3 - 2 * b.g); x = b.from.x + (p.x - b.from.x) * k; y = b.from.y + (p.y - b.from.y) * k; }
      ctx.fillStyle = 'rgba(40,20,5,.28)'; ctx.beginPath(); ctx.ellipse(x + 2, y + 5, R * 0.9, R * 0.55, 0, 0, 6.283); ctx.fill();
      drawBead(ctx, x, y, b.c, b.s / R + p.a, b.power, b.s < 0 ? Math.max(0, 1 + b.s / R) : null);
    }
    if (cover) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(cover, 0, 0); ctx.setTransform(scale, 0, 0, scale, offX + sx, offY + sy); }
    // flying shots with a short trail
    for (const s of G.shots) {
      for (let k = 1; k <= 3; k++) { ctx.globalAlpha = 0.18 / k; ctx.beginPath(); ctx.arc(s.x - s.vx * 0.012 * k, s.y - s.vy * 0.012 * k, R * (1 - k * 0.12), 0, 6.283); ctx.fillStyle = s.rain ? RAIN[k * 2 - 1] : COLS[s.c].l; ctx.fill(); }
      ctx.globalAlpha = 1; drawBead(ctx, s.x, s.y, s.c, time * 10, null);
      if (s.rain) rainRing(ctx, s.x, s.y, R + 3, 4);
    }

    // shooter: the tray turns to aim, the fennec sits on top
    const sp = P.shooter;
    G.recoil = Math.max(0, (G.recoil || 0) - 0.12);
    G.swapT = Math.max(0, (G.swapT || 0) - 0.08);
    // aim guide
    const ax = Math.cos(G.aim), ay = Math.sin(G.aim);
    const guide = G.aimT > 0 ? 1400 : 170;
    ctx.save(); ctx.setLineDash([6, 10]); ctx.lineDashOffset = -time * 40; ctx.lineWidth = G.aimT > 0 ? 4 : 3;
    ctx.strokeStyle = G.aimT > 0 ? COLS[G.cur].l : 'rgba(255,255,255,.7)';
    let gx = sp.x + ax * 60, gy = sp.y + ay * 60, ex = gx, ey = gy;
    if (G.aimT > 0) { // stop at the first bead in the way
      for (let d = 0; d < guide; d += 10) { ex = gx + ax * d; ey = gy + ay * d; let hit = false; for (const b of B) { if (b.s < 0 || hidden(b.s)) continue; const p = at(P, b.s); if ((p.x - ex) ** 2 + (p.y - ey) ** 2 < R * R) { hit = true; break; } } if (hit || ex < 0 || ex > BW || ey < 0 || ey > BH) break; }
    } else { ex = gx + ax * guide; ey = gy + ay * guide; }
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();

    ctx.save(); ctx.translate(sp.x, sp.y);
    ctx.fillStyle = 'rgba(40,20,5,.3)'; ctx.beginPath(); ctx.ellipse(4, 10, 70, 60, 0, 0, 6.283); ctx.fill();
    ctx.rotate(G.aim);
    if (tabaq) ctx.drawImage(tabaq, -70, -70, 140, 140);
    // carved spout
    const rc = G.recoil * 8;
    ctx.beginPath(); ctx.moveTo(30 - rc, -16); ctx.lineTo(70 - rc, -13); ctx.lineTo(70 - rc, 13); ctx.lineTo(30 - rc, 16); ctx.closePath();
    const sg = ctx.createLinearGradient(0, -16, 0, 16); sg.addColorStop(0, '#C58C52'); sg.addColorStop(1, '#7A4F2A'); ctx.fillStyle = sg; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#F2C230'; ctx.fillRect(56 - rc, -13, 5, 26);
    ctx.restore();
    // current bead in the spout, next bead on the tray
    const cx = sp.x + ax * (64 - G.recoil * 8), cy = sp.y + ay * (64 - G.recoil * 8);
    drawBead(ctx, cx, cy, G.cur, time * 2, null);
    if (G.rain > 0) rainRing(ctx, cx, cy, R + 4, 5);
    const nx = sp.x - ax * 44, ny = sp.y - ay * 44;
    ctx.save(); ctx.translate(nx, ny); ctx.scale(0.55 + G.swapT * 0.2, 0.55 + G.swapT * 0.2); drawBead(ctx, 0, 0, G.next, 0, null); ctx.restore();
    const fen = G.won ? IMG.buddy_happy : IMG.buddy_idle;
    if (fen.complete && fen.naturalWidth) {
      const h = 74, w = fen.width * h / fen.height;
      ctx.save(); ctx.translate(sp.x, sp.y + 18); if (ax < 0) ctx.scale(-1, 1);
      ctx.drawImage(fen, -w / 2, -h, w, h); ctx.restore();
    }

    // particles
    for (const q of G.parts) {
      const a = 1 - q.t / q.life; ctx.globalAlpha = Math.max(0, a);
      if (q.kind === 'ring') { ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (1 + (1 - a) * 1.2), 0, 6.283); ctx.lineWidth = 4 * a; ctx.strokeStyle = q.col; ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (q.kind === 'spark' ? a : 1), 0, 6.283); ctx.fillStyle = q.col; ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const x of G.texts) {
      ctx.globalAlpha = Math.max(0, 1 - x.t / 1.4);
      ctx.font = `bold ${x.big ? 34 : 24}px Baloo, sans-serif`;
      ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeText(x.s, x.x, x.y); ctx.fillStyle = x.col; ctx.fillText(x.s, x.x, x.y);
    }
    ctx.globalAlpha = 1;
    // danger: red pulse at the screen edges
    if (G.danger > 0 && !G.lost) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const a = G.danger * (0.25 + 0.15 * Math.sin(time * 8));
      const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.7); g.addColorStop(0, 'rgba(200,30,20,0)'); g.addColorStop(1, `rgba(200,30,20,${a})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
  }

  /* -------------------------------------------------------------------- UI */
  let hudKey = '';
  function updateHud() {
    if (!G) return;
    const prog = 1 - (G.toSpawn + G.beads.length) / G.total;
    const k = [G.score, G.lives, Math.round(prog * 100), lang, G.li].join('|');
    if (k === hudKey) return; hudKey = k;
    $('hScore').textContent = num(G.score);
    $('hLevel').textContent = t('level') + ' ' + num(G.li + 1);
    $('hProg').style.width = Math.max(0, Math.min(100, prog * 100)) + '%';
    let l = ''; for (let i = 0; i < 3; i++) l += `<span class="life${i < G.lives ? '' : ' off'}"></span>`;
    $('hLives').innerHTML = l;
  }
  let toastT = null;
  function toastText(s, ms) { const el = $('toast'); el.textContent = s; el.classList.remove('hidden'); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; clearTimeout(toastT); toastT = setTimeout(() => el.classList.add('hidden'), ms || 1500); }
  const SCREENS = ['scrMenu', 'scrLevels', 'scrPause', 'scrWin', 'scrLose', 'scrPowers'];
  function show(id) { SCREENS.forEach(s => $(s).classList.toggle('hidden', s !== id)); $('hud').classList.toggle('hidden', !(id == null || id === 'scrPause')); }
  function levelGrid() {
    let h = '';
    LEVELS.forEach((L, i) => {
      const open = i < save.open, best = save.best[i];
      h += `<button class="lvl${open ? '' : ' locked'}${best ? ' done' : ''}" data-i="${i}" ${open ? '' : 'disabled'}>
        <b>${num(i + 1)}</b><span>${t('shapes')[L.shape]}</span><small>${open ? (best ? '★ ' + num(best) : t('places')[cityOf(i)]) : t('locked')}</small></button>`;
    });
    $('lvlGrid').innerHTML = h;
    $('lvlGrid').querySelectorAll('.lvl:not(.locked)').forEach(b => b.onclick = () => play(+b.dataset.i));
  }
  function play(i) { SND.unlock(); G = null; startLevel(i); state = 'play'; show(null); SND.key([0, 2, 5, 7][i % 4]); SND.tempo(1); SND.track('beads-calm', 'beads-tense'); SND.tension(0); SND.music(true); }
  function pause() { if (state !== 'play') return; state = 'pause'; show('scrPause'); SND.music(false); }
  function resume() { state = 'play'; show(null); SND.music(true); }
  function onWin() {
    // bonus for the beads still unspawned is zero here; reward a quick clear instead
    const bonus = Math.max(0, Math.round(3000 - G.clock * 20));
    G.score += bonus; G.texts.push({ x: BW / 2, y: BH / 2, s: t('clear', bonus), t: 0, col: '#FFE07A', big: true });
    SND.play('win'); SND.music(false);
    save.best[G.li] = Math.max(save.best[G.li] || 0, G.score);
    save.open = Math.max(save.open, Math.min(LEVELS.length, G.li + 2)); persist(); if (window.PGS) PGS.roundEnd(); 
    setTimeout(() => {
      if (!G || !G.won) return;
      state = 'win';
      $('wScore').textContent = num(G.score); $('wBest').textContent = num(save.best[G.li]);
      $('btnNext').classList.toggle('hidden', G.li >= LEVELS.length - 1);
      show('scrWin');
    }, 1600);
  }
  function onLose() {
    if (window.PGS) PGS.roundEnd(); 
    state = 'lose'; G.lives--;
    $('loseTitle').textContent = t(G.lives > 0 ? 'lose' : 'over');
    $('loseMsg').textContent = G.lives > 0 ? '' : t('overMsg');
    $('btnRetry').textContent = t(G.lives > 0 ? 'retry' : 'again');
    show('scrLose');
  }
  function retry() {
    const li = G.li, lives = G.lives > 0 ? G.lives : 3;
    startLevel(li); G.lives = lives; state = 'play'; show(null); SND.music(true); hudKey = '';
  }

  $('btnPlay').onclick = () => { play(Math.min(save.open, LEVELS.length) - 1); };
  $('btnLevels').onclick = () => { levelGrid(); state = 'levels'; show('scrLevels'); };
  $('btnLvlBack').onclick = () => { state = 'menu'; show('scrMenu'); };
  $('btnToNile').onclick = () => { location.href = 'index.html'; };
  $('btnLang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('nile.lang', lang); applyLang(); hudKey = ''; updateHud(); levelGrid(); };
  $('btnSound').onclick = () => { SND.toggle(); applyLang(); };
  $('btnPause').onclick = pause;
  $('btnResume').onclick = resume;
  $('btnRestart').onclick = () => { G.lives = 3; retry(); };
  $('btnMenu').onclick = () => { state = 'menu'; SND.music(false); show('scrMenu'); };
  $('btnNext').onclick = () => play(G.li + 1);
  $('btnAgain').onclick = () => play(G.li);
  $('btnWinMenu').onclick = () => { levelGrid(); state = 'levels'; show('scrLevels'); };
  $('btnRetry').onclick = () => { if (G.lives <= 0) G.lives = 3; retry(); };
  $('btnLoseMenu').onclick = () => { state = 'menu'; show('scrMenu'); };
  // the power-bead guide: each icon drawn on its own little canvas, name and what it does
  let powersFrom = 'menu';
  function openPowers() {
    powersFrom = state === 'pause' ? 'pause' : 'menu';
    const list = $('powList'); list.innerHTML = '';
    for (const k of ['slow', 'back', 'blast', 'aim', 'rain', 'stone']) {
      const row = document.createElement('div'); row.className = 'pow';
      const cvs = document.createElement('canvas'); cvs.width = cvs.height = 96; const c = cvs.getContext('2d');
      if (k === 'stone') { if (stoneImg) c.drawImage(stoneImg, 8, 8, 80, 80); }
      else {
        if (beadImg[1]) { c.drawImage(beadImg[1], 8, 8, 80, 80); c.drawImage(gloss, 8, 8, 80, 80); }
        if (k === 'rain') { for (let j = 0; j < 6; j++) { c.beginPath(); c.arc(48, 48, 42, j / 6 * 6.283, (j + 1) / 6 * 6.283); c.lineWidth = 5; c.strokeStyle = RAIN[j]; c.stroke(); } }
        else { c.beginPath(); c.arc(48, 48, 42, 0, 6.283); c.lineWidth = 5; c.strokeStyle = POWCOL[k]; c.stroke(); }
        powerBadge(c, k, 66, 28, 20);
      }
      row.appendChild(cvs);
      const tx = document.createElement('div'); tx.innerHTML = `<b>${t('pn_' + k)}</b><span>${t('pd_' + k)}</span>`; row.appendChild(tx);
      list.appendChild(row);
    }
    state = 'powers'; show('scrPowers');
  }
  $('btnPowers').onclick = openPowers; $('btnPowers2').onclick = openPowers;
  $('btnPowClose').onclick = () => { if (powersFrom === 'pause') { state = 'pause'; show('scrPause'); } else { state = 'menu'; show('scrMenu'); } };
  window.__androidBack = () => {
    if (state === 'play') { pause(); return 'ok'; }
    if (state === 'pause') { resume(); return 'ok'; }
    if (state === 'powers') { $('btnPowClose').onclick(); return 'ok'; }
    if (state !== 'menu') { state = 'menu'; show('scrMenu'); return 'ok'; }
    location.href = 'index.html'; return 'ok';
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); SND.suspend(); } else SND.resume(); });

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = Math.round(innerWidth * dpr); H = cv.height = Math.round(innerHeight * dpr);
    scale = Math.min(W / BW, H / BH); offX = (W - BW * scale) / 2; offY = (H - BH * scale) / 2;
    buildBeads(); buildBoard(); buildCover();
  }
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 120); });

  let last = performance.now(), stopUntil = 0;
  const REDUCED = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || localStorage.getItem('nile.calm') === '1');
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
    if (state === 'play' && G) { const n = Math.ceil(dt / (1 / 120)); if (now >= stopUntil) for (let i = 0; i < n && state === 'play'; i++) update(dt / n); }
    if (G && G.shake > 0) G.shake = Math.max(0, G.shake - dt);
    else if (G && state === 'menu') { G.aim = -Math.PI / 2 + Math.sin(time) * 0.6; }
    draw();
    requestAnimationFrame(frame);
  }

  // boot: a demo board behind the menu
  applyLang();
  startLevel(0);
  resize();
  show('scrMenu');
  requestAnimationFrame(frame);
  window.__beads = { get G() { return G; }, get state() { return state; }, play, shoot, swap, save, at: (s) => at(G.path, s), path: buildPath, LEVELS, step: dt => update(dt) };
})();
