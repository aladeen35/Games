// يتحقق من المحتوى: عدد النصوص وطولها وحروفها القابلة للكتابة، وبطاقات «هل تعلم» المصاحبة.
// الاستخدام: node scripts/validate-content.js [معرّف الفئة]
import { readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const TEXTS = fileURLToPath(new URL('../content/texts/', import.meta.url));
const INFO = fileURLToPath(new URL('../content/info/', import.meta.url));
export const RULES = {
  short: { count: 30, min: 15, max: 90 },
  long: { count: 30, min: 130, max: 420 },
  article: { count: 30, min: 450, max: 1100 },
};
export const INFO_RULE = { min: 60, max: 330 };
// حروف عربية بلا تشكيل ولا تطويل، أرقام لاتينية، ومسافة وعلامات ترقيم سهلة.
const ALLOWED = /^[\u0621-\u063A\u0641-\u064A0-9 ،؛؟.!:]+$/u;

function typingErrors(t) {
  if (typeof t !== 'string') return ['ليس نصًا'];
  const errs = [];
  if (!ALLOWED.test(t)) {
    const bad = [...new Set([...t].filter((c) => !ALLOWED.test(c)))].map((c) => `«${c}» U+${c.codePointAt(0).toString(16)}`);
    errs.push(`حروف غير مسموحة: ${bad.join(' ')}`);
  }
  if (/\s{2,}/.test(t)) errs.push('مسافتان متتاليتان');
  if (t !== t.trim()) errs.push('مسافة في البداية أو النهاية');
  if (/ [،؛؟.!:]/.test(t)) errs.push('مسافة قبل علامة ترقيم');
  if (/[،؛؟.!:][^ ،؛؟.!:0-9]/.test(t)) errs.push('لا توجد مسافة بعد علامة ترقيم');
  return errs;
}

export function infoErrors(s) {
  if (typeof s !== 'string' || !s.trim()) return ['بطاقة المعلومة مفقودة'];
  const n = [...s].length;
  const errs = [];
  if (n < INFO_RULE.min || n > INFO_RULE.max) errs.push(`طول المعلومة ${n} خارج ${INFO_RULE.min}-${INFO_RULE.max}`);
  if (/[<>]/.test(s)) errs.push('المعلومة تحتوي رموز HTML');
  if (/[\n\r]/.test(s)) errs.push('المعلومة تحتوي سطرًا جديدًا');
  return errs;
}

const load = async (p) => (existsSync(p) ? (await import(pathToFileURL(p).href)).default : null);

export async function validateCategory(id) {
  const problems = [];
  const data = await load(join(TEXTS, `${id}.js`));
  if (!data) return [`ملف النصوص ${id}.js مفقود`];
  const info = await load(join(INFO, `${id}.js`));
  if (data.id !== id || !data.label) problems.push('id أو label غير صحيح');
  const seenInfo = new Set();
  for (const [kind, rule] of Object.entries(RULES)) {
    const list = data[kind];
    if (!Array.isArray(list)) { problems.push(`${kind}: غير موجود`); continue; }
    if (list.length !== rule.count) problems.push(`${kind}: العدد ${list.length} والمطلوب ${rule.count}`);
    if (info && info[kind]?.length !== list.length) problems.push(`info.${kind}: العدد ${info[kind]?.length} لا يطابق النصوص ${list.length}`);
    const seen = new Set();
    list.forEach((item, i) => {
      const text = typeof item === 'string' ? item : item?.text;
      const at = `${kind}[${i}]`;
      if (kind === 'article' && !item?.title) problems.push(`${at}: عنوان مفقود`);
      for (const e of typingErrors(text)) problems.push(`${at}: ${e}`);
      const len = [...(text || '')].length;
      if (len < rule.min || len > rule.max) problems.push(`${at}: الطول ${len} خارج ${rule.min}-${rule.max}`);
      if (seen.has(text)) problems.push(`${at}: نص مكرر`);
      seen.add(text);
      const note = item?.info ?? info?.[kind]?.[i];
      for (const e of infoErrors(note)) problems.push(`${at}: ${e}`);
      if (note && seenInfo.has(note)) problems.push(`${at}: معلومة مكررة`);
      seenInfo.add(note);
    });
  }
  return problems;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const only = process.argv[2];
  const ids = only ? [only] : readdirSync(TEXTS).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3)).sort();
  let bad = 0;
  for (const id of ids) {
    const p = await validateCategory(id);
    bad += p.length;
    console.log(p.length ? `✗ ${id}: ${p.length} مشكلة` : `✓ ${id}`);
    p.slice(0, 40).forEach((x) => console.log('   ', x));
  }
  process.exit(bad ? 1 : 0);
}
