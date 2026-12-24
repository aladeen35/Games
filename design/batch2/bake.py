"""يخبز ورق السوليتير وشعارات الدفعة الثانية. يحتاج خادماً محلياً على 8412: python3 design/batch2/bake.py مجلد_مؤقت"""
import subprocess,sys;from PIL import Image
d=sys.argv[1]
js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:2700,height:1500}});p.on('pageerror',e=>console.log(e.message));
await p.goto('http://localhost:8412/design/batch2/bake.html');await p.waitForSelector('body[data-ok]');await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
for(const i of ['solo','l1','l2','l3','l4'])await p.locator('#'+i).screenshot({path:'%s/b2_'+i+'.png',omitBackground:true});await b.close()})()"""%d
subprocess.run(['node','-e',js],check=True)
Image.open(d+'/b2_solo.png').save('assets/tb/solo.webp',quality=86,method=6)
for a,n in (('l1','marfain'),('l2','gh'),('l3','solo'),('l4','gl')): Image.open(f'{d}/b2_{a}.png').resize((360,360),Image.LANCZOS).save(f'assets/ui/{n}.webp',quality=86,method=6)
