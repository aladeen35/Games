// ينسخ صفحتي «عن المطور» و«الخصوصية» من مستودع test ويكيّفهما للعمل داخل التطبيق دون إنترنت.
// الاستعمال: node scripts/sync-kit.js /path/to/test/albushra-app/kit/keyboard
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const src = process.argv[2]; const pub = new URL('../public/', import.meta.url);
const face = (set, range) => `@font-face{font-family:'Alexandria';font-weight:200 700;font-display:swap;src:url(fonts/readex-pro-${set}-wght-normal.woff2) format('woff2');unicode-range:${range}}`;
for (const f of ['about.html', 'privacy.html']) {
  let s = readFileSync(join(src, f), 'utf8');
  const swap = (re, to) => { if (!re.test(s)) throw new Error(`${f}: لم أجد ${re}`); s = s.replace(re, to); };
  swap(/href="[^"]*" data-act="back" data-home="[^"]*"/, 'href="index.html" data-act="back" data-home="index.html"');
  swap(/<style>@font-face[\s\S]*?<\/style>/, `<style>${face('arabic', 'U+0600-06FF,U+0750-077F,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC')}${face('latin', 'U+0000-00FF,U+2000-206F')}</style>`);
  swap(/src="https:\/\/albushra\.app\/icons\/keyboard\.webp"/, 'src="assets/icon-192.png"');
  writeFileSync(new URL(f, pub), s);
}
