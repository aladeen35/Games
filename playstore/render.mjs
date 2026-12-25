/* يركّب لقطات المتجر والصورة المميزة. شغّل shots.mjs قبله، والخادم على 8412 */
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const OUT = new URL('./out/', import.meta.url).pathname, U = 'http://localhost:8412/playstore/';
const S = [
 ['hub',    'ألعاب <em>السودان</em>', '14 لعبة في جيبك: تراث وكشتينة وغلوتيات'],
 ['marfain','المرفعين',        'رجّع أمك من البير قبل ما المرفعين يلحقها'],
 ['hareeg', 'الحريق',          'علّي حد النزول، وخلّص ورقك قبل ما تتحرق'],
 ['seega',  'السيجة <em>الكبرى</em>', 'احصر حجر خصمك بين حجرين وكُلو'],
 ['nut',    'نط <em>الكلب</em>', 'نُط فوق كلب خصمك وكُلو، وواصل النط'],
 ['gl',     'الغلوتيات',       'حجيتكم ما بجيتكم… غلوتية كل يوم'],
 ['sija',   'صفرجت',           'تلاتة في خط، وترفع حجر من خصمك'],
 ['ludo',   'ليدو <em>سوداني</em>', 'لحدي أربع زهرات، والدبل يقفل السكة'],
];
const SIZES = [['phone',1080,1920,'p'],['tablet7',1200,1920,'t'],['tablet10',1440,2304,'t']];
for(const [d] of SIZES){ fs.rmSync(OUT+d,{recursive:true,force:true}); fs.mkdirSync(OUT+d,{recursive:true}); }
const b = await chromium.launch({args:['--force-color-profile=srgb']});
const ready = p => p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i=>i.decode())); });
await Promise.all([...SIZES.map(async ([dir,width,height,d]) => {
  const p = await b.newPage({viewport:{width,height}});
  for(const [i,[g,t,s]] of S.entries()){
    await p.goto(U+'frame.html?'+new URLSearchParams({g,d,t,s})); await ready(p); await p.waitForTimeout(120);
    await p.screenshot({path:`${OUT}${dir}/${String(i+1).padStart(2,'0')}-${g}.jpg`, type:'jpeg', quality:93});
  }
  console.log('✔', dir);
}), (async () => { const p = await b.newPage({viewport:{width:1024,height:500}}); await p.goto(U+'feature.html'); await ready(p); await p.screenshot({path:OUT+'feature-graphic.png'}); console.log('✔ feature'); })()]);
await b.close();
