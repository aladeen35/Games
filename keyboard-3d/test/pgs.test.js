import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { roundPoints } from '../src/core/game.js'; import { newProfile, loadProfile, recordRun } from '../src/core/meta.js';
import { PGS, PGS_ACHIEVEMENTS, PGS_GOALS, LEADERBOARD, earnedKeys, initPGS } from '../src/ui/pgs.js';

const mock = (authed) => { const calls = []; globalThis.AndroidPGS = { authed, isAuthenticated() { return this.authed; }, submitScore: (n) => calls.push(['score', n]), unlock: (id) => calls.push(['unlock', id]), showLeaderboard: () => calls.push(['board']), showAchievements: () => calls.push(['ach']) }; return calls; };
test('النقاط: تزيد مع السرعة والدقة، ولا تُحسب للنص الملصوق أو السرعة المستحيلة', () => {
  const r = { mode: 'race', chars: 200, wpm: 30, accuracy: 95, completed: true, place: 1 };
  assert.equal(roundPoints(r, 'easy'), 1905); assert.ok(roundPoints({ ...r, wpm: 40 }, 'easy') > 1905); assert.ok(roundPoints({ ...r, accuracy: 80 }, 'easy') < 1905); assert.ok(roundPoints(r, 'rocket') > roundPoints(r, 'medium'));
  assert.equal(roundPoints({ ...r, mode: 'custom' }), 0); assert.equal(roundPoints({ ...r, wpm: 300 }), 0); assert.equal(roundPoints({ ...r, chars: 0 }), 0);
});
test('العتبات تفتح إنجازاتها بالترتيب', () => {
  const p = newProfile(); assert.deepEqual(earnedKeys(p), []);
  recordRun(p, { mode: 'race', completed: true, place: 2, chars: 40, wpm: 20, accuracy: 90, points: 300 }); assert.deepEqual(earnedKeys(p), ['start']);
  p.best.wpm = PGS_GOALS.fastWpm; p.best.points = PGS_GOALS.starPoints; assert.deepEqual(earnedKeys(p), ['start', 'fast', 'star']);
  p.totals.wins = PGS_GOALS.championWins; p.best.points = PGS_GOALS.legendPoints; assert.equal(earnedKeys(p).length, 5);
});
test('ملف لاعب قديم بلا نقاط يُحمَّل سليمًا', () => { const p = loadProfile({ best: { wpm: 44 }, totals: { races: 3, wins: 1, chars: 9, ms: 9 } }); assert.equal(p.best.points, 0); assert.deepEqual(earnedKeys(p), ['start', 'fast']); });
test('بلا جسر لا يحدث شيء، وبلا دخول لا يُرسل شيء، وبعد الدخول يُرسل ما فات', () => {
  delete globalThis.AndroidPGS; const p = newProfile(); p.totals.races = 1; p.best.points = 900;
  initPGS({ profile: p }); PGS.round(p, 900); PGS.board(); PGS.achievements(); assert.equal(PGS.available, false); assert.equal(globalThis.__pgsEvent, undefined);
  const calls = mock(false); initPGS({ profile: p }); PGS.round(p, 900); assert.deepEqual(calls, []);
  globalThis.AndroidPGS.authed = true; globalThis.__pgsEvent('auth'); assert.deepEqual(calls, [['score', 900], ['unlock', PGS_ACHIEVEMENTS.start.id]]);
  PGS.round(p, 500.4); assert.deepEqual(calls.slice(2), [['score', 500]]); delete globalThis.AndroidPGS; delete globalThis.__pgsEvent;
});
test('معرّف اللوحة واحد في الويب وجافا، والمعرّفات غير مكررة', () => {
  assert.ok(readFileSync(new URL('../android/app/src/main/java/com/abujinan/keyboard/PgsBridge.java', import.meta.url), 'utf8').includes(`"${LEADERBOARD}"`));
  assert.equal(new Set([LEADERBOARD, ...Object.values(PGS_ACHIEVEMENTS).map((a) => a.id)]).size, 6);
});
