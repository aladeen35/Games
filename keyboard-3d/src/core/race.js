// محرك السباق: منطق خالص بلا واجهة. يقرأ الكتابة ويحرك المنافسين والأدوات ويصدر أحداثًا.
import { DIFFICULTIES, TypingTracker, roundSeconds, computeWpm, clamp, normalizeInput, botCharsPerSecond } from './game.js';
import { BotTypist, botTargetCps, botProfile, PaceMeter, Follower, rankRacers } from './race-sim.js';
import { toolById, WORDS_PER_CHARGE, MAX_CHARGES } from './meta.js';

const BOT_ERRORS = { easy: 0.045, medium: 0.03, rocket: 0.018 };
const PERSONA = ['closer', 'starter', 'steady'];

export class Race {
  /**
   * mode: race | career | daily | custom | lesson | sprint | survive | room | bt
   * rivals: [{ id, character, name, color, remote }]
   */
  constructor({ mode = 'race', text, difficulty = 'medium', seconds = null, rivals = [], tools = null, delayMs = 3000, now = 0, rand = Math.random, emit = () => {} }) {
    Object.assign(this, { mode, text, difficulty, emit, rand });
    this.chars = [...text]; this.n = this.chars.length;
    this.seconds = seconds ?? (mode === 'lesson' ? Infinity : roundSeconds(this.n, difficulty));
    this.tracker = new TypingTracker(text);
    this.start = now + delayMs; this.elapsed = -delayMs; this.status = 'countdown';
    this.committed = 0; this.combo = 0; this.bestCombo = 0; this.cleanWords = 0; this.charges = 0; this.wordDirty = false;
    this.tools = tools; this.assisted = 0; this.bonusMs = 0; this.frozenUntil = 0; this.freezeTotal = 0; this.shieldUntil = 0; this.used = 0;
    this.keys = {}; this.lastErrorAt = -1e9; this.pace = new PaceMeter(8000); this.profile = botProfile(DIFFICULTIES[difficulty]);
    this.rivals = rivals.map((r, i) => ({
      ...r, follower: new Follower(0), progress: 0, finishedAt: null, place: null,
      sim: r.remote ? null : new BotTypist({ text, cps: botCharsPerSecond(difficulty, rand) * (r.boost || 1), errorRate: BOT_ERRORS[difficulty], startDelayMs: 250 + rand() * 700, rand }),
      personality: r.personality || PERSONA[i % 3],
    }));
    this.me = new Follower(0); this.rank = 1; this.rankSince = 0; this.shownRank = 0; this.result = null;
  }

  get typed() { return [...this.tracker.value].length; }
  get hasError() { return this.tracker.prefix < this.typed; }
  get shield() { return this.shieldUntil > 0 && this.elapsed < this.shieldUntil; }
  get frozen() { return this.frozenUntil > 0 && this.elapsed < this.frozenUntil; }
  get left() { return this.seconds * 1000 + this.bonusMs - Math.max(0, this.elapsed); }
  get wpm() { return computeWpm(this.tracker.prefix - this.assisted, this.elapsed); }
  get word() { return this.chars.slice(this.committed).join('').split(' ')[0]; }

  /** يعالج محتوى خانة الإدخال (الكلمة الحالية فقط) ويعيد ما يجب أن يبقى فيها. */
  input(value) {
    if (this.status !== 'running') return '';
    const t = this.tracker; const base = this.chars.slice(0, this.committed).join('');
    let next = base + normalizeInput(value);
    if (this.shield) { // الدرع يسقط الحروف الخاطئة قبل أن تُحسب
      const want = this.chars; const got = [...next]; let i = 0; while (i < got.length && i < want.length && got[i] === want[i]) i++;
      if (i < got.length && got.length > this.typed) { next = got.slice(0, i).join(''); this.emit('block'); }
    }
    const before = t.prefix; const events = t.update(next);
    for (const ev of events) {
      const want = this.chars[ev.index]; const k = (this.keys[want] ||= [0, 0]); k[ev.ok ? 0 : 1]++;
      if (ev.ok && ev.index < t.prefix) { this.combo++; this.bestCombo = Math.max(this.bestCombo, this.combo); this.emit('hit', { index: ev.index, ch: ev.ch, combo: this.combo }); } else if (!ev.ok) { this.combo = 0; this.cleanWords = 0; this.wordDirty = true; this.lastErrorAt = this.elapsed; this.emit('miss', { index: ev.index, ch: ev.ch, want }); }
    }
    this.#commit(before);
    this.pace.record(Math.max(0, this.elapsed), t.prefix);
    if (this.mode === 'survive' && events.some((e) => !e.ok)) this.#end(true); else if (t.done) this.#end(true);
    return [...t.value].slice(this.committed).join('');
  }

  #commit() {
    const p = this.tracker.prefix; let c = this.committed;
    for (let i = this.committed; i < p; i++) if (this.chars[i] === ' ') { c = i + 1; this.#wordDone(); }
    if (p === this.n) { c = p; this.#wordDone(); }
    this.committed = c;
  }

  #wordDone() {
    this.emit('word'); if (!this.tools) return;
    if (this.wordDirty) { this.wordDirty = false; return; }
    this.cleanWords++;
    if (this.cleanWords >= WORDS_PER_CHARGE) { this.cleanWords = 0; if (this.charges < MAX_CHARGES) { this.charges++; this.emit('charge', { charges: this.charges }); } }
  }

  /** يستخدم أداة إن توفرت شحنة. يعيد true عند النجاح. */
  use(id) {
    if (!this.tools || this.status !== 'running' || this.charges < 1) return false;
    const tool = toolById(id); if (!tool) return false;
    const v = tool.value(this.tools[id] || 1);
    if (id === 'nitro') {
      if (this.hasError) return false;
      let i = this.tracker.prefix; let words = 0; while (i < this.n && words < v) { i++; if (this.chars[i - 1] === ' ') words++; }
      i = Math.min(i, this.n - 1);            // الحرف الأخير يكتبه اللاعب دائمًا
      const add = i - this.tracker.prefix; if (add <= 0) return false;
      this.tracker.value = this.chars.slice(0, i).join(''); this.assisted += add;
      let c = this.committed; for (let k = this.committed; k < i; k++) if (this.chars[k] === ' ') c = k + 1; this.committed = c;
      this.pace.samples.length = 0;
    } else if (id === 'freeze') { if (!this.rivals.some((r) => r.sim)) return false; this.freezeTotal += v * 1000; this.frozenUntil = Math.max(this.elapsed, this.frozenUntil) + v * 1000; } else if (id === 'shield') this.shieldUntil = Math.max(this.elapsed, this.shieldUntil) + v * 1000; else this.bonusMs += v * 1000;
    this.charges--; this.used++;
    this.emit('tool', { id, value: v });
    return true;
  }

  /** تقدم لاعب بعيد (بلوتوث أو أونلاين) بين 0 و1. */
  remote(id, { progress, finished, place, name, character }, now) {
    const r = this.rivals.find((x) => x.id === id); if (!r) return;
    if (name) r.name = name; if (character) r.character = character;
    if (progress !== r.progress) { r.progress = progress; r.follower.observe(progress, now); }
    if (finished && r.finishedAt == null) { r.finishedAt = this.elapsed; r.progress = 1; this.emit('rivalDone', { rival: r }); }
    r.place = place ?? r.place;
  }

  tick(now, dt) {
    if (this.status === 'countdown') { this.elapsed = now - this.start; if (this.elapsed >= 0) { this.status = 'running'; this.emit('go'); } else return; }
    if (this.status === 'running') {
      this.elapsed = now - this.start;
      if (this.left <= 0) { this.elapsed = this.seconds * 1000 + this.bonusMs; this.#end(this.mode === 'sprint' || this.mode === 'survive', true); }
    } else if (this.result) this.elapsed += dt * 1000;
    // زمن المنافسين يتوقف أثناء التجميد
    const icy = this.frozen ? this.frozenUntil - this.elapsed : 0; const rt = this.elapsed - this.freezeTotal + icy;
    const cps = this.pace.cps(Math.max(0, this.elapsed)); const mine = this.tracker.progress;
    for (const r of this.rivals) {
      if (r.sim && r.finishedAt == null) {
        r.sim.setTargetCps(botTargetCps({ playerCps: cps, botProgress: r.sim.progress, playerProgress: mine, personality: r.personality, profile: this.profile, baseCps: this.profile.baseCps }) * (r.boost || 1));
        r.sim.advanceTo(rt); r.progress = r.sim.progress;
        if (r.sim.finishedAt != null) { r.finishedAt = this.elapsed; this.emit('rivalDone', { rival: r }); }
      }
      r.follower.update(r.remote ? (r.finishedAt != null ? 1 : r.follower.predicted(now)) : r.progress, dt, 8);
    }
    this.me.update(mine, dt, 11);
    this.#rank();
  }

  standings() {
    return rankRacers([{ id: 'me', me: true, progress: this.tracker.progress, finishedAt: this.result?.completed ? this.result.elapsedMs : null }, ...this.rivals.map((r) => ({ id: r.id, name: r.name, progress: r.progress, finishedAt: r.place && this.result?.placeFixed ? r.place : r.finishedAt }))]);
  }

  #rank() {
    if (!this.rivals.length) return;
    const p = this.standings().findIndex((x) => x.me) + 1;
    if (p !== this.rank) { this.rank = p; this.rankSince = this.elapsed; }
    if (p !== this.shownRank && this.elapsed - this.rankSince > 350) { const was = this.shownRank; this.shownRank = p; if (was && this.status === 'running') this.emit(p < was ? 'overtake' : 'overtaken', { place: p }); }
  }

  #end(completed, timeout = false) {
    if (this.status === 'done') return;
    this.status = 'done'; const ms = Math.max(1, Math.round(this.elapsed)); const typed = Math.max(0, this.tracker.prefix - this.assisted);
    const place = completed && this.rivals.length ? 1 + this.rivals.filter((r) => r.finishedAt != null && r.finishedAt <= ms).length : null;
    this.result = { mode: this.mode, completed, timeout, wpm: computeWpm(typed, ms), accuracy: this.tracker.accuracy, elapsedMs: ms, place, total: this.rivals.length ? this.rivals.length + 1 : null, chars: typed, assisted: this.assisted, combo: this.bestCombo, progress: this.tracker.progress, keys: this.keys, score: this.mode === 'survive' ? typed : computeWpm(typed, ms), tools: this.used };
    this.emit('end', this.result);
  }

  quit() { if (this.status !== 'done') { this.status = 'done'; this.emit('quit'); } }
}
