// دعم إصدارات WebView القديمة (Chrome 80 فأحدث) على الهواتف التي لا تُحدَّث
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...n) { while (this.lastChild) this.removeChild(this.lastChild); this.append(...n); };
if (!Array.prototype.at) for (const C of [Array, String]) Object.defineProperty(C.prototype, 'at', { configurable: true, writable: true, value(i) { const k = Math.trunc(i) || 0; return this[k < 0 ? this.length + k : k]; } });
if (!String.prototype.replaceAll) Object.defineProperty(String.prototype, 'replaceAll', { configurable: true, writable: true, value(a, b) { return this.split(a).join(b); } });
// قبل Chrome 84: three.js يستخدمهما لتنظيف الذاكرة فقط
if (typeof FinalizationRegistry === 'undefined') window.FinalizationRegistry = class { register() {} unregister() {} };
if (typeof WeakRef === 'undefined') window.WeakRef = class { constructor(t) { this.t = t; } deref() { return this.t; } };
