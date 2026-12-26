import test from 'node:test'; import assert from 'node:assert/strict'; import { Rain } from '../src/core/rain.js';
const mk = () => { const ev = []; const r = new Rain({ words: ['نيل', 'نيلي', 'سمك', 'باب', 'كتاب'], emit: (t, d) => ev.push([t, d]) }); return { r, ev }; };
const until = (r, f) => { for (let i = 0; i < 20000 && !f(); i++) r.tick(0.05); };
test('الكلمة الصحيحة تُصاد وتزيد النتيجة', () => { const { r, ev } = mk(); until(r, () => r.drops.length); const w = r.drops[0].word; r.input(`${w} `); assert.equal(r.score, 1); assert.equal(ev.at(-1)[0], 'catch'); });
test('ثلاث كلمات على الأرض تنهي الجولة مرة واحدة', () => { const { r, ev } = mk(); until(r, () => r.over); assert.equal(r.lives, 0); for (let i = 0; i < 99; i++) r.tick(0.05); assert.equal(ev.filter((e) => e[0] === 'end').length, 1); });
test('بادئة كلمة أطول لا تُحسم إلا بمسافة', () => { const { r } = mk(); r.drops = [{ id: 1, word: 'نيل', y: 0.5, v: 0, lane: 0 }, { id: 2, word: 'نيلي', y: 0.9, v: 0, lane: 1 }]; assert.equal(r.input('نيل'), 'نيل'); assert.equal(r.input('نيلي'), ''); assert.equal(r.score, 1); assert.equal(r.input('نيل '), ''); assert.equal(r.score, 2); });
