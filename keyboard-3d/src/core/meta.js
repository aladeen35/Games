// خارج السباق: الأدوات وترقيتها، رحلة السودان، المدرّب، الإنجازات، وملف اللاعب.
import { clamp } from './game.js';

// ───────────── الأدوات ─────────────
export const TOOLS = [
  { id: 'nitro', name: 'نيترو', icon: '🚀', color: '#ff8a1f', desc: 'يكمل لك الكلمات التالية وينطلق بك', stat: (l) => `${1 + l} كلمات`, value: (l) => 1 + l },
  { id: 'freeze', name: 'تجميد', icon: '❄️', color: '#5ec8ff', desc: 'يجمّد كل المنافسين في أماكنهم', stat: (l) => `${(2 + l * 0.8).toFixed(1)} ثانية`, value: (l) => 2 + l * 0.8 },
  { id: 'shield', name: 'درع', icon: '🛡️', color: '#35dba0', desc: 'يصد الأخطاء فلا تُحسب ولا تكسر السلسلة', stat: (l) => `${4 + l * 2} ثوانٍ`, value: (l) => 4 + l * 2 },
  { id: 'time', name: 'وقت إضافي', icon: '⏱️', color: '#ffd23f', desc: 'يضيف ثواني إلى عداد الجولة', stat: (l) => `+${4 + l * 3} ثوانٍ`, value: (l) => 4 + l * 3 },
];
export const MAX_TOOL_LEVEL = 5;
export const toolById = (id) => TOOLS.find((t) => t.id === id);
export const upgradeCost = (level) => 60 * level * level + 40;   // 100، 280، 580، 1000
export const WORDS_PER_CHARGE = 4;                              // كلمات بلا خطأ تعطي شحنة
export const MAX_CHARGES = 3;

// ───────────── رحلة السودان ─────────────
const st = (id, name, icon, world, category, kind, difficulty, rival, goal) => ({ id, name, icon, world, category, kind, difficulty, rival, goal });
export const STATIONS = [
  st('khartoum', 'الخرطوم', '🏙️', 'nile', 'sudanese', 'short', 'easy', 'jinan', 15),
  st('omdurman', 'أم درمان', '🛍️', 'market', 'motivation', 'short', 'easy', 'salma', 18),
  st('gezira', 'الجزيرة', '🌾', 'market', 'quality', 'short', 'easy', 'wadalbalad', 20),
  st('sennar', 'سنار', '🏰', 'nile', 'sudan', 'short', 'medium', 'alhaj', 22),
  st('kassala', 'كسلا', '⛰️', 'market', 'health', 'long', 'easy', 'bitalnil', 22),
  st('shendi', 'شندي', '🐪', 'meroe', 'general', 'short', 'medium', 'wadalbalad', 25),
  st('meroe', 'مروي', '🔺', 'meroe', 'sudan', 'long', 'medium', 'bitalnil', 26),
  st('karima', 'كريمة وجبل البركل', '🗿', 'meroe', 'arabic', 'short', 'medium', 'alhaj', 28),
  st('dongola', 'دنقلا', '🌴', 'nile', 'islamic', 'long', 'medium', 'jinan', 28),
  st('elobeid', 'الأبيض', '🌳', 'market', 'science', 'long', 'medium', 'salma', 30),
  st('marra', 'جبل مرة', '🏔️', 'meroe', 'sudanese', 'long', 'rocket', 'wadalbalad', 32),
  st('portsudan', 'بورتسودان', '🚢', 'redsea', 'sudan', 'article', 'medium', 'bitalnil', 32),
  st('suakin', 'سواكن', '🕌', 'redsea', 'general', 'article', 'rocket', 'alhaj', 36),
  st('sanganeb', 'سنقنيب', '🐠', 'redsea', 'science', 'article', 'rocket', 'abujinan', 40),
];
/** نجمة للإكمال، ونجمة للمركز الأول، ونجمة لبلوغ السرعة المطلوبة بدقة 92%. */
export function stationStars(station, res) {
  if (!res.completed) return 0;
  return 1 + (res.place === 1 ? 1 : 0) + (res.wpm >= station.goal && res.accuracy >= 92 ? 1 : 0);
}

// ───────────── المدرّب ─────────────
export const LESSONS = [
  { id: 'home', name: 'صف الارتكاز', letters: 'شسيبلاتنمكط', hint: 'أساس الكتابة السريعة: ضع أصابعك هنا دائمًا' },
  { id: 'top', name: 'الصف العلوي', letters: 'ضصثقفغعهخحجد', hint: 'مد الإصبع لأعلى ثم ارجع إلى صف الارتكاز' },
  { id: 'bottom', name: 'الصف السفلي', letters: 'ئءؤرىةوزظذ', hint: 'حركة قصيرة لأسفل من دون تحريك الكف' },
  { id: 'hamza', name: 'الهمزات', letters: 'أإآءئؤ', hint: 'اضغط مطولًا على الألف في كيبورد الهاتف' },
  { id: 'twins', name: 'حروف متشابهة', letters: 'صضطظسشحخجعغ', hint: 'ركز في عدد النقاط ومكانها' },
  { id: 'all', name: 'كل الحروف', letters: '', hint: 'كلمات متنوعة لتثبيت السرعة' },
];

let bank = null;
/** بنك كلمات يُستخرج من نصوص اللعبة نفسها. */
export function wordBank(texts) {
  if (bank && !texts) return bank;
  const seen = new Map();
  for (const t of texts || []) for (const w of t.split(/[^ء-غف-ي]+/u)) { const n = [...w].length; if (n >= 2 && n <= 9) seen.set(w, (seen.get(w) || 0) + 1); }
  bank = [...seen.keys()].filter((w) => !/الله|لله|اللهم|رسول|قرآن/.test(w));
  return bank;
}

export function lessonWords(lesson, { count = 18, rand = Math.random, weak = '' } = {}) {
  const set = new Set([...(weak || lesson.letters)]);
  let pool = wordBank();
  if (set.size) {
    const score = (w) => { const c = [...w]; return c.filter((x) => set.has(x)).length / c.length; };
    const ranked = pool.map((w) => [score(w), w]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]);
    pool = ranked.slice(0, Math.max(120, Math.floor(ranked.length * 0.06))).map(([, w]) => w);
  }
  const out = [];
  while (out.length < count && pool.length) { const w = pool[Math.floor(rand() * pool.length)]; if (w !== out[out.length - 1]) out.push(w); }
  return out;
}

// ───────────── الإنجازات ─────────────
export const ACHIEVEMENTS = [
  { id: 'first', icon: '🏁', name: 'أول خطوة', desc: 'أكمل أول سباق', test: (p) => p.totals.races >= 1 },
  { id: 'win5', icon: '🥇', name: 'خمسة انتصارات', desc: 'فز بخمسة سباقات', test: (p) => p.totals.wins >= 5 },
  { id: 'win50', icon: '🏆', name: 'ملك المضمار', desc: 'فز بخمسين سباقًا', test: (p) => p.totals.wins >= 50 },
  { id: 'wpm30', icon: '💨', name: 'أصابع خفيفة', desc: 'اكتب 30 كلمة في الدقيقة', test: (p) => p.best.wpm >= 30 },
  { id: 'wpm50', icon: '⚡', name: 'أسرع زول', desc: 'اكتب 50 كلمة في الدقيقة', test: (p) => p.best.wpm >= 50 },
  { id: 'wpm70', icon: '🚀', name: 'صاروخ أم درمان', desc: 'اكتب 70 كلمة في الدقيقة', test: (p) => p.best.wpm >= 70 },
  { id: 'clean', icon: '💎', name: 'بلا غلطة', desc: 'أكمل فقرة أو مقالًا بدقة 100%', test: (p) => p.flags.clean },
  { id: 'combo50', icon: '🔥', name: 'سلسلة نار', desc: '100 حرف صحيح متتالٍ', test: (p) => p.best.combo >= 100 },
  { id: 'chars', icon: '⌨️', name: 'عشرة آلاف حرف', desc: 'اكتب 10000 حرف صحيح', test: (p) => p.totals.chars >= 10000 },
  { id: 'streak7', icon: '📅', name: 'أسبوع كامل', desc: 'العب 7 أيام متتالية', test: (p) => p.streak.best >= 7 },
  { id: 'journey', icon: '🗺️', name: 'رحّالة', desc: 'أكمل كل محطات رحلة السودان', test: (p) => STATIONS.every((s) => (p.stars[s.id] || 0) > 0) },
  { id: 'stars', icon: '🌟', name: 'سماء من النجوم', desc: 'اجمع 30 نجمة في الرحلة', test: (p) => Object.values(p.stars).reduce((a, b) => a + b, 0) >= 30 },
  { id: 'reader', icon: '📚', name: 'قارئ نهم', desc: 'اجمع 60 معلومة', test: (p) => p.seen.length >= 60 },
  { id: 'rain', icon: '🌧️', name: 'صيّاد الكلمات', desc: 'اصطد 40 كلمة في مطر الكلمات', test: (p) => p.best.rain >= 40 },
  { id: 'smith', icon: '🛠️', name: 'أسطى الورشة', desc: 'أوصل أداة إلى المستوى الخامس', test: (p) => Object.values(p.tools).some((l) => l >= MAX_TOOL_LEVEL) },
];

// ───────────── ملف اللاعب ─────────────
export function newProfile() {
  return {
    v: 1, xp: 0, coins: 120, tools: { nitro: 1, freeze: 1, shield: 1, time: 1 }, stars: {}, got: [], seen: [], flags: {},
    totals: { races: 0, wins: 0, chars: 0, ms: 0 }, best: { points: 0, wpm: 0, combo: 0, rain: 0, sprint: 0, survive: 0 },
    keys: {}, runs: [], streak: { day: '', n: 0, best: 0 }, daily: '',
  };
}

export function loadProfile(raw) {
  const p = newProfile();
  if (!raw || typeof raw !== 'object') return p;
  for (const k of Object.keys(p)) {
    if (raw[k] == null || Array.isArray(p[k]) !== Array.isArray(raw[k])) continue;
    p[k] = typeof p[k] === 'object' && !Array.isArray(p[k]) ? { ...p[k], ...raw[k] } : raw[k];
  }
  return p;
}

export const levelOf = (xp) => Math.floor(Math.sqrt(Math.max(0, xp) / 60)) + 1;
export const levelProgress = (xp) => { const l = levelOf(xp); const a = 60 * (l - 1) ** 2; const b = 60 * l * l; return (xp - a) / (b - a); };
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** يومًا بعد يوم: يزيد السلسلة أو يعيدها إلى واحد. */
export function touchStreak(p, now = new Date()) {
  const today = dayKey(now); const s = p.streak;
  if (s.day === today) return false;
  const y = new Date(now); y.setDate(y.getDate() - 1);
  s.n = s.day === dayKey(y) ? s.n + 1 : 1; s.day = today; s.best = Math.max(s.best, s.n);
  return true;
}

/** يسجل نتيجة جولة ويعيد المكافآت والإنجازات الجديدة. */
export function recordRun(p, run, now = new Date()) {
  const { mode, wpm = 0, accuracy = 0, completed = false, place = null, chars = 0, combo = 0, ms = 0, keys = {}, textId = null, kind = null, score = 0, points = 0 } = run;
  for (const [ch, [hit, miss]] of Object.entries(keys)) { const k = (p.keys[ch] ||= [0, 0]); k[0] += hit; k[1] += miss; }
  p.totals.chars += chars; p.totals.ms += ms; p.best.combo = Math.max(p.best.combo, combo); p.best.points = Math.max(p.best.points, points);
  const arcade = mode === 'rain' || mode === 'survive' || mode === 'sprint';
  if (arcade) p.best[mode] = Math.max(p.best[mode], score);
  if (completed && !arcade && mode !== 'lesson') {
    p.totals.races++; if (place === 1) p.totals.wins++;
    p.best.wpm = Math.max(p.best.wpm, wpm); if (accuracy === 100 && (kind === 'long' || kind === 'article')) p.flags.clean = true;
  }
  if (mode === 'sprint' && accuracy >= 85) p.best.wpm = Math.max(p.best.wpm, wpm);
  if (textId && completed && !p.seen.includes(textId)) p.seen.push(textId);
  if (chars > 0 && mode !== 'rain') { p.runs.push([now.getTime(), wpm, accuracy, mode]); if (p.runs.length > 200) p.runs.splice(0, p.runs.length - 200); }
  touchStreak(p, now);
  let coins = 0; let xp = 0;
  if (completed || arcade) {
    coins = Math.round(chars * 0.12 + (place === 1 ? 25 : place === 2 ? 12 : place ? 6 : 0) + (accuracy >= 98 && chars > 40 ? 10 : 0)); xp = Math.round(chars * 0.35 + (place === 1 ? 20 : 8));
    if (arcade) coins += Math.round(score * 0.5);
  }
  coins = clamp(coins, 0, 260); const before = levelOf(p.xp); p.coins += coins; p.xp += xp;
  const fresh = ACHIEVEMENTS.filter((a) => !p.got.includes(a.id) && a.test(p)); fresh.forEach((a) => { p.got.push(a.id); p.coins += 40; });
  return { coins, xp, achievements: fresh, levelUp: levelOf(p.xp) > before ? levelOf(p.xp) : 0 };
}

export function weakLetters(p, n = 6) {
  return Object.entries(p.keys).filter(([c, [h, m]]) => c !== ' ' && h + m >= 8 && m > 0).map(([c, [h, m]]) => ({ ch: c, rate: m / (h + m) })).sort((a, b) => b.rate - a.rate).slice(0, n);
}

export function buyUpgrade(p, id) {
  const l = p.tools[id]; if (!l || l >= MAX_TOOL_LEVEL) return false;
  const c = upgradeCost(l); if (p.coins < c) return false;
  p.coins -= c; p.tools[id] = l + 1; return true;
}
