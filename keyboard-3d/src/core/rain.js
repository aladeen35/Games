// مطر الكلمات: كلمات تهبط، واكتب الكلمة كاملة لتصيدها قبل أن تلمس الأرض.
import { normalizeInput } from './game.js';

export const RAIN_LANES = 5;
export class Rain {
  constructor({ words, rand = Math.random, emit = () => {} }) { Object.assign(this, { words, rand, emit }); this.drops = []; this.t = 0; this.next = 0.6; this.id = 0; this.lives = 3; this.score = 0; this.chars = 0; this.combo = 0; this.best = 0; this.over = false; }
  get level() { return 1 + Math.floor(this.score / 8); }
  tick(dt) {
    if (this.over) return; this.t += dt; this.next -= dt; const lv = this.level;
    if (this.next <= 0 && this.drops.length < 7) {
      this.next = Math.max(1.05, 3.1 - lv * 0.22) * (0.8 + this.rand() * 0.4); const max = Math.min(8, 3 + Math.ceil(lv / 2)); let w;
      for (let i = 0; i < 40; i++) { w = this.words[Math.floor(this.rand() * this.words.length)]; const n = [...w].length; if (n <= max && n >= 2 && !this.drops.some((d) => d.word === w)) break; }
      const busy = new Set(this.drops.filter((d) => d.y > 0.6).map((d) => d.lane)); const free = [...Array(RAIN_LANES).keys()].filter((l) => !busy.has(l)); const lane = (free.length ? free : [0, 2, 4])[Math.floor(this.rand() * (free.length || 3))];
      const d = { id: ++this.id, word: w, lane, y: 1, v: (0.075 + lv * 0.0075) * (0.9 + this.rand() * 0.2) }; this.drops.push(d); this.emit('spawn', d);
    }
    for (const d of [...this.drops]) { d.y -= d.v * dt; if (d.y <= 0) { this.drops.splice(this.drops.indexOf(d), 1); this.lives--; this.combo = 0; this.emit('land', d); if (this.lives <= 0) { this.over = true; this.emit('end', this.result()); return; } } }
  }
  input(value) {
    const v = normalizeInput(value).trim(); if (!v) return ''; const hit = this.drops.filter((d) => d.word === v).sort((a, b) => a.y - b.y)[0];
    if (hit && !this.drops.some((d) => d !== hit && d.word.startsWith(v) && d.word.length > v.length && !/\s$/.test(value))) { this.drops.splice(this.drops.indexOf(hit), 1); this.score++; this.combo++; this.best = Math.max(this.best, this.combo); this.chars += [...v].length; this.emit('catch', hit); return ''; }
    if (/\s$/.test(value)) { this.emit('wrong'); return ''; } return v;
  }
  target(value) { const v = normalizeInput(value).trim(); return v ? this.drops.filter((d) => d.word.startsWith(v)).sort((a, b) => a.y - b.y)[0] || null : null; }
  result() { return { mode: 'rain', score: this.score, chars: this.chars, ms: Math.round(this.t * 1000), wpm: Math.round((this.chars / 5) / Math.max(this.t / 60, 0.05)), accuracy: 100, combo: this.best, keys: {} }; }
}
