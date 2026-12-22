// Everything visual that is drawn by code: rug patterns, fictional banknotes, shop logo, ground tiles.
import { mulberry32 } from './rng.js';
import { BRAND_PALETTES } from './content.js';

// Traditional dye palettes: [field, main ground, light, accent, outline, extra]
const PALETTES = [
  ['#9b2226', '#1d3557', '#f1e6d0', '#e0a526', '#2b1a12', '#2a7f7a'], // madder & indigo
  ['#1d3557', '#a4161a', '#f3ead7', '#d9a441', '#14110f', '#6a994e'],
  ['#7b2d26', '#f1e6d0', '#e9d8a6', '#1d4e89', '#2b1a12', '#c97b84'],
  ['#264653', '#e76f51', '#f4e9cd', '#e9c46a', '#1a1a1a', '#2a9d8f'],
  ['#5e1b3d', '#efe3c8', '#f2c14e', '#2f5d8a', '#22121a', '#7c8c5a'],
  ['#4a2c1d', '#c8553d', '#f0e2c0', '#588157', '#1b120c', '#dda15e'],
  ['#0f4c5c', '#e36414', '#fbf3e4', '#fb8b24', '#1a1a1a', '#9a031e'],
];
// The bright multicoloured geometric rug from the reference video.
const VIDEO_PAL = ['#c62828', '#f9c22e', '#1e5aa8', '#2e8b57', '#f57c00', '#f5efe0', '#1b1b1b'];

export function rugCanvas(spec, px = 1024) {
  const r = mulberry32(spec.seed ^ 0x9e3779b9);
  const W = px, H = Math.min(2048, Math.round(px * spec.h / spec.w));
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  const pal = PALETTES[r.int(PALETTES.length)].slice();
  if (r.chance(0.4)) [pal[0], pal[1]] = [pal[1], pal[0]];
  const [A, B, C, D, O, X] = pal;
  const u = W / 100; // design unit: 1% of the width
  const bw = u * 11;
  const poly = (pts, fill, stroke, lw = u * 0.5) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
  const rect = (x, y, w, h, fill) => { g.fillStyle = fill; g.fillRect(x, y, w, h); };
  const diamond = (x, y, w, h, fill, stroke) => poly([x, y - h, x + w, y, x, y + h, x - w, y], fill, stroke);
  // stepped (knotted-looking) diamond: what a diamond looks like when woven knot by knot
  const stepDiamond = (x, y, w, h, st, fill) => { const n = Math.max(2, Math.round(h / st)); g.fillStyle = fill;
    for (let k = -n; k <= n; k++) { const hw = w * (1 - Math.abs(k) / n); if (hw > 0) g.fillRect(x - hw, y + k * st - st / 2, hw * 2, st + 0.5); } };
  const star8 = (x, y, rr, fill, stroke) => { const pts = []; for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8 - Math.PI / 2, q = k % 2 ? rr * 0.55 : rr; pts.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } poly(pts, fill, stroke, u * 0.35); };
  const rosette = (x, y, rr, c1, c2, c3) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.fillStyle = c1; g.beginPath(); g.ellipse(x + Math.cos(a) * rr * 0.55, y + Math.sin(a) * rr * 0.55, rr * 0.45, rr * 0.22, a, 0, 7); g.fill(); }
    g.fillStyle = c2; g.beginPath(); g.arc(x, y, rr * 0.38, 0, 7); g.fill(); g.fillStyle = c3; g.beginPath(); g.arc(x, y, rr * 0.16, 0, 7); g.fill(); };
  // sawtooth guard stripe between two colours, along a rectangle inset from the edge
  const guard = (inset, w, c1, c2) => {
    rect(inset, inset, W - 2 * inset, w, c1); rect(inset, H - inset - w, W - 2 * inset, w, c1); rect(inset, inset, w, H - 2 * inset, c1); rect(W - inset - w, inset, w, H - 2 * inset, c1);
    g.fillStyle = c2; const t = w * 0.9;
    for (let x = inset; x < W - inset - t; x += t) { poly([x, inset + w, x + t / 2, inset + w * 0.15, x + t, inset + w], c2); poly([x, H - inset - w, x + t / 2, H - inset - w * 0.15, x + t, H - inset - w], c2); }
    for (let y = inset; y < H - inset - t; y += t) { poly([inset + w, y, inset + w * 0.15, y + t / 2, inset + w, y + t], c2); poly([W - inset - w, y, W - inset - w * 0.15, y + t / 2, W - inset - w, y + t], c2); }
  };
  // main border: ground colour band carrying alternating rosettes and small stepped diamonds
  const mainBorder = (inset, w, ground, m1, m2, m3) => {
    rect(inset, inset, W - 2 * inset, w, ground); rect(inset, H - inset - w, W - 2 * inset, w, ground); rect(inset, inset, w, H - 2 * inset, ground); rect(W - inset - w, inset, w, H - 2 * inset, ground);
    const step = w * 1.25, nx = Math.max(3, Math.floor((W - 2 * inset) / step)), ny = Math.max(3, Math.floor((H - 2 * inset) / step));
    const mot = (x, y, k) => (k % 2 ? stepDiamond(x, y, w * 0.26, w * 0.3, u * 0.7, m2) : rosette(x, y, w * 0.33, m1, m3, m2));
    for (let i = 0; i < nx; i++) { const x = inset + (i + 0.5) * (W - 2 * inset) / nx; mot(x, inset + w / 2, i); mot(x, H - inset - w / 2, i); }
    for (let j = 1; j < ny - 1; j++) { const y = inset + (j + 0.5) * (H - 2 * inset) / ny; mot(inset + w / 2, y, j); mot(W - inset - w / 2, y, j); }
    // a thin vine joining the motifs
    g.strokeStyle = m1; g.lineWidth = u * 0.35; g.setLineDash([u * 1.2, u * 0.8]); g.strokeRect(inset + w * 0.5, inset + w * 0.5, W - 2 * inset - w, H - 2 * inset - w); g.setLineDash([]);
  };
  const frame = (field) => { // outline + guards + main border, returns inner inset
    rect(0, 0, W, H, O);
    guard(u * 0.8, u * 2.2, D, O);
    mainBorder(u * 3, bw - u * 5.5, field === B ? A : B, C, D, X);
    guard(bw - u * 2.5, u * 2.2, C, O);
    return bw - u * 0.3;
  };
  const p = spec.pattern;
  if (p === 'bursh') { // Sudanese palm-leaf mat: woven straw strips with dyed bands
    const straw = ['#d8b878', '#cfae6c', '#e2c58b'], bands = ['#9b2226', '#1b1b1b', '#2e6b3a', '#c56a1b'];
    rect(0, 0, W, H, straw[0]);
    const sw = u * 3.2; let k = 0;
    for (let y = 0; y < H; y += sw, k++) {
      const band = (k % 9 === 3 || k % 9 === 4) ? bands[(k / 9 | 0) % bands.length] : null;
      for (let x = 0, j = 0; x < W; x += sw, j++) {
        const over = (j + k) % 2 === 0;
        g.fillStyle = band || straw[(j * 7 + k * 3) % 3]; g.fillRect(x, y, sw, sw);
        g.fillStyle = over ? 'rgba(255,240,200,.18)' : 'rgba(60,35,10,.22)'; g.fillRect(over ? x : x, over ? y : y + sw * 0.45, over ? sw : sw, over ? sw * 0.25 : sw * 0.55);
      }
      if (k % 9 === 6) for (let x = sw; x < W; x += sw * 4) stepDiamond(x, y + sw / 2, sw * 1.6, sw * 1.2, sw * 0.4, bands[k % bands.length]);
    }
  } else if (p === 'stripes') {
    rect(0, 0, W, H, C); let y = 0, k = 0;
    while (y < H) {
      const h = u * r.range(5, 13), col = [A, B, D, X, C][k % 5];
      rect(0, y, W, h, col);
      if (h > u * 8) for (let x = u * 3; x < W; x += u * 6) (k % 2 ? diamond(x, y + h / 2, u * 1.6, h * 0.3, C) : star8(x, y + h / 2, h * 0.28, D));
      rect(0, y + h - u * 0.6, W, u * 0.6, O); y += h; k++;
    }
    guard(0, u * 2.4, O, D);
  } else if (p === 'geo') { // bold multicoloured geometric (like the rug in the reference video)
    const P = VIDEO_PAL, s = u * 14;
    rect(0, 0, W, H, P[6]);
    for (let y = 0, j = 0; y < H; y += s, j++) for (let x = 0, i = 0; x < W; x += s, i++) {
      const c1 = P[(i * 3 + j * 2) % 5], c2 = P[(i * 3 + j * 2 + 2) % 5], m = u * 0.5;
      const t = (i + 2 * j + r.int(2)) % 4;
      rect(x + m, y + m, s - 2 * m, s - 2 * m, c1);
      if (t === 0) poly([x + m, y + m, x + s - m, y + m, x + m, y + s - m], c2);
      else if (t === 1) poly([x + s / 2, y + m, x + s - m, y + s / 2, x + s / 2, y + s - m, x + m, y + s / 2], c2);
      else if (t === 2) { rect(x + m, y + s / 2, s - 2 * m, s / 2 - m, c2); g.fillStyle = P[5]; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * 0.14, 0, 7); g.fill(); }
      else { poly([x + s - m, y + m, x + s - m, y + s - m, x + m, y + s - m], c2); rect(x + s * 0.38, y + s * 0.38, s * 0.24, s * 0.24, P[5]); }
    }
    guard(0, u * 3, P[6], P[1]);
  } else if (p === 'kilim') {
    const inner = frame(A);
    rect(inner, inner, W - 2 * inner, H - 2 * inner, C);
    const cols = 3, cw = (W - 2 * inner) / cols, rows = Math.max(3, Math.round((H - 2 * inner) / cw)), ch = (H - 2 * inner) / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = inner + (i + 0.5) * cw, y = inner + (j + 0.5) * ch, alt = (i + j) % 2;
      stepDiamond(x, y, cw * 0.46, ch * 0.46, u * 1.1, alt ? A : B);
      stepDiamond(x, y, cw * 0.32, ch * 0.32, u * 1.1, D);
      stepDiamond(x, y, cw * 0.2, ch * 0.2, u * 1.1, alt ? B : A);
      star8(x, y, Math.min(cw, ch) * 0.1, C, O);
      for (const sx of [-1, 1]) { rect(x + sx * cw * 0.46 - u, y - u * 0.6, u * 2, u * 1.2, O); } // latch hooks
    }
  } else if (p === 'prayer') {
    const inner = frame(A);
    rect(inner, inner, W - 2 * inner, H - 2 * inner, B);
    const x0 = inner + u * 4, x1 = W - inner - u * 4, top = inner + (H - 2 * inner) * 0.18, base = H - inner - u * 4;
    g.fillStyle = A; g.beginPath(); g.moveTo(x0, base); g.lineTo(x0, top + (x1 - x0) * 0.35);
    for (let k = 0; k <= 6; k++) { const t = k / 6, x = x0 + (x1 - x0) * t * 0.5, yy = top + (x1 - x0) * 0.35 * (1 - Math.sin(t * Math.PI / 2)); g.lineTo(Math.round(x / (u * 1.5)) * u * 1.5, Math.round(yy / (u * 1.5)) * u * 1.5); }
    for (let k = 6; k >= 0; k--) { const t = k / 6, x = x1 - (x1 - x0) * t * 0.5, yy = top + (x1 - x0) * 0.35 * (1 - Math.sin(t * Math.PI / 2)); g.lineTo(Math.round(x / (u * 1.5)) * u * 1.5, Math.round(yy / (u * 1.5)) * u * 1.5); }
    g.lineTo(x1, base); g.closePath(); g.fill(); g.strokeStyle = D; g.lineWidth = u * 1.2; g.stroke();
    // hanging lamp, columns and a field of small flowers
    const lx = W / 2, ly = top + (x1 - x0) * 0.5; g.strokeStyle = D; g.lineWidth = u * 0.5; g.beginPath(); g.moveTo(lx, top + u * 4); g.lineTo(lx, ly - u * 4); g.stroke();
    poly([lx - u * 4, ly - u * 3, lx + u * 4, ly - u * 3, lx + u * 2.5, ly + u * 4, lx - u * 2.5, ly + u * 4], D, O); rect(lx - u * 1.5, ly + u * 4, u * 3, u * 1.5, C);
    for (const cx of [x0 + u * 4, x1 - u * 4]) { rect(cx - u * 1.2, top + (x1 - x0) * 0.3, u * 2.4, base - top - (x1 - x0) * 0.3, C); rect(cx - u * 2.2, base - u * 2, u * 4.4, u * 2, D); }
    for (let k = 0; k < 18; k++) rosette(r.range(x0 + u * 9, x1 - u * 9), r.range(ly + u * 10, base - u * 6), u * 2.2, D, C, X);
  } else { // medallion / floral
    const inner = frame(A);
    rect(inner, inner, W - 2 * inner, H - 2 * inner, A);
    const fx0 = inner, fy0 = inner, fw = W - 2 * inner, fh = H - 2 * inner;
    if (p === 'floral') { // vine scrolls with flowers
      g.strokeStyle = D; g.lineWidth = u * 0.6;
      for (let k = 0; k < 14; k++) { g.beginPath(); let x = fx0 + r() * fw, y = fy0 + r() * fh; g.moveTo(x, y); for (let q = 0; q < 4; q++) { const nx = x + r.range(-1, 1) * u * 14, ny = y + r.range(-1, 1) * u * 14; g.quadraticCurveTo(x + r.range(-1, 1) * u * 10, y + r.range(-1, 1) * u * 10, nx, ny); x = nx; y = ny; } g.stroke(); }
      for (let k = 0; k < 46; k++) rosette(fx0 + u * 4 + r() * (fw - u * 8), fy0 + u * 4 + r() * (fh - u * 8), u * r.range(1.6, 3.2), [C, D, X][k % 3], B, C);
    } else for (let y = fy0 + u * 5, j = 0; y < fy0 + fh; y += u * 9, j++) for (let x = fx0 + u * (j % 2 ? 9 : 4.5), i = 0; x < fx0 + fw; x += u * 9, i++) (i + j) % 3 ? diamond(x, y, u * 1.2, u * 1.5, D) : star8(x, y, u * 1.8, C, O);
    // lobed central medallion with pendants
    const mx = W / 2, my = H / 2, R = Math.min(fw * 0.36, fh * 0.26);
    const lobe = (rr, fill, stroke) => { const pts = []; for (let k = 0; k < 64; k++) { const a = k / 64 * Math.PI * 2, q = rr * (1 + 0.09 * Math.cos(a * 8)); pts.push(mx + Math.cos(a) * q * 1.05, my + Math.sin(a) * q * (fh / fw > 1.2 ? 1.25 : 1)); } poly(pts, fill, stroke, u * 0.8); };
    for (const sy of [-1, 1]) { diamond(mx, my + sy * R * 1.5, R * 0.28, R * 0.34, C, O); star8(mx, my + sy * R * 1.5, R * 0.12, D, O); }
    lobe(R, B, D); lobe(R * 0.72, C, O); lobe(R * 0.46, A, D); star8(mx, my, R * 0.3, D, O); rosette(mx, my, R * 0.15, B, C, A);
    for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { // quarter medallions in the corners
      const x = sx ? fx0 + fw : fx0, y = sy ? fy0 + fh : fy0, q = R * 0.7;
      g.save(); g.beginPath(); g.rect(fx0, fy0, fw, fh); g.clip();
      g.fillStyle = B; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); g.strokeStyle = D; g.lineWidth = u * 0.8; g.stroke();
      g.fillStyle = C; g.beginPath(); g.arc(x, y, q * 0.6, 0, 7); g.fill(); g.restore();
    }
  }
  // faint knot grain so flat areas are never perfectly flat (the shader adds per-knot variation)
  const img = g.getImageData(0, 0, W, H), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 10; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(img, 0, 0);
  return c;
}

// Fictional banknote: clearly a game prop, no real-note layout or security features.
const NOTE_COL = { 500: ['#2a9d8f', '#e8f6f3'], 1000: ['#c47a3d', '#fbf0e3'], 5000: ['#3d5a80', '#e6eef7'], 10000: ['#8e1b4a', '#fbe9f1'] };
export function noteCanvas(value, digits = (n) => String(n)) {
  const c = document.createElement('canvas'); c.width = 220; c.height = 104;
  const g = c.getContext('2d'), [main, bg] = NOTE_COL[value] || ['#555', '#eee'];
  g.fillStyle = bg; g.fillRect(0, 0, 220, 104);
  g.strokeStyle = main; g.lineWidth = 5; g.strokeRect(5, 5, 210, 94);
  g.lineWidth = 1; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(165, 52, 8 + i * 5, 0, 7); g.globalAlpha = 0.25; g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = main; g.beginPath(); g.moveTo(165, 26); g.lineTo(190, 52); g.lineTo(165, 78); g.lineTo(140, 52); g.closePath(); g.fill();
  g.fillStyle = bg; g.beginPath(); g.moveTo(165, 38); g.lineTo(179, 52); g.lineTo(165, 66); g.lineTo(151, 52); g.closePath(); g.fill();
  g.fillStyle = main; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px Cairo, sans-serif'; g.fillText(digits(value), 16, 44);
  g.font = '700 13px Cairo, sans-serif'; g.fillText('SDG', 16, 72);
  g.font = '700 10px Cairo, sans-serif'; g.textAlign = 'center'; g.fillText('عملة لعبة • GAME PROP', 110, 90);
  return c;
}

export const LOGO_ICONS = ['💧', '🧵', '✨', '🕌', '🌙', '🪣'];
export function logoCanvas(brand, size = 256, lang = 'ar') {
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size;
  const g = c.getContext('2d'), pal = BRAND_PALETTES[brand.palette % BRAND_PALETTES.length];
  g.fillStyle = pal[0];
  const rad = brand.sign === 1 ? size * 0.5 : brand.sign === 2 ? 0 : size * 0.16;
  g.beginPath(); g.roundRect(4, 4, size * 2 - 8, size - 8, rad); g.fill();
  g.strokeStyle = pal[3]; g.lineWidth = size * 0.035; g.stroke();
  // rug-in-a-droplet mark
  const cx = size * 0.36, cy = size * 0.5, s = size * 0.26;
  g.fillStyle = pal[2]; g.beginPath(); g.moveTo(cx, cy - s * 1.25); g.bezierCurveTo(cx + s * 1.3, cy, cx + s, cy + s, cx, cy + s);
  g.bezierCurveTo(cx - s, cy + s, cx - s * 1.3, cy, cx, cy - s * 1.25); g.fill();
  g.fillStyle = pal[1]; g.font = `${size * 0.26}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(LOGO_ICONS[brand.icon % LOGO_ICONS.length], cx, cy + s * 0.15);
  const name = (lang === 'en' ? brand.nameEn || brand.nameAr : brand.nameAr || brand.nameEn) || '';
  g.fillStyle = pal[1]; let fs = size * 0.2; g.font = `900 ${fs}px Cairo, sans-serif`;
  while (g.measureText(name).width > size * 1.15 && fs > 10) { fs -= 2; g.font = `900 ${fs}px Cairo, sans-serif`; }
  g.fillText(name, size * 1.3, cy);
  return c;
}

// Floor texture set: colour, normal (from a height field) and roughness. kind: yard | shop | hall
export function groundMaps(kind) {
  const N = 512, r = mulberry32(kind === 'shop' ? 5 : kind === 'hall' ? 7 : 9);
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; return [c, c.getContext('2d', { willReadFrequently: true })]; };
  const [col, g] = mk(), [hgt, hg] = mk(), [rough, rg] = mk();
  hg.fillStyle = '#fff'; hg.fillRect(0, 0, N, N); rg.fillStyle = '#fff'; rg.fillRect(0, 0, N, N);
  const tiles = kind === 'yard' ? 2 : kind === 'hall' ? 2 : 4, s = N / tiles, grout = kind === 'shop' ? 5 : kind === 'hall' ? 2 : 7;
  for (let j = 0; j < tiles; j++) for (let i = 0; i < tiles; i++) {
    const x = i * s, y = j * s, v = r.range(-10, 10);
    if (kind === 'yard') { // cement tiles with terrazzo chips
      g.fillStyle = `rgb(${190 + v},${170 + v},${142 + v})`; g.fillRect(x, y, s, s);
      for (let k = 0; k < 700; k++) { const cx = x + r() * s, cy = y + r() * s, rr = r.range(0.8, 3.2); g.fillStyle = r.pick(['#8c7a64', '#d9cbb3', '#6f5f4c', '#b39b7b', '#efe6d4']); g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); }
      rg.fillStyle = `rgb(${215 + v},0,0)`; rg.fillRect(x, y, s, s);
    } else if (kind === 'shop') { // glazed white ceramic
      const gr = g.createLinearGradient(x, y, x + s, y + s); gr.addColorStop(0, `rgb(${236 + v / 2},${238 + v / 2},${236 + v / 2})`); gr.addColorStop(1, `rgb(${222 + v / 2},${226 + v / 2},${226 + v / 2})`);
      g.fillStyle = gr; g.fillRect(x, y, s, s); rg.fillStyle = '#383838'; rg.fillRect(x, y, s, s);
    } else { // polished marble, alternating cream and dark
      const dark = (i + j) % 2 === 1; g.fillStyle = dark ? '#2c2430' : '#e8dfcf'; g.fillRect(x, y, s, s);
      g.strokeStyle = dark ? 'rgba(200,170,120,.25)' : 'rgba(120,100,80,.28)';
      for (let k = 0; k < 7; k++) { g.lineWidth = r.range(0.6, 2.2); g.beginPath(); let px = x + r() * s, py = y; g.moveTo(px, py); for (let q = 0; q < 8; q++) { px += r.range(-s * 0.15, s * 0.2); py += s / 8; g.lineTo(px, py); } g.stroke(); }
      rg.fillStyle = '#262626'; rg.fillRect(x, y, s, s);
    }
    // grout: low in the height map, rough
    hg.fillStyle = '#000'; hg.fillRect(x, y, s, grout); hg.fillRect(x, y, grout, s);
    g.fillStyle = kind === 'shop' ? '#b9bec2' : kind === 'hall' ? '#b8954b' : '#7d6a55'; g.fillRect(x, y, s, grout); g.fillRect(x, y, grout, s);
    rg.fillStyle = '#e6e6e6'; rg.fillRect(x, y, s, grout); rg.fillRect(x, y, grout, s);
  }
  // fine surface noise into colour and height
  const hd = hg.getImageData(0, 0, N, N);
  for (let i = 0; i < hd.data.length; i += 4) { if (hd.data[i] > 0) { const n = r() * (kind === 'yard' ? 60 : 18); hd.data[i] = hd.data[i + 1] = hd.data[i + 2] = 255 - n; } }
  hg.putImageData(hd, 0, 0);
  for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(${r.chance(0.5) ? 0 : 255},${r.chance(0.5) ? 0 : 255},${r.chance(0.5) ? 0 : 255},${r.range(0.01, 0.04)})`; g.fillRect(r.int(N), r.int(N), 2, 2); }
  return { color: col, normal: normalFromHeight(hgt, kind === 'yard' ? 2.5 : 1.6), rough };
}
export function normalFromHeight(cv, strength = 2) {
  const N = cv.width, M = cv.height, src = cv.getContext('2d').getImageData(0, 0, N, M).data;
  const out = document.createElement('canvas'); out.width = N; out.height = M;
  const og = out.getContext('2d'), img = og.createImageData(N, M), d = img.data;
  const H = (x, y) => src[(((y + M) % M) * N + ((x + N) % N)) * 4] / 255;
  for (let y = 0; y < M; y++) for (let x = 0; x < N; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength, l = Math.hypot(dx, dy, 1), i = (y * N + x) * 4;
    d[i] = (-dx / l * 0.5 + 0.5) * 255; d[i + 1] = (-dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  og.putImageData(img, 0, 0); return out;
}
// Lime-plaster wall: soft mottling and trowel marks.
export function plasterCanvas(base = '#e6d3b0', seed = 3) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = mulberry32(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 260; k++) { g.fillStyle = `rgba(${r.chance(0.5) ? 255 : 90},${r.chance(0.5) ? 240 : 70},${r.chance(0.5) ? 220 : 50},${r.range(0.02, 0.07)})`; g.beginPath(); g.ellipse(r() * 256, r() * 256, r.range(6, 40), r.range(3, 14), r() * 3, 0, 7); g.fill(); }
  for (let k = 0; k < 2000; k++) { g.fillStyle = `rgba(0,0,0,${r.range(0.02, 0.06)})`; g.fillRect(r() * 256, r() * 256, 1, 1); }
  return c;
}
// Soft round sprite for particles.
export function spriteCanvas() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
}
// Water stream: bright streaks that are scrolled along the stream to look like flow.
export function streamCanvas() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d'), r = mulberry32(21);
  g.fillStyle = 'rgba(190,225,255,.55)'; g.fillRect(0, 0, 64, 256);
  for (let k = 0; k < 70; k++) { const x = r() * 64; g.fillStyle = `rgba(255,255,255,${r.range(0.3, 0.9)})`; g.fillRect(x, r() * 256, r.range(1, 3), r.range(12, 60)); }
  return c;
}
