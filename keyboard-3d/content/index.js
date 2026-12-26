// فهرس المحتوى: الفئات وأنواع النصوص وبطاقات «هل تعلم». المعرّف: «الفئة:النوع:الرقم».
import sudanese from './texts/sudanese.js';
import sudan from './texts/sudan.js';
import general from './texts/general.js';
import science from './texts/science.js';
import arabic from './texts/arabic.js';
import health from './texts/health.js';
import motivation from './texts/motivation.js';
import islamic from './texts/islamic.js';
import quality from './texts/quality.js';
import iSudanese from './info/sudanese.js';
import iGeneral from './info/general.js';
import iMotivation from './info/motivation.js';
import iIslamic from './info/islamic.js';
import iQuality from './info/quality.js';

export const CATEGORIES = [
  { id: 'sudanese', label: 'ألغاز وحكم سودانية', icon: '🌴', color: '#2f9e5b', desc: 'أمثال وأحاجي وحكاوي', data: sudanese, info: iSudanese },
  { id: 'sudan', label: 'السودان أرض وحضارة', icon: '🔺', color: '#d9772b', desc: 'تاريخ وطبيعة وتراث', data: sudan },
  { id: 'general', label: 'معلومات عامة', icon: '🌍', color: '#2b86d9', desc: 'معرفة من كل مكان', data: general, info: iGeneral },
  { id: 'science', label: 'علوم وفضاء وتقنية', icon: '🚀', color: '#6a55d8', desc: 'اكتشافات واختراعات', data: science },
  { id: 'arabic', label: 'كنوز العربية', icon: '🪶', color: '#b5472f', desc: 'لغة وشعر وإملاء', data: arabic },
  { id: 'health', label: 'صحة وحياة', icon: '💚', color: '#1f9d8b', desc: 'عادات وسلامة ومهارات', data: health },
  { id: 'motivation', label: 'جمل تشجيعية', icon: '💪', color: '#d8462f', desc: 'كلام يرفع الهمة', data: motivation, info: iMotivation },
  { id: 'islamic', label: 'إسلامية وأحاديث', icon: '🕌', color: '#167a56', desc: 'أحاديث كاملة بمصادرها', data: islamic, info: iIslamic },
  { id: 'quality', label: 'الجودة للجميع', icon: '🥗', color: '#5b9a2b', desc: 'جودة وسلامة الغذاء', data: quality, info: iQuality },
].filter((c) => c.data);
export const KINDS = [
  { id: 'short', label: 'جملة سريعة', icon: '⚡', desc: 'سطر واحد' },
  { id: 'long', label: 'فقرة', icon: '📜', desc: '3 إلى 5 سطور' },
  { id: 'article', label: 'مقال أو قصة', icon: '📖', desc: 'لعشاق التحدي' },
];
export const MIX = 'mix';

const BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));
export const isCategory = (c) => BY_ID.has(c);
export const isKind = (k) => KINDS.some((x) => x.id === k);
export const categoryMeta = (id) => BY_ID.get(id) || null;
export const kindMeta = (id) => KINDS.find((k) => k.id === id) || null;
export const listTexts = (c, k) => BY_ID.get(c)?.data[k] ?? [];
export const textCount = (c, k) => listTexts(c, k).length;
export const totalTexts = () => CATEGORIES.reduce((n, c) => n + KINDS.reduce((m, k) => m + textCount(c.id, k.id), 0), 0);

export function getText(textId) {
  const [category, kind, i] = String(textId ?? '').split(':');
  const index = Number(i);
  if (!isCategory(category) || !isKind(kind) || !Number.isInteger(index)) return null;
  const raw = listTexts(category, kind)[index];
  if (!raw) return null;
  const item = typeof raw === 'string' ? { text: raw } : raw;
  return { id: `${category}:${kind}:${index}`, category, kind, index, text: item.text, title: item.title || '', source: item.source || '', info: item.info || BY_ID.get(category).info?.[kind]?.[index] || '' };
}

export function allTextIds(category, kind) {
  const cats = isCategory(category) ? [category] : CATEGORIES.map((c) => c.id);
  return cats.flatMap((c) => listTexts(c, kind).map((_, i) => `${c}:${kind}:${i}`));
}

export function randomTextId(category, kind, rand = Math.random) {
  const ids = allTextIds(category, kind);
  return ids[Math.floor(rand() * ids.length)];
}
