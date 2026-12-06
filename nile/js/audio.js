/* Synthesized sound effects and a small pentatonic music loop (no audio files). */
(function () {
  let ac = null, master = null, musicGain = null, sfxGain = null;
  let enabled = localStorage.getItem('nile.sound') !== 'off';
  let musicTimer = null, musicStep = 0, nextTime = 0, musicOn = false;

  function ensure() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ac = new AC();
    master = ac.createGain(); master.gain.value = enabled ? 0.9 : 0; master.connect(ac.destination);
    sfxGain = ac.createGain(); sfxGain.gain.value = 0.55; sfxGain.connect(master);
    musicGain = ac.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
    return true;
  }

  function tone(type, f0, f1, dur, vol, when, dest) {
    if (!ac) return;
    const t = when || ac.currentTime;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfxGain);
    o.start(t); o.stop(t + dur + 0.02);
  }

  let noiseBuf = null;
  function noise(dur, vol, freq, when, dest, q) {
    if (!ac) return;
    if (!noiseBuf) {
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t = when || ac.currentTime;
    const s = ac.createBufferSource(); s.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 0.8;
    const g = ac.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || sfxGain);
    s.start(t); s.stop(t + dur + 0.02);
  }

  const SFX = {
    jump()   { tone('square', 300, 620, 0.16, 0.18); },
    bead()   { tone('triangle', 1320, 1320, 0.07, 0.25); tone('triangle', 1760, 1760, 0.16, 0.22, ac && ac.currentTime + 0.06); },
    stomp()  { tone('square', 420, 110, 0.14, 0.22); noise(0.12, 0.25, 600); },
    bump()   { tone('triangle', 160, 90, 0.1, 0.35); },
    brick()  { noise(0.25, 0.4, 900); tone('square', 200, 60, 0.18, 0.15); },
    hurt()   { tone('sawtooth', 520, 140, 0.35, 0.2); },
    splash() { noise(0.45, 0.45, 700, null, null, 0.5); },
    power()  { [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, f, 0.14, 0.22, ac && ac.currentTime + i * 0.07)); },
    token()  { [784, 988, 1175, 1568].forEach((f, i) => tone('sine', f, f, 0.22, 0.25, ac && ac.currentTime + i * 0.09)); },
    valve()  { tone('square', 140, 280, 0.25, 0.18); noise(0.5, 0.18, 400); },
    check()  { [587, 880].forEach((f, i) => tone('triangle', f, f, 0.2, 0.22, ac && ac.currentTime + i * 0.1)); },
    win()    { [523, 587, 659, 784, 880, 1047, 1319].forEach((f, i) => tone('triangle', f, f, 0.28, 0.24, ac && ac.currentTime + i * 0.11)); },
    life()   { [659, 784, 1319, 1047, 1175, 1568].forEach((f, i) => tone('square', f, f, 0.1, 0.12, ac && ac.currentTime + i * 0.07)); },
    dash()   { noise(0.22, 0.35, 2400, null, null, 0.6); tone('sine', 900, 1500, 0.15, 0.12); },
    drum()   { tone('sine', 150, 60, 0.28, 0.7); noise(0.08, 0.3, 900); tone('triangle', 440, 440, 0.12, 0.12, ac && ac.currentTime + 0.05); },
    shoot()  { tone('triangle', 520, 880, 0.09, 0.18); noise(0.06, 0.15, 3000); },
    clack()  { tone('square', 1800, 1500, 0.04, 0.12); tone('sine', 900, 700, 0.06, 0.15); },
    pop()    { [880, 1175, 1568].forEach((f, i) => tone('triangle', f, f, 0.12, 0.2, ac && ac.currentTime + i * 0.04)); noise(0.1, 0.18, 2600); },
    combo()  { [784, 988, 1319, 1568, 1976].forEach((f, i) => tone('triangle', f, f, 0.14, 0.2, ac && ac.currentTime + i * 0.05)); },
    swim()   { noise(0.18, 0.16, 700, null, null, 0.7); tone('sine', 300, 420, 0.12, 0.06); },
    bubble() { tone('sine', 500, 1300, 0.12, 0.2); tone('sine', 900, 1600, 0.08, 0.12, ac && ac.currentTime + 0.06); },
    thud()   { tone('sine', 110, 70, 0.14, 0.4); },
    shield() { [1319, 1760].forEach((f, i) => tone('sine', f, f * 0.98, 0.3, 0.18, ac && ac.currentTime + i * 0.05)); noise(0.2, 0.15, 5000); },
    over()   { [392, 330, 262, 196].forEach((f, i) => tone('triangle', f, f, 0.35, 0.22, ac && ac.currentTime + i * 0.2)); }
  };

  /* Music: major pentatonic melody over a 6/8 "dalluka"-style drum pattern. */
  const PENTA = [0, 2, 4, 7, 9];
  let ROOT = 293.66; // D4 (Khartoum); other cities shift the key
  const MEL = [0, 2, 3, 2, 1, 0, -1, 0, 1, 2, 4, 3, 2, 1, 2, -1,
               3, 4, 5, 4, 3, 2, -1, 1, 2, 3, 2, 1, 0, 1, 0, -1];
  const BASS = [0, 0, 3, 3, 1, 1, 0, 0];
  const DRUM = [1, 0, 2, 1, 2, 0]; // 1 = low dum, 2 = high tak
  function noteFreq(deg, oct) {
    const o = Math.floor(deg / 5), d = ((deg % 5) + 5) % 5;
    return ROOT * Math.pow(2, (PENTA[d] + 12 * (o + (oct || 0))) / 12);
  }
  const STEP0 = 0.19; let STEP = STEP0;
  function schedule() {
    while (nextTime < ac.currentTime + 0.25) {
      const s = musicStep;
      const m = MEL[s % MEL.length];
      if (m >= 0) tone('triangle', noteFreq(m), null, STEP * 1.6, 0.35, nextTime, musicGain);
      if (s % 4 === 0) tone('sine', noteFreq(BASS[(s / 4) % BASS.length], -2), null, STEP * 3.5, 0.5, nextTime, musicGain);
      const d = DRUM[s % DRUM.length];
      if (d === 1) { tone('sine', 120, 55, 0.18, 0.55, nextTime, musicGain); }
      if (d === 2) { noise(0.06, 0.35, 3200, nextTime, musicGain, 1.5); }
      nextTime += STEP; musicStep++;
    }
  }

  const Audio = {
    unlock() { ensure(); },
    play(name) { if (!enabled || !ensure()) return; try { SFX[name] && SFX[name](); } catch (e) {} },
    music(on) {
      musicOn = on;
      if (!ensure()) return;
      if (on && !musicTimer) { nextTime = ac.currentTime + 0.1; musicTimer = setInterval(schedule, 80); }
      if (!on && musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    },
    tempo(k) { STEP = STEP0 / (k || 1); },
    key(semis) { ROOT = 293.66 * Math.pow(2, (semis || 0) / 12); },
    get enabled() { return enabled; },
    toggle() {
      enabled = !enabled;
      localStorage.setItem('nile.sound', enabled ? 'on' : 'off');
      if (ensure()) master.gain.setTargetAtTime(enabled ? 0.9 : 0, ac.currentTime, 0.05);
      return enabled;
    },
    suspend() { if (ac && ac.state === 'running') ac.suspend(); },
    resume() { if (ac && ac.state === 'suspended') ac.resume(); }
  };
  window.SND = Audio;
})();
