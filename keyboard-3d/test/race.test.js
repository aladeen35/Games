import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Race } from '../src/core/race.js';
import { newProfile, loadProfile, recordRun, touchStreak, buyUpgrade, stationStars, STATIONS, wordBank, lessonWords, LESSONS, weakLetters, levelOf } from '../src/core/meta.js';
import { seededRandom } from '../src/core/race-sim.js';

const TEXT = 'الجمل ما بشوف عوجة رقبتو والقلم ما بزيل بلم والجار قبل الدار';
const mk = (o = {}) => { const log = []; const r = new Race({ text: TEXT, rand: seededRandom(3), rivals: [{ id: 'a' }, { id: 'b' }], tools: { nitro: 1, freeze: 1, shield: 1, time: 1 }, emit: (t, d) => log.push([t, d]), ...o }); return { r, log }; };
const go = (r) => r.tick(3001, 0.016);
/** يكتب كلمة كلمة كما تفعل الواجهة. */
function type(r, str, t = { now: 3001 }, step = 120) { let box = r.__box || ''; for (const ch of str) { t.now += step; r.tick(t.now, step / 1000); box = r.input(box + ch); } r.__box = box; return t; }

test('لا يقبل الكتابة قبل الانطلاق ثم يكمل السباق كلمة كلمة', () => {
  const { r, log } = mk(); assert.equal(r.input('ا'), ''); go(r); type(r, TEXT);
  assert.equal(r.status, 'done'); assert.equal(r.result.completed, true); assert.equal(r.result.accuracy, 100); assert.equal(r.result.assisted, 0);
  assert.ok(log.some(([t]) => t === 'charge')); assert.equal(r.result.place, 1);
});
test('الخطأ يكسر السلسلة ويُحسب على الحرف المطلوب', () => {
  const { r } = mk(); go(r); type(r, 'الج'); r.__box = r.input(r.__box + 'ظ'); assert.ok(r.hasError); assert.equal(r.combo, 0); assert.deepEqual(r.keys['م'], [0, 1]);
  r.__box = r.input(r.__box.slice(0, -1)); assert.ok(!r.hasError);
});
test('النيترو يكمل كلمات ولا ينهي السباق ولا يُحسب في السرعة', () => {
  const { r } = mk(); go(r); const t = type(r, 'الجمل ما بشوف عوجة '); assert.equal(r.charges, 1);
  assert.ok(r.use('nitro')); assert.equal(r.charges, 0); assert.equal(r.assisted, [...'رقبتو والقلم '].length); assert.equal(r.committed, r.tracker.prefix); assert.equal(r.use('nitro'), false);
  type(r, 'ما بزيل بلم والجار قبل الدار', t); assert.equal(r.result.chars, r.n - r.assisted);
});
test('التجميد يوقف المنافسين ثم يستأنفون بلا قفزة', () => {
  const { r } = mk(); go(r); const t = type(r, 'الجمل ما بشوف عوجة '); const p = r.rivals.map((x) => x.progress); assert.ok(r.use('freeze'));
  for (let i = 0; i < 20; i++) { t.now += 100; r.tick(t.now, 0.1); } assert.deepEqual(r.rivals.map((x) => x.progress), p);
  for (let i = 0; i < 12; i++) { t.now += 100; r.tick(t.now, 0.1); } assert.ok(r.rivals.every((x, i) => (x.progress - p[i]) * r.n <= 6), 'قفزة بعد التجميد');
});
test('الدرع يسقط الحرف الخاطئ دون احتسابه', () => {
  const { r, log } = mk(); go(r); type(r, 'الجمل ما بشوف عوجة '); assert.ok(r.use('shield')); const typed = r.tracker.typed; assert.equal(r.input('ظ'), ''); assert.equal(r.tracker.typed, typed); assert.ok(!r.hasError); assert.ok(log.some(([k]) => k === 'block'));
});
test('الوقت الإضافي وانتهاء الوقت', () => {
  const { r } = mk({ seconds: 10 }); go(r); type(r, 'الجمل ما بشوف عوجة '); r.use('time'); r.tick(3000 + 12000, 0.1); assert.equal(r.status, 'running'); r.tick(3000 + 17100, 0.1); assert.equal(r.result.completed, false); assert.equal(r.result.timeout, true);
});
test('بلا غلطة تنتهي عند أول خطأ، والدرس بلا وقت', () => {
  const { r } = mk({ mode: 'survive', rivals: [], seconds: Infinity }); go(r); type(r, 'الج'); r.input('الجظ'); assert.equal(r.status, 'done'); assert.equal(r.result.score, 3);
  const l = mk({ mode: 'lesson', rivals: [] }).r; go(l); l.tick(9e6, 0.1); assert.equal(l.status, 'running');
});
test('ملف اللاعب: مكافآت وإنجازات وسلسلة أيام وترقية', () => {
  const p = newProfile(); const out = recordRun(p, { mode: 'race', wpm: 33, accuracy: 100, completed: true, place: 1, chars: 200, kind: 'long', textId: 'x', keys: { ا: [10, 2], ب: [9, 1] } }, new Date(2026, 0, 5));
  assert.ok(out.coins > 0); assert.deepEqual(out.achievements.map((a) => a.id), ['first', 'wpm30', 'clean']); assert.equal(weakLetters(p)[0].ch, 'ا');
  touchStreak(p, new Date(2026, 0, 6)); assert.equal(p.streak.n, 2); touchStreak(p, new Date(2026, 0, 9)); assert.equal(p.streak.n, 1); assert.equal(p.streak.best, 2);
  p.coins = 100; assert.ok(buyUpgrade(p, 'nitro')); assert.equal(p.coins, 0); assert.ok(!buyUpgrade(p, 'nitro')); assert.equal(levelOf(0), 1);
  const back = loadProfile(JSON.parse(JSON.stringify(p))); assert.deepEqual(back, p); assert.equal(loadProfile('تالف').coins, 120);
  recordRun(p, { mode: 'race', wpm: 80, completed: false, chars: 5 }); assert.equal(p.best.wpm, 33);
});
test('نجوم المحطات وكلمات الدروس', () => {
  assert.equal(stationStars(STATIONS[0], { completed: false }), 0); assert.equal(stationStars(STATIONS[0], { completed: true, place: 1, wpm: 99, accuracy: 99 }), 3);
  wordBank([TEXT, 'سلام شمس كتاب بيت نام مال']); const w = lessonWords(LESSONS[0], { count: 8 }); assert.equal(w.length, 8);
});
