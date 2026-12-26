/** h('div.a.b', {onclick, text}, ...children) */
export function h(sel, props = {}, ...kids) {
  const [tag, ...cls] = sel.split('.'); const e = document.createElement(tag || 'div'); if (cls.length) e.className = cls.join(' ');
  if (props != null && (typeof props !== 'object' || props.nodeType || Array.isArray(props))) { kids.unshift(props); props = {}; }
  for (const [k, v] of Object.entries(props || {})) { if (v == null || v === false) continue; if (k === 'text') e.textContent = v; else if (k === 'style') for (const [a, b] of Object.entries(v)) e.style.setProperty(a, b); else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...kids.flat().filter((x) => x != null && x !== false)); return e;
}
export const local = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* التخزين غير متاح */ } } };
let el = null; let tm = 0;
export function toast(msg, kind = '') { el ||= document.body.appendChild(h('div.toast', { role: 'status', 'aria-live': 'polite' })); el.textContent = msg; el.className = `toast show ${kind}`; clearTimeout(tm); tm = setTimeout(() => { el.className = 'toast'; }, 2800); }
export function modal(title, ...body) { const d = h('dialog.modal', h('div.modal-in', h('button.x', { type: 'button', 'aria-label': 'إغلاق', onclick: () => d.close() }, '✕'), h('h2', title), ...body)); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); return d; }
export const vibrate = (n) => { try { navigator.vibrate?.(n); } catch { /* غير مدعوم */ } };
