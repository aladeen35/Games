// Tiny synthesized sound effects (no audio files). Audio starts after the first tap, as browsers require.
export class Sfx {
  constructor() { this.ctx = null; this.on = true; }
  unlock() {
    if (this.ctx) return;
    try { const AC = window.AudioContext || window.webkitAudioContext; this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination); } catch { this.ctx = null; }
  }
  tone(freq, dur, { type = "sine", vol = 0.3, at = 0, slide = 0 } = {}) {
    const c = this.ctx; if (!c || !this.on) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  noise(dur, { vol = 0.3, freq = 800, at = 0 } = {}) {
    const c = this.ctx; if (!c || !this.on) return;
    const n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = "lowpass"; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(this.master); s.start(c.currentTime + at);
  }
  pick() { this.tone(660, 0.12, { vol: 0.25 }); this.tone(990, 0.18, { vol: 0.2, at: 0.08 }); }
  stone() { this.noise(0.12, { vol: 0.5, freq: 1200 }); this.tone(140, 0.15, { type: "triangle", vol: 0.25 }); }
  dig() { this.noise(0.25, { vol: 0.6, freq: 600 }); this.tone(90, 0.2, { type: "triangle", vol: 0.3, slide: -30 }); }
  water() { for (let i = 0; i < 4; i++) this.tone(500 + Math.random() * 500, 0.1, { vol: 0.12, at: i * 0.07, slide: 300 }); }
  join() { this.tone(520, 0.14, { vol: 0.18 }); this.tone(780, 0.2, { vol: 0.15, at: 0.1 }); }
  done() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.3, { vol: 0.2, at: i * 0.11, type: "triangle" })); }
}
