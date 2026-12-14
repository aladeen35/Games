// Shared world progress and the chapter-one quest chain.
// World state is a grow-only set of taken item ids plus, per action, a count per player (max-merge).
// Merging two states never loses work, so players can join, leave and rejoin in any order.

export function emptyWorld() { return { got: {}, n: {} }; }

export function mergeWorld(a, b) {
  if (!b || typeof b !== "object") return false;
  let changed = false;
  for (const id of Object.keys(b.got || {})) if (/^[a-z]\d{1,2}$/.test(id) && !a.got[id]) { a.got[id] = 1; changed = true; }
  for (const [act, per] of Object.entries(b.n || {})) {
    if (!/^[a-z]{2,8}$/.test(act) || !per || typeof per !== "object") continue;
    const mine = a.n[act] || (a.n[act] = {});
    for (const [pid, v] of Object.entries(per)) {
      const x = Math.min(99, Math.floor(+v || 0)); if (!/^[\w-]{1,24}$/.test(pid) || x <= (mine[pid] || 0)) continue;
      mine[pid] = x; changed = true;
    }
  }
  return changed;
}
export const total = (w, act) => Object.values(w.n[act] || {}).reduce((s, v) => s + v, 0);
export function bump(w, act, pid, by = 1) { const m = w.n[act] || (w.n[act] = {}); m[pid] = Math.min(99, (m[pid] || 0) + by); }
export const count = (w, prefix) => Object.keys(w.got).filter(k => k[0] === prefix).length;

export const GOALS = { dates: 6, digs: 12, stones: 8, water: 3 };

// steps in order; done(w) reads only the shared world
export const STEPS = [
  { id: "meet", title: "كلّم الجدّة حليمة", hint: "الجدّة تنتظرك عند الكوخ الكبير قرب النار", target: "grandma", done: w => total(w, "talk") >= 1 },
  { id: "dates", title: "اجمع ستة عذوق من التمر", hint: "العذوق المتساقطة تحت النخيل تلمع بحلقة ذهبية", target: "dates", goal: GOALS.dates, have: w => count(w, "d"), done: w => count(w, "d") >= GOALS.dates },
  { id: "back", title: "أعِد التمر إلى الجدّة", hint: "عُد إلى الجدّة حليمة", target: "grandma", done: w => total(w, "gave") >= 1 },
  { id: "dig", title: "احفر البئر حتى يظهر الماء", hint: "اضغط زر «احفر» عند الأوتاد غرب الواحة", target: "well", goal: GOALS.digs, have: w => total(w, "dig"), done: w => total(w, "dig") >= GOALS.digs },
  { id: "stones", title: "ابنِ حافة البئر بثماني حجارة", hint: "احمل الحجارة (ثلاثًا في كل مرة) وضعها عند البئر", target: "stones", goal: GOALS.stones, have: w => total(w, "stone"), done: w => total(w, "stone") >= GOALS.stones },
  { id: "water", title: "اسقِ النخلة الصغيرة ثلاث مرات", hint: "املأ الدلو من البئر ثم اسقِ الفسيلة", target: "seedling", goal: GOALS.water, have: w => total(w, "water"), done: w => total(w, "water") >= GOALS.water },
];
export function stepIndex(w) { const i = STEPS.findIndex(s => !s.done(w)); return i < 0 ? STEPS.length : i; }

export const STORY = {
  meet: [
    "أهلًا بك يا صغيري في واحتنا!",
    "جاء الصيف حارًّا، وبئرنا القديمة جفّت.",
    "قبل أن نبدأ العمل، اجمع لي ستة عذوق من التمر المتساقط تحت النخيل؛ سنحتاج زادًا للحفّارين.",
  ],
  back: [
    "ما شاء الله! تمرٌ طيّب.",
    "الآن نحفر بئرًا جديدة. الأوتاد والحبل غرب الواحة تحدّد مكانها.",
    "احفروا معًا، فكلّ ضربة تُحسب للجميع.",
  ],
  idle: ["الواحة تكبر بأيديكم. بارك الله فيكم."],
  done: [
    "انظروا! الماء في البئر، والفسيلة كبرت.",
    "هذه أول خطوة في رحلة الواحة. في الفصل القادم: نبني كوخًا ونطبخ على النار.",
  ],
};
