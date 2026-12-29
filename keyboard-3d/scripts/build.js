// يبني اللعبة إلى dist/: ملف واحد مضغوط + الأصول. مع --watch يعيد البناء عند التعديل.
import { cpSync, rmSync, mkdirSync, existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
const ROOT = fileURLToPath(new URL('..', import.meta.url)); const DIST = join(ROOT, 'dist'); const partial = process.argv.includes('--partial');
rmSync(DIST, { recursive: true, force: true }); mkdirSync(DIST, { recursive: true }); cpSync(join(ROOT, 'public'), DIST, { recursive: true });
// --partial للتطوير فقط: يسمح بالبناء قبل اكتمال ملفات المحتوى
const missing = { name: 'missing', setup(b) { b.onResolve({ filter: /^\.\/(texts|info)\// }, (a) => { const p = resolve(dirname(a.importer), a.path); return existsSync(p) ? { path: p } : partial ? { path: p, namespace: 'none' } : { errors: [{ text: `محتوى مفقود: ${a.path}` }] }; }); b.onLoad({ filter: /.*/, namespace: 'none' }, () => ({ contents: 'export default null' })); } };
const opts = { entryPoints: [join(ROOT, 'src/main.js')], bundle: true, minify: true, format: 'esm', target: 'chrome80', outfile: join(DIST, 'app.js'), legalComments: 'none', charset: 'utf8', plugins: [missing], logLevel: 'warning' };
if (process.argv.includes('--watch')) { const c = await esbuild.context(opts); await c.watch(); } else await esbuild.build(opts);
await esbuild.build({ entryPoints: [join(ROOT, 'public/styles.css')], minify: true, target: 'chrome80', outfile: join(DIST, 'styles.css'), allowOverwrite: true, logLevel: 'warning' });
// رقم الإصدار في صفحة «عن المطور» يتبع package.json
const about = join(DIST, 'about.html'); writeFileSync(about, readFileSync(about, 'utf8').replace(/>v\d+(\.\d+)+</, `>v${JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version}<`));
const lic = ['three/LICENSE', '@fontsource/lalezar/LICENSE', '@fontsource-variable/readex-pro/LICENSE'].map((p) => `===== ${p} =====\n${readFileSync(join(ROOT, 'node_modules', p), 'utf8')}`).join('\n\n'); writeFileSync(join(DIST, 'LICENSES.txt'), lic);
console.log(`✓ dist/app.js ${(statSync(join(DIST, 'app.js')).size / 1024).toFixed(0)} KB`);
