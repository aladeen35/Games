/* يخبز أوراق الكشتينة والضمنة والشعارين من رسومات src إلى assets/tb — يحتاج خادماً محلياً على 8412 */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:2700,height:1500}});p.on('pageerror',e=>console.log(e.message));p.on('requestfailed',r=>console.log(r.url()));
await p.goto('http://localhost:8412/design/batch1/bake.html');await p.waitForFunction(()=>[...document.images].every(i=>i.complete));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
for(const i of ['cards','tiles','l1','l2'])await p.locator('#'+i).screenshot({path:'/tmp/claude-0/s/874692201171/scratchpad/pdf/bk_'+i+'.png',omitBackground:true});await b.close()})()
