// الصوت: مؤثرات وموسيقى خماسية سودانية الروح، كلها مولّدة بالكود.
let ctx = null; let master; let fx; let music; let on = { sfx: true, music: true }; let timer = 0; let step = 0; let nextAt = 0; let mood = 'menu'; let noise = null;
export function unlock() { if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { ctx = new AC(); } catch { return; } master = ctx.createDynamicsCompressor(); master.connect(ctx.destination); fx = ctx.createGain(); fx.gain.value = 0.55; fx.connect(master); music = ctx.createGain(); music.gain.value = 0; music.connect(master); noise = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; apply(); } if (ctx.state === 'suspended') ctx.resume().catch(() => {}); }
export function setAudio(o) { on = { ...on, ...o }; apply(); }
function apply() { if (!ctx) return; music.gain.setTargetAtTime(on.music ? 0.2 : 0, ctx.currentTime, 0.3); if (on.music && !timer) { nextAt = ctx.currentTime + 0.1; timer = setInterval(schedule, 60); } if (!on.music && timer) { clearInterval(timer); timer = 0; } }
export function setMood(m) { mood = m; }
export function pauseAudio(p) { if (!ctx) return; if (p) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}); }
function tone(out, t, f, { to = f, type = 'sine', dur = 0.15, vol = 0.1, a = 0.005 } = {}) { const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.03); }
function hiss(out, t, { dur = 0.08, vol = 0.1, f = 3000, q = 1 } = {}) { const s = ctx.createBufferSource(); s.buffer = noise; const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(b).connect(g).connect(out); s.start(t); s.stop(t + dur); }
// سلم خماسي بلا أنصاف نغمات، وإيقاع سداسي (6/8)
const S = [220, 246.94, 293.66, 329.63, 392, 440, 493.88, 587.33]; const LINE = [4, null, 5, 4, 3, null, 2, 3, null, 4, null, null, 5, null, 6, 5, 4, null, 3, 2, null, 0, null, null, 2, null, 3, 4, 3, null, 2, 1, null, 2, null, null, 3, 4, 5, 4, null, 2, 1, null, 0, null, null, null]; const BASS = [0, 3, 1, 0];
function schedule() {
  const race = mood === 'race'; const d = race ? 0.137 : 0.19;
  while (nextAt < ctx.currentTime + 0.25) {
    const i = step % 48; const b = i % 12; const t = nextAt; const n = LINE[i];
    if (b === 0 || b === 7) tone(music, t, 120, { to: 48, dur: 0.24, vol: 0.55 }); if (b === 3 || b === 9 || (race && b === 11)) { tone(music, t, 290, { to: 170, type: 'triangle', dur: 0.09, vol: 0.2 }); hiss(music, t, { f: 1800, vol: 0.12 }); } if (race && i % 2 === 0) hiss(music, t, { f: 7000, dur: 0.035, vol: 0.05 });
    if (n != null) { tone(music, t, S[n] * 2, { type: 'triangle', dur: d * 2.6, vol: 0.17, a: 0.01 }); tone(music, t, S[n] * 4, { dur: d * 1.4, vol: 0.035 }); }
    if (b % 6 === 0) tone(music, t, S[BASS[Math.floor(i / 12)]] / 2, { type: 'triangle', dur: d * 5, vol: 0.3, a: 0.02 });
    step++; nextAt += d;
  }
}
const play = (fn) => { if (!on.sfx || !ctx || ctx.state !== 'running') return; fn(ctx.currentTime); };
const seq = (t, l, o, g = 0.09) => l.forEach((f, i) => tone(fx, t + i * g, f, o));
export const sfx = {
  tap: () => play((t) => { tone(fx, t, 520, { to: 760, type: 'triangle', dur: 0.07, vol: 0.12 }); }),
  key: (c = 0) => play((t) => { const f = S[c % 8] * 4; tone(fx, t, f, { type: 'triangle', dur: 0.07, vol: 0.055, a: 0.002 }); hiss(fx, t, { f: 4200, dur: 0.025, vol: 0.09 }); }),
  wrong: () => play((t) => { tone(fx, t, 190, { to: 110, type: 'sawtooth', dur: 0.18, vol: 0.09 }); hiss(fx, t, { f: 600, dur: 0.1, vol: 0.14 }); }),
  count: () => play((t) => tone(fx, t, 440, { type: 'square', dur: 0.12, vol: 0.06 })), go: () => play((t) => { tone(fx, t, 880, { type: 'square', dur: 0.4, vol: 0.07 }); hiss(fx, t, { f: 2400, dur: 0.35, vol: 0.12 }); }),
  charge: () => play((t) => seq(t, [784, 988, 1175], { type: 'triangle', dur: 0.12, vol: 0.1 }, 0.05)), nitro: () => play((t) => { tone(fx, t, 130, { to: 900, type: 'sawtooth', dur: 0.55, vol: 0.09 }); hiss(fx, t, { f: 1500, dur: 0.4, vol: 0.25 }); }),
  freeze: () => play((t) => seq(t, [2093, 1760, 1568, 1319], { dur: 0.3, vol: 0.07 }, 0.05)), shield: () => play((t) => tone(fx, t, 392, { to: 784, dur: 0.4, vol: 0.13 })), time: () => play((t) => seq(t, [988, 988, 1319], { type: 'square', dur: 0.08, vol: 0.05 })), block: () => play((t) => tone(fx, t, 1200, { to: 600, dur: 0.12, vol: 0.09 })),
  up: () => play((t) => tone(fx, t, 587, { to: 1175, type: 'triangle', dur: 0.18, vol: 0.12 })), down: () => play((t) => tone(fx, t, 494, { to: 294, type: 'triangle', dur: 0.24, vol: 0.1 })),
  win: () => play((t) => { seq(t, [587, 784, 988, 1175, 988, 1175, 1568], { type: 'triangle', dur: 0.32, vol: 0.14 }, 0.11); for (let i = 0; i < 6; i++) hiss(fx, t + i * 0.13, { f: 5000, dur: 0.12, vol: 0.1 }); }), lose: () => play((t) => seq(t, [440, 392, 330, 247], { type: 'triangle', dur: 0.34, vol: 0.11 }, 0.17)), coin: () => play((t) => seq(t, [1319, 1760], { type: 'square', dur: 0.09, vol: 0.045 }, 0.06)), boom: () => play((t) => { hiss(fx, t, { f: 900, dur: 0.22, vol: 0.3 }); tone(fx, t, 700, { to: 1400, type: 'triangle', dur: 0.12, vol: 0.11 }); }),
};
