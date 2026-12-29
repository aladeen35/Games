// خدمات ألعاب Google Play: كل المعرّفات والعتبات هنا، مع غلاف آمن حول window.AndroidPGS.
// في المتصفح لا يوجد الجسر، فلا تفعل الدوال شيئًا.
export const LEADERBOARD = 'CgkIhufV0sAEEAIQAA';                    // «أعلى نقاط» (المعرّف نفسه مكتوب في PgsBridge.java)
export const PGS_GOALS = { fastWpm: 30, starPoints: 2500, championWins: 10, legendPoints: 10000 };
export const PGS_ACHIEVEMENTS = {
  start: { id: 'CgkIhufV0sAEEAIQAQ', name: 'بداية سريعة', test: (p) => p.totals.races >= 1 || p.best.points > 0 },
  fast: { id: 'CgkIhufV0sAEEAIQAg', name: 'أصابع سريعة', test: (p) => p.best.wpm >= PGS_GOALS.fastWpm },
  star: { id: 'CgkIhufV0sAEEAIQAw', name: 'نجم الكلمات', test: (p) => p.best.points >= PGS_GOALS.starPoints },
  champion: { id: 'CgkIhufV0sAEEAIQBA', name: 'بطل الكيبورد', test: (p) => p.totals.wins >= PGS_GOALS.championWins },
  legend: { id: 'CgkIhufV0sAEEAIQBQ', name: 'أسطورة أبو جنان', test: (p) => p.best.points >= PGS_GOALS.legendPoints },
};
export const earnedKeys = (p) => Object.keys(PGS_ACHIEVEMENTS).filter((k) => PGS_ACHIEVEMENTS[k].test(p));

const call = (fn, ...args) => { try { return globalThis.AndroidPGS?.[fn](...args); } catch (e) { console.warn('[pgs]', fn, e); return undefined; } };
const sent = new Set();
export const PGS = {
  get available() { return !!globalThis.AndroidPGS; },
  get signedIn() { return call('isAuthenticated') === true; },
  score(n) { if (this.signedIn && Number.isFinite(n) && n > 0) call('submitScore', Math.round(n)); },
  unlock(key) { const a = PGS_ACHIEVEMENTS[key]; if (!a || sent.has(key) || !this.signedIn) return; sent.add(key); call('unlock', a.id); },
  board() { call('showLeaderboard'); },
  achievements() { call('showAchievements'); },
  /** نهاية جولة: نقاطها إلى اللوحة، ثم كل إنجاز مستحق. */
  round(profile, points) { this.score(points); earnedKeys(profile).forEach((k) => this.unlock(k)); },
  /** بعد تسجيل الدخول: يرسل ما حققه اللاعب وهو غير مسجّل. */
  sync(profile) { sent.clear(); this.round(profile, profile.best.points); },
};

/** أحداث الجسر: auth عند نجاح الدخول، وdeclined إذا ضغط اللاعب زرًا ولم يكمل الدخول. */
export function initPGS({ profile, onDeclined }) {
  if (!PGS.available) return;
  globalThis.__pgsEvent = (type) => { if (type === 'auth') PGS.sync(profile); else if (type === 'declined') onDeclined?.(); };
  if (PGS.signedIn) PGS.sync(profile);
}
