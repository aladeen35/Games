import './compat.js';
import { Stage, webglAvailable } from './gfx/stage.js';
import { WORLDS } from './gfx/world.js';
import { CHARACTERS, characterById, isCharacterId } from './gfx/characters.js';
import { CATEGORIES, KINDS, MIX, getText, allTextIds, categoryMeta, kindMeta, textCount, totalTexts } from '../content/index.js';
import { DIFFICULTIES, clamp, roundPoints } from './core/game.js';
import { Race } from './core/race.js';
import { Rain } from './core/rain.js';
import { TOOLS, MAX_TOOL_LEVEL, upgradeCost, STATIONS, stationStars, LESSONS, lessonWords, wordBank, ACHIEVEMENTS, loadProfile, recordRun, touchStreak, buyUpgrade, weakLetters, levelOf, levelProgress, dayKey, WORDS_PER_CHARGE, MAX_CHARGES, toolById } from './core/meta.js';
import { h, local, toast, modal, vibrate } from './ui/dom.js';
import { sfx, unlock, setAudio, setMood, pauseAudio } from './ui/audio.js';
import { buildKeyboard, highlightNext, flashKey } from './ui/vkb.js';
import { initFriends } from './ui/friends.js';
import { PGS, initPGS } from './ui/pgs.js';

const RIVALS = ['#5BD6A7', '#FF8F6B', '#7CC4FF', '#C9A7F2', '#F2A7C8', '#A7E0F2', '#F2D7A7'];
const CAT_ALL = { id: MIX, label: 'عشوائي', icon: '🎲', color: '#7a5cc9', desc: 'من كل الفئات' };
const touch = matchMedia('(pointer: coarse)').matches;
document.documentElement.classList.toggle('touch', touch);

// ───────────── الحالة ─────────────
export const P = loadProfile(local.get('kb3-profile', null));
export const prefs = { character: 'abujinan', world: 'nile', category: MIX, kind: 'short', difficulty: 'easy', nick: '', sfx: true, music: true, font: 1, quality: 'auto', motion: true, vibrate: true, ...local.get('kb3-prefs', {}) };
if (!isCharacterId(prefs.character)) prefs.character = 'abujinan';
export const save = () => { local.set('kb3-profile', P); local.set('kb3-prefs', prefs); };
export const nick = () => (prefs.nick || characterById(prefs.character).name).slice(0, 20);
const buzz = (n) => prefs.vibrate && vibrate(n);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const app = document.getElementById('app'); const bg = document.getElementById('bg');
const noMotion = () => !prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;

let stage = null; let screen = ''; let node = null; let leave = null; const trail = [];
let raceCfg = null; let G = null;                           // إعداد آخر جولة، والجولة الجارية

function drawText(category, kind) {
  const key = `kb3-bag:${category}:${kind}`; const ids = allTextIds(category, kind); const ok = new Set(ids); let bag = local.get(key, []).filter((x) => ok.has(x));
  if (!bag.length) { bag = [...ids]; for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } }
  const id = bag.pop(); local.set(key, bag); return id;
}

// ───────────── التنقل ─────────────
const SCREENS = {};
export function go(name, data, { back = false } = {}) {
  if (leave) { const f = leave; leave = null; f(); }
  if (!back && screen && !['race', 'rain', 'result'].includes(screen) && screen !== name) trail.push(screen);
  if (name === 'home') trail.length = 0;
  screen = name; document.body.dataset.screen = name; const n = SCREENS[name](data); app.replaceChildren(n); node = n; n.scrollTop = 0; setMood(name === 'race' || name === 'rain' ? 'race' : 'menu');
}
export function back() { if (screen === 'race' || screen === 'rain') return quitGame(); if (screen === 'result') return go(raceCfg?.from || 'home', null, { back: true }); go(trail.pop() || 'home', null, { back: true }); }
window.__androidBack = () => { const d = document.querySelector('dialog[open]'); if (d) { d.close(); return 'handled'; } if (screen === 'home' || !screen) return 'exit'; back(); return 'handled'; };
window.__androidPause = (p) => { pauseAudio(p); if (p) stage?.stop(); else stage?.start(); };
document.addEventListener('visibilitychange', () => pauseAudio(document.hidden));
document.addEventListener('pointerdown', unlock, { capture: true }); document.addEventListener('keydown', unlock, { capture: true });
document.addEventListener('click', (e) => { if (e.target.closest('button')) sfx.tap(); }, true);

export const btn = (label, onclick, cls = 'gold', extra = {}) => h(`button.btn.${cls}`, { type: 'button', onclick, ...extra }, label);
export const page = (title, ...kids) => h('section.page', h('header.bar', h('button.ic', { type: 'button', 'aria-label': 'رجوع', onclick: back }, '›'), h('h1', title), h('span.coins', `🪙 ${P.coins}`)), h('div.scroll', ...kids));
const showroom = (o = {}) => { if (!stage) return; stage.mount(bg); stage.aimY = o.aimY; stage.showroom({ character: prefs.character, world: prefs.world, ...o }); };

// ───────────── الرئيسية ─────────────
SCREENS.home = () => {
  const swap = (d) => { const i = CHARACTERS.findIndex((c) => c.id === prefs.character); prefs.character = CHARACTERS[(i + d + CHARACTERS.length) % CHARACTERS.length].id; save(); fill(); showroom({ aimY: 0.35 }); };
  const nm = h('b'); const tt = h('small'); const fill = () => { const c = characterById(prefs.character); nm.textContent = c.name; tt.textContent = c.title; }; fill(); showroom({ aimY: 0.35, offset: innerWidth > innerHeight ? 1.7 : 0 });
  const stars = Object.values(P.stars).reduce((a, b) => a + b, 0); const daily = P.daily === dayKey(); const lv = levelOf(P.xp);
  let x0 = null; const hero = h('div.hero', { onpointerdown: (e) => { x0 = e.clientX; }, onpointerup: (e) => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 45) swap(d > 0 ? 1 : -1); else { stage?.poke(); sfx.charge(); } } });
  const tile = (id, icon, label, sub, to) => h(`button.tile.t-${id}`, { type: 'button', onclick: () => go(to || id) }, h('i', icon), h('b', label), h('small', sub));
  return h('section.home', h('header.top', h('div.lv', { style: { '--p': levelProgress(P.xp) } }, h('b', lv), h('small', 'المستوى')), h('span.chip', `🪙 ${P.coins}`), h('span.chip', `🔥 ${P.streak.n}`), h('span.sp'), h('button.ic', { type: 'button', 'aria-label': 'الإعدادات', onclick: () => go('settings') }, '⚙')),
    h('div.logo', h('span', 'تحدي الكيبورد'), h('small', 'مع أبو جنان')), hero,
    h('div.who', h('button.ic', { type: 'button', 'aria-label': 'الشخصية السابقة', onclick: () => swap(-1) }, '›'), h('div', nm, tt), h('button.ic', { type: 'button', 'aria-label': 'الشخصية التالية', onclick: () => swap(1) }, '‹')),
    h('div.menu', h('button.play', { type: 'button', onclick: () => go('setup') }, h('b', 'العب الآن'), h('small', 'سباق سريع ضد 3 منافسين')),
      h(`button.daily${daily ? '.ok' : ''}`, { type: 'button', onclick: startDaily }, h('i', daily ? '✅' : '🎁'), h('b', 'تحدي اليوم'), h('small', daily ? 'أكملته، ارجع بكرة' : '+50 🪙')),
      h('div.tiles', tile('journey', '🗺️', 'رحلة السودان', `${stars}/${STATIONS.length * 3} ⭐`), tile('arcade', '🎯', 'ألعاب سريعة', '3 تحديات'), tile('trainer', '🎓', 'المدرّب', 'دروس وتمارين'), tile('workshop', '🛠️', 'ورشة الأدوات', 'طوّر أدواتك'), tile('friends', '🤝', 'مع الأصحاب', window.AndroidBT ? 'بلوتوث' : 'تحديات'), tile('stats', '📊', 'إحصائياتي', `${P.got.length}/${ACHIEVEMENTS.length} شارة`)),
      PGS.available ? h('div.pgs', h('button', { type: 'button', onclick: () => PGS.board() }, h('i', '🏆'), h('b', 'لوحة الصدارة')), h('button', { type: 'button', onclick: () => PGS.achievements() }, h('i', '🎖️'), h('b', 'الإنجازات'))) : null));
};

// ───────────── تجهيز السباق ─────────────
export function setupForm() {
  const f = h('div.setup'); const group = (title, items, cur, set, cls) => h(`div.group.${cls}`, h('h2', title), h('div.opts', { role: 'radiogroup', 'aria-label': title }, items.map((o) => h('button.opt', { type: 'button', role: 'radio', 'aria-checked': String(o.id === cur), style: { '--c': o.color || '#2b86d9' }, onclick: () => { set(o.id); save(); draw(); } }, o.pic || h('i', o.icon), h('b', o.label), o.desc && h('small', o.desc)))));
  const draw = () => { const y = f.closest('.scroll')?.scrollTop; f.replaceChildren(
    group('شخصيتك', CHARACTERS.map((c) => ({ id: c.id, label: c.name, color: c.accent, pic: h('img', { src: `characters/${c.id}/thumb.webp`, alt: '', width: 96, height: 96 }) })), prefs.character, (v) => { prefs.character = v; showroom(); }, 'chars'),
    group('الفئة', [CAT_ALL, ...CATEGORIES], prefs.category, (v) => { prefs.category = v; }, 'cats'), group('طول النص', KINDS, prefs.kind, (v) => { prefs.kind = v; }, 'three'),
    group('المستوى', Object.values(DIFFICULTIES).map((d) => ({ id: d.id, label: d.label, icon: d.icon, desc: d.hint, color: { easy: '#1f9d5b', medium: '#d98a1f', rocket: '#d8362a' }[d.id] })), prefs.difficulty, (v) => { prefs.difficulty = v; }, 'three'),
    group('المضمار', WORLDS.map((w) => ({ id: w.id, label: w.name, icon: w.icon, desc: `${w.place} · ${w.time}`, color: w.colors[0] })), prefs.world, (v) => { prefs.world = v; showroom(); }, 'two')); if (y != null) f.closest('.scroll').scrollTop = y; };
  draw(); return f;
}
SCREENS.setup = () => { showroom(); const p = page('جهّز سباقك', setupForm()); p.append(h('footer.cta', btn('انطلق 🏁', startQuick, 'gold.big'))); return p; };

const foes = (n, first) => { const pool = CHARACTERS.filter((c) => c.id !== prefs.character && c.id !== first).sort(() => Math.random() - 0.5); const list = first && first !== prefs.character ? [characterById(first), ...pool] : pool; return list.slice(0, n).map((c, i) => ({ id: `r${i}`, character: c.id, name: c.name, color: RIVALS[i] })); };
function startQuick() { const id = drawText(prefs.category, prefs.kind); startRace({ mode: 'race', from: 'setup', textId: id, difficulty: prefs.difficulty, world: prefs.world, rivals: foes(3), again: startQuick }); }
function startDaily() { if (P.daily === dayKey()) { toast('أكملت تحدي اليوم، ارجع بكرة 👋'); return; } const ids = allTextIds(MIX, 'long'); const d = new Date(); const s = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); startRace({ mode: 'daily', from: 'home', textId: ids[(s * 7919) % ids.length], difficulty: 'medium', world: WORLDS[s % 4].id, rivals: foes(3), again: startDaily }); }

// ───────────── رحلة السودان ─────────────
SCREENS.journey = () => {
  showroom(); const open = (i) => i === 0 || (P.stars[STATIONS[i - 1].id] || 0) > 0;
  return page('رحلة السودان', h('p.lead', 'من الخرطوم إلى شعاب سنقنيب: في كل محطة منافس ينتظرك. اجمع ثلاث نجوم.'), h('ol.map', STATIONS.map((s, i) => { const n = P.stars[s.id] || 0; const ok = open(i); return h(`li.${i % 2 ? 'l' : 'r'}`, h(`button.stop${ok ? '' : '.lock'}${ok && !n ? '.now' : ''}`, { type: 'button', disabled: !ok, onclick: () => station(s) }, h('i', ok ? s.icon : '🔒'), h('b', s.name), h('small', ok ? '⭐'.repeat(n) + '☆'.repeat(3 - n) : 'أكمل المحطة السابقة'))); })));
};
function station(s) {
  const c = characterById(s.rival === prefs.character ? 'abujinan' : s.rival); const rival = c.id === prefs.character ? 'jinan' : c.id;
  const d = modal(`${s.icon} ${s.name}`, h('div.vs', h('img', { src: `characters/${prefs.character}/thumb.webp`, alt: '' }), h('b', 'ضد'), h('img', { src: `characters/${rival}/thumb.webp`, alt: '' })), h('p.center', `${categoryMeta(s.category).icon} ${categoryMeta(s.category).label} · ${kindMeta(s.kind).label} · ${DIFFICULTIES[s.difficulty].label}`), h('ul.goals', h('li', '⭐ أكمل النص قبل انتهاء الوقت'), h('li', '⭐ احتل المركز الأول'), h('li', `⭐ ${s.goal} كلمة/دقيقة بدقة 92% أو أعلى`)), btn('ابدأ المحطة', () => { d.close(); playStation(s, rival); }, 'gold.big'));
}
function playStation(s, rival) { const r = foes(3, rival); r[0].boost = 1.06; startRace({ mode: 'career', from: 'journey', station: s, textId: drawText(s.category, s.kind), difficulty: s.difficulty, world: s.world, rivals: r, again: () => playStation(s, rival) }); }

// ───────────── الألعاب السريعة والمدرّب ─────────────
const stream = (n) => lessonWords(LESSONS[5], { count: n }).join(' ');
function startSprint() { startRace({ mode: 'sprint', from: 'arcade', text: stream(190), seconds: 60, world: prefs.world, title: 'تحدي الدقيقة', again: startSprint }); }
function startSurvive() { startRace({ mode: 'survive', from: 'arcade', text: stream(260), seconds: Infinity, world: prefs.world, title: 'بلا غلطة', again: startSurvive }); }
SCREENS.arcade = () => { showroom(); const card = (i, t, d, best, fn, c) => h('button.game', { type: 'button', style: { '--c': c }, onclick: fn }, h('i', i), h('div', h('b', t), h('p', d), h('small', `أفضل نتيجة: ${best}`))); return page('ألعاب سريعة', card('🌧️', 'مطر الكلمات', 'كلمات تهبط من السماء. اكتبها قبل أن تلمس الأرض، ولك ثلاث أرواح.', `${P.best.rain} كلمة`, () => go('rain'), '#2b86d9'), card('⏱️', 'تحدي الدقيقة', 'أكبر عدد من الكلمات خلال 60 ثانية.', `${P.best.sprint} كلمة/دقيقة`, startSprint, '#d98a1f'), card('💀', 'بلا غلطة', 'غلطة واحدة تنهي الجولة. إلى أين تصل؟', `${P.best.survive} حرفًا`, startSurvive, '#c43a5a')); };
const cleanCustom = (s) => s.normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[«»"'()\[\]{}\-–—_*#]/g, ' ').replace(/[^\u0621-\u063A\u0641-\u064A0-9 ،؛؟.!:\s]/g, ' ').replace(/\s+/g, ' ').replace(/ ([،؛؟.!:])/g, '$1').trim().slice(0, 1200);
function lesson(l, weak = '') { startRace({ mode: 'lesson', from: 'trainer', text: lessonWords(l, { count: 16, weak }).join(' '), world: prefs.world, title: l.name, hint: l.hint, again: () => lesson(l, weak) }); }
SCREENS.trainer = () => {
  showroom(); const w = weakLetters(P); const ta = h('textarea', { rows: 4, maxlength: 2000, placeholder: 'الصق هنا درسًا أو قصيدة أو أي نص عربي…', 'aria-label': 'نصك الخاص' }); ta.value = local.get('kb3-custom', '');
  const custom = () => { const t = cleanCustom(ta.value); if ([...t].length < 10) { toast('اكتب نصًا عربيًا أطول قليلًا', 'bad'); return; } local.set('kb3-custom', ta.value); startRace({ mode: 'custom', from: 'trainer', text: t, difficulty: prefs.difficulty, world: prefs.world, rivals: foes(3), title: 'نصي الخاص', again: custom }); };
  return page('المدرّب', h('p.lead', 'دروس بلا عداد: ركّز على الدقة، والسرعة تأتي وحدها.'), h('div.lessons', LESSONS.map((l) => h('button.lesson', { type: 'button', onclick: () => lesson(l) }, h('b', l.name), h('span', l.letters ? [...l.letters].slice(0, 6).join(' ') : 'أ ب ت …')))), h('div.card', h('h2', '🎯 تمرين نقاط ضعفك'), w.length ? [h('div.weak', w.map((x) => h('span', h('b', x.ch), h('small', `${Math.round(x.rate * 100)}% خطأ`)))), btn('تمرّن عليها', () => lesson({ name: 'نقاط ضعفك', hint: 'كلمات مليانة بالحروف التي تخطئ فيها' }, w.map((x) => x.ch).join('')), 'green')] : h('p', 'العب بضع جولات أولًا، وبعدها يعرف المدرّب الحروف التي تتعبك.')), h('div.card', h('h2', '📝 نصي الخاص'), ta, btn('العب بهذا النص', custom, 'blue')));
};

// ───────────── الورشة والإحصائيات ─────────────
SCREENS.workshop = () => { showroom(); return page('ورشة الأدوات', h('p.lead', `اكتب ${WORDS_PER_CHARGE} كلمات بلا خطأ لتحصل على شحنة، ثم اختر الأداة المناسبة أثناء السباق.`), TOOLS.map((t) => { const l = P.tools[t.id]; const max = l >= MAX_TOOL_LEVEL; const c = upgradeCost(l); return h('div.tool', { style: { '--c': t.color } }, h('i', t.icon), h('div', h('b', t.name), h('p', t.desc), h('div.pips', Array.from({ length: MAX_TOOL_LEVEL }, (_, i) => h(i < l ? 'u.on' : 'u'))), h('small', max ? t.stat(l) : `${t.stat(l)} ← ${t.stat(l + 1)}`)), max ? h('span.max', 'كامل') : btn(`🪙 ${c}`, () => { if (buyUpgrade(P, t.id)) { save(); sfx.win(); toast(`ترقّت أداة ${t.name} 🎉`, 'good'); go('workshop', null, { back: true }); } else toast('عملاتك لا تكفي. اربح سباقات أكثر!', 'bad'); }, P.coins >= c ? 'gold.sm' : 'ghost.sm')); })); };
function chart(runs) {
  const d = runs.slice(-24); if (d.length < 2) return h('p', 'العب جولتين على الأقل لتظهر حركة سرعتك هنا.'); const W = 320; const H = 130; const mx = Math.max(20, ...d.map((r) => r[1])) * 1.1; const X = (i) => W - 8 - (i / (d.length - 1)) * (W - 16); const Y = (v) => H - 14 - (v / mx) * (H - 28); const pts = d.map((r, i) => `${X(i).toFixed(1)},${Y(r[1]).toFixed(1)}`);
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('class', 'chart'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `سرعتك في آخر ${d.length} جولة، آخرها ${d.at(-1)[1]} كلمة في الدقيقة`);
  s.innerHTML = `<polygon points="${X(0)},${H - 14} ${pts.join(' ')} ${X(d.length - 1)},${H - 14}" fill="#5BD6A7" opacity=".18"/><polyline points="${pts.join(' ')}" fill="none" stroke="#5BD6A7" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(d.length - 1)}" cy="${Y(d.at(-1)[1])}" r="6" fill="#FFC93D"/>`; return s;
}
const HEAT = ['ضصثقفغعهخحجد', 'شسيبلاتنمكط', 'ذئءؤرىةوزظ'];
SCREENS.stats = () => {
  showroom(); const t = P.totals; const box = (v, l) => h('div', h('b', v), h('small', l)); const recent = P.runs.slice(-10); const acc = recent.length ? Math.round(recent.reduce((a, r) => a + r[2], 0) / recent.length) : 0;
  const heat = (c) => { const k = P.keys[c]; if (!k || k[0] + k[1] < 5) return 'none'; const r = k[1] / (k[0] + k[1]); return r < 0.02 ? 'a' : r < 0.06 ? 'b' : r < 0.14 ? 'c' : 'd'; };
  return page('إحصائياتي', h('div.nums', box(P.best.points.toLocaleString('en'), 'أعلى نقاط'), box(P.best.wpm, 'أعلى سرعة'), box(`${acc}%`, 'دقة آخر 10'), box(t.races, 'سباق'), box(t.wins, 'فوز'), box(t.chars.toLocaleString('en'), 'حرف صحيح')), h('div.card', h('h2', 'سرعتك مع الوقت'), chart(P.runs)), h('div.card', h('h2', 'خريطة حروفك'), h('div.heat', { dir: 'ltr' }, HEAT.map((r) => h('div', [...r].map((c) => h(`span.h-${heat(c)}`, c))))), h('p.legend', h('span.h-a', 'متقن'), h('span.h-b', 'جيد'), h('span.h-c', 'يحتاج تمرين'), h('span.h-d', 'صعب'))), h('h2', `الشارات ${P.got.length}/${ACHIEVEMENTS.length}`), h('div.badges', ACHIEVEMENTS.map((a) => h(`div.badge${P.got.includes(a.id) ? '.on' : ''}`, h('i', a.icon), h('b', a.name), h('small', a.desc)))));
};

// صفحتان مستقلتان بجوار index.html، والرجوع منهما يعيد اللاعب إلى الإعدادات
const openPage = (f) => { save(); sessionStorage.setItem('kb3-return', '1'); location.href = f; };
SCREENS.settings = () => {
  const nm = h('input', { type: 'text', maxlength: 20, placeholder: characterById(prefs.character).name, 'aria-label': 'اسمك', oninput: () => { prefs.nick = nm.value.trim(); save(); } }); nm.value = prefs.nick;
  const tog = (k, label, fn) => { const i = h('input', { type: 'checkbox', onchange: () => { prefs[k] = i.checked; save(); fn?.(); } }); i.checked = prefs[k]; return h('label.row', h('span', label), i); };
  const seg = (k, label, opts, fn) => h('div.row', h('span', label), h('div.seg', opts.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(prefs[k] === v), onclick: (e) => { prefs[k] = v; save(); fn?.(); [...e.target.parentNode.children].forEach((b) => b.setAttribute('aria-pressed', String(b === e.target))); } }, t)))); const au = () => setAudio(prefs);
  showroom(); return page('الإعدادات', h('div.card', h('label.row', h('span', 'اسمك في السباق'), nm), seg('font', 'حجم الخط', [[1, 'كبير'], [1.18, 'أكبر'], [1.36, 'ضخم']], applyFont), tog('sfx', 'المؤثرات الصوتية', au), tog('music', 'الموسيقى', au), tog('vibrate', 'الاهتزاز'), tog('motion', 'حركة الكاميرا والاهتزاز البصري', () => { if (stage) stage.reduced = noMotion(); }), seg('quality', 'جودة الرسوم', [['auto', 'تلقائي'], ['low', 'خفيفة'], ['medium', 'متوسطة'], ['high', 'عالية']], () => stage?.setQuality(prefs.quality))), h('div.card', h('h2', 'عن اللعبة'), h('p', `عدد النصوص: ${totalTexts()}، ومع كل نص معلومة إضافية. وفيها 6 شخصيات و4 مضامير. تقدمك محفوظ على جهازك.${PGS.available ? ' ولوحة الصدارة والإنجازات اختيارية عبر Google Play.' : ''}`), h('div.btns', btn('طريقة اللعب', howto, 'blue'), btn('عن المطور والمنظومة', () => openPage('about.html'), 'ghost'), btn('سياسة الخصوصية', () => openPage('privacy.html'), 'ghost'), btn('مسح تقدمي', () => { const d = modal('مسح كل التقدم؟', h('p', 'ستُحذف النجوم والعملات والإحصائيات من هذا الجهاز نهائيًا.'), h('div.btns', btn('نعم، امسح', () => { Object.keys(localStorage).filter((k) => k.startsWith('kb3-')).forEach((k) => localStorage.removeItem(k)); location.reload(); }, 'red'), btn('إلغاء', () => d.close(), 'ghost'))); }, 'ghost'))));
};
function howto() { modal('طريقة اللعب', h('ol.how', h('li', 'الطريق مصنوع من مفاتيح مكتوب عليها النص. كل حرف صحيح خطوة للأمام.'), h('li', 'المفتاح الذهبي هو الحرف التالي. الأخضر صحيح، والأحمر خطأ: امسحه ثم أكمل.'), h('li', 'كل كلمة صحيحة تنتهي بالمسافة تفرغ الخانة للكلمة التالية.'), h('li', `${WORDS_PER_CHARGE} كلمات بلا خطأ تعطيك شحنة ⚡ تستخدمها في نيترو أو تجميد أو درع أو وقت.`), h('li', 'بعد كل سباق تظهر معلومة جديدة عن النص الذي كتبته.')), touch ? null : h('p.legend', 'اختصارات: Tab للأداة الأولى، وEsc للخروج.')); }

// ───────────── شاشة السباق ─────────────
const COACH = { overtake: ['تجاوزته! 🔥', 'في المقدمة!', 'كدا الكلام!'], overtaken: ['سبقك! الحقه', 'ركّز وارجع!'], near: ['آخر شوية!', 'النهاية قدامك!'] };
// الأحاديث والنصوص التي فيها لفظ الجلالة لا تُكتب حروفها على مفاتيح تدوسها الأقدام: نقاط بدل الحروف
const SACRED = /الله|لله|اللهم/;
const trackChars = (t, chars) => (t.category === 'islamic' || SACRED.test(t.text) ? chars.map((c) => (c === ' ' ? ' ' : '•')) : chars);
export function startRace(cfg) {
  const t = cfg.textId ? getText(cfg.textId) : { text: cfg.text, title: cfg.title || '', source: '', info: '' }; if (!t) { toast('تعذر تحميل النص', 'bad'); return; }
  raceCfg = { rivals: [], difficulty: 'medium', ...cfg, t }; go('race');
}
SCREENS.race = () => {
  const c = raceCfg; const chars = [...c.t.text]; const solo = !['bt', 'room'].includes(c.mode);
  const el = { stage: h('div.r-stage'), time: h('b', '—'), wpm: h('b', '0'), acc: h('b', '100%'), place: h('b', '—'), mini: h('div.mini', { 'aria-hidden': 'true' }), tags: h('div.tags', { 'aria-hidden': 'true' }), count: h('div.count'), pop: h('div.pop', { role: 'status', 'aria-live': 'polite' }), combo: h('div.combo'), charge: h('div.charge'), text: h('p.r-text', { lang: 'ar' }), wrap: h('div.r-wrap'), input: h('input.r-input', { type: 'text', dir: 'rtl', lang: 'ar', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'next', 'aria-label': 'اكتب الكلمة الحالية هنا' }), next: h('span.r-next'), vkb: h('div.vkb', { dir: 'ltr', 'aria-hidden': 'true' }), flash: h('div.flash') };
  const hasTools = solo && ['race', 'career', 'daily', 'custom'].includes(c.mode); const tools = TOOLS.map((q) => h('button.tb', { type: 'button', style: { '--c': q.color }, 'aria-label': q.name, onpointerdown: (e) => { e.preventDefault(); useTool(q.id); } }, h('i', q.icon), h('small', q.name)));
  const spans = []; const words = h('span'); let w = h('span.w'); chars.forEach((ch) => { const s = h(ch === ' ' ? 'span.sp' : 'span', ch === ' ' ? ' ' : ch); spans.push(s); if (ch === ' ') { words.append(w, s); w = h('span.w'); } else w.append(s); }); words.append(w); el.text.append(words); el.wrap.append(el.text);
  const root = h('section.race', el.stage, h('div.hud', h('button.ic', { type: 'button', 'aria-label': 'إنهاء الجولة', onclick: quitGame }, '✕'), h('div.stat.tm', el.time, h('small', 'الوقت')), c.rivals.length ? h('div.stat.pl', el.place, h('small', 'المركز')) : null, h('div.stat', el.wpm, h('small', 'كلمة/د')), h('div.stat', el.acc, h('small', 'الدقة'))), el.mini, h('div.panel', h('div.r-head', h('b', c.t.title || c.title || (c.textId ? categoryMeta(c.t.category).label : '')), el.combo), el.wrap, h('div.r-row', el.input, el.next), touch ? null : el.vkb));
  el.stage.append(el.tags, el.flash, ...(hasTools ? [h('div.toolbar', el.charge, tools)] : []), el.count, el.pop); el.wrap.addEventListener('click', () => el.input.focus({ preventScroll: true }));
  let popT = 0; const pop = (m, k = '') => { el.pop.textContent = m; el.pop.className = `pop on ${k}`; clearTimeout(popT); popT = setTimeout(() => { el.pop.className = 'pop'; }, 1300); };
  const vk = touch ? null : buildKeyboard(el.vkb, ({ ch, back: b }) => { el.input.value = b ? [...el.input.value].slice(0, -1).join('') : el.input.value + ch; el.input.dispatchEvent(new Event('input')); });
  const race = new Race({ mode: c.mode, text: c.t.text, difficulty: c.difficulty, seconds: c.seconds ?? null, rivals: c.rivals, tools: hasTools ? P.tools : null, delayMs: c.delayMs ?? 3200, now: performance.now(), emit: on });
  G = { race, el, cfg: c }; let marks = -1; let nearSaid = false;
  if (stage) { stage.mount(el.stage); stage.race({ world: c.world || prefs.world, chars: trackChars(c.t, chars), racers: [{ id: 'me', character: prefs.character, color: '#FFC93D' }, ...c.rivals] }); }
  const tags = [{ name: nick(), me: true }, ...c.rivals].map((r, i) => { const e = h(`span${r.me ? '.me' : ''}`, { style: { '--c': r.color || '#FFC93D' } }, h('b'), r.name); el.tags.append(e); const m = h(`i${r.me ? '.me' : ''}`, { style: { '--c': r.color || '#FFC93D' } }); el.mini.append(m); return { e, m, rank: e.firstChild, name: e.lastChild, i }; }); const pt = {};

  function on(type, d = {}) {
    if (type === 'hit') { stage?.hit(d.index, true); sfx.key(d.combo); if (vk) flashKey(d.ch, true); if (d.combo && d.combo % 25 === 0) { pop(`سلسلة ${d.combo} 🔥`, 'fire'); sfx.charge(); } } else if (type === 'miss') { stage?.hit(d.index, false); sfx.wrong(); buzz(35); if (vk) flashKey(d.ch, false); el.input.classList.remove('shake'); void el.input.offsetWidth; el.input.classList.add('shake'); } else if (type === 'block') { sfx.block(); pop('الدرع صدّها! 🛡️', 'good'); } else if (type === 'go') { el.count.textContent = 'انطلق!'; el.count.className = 'count go'; setTimeout(() => { el.count.className = 'count'; el.count.textContent = ''; }, 750); sfx.go(); buzz(60); el.input.value = ''; paint(); } else if (type === 'charge') { sfx.charge(); pop('شحنة جديدة ⚡', 'good'); drawTools(); } else if (type === 'tool') { sfx[d.id]?.(); buzz(30); const q = toolById(d.id); pop(`${q.icon} ${q.name}!`, 'good'); if (d.id === 'nitro') { stage?.nitro(1.6); el.input.value = chars.slice(race.committed, race.tracker.prefix).join(''); } if (d.id === 'freeze') stage?.freeze(d.value); if (d.id === 'shield') stage?.setShield(true); el.flash.style.setProperty('--c', q.color); el.flash.classList.remove('on'); void el.flash.offsetWidth; el.flash.classList.add('on'); drawTools(); paint(); } else if (type === 'overtake') { sfx.up(); pop(pick(COACH.overtake), 'good'); } else if (type === 'overtaken') { sfx.down(); pop(pick(COACH.overtaken), 'bad'); } else if (type === 'rivalDone') { const i = race.rivals.indexOf(d.rival); stage?.finish(i + 1); } else if (type === 'end') finish(d);
  }
  function drawTools() { if (!hasTools) return; el.charge.replaceChildren(...Array.from({ length: MAX_CHARGES }, (_, i) => h(i < race.charges ? 'u.on' : 'u', '⚡'))); tools.forEach((b) => b.classList.toggle('ready', race.charges > 0)); }
  function useTool(id) { if (!race.use(id)) { pop(race.charges < 1 ? `اكتب ${WORDS_PER_CHARGE - race.cleanWords} كلمات بلا خطأ` : 'صحّح الخطأ أولًا'); sfx.block(); } el.input.focus({ preventScroll: true }); }
  G.useFirst = () => hasTools && race.charges > 0 && useTool('nitro');
  function paint() {
    const typed = [...race.tracker.value]; const err = race.hasError; const p = typed.length; const lo = Math.max(0, Math.min(marks, p) - 14); const hi = Math.min(chars.length, Math.max(marks, p) + 14); const a = marks < 0 ? 0 : lo; const b = marks < 0 ? chars.length : hi;
    for (let i = a; i < b; i++) { const base = chars[i] === ' ' ? 'sp' : ''; const st = i < p ? (typed[i] === chars[i] ? 'ok' : 'no') : i === p && !err ? 'cur' : ''; const v = `${base} ${st}`.trim(); if (spans[i].className !== v) spans[i].className = v; } marks = p;
    const nx = err ? '\b' : chars[p]; el.next.textContent = err ? '⌫' : nx === ' ' ? '␣' : nx || '✓'; el.next.classList.toggle('bad', err); el.input.classList.toggle('bad', err); if (vk) highlightNext(nx, vk.shiftEls);
    const s = spans[Math.min(p, spans.length - 1)]; const top = s.offsetTop; const lh = s.offsetHeight || 40; if (top < el.wrap.scrollTop || top + lh * 1.9 > el.wrap.scrollTop + el.wrap.clientHeight) { const LH = parseFloat(getComputedStyle(el.text).lineHeight) || lh; el.wrap.scrollTo({ top: Math.floor((top + lh / 2) / LH) * LH, behavior: 'smooth' }); }
    el.acc.textContent = `${race.tracker.accuracy}%`; el.combo.textContent = race.combo >= 8 ? `×${race.combo}` : '';
  }
  el.input.addEventListener('input', () => { const rest = race.input(el.input.value); if (el.input.value !== rest) el.input.value = rest; paint(); });
  el.input.addEventListener('paste', (e) => { e.preventDefault(); toast('اللصق ممنوع، اكتبها بإيدك 😄'); }); el.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); if (e.key === 'Tab') { e.preventDefault(); G?.useFirst?.(); } });
  let last = performance.now(); let secs = null; let hudAt = 0;
  const frame = (dt, now) => {
    race.tick(now, dt); c.onTick?.(race, now);
    if (race.status === 'countdown') { const n = Math.ceil(-race.elapsed / 1000); if (n !== secs) { secs = n; if (n <= 3) { el.count.textContent = n; el.count.className = 'count'; void el.count.offsetWidth; el.count.className = 'count on'; sfx.count(); } } }
    const over = race.status === 'done'; const started = race.status !== 'countdown'; const lost = over && race.result && !race.result.completed; const order = race.standings();
    stage?.setView([{ chars: race.me.x * race.n, started, stumble: race.hasError, sad: lost, place: race.result?.place ?? 1 }, ...race.rivals.map((r) => ({ chars: r.follower.x * race.n, started, stumble: r.sim?.state === 'fixing' && !race.frozen, place: 1 + order.findIndex((x) => x.id === r.id) }))], { typed: race.tracker.prefix, hasError: race.hasError }); stage?.setShield(race.shield && !over);
    if (stage) tags.forEach((t) => { const q = stage.project(t.i, pt); if (!q) return; const x = clamp(q.x, 34, stage.size.w - 34); t.e.style.transform = `translate3d(${x.toFixed(1)}px,${Math.max(58, q.y).toFixed(1)}px,0) translate(-50%,-100%)`; t.e.classList.toggle('off', q.off !== 0); });
    tags.forEach((t) => { const v = t.i ? race.rivals[t.i - 1].follower.x : race.me.x; t.m.style.right = `${(v * 100).toFixed(2)}%`; });
    if (now - hudAt > 120) { hudAt = now; const L = race.left; el.time.textContent = Number.isFinite(L) ? fmt(Math.max(0, L)) : fmt(Math.max(0, race.elapsed)); el.time.classList.toggle('low', started && !over && L < 10000); el.wpm.textContent = race.status === 'running' && race.elapsed > 1500 ? race.wpm : over ? race.result?.wpm ?? 0 : 0; el.place.textContent = started ? `${race.shownRank || race.rank}` : '—'; tags.forEach((t) => { const id = t.i ? race.rivals[t.i - 1].id : 'me'; t.rank.textContent = started ? 1 + order.findIndex((x) => x.id === id) : ''; if (t.i && t.name.textContent !== race.rivals[t.i - 1].name) t.name.textContent = race.rivals[t.i - 1].name; }); if (!nearSaid && race.tracker.progress > 0.82 && !over && race.n > 60) { nearSaid = true; pop(pick(COACH.near)); } }
  };
  let raf = 0; if (stage) { stage.onFrame = frame; } else { const loop = (now) => { raf = requestAnimationFrame(loop); frame(clamp((now - last) / 1000, 0, 0.1), now); last = now; }; raf = requestAnimationFrame(loop); root.classList.add('flat'); }
  // إذا كانت الصفحة مخفية تتوقف الإطارات، فنُبقي ساعة السباق دقيقة
  const guard = setInterval(() => { if (document.hidden) race.tick(performance.now(), 0.05); }, 500); let endT = 0;
  function finish(res) { el.input.blur(); el.input.disabled = true; if (res.completed && c.rivals.length) stage?.finish(0); else if (res.completed) stage?.celebrate(); if (res.completed && (res.place === 1 || !c.rivals.length)) sfx.win(); else sfx.lose(); buzz(res.completed ? [40, 60, 90] : 120); pop(res.timeout && !res.completed ? 'انتهى الوقت ⏱️' : c.mode === 'survive' ? 'انتهت السلسلة!' : 'وصلت! 🎉', res.completed ? 'good' : 'bad'); c.onEnd?.(res); endT = setTimeout(() => go('result', { res, race }), noMotion() ? 900 : 2700); }
  fit(); addEventListener('resize', fit); visualViewport?.addEventListener('resize', fit); setTimeout(() => el.input.focus({ preventScroll: true }), 30); el.input.focus({ preventScroll: true }); drawTools(); paint();
  leave = () => { clearTimeout(endT); clearInterval(guard); cancelAnimationFrame(raf); if (stage) stage.onFrame = null; removeEventListener('resize', fit); visualViewport?.removeEventListener('resize', fit); document.documentElement.style.removeProperty('--vh'); document.body.classList.remove('kb'); G = null; };
  return root;
};
const fmt = (ms) => { const s = Math.ceil(ms / 1000); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s); };
let full = 0;
function fit() { const v = visualViewport; const hh = Math.round(v ? v.height : innerHeight); full = Math.max(full, hh); document.documentElement.style.setProperty('--vh', `${hh}px`); document.body.classList.toggle('kb', touch && full - hh > 130); scrollTo(0, 0); }
addEventListener('orientationchange', () => { full = 0; });
export function quitGame() { if (G?.race) { G.race.quit(); G.cfg.onQuit?.(); } go(raceCfg?.from || 'home', null, { back: true }); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]') && screen !== 'home') { e.preventDefault(); back(); } });

// ───────────── مطر الكلمات ─────────────
SCREENS.rain = () => {
  raceCfg = { mode: 'rain', from: 'arcade', again: () => go('rain'), t: { text: '' } }; const st = h('div.r-stage'); const sc = h('b', '0'); const lives = h('b'); const input = h('input.r-input', { type: 'text', dir: 'rtl', lang: 'ar', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'اكتب أي كلمة تراها…', 'aria-label': 'اكتب الكلمة' });
  const flat = h('div.flatrain'); const root = h('section.race.rain', st, h('div.hud', h('button.ic', { type: 'button', 'aria-label': 'إنهاء', onclick: quitGame }, '✕'), h('div.stat', sc, h('small', 'كلمة')), h('div.stat.pl', lives, h('small', 'أرواح'))), h('div.panel', h('div.r-row', input))); if (!stage) st.append(flat);
  const hearts = () => { lives.textContent = '❤️'.repeat(rain.lives) || '—'; }; const rain = new Rain({ words: wordBank(), emit: (t, d) => { if (t === 'spawn') stage?.dropAdd(d); else if (t === 'catch') { stage?.dropEnd(d, true); sfx.boom(); buzz(15); sc.textContent = rain.score; } else if (t === 'land') { stage?.dropEnd(d, false); sfx.wrong(); buzz(70); hearts(); } else if (t === 'wrong') sfx.block(); else if (t === 'end') { sfx.lose(); input.disabled = true; endT = setTimeout(() => go('result', { res: { ...d, completed: true, elapsedMs: d.ms } }), 1400); } } }); let endT = 0; hearts();
  const frame = (dt) => { rain.tick(dt); if (stage) stage.aimDrop = rain.target(input.value)?.id ?? null; else flat.replaceChildren(...rain.drops.map((d) => h('span', { style: { top: `${(1 - d.y) * 86}%`, right: `${d.lane * 19 + 2}%` } }, d.word))); }; let raf = 0; if (stage) { stage.mount(st); stage.rain({ character: prefs.character, world: prefs.world }); stage.onFrame = frame; } else { let l = performance.now(); const loop = (n) => { raf = requestAnimationFrame(loop); frame(clamp((n - l) / 1000, 0, 0.1)); l = n; }; raf = requestAnimationFrame(loop); }
  input.addEventListener('input', () => { input.value = rain.input(input.value); }); fit(); addEventListener('resize', fit); visualViewport?.addEventListener('resize', fit); setTimeout(() => input.focus({ preventScroll: true }), 30);
  leave = () => { clearTimeout(endT); cancelAnimationFrame(raf); if (stage) stage.onFrame = null; removeEventListener('resize', fit); visualViewport?.removeEventListener('resize', fit); document.documentElement.style.removeProperty('--vh'); document.body.classList.remove('kb'); }; return root;
};

// ───────────── النتيجة ─────────────
SCREENS.result = ({ res, race } = {}) => {
  const c = raceCfg; const won = res.completed && (res.place === 1 || !c.rivals?.length); const arcade = ['rain', 'sprint', 'survive'].includes(c.mode); const old = P.best[c.mode] || 0;
  const points = roundPoints({ ...res, mode: c.mode }, c.difficulty); const record = points > 0 && points > P.best.points;
  const rw = recordRun(P, { ...res, points, mode: c.mode, ms: res.elapsedMs, textId: c.textId, kind: c.t.kind }); let stars = 0; let bonus = 0;
  if (c.station) { stars = stationStars(c.station, res); P.stars[c.station.id] = Math.max(P.stars[c.station.id] || 0, stars); const got = ACHIEVEMENTS.filter((a) => !P.got.includes(a.id) && a.test(P)); got.forEach((a) => { P.got.push(a.id); P.coins += 40; rw.achievements.push(a); }); }
  if (c.mode === 'daily' && res.completed) { P.daily = dayKey(); P.coins += 50; bonus = 50; } save(); PGS.round(P, points);
  if (stage) { stage.mount(bg); stage.podium({ character: prefs.character, won, world: c.world || prefs.world }); }
  const best = arcade && res.score > old; const title = c.mode === 'lesson' ? 'أحسنت، درس مكتمل!' : arcade ? (best ? 'رقم قياسي جديد! 🎉' : 'جولة حلوة!') : !res.completed ? 'انتهى الوقت' : res.place === 1 ? 'المركز الأول! 🏆' : res.place ? `المركز ${res.place} من ${res.total}` : 'وصلت!';
  const big = arcade ? [res.score, { rain: 'كلمة', sprint: 'كلمة/دقيقة', survive: 'حرفًا بلا خطأ' }[c.mode]] : [res.wpm, 'كلمة/دقيقة']; const num = h('b', '0'); const t0 = performance.now(); const cnt = (n) => { const k = clamp((n - t0) / 900, 0, 1); num.textContent = Math.round(big[0] * (1 - (1 - k) ** 3)); if (k < 1 && num.isConnected) requestAnimationFrame(cnt); }; requestAnimationFrame(() => requestAnimationFrame(cnt));
  const nextSt = c.station && stars > 0 ? STATIONS[STATIONS.indexOf(c.station) + 1] : null; if (rw.coins + bonus) setTimeout(sfx.coin, 700);
  return h(`section.result${won ? '.won' : ''}`, h('div.res-top', h('h1', title), c.station ? h('div.stars', [1, 2, 3].map((i) => h(i <= stars ? 'span.on' : 'span', { style: { '--i': i } }, '★'))) : null), h('div.sheet', h('div.score', h('div.bigs', num, h('small', big[1])), h('div.mini-s', c.mode === 'rain' ? h('span', h('b', res.combo), 'أطول سلسلة') : h('span', h('b', `${res.accuracy}%`), 'الدقة'), h('span', h('b', fmt(res.elapsedMs)), 'الزمن'), c.mode === 'rain' ? null : h('span', h('b', res.combo), 'سلسلة'))), h('div.gain', points ? h('span.pts', `🏅 ${points.toLocaleString('en')} نقطة${record ? ' · أعلى نقاطك!' : ''}`) : null, h('span', `🪙 +${rw.coins + bonus}`), h('span', `✨ +${rw.xp}`), rw.levelUp ? h('span.lvup', `المستوى ${rw.levelUp}!`) : null), c.t.info && res.completed ? h('div.info', h('h2', '💡 هل تعلم؟'), h('p', c.t.info), c.t.source ? h('small', `المصدر: ${c.t.source}`) : null) : !res.completed ? h('p.center', `كتبت ${Math.round(res.progress * 100)}% من النص. أكمله لتكشف المعلومة المخفية!`) : null, rw.achievements.map((a) => h('div.ach', h('i', a.icon), h('div', h('b', `شارة: ${a.name}`), h('small', a.desc)))), race && c.rivals.length > 0 && !c.live ? h('ol.table', race.standings().map((r, i) => h(r.me ? 'li.me' : 'li', h('b', i + 1), h('span', r.me ? nick() : r.name), h('small', r.finishedAt != null ? `${(r.finishedAt / 1000).toFixed(1)} ث` : `${Math.round(r.progress * 100)}%`)))) : null, c.live || null), h('footer.cta', c.again ? btn(nextSt ? 'إعادة' : res.completed || arcade ? 'مرة ثانية' : 'حاول ثانية', c.again, nextSt ? 'ghost' : 'gold.big') : null, nextSt ? btn('المحطة التالية', () => { go('journey', null, { back: true }); station(nextSt); }, 'gold.big') : null, btn('رجوع', back, 'ghost')));
};

// ───────────── التشغيل ─────────────
function applyFont() { document.documentElement.style.setProperty('--fs', prefs.font); }
async function boot() {
  applyFont(); setAudio(prefs); wordBank(CATEGORIES.filter((c) => c.id !== 'islamic').flatMap((c) => KINDS.flatMap((k) => allTextIds(c.id, k.id).map((id) => getText(id).text)))); if (touchStreak(P)) save();
  await Promise.race([Promise.all(['700 40px "Readex Pro"', '400 40px Lalezar'].map((f) => document.fonts.load(f, 'ابت'))), new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
  if (webglAvailable()) try { stage = new Stage({ quality: prefs.quality, reducedMotion: noMotion() }); stage.start(); } catch (e) { console.warn('3D unavailable', e); stage = null; }
  document.documentElement.classList.toggle('no3d', !stage); initPGS({ profile: P, onDeclined: () => toast('سجّل الدخول إلى Google Play Games لتفتحها') }); SCREENS.friends = initFriends({ P, prefs, save, nick, go, page, btn, startRace, setupForm, drawText, RIVALS, showroom, getScreen: () => screen }); go('home'); if (sessionStorage.getItem('kb3-return')) { sessionStorage.removeItem('kb3-return'); go('settings'); }
  requestAnimationFrame(() => { const s = document.getElementById('splash'); s.classList.add('gone'); setTimeout(() => s.remove(), 600); }); window.__ready = true; window.__kb = { get stage() { return stage; }, get G() { return G; }, P, prefs, go };
}
boot();
