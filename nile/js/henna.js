/* Henna Memory (ذاكرة الحِنّة) — a memory-and-tracing game in the world of Nile Adventure.
   A Sudanese henna artist prepares a bride's hands for the wedding: a pattern is applied stroke by
   stroke, fades away, and the player redraws it from memory by tracing between the dots.
   The pattern lives on a lattice of dots inside the hand; every segment joins a dot to one of its
   8 neighbours, and the drawing smooths the segments into real-looking henna curves.
   Board space 1280x720: the hand(s) on a woven mat on the left, the side panel on the right. */
(function () {
  const TXT = {
    ar: {
      title: 'ذاكرة الحِنّة', subtitle: 'نقوش العرس', win: 'ما أجمل النقش!',
      story: 'العروس تتجهّز للعرس، والحنّانة تحتاج إلى عينٍ حافظة! انظر إلى نقش الحنّة وهو يُرسم على الكف، ثم أعد رسمه من ذاكرتك بالقمع من نقطة إلى نقطة.',
      how1: 'شاهد النقش وهو يُرسم على الكف واحفظه جيدًا، فهو سيختفي ولا تبقى إلا النقاط.',
      how2: 'اسحب القمع من نقطة إلى نقطة مجاورة لترسم خطًا، أو المس نقطة ثم المس نقطة أخرى. السحب المستقيم الطويل يرسم كل الخطوط التي يمرّ بها.',
      how3: 'الخط الصحيح يصير حنّة سودانية داكنة، والخط الخطأ يتلطّخ ثم يختفي ويُنقص قطرة من القطرات الثلاث. لا يوجد وقت أثناء الرسم، فتمهّل.',
      how4: 'زر التلميح يُظهر النقش لحظة، ومعه تصبح أعلى نتيجة نجمتين. في مراحل المرآة ارسم النصف الآخر كأنه في مرآة، وفي مراحل الترتيب ارسم الخطوط بالترتيب الذي رأيته.',
      names: ['الحنّة', 'الجرتق', 'الضريرة', 'الدلكة', 'الحنّانة', 'البخور', 'الصندل', 'الفركة', 'السيرة', 'الزفّة', 'العديل', 'الزين',
        'الطلح', 'الكركار', 'المسك', 'القرمصيص', 'الحريرة', 'الهلال', 'البرش', 'المبخر', 'الزغرودة', 'الدلّوكة', 'الفرحة', 'العرس'],
      watch: 'احفظ النقش', draw: 'ارسم النقش', yourTurn: 'دورك! أعد رسم النقش', hint: 'تلميح', hintNote: 'يُبقي نجمتين فقط', hintUsed: 'استعنت بالتلميح: نجمتان كحدٍّ أعلى',
      mirror: 'مرآة', mirrorTip: 'ارسم النصف الآخر كأنه في المرآة', seq: 'بالترتيب', seqTip: 'احفظ ترتيب الخطوط وارسمها بالترتيب نفسه',
      flash: 'لمحة', flashTip: 'سيظهر النقش لمحتين سريعتين!', two: 'اليدان', twoTip: 'نقش اليدين والإسورة',
      oops: ['لا بأس، جرّب خطًا آخر', 'قريب! تذكّر شكل النقش', 'تمهّل، أنت تستطيع', 'ليس هنا، انظر جيدًا'],
      order: 'هذا الخط يأتي لاحقًا', outside: 'ارسم داخل الكف', overMsg: 'لا بأس! نقش الحنّة يحتاج صبرًا. شاهد جيدًا وحاول مرة أخرى.',
      tut: 'اسحب من نقطة إلى نقطة', nice: 'أحسنت!', bloom: 'تفتّح النقش!', lives: 'القطرات', flashN: 'لمحة {n}'
    },
    en: {
      title: 'Henna Memory', subtitle: 'Wedding Patterns', win: 'Beautiful henna!',
      story: 'The bride is getting ready for the wedding, and the henna artist needs a sharp memory! Watch the henna pattern being drawn on the palm, then redraw it from memory with the cone, dot to dot.',
      how1: 'Watch the pattern being drawn on the palm and remember it: it fades away and only the dots stay.',
      how2: 'Drag the cone from a dot to a neighbouring dot to draw a line, or tap a dot and then another. A long straight drag draws every line it passes through.',
      how3: 'A right line turns into dark Sudanese henna; a wrong one smudges, fades and costs one of your three drops. There is no timer while you draw, so take your time.',
      how4: 'The hint button shows the pattern again for a moment, but then the best result is two stars. In mirror levels draw the other half as a reflection; in order levels draw the lines in the order you saw them.',
      names: ['Henna', 'Jirtig', 'Dareera', 'Dilka', 'The Hennana', 'Incense', 'Sandalwood', 'Firka', 'Sira', 'Zaffa', 'Adeel', 'Zein',
        'Talh', 'Karkar', 'Musk', 'Garmasees', 'Hareera', 'Crescent', 'The Mat', 'Censer', 'Zaghrouda', 'Dalluka', 'Joy', 'The Wedding'],
      watch: 'Remember it', draw: 'Draw it', yourTurn: 'Your turn! Redraw the pattern', hint: 'Hint', hintNote: 'keeps two stars only', hintUsed: 'Hint used: two stars at most',
      mirror: 'Mirror', mirrorTip: 'Draw the other half as a mirror image', seq: 'In order', seqTip: 'Remember the order of the lines and draw them the same way',
      flash: 'Flash', flashTip: 'The pattern flashes twice, quickly!', two: 'Both hands', twoTip: 'Both hands and the bracelet',
      oops: ['That\'s okay, try another line', 'Close! Remember the shape', 'Slowly, you can do it', 'Not here, look again'],
      order: 'That line comes later', outside: 'Draw inside the palm', overMsg: 'That\'s okay! Henna takes patience. Watch closely and try again.',
      tut: 'Drag from dot to dot', nice: 'Well done!', bloom: 'The pattern blooms!', lives: 'Drops', flashN: 'Flash {n}'
    }
  };

  /* ------------------------------------------------------------ helpers */
  function rng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const eOut = k => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
  const eInOut = k => { k = clamp(k, 0, 1); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const eBack = k => { k = clamp(k, 0, 1); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function bzPt(b, t, o) { const m = 1 - t, a = m * m * m, p = 3 * m * m * t, q = 3 * m * t * t, d = t * t * t; o.x = a * b[0] + p * b[2] + q * b[4] + d * b[6]; o.y = a * b[1] + p * b[3] + q * b[5] + d * b[7]; return o; }
  function bzDir(b, t, o) { const m = 1 - t; o.x = 3 * (m * m * (b[2] - b[0]) + 2 * m * t * (b[4] - b[2]) + t * t * (b[6] - b[4])); o.y = 3 * (m * m * (b[3] - b[1]) + 2 * m * t * (b[5] - b[3]) + t * t * (b[7] - b[5])); return o; }

  /* ------------------------------------------------------ the hand and its dots */
  // The right hand, palm up, in lattice units (one unit = the dot spacing, y points down). Each finger is
  // two dot columns wide, the palm eight; the left hand is the mirror image, so the same local
  // coordinates on the left hand are the mirror of the right hand's.
  const FING = [
    { cx: -3.5, ty: -5.15, hb: 0.95, ht: 0.86, top: -5 },  // little finger
    { cx: -1.5, ty: -6.25, hb: 0.97, ht: 0.88, top: -6 },  // ring finger
    { cx: 0.5, ty: -7.15, hb: 0.97, ht: 0.88, top: -7 },   // middle finger
    { cx: 2.5, ty: -6.2, hb: 0.96, ht: 0.87, top: -6 }     // index finger
  ];
  const PCX = 518;                                         // centre of the play area, left of the side panel
  const PANEL = { x: 1036, y: 88, w: 230, h: 620 };
  const HINT = { x: 1052, y: 478, w: 198, h: 96 };
  const SNAP = 0.62, PASS = 0.42;                          // snap radii in dot spacings: start/end, and passing through
  /** traces the hand outline into a path; T maps local (x, y) to the board */
  function outline(p, T) {
    const M = (x, y) => { const q = T(x, y); p.moveTo(q[0], q[1]); };
    const L = (x, y) => { const q = T(x, y); p.lineTo(q[0], q[1]); };
    const Q = (a, b, x, y) => { const q1 = T(a, b), q2 = T(x, y); p.quadraticCurveTo(q1[0], q1[1], q2[0], q2[1]); };
    const C = (a, b, c2, d, x, y) => { const q1 = T(a, b), q2 = T(c2, d), q3 = T(x, y); p.bezierCurveTo(q1[0], q1[1], q2[0], q2[1], q3[0], q3[1]); };
    const A = (cx, cy, r, a0, a1) => { // arcs as cubic pieces, so the mirror transform stays exact
      const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 2) - 1e-6)), d = (a1 - a0) / n, h = 4 / 3 * Math.tan(d / 4) * r;
      for (let k = 0; k < n; k++) {
        const t0 = a0 + d * k, t1 = t0 + d, x0 = cx + r * Math.cos(t0), y0 = cy + r * Math.sin(t0), x1 = cx + r * Math.cos(t1), y1 = cy + r * Math.sin(t1);
        C(x0 - h * Math.sin(t0), y0 + h * Math.cos(t0), x1 + h * Math.sin(t1), y1 - h * Math.cos(t1), x1, y1);
      }
    };
    M(-3.7, 7.8); L(-3.7, 4.7);
    C(-3.72, 3.95, -4.55, 3.55, -4.62, 2.6);              // heel of the hand, little-finger side
    L(-4.62, -2.7);
    C(-4.62, -3.2, -4.47, -3.45, -4.45, -3.8);
    FING.forEach((f, k) => {
      if (k) { const g = FING[k - 1]; Q((g.cx + g.hb + f.cx - f.hb) / 2, -3.5, f.cx - f.hb, -3.9); } // the web between fingers
      L(f.cx - f.ht, f.ty); A(f.cx, f.ty, f.ht, Math.PI, TAU); L(f.cx + f.hb, -3.9);
    });
    C(3.47, -3.4, 3.62, -3.2, 3.62, -2.7);
    L(3.62, -0.1);
    Q(3.64, 0.5, 4.05, 0.106);                             // the crease where the thumb leaves the palm
    L(5.328, -1.172);
    A(6, -0.5, 0.95, Math.PI * 1.25, Math.PI * 2.25);      // thumb tip (the thumb lies at 45 degrees, along the dot diagonals)
    C(5.9, 1.4, 4.6, 3.3, 3.75, 3.9);
    C(3.1, 4.35, 2.72, 4.4, 2.7, 4.9);
    L(2.7, 7.8);
    p.closePath();
  }
  const PT = document.createElement('canvas').getContext('2d');
  const nid = (h, i, j) => h * 1024 + (i + 10) * 32 + (j + 12);
  const skey = (a, b) => a.id < b.id ? a.id * 4096 + b.id : b.id * 4096 + a.id;
  const LAYS = {};
  /** one hand (levels 1-20) or both hands (21-24): transforms, outline paths and the usable dots */
  function layout(two) {
    const k = two ? 'two' : 'one'; if (LAYS[k]) return LAYS[k];
    const u = two ? 40 : 43, oy = two ? 456 : 429;
    const defs = two ? [[PCX - 5 * u, -1], [PCX + 5 * u, 1]] : [[PCX - 1.15 * u, 1]];
    const lay = { key: k, two, u, hands: [], nodes: [], byId: new Map(), ok: new Map() };
    defs.forEach(([ox, mir], h) => {
      const T = (x, y) => [ox + mir * x * u, oy + y * u];
      const path = new Path2D(); outline(path, T);
      const H = { h, ox, oy, u, mir, T, path, nodes: [], at: {} };
      for (let j = -8; j <= 5; j++) for (let i = -5; i <= 7; i++) {
        const q = T(i, j), m = 0.32 * u;
        let ok = PT.isPointInPath(path, q[0], q[1]);
        for (let a = 0; ok && a < 8; a++) ok = PT.isPointInPath(path, q[0] + Math.cos(a * Math.PI / 4) * m, q[1] + Math.sin(a * Math.PI / 4) * m);
        if (!ok) continue;
        const n = { id: nid(h, i, j), h, i, j, x: q[0], y: q[1] };
        H.nodes.push(n); H.at[i + ',' + j] = n; lay.nodes.push(n); lay.byId.set(n.id, n);
      }
      lay.hands.push(H);
    });
    return (LAYS[k] = lay);
  }
  /** two dots on the same hand, neighbours, and the line between them stays on the skin */
  function segOK(lay, a, b) {
    if (!a || !b || a.h !== b.h || a === b || Math.abs(a.i - b.i) > 1 || Math.abs(a.j - b.j) > 1) return false;
    const k = skey(a, b); let v = lay.ok.get(k); if (v != null) return v;
    const P = lay.hands[a.h].path; v = true;
    for (let s = 1; s < 8 && v; s++) v = PT.isPointInPath(P, a.x + (b.x - a.x) * s / 8, a.y + (b.y - a.y) * s / 8);
    lay.ok.set(k, v); return v;
  }

  /* -------------------------------------------------------------- motifs */
  // A motif is strokes, each a list of dots [i, j, corner?] in the motif's own frame (a closed stroke
  // repeats its first dot), plus the decorations that appear when the finished pattern blooms:
  // ['dot', i, j, r] ['leaf', i, j, angle, len] ['dots', i0, j0, i1, j1, n] ['fill', stroke] ['tip', stroke, seg] ['curl', i, j, angle, dir]
  const B = (pts, bx, by) => { pts.bend = [bx, by]; return pts; };
  const DIA = () => [[0, -1], [1, 0], [0, 1], [-1, 0], [0, -1]];
  const ring8 = (r, s) => { const d = []; for (let k = 0; k < 8; k++) d.push(['dot', Math.cos(k * Math.PI / 4) * r, Math.sin(k * Math.PI / 4) * r, s]); return d; };
  const MOT = {
    sprout: () => ({ s: [[[-1, -1], [0, 0, 1], [1, -1]], [[0, 0], [0, 1]]],
      d: [['leaf', -1, -1, -2.4, 0.62], ['leaf', 1, -1, -0.74, 0.62], ['dot', 0, -0.95, 0.17], ['dot', 0, 1.5, 0.11], ['dots', -0.6, 0.3, -1.5, 0.3, 2], ['dots', 0.6, 0.3, 1.5, 0.3, 2]] }),
    diamond: o => ({ s: [o.almond ? [[0, -1, 1], [1, 0], [0, 1, 1], [-1, 0], [0, -1, 1]] : DIA()], d: [['fill', 0], ['dot', 0, 0, 0.2]].concat(ring8(1.6, 0.085)) }),
    bud5: () => ({ s: [DIA(), [[0, 1], [0, 2]]],
      d: [['fill', 0], ['dot', 0, 0, 0.18], ['leaf', 0, 1.5, 2.55, 0.55], ['leaf', 0, 1.5, 0.59, 0.55], ['dot', 0, 2.45, 0.12], ['dot', 0, -1.5, 0.1], ['dot', -1.5, 0, 0.09], ['dot', 1.5, 0, 0.09]] }),
    bud6: () => ({ s: [DIA(), [[0, -1], [0, -2]], [[0, 1], [0, 2]]],
      d: [['fill', 0], ['dot', 0, 0, 0.18], ['dot', 0, -2.45, 0.12], ['dot', 0, 2.45, 0.12], ['leaf', 0, -1.5, -2.55, 0.5], ['leaf', 0, -1.5, -0.59, 0.5],
        ['leaf', 0, 1.5, 2.55, 0.5], ['leaf', 0, 1.5, 0.59, 0.5], ['dot', -1.5, 0, 0.09], ['dot', 1.5, 0, 0.09]] }),
    flower: () => ({ s: [[[-1, -1], [0, 0], [1, 1]], [[1, -1], [0, 0], [-1, 1]], [[1, -1, 1], [0, -2], [-1, -1, 1], [-2, 0], [-1, 1, 1], [0, 2], [1, 1, 1], [2, 0], [1, -1, 1]]],
      d: [['fill', 2], ['dot', 0, 0, 0.22], ['dot', 0, -1.1, 0.12], ['dot', 1.1, 0, 0.12], ['dot', 0, 1.1, 0.12], ['dot', -1.1, 0, 0.12],
        ['dot', 0, -2.55, 0.1], ['dot', 2.55, 0, 0.1], ['dot', 0, 2.55, 0.1], ['dot', -2.55, 0, 0.1]] }),
    ring: () => ({ s: [B([[0, 0], [1, 0]], 0, 0.2)], d: [['dots', 0.22, 0.5, 0.78, 0.5, 2]] }),
    ring2: () => ({ s: [B([[0, 0], [1, 0]], 0, 0.2), B([[0, 1], [1, 1]], 0, 0.2)], d: [['dot', 0.5, 0.6, 0.09]] }),
    band: () => ({ s: [B([[0, 0], [1, 0]], 0, 0.16), [[0, 0], [1, 1]], [[1, 0], [0, 1]], B([[0, 1], [1, 1]], 0, 0.16)], d: [['dot', 0.5, -0.42, 0.075], ['dot', 0.5, 1.5, 0.075]] }),
    cap: () => ({ s: [[[0, 1], [0, 0], [1, 0], [1, 1]]], d: [['tip', 0, 1], ['dot', 0.5, 0.6, 0.1]] }),
    capTop: () => ({ s: [B([[0, 0], [1, 0]], 0, -0.26)], d: [['tip', 0, 0], ['dots', 0.18, 0.48, 0.82, 0.48, 3]] }),
    vine: o => {
      const n = o.len, s = [], d = []; for (let k = 0; k <= n; k++) s.push([k % 2, -k]);
      for (let k = 1; k < n; k++) d.push(['leaf', k % 2, -k, k % 2 ? -0.85 : -2.29, 0.4]);
      d.push(['curl', n % 2, -n - 0.05, -1.57, n % 2 ? 1 : -1], ['dot', 0, 0.48, 0.1]); return { s: [s], d };
    },
    chev: o => { const s = []; for (let k = 0; k < o.n; k++) s.push([[-1, k - 1], [0, k, 1], [1, k - 1]]); return { s, d: [['dot', 0, o.n - 0.4, 0.12], ['dot', -1.42, -1.42, 0.09], ['dot', 1.42, -1.42, 0.09]] }; },
    sun: () => { // a round medallion with eight rays: four joined to the ring, four floating on the diagonals
      const s = [DIA()]; for (const [a, b] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) s.push([[a, b], [a * 2, b * 2]]);
      for (const [a, b] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) s.push([[a, b], [a * 2, b * 2]]);
      const d = [['fill', 0], ['dot', 0, 0, 0.17]];
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; d.push(['dot', Math.cos(a) * (k % 2 ? 3.1 : 2.5), Math.sin(a) * (k % 2 ? 3.1 : 2.5), 0.1]); }
      for (let k = 0; k < 8; k++) { const a = (k + 0.5) * Math.PI / 4; d.push(['leaf', Math.cos(a) * 1.25, Math.sin(a) * 1.25, a, 0.5]); }
      return { s, d };
    },
    mandala: () => {
      const s = [DIA(), [[-1, -2], [0, -2], [1, -2], [2, -1], [2, 0], [2, 1], [1, 2], [0, 2], [-1, 2], [-2, 1], [-2, 0], [-2, -1], [-1, -2]]];
      for (const [a, b] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) s.push([[a, b], [a * 2, b * 2]]);
      const d = [['fill', 0], ['dot', 0, 0, 0.16]];
      for (let k = 0; k < 4; k++) { const a = (k + 0.5) * Math.PI / 2; d.push(['leaf', Math.cos(a) * 0.95, Math.sin(a) * 0.95, a, 0.62]); }
      for (let k = 0; k < 8; k++) { const a = (k + 0.5) * Math.PI / 4; d.push(['dot', Math.cos(a) * 2.75, Math.sin(a) * 2.75, 0.09]); }
      return { s, d };
    },
    paisley: () => ({ s: [[[1, -3, 1], [0, -2], [-1, -1], [-1, 0], [0, 1], [1, 0], [1, -1], [1, -2], [1, -3, 1]]],
      d: [['fill', 0], ['dot', 0, -0.2, 0.2], ['dot', 0, -1.2, 0.1], ['curl', 1.28, -3.32, -0.75, 1], ['dots', -1.55, -1.1, -1.55, 0.3, 2], ['dot', -0.95, 1.3, 0.08], ['dot', 0.45, 1.5, 0.08]] }),
    bz: o => { // the wrist bracelet: a zigzag of little triangles with beads hanging from it
      const s = [], d = []; for (let k = 0; k <= o.n; k++) { s.push([k, k % 2, 1]); d.push(k % 2 ? ['dot', k, 1.42, 0.1] : ['dot', k, -0.45, 0.075]); }
      return { s: [s], d };
    }
  };
  function inst(it, ai, aj, rot, flip) { // a motif placed at a dot, turned by quarter turns and mirrored
    const M = MOT[it.m](it);
    let lo = 1e9, hi = -1e9; M.s.forEach(st => st.forEach(p => { lo = Math.min(lo, p[0]); hi = Math.max(hi, p[0]); }));
    const sh = lo + hi; // a mirrored motif keeps its columns (a vine stays on its finger)
    const T = (i, j) => { if (flip) i = sh - i; for (let k = 0; k < rot; k++) { const t = i; i = -j; j = t; } return [ai + i, aj + j]; };
    const V = (x, y) => { if (flip) x = -x; for (let k = 0; k < rot; k++) { const t = x; x = -y; y = t; } return [x, y]; };
    const A = a => (flip ? Math.PI - a : a) + rot * Math.PI / 2;
    return {
      strokes: M.s.map(st => ({ pts: st.map(p => T(p[0], p[1]).concat(p[2] || 0)), bend: st.bend ? V(st.bend[0], st.bend[1]) : null })),
      decor: M.d.map(d => d[0] === 'dot' ? ['dot'].concat(T(d[1], d[2]), d[3]) : d[0] === 'leaf' ? ['leaf'].concat(T(d[1], d[2]), A(d[3]), d[4])
        : d[0] === 'curl' ? ['curl'].concat(T(d[1], d[2]), A(d[3]), flip ? -d[4] : d[4]) : d[0] === 'dots' ? ['dots'].concat(T(d[1], d[2]), T(d[3], d[4]), d[5]) : d.slice())
    };
  }
  function reflect(I0) { // the mirror image across the palm's middle (between dot columns -1 and 0)
    const R = i => -1 - i;
    return {
      strokes: I0.strokes.map(st => ({ pts: st.pts.map(p => [R(p[0]), p[1], p[2]]), bend: st.bend ? [-st.bend[0], st.bend[1]] : null })),
      decor: I0.decor.map(d => d[0] === 'dot' ? ['dot', R(d[1]), d[2], d[3]] : d[0] === 'leaf' ? ['leaf', R(d[1]), d[2], Math.PI - d[3], d[4]]
        : d[0] === 'curl' ? ['curl', R(d[1]), d[2], Math.PI - d[3], -d[4]] : d[0] === 'dots' ? ['dots', R(d[1]), d[2], R(d[3]), d[4], d[5]] : d.slice())
    };
  }

  /* -------------------------------------------------------------- levels */
  const ANCH = { c: [[0, 0], [-1, 0], [0, 1], [-1, 1], [0, -1], [-1, -1]], palm: [], L: [], f: [], fL: [], fr: [], tip: [], tipL: [], w: [[-3, 4], [-2, 4], [-1, 4]] };
  for (let j = -3; j <= 3; j++) for (let i = -4; i <= 3; i++) { ANCH.palm.push([i, j]); if (i <= -1) ANCH.L.push([i, j]); }
  FING.forEach((f, k) => {
    const a = f.cx - 0.5; ANCH.tip.push([a, f.top]); if (k < 2) ANCH.tipL.push([a, f.top]);
    for (let r = f.top; r <= 1; r++) { ANCH.f.push([a, r]); if (k < 2) ANCH.fL.push([a, r]); if (r <= -4) ANCH.fr.push([a, r]); }
  });
  const I = (m, at, o) => Object.assign({ m, at }, o);
  // mode: n normal, m mirror (half shown), f flash (shown twice briefly), s sequence (draw in the shown order)
  const LEVELS = [
    { mode: 'n', pv: 5, seg: [3, 3], tut: 1, items: [I('sprout', 'c')] },
    { mode: 'n', pv: 5, seg: [4, 4], items: [I('diamond', 'c')] },
    { mode: 'n', pv: 5, seg: [5, 5], items: [I('bud5', 'c', { rot: [0, 2] })] },
    { mode: 'n', pv: 5, seg: [6, 6], items: [I('bud6', 'c', { rot: [0, 1] })] },
    { mode: 'n', pv: 4, seg: [8, 12], items: [I('diamond', 'c'), I('ring', 'fr'), I('ring', 'fr'), I('vine', 'f', { len: 3, flip: 1 })] },
    { mode: 'n', pv: 4, seg: [8, 12], items: [I('bud5', 'c', { rot: [0, 2] }), I('ring2', 'fr'), I('cap', 'tip')] },
    { mode: 'n', pv: 4, seg: [8, 12], items: [I('vine', 'f', { len: 4, flip: 1 }), I('diamond', 'c', { almond: 1 }), I('ring', 'fr'), I('ring', 'fr')] },
    { mode: 'n', pv: 4, seg: [8, 12], items: [I('diamond', 'c'), I('cap', 'tip'), I('vine', 'f', { len: 3, flip: 1 }), I('ring', 'fr')] },
    { mode: 'm', pv: 4.5, seg: [10, 12], items: [I('diamond', 'L'), I('ring', 'fr')] },
    { mode: 'm', pv: 4.5, seg: [12, 14], items: [I('chev', 'L', { n: 2, rot: [0, 2] }), I('cap', 'tipL')] },
    { mode: 'm', pv: 4.5, seg: [12, 14], items: [I('vine', 'fL', { len: 3, flip: 1 }), I('band', 'fr')] },
    { mode: 'm', pv: 4.5, seg: [16, 16], items: [I('paisley', 'L', { flip: 1 })] },
    { mode: 'n', pv: 3, seg: [14, 15], items: [I('sun', 'c'), I('ring', 'fr'), I('ring', 'fr')] },
    { mode: 'f', pv: 1.2, seg: [14, 16], items: [I('flower', 'c'), I('capTop', 'tip'), I('capTop', 'tip'), I('capTop', 'tip')] },
    { mode: 'n', pv: 3, seg: [16, 18], items: [I('sun', 'c'), I('vine', 'f', { len: 4, flip: 1 }), I('ring', 'fr')] },
    { mode: 'f', pv: 1.2, seg: [20, 20], items: [I('mandala', 'c')] },
    { mode: 's', pv: 2.5, seg: [10, 10], items: [I('diamond', 'c'), I('vine', 'f', { len: 3, flip: 1 }), I('cap', 'tip')] },
    { mode: 's', pv: 2.5, seg: [14, 14], items: [I('paisley', 'palm', { flip: 1 }), I('ring', 'fr'), I('chev', 'palm', { n: 1, rot: [0, 2] }), I('cap', 'tip')] },
    { mode: 's', pv: 2.5, seg: [14, 14], items: [I('vine', 'f', { len: 4, flip: 1 }), I('diamond', 'c'), I('vine', 'f', { len: 3, flip: 1 }), I('chev', 'palm', { n: 1, rot: [0, 2] }), I('ring', 'fr')] },
    { mode: 's', pv: 2.5, seg: [16, 16], items: [I('paisley', 'palm', { flip: 1 }), I('vine', 'f', { len: 3, flip: 1 }), I('cap', 'tip'), I('ring', 'fr'), I('ring', 'fr')] },
    { mode: 'n', two: 'sym', pv: 4, seg: [18, 18], items: [I('diamond', 'c'), I('ring', 'fr'), I('bz', 'w', { n: 4 })] },
    { mode: 'm', two: 'mir', pv: 4.5, seg: [22, 22], items: [I('bud5', 'c', { rot: [0, 2] }), I('cap', 'tip'), I('bz', 'w', { n: 3 })] },
    { mode: 's', two: 'seq', pv: 2.5, seg: [16, 16], items: [I('diamond', 'c', { h: 1 }), I('vine', 'f', { len: 3, flip: 1, h: 0 }), I('cap', 'tip', { h: 1 }), I('bz', 'w', { n: 4, h: 0 }), I('chev', 'palm', { n: 1, rot: [0, 2], h: 1 })] },
    { mode: 'n', two: 'sym', pv: 4, seg: [24, 24], items: [I('diamond', 'c'), I('cap', 'tip'), I('ring', 'fr'), I('bz', 'w', { n: 4 })] }
  ].map((L, i) => Object.assign(L, { name: i, seed: 4242 + i * 7919 }));

  /* ------------------------------------------------------- pattern building */
  const NB8 = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  /** checks (and with keep, commits) a motif with its mirror or second-hand copy: dots on the skin, lines on
      the skin, no shared or crossing lines, and at least one free dot between motifs */
  function tryGroup(P, lay, group, mirrorOne, keep) {
    const log = []; let ok = true;
    for (let g = 0; g < group.length && ok; g++) {
      const h = group[g][0], I0 = group[g][1], half = group[g][2], H = lay.hands[h], mi = P.list.length + g, nodes = [], segs = [];
      for (const st of I0.strokes) for (const p of st.pts) {
        const n = H.at[p[0] + ',' + p[1]];
        if (!n || (mirrorOne && (half === 0 ? n.i > -1 : n.i < 0))) { ok = false; break; }
        nodes.push(n);
      }
      for (let q = 0; ok && q < nodes.length; q++) {
        const n = nodes[q];
        if (P.owner.has(n.id) && P.owner.get(n.id) !== mi) { ok = false; break; }
        for (const d of NB8) { const m = H.at[(n.i + d[0]) + ',' + (n.j + d[1])]; if (m && P.owner.has(m.id) && P.owner.get(m.id) !== mi && segOK(lay, n, m)) { ok = false; break; } }
      }
      for (const st of I0.strokes) for (let k = 0; ok && k + 1 < st.pts.length; k++) {
        const a = H.at[st.pts[k][0] + ',' + st.pts[k][1]], b = H.at[st.pts[k + 1][0] + ',' + st.pts[k + 1][1]];
        if (!segOK(lay, a, b) || P.used.has(skey(a, b))) { ok = false; break; }
        if (a.i !== b.i && a.j !== b.j) {
          const ck = h * 10000 + (Math.min(a.i, b.i) + 20) * 100 + Math.min(a.j, b.j) + 20, typ = (b.i - a.i) * (b.j - a.j) > 0 ? 1 : 2, o = P.cells.get(ck);
          if (o && o.typ !== typ && o.mi !== mi) { ok = false; break; }
          segs.push([skey(a, b), ck, typ, mi]);
        } else segs.push([skey(a, b)]);
      }
      if (!ok) break;
      for (const n of nodes) if (!P.owner.has(n.id)) { P.owner.set(n.id, mi); log.push([P.owner, n.id]); }
      for (const s of segs) {
        if (!P.used.has(s[0])) { P.used.add(s[0]); log.push([P.used, s[0]]); }
        if (s[1] != null && !P.cells.has(s[1])) { P.cells.set(s[1], { typ: s[2], mi: s[3] }); log.push([P.cells, s[1]]); }
      }
    }
    if (ok && keep) { group.forEach(e => P.list.push({ h: e[0], inst: e[1], half: e[2] })); return true; }
    for (const e of log) e[0].delete(e[1]);
    return ok;
  }
  function tryBuild(L, lay, seed) {
    const R = rng(seed), P = { used: new Set(), owner: new Map(), cells: new Map(), list: [] }, one = !lay.two && L.mode === 'm';
    for (const it of L.items) {
      const h = lay.two ? (it.h != null ? it.h : 1) : 0, cands = [];
      for (const an of ANCH[it.at]) {
        if (it.m === 'vine' && an[1] - it.len > -4) continue; // vines climb onto a finger
        for (const rot of it.rot || [0]) for (const fl of it.flip ? [0, 1] : [0]) {
          const I0 = inst(it, an[0], an[1], rot, fl), group = [[h, I0, one ? 0 : L.two === 'mir' ? 1 : null]];
          if (one) group.push([0, reflect(I0), 1]);
          if (L.two === 'sym' || L.two === 'mir') group.push([0, I0, L.two === 'mir' ? 0 : null]);
          if (tryGroup(P, lay, group, one, false)) cands.push(group);
        }
      }
      if (!cands.length) return null;
      tryGroup(P, lay, cands[Math.floor((it.at === 'c' ? R() * R() : R()) * cands.length)], one, true);
    }
    return finalize(P, L, lay, R);
  }
  function buildPattern(L, lay) {
    for (let a = 0; a < 60; a++) { const p = tryBuild(L, lay, L.seed + a * 977); if (p && p.segs.length >= L.seg[0] && p.segs.length <= L.seg[1]) return p; }
    return tryBuild({ mode: 'n', items: [I('diamond', 'c')] }, lay, 7);
  }
  /** the cubic of one segment, shaped by its stroke: Catmull-Rom tangents at smooth dots, straight into corners */
  function bez(st, k) {
    const p = st.pts, last = p.length - 1, cl = st.closed, P1 = p[k], P2 = p[k + 1];
    const c0 = st.corner[k] || (cl && k === 0 && st.corner[last]), c1 = st.corner[k + 1] || (cl && k + 1 === last && st.corner[0]);
    const A = k > 0 ? p[k - 1] : cl ? p[last - 1] : null, D = k + 1 < last ? p[k + 2] : cl ? p[1] : null;
    let t0x = P2.x - P1.x, t0y = P2.y - P1.y, t1x = t0x, t1y = t0y;
    if (A && !c0) { t0x = (P2.x - A.x) / 2; t0y = (P2.y - A.y) / 2; }
    if (D && !c1) { t1x = (D.x - P1.x) / 2; t1y = (D.y - P1.y) / 2; }
    const b = [P1.x, P1.y, P1.x + t0x / 3, P1.y + t0y / 3, P2.x - t1x / 3, P2.y - t1y / 3, P2.x, P2.y];
    if (st.bend) { b[2] += st.bend[0]; b[3] += st.bend[1]; b[4] += st.bend[0]; b[5] += st.bend[1]; }
    return b;
  }
  function finalize(P, L, lay, R) {
    const pat = { strokes: [], segs: [], byKey: new Map(), motifs: [], shownHalf: L.mode === 'm' ? (R() < 0.5 ? 0 : 1) : null, cx: 0, cy: 0 };
    P.list.forEach((e, mi) => {
      const H = lay.hands[e.h], u = H.u, mo = { mi, h: e.h, half: e.half, segs: [], strokes: [], decor: [], done: false, x: 0, y: 0 };
      e.inst.strokes.forEach(st => {
        const pts = st.pts.map(p => H.at[p[0] + ',' + p[1]]), n = pts.length;
        const S0 = { pts, corner: st.pts.map(p => !!p[2]), closed: pts[0] === pts[n - 1], bend: st.bend ? [H.mir * st.bend[0] * u, st.bend[1] * u] : null, mo, order: pat.strokes.length, segs: [] };
        S0.shown = pat.shownHalf == null || e.half === pat.shownHalf;
        for (let k = 0; k + 1 < n; k++) {
          const s = { a: pts[k], b: pts[k + 1], key: skey(pts[k], pts[k + 1]), st: S0, mo, bz: bez(S0, k), drawn: false };
          S0.segs.push(s); mo.segs.push(s); pat.segs.push(s); pat.byKey.set(s.key, s);
        }
        mo.strokes.push(S0); pat.strokes.push(S0);
      });
      let sx = 0, sy = 0; mo.segs.forEach(s => { sx += s.a.x + s.b.x; sy += s.a.y + s.b.y; }); mo.x = sx / (2 * mo.segs.length); mo.y = sy / (2 * mo.segs.length);
      const TP = (i, j) => H.T(i, j), A = a => H.mir > 0 ? a : Math.PI - a;
      for (const d of e.inst.decor) {
        if (d[0] === 'dot') { const q = TP(d[1], d[2]); mo.decor.push({ t: 'dot', x: q[0], y: q[1], r: d[3] * u }); }
        else if (d[0] === 'dots') for (let k = 0; k < d[5]; k++) { const f = d[5] > 1 ? k / (d[5] - 1) : 0.5, q = TP(d[1] + (d[3] - d[1]) * f, d[2] + (d[4] - d[2]) * f); mo.decor.push({ t: 'dot', x: q[0], y: q[1], r: 0.075 * u }); }
        else if (d[0] === 'leaf') { const q = TP(d[1], d[2]); mo.decor.push({ t: 'leaf', x: q[0], y: q[1], a: A(d[3]), len: d[4] * u }); }
        else if (d[0] === 'curl') { const q = TP(d[1], d[2]); mo.decor.push({ t: 'curl', x: q[0], y: q[1], a: A(d[3]), r: 0.24 * u, dir: d[4] * H.mir }); }
        else if (d[0] === 'fill') { const st = mo.strokes[d[1]]; if (st && st.closed) mo.decor.push({ t: 'fill', st }); }
        else if (d[0] === 'tip') {
          const st = mo.strokes[d[1]], s = st && st.segs[d[2]];
          if (s) { const f = FING.find(g => g.cx - 0.5 === Math.min(s.a.i, s.b.i)); if (f) mo.decor.push({ t: 'tip', s, H, f }); }
        }
      }
      pat.motifs.push(mo);
    });
    let sx = 0, sy = 0; pat.segs.forEach(s => { sx += s.a.x + s.b.x; sy += s.a.y + s.b.y; });
    pat.cx = sx / (2 * pat.segs.length); pat.cy = sy / (2 * pat.segs.length);
    pat.motifs.forEach(mo => mo.decor.forEach(d => {
      const x = d.x != null ? d.x : mo.x, y = d.y != null ? d.y : mo.y;
      d.delay = Math.hypot(x - pat.cx, y - pat.cy) / 520 * 0.9 + (d.t === 'fill' || d.t === 'tip' ? 0 : 0.12); d.k = 0;
    }));
    return pat;
  }

  /* -------------------------------------------------------------- game state */
  let S;
  const GROW = 0.17, FADE = 0.7, FLASH_IN = 0.15, FLASH_OUT = 0.3, FLASH_GAP = 0.6;
  const flashTotal = L => 2 * (FLASH_IN + L.pv + FLASH_OUT) + FLASH_GAP;
  function start(li) {
    const L = LEVELS[li], lay = layout(!!L.two), pat = buildPattern(L, lay);
    const G = {
      li, L, lay, pat, phase: 'intro', pt: 0, clock: 0, lives: 3, mistakes: 0, hintUsed: false, hintT: 0, score: 0, streak: 0,
      drawn: 0, total: pat.segs.length, drag: null, armed: null, ptr: null, parts: [], pops: [], rings: [], smudges: [], grows: [],
      lifeFx: [-1, -1, -1], seqShow: false, baked: [], idle: 0, sfx: [], won: false, stars: 0, lastOut: -9, decorBaked: false, wNext: 0
    };
    G.decorAll = [].concat(...pat.motifs.map(m => m.decor));
    planWatch(G, false);
    return G;
  }
  /** the stroke-by-stroke application: which stroke is drawn when */
  function planWatch(G, all) {
    const seq = G.L.mode === 's', list = G.pat.strokes.filter(s => all || s.shown);
    const n = list.reduce((a, s) => a + s.segs.length, 0), tSeg = seq ? 0.3 : clamp(2.6 / n, 0.12, 0.26), gap = seq ? 0.5 : 0.2;
    let t = 0; const plan = [];
    list.forEach((st, k) => { if (k) t += gap; plan.push({ st, t0: t, t1: t + st.segs.length * tSeg, baked: 0 }); t += st.segs.length * tSeg; });
    G.watch = { plan, T: t, tSeg };
  }
  const modeTip = L => L.mode === 'm' ? 'mirrorTip' : L.mode === 's' ? 'seqTip' : L.mode === 'f' ? 'flashTip' : L.two ? 'twoTip' : null;
  function update(dt) {
    const G = S.G; G.clock += dt; G.pt += dt;
    fx(G, dt);
    if (G.demo) { demo(G, dt); return; }
    const L = G.L;
    if (G.phase === 'intro') {
      if (G.pt >= 0.8) {
        G.pt = 0; G.phase = L.mode === 'f' ? 'flash' : 'watch';
        if (L.mode === 'f') G.pat.strokes.forEach(st => st.segs.forEach(s => bakeNow(G, { s, a: 1 })));
        const tip = modeTip(L); if (tip) S.toast(S.t(tip), 2200);
      }
    } else if (G.phase === 'watch') {
      const pl = G.watch.plan;
      while (G.wNext < pl.length && G.pt >= pl[G.wNext].t0) { G.wNext++; SND.play('swim'); }
      if (G.pt >= G.watch.T + 0.15) { finishWatch(G); G.phase = 'hold'; G.pt = 0; }
    } else if (G.phase === 'hold') { if (G.pt >= L.pv) { G.phase = 'fade'; G.pt = 0; } }
    else if (G.phase === 'fade') { if (G.pt >= FADE) beginDraw(G); }
    else if (G.phase === 'flash') { if (G.pt >= flashTotal(L)) beginDraw(G); }
    else if (G.phase === 'draw') { G.idle += dt; if (G.hintT > 0) G.hintT = Math.max(0, G.hintT - dt); }
    else if (G.phase === 'bloom') {
      while (G.sfx.length && G.pt >= G.sfx[0][0]) SND.play(G.sfx.shift()[1]);
      growDecor(G, G.pt);
      if (!G.won && G.pt >= 1.9) { G.won = true; S.win(G.score, G.stars); }
    }
  }
  function beginDraw(G) {
    G.phase = 'draw'; G.pt = 0; G.baked = []; G.inkFor = null; G.idle = 0;
    S.toast(S.t('yourTurn'), 1600); SND.play('check');
  }
  function growDecor(G, t) {
    let all = true;
    for (const d of G.decorAll) { d.k = clamp((t - d.delay) / 0.38, 0, 1); if (d.k < 1) all = false; }
    if (all && !G.decorBaked) { G.decorBaked = true; G.decorAll.forEach(d => bakeNow(G, { d })); }
  }
  function fx(G, dt) {
    let w = 0;
    for (const p of G.parts) { p.t += dt; if (p.t >= p.life) continue; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.vx *= 1 - dt * 1.5; G.parts[w++] = p; }
    G.parts.length = w;
    for (const k of ['pops', 'rings', 'smudges']) { const a = G[k], life = k === 'pops' ? 0.9 : k === 'rings' ? 0.55 : 1.4; w = 0; for (const p of a) { p.t += dt; if (p.t < (p.life || life)) a[w++] = p; } a.length = w; }
    w = 0;
    for (const g of G.grows) { g.t += dt; if (g.t >= GROW) bakeNow(G, { s: g.s, a: 1 }); else G.grows[w++] = g; }
    G.grows.length = w;
    for (let k = 0; k < 3; k++) if (G.lifeFx[k] >= 0) G.lifeFx[k] += dt;
  }
  function burst(G, x, y, n, col, sp, kind) {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * TAU, v = (0.3 + Math.random() * 0.7) * sp;
      G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * 0.25, g: kind === 'star' ? 40 : 260, t: 0, life: 0.5 + Math.random() * 0.5, r: 1.6 + Math.random() * 2.4, col, kind });
    }
  }

  /* ------------------------------------------------------------ drawing rules */
  const aligned = (a, b) => a.h === b.h && a !== b && (a.i === b.i || a.j === b.j || Math.abs(a.i - b.i) === Math.abs(a.j - b.j));
  function curOrder(G) { for (const st of G.pat.strokes) for (const s of st.segs) if (!s.drawn) return st.order; return 1e9; }
  /** draws the straight run of segments from one dot to another; returns the dot reached, or null if a mistake ended it */
  function stepTo(G, from, to) {
    const di = Math.sign(to.i - from.i), dj = Math.sign(to.j - from.j), n = Math.max(Math.abs(to.i - from.i), Math.abs(to.j - from.j)), H = G.lay.hands[from.h];
    let cur = from;
    for (let k = 1; k <= n; k++) {
      const nx = H.at[(from.i + di * k) + ',' + (from.j + dj * k)];
      if (!nx || !segOK(G.lay, cur, nx)) { outside(G); return cur; }
      const s = G.pat.byKey.get(skey(cur, nx));
      if (!s) { mistake(G, cur, nx, false); return null; }
      if (!s.drawn) {
        if (G.L.mode === 's' && s.st.order > curOrder(G)) { mistake(G, cur, nx, true); return null; }
        good(G, s, cur);
        if (G.phase !== 'draw') return null;
      }
      cur = nx;
    }
    return cur;
  }
  function good(G, s, from) {
    s.drawn = true; G.drawn++; G.streak++; G.idle = 0;
    const pts = G.streak >= 5 ? 15 : 10; G.score += pts;
    const rev = from !== s.a, end = rev ? s.a : s.b;
    G.grows.push({ s, rev, t: 0 });
    G.pops.push({ x: (s.a.x + s.b.x) / 2, y: (s.a.y + s.b.y) / 2 - 16, s: '+' + S.num(pts), t: 0 });
    G.rings.push({ x: end.x, y: end.y, t: 0, r: 22 });
    burst(G, end.x, end.y, 5, '#3A1C10', 70, 'dot'); burst(G, end.x, end.y, 2, '#FFD36A', 90, 'star');
    SND.play('bead');
    if (!s.mo.done && s.mo.segs.every(q => q.drawn)) {
      s.mo.done = true; SND.play('token');
      G.rings.push({ x: s.mo.x, y: s.mo.y, t: 0, r: 70, life: 0.8 }); burst(G, s.mo.x, s.mo.y, 10, '#FFD36A', 160, 'star');
    }
    if (G.drawn >= G.total) bloom(G);
  }
  function mistake(G, a, b, order) {
    G.lives--; G.mistakes++; G.streak = 0; G.drag = null; G.armed = null; G.idle = 0;
    G.lifeFx[G.lives] = 0;
    G.smudges.push({ a, b, t: 0, life: 1.4, j: Math.random() * 10 });
    burst(G, (a.x + b.x) / 2, (a.y + b.y) / 2, 7, '#F2A65A', 90, 'dot');
    SND.play('thud'); S.addShake(0.14);
    if (G.L.mode === 's') G.seqShow = true;
    if (G.lives <= 0) { G.phase = 'lost'; G.pt = 0; S.lose(S.t('overMsg')); return; }
    const o = S.t('oops'); S.toast(order ? S.t('order') : o[(G.mistakes - 1) % o.length], 1400);
  }
  function outside(G) { if (G.clock - G.lastOut > 2.5) { G.lastOut = G.clock; S.toast(S.t('outside'), 1100); SND.play('clack'); } }
  function bloom(G) {
    G.phase = 'bloom'; G.pt = 0; G.drag = null; G.armed = null;
    const base = G.mistakes === 0 ? 3 : G.mistakes === 1 ? 2 : 1;
    G.stars = G.hintUsed ? Math.min(2, base) : base;
    G.score += 100 + G.lives * 50 + (G.hintUsed ? 0 : 100);
    S.hitStop(0.07); S.addShake(0.2);
    G.sfx = [[0.05, 'combo'], [0.3, 'bead'], [0.38, 'bead'], [0.46, 'bead'], [0.54, 'bead'], [0.62, 'bead'], [0.7, 'bead'], [0.95, 'shield']];
    for (const n of G.pat.segs) if (Math.random() < 0.5) burst(G, n.b.x, n.b.y, 1, '#FFD36A', 120, 'star');
    burst(G, G.pat.cx, G.pat.cy, 18, '#FFE08A', 260, 'star');
    S.toast(S.t('bloom'), 1500);
  }
  function useHint(G) {
    if (G.phase !== 'draw' || G.hintT > 0 || G.done) return;
    G.hintT = 1.15; G.drag = null; G.armed = null; SND.play('shield');
    if (!G.hintUsed) { G.hintUsed = true; S.toast(S.t('hintUsed'), 1900); }
  }

  /* ------------------------------------------------------------------ demo */
  // behind the menu an invisible artist applies a pattern, it blooms, fades, and the next one begins
  const DEMO = [7, 12, 11, 13, 5, 15, 9];
  function demo(G, dt) {
    if (!G.dm) { G.dm = { k: 0, ph: 'w', t: 0 }; demoPattern(G); }
    const D = G.dm; D.t += dt;
    if (D.ph === 'w' && D.t >= G.watch.T + 0.5) { finishWatch(G); D.ph = 'b'; D.t = 0; }
    else if (D.ph === 'b') { growDecor(G, D.t); if (D.t >= 3.4) { D.ph = 'o'; D.t = 0; } }
    else if (D.ph === 'o' && D.t >= 0.9) { D.k++; D.ph = 'w'; D.t = 0; demoPattern(G); }
  }
  function demoPattern(G) {
    const L = LEVELS[DEMO[G.dm.k % DEMO.length]];
    G.pat = buildPattern(L, G.lay); G.L = L; G.total = G.pat.segs.length;
    G.decorAll = [].concat(...G.pat.motifs.map(m => m.decor)); G.decorBaked = false; G.baked = []; G.inkFor = null;
    planWatch(G, true);
  }

  /* ----------------------------------------------------------------- input */
  const cv = document.getElementById('board');
  function nearest(G, x, y, r) {
    let best = null, bd = Infinity; const lim = r * G.lay.u * r * G.lay.u;
    for (const n of G.lay.nodes) { const d = (n.x - x) * (n.x - x) + (n.y - y) * (n.y - y); if (d < bd) { bd = d; best = n; } }
    return bd <= lim ? best : null;
  }
  const inHint = p => p.x >= HINT.x && p.x <= HINT.x + HINT.w && p.y >= HINT.y && p.y <= HINT.y + HINT.h;
  const canDraw = G => S.state === 'play' && G && !G.demo && G.phase === 'draw' && !G.done;
  cv.addEventListener('pointerdown', e => {
    const G = S.G; if (S.state !== 'play' || !G || G.demo) return;
    const p = S.toBoard(e);
    if (inHint(p)) { useHint(G); return; }
    if (!canDraw(G)) return;
    G.ptr = { x: p.x, y: p.y }; G.idle = 0;
    const n = nearest(G, p.x, p.y, SNAP);
    if (!n) { G.armed = null; return; }
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
    if (G.armed && G.armed !== n && aligned(G.armed, n)) { // tap, then tap: the second dot finishes the line
      const r = stepTo(G, G.armed, n); G.armed = null;
      if (r && canDraw(G)) G.drag = { node: r, id: e.pointerId, moved: false };
      return;
    }
    const wasArmed = G.armed === n; G.armed = null;
    G.drag = { node: n, id: e.pointerId, moved: false, wasArmed };
  });
  cv.addEventListener('pointermove', e => {
    const G = S.G; if (!G || !G.drag || G.drag.id !== e.pointerId || !canDraw(G)) return;
    const p = S.toBoard(e), cur = G.drag.node; G.ptr = { x: p.x, y: p.y };
    const n = nearest(G, p.x, p.y, PASS);
    if (n && n !== cur && aligned(cur, n)) {
      const r = stepTo(G, cur, n);
      if (!r || !G.drag) { G.drag = null; return; }
      if (r !== cur) { G.drag.node = r; G.drag.moved = true; }
    }
  });
  function release(e) {
    const G = S.G; if (!G || !G.drag || G.drag.id !== e.pointerId) return;
    const d = G.drag; G.drag = null;
    if (!canDraw(G) || e.type === 'pointercancel') return;
    const p = S.toBoard(e), n = nearest(G, p.x, p.y, SNAP);
    if (n && n !== d.node && aligned(d.node, n)) { stepTo(G, d.node, n); return; } // a generous release near the next dot
    if (!d.moved && !d.wasArmed && (!n || n === d.node)) G.armed = d.node;    // a tap arms the dot for tap-tap drawing
  }
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  addEventListener('keydown', e => { if (S.state === 'play' && S.G && e.code === 'KeyH') useHint(S.G); });

  /* ---------------------------------------------------------------- layers */
  // static: mat, props, hands and dots (per layout); ink: settled henna (the preview while watching, the
  // player's lines while drawing). Both are rendered at the screen's resolution, capped for memory.
  let LS = 1, inkOwner = null, inkLS = 0, statKey = '';
  const stat = document.createElement('canvas'), ink = document.createElement('canvas');
  function sizeLayer(cn) {
    const w = Math.round(1280 * LS), h = Math.round(720 * LS);
    if (cn.width !== w || cn.height !== h) { cn.width = w; cn.height = h; }
    const c = cn.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(LS, 0, 0, LS, 0, 0); return c;
  }
  function ensureLayers(G) {
    const key = G.lay.key + '|' + LS + '|' + ART.n;
    if (statKey !== key) { statKey = key; drawStatic(sizeLayer(stat), G.lay); }
    if (inkOwner !== G || inkLS !== LS || G.inkFor !== 'ok') {
      inkOwner = G; inkLS = LS; G.inkFor = 'ok';
      const c = sizeLayer(ink); for (const it of G.baked) drawBaked(c, G, it);
    }
  }
  function bakeNow(G, it) { G.baked.push(it); if (inkOwner === G && inkLS === LS && G.inkFor === 'ok') drawBaked(ink.getContext('2d'), G, it); }
  function drawBaked(c, G, it) { if (it.s) paste(c, it.s.bz, 0, 1, W(G), 1); else drawDecor(c, it.d, 1); }
  const W = G => G.lay.u * 0.21;

  /* ------------------------------------------------------------ henna paste */
  const TP = { x: 0, y: 0 }, TD = { x: 0, y: 0 }, PX = new Float32Array(16), PY = new Float32Array(16), NX = new Float32Array(16), NY = new Float32Array(16), HW = new Float32Array(16);
  /** outline of a stretch t0..t1 of a segment: thicker in the middle, with round ends */
  function shape(c, b, t0, t1, w) {
    const n = 10;
    for (let k = 0; k <= n; k++) {
      const t = t0 + (t1 - t0) * k / n; bzPt(b, t, TP); bzDir(b, t, TD);
      const l = Math.hypot(TD.x, TD.y) || 1, hw = w * (0.76 + 0.24 * Math.sin(Math.PI * t)) / 2;
      PX[k] = TP.x; PY[k] = TP.y; HW[k] = hw; NX[k] = -TD.y / l * hw; NY[k] = TD.x / l * hw;
    }
    c.beginPath(); c.moveTo(PX[0] + NX[0], PY[0] + NY[0]);
    for (let k = 1; k <= n; k++) c.lineTo(PX[k] + NX[k], PY[k] + NY[k]);
    const aE = Math.atan2(NY[n], NX[n]); c.arc(PX[n], PY[n], HW[n], aE, aE - Math.PI, true);
    for (let k = n; k >= 0; k--) c.lineTo(PX[k] - NX[k], PY[k] - NY[k]);
    const aS = Math.atan2(NY[0], NX[0]); c.arc(PX[0], PY[0], HW[0], aS + Math.PI, aS, true);
    c.closePath();
  }
  /** fresh Sudanese henna: a reddish stain rim, the near-black paste, and a soft shine on the raised line */
  function paste(c, b, t0, t1, w, a) {
    if (t1 - t0 < 0.003) return;
    c.globalAlpha = a * 0.5; c.fillStyle = '#7A3418'; shape(c, b, t0, t1, w * 1.34); c.fill();
    c.globalAlpha = a; c.fillStyle = '#24100A'; shape(c, b, t0, t1, w); c.fill();
    const m = 5, s = (NX[m] * -0.6 + NY[m] * -0.8) > 0 ? 0.42 : -0.42;
    c.globalAlpha = a * 0.32; c.strokeStyle = '#FFE4C4'; c.lineWidth = Math.max(1, w * 0.17); c.lineCap = 'round';
    c.beginPath(); for (let k = 1; k < 10; k++) { const x = PX[k] + NX[k] * s, y = PY[k] + NY[k] * s; if (k === 1) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
    c.globalAlpha = 1;
  }
  function ghost(c, b, w, a) { c.globalAlpha = a; c.fillStyle = 'rgba(48,20,10,.55)'; shape(c, b, 0, 1, w * 0.9); c.fill(); c.globalAlpha = 1; }
  function smudge(c, m, w) { // a wrong line: a light orange smear that spreads a little and fades
    const k = m.t / m.life, a = (1 - k) * Math.min(1, k / 0.08), dx = m.b.x - m.a.x, dy = m.b.y - m.a.y;
    c.globalAlpha = a * 0.75; c.strokeStyle = '#F4A55C'; c.lineCap = 'round'; c.lineWidth = w * (1.45 + k * 0.7);
    c.beginPath(); c.moveTo(m.a.x, m.a.y); c.lineTo(m.b.x, m.b.y); c.stroke();
    c.globalAlpha = a * 0.45; c.fillStyle = '#F8C890';
    for (let q = 0; q < 4; q++) { const f = (q + 0.5) / 4, j = Math.sin(m.j + q * 2.1); c.beginPath(); c.arc(m.a.x + dx * f - dy * 0.08 * j, m.a.y + dy * f + dx * 0.08 * j, w * (0.75 + 0.35 * Math.abs(j)) * (1 + k * 0.8), 0, TAU); c.fill(); }
    c.globalAlpha = 1;
  }
  /** bloom decorations: dots, leaves, curls, washes inside closed shapes and dipped fingertips */
  function drawDecor(c, d, k) {
    const s = eBack(k); if (s <= 0.001) return;
    c.fillStyle = '#24100A';
    if (d.t === 'dot') { c.beginPath(); c.arc(d.x, d.y, d.r * s, 0, TAU); c.fill(); if (d.r > 6) { c.fillStyle = 'rgba(255,228,196,.3)'; c.beginPath(); c.arc(d.x - d.r * 0.3, d.y - d.r * 0.35, d.r * 0.3 * s, 0, TAU); c.fill(); } }
    else if (d.t === 'leaf') {
      c.save(); c.translate(d.x, d.y); c.rotate(d.a); c.scale(s, s); const L = d.len;
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.45, -L * 0.36, L, 0); c.quadraticCurveTo(L * 0.45, L * 0.36, 0, 0); c.fill();
      c.strokeStyle = 'rgba(255,226,190,.45)'; c.lineWidth = Math.max(1, L * 0.06); c.beginPath(); c.moveTo(L * 0.18, 0); c.lineTo(L * 0.78, 0); c.stroke(); c.restore();
    } else if (d.t === 'curl') {
      c.save(); c.translate(d.x, d.y); c.rotate(d.a); c.scale(s, s * d.dir); c.strokeStyle = '#24100A'; c.lineWidth = Math.max(2, d.r * 0.42); c.lineCap = 'round';
      c.beginPath(); for (let q = 0; q <= 14; q++) { const f = q / 14, an = -Math.PI / 2 + f * 4.4, r = d.r * (1 - f * 0.72), x = r * Math.cos(an) + d.r * 0.2, y = r * Math.sin(an) + d.r; if (q) c.lineTo(x, y); else c.moveTo(0, 0); } c.stroke(); c.restore();
    } else if (d.t === 'fill') {
      const sg = d.st.segs; c.globalAlpha = 0.26 * Math.min(1, k * 1.4); c.fillStyle = '#5A2414';
      c.beginPath(); c.moveTo(sg[0].bz[0], sg[0].bz[1]); for (const q of sg) c.bezierCurveTo(q.bz[2], q.bz[3], q.bz[4], q.bz[5], q.bz[6], q.bz[7]); c.closePath(); c.fill(); c.globalAlpha = 1;
    } else if (d.t === 'tip') { // the dipped fingertip of Sudanese henna, above the cap line
      const b = d.s.bz, H = d.H, u = H.u, sg = b[0] < b[6] ? -1 : 1, far = 0.45 * u, yt = H.T(0, d.f.ty - 1.05)[1];
      c.save(); c.clip(H.path); c.globalAlpha = Math.min(1, k * 1.3);
      c.beginPath(); c.moveTo(b[0] + sg * far, b[1]); c.lineTo(b[0], b[1]); c.bezierCurveTo(b[2], b[3], b[4], b[5], b[6], b[7]);
      c.lineTo(b[6] - sg * far, b[7]); c.lineTo(b[6] - sg * far, yt); c.lineTo(b[0] + sg * far, yt); c.closePath(); c.fill();
      c.restore();
    }
  }

  /* ------------------------------------------------------- the woven mat and props */
  const ART = { n: 0 };
  const PROPS = { one: { mab: [140, 600, 1], bowl: [905, 622], jas: [[92, 165, 1, 0.3], [168, 222, 0.85, 1.4], [872, 205, 0.9, 2.2], [962, 262, 1, 0.8], [992, 560, 0.8, 1.9]] },
    two: { mab: [112, 318, 0.86], bowl: [928, 300], jas: [[518, 116, 0.95, 0.4], [474, 172, 0.8, 1.7], [562, 176, 0.8, 2.6], [518, 660, 0.9, 1.1]] } };
  function weaveTile() {
    const t = document.createElement('canvas'), z = Math.max(1, Math.round(48 * LS)); t.width = t.height = z; const c = t.getContext('2d'); c.scale(z / 48, z / 48);
    c.fillStyle = '#C9A15C'; c.fillRect(0, 0, 48, 48);
    const strip = (x, y, w, h, hor) => {
      const g = hor ? c.createLinearGradient(0, y, 0, y + h) : c.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, '#F2D79A'); g.addColorStop(0.5, '#E6C47E'); g.addColorStop(1, '#C99E58');
      c.fillStyle = g; rr(c, x + 0.6, y + 0.6, w - 1.2, h - 1.2, 3); c.fill();
      c.strokeStyle = 'rgba(150,100,40,.25)'; c.lineWidth = 0.8; c.beginPath();
      if (hor) { c.moveTo(x + 3, y + h * 0.5); c.lineTo(x + w - 3, y + h * 0.5); } else { c.moveTo(x + w * 0.5, y + 3); c.lineTo(x + w * 0.5, y + h - 3); } c.stroke();
    };
    for (const [x, y, hor] of [[0, 0, 1], [24, 0, 0], [0, 24, 0], [24, 24, 1]]) for (let k = 0; k < 2; k++) hor ? strip(x, y + k * 12, 24, 12, 1) : strip(x + k * 12, y, 12, 24, 0);
    return t;
  }
  function drawMat(c) {
    const tile = weaveTile();
    for (let y = 0; y < 720; y += 48) for (let x = 0; x < 1280; x += 48) c.drawImage(tile, x, y, 48, 48);
    const R = rng(5);
    for (let k = 0; k < 70; k++) { c.fillStyle = R() < 0.5 ? 'rgba(255,240,200,.07)' : 'rgba(120,70,20,.06)'; c.beginPath(); c.ellipse(R() * 1280, R() * 720, 40 + R() * 90, 20 + R() * 40, R() * 3, 0, TAU); c.fill(); }
    // dyed rows of the mat, then the border band of a Sudanese birish
    for (const [y, col] of [[44, 'rgba(176,44,34,.32)'], [68, 'rgba(70,40,96,.26)'], [628, 'rgba(70,40,96,.26)'], [652, 'rgba(176,44,34,.32)']]) { c.fillStyle = col; c.fillRect(0, y, 1280, 24); }
    for (const [x, col] of [[44, 'rgba(176,44,34,.32)'], [68, 'rgba(70,40,96,.26)']]) { c.fillStyle = col; c.fillRect(x, 92, 24, 536); }
    const edge = len => { // red strip, black teeth with red diamonds, green strip
      c.fillStyle = '#A8302A'; c.fillRect(0, 0, len, 9); c.fillStyle = '#2E6B44'; c.fillRect(0, 31, len, 4);
      for (let x = 0; x < len; x += 24) {
        c.fillStyle = '#2B1A12'; c.beginPath(); c.moveTo(x, 9); c.lineTo(x + 12, 29); c.lineTo(x + 24, 9); c.fill();
        c.fillStyle = '#C8402F'; c.beginPath(); c.moveTo(x + 12, 12); c.lineTo(x + 16, 19); c.lineTo(x + 12, 26); c.lineTo(x + 8, 19); c.fill();
      }
    };
    edge(1280);
    c.save(); c.translate(1280, 720); c.rotate(Math.PI); edge(1280); c.restore();
    c.save(); c.translate(0, 720); c.rotate(-Math.PI / 2); edge(720); c.restore();
    c.save(); c.translate(1280, 0); c.rotate(Math.PI / 2); edge(720); c.restore();
    const v = c.createRadialGradient(640, 360, 260, 640, 360, 820); v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(60,30,10,.32)'); c.fillStyle = v; c.fillRect(0, 0, 1280, 720);
  }
  function drawMabkhar(c, x, y, k) { // a Sudanese clay incense burner: flared foot, painted bowl, glowing coals
    if (S.IMG.henna_mabkhar) { c.drawImage(S.IMG.henna_mabkhar, x - 60 * k, y - 120 * k, 120 * k, 124 * k); return; }
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = 'rgba(60,30,10,.3)'; c.beginPath(); c.ellipse(4, 3, 50, 10, 0, 0, TAU); c.fill();
    c.lineWidth = 2.5; c.strokeStyle = '#4A2412'; c.lineJoin = 'round';
    let g = c.createLinearGradient(-36, 0, 36, 0); g.addColorStop(0, '#C76A3A'); g.addColorStop(1, '#86391B');
    c.fillStyle = g; c.beginPath(); c.moveTo(-36, 0); c.quadraticCurveTo(-30, -14, -13, -30); c.lineTo(13, -30); c.quadraticCurveTo(30, -14, 36, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#F3E3C3'; for (let q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(q * 12 - 5, -4); c.lineTo(q * 12, -13); c.lineTo(q * 12 + 5, -4); c.fill(); }
    c.fillStyle = '#9C4724'; rr(c, -12, -46, 24, 18, 5); c.fill(); c.stroke();
    g = c.createLinearGradient(-48, 0, 48, 0); g.addColorStop(0, '#D87E4C'); g.addColorStop(1, '#9B4522');
    c.fillStyle = g; c.beginPath(); c.moveTo(-49, -68); c.quadraticCurveTo(-45, -37, 0, -39); c.quadraticCurveTo(45, -37, 49, -68); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#F3E3C3'; c.lineWidth = 2.4; c.beginPath(); for (let q = 0; q <= 10; q++) { const px = -40 + q * 8, py = -58 + (q % 2 ? 6 : 0); q ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    c.fillStyle = '#F2C230'; for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(-28 + q * 14, -46, 2.2, 0, TAU); c.fill(); }
    c.fillStyle = '#8A3D1E'; c.strokeStyle = '#4A2412'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, -68, 51, 11, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#3A1A10'; c.beginPath(); c.ellipse(0, -68, 42, 7, 0, 0, TAU); c.fill();
    for (const [px, r, col] of [[-24, 5, '#E0592A'], [-10, 6, '#FF8A3D'], [6, 5, '#C9401F'], [20, 6, '#FF9F4A'], [32, 4, '#E0592A'], [-2, 3, '#FFD27A']]) { c.fillStyle = col; c.beginPath(); c.ellipse(px, -69, r, r * 0.55, 0, 0, TAU); c.fill(); }
    c.restore();
  }
  function drawBowl(c, x, y) { // a small wooden bowl of green henna paste with a mixing stick
    if (S.IMG.henna_bowl) { c.drawImage(S.IMG.henna_bowl, x - 80, y - 70, 160, 100); return; }
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(60,30,10,.3)'; c.beginPath(); c.ellipse(6, 26, 60, 11, 0, 0, TAU); c.fill();
    c.lineWidth = 2.5; c.strokeStyle = '#3E2210';
    const g = c.createLinearGradient(-56, 0, 56, 0); g.addColorStop(0, '#B07444'); g.addColorStop(1, '#6A3A1A');
    c.fillStyle = g; c.beginPath(); c.moveTo(-57, -10); c.quadraticCurveTo(-52, 30, 0, 30); c.quadraticCurveTo(52, 30, 57, -10); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,230,190,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-44, 6); c.quadraticCurveTo(0, 22, 44, 6); c.stroke();
    c.fillStyle = '#C08A55'; c.strokeStyle = '#3E2210'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, -10, 58, 14, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#5B6828'; c.beginPath(); c.ellipse(0, -9, 49, 10, 0, 0, TAU); c.fill();
    c.strokeStyle = '#7D8C3C'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(-6, -10, 26, 5, 0.1, 0.4, 4.6); c.stroke();
    c.strokeStyle = '#3E2210'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, -10); c.lineTo(70, -52); c.stroke();
    c.strokeStyle = '#C9935A'; c.lineWidth = 4; c.beginPath(); c.moveTo(14, -10); c.lineTo(70, -52); c.stroke();
    c.restore();
  }
  function drawJasmine(c, x, y, s, rot) { // a jasmine blossom with two leaves
    if (S.IMG.henna_jasmine) { c.save(); c.translate(x, y); c.rotate(rot); c.drawImage(S.IMG.henna_jasmine, -30 * s, -30 * s, 60 * s, 60 * s); c.restore(); return; }
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.fillStyle = '#4E8A3A'; c.strokeStyle = '#2E5422'; c.lineWidth = 1.5;
    for (const a of [0.5, 2.4]) { c.save(); c.rotate(a); c.beginPath(); c.moveTo(8, 0); c.quadraticCurveTo(20, -8, 32, 0); c.quadraticCurveTo(20, 8, 8, 0); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = 'rgba(80,50,20,.22)'; c.beginPath(); c.arc(2, 3, 17, 0, TAU); c.fill();
    for (let q = 0; q < 5; q++) { c.save(); c.rotate(q * TAU / 5); c.fillStyle = '#FFFDF6'; c.strokeStyle = 'rgba(150,120,90,.55)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, -9.5, 6.4, 10, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = '#F2C94C'; c.beginPath(); c.arc(0, 0, 3.6, 0, TAU); c.fill();
    c.restore();
  }

  /* --------------------------------------------------------- hand, sleeve, dots */
  function drawHand(c, H) {
    const u = H.u, T = H.T, P = H.path;
    c.save(); c.shadowColor = 'rgba(70,35,12,.4)'; c.shadowBlur = 16 * LS; c.shadowOffsetX = 5 * LS; c.shadowOffsetY = 9 * LS; c.fillStyle = '#C98B5A'; c.fill(P); c.restore();
    const o = T(-0.4, 0.4), g = c.createRadialGradient(o[0], o[1], u * 0.5, o[0], o[1], u * 8.5);
    g.addColorStop(0, '#F0C79A'); g.addColorStop(0.55, '#E2A877'); g.addColorStop(1, '#C88552');
    c.fillStyle = g; c.fill(P);
    c.save(); c.clip(P);
    c.strokeStyle = 'rgba(140,72,36,.2)'; c.lineWidth = u * 0.6; c.stroke(P);
    c.strokeStyle = 'rgba(140,72,36,.16)'; c.lineWidth = u * 0.24; c.stroke(P);
    const ell = (x, y, rx, ry, col) => { const q = T(x, y); c.fillStyle = col; c.beginPath(); c.ellipse(q[0], q[1], rx * u, ry * u, 0, 0, TAU); c.fill(); };
    for (const f of FING) ell(f.cx, f.ty + 0.1, 0.5, 0.42, 'rgba(255,234,208,.3)');
    ell(6, -0.45, 0.5, 0.45, 'rgba(255,234,208,.26)'); ell(2.9, 2.0, 1.5, 1.15, 'rgba(255,228,198,.2)'); ell(-3.4, 1.8, 1.0, 1.6, 'rgba(255,228,198,.14)');
    c.strokeStyle = 'rgba(128,66,34,.24)'; c.lineWidth = Math.max(1.4, u * 0.04); c.lineCap = 'round';
    const cur = (pts) => { c.beginPath(); const a = T(pts[0], pts[1]); c.moveTo(a[0], a[1]); const b1 = T(pts[2], pts[3]), b2 = T(pts[4], pts[5]), b3 = T(pts[6], pts[7]); c.bezierCurveTo(b1[0], b1[1], b2[0], b2[1], b3[0], b3[1]); c.stroke(); };
    cur([-4.6, -1.55, -2.6, -1.05, 0.2, -1.55, 2.75, -2.95]); cur([3.55, -0.85, 1.55, 0.2, 1.05, 2.4, 1.55, 4.35]);
    for (const f of FING) for (const y of [-3.72, -5.45, -6.5]) if (y > f.ty + 0.2) cur([f.cx - 0.42, y, f.cx - 0.15, y + 0.1, f.cx + 0.15, y + 0.1, f.cx + 0.42, y]);
    c.restore();
    c.strokeStyle = '#6E3A1C'; c.lineWidth = 3; c.lineJoin = 'round'; c.stroke(P);
  }
  function drawSleeve(c, H) { // the edge of the bride's toob over the wrist, with a gold hem
    const T = H.T, u = H.u, pt = (x, y) => T(x, y);
    const hem = p => { const a = pt(-4.95, 5.8); p.moveTo(a[0], a[1]); for (const q of [[-3.6, 5.5, -2.2, 5.98, -0.8, 5.72], [0.6, 5.48, 2.1, 5.98, 3.95, 5.66]]) { const b1 = pt(q[0], q[1]), b2 = pt(q[2], q[3]), b3 = pt(q[4], q[5]); p.bezierCurveTo(b1[0], b1[1], b2[0], b2[1], b3[0], b3[1]); } };
    c.save();
    c.beginPath(); hem(c); let q = pt(4.3, 8.6); c.lineTo(q[0], q[1]); q = pt(-5.3, 8.6); c.lineTo(q[0], q[1]); c.closePath();
    c.shadowColor = 'rgba(60,20,20,.35)'; c.shadowBlur = 10 * LS; c.shadowOffsetY = -2 * LS;
    const y0 = pt(0, 5.5)[1], g = c.createLinearGradient(0, y0, 0, y0 + 2.6 * u); g.addColorStop(0, '#C94A6B'); g.addColorStop(1, '#8A2645');
    c.fillStyle = g; c.fill(); c.shadowColor = 'transparent'; c.clip();
    c.fillStyle = 'rgba(255,236,240,.28)'; for (let j = 0; j < 4; j++) for (let i = -10; i <= 10; i++) { const p = pt(i * 0.5 + (j % 2) * 0.25, 6.15 + j * 0.42); c.beginPath(); c.arc(p[0], p[1], 1.6, 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(80,14,34,.35)'; c.lineWidth = 2; for (const x of [-3.2, -0.6, 2.2]) { const a = pt(x, 5.9), b = pt(x + 0.3, 7.4), d = pt(x - 0.1, 8.4); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(b[0], b[1], d[0], d[1]); c.stroke(); }
    c.restore();
    c.lineCap = 'round'; c.strokeStyle = '#E2B33C'; c.lineWidth = 0.17 * u; c.beginPath(); hem(c); c.stroke();
    c.strokeStyle = '#7A1E38'; c.lineWidth = 1.6; c.beginPath(); hem(c); c.stroke();
  }
  function drawDots(c, H) {
    const r = H.u * 0.12;
    for (const n of H.nodes) {
      c.fillStyle = 'rgba(90,44,18,.22)'; c.beginPath(); c.arc(n.x + 0.8, n.y + 1.2, r + 1.4, 0, TAU); c.fill();
      c.fillStyle = '#FFF7E8'; c.beginPath(); c.arc(n.x, n.y, r, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(98,52,24,.85)'; c.lineWidth = 1.7; c.stroke();
    }
  }
  function drawStatic(c, lay) {
    if (S.IMG.henna_bg) c.drawImage(S.IMG.henna_bg, 0, 0, 1280, 720); else drawMat(c);
    const P = PROPS[lay.key];
    for (const j of P.jas) drawJasmine(c, j[0], j[1], j[2], j[3]);
    drawBowl(c, P.bowl[0], P.bowl[1]);
    drawMabkhar(c, P.mab[0], P.mab[1], P.mab[2]);
    for (const H of lay.hands) { drawHand(c, H); drawSleeve(c, H); drawDots(c, H); }
  }

  /* ------------------------------------------------------------------ draw */
  const watching = G => G.demo ? !!G.dm && G.dm.ph === 'w' : G.phase === 'watch';
  function flashA(G) {
    const L = G.L, one = FLASH_IN + L.pv + FLASH_OUT; let t = G.pt;
    if (t > one) { t -= one + FLASH_GAP; if (t < 0) return 0; }
    return t < FLASH_IN ? t / FLASH_IN : t < FLASH_IN + L.pv ? 1 : Math.max(0, 1 - (t - FLASH_IN - L.pv) / FLASH_OUT);
  }
  function draw(c) {
    const G = S.G, t = S.time, w = W(G), ph = G.phase, L = G.L;
    ensureLayers(G);
    c.drawImage(stat, 0, 0, 1280, 720);
    smoke(c, G, t);
    if (!G.demo && L.mode === 'm' && ph !== 'intro') mirrorAxis(c, G, t);
    let a = 1;
    if (G.demo) a = G.dm && G.dm.ph === 'o' ? Math.max(0, 1 - G.dm.t / 0.9) : 1;
    else if (ph === 'fade') a = 1 - eInOut(G.pt / FADE);
    else if (ph === 'flash') a = flashA(G);
    else if (ph === 'intro') a = 0;
    if (a > 0.003) { c.globalAlpha = a; c.drawImage(ink, 0, 0, 1280, 720); c.globalAlpha = 1; }
    if (watching(G)) drawWatch(c, G, G.demo ? G.dm.t : G.pt, w);
    for (const g of G.grows) { const k = eOut(g.t / GROW); if (g.rev) paste(c, g.s.bz, 1 - k, 1, w, 1); else paste(c, g.s.bz, 0, k, w, 1); }
    for (const m of G.smudges) smudge(c, m, w);
    if (!G.decorBaked && (ph === 'bloom' || (G.demo && G.dm && G.dm.ph !== 'w'))) { c.globalAlpha = a; for (const d of G.decorAll) if (d.k > 0) drawDecor(c, d, d.k); c.globalAlpha = 1; }
    let ga = 0;
    if (ph === 'draw' && G.hintT > 0) ga = Math.min(1, (1.15 - G.hintT) / 0.15, G.hintT / 0.3);
    if (ph === 'lost') ga = Math.min(1, G.pt / 0.5) * 0.85;
    if (ga > 0) for (const s of G.pat.segs) if (!s.drawn) ghost(c, s.bz, w, ga);
    if (L.mode === 's' && !G.demo) badges(c, G, t);
    if (ph === 'intro') shimmer(c, G);
    if (ph === 'draw') selection(c, G, t, w);
    if (L.tut && ph === 'draw' && (G.drawn < 2 || G.idle > 6)) tutorial(c, G, t);
    if (ph === 'bloom') {
      const k = clamp(G.pt / 1.8, 0, 1), r = 120 + 260 * eOut(k), g = c.createRadialGradient(G.pat.cx, G.pat.cy, 10, G.pat.cx, G.pat.cy, r);
      g.addColorStop(0, 'rgba(255,226,140,' + (0.32 * (1 - k)) + ')'); g.addColorStop(1, 'rgba(255,226,140,0)'); c.fillStyle = g; c.fillRect(G.pat.cx - r, G.pat.cy - r, r * 2, r * 2);
    }
    effects(c, G, t);
    drawPanel(c, G, t);
  }
  function drawWatch(c, G, wt, w) {
    const pl = G.watch.plan, ts = G.watch.tSeg; let x = null, y = 0, press = 0;
    for (let q = 0; q < pl.length; q++) {
      const e = pl[q];
      if (wt < e.t0) { // the cone hops to the start of the next stroke
        const pv = pl[q - 1], b = e.st.pts[0], z = pv.st.pts[pv.st.pts.length - 1], f = eInOut((wt - pv.t1) / Math.max(0.01, e.t0 - pv.t1));
        x = z.x + (b.x - z.x) * f; y = z.y + (b.y - z.y) * f - Math.sin(Math.PI * f) * 26; break;
      }
      const p = Math.min(e.st.segs.length, (wt - e.t0) / ts), full = Math.floor(p);
      while (e.baked < full) bakeNow(G, { s: e.st.segs[e.baked++], a: 1 });
      if (full < e.st.segs.length) { const s = e.st.segs[full], f = p - full; paste(c, s.bz, 0, f, w, 1); bzPt(s.bz, f, TP); x = TP.x; y = TP.y; press = 1; }
      else if (q === pl.length - 1) { const z = e.st.pts[e.st.pts.length - 1], k = eOut((wt - e.t1) / 0.45); x = z.x + k * 46; y = z.y - k * 64; }
    }
    if (x != null) drawCone(c, x, y, -0.8 + Math.sin(S.time * 3) * 0.05, 0.9, press);
  }
  function finishWatch(G) { for (const e of G.watch.plan) while (e.baked < e.st.segs.length) bakeNow(G, { s: e.st.segs[e.baked++], a: 1 }); }
  function shimmer(c, G) { // the dots light up in a wave from the palm before the pattern starts
    const k = G.pt / 0.8, r = 40 + k * 520;
    c.strokeStyle = 'rgba(255,240,200,' + (0.7 * (1 - k)) + ')'; c.lineWidth = 3;
    for (const n of G.lay.nodes) { const d = Math.hypot(n.x - PCX, n.y - 380); if (Math.abs(d - r) < 40) { c.beginPath(); c.arc(n.x, n.y, G.lay.u * 0.22, 0, TAU); c.stroke(); } }
  }
  function smoke(c, G, t) { // the incense: a soft glow on the coals and three rising wisps
    const m = PROPS[G.lay.key].mab, k = m[2], x = m[0], y = m[1] - 70 * k, sp = S.REDUCED ? 0.3 : 1;
    const g = c.createRadialGradient(x, y, 4, x, y, 44 * k); g.addColorStop(0, 'rgba(255,150,60,' + (0.34 + 0.1 * Math.sin(t * 3.1)) + ')'); g.addColorStop(1, 'rgba(255,150,60,0)');
    c.fillStyle = g; c.fillRect(x - 44 * k, y - 44 * k, 88 * k, 88 * k);
    c.lineCap = 'round';
    for (let q = 0; q < 3; q++) {
      const ph = t * 0.7 * sp + q * 2.1, h = (150 + q * 18) * k;
      c.beginPath();
      for (let s = 0; s <= 12; s++) { const f = s / 12, yy = y - 6 - f * h, xx = x + (q - 1) * 9 * k + Math.sin(f * 5.4 - ph * 1.6 + q) * (4 + f * 24) * k; if (s) c.lineTo(xx, yy); else c.moveTo(xx, yy); }
      const gr = c.createLinearGradient(0, y, 0, y - h); gr.addColorStop(0, 'rgba(250,248,244,0)'); gr.addColorStop(0.18, 'rgba(250,248,244,.5)'); gr.addColorStop(1, 'rgba(250,248,244,0)');
      c.strokeStyle = gr; c.lineWidth = (6 + q * 2) * k; c.stroke();
    }
  }
  function mirrorAxis(c, G, t) {
    let x, y0, y1; const two = G.lay.two;
    if (two) { x = PCX; y0 = 128; y1 = 672; } else { const H = G.lay.hands[0]; x = H.T(-0.5, 0)[0]; y0 = H.T(0, -7.9)[1]; y1 = H.T(0, 5.55)[1]; }
    const ph = G.phase, va = ph === 'watch' || ph === 'hold' ? 1 : ph === 'fade' ? 1 - G.pt / FADE : 0, sh = G.pat.shownHalf;
    if (va > 0) { // a soft veil over the half the player must mirror
      c.save(); c.globalAlpha = va;
      for (const H of G.lay.hands) {
        if (two && H.h === sh) continue;
        const yb = H.T(0, 5.62)[1]; c.save(); c.clip(H.path); c.fillStyle = 'rgba(255,248,232,.42)';
        if (two) c.fillRect(0, 0, 1280, yb); else if (sh === 0) c.fillRect(x, 0, 1280 - x, yb); else c.fillRect(0, 0, x, yb);
        c.restore();
      }
      const hx = two ? (sh === 1 ? PCX - 200 : PCX + 200) : (sh === 0 ? x + 96 : x - 96), hy = two ? 430 : 400;
      c.strokeStyle = '#B8862A'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.arc(hx, hy + 30, 34, -2.5, -0.64); c.stroke();
      for (const s of [-1, 1]) { const ax = hx + Math.cos(s > 0 ? -0.64 : -2.5) * 34, ay = hy + 30 + Math.sin(s > 0 ? -0.64 : -2.5) * 34; c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax - s * 2 + (s > 0 ? -10 : 10), ay - 2); c.moveTo(ax, ay); c.lineTo(ax + (s > 0 ? 2 : -2), ay + 11); c.stroke(); }
      c.restore();
    }
    c.save(); c.strokeStyle = 'rgba(255,232,150,.95)'; c.lineWidth = 3; c.setLineDash([12, 9]); c.lineDashOffset = -t * (S.REDUCED ? 3 : 14);
    c.shadowColor = 'rgba(255,200,80,.9)'; c.shadowBlur = 8 * LS; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); c.restore();
    c.fillStyle = '#E2B33C'; c.strokeStyle = '#2B1A12'; c.lineWidth = 2;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 4, y1 + 22); c.lineTo(x + s * 19, y1 + 13); c.lineTo(x + s * 19, y1 + 31); c.closePath(); c.fill(); c.stroke(); }
  }
  function badges(c, G, t) { // stroke order numbers, shown only after a mistake
    const ph = G.phase, u = G.lay.u, a = 1; let list;
    if ((ph === 'draw' || ph === 'lost') && G.seqShow) list = G.pat.strokes.filter(st => st.segs.some(s => !s.drawn));
    else return;
    const cur = curOrder(G);
    c.globalAlpha = a;
    for (const st of list) {
      const n = st.pts[0], z = (ph === 'draw' && st.order === cur ? 1 + 0.14 * Math.sin(t * 6) : 1) * u * 0.36;
      c.fillStyle = st.order === cur && ph === 'draw' ? '#FFD45E' : '#FFF6E4'; c.strokeStyle = '#2B1A12'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(n.x, n.y, z, 0, TAU); c.fill(); c.stroke();
      text(c, S.num(st.order + 1), n.x, n.y + 1, Math.round(z * 1.25), '#13294B');
    }
    c.globalAlpha = 1;
  }
  function selection(c, G, t, w) {
    const u = G.lay.u, d = G.drag, cur = d ? d.node : G.armed;
    if (cur) { c.strokeStyle = '#E2A42A'; c.lineWidth = 3.5; c.beginPath(); c.arc(cur.x, cur.y, u * (0.3 + 0.04 * Math.sin(t * 7)), 0, TAU); c.stroke(); }
    if (!d || !G.ptr) return;
    const n = nearest(G, G.ptr.x, G.ptr.y, SNAP), ok = n && n !== cur && aligned(cur, n), ex = ok ? n.x : G.ptr.x, ey = ok ? n.y : G.ptr.y;
    c.strokeStyle = 'rgba(40,18,10,.45)'; c.lineWidth = w * 0.75; c.lineCap = 'round'; c.setLineDash([w * 1.3, w]);
    c.beginPath(); c.moveTo(cur.x, cur.y); c.lineTo(ex, ey); c.stroke(); c.setLineDash([]);
    if (ok) { c.fillStyle = 'rgba(255,214,110,.55)'; c.beginPath(); c.arc(n.x, n.y, u * 0.27, 0, TAU); c.fill(); }
    drawCone(c, G.ptr.x, G.ptr.y, -0.8, 0.9, 1);
  }
  function tutorial(c, G, t) { // a pointing hand shows the drag on the first missing line
    const s = G.pat.segs.find(q => !q.drawn); if (!s) return;
    const k = (t % 2.4) / 2.4; let x = s.a.x, y = s.a.y, press = 0, al = 1;
    if (k < 0.15) al = k / 0.15; else if (k < 0.25) press = (k - 0.15) / 0.1;
    else if (k < 0.65) { const f = eInOut((k - 0.25) / 0.4); x += (s.b.x - s.a.x) * f; y += (s.b.y - s.a.y) * f; press = 1; }
    else if (k < 0.75) { x = s.b.x; y = s.b.y; press = 1 - (k - 0.65) / 0.1; } else { x = s.b.x; y = s.b.y; al = 1 - (k - 0.75) / 0.25; }
    if (G.drawn === 0) { c.strokeStyle = 'rgba(255,244,214,.9)'; c.lineWidth = 3; c.setLineDash([7, 6]); c.beginPath(); c.moveTo(s.a.x, s.a.y); c.lineTo(s.b.x, s.b.y); c.stroke(); c.setLineDash([]); }
    if (k >= 0.25 && k < 0.75) { c.strokeStyle = 'rgba(40,18,10,.4)'; c.lineWidth = W(G) * 0.75; c.lineCap = 'round'; c.beginPath(); c.moveTo(s.a.x, s.a.y); c.lineTo(x, y); c.stroke(); }
    pointer(c, x, y, press, al);
    c.fillStyle = 'rgba(255,246,228,.95)'; rr(c, 34, 300, 222, 52, 22); c.fill(); c.strokeStyle = '#2B1A12'; c.lineWidth = 3; c.stroke();
    text(c, S.t('tut'), 145, 327, 22, '#13294B', 0, 200);
  }
  function pointer(c, x, y, press, al) {
    c.save(); c.globalAlpha = al; c.translate(x, y);
    if (press > 0.3) { c.strokeStyle = 'rgba(255,240,200,' + (0.8 * press) + ')'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 14 + press * 6, 0, TAU); c.stroke(); }
    c.rotate(-0.38); c.scale(1 - press * 0.1, 1 - press * 0.1);
    c.fillStyle = '#FFFFFF'; c.strokeStyle = '#2B1A12'; c.lineWidth = 3; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-7, 40); c.lineTo(-7, 7); c.arc(0, 7, 7, Math.PI, 0); c.lineTo(7, 40); c.closePath(); c.fill(); c.stroke();
    rr(c, -18, 28, 44, 38, 14); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-19, 46, 7, 12, -0.3, 0, TAU); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(43,26,18,.5)'; c.lineWidth = 2; for (const kx of [9, 19]) { c.beginPath(); c.moveTo(kx, 31); c.lineTo(kx, 42); c.stroke(); }
    c.fillStyle = '#13294B'; c.strokeStyle = '#2B1A12'; c.lineWidth = 3; rr(c, -14, 64, 38, 14, 4); c.fill(); c.stroke();
    c.restore();
  }
  function effects(c, G, t) {
    for (const p of G.parts) {
      const a = 1 - p.t / p.life; c.globalAlpha = a; c.fillStyle = p.col;
      if (p.kind === 'star') { const r = p.r * 2.2 * (0.4 + 0.6 * a); c.beginPath(); c.moveTo(p.x, p.y - r); c.quadraticCurveTo(p.x, p.y, p.x + r, p.y); c.quadraticCurveTo(p.x, p.y, p.x, p.y + r); c.quadraticCurveTo(p.x, p.y, p.x - r, p.y); c.quadraticCurveTo(p.x, p.y, p.x, p.y - r); c.fill(); }
      else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); }
    }
    for (const r of G.rings) { const k = r.t / (r.life || 0.55); c.globalAlpha = 1 - k; c.strokeStyle = '#FFD36A'; c.lineWidth = 3; c.beginPath(); c.arc(r.x, r.y, r.r * (0.35 + 0.65 * eOut(k)), 0, TAU); c.stroke(); }
    c.globalAlpha = 1;
    c.direction = 'ltr'; for (const p of G.pops) { c.globalAlpha = 1 - p.t / 0.9; text(c, p.s, p.x, p.y - p.t * 34, 22, '#FFF3C4', 4); } c.direction = 'inherit';
    c.globalAlpha = 1;
  }
  function text(c, s, x, y, size, col, outline, maxW) {
    c.font = 'bold ' + size + 'px Baloo, system-ui, sans-serif';
    if (maxW && c.measureText(s).width > maxW) c.font = 'bold ' + Math.floor(size * maxW / c.measureText(s).width) + 'px Baloo, system-ui, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (outline) { c.lineWidth = outline; c.strokeStyle = '#2B1A12'; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    c.fillStyle = col; c.fillText(s, x, y);
  }

  /* ---------------------------------------------------- the cone and the panel */
  function drawCone(c, x, y, ang, k, press) { // a henna cone (qam' al-hinna): clear plastic, green paste, red thread; tip at (x, y)
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k);
    if (S.IMG.henna_cone) { c.rotate(Math.PI / 4); c.drawImage(S.IMG.henna_cone, 0, -96, 96, 96); c.restore(); return; }
    c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = 'rgba(60,30,10,.2)'; c.beginPath(); c.moveTo(14, 8); c.quadraticCurveTo(44, 14, 76, 20); c.lineTo(78, 30); c.quadraticCurveTo(44, 20, 14, 12); c.fill();
    const g = c.createLinearGradient(0, -13, 0, 13); g.addColorStop(0, '#9AA953'); g.addColorStop(0.5, '#66742E'); g.addColorStop(1, '#45511C');
    c.fillStyle = g; c.strokeStyle = '#2B1A12'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(7, -2.3); c.quadraticCurveTo(40, -7.5, 72, -13); c.lineTo(72, 13); c.quadraticCurveTo(40, 7.5, 7, 2.3); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.62)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(17, -3.3); c.quadraticCurveTo(42, -7.3, 66, -10); c.stroke();
    c.fillStyle = '#F2E8CC'; c.strokeStyle = '#2B1A12'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(72, -13); c.lineTo(81, -7); c.lineTo(93, -12); c.lineTo(89, -1); c.lineTo(95, 9); c.lineTo(81, 7); c.lineTo(72, 13); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(120,90,50,.55)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(81, -7); c.lineTo(85, 1); c.lineTo(81, 7); c.stroke();
    c.fillStyle = '#C8342A'; c.strokeStyle = '#2B1A12'; c.lineWidth = 1.5; rr(c, 72.5, -12, 5.5, 24, 2); c.fill(); c.stroke();
    c.fillStyle = '#3A2412'; c.beginPath(); c.moveTo(0, 0); c.lineTo(9, -2.8); c.lineTo(9, 2.8); c.closePath(); c.fill();
    if (press) { c.fillStyle = '#24100A'; c.beginPath(); c.arc(0, 0, 2.8 * press, 0, TAU); c.fill(); }
    c.restore();
  }
  function eye(c, x, y, s, open) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#FFFFFF'; c.strokeStyle = '#2B1A12'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-24, 0); c.quadraticCurveTo(0, -22 * open, 24, 0); c.quadraticCurveTo(0, 22 * open, -24, 0); c.closePath(); c.fill(); c.stroke();
    if (open > 0.25) { c.fillStyle = '#7A4424'; c.beginPath(); c.arc(0, 0, 9, 0, TAU); c.fill(); c.fillStyle = '#1A0C06'; c.beginPath(); c.arc(0, 0, 4.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-3, -3, 2.2, 0, TAU); c.fill(); }
    c.restore();
  }
  function dropShape(c, x, y, s) { c.beginPath(); c.moveTo(x, y - 17 * s); c.bezierCurveTo(x + 4 * s, y - 9 * s, x + 12 * s, y - 2 * s, x + 12 * s, y + 6 * s); c.arc(x, y + 6 * s, 12 * s, 0, Math.PI); c.bezierCurveTo(x - 12 * s, y - 2 * s, x - 4 * s, y - 9 * s, x, y - 17 * s); c.closePath(); }
  function drawPanel(c, G, t) {
    const P = PANEL, cx = P.x + P.w / 2, L = G.L, ph = G.phase, ar = S.lang() === 'ar';
    c.fillStyle = 'rgba(43,26,18,.35)'; rr(c, P.x + 3, P.y + 7, P.w, P.h, 26); c.fill();
    c.fillStyle = '#FFF6E4'; rr(c, P.x, P.y, P.w, P.h, 26); c.fill();
    c.save(); rr(c, P.x, P.y, P.w, P.h, 26); c.clip();
    c.fillStyle = '#A8302A'; c.fillRect(P.x, P.y, P.w, 12); c.fillStyle = '#2B1A12';
    for (let x = P.x; x < P.x + P.w; x += 20) { c.beginPath(); c.moveTo(x, P.y + 12); c.lineTo(x + 10, P.y + 23); c.lineTo(x + 20, P.y + 12); c.fill(); }
    c.fillStyle = '#2E6B44'; c.fillRect(P.x, P.y + P.h - 10, P.w, 10);
    c.restore();
    c.lineWidth = 4; c.strokeStyle = '#2B1A12'; rr(c, P.x, P.y, P.w, P.h, 26); c.stroke();
    drawCone(c, cx - 38, P.y + 84, -0.6, 0.95, 0);
    text(c, G.demo ? S.t('subtitle') : S.t('names')[L.name], cx, P.y + 112, 27, '#13294B', 0, P.w - 30);
    // the phase: a countdown ring around an eye while watching, the drawing progress afterwards
    const ry = P.y + 186, R0 = 44, drawing = ph === 'draw' || ph === 'bloom' || ph === 'lost';
    c.lineCap = 'round'; c.strokeStyle = 'rgba(43,26,18,.12)'; c.lineWidth = 11; c.beginPath(); c.arc(cx, ry, R0, 0, TAU); c.stroke();
    if (drawing) {
      const f = G.total ? G.drawn / G.total : 0;
      if (f > 0) { c.strokeStyle = '#3A1C10'; c.beginPath(); c.arc(cx, ry, R0, -Math.PI / 2, -Math.PI / 2 + TAU * f); c.stroke(); }
      c.direction = 'ltr'; text(c, S.num(G.drawn) + '/' + S.num(G.total), cx, ry + 2, 26, '#3A1C10', 0, 76); c.direction = 'inherit';
      text(c, S.t('draw'), cx, ry + 70, 25, '#A8832F', 0, P.w - 24);
    } else {
      let f = 1, lab = S.t('watch');
      if (ph === 'hold') f = 1 - G.pt / L.pv; else if (ph === 'fade') f = 0;
      else if (ph === 'flash') { const one = FLASH_IN + L.pv + FLASH_OUT, sec = G.pt > one; f = clamp(1 - ((sec ? G.pt - one - FLASH_GAP : G.pt) - FLASH_IN) / L.pv, 0, 1); lab = S.t('flashN', sec ? 2 : 1); }
      if (f > 0) { c.strokeStyle = '#E2A42A'; c.beginPath(); c.arc(cx, ry, R0, -Math.PI / 2, -Math.PI / 2 + TAU * f); c.stroke(); }
      const bl = (t % 3.2) > 3.05 ? 0.15 : 1; eye(c, cx, ry, 1.05, bl);
      text(c, lab, cx, ry + 70, 25, '#A8832F', 0, P.w - 24);
    }
    // the three henna drops
    text(c, S.t('lives'), cx, P.y + 296, 21, 'rgba(43,26,18,.7)', 0, P.w - 30);
    for (let k = 0; k < 3; k++) {
      const x = cx + (ar ? 1 - k : k - 1) * 54, y = P.y + 338, lost = k >= G.lives, fx = G.lifeFx[k];
      if (!lost) {
        const g = c.createLinearGradient(x - 12, y - 16, x + 12, y + 18); g.addColorStop(0, '#7A3418'); g.addColorStop(1, '#24100A');
        c.fillStyle = g; dropShape(c, x, y + Math.sin(t * 2 + k) * 1.5, 1.15); c.fill(); c.strokeStyle = '#2B1A12'; c.lineWidth = 2.5; c.stroke();
        c.fillStyle = 'rgba(255,228,196,.5)'; c.beginPath(); c.ellipse(x - 5, y + 3, 3, 6, 0.3, 0, TAU); c.fill();
      } else {
        c.setLineDash([4, 4]); c.strokeStyle = 'rgba(43,26,18,.4)'; c.lineWidth = 2.5; dropShape(c, x, y, 1.15); c.stroke(); c.setLineDash([]);
        if (fx >= 0 && fx < 0.6) { c.globalAlpha = 1 - fx / 0.6; c.fillStyle = '#F2A65A'; dropShape(c, x, y, 1.15 * (1 + fx * 1.2)); c.fill(); c.globalAlpha = 1; }
      }
    }
    // the hint button
    const on = ph === 'draw' && !G.done, act = G.hintT > 0, H = HINT;
    c.globalAlpha = on ? 1 : 0.45;
    c.fillStyle = '#2B1A12'; rr(c, H.x, H.y + 5, H.w, H.h, 28); c.fill();
    const g = c.createLinearGradient(0, H.y, 0, H.y + H.h); g.addColorStop(0, act ? '#FFF1B8' : '#FFE08A'); g.addColorStop(1, act ? '#F2C64E' : '#E2B33C');
    c.fillStyle = g; rr(c, H.x, H.y + (act ? 3 : 0), H.w, H.h, 28); c.fill(); c.strokeStyle = '#2B1A12'; c.lineWidth = 4; c.stroke();
    const ix = ar ? H.x + H.w - 48 : H.x + 48, tx = ar ? H.x + (H.w - 70) / 2 : H.x + 70 + (H.w - 70) / 2;
    eye(c, ix, H.y + H.h / 2 + (act ? 3 : 0), 0.9, 1);
    text(c, S.t('hint'), tx, H.y + H.h / 2 + (act ? 4 : 1), 28, '#13294B', 0, H.w - 90);
    c.globalAlpha = 1;
    text(c, S.t('hintNote'), cx, H.y + H.h + 30, 20, G.hintUsed ? '#A8432A' : 'rgba(43,26,18,.72)', 0, P.w - 22);
    const mk = L.mode === 'm' ? 'mirror' : L.mode === 's' ? 'seq' : L.mode === 'f' ? 'flash' : L.two ? 'two' : null;
    if (mk && !G.demo) { c.fillStyle = '#19A8A0'; rr(c, cx - 82, P.y + P.h - 62, 164, 36, 18); c.fill(); c.strokeStyle = '#2B1A12'; c.lineWidth = 3; c.stroke(); text(c, S.t(mk), cx, P.y + P.h - 43, 20, '#FFFFFF', 0, 150); }
  }

  /* ------------------------------------------------------------------ shell */
  S = MINI({
    id: 'henna', TXT, levels: LEVELS, keys: [0, 5, 2, 7], edge: '#4A2A16',
    start, update, draw,
    hud: G => ({ score: G.score, lives: G.lives, prog: G.total ? G.drawn / G.total : 0 }),
    resize: sc => { LS = clamp(sc, 0.5, 1.5); }
  });
  S.loadImgs(['henna_bg', 'henna_mabkhar', 'henna_bowl', 'henna_jasmine', 'henna_cone'], () => { ART.n++; });
  S.boot();
  const toClient = (x, y) => {
    const r = cv.getBoundingClientRect(), d = cv.width / r.width, sc = Math.min(cv.width / 1280, cv.height / 720);
    return { x: r.left + (x * sc + (cv.width - 1280 * sc) / 2) / d, y: r.top + (y * sc + (cv.height - 720 * sc) / 2) / d };
  };
  window.__henna = {
    S, get G() { return S.G; }, LEVELS, step: dt => S.step(dt), toClient, HINT,
    segs: () => S.G.pat.segs.map(s => ({ ax: s.a.x, ay: s.a.y, bx: s.b.x, by: s.b.y, drawn: s.drawn, order: s.st.order, h: s.a.h, ai: s.a.i, aj: s.a.j, bi: s.b.i, bj: s.b.j })),
    nodes: () => S.G.lay.nodes.map(n => ({ x: n.x, y: n.y, i: n.i, j: n.j, h: n.h, id: n.id })),
    segOK: (a, b) => segOK(S.G.lay, S.G.lay.byId.get(a), S.G.lay.byId.get(b)),
    skip: () => { const G = S.G; for (let k = 0; G.phase !== 'draw' && k < 5000; k++) S.step(1 / 60); return G.phase; },
    patterns: () => LEVELS.map((L, i) => { const p = buildPattern(L, layout(!!L.two)); return { i, n: p.segs.length, seg: L.seg, motifs: p.motifs.length, strokes: p.strokes.length, fb: p.motifs.length === 1 && L.items.length > 1 }; })
  };
})();
