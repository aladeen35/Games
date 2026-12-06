/* Reference sheets on white backgrounds, to be restyled by the owner's image generator.
   Every sheet keeps a fixed grid so the restyled image can be cut back by order. */
(function () {
  const { rr, circ, ell, fs, INK } = ART;
  const R = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  function star5(c, x, y, r1, r2) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); }
  function tri(c, x1, y1, x2, y2, x3, y3) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); }

  /* ================================================================ tiles */
  function nubianBand(c, x, y, w, h, cols) {
    for (let i = 0; i * h < w; i++) { c.fillStyle = cols[i % cols.length]; tri(c, x + i * h, y + h, x + i * h + h / 2, y, x + i * h + h, y + h); c.fill(); }
  }
  function tile(c, x, y, S, th, kind) {
    c.save(); c.translate(x, y); c.scale(S / 48, S / 48);
    const T = 48, r = R(7 + th.id.length * 13 + kind.length);
    const fillBase = () => {
      const [a, b, d] = th.fillC;
      c.fillStyle = a; c.fillRect(0, 0, T, T);
      if (th.fill === 'layers') { c.fillStyle = b; c.fillRect(0, 14, T, 8); c.fillRect(0, 36, T, 6); c.fillStyle = d; c.fillRect(0, 26, T, 4); }
      if (th.fill === 'bricks') { c.strokeStyle = b; c.lineWidth = 2; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(0, j * 12); c.lineTo(T, j * 12); c.stroke(); for (let i = 0; i < 3; i++) { const xx = i * 18 + (j % 2) * 9; c.beginPath(); c.moveTo(xx, j * 12); c.lineTo(xx, j * 12 + 12); c.stroke(); } } c.fillStyle = d; c.fillRect(2, 2, 14, 3); c.fillRect(26, 26, 14, 3); }
      if (th.fill === 'stones') { for (let i = 0; i < 7; i++) { ell(c, r() * T, r() * T, 6 + r() * 5, 4 + r() * 3); c.fillStyle = i % 2 ? b : d; c.fill(); } }
      if (th.fill === 'soil') { for (let i = 0; i < 9; i++) { ell(c, r() * T, r() * T, 2 + r() * 2, 1.5); c.fillStyle = i % 2 ? b : d; c.fill(); } c.strokeStyle = '#9C7A3A'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(10, 30); c.quadraticCurveTo(14, 40, 8, 46); c.stroke(); }
      for (let i = 0; i < 4; i++) { ell(c, r() * T, r() * T, 2 + r() * 2, 1.4 + r()); c.fillStyle = 'rgba(0,0,0,.15)'; c.fill(); }
    };
    if (kind === 'fill') { fillBase(); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(1, 1, T - 2, T - 2); }
    if (kind === 'top') {
      fillBase();
      const [s, g] = th.topC;
      c.fillStyle = s; c.fillRect(0, 0, T, 13); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 0, T, 4);
      c.fillStyle = INK; c.fillRect(0, 12, T, 2);
      if (th.top === 'grass' || th.top === 'lush' || th.top === 'moss') { c.fillStyle = g; c.fillRect(0, 0, T, th.top === 'grass' ? 4 : 9); for (let i = 0; i < 6; i++) { const xx = 4 + i * 8; tri(c, xx - 3, 2, xx, -6 - (i % 2) * 3, xx + 3, 2); c.fill(); } }
      if (th.top === 'sand' || th.top === 'savanna') { c.strokeStyle = g; c.lineWidth = 1.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(4 + i * 15, 8); c.quadraticCurveTo(10 + i * 15, 4, 16 + i * 15, 8); c.stroke(); } if (th.top === 'savanna') { c.strokeStyle = '#B9A24A'; c.lineWidth = 1.6; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(6 + i * 9, 2); c.lineTo(4 + i * 9, -7); c.moveTo(6 + i * 9, 2); c.lineTo(9 + i * 9, -6); c.stroke(); } } }
      if (th.top === 'beach') { c.fillStyle = g; [[8, 6], [26, 4], [40, 7]].forEach(p => { ell(c, p[0], p[1], 3, 2); c.fill(); }); }
      if (th.top === 'plaster') { c.fillStyle = g; c.fillRect(0, 9, T, 3); nubianBand(c, 0, 5, T, 4, ['#2B3F8C', '#C0392B']); }
      if (th.top === 'metal') { c.fillStyle = g; c.fillRect(0, 0, T, 13); c.fillStyle = '#B5B0A8'; c.fillRect(0, 0, T, 4); c.fillStyle = INK; [6, 24, 42].forEach(xx => { circ(c, xx, 8, 1.6); c.fill(); }); }
      if (th.top === 'pave') { c.strokeStyle = g; c.lineWidth = 1.5; c.beginPath(); c.moveTo(16, 0); c.lineTo(16, 12); c.moveTo(34, 0); c.lineTo(34, 12); c.stroke(); }
      c.fillStyle = INK; c.fillRect(0, -1, T, 2);
    }
    if (kind === 'block') {
      const [a, b] = th.blockC;
      rr(c, 1.5, 1.5, T - 3, T - 3, th.block === 'granite' || th.block === 'mossy' ? 9 : 3); fs(c, a, 2.6);
      c.strokeStyle = b; c.lineWidth = 2;
      if (th.block === 'stone' || th.block === 'temple' || th.block === 'coralcut') { c.beginPath(); c.moveTo(3, 24); c.lineTo(T - 3, 24); c.moveTo(26, 3); c.lineTo(26, 24); c.moveTo(14, 24); c.lineTo(14, T - 3); c.stroke(); }
      if (th.block === 'temple') { c.strokeStyle = b; c.lineWidth = 1.4; c.strokeRect(30, 29, 12, 12); circ(c, 36, 35, 3); c.stroke(); c.beginPath(); c.moveTo(6, 8); c.lineTo(20, 8); c.moveTo(6, 13); c.lineTo(16, 13); c.stroke(); }
      if (th.block === 'coralcut') { c.beginPath(); c.arc(36, 40, 7, Math.PI, 0); c.stroke(); for (let i = 0; i < 6; i++) { circ(c, 6 + r() * 16, 30 + r() * 12, 1.2); c.fillStyle = b; c.fill(); } }
      if (th.block === 'brick') { for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(3, 3 + j * 11); c.lineTo(T - 3, 3 + j * 11); c.stroke(); for (let i = 0; i < 3; i++) { const xx = 3 + i * 16 + (j % 2) * 8; c.beginPath(); c.moveTo(xx, 3 + j * 11); c.lineTo(xx, 14 + j * 11); c.stroke(); } } }
      if (th.block === 'coral') { for (let i = 0; i < 12; i++) { circ(c, 6 + r() * 36, 6 + r() * 36, 1.5 + r() * 2); c.fillStyle = b; c.fill(); } }
      if (th.block === 'granite' || th.block === 'mossy') { c.beginPath(); c.moveTo(8, 12); c.quadraticCurveTo(22, 22, 18, 40); c.moveTo(30, 6); c.lineTo(36, 22); c.stroke(); if (th.block === 'mossy') { c.fillStyle = '#5DAA3C'; ell(c, 20, 5, 18, 6); c.fill(); } }
      if (th.block === 'irrig') { c.fillStyle = '#7FE0D8'; c.fillRect(6, 18, 36, 10); c.strokeRect(6, 18, 36, 10); }
      if (th.block === 'crate') { c.beginPath(); c.moveTo(4, 4); c.lineTo(T - 4, T - 4); c.moveTo(T - 4, 4); c.lineTo(4, T - 4); c.stroke(); c.fillStyle = INK; [[6, 6], [42, 6], [6, 42], [42, 42]].forEach(p => { circ(c, p[0], p[1], 2); c.fill(); }); }
    }
    if (kind === 'plat') {
      const p = th.plat;
      if (p === 'palm' || p === 'leaf' || p === 'lily') {
        const g1 = p === 'lily' ? '#7BC95A' : '#62B83F';
        ell(c, 24, 9, 26, p === 'lily' ? 9 : 7); fs(c, g1, 2.4);
        c.strokeStyle = '#3F8F2E'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(24, 9); c.lineTo(2 + i * 9, p === 'lily' ? 15 : 3); c.stroke(); }
        if (p === 'palm') for (let i = 0; i < 6; i++) { tri(c, 2 + i * 8, 14, 10 + i * 8, 14, 7 + i * 8, 26); c.fillStyle = '#4FA238'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); }
        if (p === 'lily') { circ(c, 38, 6, 4); c.fillStyle = '#F7A8C8'; c.fill(); }
      } else if (p === 'girder') {
        rr(c, 0, 0, T, 14, 2); fs(c, '#6E7B88', 2.4); c.strokeStyle = INK; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * 12, 14); c.lineTo(i * 12 + 6, 26); c.lineTo(i * 12 + 12, 14); c.stroke(); } c.fillStyle = INK; [6, 18, 30, 42].forEach(xx => { circ(c, xx, 7, 1.6); c.fill(); });
      } else if (p === 'balcony') {
        rr(c, 0, 0, T, 10, 2); fs(c, '#8B5A2B', 2.4); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#6B421E' : '#A8723E'; c.fillRect(2 + i * 8, 10, 6, 14); } c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(0, 10, T, 14);
      } else if (p === 'slab') {
        rr(c, 0, 0, T, 16, 3); fs(c, '#E2C28C', 2.4); c.strokeStyle = '#B08A52'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(16, 2); c.lineTo(16, 14); c.moveTo(32, 2); c.lineTo(32, 14); c.stroke();
      } else { // plank / pier / rope / tower
        c.fillStyle = '#A8723E'; c.fillRect(0, 2, T, 12); c.strokeStyle = INK; c.lineWidth = 2.2; c.strokeRect(0, 2, T, 12);
        c.beginPath(); c.moveTo(16, 2); c.lineTo(16, 14); c.moveTo(32, 2); c.lineTo(32, 14); c.stroke();
        if (p === 'rope') { c.strokeStyle = '#C9A46A'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(24, -6, T, -14); c.stroke(); c.beginPath(); c.moveTo(8, -12); c.lineTo(8, 2); c.moveTo(40, -12); c.lineTo(40, 2); c.stroke(); }
        if (p === 'pier' || p === 'tower') { c.fillStyle = '#7A5230'; c.fillRect(6, 14, 6, 20); c.fillRect(36, 14, 6, 20); c.strokeRect(6, 14, 6, 20); c.strokeRect(36, 14, 6, 20); }
        if (p === 'plank') { c.fillStyle = '#C0392B'; c.fillRect(4, 14, 40, 6); nubianBand(c, 4, 14, 40, 6, ['#E2B33C', '#2B3F8C']); }
      }
    }
    if (kind === 'box') {
      const [fr, inn, acc] = th.boxC;
      rr(c, 1.5, 1.5, T - 3, T - 3, 6); fs(c, fr, 2.6);
      rr(c, 7, 7, T - 14, T - 14, 3); fs(c, inn, 2);
      c.fillStyle = '#FFF1C4'; tri(c, 24, 11, 36, 24, 24, 37); c.lineTo(12, 24); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
      c.fillStyle = acc; c.beginPath(); c.moveTo(24, 17); c.lineTo(30, 24); c.lineTo(24, 31); c.lineTo(18, 24); c.closePath(); c.fill();
      c.fillStyle = INK; [[5, 5], [43, 5], [5, 43], [43, 43]].forEach(p => { circ(c, p[0], p[1], 1.8); c.fill(); });
    }
    c.restore();
  }

  /* ========================================================== UI elements */
  function roundBtn(c, x, y, r, fill, icon) {
    circ(c, x, y + 5, r); c.fillStyle = 'rgba(43,26,18,.9)'; c.fill();
    circ(c, x, y, r); fs(c, fill, 5);
    circ(c, x - r * 0.2, y - r * 0.25, r * 0.55); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill();
    c.fillStyle = INK; c.strokeStyle = INK; c.lineWidth = r * 0.14; c.lineCap = 'round'; c.lineJoin = 'round';
    if (icon === 'left') { tri(c, x - r * 0.42, y, x + r * 0.3, y - r * 0.42, x + r * 0.3, y + r * 0.42); c.fill(); }
    if (icon === 'right') { tri(c, x + r * 0.42, y, x - r * 0.3, y - r * 0.42, x - r * 0.3, y + r * 0.42); c.fill(); }
    if (icon === 'jump') { c.beginPath(); c.moveTo(x, y + r * 0.45); c.lineTo(x, y - r * 0.4); c.moveTo(x - r * 0.35, y - r * 0.05); c.lineTo(x, y - r * 0.42); c.lineTo(x + r * 0.35, y - r * 0.05); c.stroke(); }
    if (icon === 'run') { for (let i = 0; i < 2; i++) { const ox = x - r * 0.25 + i * r * 0.35; c.beginPath(); c.moveTo(ox - r * 0.15, y - r * 0.35); c.lineTo(ox + r * 0.2, y); c.lineTo(ox - r * 0.15, y + r * 0.35); c.stroke(); } }
    if (icon === 'pause') { c.fillRect(x - r * 0.32, y - r * 0.38, r * 0.22, r * 0.76); c.fillRect(x + r * 0.1, y - r * 0.38, r * 0.22, r * 0.76); }
    if (icon === 'dash') { c.beginPath(); c.moveTo(x - r * 0.45, y - r * 0.2); c.quadraticCurveTo(x, y - r * 0.45, x + r * 0.45, y - r * 0.1); c.moveTo(x - r * 0.45, y + r * 0.15); c.quadraticCurveTo(x, y - r * 0.05, x + r * 0.4, y + r * 0.25); c.stroke(); }
    if (icon === 'sound') { c.fillRect(x - r * 0.4, y - r * 0.15, r * 0.22, r * 0.3); tri(c, x - r * 0.22, y - r * 0.15, x + r * 0.05, y - r * 0.4, x + r * 0.05, y + r * 0.4); c.fill(); c.lineWidth = r * 0.08; c.beginPath(); c.arc(x + r * 0.05, y, r * 0.25, -0.8, 0.8); c.stroke(); c.beginPath(); c.arc(x + r * 0.05, y, r * 0.42, -0.8, 0.8); c.stroke(); }
    if (icon === 'mute') { c.fillRect(x - r * 0.4, y - r * 0.15, r * 0.22, r * 0.3); tri(c, x - r * 0.22, y - r * 0.15, x + r * 0.05, y - r * 0.4, x + r * 0.05, y + r * 0.4); c.fill(); c.lineWidth = r * 0.08; c.beginPath(); c.moveTo(x + r * 0.15, y - r * 0.2); c.lineTo(x + r * 0.45, y + r * 0.2); c.moveTo(x + r * 0.45, y - r * 0.2); c.lineTo(x + r * 0.15, y + r * 0.2); c.stroke(); }
    if (icon === 'globe') { c.lineWidth = r * 0.08; circ(c, x, y, r * 0.45); c.stroke(); ell(c, x, y, r * 0.2, r * 0.45); c.stroke(); c.beginPath(); c.moveTo(x - r * 0.45, y); c.lineTo(x + r * 0.45, y); c.stroke(); }
    if (icon === 'home') { tri(c, x, y - r * 0.45, x - r * 0.45, y, x + r * 0.45, y); c.fill(); c.fillRect(x - r * 0.3, y, r * 0.6, r * 0.38); }
    if (icon === 'replay') { c.lineWidth = r * 0.12; c.beginPath(); c.arc(x, y, r * 0.38, -2.4, 2.2); c.stroke(); tri(c, x - r * 0.5, y - r * 0.45, x - r * 0.15, y - r * 0.38, x - r * 0.38, y - r * 0.1); c.fill(); }
    if (icon === 'play') { tri(c, x + r * 0.42, y, x - r * 0.28, y - r * 0.42, x - r * 0.28, y + r * 0.42); c.fill(); }
  }
  function pillBtn(c, x, y, w, h, fill) {
    rr(c, x, y + 7, w, h, h / 2.4); c.fillStyle = 'rgba(43,26,18,.9)'; c.fill();
    rr(c, x, y, w, h, h / 2.4); fs(c, fill, 5);
    rr(c, x + 10, y + 6, w - 20, h * 0.35, h / 5); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill();
  }
  function panel(c, x, y, w, h) {
    rr(c, x, y + 10, w, h, 34); c.fillStyle = 'rgba(43,26,18,.85)'; c.fill();
    rr(c, x, y, w, h, 34); fs(c, '#FFF6E4', 6);
    rr(c, x + 16, y + 16, w - 32, h - 32, 22); c.strokeStyle = '#E2B33C'; c.lineWidth = 4; c.stroke();
    nubianBand(c, x + 40, y + 22, w - 80, 14, ['#19A89F', '#D8483B', '#E2B33C']);
    [[x + 28, y + 28], [x + w - 28, y + 28], [x + 28, y + h - 28], [x + w - 28, y + h - 28]].forEach(p => { c.save(); c.translate(p[0], p[1]); c.rotate(Math.PI / 4); c.fillStyle = '#E2B33C'; c.fillRect(-9, -9, 18, 18); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-9, -9, 18, 18); c.restore(); });
  }
  function hudPill(c, x, y, w, h) { rr(c, x, y, w, h, h / 2); fs(c, 'rgba(255,246,228,.95)', 5); }
  function mapNode(c, x, y, r, st) {
    circ(c, x, y + 5, r); c.fillStyle = 'rgba(43,26,18,.9)'; c.fill();
    if (st === 'open') { circ(c, x, y, r * 1.35); c.fillStyle = 'rgba(120,210,255,.35)'; c.fill(); }
    circ(c, x, y, r); fs(c, st === 'locked' ? '#9C9C9C' : st === 'open' ? '#2F9BE0' : '#E2B33C', 5);
    c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = r * 0.14; c.lineCap = 'round';
    if (st === 'locked') { rr(c, x - r * 0.35, y - r * 0.05, r * 0.7, r * 0.5, 4); c.fill(); c.beginPath(); c.arc(x, y - r * 0.05, r * 0.22, Math.PI, 0); c.stroke(); }
    if (st === 'open') { tri(c, x + r * 0.42, y, x - r * 0.25, y - r * 0.4, x - r * 0.25, y + r * 0.4); c.fill(); }
    if (st === 'cleared') { c.beginPath(); c.moveTo(x - r * 0.38, y); c.lineTo(x - r * 0.08, y + r * 0.3); c.lineTo(x + r * 0.4, y - r * 0.3); c.stroke(); }
  }

  /* ============================================================ city symbols */
  function symbol(c, x, y, s, k) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(255,230,150,.35)'; circ(c, 0, 0, 34); c.fill();
    const gold = '#E2B33C';
    switch (k) {
      case 0: c.beginPath(); c.moveTo(0, -24); c.bezierCurveTo(8, -12, 18, -2, 18, 8); c.arc(0, 8, 18, 0, Math.PI); c.bezierCurveTo(-18, -2, -8, -12, 0, -24); fs(c, '#4FB8E8', 3); break; // water drop
      case 1: rr(c, -16, -20, 32, 36, 8); fs(c, '#B9663C', 3); ell(c, 0, -20, 16, 6); fs(c, '#F3E3C0', 3); c.strokeStyle = INK; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-16 + i * 10, -16); c.lineTo(-10 + i * 10, 14); c.stroke(); } break; // drum
      case 2: c.beginPath(); c.moveTo(0, 20); c.lineTo(-22, -6); c.quadraticCurveTo(0, -30, 22, -6); c.closePath(); fs(c, '#F6C9B8', 3); c.strokeStyle = '#C9967E'; c.lineWidth = 2; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, 18); c.lineTo(i * 9, -16); c.stroke(); } break; // shell
      case 3: tri(c, -24, 18, -6, -20, 10, 18); fs(c, '#B89B88', 3); tri(c, -2, 18, 12, -10, 26, 18); fs(c, '#C2A896', 3); c.strokeStyle = '#4FB8E8'; c.lineWidth = 4; c.beginPath(); c.moveTo(-6, -10); c.lineTo(-6, 16); c.stroke(); break; // mountain + falls
      case 4: c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 22); c.lineTo(0, -6); c.stroke(); for (let i = 0; i < 5; i++) { c.save(); c.translate(0, -8); c.rotate(-1.3 + i * 0.65); ell(c, 14, 0, 14, 4); fs(c, '#5FAE3A', 2.5); c.restore(); } ell(c, 0, -2, 6, 5); fs(c, '#8B4A1E', 2); break; // date palm
      case 5: c.beginPath(); c.moveTo(0, 24); c.quadraticCurveTo(-26, 0, 0, -24); c.quadraticCurveTo(26, 0, 0, 24); fs(c, '#6CC24A', 3); c.strokeStyle = '#3F8F2E'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 22); c.lineTo(0, -20); c.stroke(); break; // leaf
      case 6: ell(c, 0, 4, 12, 16); fs(c, '#E8A23A', 3); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, -4, -2, 3, 6); c.fill(); c.strokeStyle = '#7A5230'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -12); c.quadraticCurveTo(8, -24, 18, -22); c.stroke(); break; // gum arabic tear
      case 7: ell(c, 0, 4, 14, 18); fs(c, '#8B5A2B', 3); c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(14, -30, 20, -18); c.quadraticCurveTo(8, -14, 0, -14); fs(c, '#6CC24A', 2.5); c.fillStyle = '#FFE58A'; circ(c, -4, 2, 3); c.fill(); break; // glowing seed
      case 8: c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr2 = i % 2 ? 16 : 22; c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.closePath(); fs(c, '#C9853A', 3); circ(c, 0, 0, 7); fs(c, '#2F5F9A', 2.5); break; // gear
      case 9: c.beginPath(); c.moveTo(-18, 22); c.lineTo(-18, -4); c.arc(0, -4, 18, Math.PI, 0); c.lineTo(18, 22); c.closePath(); fs(c, '#E2D6C2', 3); c.beginPath(); c.moveTo(-8, 22); c.lineTo(-8, 0); c.arc(0, 0, 8, Math.PI, 0); c.lineTo(8, 22); c.closePath(); fs(c, '#2B3F6B', 2.5); break; // coral arch door
    }
    c.restore();
  }

  /* ============================================================ background scene */
  function palm(c, x, y, h, trunk, leaf) { ART.palm(c, x, y, h, { trunk, leaf }, h * 0.08); }
  function acacia(c, x, y, h, col) {
    c.strokeStyle = '#6B4A2A'; c.lineWidth = h * 0.06; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * 0.55); c.lineTo(x - h * 0.3, y - h * 0.85); c.moveTo(x, y - h * 0.55); c.lineTo(x + h * 0.35, y - h * 0.82); c.stroke();
    c.fillStyle = col; ell(c, x, y - h * 0.88, h * 0.62, h * 0.14); c.fill(); ell(c, x - h * 0.25, y - h * 0.95, h * 0.3, h * 0.1); c.fill();
  }
  function house(c, x, y, w, h, col, band, dome) {
    c.fillStyle = col; c.strokeStyle = 'rgba(43,26,18,.6)'; c.lineWidth = 3;
    c.fillRect(x, y - h, w, h); c.strokeRect(x, y - h, w, h);
    if (dome) { c.beginPath(); c.arc(x + w / 2, y - h, w * 0.32, Math.PI, 0); c.fill(); c.stroke(); }
    if (band) nubianBand(c, x, y - h + 10, w, 10, band);
    rr(c, x + w / 2 - 10, y - 34, 20, 34, 9); c.fillStyle = 'rgba(43,26,18,.65)'; c.fill();
    c.fillStyle = 'rgba(43,26,18,.45)'; c.fillRect(x + 12, y - h + 30, 12, 12); c.fillRect(x + w - 24, y - h + 30, 12, 12);
  }
  function boat(c, x, y, s, sail) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#7A5230'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.lineTo(30, 14); c.lineTo(-30, 14); c.closePath(); c.fill();
    c.fillStyle = sail || '#FBF3E2'; c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -80); c.quadraticCurveTo(36, -40, 34, -4); c.closePath(); c.fill();
    c.strokeStyle = '#5a3a20'; c.lineWidth = 3; c.beginPath(); c.moveTo(-30, -60); c.lineTo(10, -86); c.stroke();
    c.restore();
  }
  function lighthouse(c, x, y, s, lit) { c.save(); c.translate(x, y); c.scale(s, s); ART.drawLighthouse(c, 0, 0, 0.5, lit); c.restore(); }

  function scene(c, W, H, th) {
    const r = R(31 + th.id.length * 7);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, th.sky[0]); g.addColorStop(0.6, th.sky[1]); g.addColorStop(1, th.sky[2]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const horizon = H * 0.62, ground = H * 0.82;
    // sky bodies
    if (th.sun === 'sun' || th.sun === 'lowsun') { const sy = th.sun === 'sun' ? H * 0.18 : H * 0.5; const gg = c.createRadialGradient(W * 0.78, sy, 10, W * 0.78, sy, 220); gg.addColorStop(0, 'rgba(255,250,220,1)'); gg.addColorStop(0.2, 'rgba(255,236,170,.75)'); gg.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = gg; c.fillRect(0, 0, W, H); }
    if (th.sun === 'moon' || th.sun === 'redmoon') {
      for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; circ(c, r() * W, r() * H * 0.55, r() * 2.2 + 0.5); c.fill(); }
      if (th.sun === 'moon') { c.fillStyle = '#F4F1E6'; circ(c, W * 0.8, H * 0.18, 50); c.fill(); c.fillStyle = th.sky[0]; circ(c, W * 0.8 + 22, H * 0.16, 46); c.fill(); }
      else { const gg = c.createRadialGradient(W * 0.7, H * 0.22, 10, W * 0.7, H * 0.22, 180); gg.addColorStop(0, 'rgba(230,80,70,1)'); gg.addColorStop(0.4, 'rgba(210,60,60,.9)'); gg.addColorStop(0.42, 'rgba(210,60,60,.25)'); gg.addColorStop(1, 'rgba(210,60,60,0)'); c.fillStyle = gg; c.fillRect(0, 0, W, H); }
    }
    if (th.sun !== 'moon' && th.sun !== 'redmoon') for (let i = 0; i < 6; i++) { const cx = r() * W, cy = 40 + r() * H * 0.25; c.fillStyle = 'rgba(255,255,255,.85)'; [[0, 0, 40], [40, -14, 50], [90, 0, 38], [45, 12, 40]].forEach(a => { circ(c, cx + a[0], cy + a[1], a[2]); c.fill(); }); }
    // far layer
    c.fillStyle = th.farC;
    const f = th.far;
    if (f === 'granite') { for (let i = 0; i < 7; i++) { const x = i * W / 6 + r() * 60, h = 180 + r() * 160; c.beginPath(); c.moveTo(x - 140, horizon); c.bezierCurveTo(x - 130, horizon - h * 1.1, x + 130, horizon - h * 1.1, x + 140, horizon); c.fill(); } }
    else if (f === 'cliffs') { c.beginPath(); c.moveTo(0, horizon); for (let x = 0; x <= W; x += 120) { const h = 90 + r() * 70; c.lineTo(x, horizon - h); c.lineTo(x + 100, horizon - h); } c.lineTo(W, horizon); c.fill(); }
    else if (f === 'dunes' || f === 'redhills' || f === 'fields' || f === 'jungle') {
      c.beginPath(); c.moveTo(0, horizon); for (let x = 0; x <= W; x += 30) c.lineTo(x, horizon - 70 - Math.sin(x / W * Math.PI * 5) * 40 - Math.sin(x / W * 13) * 15); c.lineTo(W, horizon); c.fill();
      if (f === 'jungle') for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? '#6E9A7A' : '#7FA98A'; circ(c, r() * W, horizon - 90 - r() * 70, 50 + r() * 40); c.fill(); }
      if (f === 'fields') for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#B8D88A' : '#D9D27A'; c.fillRect(i * W / 8, horizon - 30, W / 8, 30); }
    }
    else { // skylines
      let x = 20;
      while (x < W - 60) {
        const k = r();
        if (f === 'factory') { if (k < 0.35) { c.fillRect(x, horizon - 200 - r() * 80, 26, 400); x += 60; } else { const w = 120 + r() * 80; c.fillRect(x, horizon - 110, w, 200); c.beginPath(); for (let i = 0; i < 3; i++) { c.moveTo(x + i * w / 3, horizon - 110); c.lineTo(x + i * w / 3 + w / 3, horizon - 140); c.lineTo(x + i * w / 3 + w / 3, horizon - 110); } c.fill(); x += w + 30; } continue; }
        if (f === 'ruins') { const w = 70 + r() * 70, h = 90 + r() * 140; c.fillRect(x, horizon - h, w, h + 50); for (let i = 0; i < w / 16; i++) c.fillRect(x + i * 16, horizon - h - 12, 9, 12); x += w + 15; continue; }
        if (k < 0.25 || f === 'domes' && k < 0.45) { const w = 80 + r() * 50; c.fillRect(x, horizon - 70, w, 200); c.beginPath(); c.arc(x + w / 2, horizon - 70, w * 0.38, Math.PI, 0); c.fill(); x += w + 25; }
        else if (k < 0.45) { c.fillRect(x, horizon - 210, 14, 300); tri(c, x - 4, horizon - 210, x + 7, horizon - 245, x + 18, horizon - 210); c.fill(); c.fillRect(x - 6, horizon - 160, 26, 8); x += 50; }
        else if (k < 0.7) { const w = 50 + r() * 50, h = 60 + r() * 110; c.fillRect(x, horizon - h, w, 200); x += w + 12; }
        else { palm(c, x + 20, horizon + 10, 110, th.farC, th.farC); x += 60; }
      }
    }
    // haze
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, horizon - 40, W, H);
    // water band
    if (th.water) {
      if (th.id === 'khartoum') { c.fillStyle = th.water[0]; c.fillRect(0, horizon, W / 2, ground - horizon); c.fillStyle = th.water[1]; c.fillRect(W / 2, horizon, W / 2, ground - horizon); const gg = c.createLinearGradient(W / 2 - 80, 0, W / 2 + 80, 0); gg.addColorStop(0, th.water[0]); gg.addColorStop(1, th.water[1]); c.fillStyle = gg; c.fillRect(W / 2 - 80, horizon, 160, ground - horizon); }
      else { const gg = c.createLinearGradient(0, horizon, 0, ground); gg.addColorStop(0, th.water[0]); gg.addColorStop(1, th.water[1]); c.fillStyle = gg; c.fillRect(0, horizon, W, ground - horizon); }
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = r() * W, y = horizon + 10 + r() * (ground - horizon - 20); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30 + r() * 30, y); c.stroke(); }
    } else { c.fillStyle = th.id === 'atbara' ? '#C99A6A' : '#D49A5E'; c.fillRect(0, horizon, W, ground - horizon); }
    // mid layer
    const cols = ['#E7C089', '#E8A878', '#F0D7A8', '#C9D8E0', '#E6B77E', '#B9DCE8'];
    const bands = [['#2A9D8F', '#D8483B'], ['#2A6FBF', '#E2B33C'], ['#D8483B', '#E2B33C']];
    const mid = th.mid, base = horizon + 8;
    for (let i = 0; i < 14; i++) {
      const x = 60 + i * (W - 120) / 13 + (r() - 0.5) * 60;
      const what = mid[i % mid.length];
      switch (what) {
        case 'palms': palm(c, x, base + 6, 150 + r() * 60, '#8E6A45', '#4E9A44'); break;
        case 'houses': house(c, x - 50, base, 100 + r() * 30, 80 + r() * 50, cols[i % cols.length], bands[i % 3]); break;
        case 'nubian': house(c, x - 50, base, 110, 80 + r() * 30, ['#F2D24B', '#7FB8E0', '#F08A7A', '#FFFFFF'][i % 4], [['#2B3F8C', '#F08A24', '#FFFFFF']][0], r() < 0.5); break;
        case 'coralhouses': house(c, x - 55, base, 110, 140 + r() * 70, '#D8CDB8', null); c.fillStyle = '#8B5A2B'; c.fillRect(x - 30, base - 120, 60, 40); c.strokeStyle = INK; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(x - 30 + k * 10, base - 120); c.lineTo(x - 30 + k * 10, base - 80); c.stroke(); } break;
        case 'awnings': for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#FFF1D6' : ['#D8483B', '#2A6FBF', '#E2B33C'][i % 3]; c.fillRect(x - 60 + k * 15, base - 60, 15, 18); } c.fillStyle = '#8B5A2B'; c.fillRect(x - 60, base - 42, 6, 42); c.fillRect(x + 54, base - 42, 6, 42); c.fillStyle = '#C9894B'; ell(c, x - 20, base - 8, 14, 9); c.fill(); ell(c, x + 14, base - 8, 14, 9); c.fill(); break;
        case 'boats': case 'dhows': boat(c, x, base + 40, what === 'dhows' ? 1.4 : 1); break;
        case 'bridge': c.strokeStyle = '#6E7B88'; c.lineWidth = 8; c.beginPath(); c.moveTo(x - 160, base - 30); c.lineTo(x + 160, base - 30); c.stroke(); for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x - 120 + k * 80, base + 10, 40, Math.PI, 0); c.stroke(); } break;
        case 'fabrics': c.strokeStyle = '#7A5230'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 90, base - 120); c.quadraticCurveTo(x, base - 100, x + 90, base - 120); c.stroke(); for (let k = 0; k < 5; k++) { c.fillStyle = ['#D8483B', '#2B3F8C', '#E2B33C', '#19A89F', '#F08A24'][k]; c.fillRect(x - 80 + k * 34, base - 112 + Math.abs(k - 2) * -3, 26, 60); nubianBand(c, x - 80 + k * 34, base - 70, 26, 8, ['#FFF1D6']); } break;
        case 'lanterns': c.strokeStyle = '#5a3a20'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, base - 170); c.lineTo(x, base - 140); c.stroke(); c.fillStyle = 'rgba(255,216,107,.35)'; circ(c, x, base - 125, 30); c.fill(); rr(c, x - 10, base - 140, 20, 28, 5); fs(c, '#FFD86B', 3); break;
        case 'drums': [[-20, '#B9663C'], [16, '#8B4A28']].forEach(d => { rr(c, x + d[0] - 16, base - 44, 32, 44, 8); fs(c, d[1], 3); ell(c, x + d[0], base - 44, 16, 6); fs(c, '#F3E3C0', 2.5); }); break;
        case 'lighthouse': lighthouse(c, x, base + 10, 0.65, th.id === 'suakin'); break;
        case 'corals': [['#F08A7A', 40], ['#F2C230', 30], ['#B07AD8', 34]].forEach((k, j) => { c.strokeStyle = k[0]; c.lineWidth = 8; c.lineCap = 'round'; const bx = x - 30 + j * 30; c.beginPath(); c.moveTo(bx, base + 40); c.lineTo(bx, base + 40 - k[1]); c.moveTo(bx, base + 40 - k[1] * 0.5); c.lineTo(bx - 12, base + 40 - k[1] * 0.9); c.moveTo(bx, base + 40 - k[1] * 0.6); c.lineTo(bx + 12, base + 40 - k[1]); c.stroke(); }); break;
        case 'falls': c.fillStyle = '#B89B88'; c.fillRect(x - 60, base - 170, 120, 170); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x - 60, base - 170, 120, 170); c.fillStyle = '#BDEBFF'; c.fillRect(x - 20, base - 170, 40, 175); c.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 5; k++) c.fillRect(x - 16 + k * 8, base - 165, 3, 170); break;
        case 'trees': case 'orchard': c.fillStyle = '#6B4A2A'; c.fillRect(x - 6, base - 60, 12, 60); c.fillStyle = '#4E9A44'; circ(c, x, base - 80, 46); c.fill(); if (what === 'orchard') { c.fillStyle = '#F08A24'; for (let k = 0; k < 6; k++) { circ(c, x - 30 + r() * 60, base - 110 + r() * 50, 6); c.fill(); } } break;
        case 'ropebridge': c.strokeStyle = '#8B5A2B'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 120, base - 140); c.quadraticCurveTo(x, base - 100, x + 120, base - 140); c.stroke(); for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(x - 110 + k * 28, base - 130 + Math.sin(k / 8 * Math.PI) * 32); c.lineTo(x - 110 + k * 28, base - 110 + Math.sin(k / 8 * Math.PI) * 32); c.stroke(); } break;
        case 'gardens': case 'crops': for (let k = 0; k < 8; k++) { c.strokeStyle = what === 'crops' ? '#C9B24A' : '#5FAE3A'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 60 + k * 16, base); c.lineTo(x - 64 + k * 16, base - 40 - (k % 3) * 8); c.stroke(); c.fillStyle = what === 'crops' ? '#E8C84A' : '#F08AB0'; circ(c, x - 64 + k * 16, base - 44 - (k % 3) * 8, 4); c.fill(); } break;
        case 'temple': c.fillStyle = '#E2C28C'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 80, base); c.lineTo(x - 66, base - 160); c.lineTo(x + 66, base - 160); c.lineTo(x + 80, base); c.closePath(); c.fill(); c.stroke(); rr(c, x - 20, base - 80, 40, 80, 4); c.fillStyle = '#6B4A2A'; c.fill(); for (let k = 0; k < 2; k++) { c.fillStyle = '#E2C28C'; c.fillRect(x + 100 + k * 40, base - 140, 22, 140); c.strokeRect(x + 100 + k * 40, base - 140, 22, 140); } break;
        case 'dunes': c.fillStyle = '#E9B870'; c.beginPath(); c.moveTo(x - 160, base + 10); c.quadraticCurveTo(x - 40, base - 90, x + 160, base + 10); c.fill(); break;
        case 'waterwheel': c.strokeStyle = '#7A5230'; c.lineWidth = 7; circ(c, x, base - 70, 70); c.stroke(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(x, base - 70); c.lineTo(x + Math.cos(a) * 70, base - 70 + Math.sin(a) * 70); c.stroke(); } break;
        case 'canals': c.fillStyle = '#7FE0D8'; c.fillRect(x - 90, base - 6, 180, 12); c.strokeStyle = '#8E6E4A'; c.lineWidth = 3; c.strokeRect(x - 90, base - 6, 180, 12); break;
        case 'acacia': acacia(c, x, base + 6, 170 + r() * 50, '#6E8A3E'); break;
        case 'camels': for (let k = 0; k < 4; k++) { const cx = x - 60 + k * 36; c.fillStyle = '#6B4A2A'; ell(c, cx, base - 26, 14, 8); c.fill(); circ(c, cx - 2, base - 34, 6); c.fill(); c.fillRect(cx + 10, base - 44, 4, 16); c.fillRect(cx + 10, base - 46, 9, 5); c.fillRect(cx - 10, base - 20, 3, 20); c.fillRect(cx + 7, base - 20, 3, 20); } break;
        case 'towers': c.strokeStyle = '#7A5230'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 30, base); c.lineTo(x - 18, base - 170); c.moveTo(x + 30, base); c.lineTo(x + 18, base - 170); c.moveTo(x - 26, base - 60); c.lineTo(x + 26, base - 110); c.moveTo(x + 26, base - 60); c.lineTo(x - 26, base - 110); c.stroke(); c.fillStyle = '#A8723E'; c.fillRect(x - 32, base - 190, 64, 22); c.fillStyle = '#FFE58A'; star5(c, x, base - 210, 14, 6); c.fill(); break;
        case 'flags': c.strokeStyle = '#5a3a20'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - 140); c.stroke(); c.fillStyle = '#D8483B'; c.beginPath(); c.moveTo(x, base - 140); c.quadraticCurveTo(x + 30, base - 146, x + 60, base - 132); c.lineTo(x + 60, base - 110); c.quadraticCurveTo(x + 30, base - 120, x, base - 112); c.fill(); c.fillStyle = '#2E9E4F'; c.fillRect(x + 2, base - 124, 56, 6); break;
        case 'bigtrees': c.fillStyle = '#5A3A22'; c.fillRect(x - 16, base - 220, 32, 220); c.fillStyle = '#3F7F3A'; circ(c, x, base - 240, 90); c.fill(); c.fillStyle = '#4E9A44'; circ(c, x - 50, base - 210, 60); c.fill(); break;
        case 'vines': c.strokeStyle = '#3F8F2E'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 30, 120, x - 10, 260); c.stroke(); for (let k = 0; k < 6; k++) { c.fillStyle = '#5FAE3A'; ell(c, x + Math.sin(k) * 14, 30 + k * 40, 10, 5, 0.6); c.fill(); } break;
        case 'birds': [['#D8483B', '#2A6FBF'], ['#F2C230', '#2E9E4F']].forEach((b, j) => { c.fillStyle = b[0]; ell(c, x + j * 40, base - 260 - j * 30, 12, 7); c.fill(); c.fillStyle = b[1]; tri(c, x + j * 40 - 4, base - 262 - j * 30, x + j * 40 - 22, base - 280 - j * 30, x + j * 40 + 6, base - 266 - j * 30); c.fill(); }); break;
        case 'rain': c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; for (let k = 0; k < 40; k++) { const rx = x - 80 + r() * 160, ry = r() * H * 0.8; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 6, ry + 26); c.stroke(); } break;
        case 'railbridge': c.strokeStyle = '#4E5560'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 200, base - 90); c.lineTo(x + 200, base - 90); c.stroke(); for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(x - 200 + k * 50, base - 90); c.lineTo(x - 175 + k * 50, base - 140); c.lineTo(x - 150 + k * 50, base - 90); c.stroke(); } c.beginPath(); c.moveTo(x - 200, base - 140); c.lineTo(x + 200, base - 140); c.stroke(); break;
        case 'train': c.fillStyle = '#3A3F48'; rr(c, x - 90, base - 70, 110, 50, 8); c.fill(); c.fillRect(x - 70, base - 110, 22, 40); c.fillStyle = '#7A3A2A'; rr(c, x + 30, base - 66, 80, 46, 6); c.fill(); c.fillStyle = '#FFE58A'; for (let k = 0; k < 3; k++) c.fillRect(x + 38 + k * 24, base - 58, 14, 12); c.fillStyle = INK; for (let k = 0; k < 5; k++) { circ(c, x - 75 + k * 40, base - 16, 12); c.fill(); } c.fillStyle = 'rgba(240,240,240,.85)'; for (let k = 0; k < 4; k++) { circ(c, x - 60 - k * 20, base - 125 - k * 18, 14 + k * 5); c.fill(); } break;
        case 'gears': c.fillStyle = '#8C6A4A'; c.beginPath(); for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12, rr2 = k % 2 ? 50 : 62; c.lineTo(x + Math.cos(a) * rr2, base - 120 + Math.sin(a) * rr2); } c.closePath(); c.fill(); c.fillStyle = th.sky[2]; circ(c, x, base - 120, 18); c.fill(); break;
        case 'chimneys': c.fillStyle = '#6E4A3A'; c.fillRect(x - 14, base - 240, 28, 240); c.fillStyle = 'rgba(230,230,230,.8)'; for (let k = 0; k < 4; k++) { circ(c, x + k * 18, base - 260 - k * 26, 16 + k * 6); c.fill(); } break;
        case 'cranes': c.strokeStyle = '#E2B33C'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - 220); c.lineTo(x + 140, base - 220); c.moveTo(x, base - 200); c.lineTo(x - 50, base - 220); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(x + 120, base - 220); c.lineTo(x + 120, base - 150); c.stroke(); break;
        case 'mist': c.fillStyle = 'rgba(200,205,220,.5)'; for (let k = 0; k < 4; k++) { circ(c, x - 60 + k * 40, base - 20 - (k % 2) * 16, 40); c.fill(); } break;
      }
    }
    // ground strip from the city's tiles
    const S = 64;
    for (let x = 0; x < W; x += S) { tile(c, x, ground, S, th, 'top'); tile(c, x, ground + S, S, th, 'fill'); }
    // a few platforms to suggest gameplay
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) tile(c, W * (0.18 + i * 0.3) + k * S, ground - S * (2.4 + (i % 2)), S, th, k === 1 ? 'box' : (i === 1 ? 'plat' : 'block'));
  }

  window.REFS = { tile, roundBtn, pillBtn, panel, hudPill, mapNode, symbol, scene, star5 };
})();
