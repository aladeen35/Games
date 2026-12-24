import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const OUT=new URL('./out/', import.meta.url).pathname;
import fs from 'fs';
function fsClean(){ for(const z of SIZES) fs.rmSync(OUT+z.dir, {recursive:true, force:true}); }
const S=[
 {img:'hub',  t:'ثماني ألعاب سودانية<br><em>في تطبيق واحد</em>', s:'ليدو، نط الكلب، السيجة، صفرجت، السلم والثعبان وأكثر', tags:'بلا إعلانات|بلا حساب'},
 {img:'ludo', t:'ليدو <em>بالطريقة السودانية</em>', s:'من زهر إلى أربع زهرات، والدبل يسدّ الطريق. كاملة أو سريعة بكلبين', tags:'2 إلى 4 لاعبين|ليدو سريع'},
 {img:'daily',t:'تحدي <em>اليوم</em>', s:'لغز جديد كل يوم، نفسه لكل الناس. حلّه بأقل نقلات وتحدَّ أصحابك', tags:'كل يوم|بلا إنترنت'},
 {img:'nut',  t:'نط <em>الكلب</em>', s:'12 كلباً لكل لاعب. نُط فوق كلب خصمك وكُله', tags:'لاعبان|عرض 3D'},
 {img:'ai',   t:'العب <em>ضد الجهاز</em>', s:'سبع ألعاب وأربعة مستويات، ومباراتك محفوظة تكمّلها متى ما رجعت', tags:'سهل|عادي|متوسط|صعب'},
 {img:'mino', t:'أنا <em>مِنو؟</em>', s:'اسأل نعم ولا لا، اخفِ البطاقات بيدك، وخمّن قبل خصمك', tags:'30 شخصية'},
 {img:'snake',t:'السلم <em>والثعبان</em>', s:'مئة خانة، سلالم ترفع وثعابين تنزّل', tags:'2 إلى 4 لاعبين'},
 {img:'seega',t:'السيجة <em>الكبرى</em>', s:'الشطرنج الشعبي السوداني. احصر قطعة خصمك بين قطعتين وكُلها', tags:'لاعبان|عرض 3D'},
];
const SIZES=[{w:1080,h:1920,dir:'phone'},{w:1200,h:1920,dir:'tablet7'},{w:1440,h:2304,dir:'tablet10'}];
fsClean();
const b=await chromium.launch({args:['--force-color-profile=srgb']});
await Promise.all(SIZES.map(async sz => {
  fs.mkdirSync(OUT+sz.dir,{recursive:true});
  const p=await b.newPage({viewport:{width:sz.w,height:sz.h}});
  let i=0;
  for(const s of S){
    i++;
    const u='http://localhost:8412/playstore/frame.html?img='+s.img+'&t='+encodeURIComponent(s.t)+'&s='+encodeURIComponent(s.s)+'&tags='+encodeURIComponent(s.tags);
    await p.goto(u);
    await p.evaluate(()=>document.fonts.ready);
    await p.waitForFunction(()=>{const im=document.getElementById('shot');return im.complete&&im.naturalWidth>0;});
    await p.waitForTimeout(260);
    const name=String(i).padStart(2,'0')+'-'+s.img+'.jpg';
    await p.screenshot({path:OUT+sz.dir+'/'+name, type:'jpeg', quality:92});
    if(sz.dir==='phone') console.log('✔',name);
  }
  await p.close();
  console.log('— أُنجز مقاس',sz.dir,sz.w+'×'+sz.h);
}));
await b.close();
