/* compat.js: loaded first on every page.
   - small polyfills for older Android WebViews (Array.flat/flatMap, String.padStart/padEnd, Object.fromEntries)
   - if a script error stops a page, a short note appears at the bottom instead of a silent blank screen,
     so the player (or a screenshot of it) can tell us what failed on that phone */
(function () {
  'use strict';
  if (!Array.prototype.flat) Object.defineProperty(Array.prototype, 'flat', { configurable: true, writable: true, value: function (d) { d = d === undefined ? 1 : +d; return d > 0 ? this.reduce(function (a, v) { return a.concat(Array.isArray(v) ? v.flat(d - 1) : v); }, []) : this.slice(); } });
  if (!Array.prototype.flatMap) Object.defineProperty(Array.prototype, 'flatMap', { configurable: true, writable: true, value: function (f, t) { return this.map(f, t).flat(); } });
  if (!String.prototype.padStart) String.prototype.padStart = function (n, s) { var str = String(this); s = s === undefined ? ' ' : String(s); while (str.length < n) str = s + str; return str.slice(str.length - Math.max(n, String(this).length)); };
  if (!String.prototype.padEnd) String.prototype.padEnd = function (n, s) { var str = String(this); s = s === undefined ? ' ' : String(s); while (str.length < n) str += s; return str.slice(0, Math.max(n, String(this).length)); };
  if (!Object.fromEntries) Object.fromEntries = function (it) { var o = {}; Array.from(it).forEach(function (p) { o[p[0]] = p[1]; }); return o; };
  var shown = 0;
  function note(msg) {
    if (shown++ > 2 || !document.body) return;
    var el = document.getElementById('compat-note');
    if (!el) {
      el = document.createElement('div'); el.id = 'compat-note';
      el.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:rgba(19,41,75,.94);color:#fff;font:13px/1.4 sans-serif;padding:8px 12px;border-radius:10px;border:2px solid #FFD45E;direction:ltr;text-align:left';
      el.onclick = function () { el.remove(); };
      document.body.appendChild(el);
    }
    el.textContent = '⚠ ' + msg + '  (tap to close)';
  }
  window.addEventListener('error', function (e) {
    if (!e || !e.message || /ResizeObserver/.test(e.message)) return;
    var src = (e.filename || '').split('/').pop();
    note(e.message + (src ? ' · ' + src + ':' + e.lineno : ''));
  });
  window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; if (r && r.message) note(r.message); });
})();
